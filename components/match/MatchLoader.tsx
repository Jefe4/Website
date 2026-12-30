'use client';
// Home short box loader: the interactive part loads only on interaction (focus, pointer or tap), so the home page's first load does not carry it.
import { useEffect, useRef, useState } from 'react';

type Props = { mode: 'home' | 'page' | 'field'; initialField?: string; samples?: { label: string; text: string }[] };

export default function MatchLoader(props: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const matchState = useState<React.ComponentType<Props> | null>(null);
  const MatchView = matchState[0];
  const setMatchView = matchState[1];
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      void import('./MatchApp').then((m) => setMatchView(() => m.default));
    };
    if (props.mode !== 'home') start();
    el.addEventListener('focusin', start);
    el.addEventListener('pointerenter', start);
    el.addEventListener('pointerdown', start);
    el.addEventListener('touchstart', start, { passive: true });
    return () => { el.removeEventListener('focusin', start); el.removeEventListener('pointerenter', start); el.removeEventListener('pointerdown', start); el.removeEventListener('touchstart', start); };
  }, [props.mode]);
  return (
    <div ref={ref} className="rm-loader">
      {MatchView ? <MatchView {...props} /> : (
        <div className="rm-card">
          <label className="rm-label" htmlFor="rm-jd-static">Paste the job description</label>
          <textarea className="rm-ta" id="rm-jd-static" rows={3} placeholder="Paste the job description here, or try a sample below." readOnly />
          <p className="rm-privacy">🔒 Your text stays in your browser. Nothing is sent or saved.</p>
          <noscript><p className="rm-note">The job match needs JavaScript. You can still <a href="/Jeffrey-Gomez-resume.pdf">download the résumé (PDF)</a>.</p></noscript>
        </div>
      )}
    </div>
  );
}
