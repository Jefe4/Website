'use client';
// Endless zoom over six scenes. Transform values are the design's; under
// prefers-reduced-motion the scene changes without the scaling animation.
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

const N = 6;
const NAMES = ['Perspective', 'Watchtower', 'PenTesting', 'Novum', 'Mission Control', 'Quantum lab'];
type Scene = { or: string; tf: string; z: number; tr: string; vis: 'visible' | 'hidden' };

export function useVals() {
  const [level, setLevel] = useState(0);
  const [zooming, setZooming] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const move = zooming ? 'transform 0.95s cubic-bezier(0.45, 0, 0.55, 1)' : 'none';
  const out: Record<string, unknown> = { levelNo: level + 1, name: NAMES[level] };
  for (let i = 0; i < N; i++) {
    let s: Scene;
    if (i === level) s = { or: '78.2% 56.4%', tf: zooming ? 'scale(4.5455)' : 'scale(1)', z: 2, tr: move, vis: 'visible' };
    else if (i === (level + 1) % N) s = { or: '0 0', tf: zooming ? 'translate(0%, 0%) scale(1)' : 'translate(61%, 44%) scale(0.22)', z: 3, tr: move, vis: 'visible' };
    else s = { or: '0 0', tf: 'scale(1)', z: 1, tr: 'none', vis: 'hidden' };
    out['s' + i] = s;
  }
  out.zoom = () => {
    if (zooming) return;
    if (reduced) { setLevel((l) => (l + 1) % N); return; }
    setZooming(true);
    timer.current = setTimeout(() => { setLevel((l) => (l + 1) % N); setZooming(false); }, 1000);
  };
  out.restart = () => { if (timer.current) clearTimeout(timer.current); setLevel(0); setZooming(false); };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return out as any;
}
