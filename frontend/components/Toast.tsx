"use client";

import { useEffect, useState } from 'react';

export function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!msg) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 2000);
    return () => clearTimeout(t);
  }, [msg]);

  const Toast = () => (
    <div
      aria-live="polite"
      aria-atomic="true"
      className={`fixed bottom-4 right-4 transition-all ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      {msg && (
        <div className="card px-4 py-3 shadow-glow bg-black/80 text-white border-dominion-accent/40">
          <div className="text-sm">{msg}</div>
        </div>
      )}
    </div>
  );

  return { setMsg, Toast };
}
