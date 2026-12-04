import Link from 'next/link';
import {notFound} from 'next/navigation';
import {randomUUID} from 'node:crypto';
import {requireAdmin,sql} from '@/lib/admin/server';
import {blank,documentLabels,newItem,sellerLabels,type Invoice} from '@/lib/admin/invoice';
import DeleteInvoice from './DeleteInvoice';
import {invoiceTitle} from '@/lib/admin/invoice';
import Editor from './Editor';
import './billing.css';

export default async function Billing({searchParams}:{searchParams:Promise<{id?:string;view?:string}>}) {
  await requireAdmin();
  const {id,view}=await searchParams;
  const db=sql();
  if(id) {
    if(id!=='new' && !/^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id)) notFound();
    const [row]=id==='new'?[]:await db`SELECT document,revision FROM public.yge_invoices WHERE id=${id}`;
    if(id!=='new' && !row) notFound();
    const [profile]=row?[]:await db`SELECT seller FROM public.yge_billing_defaults WHERE singleton`;
    const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    const initial:Invoice=row?.document ?? {seller:{...blank(sellerLabels),...profile?.seller},fields:{...blank(documentLabels),date,taxDate:date,taxNumber:profile?.seller?.gstin ?? '',terms:'Validity of quote: 30 days from the date above.\nPayment terms: 100% after delivery, or 50% advance with PO and balance on delivery (as mutually agreed).'},items:[newItem()]};
    return <Editor key={id+':'+view} openPreview={!!row && view==='preview'} id={id==='new'?randomUUID():id} revision={row?.revision??0} initial={initial}/>;
  }
  const rows = await db`SELECT id, reference, revision, document->>'name' AS name,
    document->'fields'->>'buyer' AS buyer, created_at, updated_at
    FROM public.yge_invoices ORDER BY updated_at DESC, id`;
  const timestamp = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata'
  });
  const time = (value: string | Date) => <time dateTime={new Date(value).toISOString()}>{timestamp.format(new Date(value))} IST</time>;
  return <section className="wrap section grid gap-5">
    <div className="flex justify-between items-center"><h1 className="text-4xl">Invoices</h1><Link className="btn btn-primary" href="/admin/billing?id=new">New invoice</Link></div>
    {rows.length ? <ul className="invoice-list">{rows.map(row => {
      const title = invoiceTitle(row.name, row.buyer || '');
      const href = '/admin/billing?id=' + row.id;
      return <li key={row.id} className="invoice-entry">
        <div><h2><Link href={href+'&view=preview'}>{title}</Link></h2><p>Reference: {row.reference}</p>
          <dl><div><dt>Created</dt><dd>{row.created_at ? time(row.created_at) : 'Time not recorded'}</dd></div>
          <div><dt>Last edited</dt><dd>{time(row.updated_at)}</dd></div></dl></div>
        <div className="invoice-actions"><Link href={href+'&view=preview'}>Preview</Link><Link href={href}>Edit</Link>
          <DeleteInvoice id={row.id} revision={row.revision} title={title} reference={row.reference}/></div>
      </li>;
    })}</ul> : <p>No invoices saved yet.</p>}
  </section>;
}
