'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {logout} from '../actions';

export default function Sidebar({name}: {name:string}) {
  const path = usePathname();
  function link(href:string, label:string) {
    return <Link href={href} aria-current={path===href?'page':undefined}>{label}</Link>;
  }
  return <aside className="admin-rail"><div className="admin-identity"><small>Administration</small><strong>{name}</strong></div>
    <nav aria-label="Administration"><div><small>Billing</small>{link('/admin/billing','Manage invoices')}{link('/admin/formats','Billing formats')}</div>
    <div className="admin-account">{link('/admin/team','Add admin')}{link('/admin/profile','Profile')}
    <form action={logout}><button type="submit">Log out</button></form></div></nav></aside>;
}
