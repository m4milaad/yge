import { admin } from '@/lib/admin/server';
import { createRealtime, rawSql } from '@neon/realtime/server';
export async function GET() {
  if (!(await admin())) return new Response(null, { status: 403 });
  const realtime = createRealtime({
    secret: process.env.NEON_REALTIME_SECRET!,
    db: new URL(process.env.DATABASE_URL!).pathname.slice(1),
  });
  return Response.json(
    {
      url: process.env.NEON_REALTIME_URL,
      query: await realtime.seal({
        query: rawSql('SELECT id,revision FROM public.yge_template_revision WHERE id=1'),
      }),
    },
    { headers: { 'Cache-Control': 'private, no-store' } },
  );
}
