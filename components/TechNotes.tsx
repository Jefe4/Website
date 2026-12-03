'use client';
// Technical notes (problem and limits, parts, stack and why, testing) and code excerpts for one project,
// read from data/portfolio-data.json and data/snippets.json. An excerpt is plain monospace text, no
// highlighting library, and is shown exactly as it is in the project's file.
import { useEffect, useRef } from 'react';
import { projectByName, snippetsFor } from '@/lib/portfolio';

export function Excerpts({ name }: { name: string }) {
  const list = snippetsFor(name);
  if (!list.length) return null;
  return (
    <div className="tn-excerpts">
      {list.map((s) => (
        <figure key={s.file} className="tn-fig">
          <figcaption className="tn-cap">
            <span className="tn-title">{s.title}</span>
            <span className="tn-file">{s.file}</span>
          </figcaption>
          <pre className="tn-pre" tabIndex={0} role="region" aria-label={`Code from ${s.file}`}><code>{s.code}</code></pre>
          <p className="tn-why"><strong>{'Why it matters: '}</strong>{s.why}</p>
        </figure>
      ))}
    </div>
  );
}

export function NotesBody({ name }: { name: string }) {
  const n = projectByName(name).notes;
  if (!n) return null;
  return (
    <dl className="tn-list">
      <div><dt>{'Problem and limits'}</dt><dd>{n.limits}</dd></div>
      <div><dt>{'Parts'}</dt><dd>{n.parts}</dd></div>
      <div><dt>{'Stack and why'}</dt><dd>{n.why}</dd></div>
      <div><dt>{'Testing'}</dt><dd>{n.testing}</dd></div>
    </dl>
  );
}

// The block on a project page: a <details>, open by default at 900 px and wider.
export default function TechNotes({ name }: { name: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (window.matchMedia('(min-width: 900px)').matches && ref.current) ref.current.open = true;
  }, []);
  if (!projectByName(name).notes) return null;
  return (
    <section className="d767a2c8 tn-section" aria-label="Technical notes">
      <details ref={ref} className="tn-details">
        <summary className="tn-summary"><h2 className="dc80d679">{'Technical notes'}</h2></summary>
        <NotesBody name={name} />
        <Excerpts name={name} />
      </details>
    </section>
  );
}
