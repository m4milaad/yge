import {requireAdmin} from '@/lib/admin/server';
import Sidebar from './Sidebar';
import './admin.css';

export const dynamic = 'force-dynamic';
export default async function Workspace({children}: {children: React.ReactNode}) {
  const member = await requireAdmin();
  const name = member.name?.trim();
  return <div className="admin-shell"><Sidebar name={name && !name.includes('@') ? name : 'Administrator'}/><div className="admin-content">{children}</div></div>;
}
