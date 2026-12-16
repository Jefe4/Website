'use client';
// Starts the globe after the page has loaded. The inline script in GlobeExperience has already decided, before first
// paint, whether this visitor gets the globe (WebGL works, no Save-Data / reduced-data) and which opening they see.
// three, motion and animejs are loaded here with dynamic import(), so no other page downloads them.
import { useEffect } from 'react';

export default function GlobeBoot() {
  useEffect(() => {
    const html = document.documentElement;
    const root = document.querySelector<HTMLElement>('.ge');
    if (!root || !html.hasAttribute('data-ge-js') || root.dataset.geBooted) return;
    root.dataset.geBooted = '1';
    let stop: (() => void) | undefined;
    const fail = () => {
      html.removeAttribute('data-ge-js');
      html.setAttribute('data-ge-opening', 'resume');
      root.classList.remove('ge-on');
    };
    Promise.all([import('three'), import('motion'), import('animejs'), import('@/lib/globe-data'), import('./engine')])
      .then(([ THREE, Motion, animeMod, gdMod, engine]) => {
        if (!root.isConnected) return;
        const anime = (animeMod as { default?: unknown }).default ?? animeMod;
        const gd = (gdMod as { default?: unknown }).default ?? gdMod;
        stop = engine.startGlobe(root, THREE, Motion, anime, gd, fail) || undefined;
        if (html.hasAttribute('data-ge-js')) root.classList.add('ge-on');
      })
      .catch((e) => { console.error("globe could not start:", e); fail(); });
    return () => {
      // React's development double-run unmounts and remounts at once; only stop when the globe really left the page.
      setTimeout(() => {
        if (!root.isConnected) stop?.();
      }, 0);
    };
  }, []);
  return null;
}
