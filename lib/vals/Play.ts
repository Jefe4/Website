'use client';
// Control room: status filter (dims non-matching units to 22%) and one-open-at-a-time units.
import { useState } from 'react';

const KEYS = ['all', 'live', 'work', 'prog', 'early', 'rest'] as const;
type K = (typeof KEYS)[number];
// From the design (2026-12-02 projects update); tests check these against data/projects.json.
export const COUNTS: Record<K, number> = { all: 42, live: 5, work: 20, prog: 13, early: 2, rest: 2 };
export const UNIT_COUNT = 44; // highest unit index is 43 (U44); indices are ids, not a count

type Chip = { fg: string; bg: string; bd: string; on: boolean };

export function useVals() {
  const [filter, setFilter] = useState<K>('all');
  const [open, setOpen] = useState(0);
  const out: Record<string, unknown> = { showing: `showing ${COUNTS[filter]} of 42 units` };
  for (const k of KEYS) {
    const on = filter === k;
    out['c_' + k] = { fg: on ? 'var(--room-bg)' : 'var(--room-ink)', bg: on ? 'var(--room-ink)' : 'transparent', bd: on ? 'var(--room-ink)' : 'var(--room-line)', on } as Chip;
    out['g_' + k] = () => setFilter(k);
    if (k !== 'all') out['f_' + k] = filter === 'all' || on ? 1 : 0.22;
  }
  for (let i = 0; i < UNIT_COUNT; i++) {
    const on = open === i;
    out['p' + i] = on ? 'flex' : 'none';
    out['b' + i] = on ? 'var(--room-open)' : 'transparent';
    out['m' + i] = on ? '−' : '+';
    out['x' + i] = on;
    out['o' + i] = () => setOpen((cur) => (cur === i ? -1 : i));
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return out as any;
}
