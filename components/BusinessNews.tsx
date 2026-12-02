'use client';

import { useEffect, useState } from 'react';

interface NewsItem { title: string; url: string; published: string; category: string }

const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' });

// Live headlines from /api/news. Renders nothing when the API key isn't set or the feed fails.
export default function BusinessNews() {
  const [items, setItems] = useState<NewsItem[]>([]);

  useEffect(() => {
    fetch('/api/news')
      .then((r) => r.json())
      .then((d) => setItems(d.news ?? []))
      .catch(() => {});
  }, []);

  if (items.length === 0) return null;

  return (
    <section className="wrap py-16 border-t border-rule" aria-labelledby="news-h">
      <h2 id="news-h">Business news from India</h2>
      <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
        {items.map((n) => (
          <li key={n.url} className="border-b border-rule">
            <a href={n.url} target="_blank" rel="noopener noreferrer" className="flex gap-4 py-4 group">
              <time dateTime={n.published} className="shrink-0 w-14 text-[0.85rem] text-muted pt-0.5">{fmt.format(new Date(n.published))}</time>
              <span className="group-hover:underline group-hover:underline underline-offset-2">{n.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
