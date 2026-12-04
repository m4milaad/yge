import {requireAdmin} from '@/lib/admin/server';
import {saveProfile,changePassword} from '../../actions';
const messages:Record<string,string>={'name-error':'Could not save the name. Enter 1–100 characters.','name-saved':'Name saved.','password-error':'Password change failed. Check your current password.','password-updated':'Password changed.'};
export default async function Profile({searchParams}:{searchParams:Promise<{notice?:string}>}) {
  const me=await requireAdmin();
  const {notice}=await searchParams;
  return <section className="admin-panel"><h1>Profile</h1>{notice && messages[notice] && <p role="status">{messages[notice]}</p>}
    <form action={saveProfile}><label>Display name<input className="field" name="name" defaultValue={me.name} maxLength={100} required/></label><button className="btn btn-primary">Save name</button></form>
    <form action={changePassword}><h2>Change password</h2><label>Current password<input className="field" type="password" name="current" autoComplete="current-password" required/></label>
    <label>New password<input className="field" type="password" name="password" minLength={8} autoComplete="new-password" required/></label><button className="btn btn-primary">Change password</button></form></section>;
}
