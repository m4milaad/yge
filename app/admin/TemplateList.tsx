'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createRealtimeClient } from '@neon/realtime/client';
type Template = { id: string; filename: string };
export function TemplateList({ initial }: { initial: Template[] }) {
  const router = useRouter();
  useEffect(() => {
    let closed = false,
      client: ReturnType<typeof createRealtimeClient> | undefined,
      timer: ReturnType<typeof setTimeout>;
    async function start() {
      client?.close();
      const r = await fetch('/admin/live', { cache: 'no-store' });
      if (!r.ok || closed) return;
      const { url, query } = await r.json();
      if (closed) return;
      client = createRealtimeClient({ url });
      let previous = '';
      client.subscribe<{ revision: string }>(query).onChange((s) => {
        if (closed) return;
        const revision = s.data?.[0]?.revision;
        if (revision && revision !== previous) {
          previous = revision;
          router.refresh();
        }
        if (s.status === 'error') {
          clearTimeout(timer);
          timer = setTimeout(() => void start().catch(() => {}), 10000);
        }
      });
    }
    void start().catch(() => {});
    return () => {
      closed = true;
      clearTimeout(timer);
      client?.close();
    };
  }, [router]);
  return initial.length ? (
    <ul>
      {initial.map((row) => (
        <li key={row.id}>
          <a className="link" href={'/admin/templates/' + row.id}>
            {row.filename}
          </a>
        </li>
      ))}
    </ul>
  ) : (
    <p>No bill formats saved yet.</p>
  );
}
