'use client';
// Space home: loads the globe script, its land outline and the two scene layers only after the page has loaded
// (or on the first scroll or tap), so none of it is in the first paint and the headline text paints first.
// Scene pictures load only in Liquid. Renders nothing itself. My own code (11 Dec 2026; Phase 1: scene layers are added here, after load).
import { useEffect } from 'react';

const SIZES = [960, 1600, 2560];

// Adds one decorative picture to a layer holder, with srcset so phones get the 960-wide file.
function addLayer(host: HTMLElement | null, name: 'scene-far' | 'scene-near') {
  if (!host || host.querySelector('img.sh-layer-img')) return;
  const img = document.createElement('img');
  img.className = 'sh-layer-img';
  img.alt = '';
  img.decoding = 'async';
  img.width = 1600; img.height = 900;
  img.srcset = SIZES.map((w) => '/assets/scenes/' + name + '-' + w + '.webp ' + w + 'w').join(', ');
  img.sizes = '100vw';
  img.src = '/assets/scenes/' + name + '-1600.webp';
  img.addEventListener('load', () => { host.dataset.loaded = ''; }, { once: true });
  host.append(img);
}

export default function SpaceBoot() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-sh-root]');
    if (!root) return;
    let stop: (() => void) | null = null, dead = false, started = false;
    const go = () => {
      if (started || dead) return; started = true;
      layers();
      Promise.all([import('@/lib/space/engine'), import('@/data/space-home/land.json')])
        .then(([e, land]) => { if (!dead) stop = e.start(root, land.default).stop; })
        .catch(() => { root.dataset.failed = ''; document.documentElement.removeAttribute('data-sh-js'); });
    };
    // The scene pictures belong to Liquid only. Standard (the print design) never requests them; if the visitor switches to
    // Liquid later, they are added then.
    const layers = () => {
      if (document.documentElement.getAttribute('data-design') !== 'liquid') return;
      addLayer(root.querySelector<HTMLElement>('[data-sh-far]'), 'scene-far');
      addLayer(root.querySelector<HTMLElement>('[data-sh-near]'), 'scene-near');
    };
    const mo = new MutationObserver(() => { if (started) layers(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-design'] });
    const soon = () => { const ric = (window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback; if (ric) ric(go, { timeout: 2000 }); else setTimeout(go, 500); };
    const early = () => go();
    if (document.readyState === 'complete') soon(); else window.addEventListener('load', soon, { once: true });
    window.addEventListener('scroll', early, { once: true, passive: true });
    window.addEventListener('pointerdown', early, { once: true, passive: true });
    window.addEventListener('keydown', early, { once: true });
    return () => {
      dead = true; mo.disconnect(); if (stop) stop();
      window.removeEventListener('load', soon); window.removeEventListener('scroll', early); window.removeEventListener('pointerdown', early); window.removeEventListener('keydown', early);
    };
  }, []);
  return null;
}
