'use client';
// Threat demo (home, #demo). Re-implements the design's renderVals(): six states 0-5,
// Play/Pause, Next step, Reset; Play advances every 2.4 s and stops at step 5.
import { useCallback, useEffect, useRef, useState } from 'react';

type Look = [string, string, string];
const LOOKS: Record<string, Look> = {
  OK: ['var(--white)', 'var(--border)', 'var(--ink-2)'],
  Checking: ['var(--paper)', 'var(--line-strong)', 'var(--ink-2)'],
  Flagged: ['var(--amber-tint)', 'var(--amber)', 'var(--amber-ink)'],
  Quarantined: ['var(--ink)', 'var(--ink)', 'var(--white)'],
  Checked: ['var(--blue-tint)', 'var(--blue)', 'var(--blue)'],
  'Fix in test': ['var(--frame)', 'var(--ink)', 'var(--ink)'],
  Patched: ['var(--green-tint)', 'var(--green)', 'var(--green)'],
};
const TABLE = [
  ['OK', 'OK', 'OK', 'OK', 'OK'],
  ['Checking', 'Checking', 'Checking', 'Checking', 'Checking'],
  ['OK', 'Flagged', 'Flagged', 'OK', 'OK'],
  ['OK', 'Quarantined', 'Checked', 'OK', 'OK'],
  ['OK', 'Fix in test', 'Checked', 'OK', 'OK'],
  ['OK', 'Patched', 'Patched', 'OK', 'OK'],
];
const LOGS = [
  'All five systems are running normally. Press Play to start.',
  'Watchtower: new vulnerability published. Checking five systems.',
  'Watchtower: Web app and Database use the affected component.',
  'Swarm: scanned Web app and Database. One suspicious file on Web app moved to quarantine after confirmation. Nothing deleted.',
  'PenTesting: fix drafted and running against a copy of Web app.',
  'Novum: new check added to the test suite. Fix is waiting for your approval.',
];
export const STEP_MS = 2400;

type Node = { bg: string; bd: string; fg: string; st: string };
type Tl = { bg: string; bd: string; op: number; mark: string };

export function useVals() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepRef = useRef(0);
  stepRef.current = step;

  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  }, []);
  useEffect(() => stop, [stop]);

  const next = () => { stop(); setPlaying(false); setStep((s) => Math.min(5, s + 1)); };
  const reset = () => { stop(); setPlaying(false); setStep(0); };
  const toggle = () => {
    if (playing) { stop(); setPlaying(false); return; }
    stop();
    const first = stepRef.current >= 5 ? 1 : stepRef.current + 1;
    setStep(first); stepRef.current = first;
    setPlaying(true);
    timer.current = setInterval(() => {
      const n = stepRef.current + 1;
      if (n >= 5) { stop(); stepRef.current = 5; setStep(5); setPlaying(false); }
      else { stepRef.current = n; setStep(n); }
    }, STEP_MS);
  };

  const n = TABLE[step].map((st) => { const l = LOOKS[st]; return { bg: l[0], bd: l[1], fg: l[2], st } as Node; });
  const t = [1, 2, 3, 4, 5].map((j): Tl =>
    step === j ? { bg: 'var(--white)', bd: 'var(--ink)', op: 1, mark: 'Now' }
      : step > j ? { bg: 'var(--paper)', bd: 'var(--rule)', op: 1, mark: 'Done' }
        : { bg: 'transparent', bd: 'var(--rule)', op: 0.8, mark: '' }); // design: 0.7; raised to 0.8 for 4.5:1 text contrast (axe)

  return {
    stepNo: step,
    log: LOGS[step],
    playLabel: playing ? 'Pause' : step >= 5 ? 'Replay' : 'Play',
    n0: n[0], n1: n[1], n2: n[2], n3: n[3], n4: n[4],
    t1: t[0], t2: t[1], t3: t[2], t4: t[3], t5: t[4],
    next, reset, toggle,
  };
}
