// Mission Control, design history: how the isometric office changed over time (from the app's git log) and six
// world office styles drawn as concepts. A sub-page of the Mission Control case study.
import McOfficeEvolution from '@/components/showcase/McOfficeEvolution';
import McOfficeStyles from '@/components/showcase/McOfficeStyles';

export default function CaseMissionControlOfficePage() {
  return (
    <div className="da4e2742 theme-root">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="d02cdccc">
        <a className="d753be35" href="/">Jeffrey Gomez</a>
        <nav className="d4624ff5" aria-label="Main">
          <a className="d7db103e" href="/work/mission-control/">← Mission Control</a>
          <a className="dabc4c9b" href="/#contact">Get in touch</a>
          <span className="sb-slot" />
        </nav>
      </header>
      <main id="main-content">
        <section className="d2178183">
          <p className="d2240b9e">Mission Control · Design history</p>
          <h1 className="d4d47f1b">How the office was designed</h1>
          <p className="d66c2335">The Mission Control office has changed shape since October 30, 2026. Below, the changes are in order with the app&apos;s real pictures, and then the same office is drawn in six styles from around the world.</p>
          <p className="mo-jump">
            <a href="#evolution">How the office changed</a>
            <a href="#world-styles">Same office, six ways</a>
          </p>
        </section>
        <McOfficeEvolution />
        <McOfficeStyles />
      </main>
      <footer className="dc34dde5">
        <div className="da55c15d">
          <a className="d535d683" href="/work/mission-control/">← Mission Control case study</a>
          <a className="d535d683" href="/#work">All work →</a>
        </div>
      </footer>
    </div>
  );
}
