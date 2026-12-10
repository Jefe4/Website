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
import { LIQUID_SHEETS } from '@/lib/design';

type Design = 'classic' | 'liquid';
const KEY = 'design';

function readDesign(): Design {
  return document.documentElement.dataset.design === 'liquid' ? 'liquid' : 'classic';
}

// Adds the Liquid stylesheets (once) and resolves when they have loaded, so switching never
// shows a half-styled page. On a failed load it resolves anyway and the page stays usable.
function loadLiquid(): Promise<void> {
  return Promise.all(LIQUID_SHEETS.map((href) => new Promise<void>((done) => {
    let link = document.querySelector<HTMLLinkElement>('link[data-lq][href="' + href + '"]');
    if (link && link.sheet) return done();
    if (!link) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.setAttribute('data-lq', '');
      document.head.appendChild(link);
    }
    link.addEventListener('load', () => done(), { once: true });
    link.addEventListener('error', () => done(), { once: true });
  }))).then(() => undefined);
}

// A glass panel is anything whose painted background includes the Liquid sheen.
function isGlass(el: Element): boolean {
  return getComputedStyle(el).backgroundImage.startsWith('radial-gradient');
}

export default function DesignSwitch() {
  const [design, setDesign] = useState<Design>('classic');

  useEffect(() => {
    setDesign(readDesign());
    // data-refract marks Chromium, the one engine that draws SVG filters inside backdrop-filter
    if ('userAgentData' in navigator) document.documentElement.dataset.refract = '';
  }, []);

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

  const choose = async (next: Design) => {
    const root = document.documentElement;
    try { localStorage.setItem(KEY, next); } catch { /* storage blocked: still switch for this page */ }
    if (next === 'liquid') { await loadLiquid(); root.dataset.design = 'liquid'; }
    else delete root.dataset.design;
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
      {design === 'liquid' ? (
        // the gentle ripple seen through the glass header and this switch (Chromium only, see public/liquid/liquid.css)
        <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: 'absolute' }}>
          <filter id="lq-refract" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves={1} seed={7} result="ripple" />
            <feDisplacementMap in="SourceGraphic" in2="ripple" scale={10} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      ) : null}
    </div>
  );
}
