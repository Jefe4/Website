'use client';
// F6: replay of a real recorded Surveyor run, line by line. The page loads with the full text
// shown (also the no-JavaScript and reduced-motion view). Play starts it over: commands are typed,
// output lines appear after a short pause. Under reduced motion Play shows every line at once.
import { useEffect, useRef, useState } from 'react';
import type { Terminal } from '@/lib/showcase';
import { useReducedMotion } from '@/lib/vals/useReducedMotion';

export const LINE_MS = 420; // pause before an output line appears
export const CHAR_MS = 14; // typing speed for commands
export const TYPE_CAP_MS = 900; // longest time spent typing one command

export default function TerminalReplay({ data, id }: { data: Terminal; id: string }) {
  const reduced = useReducedMotion();
  const total = data.lines.length;
  const [n, setN] = useState(total); // lines fully shown
  const [chars, setChars] = useState(0); // characters typed on line n
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const st = useRef({ n: total, chars: 0 });
  const clear = () => { if (timer.current) clearTimeout(timer.current); timer.current = null; };
  useEffect(() => clear, []);

  const set = (nn: number, cc: number) => { st.current = { n: nn, chars: cc }; setN(nn); setChars(cc); };

  const tick = () => {
    const { n: cn, chars: cc } = st.current;
    if (cn >= total) { clear(); setPlaying(false); return; }
    const line = data.lines[cn];
    if (line.startsWith('$')) {
      const step = Math.max(1, Math.ceil(line.length / (TYPE_CAP_MS / CHAR_MS)));
      const next = cc + step;
      if (next >= line.length) { set(cn + 1, 0); timer.current = setTimeout(tick, LINE_MS); }
      else { set(cn, next); timer.current = setTimeout(tick, CHAR_MS); }
    } else {
      set(cn + 1, 0);
      timer.current = setTimeout(tick, LINE_MS);
    }
  };

  const play = () => {
    if (playing) { clear(); setPlaying(false); return; }
    if (reduced) { clear(); set(total, 0); return; }
    const start = st.current.n >= total ? 0 : st.current.n;
    set(start, 0);
    setPlaying(true);
    timer.current = setTimeout(tick, LINE_MS);
  };
  const nextLine = () => { clear(); setPlaying(false); set(Math.min(total, (st.current.n >= total ? 0 : st.current.n) + 1), 0); };
  const startOver = () => { clear(); setPlaying(false); set(0, 0); };

  const label = playing ? 'Pause' : n >= total ? 'Play again' : 'Play';
  const shown = Math.max(1, n);
  const curStep = n === 0 ? -1 : data.steps.at(Math.min(total, n) - 1) ?? -1;
  const cls = (l: string) => (l.startsWith('$') ? 'sc-t-cmd' : l.startsWith('REFUSED') ? 'sc-t-refused' : 'sc-t-out');
  return (
    <div className="sc-term-wrap" id={id}>
      <div className="sc-term">
        <div className="sc-term-head"><span className="sc-term-dots" aria-hidden="true">● ● ●</span><span>{data.title}</span></div>
        <div className="sc-term-screen" role="img" aria-label={`Terminal replay, line ${Math.min(n, total)} of ${total}. The full text is under the replay.`}>
          {data.lines.slice(0, n).map((l, i) => (<div key={i} className={cls(l)}>{l}</div>))}
          {n < total && chars > 0 && (<div className={cls(data.lines[n])}>{data.lines[n].slice(0, chars)}<span className="sc-t-caret" aria-hidden="true">▍</span></div>)}
          {n < total && chars === 0 && (<div className="sc-t-out"><span className="sc-t-caret" aria-hidden="true">▍</span></div>)}
        </div>
        <div className="sc-term-ctrls">
          <button type="button" className="sc-btn sc-btn-dark" onClick={play}>{label}</button>
          <button type="button" className="sc-btn" onClick={nextLine}>Next line</button>
          <button type="button" className="sc-btn" onClick={startOver}>Start over</button>
          <span className="sc-term-count" aria-live="polite">{`Line ${n === 0 ? 0 : shown} of ${total}`}</span>
        </div>
      </div>
      <div className="sc-term-side">
        <h3 className="sc-term-side-h">What you are watching</h3>
        <ol className="sc-term-steps">
          {data.side.map((s, i) => (
            <li key={s} className={i === curStep ? 'is-on' : undefined} aria-current={i === curStep ? 'step' : undefined}>{s}</li>
          ))}
        </ol>
      </div>
      <details className="sc-term-full">
        <summary>Read the full text</summary>
        <pre>{data.lines.join('\n')}</pre>
      </details>
    </div>
  );
}
