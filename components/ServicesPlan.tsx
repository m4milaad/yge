'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ServiceModel from './ServiceModel';

type Item = { slug: string; title: string; description: string; link: string };

// Preview each scene until the visitor selects a service.
export default function ServicesPlan({ items }: { items: Item[] }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;
    const sync = () => {
      window.clearInterval(timer);
      if (!motion.matches) timer = window.setInterval(() => setI(n => (n + 1) % items.length), 8200);
    };
    sync();
    motion.addEventListener('change', sync);
    return () => { window.clearInterval(timer); motion.removeEventListener('change', sync); };
  }, [auto, items.length]);

  const pick = (n: number) => { setAuto(false); setI(n); };
  const cur = items[i];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-10 items-start">
      <select aria-label="Preview a service" className="lg:hidden w-full rounded-lg border border-current bg-transparent p-3" value={i} onChange={e => pick(Number(e.target.value))}>
        {items.map((item,n) => <option key={item.slug} value={n}>{item.title}</option>)}
      </select>
      <ul className="hidden lg:grid gap-0.5">
        {items.map((s, n) => (
          <li key={s.slug}>
            <button type="button" className="zone-item text-left" aria-current={n === i} onMouseEnter={() => pick(n)} onFocus={() => pick(n)} onClick={() => pick(n)}>
              {s.title}
            </button>
          </li>
        ))}
      </ul>
      <div className="plan-panel relative rounded-[var(--radius-sheet)] overflow-hidden p-4 sm:p-7 lg:sticky lg:top-28">
        <ServiceModel service={cur.slug} label={cur.title + " in the facility"} />
        <div className="glass mt-3 p-4" aria-live={auto ? 'off' : 'polite'}>
          <p className="font-medium text-lg">{cur.title}</p>
          <p className="mt-1 text-[0.95rem] text-muted">{cur.description}</p>
          <Link href={cur.link} className="link mt-3 inline-block text-[0.95rem]">About this service</Link>
        </div>
      </div>
    </div>
  );
}
