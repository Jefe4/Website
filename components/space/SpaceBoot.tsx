'use client';
// Space home: loads the globe script, its land outline and the two scene layers only after the page has loaded
// (or on the first scroll or tap), so none of it is in the first paint and the headline text paints first.
// The globe and the scene pictures are Liquid only. Standard (r3, 13 Dec 2026) shows a screen recording of Perspective
// instead: its poster is in the CSS, and the video is added here after the page has loaded, muted and looping, only
// while it is on screen, and never for reduced motion or Save-Data (they keep the still poster). My own code.
import { useEffect } from 'react';

const SIZES = [960, 1600, 2560];
const VIDEO: [string, string][] = [['/media/perspective-globe-loop.webm', 'video/webm'], ['/media/perspective-globe-loop.mp4', 'video/mp4']];
const isLiquid = () => document.documentElement.getAttribute('data-design') === 'liquid';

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

// Standard's hero recording. Returns sync (call it when anything it depends on changes) and a cleanup.
function heroVideo(root: HTMLElement) {
  const box = root.querySelector<HTMLElement>('[data-sh-media]');
  const v = box?.querySelector<HTMLVideoElement>('video');
  if (!box || !v) return { sync: () => {}, off: () => {} };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const saveData = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData === true;
  let inView = true, allowed = false;
  const want = () => allowed && !isLiquid() && !reduce.matches && !saveData && inView && !document.hidden;
  const load = () => {
    if (v.dataset.src !== undefined) return;
    v.dataset.src = '';
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
    for (const [src, type] of VIDEO) { const s = document.createElement('source'); s.src = src; s.type = type; v.append(s); }
    v.preload = 'auto'; v.load();
  };
  const sync = () => {
    if (want()) { load(); v.play().catch(() => {}); return; }
    if (!v.paused) v.pause();
    if (reduce.matches || isLiquid()) delete box.dataset.playing; // back to the still poster
  };
  const onPlaying = () => { if (want()) box.dataset.playing = ''; };
  v.addEventListener('playing', onPlaying);
  const io = new IntersectionObserver((es) => { inView = es[es.length - 1].isIntersecting; sync(); });
  io.observe(box);
  reduce.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  return {
    sync: (start?: boolean) => { if (start) allowed = true; sync(); },
    off: () => { io.disconnect(); reduce.removeEventListener('change', sync); document.removeEventListener('visibilitychange', sync); v.removeEventListener('playing', onPlaying); v.pause(); },
  };
}

export default function SpaceBoot() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-sh-root]');
    if (!root) return;
    let stop: (() => void) | null = null, dead = false, started = false;
    const video = heroVideo(root);
    // Standard: no globe and no layout script; the hero is a plain section.
    const standard = () => { root.dataset.mode = 'stacked'; root.dataset.ready = ''; };
    const go = () => {
      if (dead) return;
      video.sync(true);
      if (started || !isLiquid()) return;
      started = true;
      layers();
      Promise.all([import('@/lib/space/engine'), import('@/data/space-home/land.json')])
        .then(([e, land]) => { if (!dead && started) stop = e.start(root, land.default).stop; })
        .catch(() => { root.dataset.failed = ''; document.documentElement.removeAttribute('data-sh-js'); });
    };
    // The scene pictures belong to Liquid only. Standard never requests them; if the visitor switches to Liquid later,
    // they are added then.
    const layers = () => {
      if (!isLiquid()) return;
      addLayer(root.querySelector<HTMLElement>('[data-sh-far]'), 'scene-far');
      addLayer(root.querySelector<HTMLElement>('[data-sh-near]'), 'scene-near');
    };
    if (!isLiquid()) standard();
    let booted = false;
    const mo = new MutationObserver(() => {
      if (isLiquid()) { if (booted) go(); }
      else { if (stop) stop(); stop = null; started = false; standard(); }
      video.sync();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-design'] });
    const boot = () => { booted = true; go(); };
    const soon = () => { const ric = (window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback; if (ric) ric(boot, { timeout: 2000 }); else setTimeout(boot, 500); };
    const early = () => boot();
    if (document.readyState === 'complete') soon(); else window.addEventListener('load', soon, { once: true });
    window.addEventListener('scroll', early, { once: true, passive: true });
    window.addEventListener('pointerdown', early, { once: true, passive: true });
    window.addEventListener('keydown', early, { once: true });
    return () => {
      dead = true; mo.disconnect(); video.off(); if (stop) stop();
      window.removeEventListener('load', soon); window.removeEventListener('scroll', early); window.removeEventListener('pointerdown', early); window.removeEventListener('keydown', early);
    };
  }, []);
  return null;
}
