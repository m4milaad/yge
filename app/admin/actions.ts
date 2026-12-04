'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import {
  findAdmin,
  auth,
  requireAdmin,
  sql,
  storage,
  bucket,
  objectKey,
  formatPolicy,
} from '@/lib/admin/server';

const field = (form: FormData, name: string) => String(form.get(name) ?? '');
const list = () => redirect('/admin');
export async function login(form: FormData) {
  const { data, error } = await auth().signIn.email({
    email: field(form, 'email').trim().toLowerCase(),
    password: field(form, 'password'),
  });
  if (error || !data?.user) redirect('/admin/login?error=1');
  if (!(await findAdmin(data.user.id))) {
    await auth().signOut();
    redirect('/admin/login?error=1');
  }
  list();
}
export async function logout() {
  await auth().signOut();
  redirect('/admin/login');
}
export async function changePassword(form: FormData) {
  await requireAdmin();
  const { error } = await auth().changePassword({
    currentPassword: field(form, 'current'),
    newPassword: field(form, 'password'),
    revokeOtherSessions: true,
  });
  redirect('/admin/profile?notice=' + (error ? 'password-error' : 'password-updated'));
}
export async function addAdmin(form: FormData) {
  await requireAdmin();
  const email = field(form, 'email').trim().toLowerCase(),
    password = field(form, 'password');
  const name = field(form, 'name').trim();
  if (!name || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || password.length < 8)
    redirect('/admin/team?notice=invalid');
  // Use a separate signup request so the operator keeps their own session.
  const response = await fetch(process.env.NEON_AUTH_BASE_URL!.replace(/\/$/, '') + '/sign-up/email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: (await headers()).get('origin') ?? '' },
    body: JSON.stringify({ email, password, name }),
    cache: 'no-store',
  });
  if (!response.ok) redirect('/admin/team?notice=create-error');
  const { user } = await response.json();
  if (!user?.id || user.email.toLowerCase() !== email) redirect('/admin/team?notice=create-error');
  const inserted =
    await sql()`INSERT INTO public.yge_admins(user_id,email) SELECT id,lower(email) FROM neon_auth."user" WHERE id=${user.id} AND lower(email)=${email} ON CONFLICT DO NOTHING RETURNING user_id`;
  redirect('/admin/team?notice=' + (inserted.length ? 'created' : 'exists'));
}
export async function uploadTemplate(form: FormData) {
  const member = await requireAdmin();
  const file = form.get('file'),
    policy = await formatPolicy();
  if (
    !(file instanceof File) ||
    !file.size ||
    file.size > policy.maxBytes ||
    !policy.extensions.includes(file.name.split('.').pop()?.toLowerCase() ?? '')
  )
    redirect('/admin/formats?notice=file-error');
  const id = crypto.randomUUID(),
    filename = file.name.replace(/[\\/\x00-\x1f]/g, '_').slice(0, 180);
  await storage().send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: objectKey(id),
      Body: Buffer.from(await file.arrayBuffer()),
      ContentType: 'application/octet-stream',
    }),
  );
  const db = sql();
  await db.transaction([
    db`INSERT INTO public.yge_bill_templates(id,filename,uploaded_by) VALUES(${id},${filename},${member.user_id})`,
    db`UPDATE public.yge_template_revision SET revision=gen_random_uuid() WHERE id=1`,
  ]);
  redirect('/admin/formats?notice=uploaded');
}

export async function saveProfile(form: FormData) {
  await requireAdmin();
  const name = field(form, 'name').trim();
  if (!name || name.length > 100) redirect('/admin/profile?notice=name-error');
  const { error } = await auth().updateUser({ name });
  redirect('/admin/profile?notice=' + (error ? 'name-error' : 'name-saved'));
}
