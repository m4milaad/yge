import { neon } from '@neondatabase/serverless';
import { readFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';

const sql = neon(process.env.DATABASE_URL);
await sql.transaction(
  readFileSync(new URL('./admin-schema.sql', import.meta.url), 'utf8')
    .split(';')
    .filter((s) => s.trim())
    .map((statement) => sql.query(statement, [])),
);

const email = process.argv[2]?.trim().toLowerCase();
if (!email) throw new Error('Provide the owner email as the first argument.');
if (process.stdin.isTTY) throw new Error('Pipe the password on standard input from a secret source.');
const rl = createInterface({ input: process.stdin });
let password;
for await (const line of rl) {
  password = line;
  break;
}
rl.close();
if (!password) throw new Error('A password is required.');
const base = process.env.NEON_AUTH_BASE_URL.replace(/\/$/, '');
async function auth(path, body) {
  const r = await fetch(base + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'http://localhost:3000' },
    body: JSON.stringify(body),
  });
  const data = await r.json();
  if (!r.ok) throw new Error(path + ' ' + r.status + ' ' + (data.code ?? data.message ?? 'failed'));
  return data;
}
const existing = await sql`SELECT id FROM neon_auth."user" WHERE lower(email)=${email}`;
if (!existing.length) await auth('/sign-up/email', { email, password, name: email.split('@')[0] });
const signed = await auth('/sign-in/email', { email, password });
if (!signed.user?.id || signed.user.email.toLowerCase() !== email) throw new Error('Identity mismatch.');
await sql`INSERT INTO public.yge_admins(user_id,email) VALUES(${signed.user.id},${email}) ON CONFLICT(user_id) DO NOTHING`;
console.log('Owner login verified; admin membership saved.');
