import MatchLoader from './MatchLoader';
const FIELD_LINKS = [
  ['data-center-it', 'Data center & IT'],
  ['software', 'Software'],
  ['embedded-hardware', 'Embedded / hardware'],
  ['aerospace', 'Aerospace'],
  ['healthcare-tech', 'Healthcare tech'],
  ['frontier-ai', 'Frontier AI'],
] as const;
import '@/app/recruiter-match.css';

// Home short box for recruiters (Dec 30, 2026), just before the contact section.
export default function HomeJobMatch() {
  return (
    <section className="rm-sec" id="job-match" aria-labelledby="rm-home-h">
      <div className="rm-wrap">
        <p className="rm-kicker">For recruiters</p>
        <h2 className="rm-h2" id="rm-home-h">Have a job in mind? See how it lines up.</h2>
        <p className="rm-lede">Paste a job description. The page checks it against my résumé, skills and projects, right here in your browser, and shows what matches with links to the proof.</p>
        <MatchLoader mode="home" />
        <div className="rm-fields" role="group" aria-label="Field views">
          <span className="rm-fields-label">No job description? Open a field view:</span>
          {FIELD_LINKS.map(([slug, name]) => (
            <a key={slug} className="rm-chip" href={'/for/' + slug + '/'}>{name}</a>
          ))}
        </div>
        <p className="rm-note"><a className="rm-link" href="/match/">Open the full match page →</a></p>
      </div>
    </section>
  );
}
