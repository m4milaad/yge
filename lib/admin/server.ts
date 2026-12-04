import 'server-only';
import { createNeonAuth } from '@neon/auth/next/server';
import { neon } from '@neondatabase/serverless';
import { S3Client } from '@aws-sdk/client-s3';
import { redirect } from 'next/navigation';

export const sql = () => neon(process.env.DATABASE_URL!);
export const auth = () =>
  createNeonAuth({
    baseUrl: process.env.NEON_AUTH_BASE_URL!,
    cookies: { secret: process.env.NEON_AUTH_COOKIE_SECRET! },
  });
export async function admin() {
  const { data } = await auth().getSession();
  if (!data?.user) return null;
  return findAdmin(data.user.id);
}
export async function findAdmin(userId: string) {
  const [member] =
    await sql()`SELECT a.user_id, a.email, u.name FROM public.yge_admins a JOIN neon_auth."user" u ON u.id=a.user_id WHERE a.user_id=${userId}`;
  return member as { user_id: string; email: string; name: string } | undefined;
}
export async function requireAdmin() {
  const member = await admin();
  if (!member) redirect('/admin/login');
  return member;
}
export const bucket = 'uploads';
export const storage = () =>
  new S3Client({
    region: process.env.AWS_REGION,
    endpoint: process.env.AWS_ENDPOINT_URL_S3,
    forcePathStyle: true,
  });
export const objectKey = (id: string) => 'bill-templates/' + id;
export async function formatPolicy() {
  const url =
    'https://' + process.env.NEON_BRANCH_ID + '-formatpolicy' + process.env.NEON_FUNCTION_HOST_SUFFIX;
  const response = await fetch(url, { signal: AbortSignal.timeout(15000), next: { revalidate: 300 } });
  if (!response.ok) throw new Error('Upload policy unavailable');
  return (await response.json()) as { extensions: string[]; maxBytes: number };
}
