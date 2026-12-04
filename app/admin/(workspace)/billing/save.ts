'use server';
import {requireAdmin,sql} from '@/lib/admin/server';
import {Invoice,validInvoice} from '@/lib/admin/invoice';
import {revalidatePath} from 'next/cache';

export async function saveInvoice(id:string, revision:number, invoice:Invoice, changeDefaults:boolean) {
  await requireAdmin();
  if (!validInvoice(invoice)) return {error:'Complete the required fields and enter valid quantities and prices (up to three decimal places).'};
  const db=sql();
  const ref=invoice.fields.reference.trim();
  invoice.fields.reference=ref;
  const json=JSON.stringify(invoice);
  try {
    // The profile changes only if the invoice write succeeds, in the same statement.
    const rows=await db`WITH saved AS (
      INSERT INTO public.yge_invoices AS existing (id,reference,document)
      SELECT ${id}::uuid,${ref},${json}::jsonb WHERE ${revision}=0 OR EXISTS
        (SELECT 1 FROM public.yge_invoices WHERE id=${id}::uuid AND revision=${revision})
      ON CONFLICT(id) DO UPDATE SET reference=excluded.reference,document=excluded.document,
        revision=existing.revision+1,updated_at=now() WHERE existing.revision=${revision}
      RETURNING revision
    ), defaults AS (
      INSERT INTO public.yge_billing_defaults(singleton,seller)
      SELECT true,${JSON.stringify(invoice.seller)}::jsonb FROM saved WHERE ${changeDefaults}
      ON CONFLICT(singleton) DO UPDATE SET seller=excluded.seller
    ) SELECT revision FROM saved`;
    if(!rows.length) return {error:'This invoice has changed. Reopen the saved copy before editing again.'};
    revalidatePath('/admin/billing');
    return {revision:Number(rows[0].revision)};
  } catch(error) {
    return {error:(error as {code?:string}).code==='23505'?'This reference number is already in use.':'The invoice could not be saved. Please retry.'};
  }
}

export async function deleteInvoice(id: string, revision: number) {
  await requireAdmin();
  const deleted = await sql()`DELETE FROM public.yge_invoices WHERE id=${id}::uuid AND revision=${revision} RETURNING id`;
  revalidatePath('/admin/billing');
  return deleted.length > 0;
}
