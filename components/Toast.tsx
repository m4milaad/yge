'use client';

import { useEffect } from 'react';

export default function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div role="status" className="animate-toast fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-4 rounded-lg bg-board text-board-type pl-5 pr-2 py-2 shadow-[var(--shadow-deep)]">
      <span className="text-[0.95rem]">{message}</span>
      <button onClick={onClose} className="w-8 h-8 grid place-items-center rounded hover:bg-ink-2" aria-label="Dismiss">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
    </div>
  );
}
