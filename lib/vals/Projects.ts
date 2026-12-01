'use client';
// Plain/technical switch: 0 Plain words, 1 Technical detail, 2 Both (default).
import { useState } from 'react';

export function useVals() {
  const [m, setM] = useState(2);
  const b = [0, 1, 2].map((i) => ({
    on: m === i,
    fg: m === i ? 'var(--white)' : 'var(--ink)',
    bg: m === i ? 'var(--ink)' : 'transparent',
    go: () => setM(i),
  }));
  return { dPlain: m === 1 ? 'none' : 'block', dTech: m === 0 ? 'none' : 'block', b0: b[0], b1: b[1], b2: b[2] };
}
