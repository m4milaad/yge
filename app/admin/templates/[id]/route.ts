import { admin, sql, storage, bucket, objectKey } from '@/lib/admin/server';
import { GetObjectCommand } from '@aws-sdk/client-s3';
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await admin())) return new Response(null, { status: 403 });
  const { id } = await params;
  if (!/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id))
    return new Response(null, { status: 404 });
  const [row] = await sql()`SELECT filename FROM public.yge_bill_templates WHERE id=${id}`;
  if (!row) return new Response(null, { status: 404 });
  const obj = await storage().send(new GetObjectCommand({ Bucket: bucket, Key: objectKey(id) }));
  return new Response(obj.Body?.transformToWebStream(), {
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': "attachment; filename*=UTF-8''" + encodeURIComponent(row.filename),
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
