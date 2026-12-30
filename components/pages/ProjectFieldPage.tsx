// A project page for work that has no picture to show yet: plain line, stage by layer, what works,
// what is not done, technical notes and code excerpts. All text comes from data/portfolio-data.json.
import TechNotes from '@/components/TechNotes';
import { projectByName } from '@/lib/portfolio';
import type { ReactNode } from 'react';
import ResultFirst from '@/components/match/ResultFirst';

const MARK: Record<string, string> = { done: 'Works', progress: 'In progress', planned: 'Not started' };

export default function ProjectFieldPage({ name, afterHero, beforeNotes }: { name: string; afterHero?: ReactNode; beforeNotes?: ReactNode }) {
  const p = projectByName(name);
  const works = p.features.filter((f) => f.state !== 'planned');
  // An item appears once: under "What works so far" if done or in progress, under "What is not done" only if planned.
  const notDone = p.features.filter((f) => f.state === 'planned');
  return (
    <div className="da4e2742 theme-root">
      <a className="skip-link" href="#main-content">{'Skip to content'}</a>
      <header className="d02cdccc">
        <a className="d753be35" href="/">{'Jeffrey Gomez'}</a>
        <nav className="d4624ff5" aria-label="Main">
          <a className="d7db103e" href="/projects/">{'← All projects'}</a>
          <a className="dabc4c9b" href="/#contact">{'Get in touch'}</a>
          <span className="sb-slot" />
        </nav>
      </header>
      <main id="main-content">
        <section className="d2178183">
          <p className="d2240b9e">{`${p.field} · ${p.status}`}</p>
          <h1 className="d4d47f1b">{p.name}</h1>
          <p className="d66c2335">{p.plain}</p>
          <div className="df6137ef">
            <div className="d8a10a8f"><span className="d01402e7">{'Built with'}</span><span className="d7da4e82">{p.tech}</span></div>
            <div className="d8a10a8f"><span className="d01402e7">{'Status'}</span><span className="d7da4e82">{p.status}</span></div>
          </div>
        </section>
        <ResultFirst name={name} />
        {afterHero}
        {p.stage ? (
          <section className="d767a2c8" aria-label="Where it stands">
            <h2 className="dc80d679">{'Where it stands'}</h2>
            <dl className="pf-stage" aria-label={`${p.name}: by layer`}>
              {Object.entries(p.stage).map(([k, v]) => (
                <div key={k} className="pf-stage-row"><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </section>
        ) : null}
        <section className="d767a2c8">
          <h2 className="dc80d679">{'What works so far'}</h2>
          <ul className="pf-features" aria-label={`${p.name}: what works`}>
            {works.map((f) => (
              <li key={f.text} className="pf-feature"><span className={`pf-dot pf-dot-${f.state}`} aria-hidden="true" /><span>{f.text}<span className="pf-sr">{` (${MARK[f.state]})`}</span></span></li>
            ))}
          </ul>
        </section>
        {notDone.length ? (
          <section className="d767a2c8">
            <h2 className="dc80d679">{'What is not done'}</h2>
            <ul className="pf-features" aria-label={`${p.name}: not done`}>
              {notDone.map((f) => (
                <li key={f.text} className="pf-feature"><span className={`pf-dot pf-dot-${f.state}`} aria-hidden="true" /><span>{f.text}<span className="pf-sr">{` (${MARK[f.state]})`}</span></span></li>
              ))}
            </ul>
          </section>
        ) : null}
        {beforeNotes}
        <TechNotes name={name} />
        <section className="d2432df0">
          <div className="d2535f62">
            <h2 className="d77c7927">{'How it was built'}</h2>
            <p className="daca5bf4">{'AI agents wrote most of the code under my direction. I decide what gets built and I approve anything that ships.'}</p>
          </div>
        </section>
      </main>
      <footer className="dc34dde5">
        <div className="da55c15d">
          <a className="d535d683" href="/projects/">{'← All projects'}</a>
          <a className="d535d683" href="/#work">{'Next: All work →'}</a>
        </div>
      </footer>
    </div>
  );
}
