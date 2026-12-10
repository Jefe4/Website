'use client';
// Endless zoom over six scenes. Each scene's picture has a "next project" slot in the corner the subject does not
// cover (chosen from a Nano Banana cut-out shape, see data/zoom-scenes.json). The slot is measured in the browser, so
// the zoom lands exactly on it at any width. While zooming, the subject plane (original pixels, model shape only)
// lifts a little for depth. Under prefers-reduced-motion the scene changes with no scaling or lift.
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export const N = 6;
type Slot = { x: number; y: number; f: number };
type Scene = { or: string; tf: string; z: number; tr: string; vis: 'visible' | 'hidden'; lift: boolean };

const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function useZoom() {
  const [level, setLevel] = useState(0);
  const [zooming, setZooming] = useState(false);
  const [slot, setSlot] = useState<Slot | null>(null);
  // Depth planes load only after the page has finished loading, so they never compete with the first picture.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    const go = () => { t = setTimeout(() => setArmed(true), 800); };
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
    return () => { window.removeEventListener('load', go); if (t) clearTimeout(t); };
  }, []);
  const stage = useRef<HTMLDivElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const measure = useCallback(() => {
    const st = stage.current;
    if (!st) return;
    const el = st.querySelector<HTMLElement>('[data-zm-scene="' + level + '"] [data-zm-slot]');
    if (!el) return;
    // offset* ignore transforms, so the slot is read from the layout, not from a scene that is mid-zoom.
    let x = 0, y = 0, n: HTMLElement | null = el;
    while (n && n !== st) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
    const W = st.clientWidth, H = st.clientHeight;
    if (!W || !H) return;
    setSlot({ x: x / W, y: y / H, f: el.offsetWidth / W });
  }, [level]);

  useIso(() => { measure(); }, [measure]);
  useEffect(() => {
    const st = stage.current;
    if (!st || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(st);
    return () => ro.disconnect();
  }, [measure]);

  const move = zooming ? 'transform 0.95s cubic-bezier(0.45, 0, 0.55, 1)' : 'none';
  const scenes: Scene[] = [];
  for (let i = 0; i < N; i++) {
    let s: Scene;
    if (i === level) {
      const S = slot ? 1 / slot.f : 1;
      const or = slot ? ((S * slot.x) / (S - 1)) * 100 + '% ' + ((S * slot.y) / (S - 1)) * 100 + '%' : '50% 50%';
      s = { or, tf: zooming ? 'scale(' + S + ')' : 'scale(1)', z: 2, tr: move, vis: 'visible', lift: zooming };
    } else if (i === (level + 1) % N) {
      const tf = slot ? 'translate(' + slot.x * 100 + '%, ' + slot.y * 100 + '%) scale(' + slot.f + ')' : 'scale(0)';
      s = { or: '0 0', tf: zooming ? 'translate(0%, 0%) scale(1)' : tf, z: 3, tr: move, vis: slot ? 'visible' : 'hidden', lift: false };
    } else s = { or: '0 0', tf: 'scale(1)', z: 1, tr: 'none', vis: 'hidden', lift: false };
    scenes.push(s);
  }
  const zoom = () => {
    if (zooming) return;
    if (reduced) { setLevel((l) => (l + 1) % N); return; }
    setZooming(true);
    timer.current = setTimeout(() => { setLevel((l) => (l + 1) % N); setZooming(false); }, 1000);
  };
  const restart = () => { if (timer.current) clearTimeout(timer.current); setLevel(0); setZooming(false); };
  return { level, zooming, slot, stage, scenes, zoom, restart, armed };
}
