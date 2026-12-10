'use client';
// Classic / Liquid design switch (shown on every page, bottom left).
// The choice lives on <html data-design="liquid"> (absent = Classic, the default) and in
// localStorage ('design'). The inline script in RootShell applies it before first paint, so a
// returning visitor never sees Classic flash first. ?design=liquid or ?design=classic also works.
//
// The "light that follows you": in Liquid, on devices with a mouse or trackpad, the glass panel
// under the pointer catches a highlight where the pointer is (--mx/--my, registered in
// app/liquid.css). Moving away lets the light ease back to its resting glint on the top rim.
// Off when the visitor asks for reduced motion.
import { useEffect, useState } from 'react';

type Design = 'classic' | 'liquid';
const KEY = 'design';

function readDesign(): Design {
  return document.documentElement.dataset.design === 'liquid' ? 'liquid' : 'classic';
}

// A glass panel is anything whose painted background includes the Liquid sheen.
function isGlass(el: Element): boolean {
  return getComputedStyle(el).backgroundImage.startsWith('radial-gradient');
}

export default function DesignSwitch() {
  const [design, setDesign] = useState<Design>('classic');

  useEffect(() => { setDesign(readDesign()); }, []);

  useEffect(() => {
    if (design !== 'liquid') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new WeakMap<Element, boolean>(); // cache: computed style is read once per element
    let lit: HTMLElement | null = null;
    let frame = 0;
    let px = 0;
    let py = 0;
    let target: Element | null = null;
    const findGlass = (from: Element | null): HTMLElement | null => {
      for (let el = from; el && el !== document.body; el = el.parentElement) {
        let glass = seen.get(el);
        if (glass === undefined) { glass = isGlass(el); seen.set(el, glass); }
        if (glass) return el as HTMLElement;
      }
      return null;
    };
    const paint = () => {
      frame = 0;
      const panel = findGlass(target);
      if (lit && lit !== panel) { lit.style.removeProperty('--mx'); lit.style.removeProperty('--my'); }
      lit = panel;
      if (!panel) return;
      const box = panel.getBoundingClientRect();
      if (!box.width || !box.height) return;
      panel.style.setProperty('--mx', (((px - box.left) / box.width) * 100).toFixed(1) + '%');
      panel.style.setProperty('--my', (((py - box.top) / box.height) * 100).toFixed(1) + '%');
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX; py = e.clientY; target = e.target as Element;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => { target = null; if (!frame) frame = requestAnimationFrame(paint); };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
      if (lit) { lit.style.removeProperty('--mx'); lit.style.removeProperty('--my'); }
    };
  }, [design]);

  const choose = (next: Design) => {
    const root = document.documentElement;
    if (next === 'liquid') root.dataset.design = 'liquid';
    else delete root.dataset.design;
    try { localStorage.setItem(KEY, next); } catch { /* storage blocked: still switch for this page */ }
    setDesign(next);
  };

  return (
    <div className="ds" role="group" aria-label="Site design" lang="en">
      <span className="ds-label" aria-hidden="true">{'Design'}</span>
      <span className="ds-track">
        <span className="ds-drop" aria-hidden="true" key={design} />
        <button type="button" className="ds-btn ds-classic" aria-pressed={design === 'classic'} onClick={() => choose('classic')}>
          {'Classic'}
        </button>
        <button type="button" className="ds-btn ds-liquid" aria-pressed={design === 'liquid'} onClick={() => choose('liquid')}>
          {'Liquid'}
        </button>
      </span>
    </div>
  );
}
