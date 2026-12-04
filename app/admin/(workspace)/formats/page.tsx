import {requireAdmin,sql,formatPolicy} from '@/lib/admin/server';
import {TemplateList} from '../../TemplateList';
import {uploadTemplate} from '../../actions';
export default async function Formats({searchParams}:{searchParams:Promise<{notice?:string}>}) {
  await requireAdmin();
  const [files,policy,{notice}]=await Promise.all([sql()`SELECT id,filename FROM public.yge_bill_templates ORDER BY created_at DESC`,formatPolicy(),searchParams]);
  return <section className="admin-panel"><h1>Billing formats</h1><p>Store sample files here for reference. Generated invoices use the Degree College layout.</p>
  {notice==='uploaded' && <p role="status">Reference file saved.</p>}{notice==='file-error' && <p role="alert">Choose a supported file within the size limit.</p>}
  <form action={uploadTemplate}><label>Reference file<input className="field" type="file" name="file" accept={policy.extensions.map(e=>'.'+e).join(',')} required/></label>
  <small>{policy.extensions.join(', ')} · Up to {policy.maxBytes/1048576} MB</small><button className="btn btn-primary">Save reference file</button></form>
  <h2>Saved files</h2><TemplateList initial={files as {id:string;filename:string}[]}/></section>;
}
