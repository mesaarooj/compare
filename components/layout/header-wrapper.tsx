'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function HeaderWrapper({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function sync() {
      const h = el!.getBoundingClientRect().height;
      document.documentElement.style.setProperty('--header-bottom', `${h}px`);
    }

    sync();

    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <header
      ref={ref}
      className="sticky top-0 z-40 border-b border-white/50 bg-white/85 backdrop-blur-xl"
    >
      {children}
    </header>
  );
}
