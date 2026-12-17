'use client';
// Loads the skills dashboard after the page has loaded (17 Dec 2026), so its markup, data and behaviour are not part of the
// first load. It starts earlier if the visitor scrolls near it or moves to it with the keyboard. The space is reserved in
// CSS (.sd-slot) so nothing below it jumps when it arrives.
import { useEffect, useRef } from 'react';

export default function SkillsDashboardLoader() {
  const slot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = slot.current;
    if (!el) return;
    let started = false;
    let io: IntersectionObserver | null = null;
    const start = () => {
      if (started) return;
      started = true;
      io?.disconnect();
      void Promise.all([import('./SkillsDashboardView'), import('react-dom/client')]).then(([m, rdc]) => {
        rdc.createRoot(el).render(<m.default />);
      });
    };
    const afterLoad = () => {
      if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 1500 });
      else setTimeout(start, 200);
    };
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) start(); }, { rootMargin: '800px 0px' });
      io.observe(el);
    }
    el.addEventListener('focusin', start);
    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad, { once: true });
    return () => { io?.disconnect(); el.removeEventListener('focusin', start); window.removeEventListener('load', afterLoad); };
  }, []);
  return <div ref={slot} className="sd-slot" />;
}
