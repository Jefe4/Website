'use client';
// UI polish (RES-10): the one piece of script behind the card effects. It moves a soft light (--mx, --my) to follow the
// pointer over a project card. It runs only for a hover-capable pointer and only when reduced motion is not requested,
// and it does nothing else: no network, no storage, no analytics. Everything else in the polish pass is plain CSS.
import { useEffect } from 'react';

const CARD = '.dd2838ca, .dc8222b6, .pf-card';

export default function Polish() {
  useEffect(() => {
    const ok = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
    if (!ok.matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.(CARD) as HTMLElement | null;
      if (!card) return;
      const { clientX, clientY } = e;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${Math.round(clientX - r.left)}px`);
        card.style.setProperty('--my', `${Math.round(clientY - r.top)}px`);
      });
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => { document.removeEventListener('pointermove', onMove); cancelAnimationFrame(frame); };
  }, []);
  return null;
}
