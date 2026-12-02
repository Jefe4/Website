'use client';
// "Ask about Jeffrey" (home, #ask). State and handlers for the generated MainAsk component.
// Everything runs in the browser against the bundled data/ask-data.json: no fetch, no network.
import { useRef, useState } from 'react';
import data from '@/data/ask-data.json';
import { ask, preset, WORD, IDLE, type AskData, type Answer, type Status } from '@/lib/ask';

const DATA = data as unknown as AskData;
const LOOK: Record<Status, [string, string]> = {
  shown: ['var(--green-tint)', 'var(--green)'],
  partial: ['var(--amber-tint)', 'var(--amber-ink)'],
  gap: ['var(--white)', 'var(--ink-2)'],
};
const JD1 = "We are hiring an AI Engineer to build agentic systems with LLMs. You will write Python and TypeScript, deploy to AWS with Kubernetes, and own production ML pipelines. 5+ years of experience and a bachelor's degree required.";
const JD2 = 'Data Center Technician: rack and stack equipment, fiber cabling, troubleshooting hardware. Python scripting a plus. Bilingual Spanish preferred.';

type Asked = { label: string; answer: Answer };

export function useAskVals() {
  const [asked, setAsked] = useState<Asked | null>(null);
  const pending = useRef('');
  const answer = asked ? asked.answer : IDLE;
  const text = (t: string) => setAsked({ label: t, answer: ask(DATA, t) });

  const rows = answer.rows.map((r) => ({
    d: 'table-row',
    label: r.label,
    ev: r.evidence,
    href: r.href || '#ask',
    dl: r.href ? 'inline' : 'none',
    dt: r.href ? 'none' : 'inline',
    st: WORD[r.status],
    bg: LOOK[r.status][0],
    fg: LOOK[r.status][1],
  }));

  return {
    askQ: asked ? asked.label : '',
    askQd: asked ? 'block' : 'none',
    askIntro: answer.intro,
    askTd: rows.length ? 'block' : 'none',
    askSrc: 'Points to ' + answer.sources + (answer.sources === 1 ? ' page' : ' pages') + ' on this site',
    rows,
    askShipped: () => setAsked({ label: 'What has he shipped?', answer: preset(DATA, 'shipped') }),
    askWeakest: () => setAsked({ label: 'What is he weakest at?', answer: preset(DATA, 'weakest') }),
    askJd1: () => text(JD1),
    askJd2: () => text(JD2),
    askTyped: (ev: React.FormEvent<HTMLTextAreaElement>) => { pending.current = ev.currentTarget.value; },
    askGo: () => {
      const v = pending.current;
      setAsked({ label: v.length > 220 ? v.slice(0, 220) + '…' : (v || '(nothing typed)'), answer: ask(DATA, v) });
    },
  };
}
