// Surveyor project page (16 Dec 2026). Same layout classes as the other /work/ case studies.
import ResultFirst from '@/components/match/ResultFirst';
// The body is the approved copy, word for word, split into paragraphs and nothing more.
// Approved: Jeffrey 2026-12-16 08:33 ET PenTesting chat (relayed word for word). Copy "Yes, use it as written"; screenshots "Yes, use all four"; ship "Later today".

const SHOTS = [
  {
    name: 'surveyor-perspective',
    width: 1440,
    height: 1140,
    alt: 'Surveyor overview for a local copy of my Perspective desktop app: a green A grade, 93 out of 100, Excellent, with 0 critical, 0 high, 0 medium, 4 low and 2 info findings, a donut chart of the 6 findings, a bar chart of where the problems are, and a timeline of the check-up',
  },
  {
    name: 'surveyor-overview',
    width: 1440,
    height: 1328,
    alt: 'Surveyor overview on its dark theme for a practice demo app: an F grade, 8 out of 100, At risk, with severity cards for critical 0, high 3, medium 5, low 10 and info 5, a donut chart of the 23 findings, a bar chart of where the problems are, and a timeline of the check-up',
  },
  {
    name: 'surveyor-findings',
    width: 1280,
    height: 170,
    alt: 'The top of the Surveyor Findings tab: a summary strip reading What Surveyor found, with critical 0, high 3, medium 5, low 6 and info 4, and 18 kinds of problem across 6 pages',
  },
  {
    name: 'surveyor-how',
    width: 1280,
    height: 1572,
    alt: 'The Surveyor How it works tab, which compares Surveyor to a careful home inspector: the four steps scope check, look around, double-check and report, a list of what it never does, how the A to F score works, and what the severity colours mean',
  },
];

function Shot({ s, hero }: { s: (typeof SHOTS)[number]; hero?: boolean }) {
  return (
    <img
      src={`/assets/${s.name}-1440.webp`}
      srcSet={`/assets/${s.name}-640.webp 640w, /assets/${s.name}-1024.webp 1024w, /assets/${s.name}-1440.webp 1440w`}
      sizes="(max-width: 1200px) 100vw, 1136px"
      width={s.width}
      height={s.height}
      decoding="async"
      {...(hero ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
      className="dd0c4f90"
      alt={s.alt}
      style={{ height: 'auto' }}
    />
  );
}

export default function CaseSurveyorPage() {
  return (
    <div className="da4e2742 theme-root">
      <a className="skip-link" href="#main-content">
        {'Skip to content'}
      </a>{' '}
      <header className="d02cdccc">
        {' '}
        <a className="d753be35" href="/">
          {'Jeffrey Gomez'}
        </a>{' '}
        <nav className="d4624ff5" aria-label="Main">
          <a className="d7db103e" href="/#work">
            {'← All work'}
          </a>
          <a className="dabc4c9b" href="/#contact">
            {'Get in touch'}
          </a>
          <span className="sb-slot" />
        </nav>{' '}
      </header>{' '}
      <main id="main-content">
        {' '}
        <section className="d2178183">
          {' '}
          <p className="d2240b9e">{'Security · Working build'}</p>{' '}
          <h1 className="d4d47f1b">{'Surveyor'}</h1>{' '}
          <p className="d66c2335">
            {
              "Surveyor is a security testing tool I built to check software I own. It finds problems and reports them, and it never exploits anything. It's written in plain Python with no outside libraries."
            }
          </p>{' '}
          <Shot s={SHOTS[0]} hero />{' '}
        </section>
        <ResultFirst name={'Surveyor'} />
{' '}
        <section className="d767a2c8">
          {' '}
          <div className="de47b9af">
            {' '}
            <p className="d2a0ca83">
              {
                "Every run has to pass a scope check and an authorization check, and it has time and request limits, a kill switch, automatic hiding of secrets, and an audit log that can't be quietly altered."
              }
            </p>{' '}
            <p className="d2a0ca83">
              {
                'Results show up in a plain-English dashboard: an A–F grade with a one-line verdict, severity cards, and a card for each finding that explains the issue with an everyday comparison and gives the fix.'
              }
            </p>{' '}
          </div>{' '}
          <Shot s={SHOTS[1]} />{' '}
          <Shot s={SHOTS[2]} />{' '}
        </section>{' '}
        <section className="d767a2c8">
          {' '}
          <div className="de47b9af">
            {' '}
            <p className="d2a0ca83">
              {
                'Its first real review was of my Perspective desktop app, which scored an A (93/100) with no critical, high or medium findings.'
              }
            </p>{' '}
            <p className="d2a0ca83">
              {
                'It also checks downloads before anything gets installed: approved sources only, checksum and signature checks, and archives inspected without running them. It has 239 automated tests.'
              }
            </p>{' '}
          </div>{' '}
          <Shot s={SHOTS[3]} />{' '}
        </section>{' '}
      </main>{' '}
      <footer className="dc34dde5">
        <div className="da55c15d">
          <a className="d535d683" href="/#work">
            {'← All work'}
          </a>
          <a className="d535d683" href="/projects/">
            {'All projects →'}
          </a>
        </div>
      </footer>{' '}
    </div>
  );
}
