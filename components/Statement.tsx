'use client';

import { useEffect, useRef } from 'react';

// Scroll-linked statement: the lime fills the frame and the words light up as the visitor scrolls through it.
// Without JS (or with reduced motion) --p stays at 1, so the text is fully visible.
export default function Statement({ text }: { text: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const o = outer.current, c = card.current;
      if (!o || !c) return;
      const r = o.getBoundingClientRect();
      // Starts as the frame reaches the middle of the screen, finishes before it unpins.
      const vh = window.innerHeight;
      const travel = Math.max(1, r.height - vh * 0.8);
      const p = Math.min(1, Math.max(0, (vh * 0.4 - r.top) / travel));
      c.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={outer} className="statement-track">
      <div ref={card} className="sheet statement" style={{ ['--n' as string]: words.length }}>
        <p className="statement-text">
          {words.map((w, i) => (
            <span key={i} className="statement-word" style={{ ['--i' as string]: i }}>{w} </span>
          ))}
        </p>
      </div>
    </div>
  );
}
