'use client';
// Case-study tour: one screenshot at a time, Back and Next wrap around.
import { useState } from 'react';

export function makeTour(n: number) {
  return function useVals() {
    const [cur, setCur] = useState(0);
    const out: Record<string, unknown> = {
      tno: cur + 1,
      tnext: () => setCur((c) => (c + 1) % n),
      tprev: () => setCur((c) => (c + n - 1) % n),
    };
    for (let i = 0; i < n; i++) {
      const on = cur === i;
      out['td' + i] = on ? 'block' : 'none';
      out['tb' + i] = { bg: on ? 'var(--white)' : 'transparent', fg: on ? 'var(--ink)' : 'var(--white)', bd: on ? 'var(--white)' : 'var(--ink-line)', on };
      out['tg' + i] = () => setCur(i);
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return out as any;
  };
}
