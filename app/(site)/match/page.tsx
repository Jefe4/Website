import type { Metadata } from 'next';
import MatchLoader from '@/components/match/MatchLoader';
const FIELD_LINKS = [
  ['data-center-it', 'Data center & IT'],
  ['software', 'Software'],
  ['embedded-hardware', 'Embedded / hardware'],
  ['aerospace', 'Aerospace'],
  ['healthcare-tech', 'Healthcare tech'],
  ['frontier-ai', 'Frontier AI'],
] as const;
import '@/app/recruiter-match.css';

export const metadata: Metadata = {
  title: 'Match a job to my work · Jeffrey Gomez',
  description: 'Paste a job description. It is matched on your device against my résumé, skills and projects. Every match links to its proof.',
};

// Recruiter job match page (Dec 30, 2026). Static page; the matching runs in the browser only.
export default function Page() {
  return (
    <div className="da4e2742 theme-root rm-root">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="d02cdccc">
        <a className="db676de7" href="/">Jeffrey Gomez</a>
        <span className="sb-slot sb-push" />
        <a className="d7db103e" href="/Jeffrey-Gomez-resume.pdf">Résumé</a>
        <a className="dabc4c9b" href="/#contact">Get in touch</a>
      </header>
      <main id="main-content" className="rm-page">
        <div>
          <p className="rm-kicker">For recruiters</p>
          <h1 className="rm-h1">Match a job to my work.</h1>
          <p className="rm-lede">Paste a job description. It is matched on your device against my résumé, skills and projects. Every match links to its proof.</p>
        </div>
        <div className="rm-fields" role="group" aria-label="Field views">
          <span className="rm-fields-label">No job description? Open a field view:</span>
          {FIELD_LINKS.map(([slug, name]) => (
            <a key={slug} className="rm-chip" href={'/for/' + slug + '/'}>{name}</a>
          ))}
        </div>
        <MatchLoader mode="page" />
      </main>
      <footer className="dc34dde5">
        <div className="dac3d14f"><span>© 2026 Jeffrey Gomez</span> <span>Arlington, Virginia</span></div>
      </footer>
    </div>
  );
}
