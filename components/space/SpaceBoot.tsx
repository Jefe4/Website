'use client';
// Space home: loads the globe script and its data only after the page has loaded (or on the first scroll or tap),
// so none of it is in the first paint. Renders nothing itself. My own code (11 Dec 2026).
import { useEffect } from 'react';

export default function SpaceBoot() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-sh-root]');
    if (!root) return;
    let stop: (() => void) | null = null, dead = false, started = false;
    const go = () => {
      if (started || dead) return; started = true;
      Promise.all([import('@/lib/space/engine'), import('@/data/space-home/land.json'), import('@/data/space-home/sample-2026-12-11.json'), import('@/lib/space/data')])
        .then(([e, land, raw, d]) => { if (!dead) stop = e.start(root, d.prepare(raw.default), land.default).stop; })
        .catch(() => { root.dataset.failed = ''; document.documentElement.removeAttribute('data-sh-js'); });
    };
    const soon = () => { const ric = (window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback; if (ric) ric(go, { timeout: 2000 }); else setTimeout(go, 500); };
    const early = () => go();
    if (document.readyState === 'complete') soon(); else window.addEventListener('load', soon, { once: true });
    window.addEventListener('scroll', early, { once: true, passive: true });
    window.addEventListener('pointerdown', early, { once: true, passive: true });
    window.addEventListener('keydown', early, { once: true });
    return () => {
      dead = true; if (stop) stop();
      window.removeEventListener('load', soon); window.removeEventListener('scroll', early); window.removeEventListener('pointerdown', early); window.removeEventListener('keydown', early);
    };
  }, []);
  return null;
}
