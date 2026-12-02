'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { services, products } from '@/data';

const shopPath = { stationery: '/shop/stationery', office: '/shop/office-essentials', school: '/shop/school-supplies' } as const;

const allItems = [
  ...services.map((s) => ({ name: s.title, category: 'Service', link: s.link, terms: `${s.description} ${s.features.join(' ')}` })),
  ...products.map((p) => ({ name: p.name, category: 'Product', link: shopPath[p.category], terms: `${p.description} ${p.category}` })),
];

const suggestions = ['Security guards', 'Cleaning', 'Notebooks', 'Catering', 'School'];

export default function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    inputRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Match every word of the query against name, category and description.
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = words.length
    ? allItems.filter((it) => {
        const hay = `${it.name} ${it.category} ${it.terms}`.toLowerCase();
        return words.every((w) => hay.includes(w.replace(/s$/, '')));
      })
    : [];

  return (
    <div className="fixed inset-0 z-[60] bg-ink/40 flex items-start justify-center pt-[12vh] px-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label="Search" className="w-full max-w-2xl rounded-xl bg-cotton shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-5 border-b border-rule">
          <svg className="w-5 h-5 text-muted shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input
            ref={inputRef}
            type="search"
            placeholder="Search services and products"
            aria-label="Search services and products"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="grow py-4 text-lg outline-none bg-transparent"
          />
          <button onClick={onClose} className="text-[0.85rem] text-muted border border-rule rounded px-2 py-0.5">Esc</button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {!words.length && (
            <div className="p-4">
              <p className="text-[0.9rem] text-muted">Try</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => setQuery(s)} className="rounded-full border border-rule px-3 py-1.5 text-[0.92rem] hover:border-ink">{s}</button>
                ))}
              </div>
            </div>
          )}
          {words.length > 0 && results.length === 0 && (
            <p className="p-4 text-muted">Nothing matches &ldquo;{query}&rdquo;. Try a shorter word, or <Link href="/contact" onClick={onClose} className="link">ask us directly</Link>.</p>
          )}
          <ul>
            {results.map((r) => (
              <li key={`${r.category}-${r.name}`}>
                <Link href={r.link} onClick={onClose} className="flex items-baseline justify-between gap-4 rounded-md px-4 py-3 hover:bg-paper-2">
                  <span>{r.name}</span>
                  <span className="text-[0.85rem] text-muted">{r.category}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
