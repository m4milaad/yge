'use client';

import { useEffect, useRef } from 'react';
import type { createSiteViewer } from './site-model/viewer';

export default function ServiceModel({ service, label }: { service: string; label: string }) {
  const host = useRef<HTMLDivElement>(null);
  const viewer = useRef<Awaited<ReturnType<typeof createSiteViewer>> | null>(null);
  const selected = useRef(service);
  useEffect(() => {
    selected.current = service;
    viewer.current?.show(service);
  }, [service]);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let disposed = false;
    const load = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        load.disconnect();
        void import('./site-model/viewer').then(async ({ createSiteViewer }) => {
          if (disposed) return;
          const instance = await createSiteViewer(node);
          if (disposed) {
            instance.dispose();
            return;
          }
          viewer.current = instance;
          instance.show(selected.current);
        });
      },
      { rootMargin: '400px' },
    );
    load.observe(node);
    return () => {
      disposed = true;
      load.disconnect();
      viewer.current?.dispose();
      viewer.current = null;
    };
  }, []);
  return <div className="service-model" role="img" aria-label={label} data-scene={service} ref={host} />;
}
