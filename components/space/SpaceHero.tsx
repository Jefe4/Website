// Space home hero (branch space-home, 11 Dec 2026; r4). Server component.
// r4: the globe is an atmospheric backdrop behind the headline. It is not presented as any particular app: every panel,
// heading and link that framed it as Perspective or Watchtower is gone (Jeffrey, 11:33 AM ET). On wide screens with motion
// allowed the stage is pinned while you scroll: the headline sits in front of the globe, the globe keeps turning and
// grows, then the headline and globe fade and hand off to the work below. Phones, reduced motion and no script get the
// plain stacked layout. The globe and the stars are drawn after load by lib/space/engine.ts (via SpaceBoot).
// Styles: app/space-home.css. Wording: lib/space/copy.ts.
import { COPY } from '@/lib/space/copy';
import { assertNoSampleInProduction } from '@/lib/space/guard';
import SpaceBoot from './SpaceBoot';

// The parts of the hero that render sample or placeholder text. None do. If one is ever added it must be named here,
// and a production build then stops (lib/space/guard.ts).
const SAMPLE_PARTS: readonly string[] = [];
// Set before the hero is parsed, so the pinned layout is there from the first paint (no shift). Without script the
// attribute never appears and the hero stays as the plain stacked layout.
const MARK = "document.documentElement.setAttribute('data-sh-js','')";

export default function SpaceHero() {
  assertNoSampleInProduction(SAMPLE_PARTS);
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: MARK }} />
      <section className="sh-hero" id="space" aria-labelledby="sh-title" data-sh-root="">
        <a className="sh-skip" href="#after-globe">{COPY.skip}</a>
        <div className="sh-stage" data-sh-stage="" data-step="1">
          <div className="sh-sky" aria-hidden="true">
            {/* Plain colour where the three nebula layers will go (far, middle, near). No generated art yet. */}
            <div className="sh-neb sh-neb-far" data-nebula="far" />
            <div className="sh-neb sh-neb-mid" data-nebula="mid" />
            <div className="sh-neb sh-neb-near" data-nebula="near" />
            <canvas className="sh-stars" data-sh-stars="" />
          </div>

          <div className="sh-globe-box" aria-hidden="true">
            <canvas className="sh-globe" data-sh-globe="" />
          </div>

          <div className="sh-arrive">
            <p className="sh-eyebrow">{COPY.eyebrow}</p>
            <h1 id="sh-title" className="sh-title">{COPY.title1}<em>{COPY.title2}</em></h1>
            <p className="sh-hint" aria-hidden="true">{COPY.scrollHint + ' ↓'}</p>
          </div>
        </div>
      </section>
      <div className="sh-under" id="after-globe">
        <div className="sh-under-copy">
          <p className="sh-intro">{COPY.intro}</p>
          <p className="sh-roles">{'Open to roles in embedded and hardware, AI and software engineering, security and infrastructure · Arlington, Virginia · Hybrid preferred · can start within a few weeks'}</p>
        </div>
        <div className="sh-ctas">
          <a className="sh-cta" href="#work">{'Step inside the work ↓'}</a>
          <a className="sh-cta-2" href="/Jeffrey-Gomez-resume.pdf">{'Download résumé'}</a>
        </div>
      </div>
      <SpaceBoot />
    </>
  );
}
