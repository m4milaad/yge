import {requireAdmin,sql} from '@/lib/admin/server';
import {addAdmin} from '../../actions';
const messages:Record<string,string>={created:'Admin added.',exists:'This account already exists.',invalid:'Enter a name, email and password of at least eight characters.','create-error':'Account creation failed. Check whether this email already has an account.'};
export default async function Team({searchParams}:{searchParams:Promise<{notice?:string}>}) {
  await requireAdmin();
  const admins=await sql()`SELECT a.user_id,a.email,u.name FROM public.yge_admins a JOIN neon_auth."user" u ON a.user_id=u.id ORDER BY a.created_at`;
  const {notice}=await searchParams;
  return <section className="admin-panel"><h1>Add admin</h1>{notice && messages[notice] && <p role="status">{messages[notice]}</p>}
  <form action={addAdmin}><label>Full name<input className="field" name="name" required maxLength={100}/></label>
  <label>Email<input className="field" type="email" name="email" required/></label><label>Initial password<input className="field" type="password" name="password" minLength={8} autoComplete="new-password" required/></label>
  <button className="btn btn-primary">Add admin</button></form><h2>Administrators</h2><ul>{admins.map(a=><li key={a.user_id}>{a.name} <small>{a.email}</small></li>)}</ul></section>;
}
