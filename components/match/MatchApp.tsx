'use client';
// The paste box and its results. The matcher and its data are a separate chunk, loaded only when the visitor
// focuses the box, presses a button or opens a field view. The pasted text stays in this component's state:
// it is never sent, never saved, and never written to the URL.
import { useEffect, useRef, useState } from 'react';
import MatchResults, { AdaptabilityCard, FieldButtons, QABlock } from './MatchResults';
import type { MatchResult } from '@/lib/job-match';
import sampleData from '@/data/match-samples.json';

type Engine = typeof import('@/lib/job-match');

export default function MatchApp({
  mode, initialField, samples = sampleData,
}: {
  mode: 'home' | 'page' | 'field';
  initialField?: string;
  samples?: { label: string; text: string }[];
}) {
  const [text, setText] = useState('');
  const [engine, setEngine] = useState<Engine | null>(null);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [override, setOverride] = useState<string | null>(initialField || null);
  const [detected, setDetected] = useState<string | null>(null);
  const [full, setFull] = useState(mode !== 'home');
  const loading = useRef<Promise<Engine> | null>(null);

  const load = () => {
    if (!loading.current) loading.current = import('@/lib/job-match').then((m) => { setEngine(m); return m; });
    return loading.current;
  };

  useEffect(() => {
    if (mode === 'field' && initialField) {
      void load().then((m) => {
        setResult(m.fieldView(initialField));
        setDetected(initialField);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const run = async (src: string, field: string | null) => {
    const m = engine || (await load());
    const r = m.matchJob(src, field);
    setResult(r);
    if (!field) setDetected(r.field?.id || null);
  };

  const onField = (id: string | null) => {
    const next = id || detected;
    setOverride(next);
    if (text.trim()) void run(text, id);
    else if (next) void load().then((m) => setResult(m.fieldView(next)));
  };

  const id = 'rm-jd-' + mode;
  return (
    <div className="rm-app" data-mode={mode}>
      {mode !== 'field' ? (
        <div className={mode === 'home' ? 'rm-home' : 'rm-input-row'}>
          <div className="rm-card rm-input">
            <label className="rm-label" htmlFor={id}>Paste the job description</label>
            <textarea
              className="rm-ta"
              id={id}
              rows={mode === 'home' ? 4 : 12}
              value={text}
              placeholder="Paste the job description here, or try a sample below."
              onFocus={() => { void load(); }}
              onChange={(e) => setText(e.target.value)}
            />
            <p className="rm-privacy">🔒 Your text stays in your browser. Nothing is sent or saved.</p>
            <div className="rm-actions">
              <button type="button" className="rm-btn" onClick={() => { setOverride(null); void run(text, null); }}>Match this job</button>
              <button type="button" className="rm-btn-2" onClick={() => { setText(''); setResult(null); setOverride(null); setDetected(null); }}>Clear</button>
            </div>
            {samples.length ? (
              <div className="rm-samples" aria-label="Sample job descriptions">
                {samples.map((s) => (
                  <button key={s.label} type="button" className="rm-chip" onClick={() => { setText(s.text); setOverride(null); void run(s.text, null); }}>{s.label}</button>
                ))}
              </div>
            ) : null}
          </div>
          {mode === 'home' ? (
            <div className="rm-side">
              {result && !result.empty ? (
                <>
                  <MatchResults r={result} mode="short" />
                  <div className="rm-actions">
                    <button type="button" className="rm-btn" onClick={() => setFull(true)}>See the full match →</button>
                  </div>
                </>
              ) : (
                <div className="rm-card">
                  <p className="rm-kicker">What you get</p>
                  <p>The field the job looks like, each requirement marked Direct match, Related experience or Not shown on this site, split into required and preferred, with links to the proof. Then my résumé reordered for the job and the most relevant projects.</p>
                  <p className="rm-note">Paste a job description first.</p>
                </div>
              )}
            </div>
          ) : null}
        </div>
      ) : (
        <FieldButtons current={initialField} />
      )}
      {mode === 'page' || mode === 'field' || (mode === 'home' && full) ? (
        result && !result.empty ? (
          <MatchResults r={result} mode="full" onField={mode === 'field' ? undefined : onField} detected={detected} />
        ) : mode === 'page' ? (
          <>
            <AdaptabilityCard />
            <QABlock relocation={true} />
          </>
        ) : null
      ) : null}
    </div>
  );
}
