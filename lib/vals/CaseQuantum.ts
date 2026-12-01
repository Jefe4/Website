'use client';
// "Try it: one qubit" (Quantum lab #try). States 0, 1, + and -; messages are the design's.
import { useState } from 'react';

type Q = '0' | '1' | '+' | '-';
type S = { q: Q; c0: number; c1: number; msg: string };
const START: S = { q: '0', c0: 0, c1: 0, msg: 'It starts as a definite 0.' };

export function useVals() {
  const [s, set] = useState<S>(START);
  const mixed = s.q === '+' || s.q === '-';
  const p1 = mixed ? 50 : s.q === '1' ? 100 : 0;
  return {
    name: mixed ? '0 and 1 at once' : s.q,
    p0: `${100 - p1}%`, p1: `${p1}%`, w0: `${100 - p1}%`, w1: `${p1}%`,
    c0: s.c0, c1: s.c1, msg: s.msg,
    flip: () => set((x) => (x.q === '0' || x.q === '1'
      ? { ...x, q: x.q === '0' ? '1' : '0', msg: 'Flip turns 0 into 1 and 1 into 0, like a light switch.' }
      : { ...x, msg: 'Flipping an evenly mixed qubit leaves the odds at 50/50.' })),
    mix: () => set((x) => {
      if (x.q === '0') return { ...x, q: '+', msg: 'Mix puts the qubit in between: a 50/50 chance of each, until you look.' };
      if (x.q === '1') return { ...x, q: '-', msg: 'Mix puts the qubit in between: a 50/50 chance of each, until you look.' };
      const d = x.q === '+' ? '0' : '1';
      return { ...x, q: d, msg: 'Mixing again undoes the mix and returns a definite ' + d + '. Tossing a coin twice could never do that.' };
    }),
    measure: () => set((x) => {
      const was = x.q === '0' || x.q === '1';
      const r: Q = was ? x.q : Math.random() < 0.5 ? '0' : '1';
      return {
        q: r, c0: x.c0 + (r === '0' ? 1 : 0), c1: x.c1 + (r === '1' ? 1 : 0),
        msg: was ? 'It was already definite, so measuring just reads it: ' + r + '.' : 'You looked, so it had to choose. It is now a definite ' + r + '.',
      };
    }),
    reset: () => set(START),
  };
}
