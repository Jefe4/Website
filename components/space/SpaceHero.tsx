// Space home hero (branch space-home, 11 Dec 2026; r3). Server component.
// Five steps on one pinned globe: Arrive, Step in, Explore, The shift, The reveal. r3: the hero shows no live or sample data
// (no headlines, no service status, no exploited-flaw list) and makes no outside request. Every panel is plain HTML that reads
// out, works with the keyboard and stays when scripting is off; the globe and the stars are drawn after load by
// lib/space/engine.ts (via SpaceBoot). Styles: app/space-home.css. Wording: lib/space/copy.ts.
import { COPY } from '@/lib/space/copy';
import { REGIONS } from '@/lib/space/data';
import { assertNoSampleInProduction } from '@/lib/space/guard';
import SpaceBoot from './SpaceBoot';

const PERSPECTIVE_APP = 'https://perspective-web-azure.vercel.app';
const WATCHTOWER_APP = 'https://watchtower-web-rust.vercel.app';
// The parts of the hero that render sample or placeholder text. None do. If one is ever added it must be named here,
// and a production build then stops (lib/space/guard.ts).
const SAMPLE_PARTS: readonly string[] = [];
// Set before the hero is parsed, so the pinned layout is there from the first paint (no shift). Without script the
// attribute never appears and the hero stays as plain stacked sections with the real capture.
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

          <div className="sh-arrive">
            <p className="sh-eyebrow">{COPY.eyebrow}</p>
            <h1 id="sh-title" className="sh-title">{COPY.title1}<em>{COPY.title2}</em></h1>
            <p className="sh-hint" aria-hidden="true">{COPY.scrollHint + ' ↓'}</p>
          </div>

          <div className="sh-globe-box">
            <canvas className="sh-globe" data-sh-globe="" role="img" aria-label={COPY.globeLabel} />
            <noscript>
              <img className="sh-capture" src="/assets/perspective-1024.webp" srcSet="/assets/perspective-640.webp 640w, /assets/perspective-1024.webp 1024w" sizes="(max-width: 820px) 100vw, 900px"
                width={1024} height={640} alt="Perspective showing a globe with story clusters over North America and Europe" />
              <span className="sh-capture-cap">{COPY.noscript + ' '}<a href="/work/perspective/">{COPY.revealP}</a>{' '}<a href={PERSPECTIVE_APP}>{COPY.openPerspective}</a></span>
            </noscript>
          </div>

          <div className="sh-frame sh-frame-a" aria-hidden="true" />
          <div className="sh-frame sh-frame-b" aria-hidden="true" />

          <div className="sh-part sh-part-p" data-part="p" aria-labelledby="sh-p-h">
            <div className="sh-part-head">
              <p className="sh-kicker">{COPY.pKicker}</p>
              <h2 id="sh-p-h" className="sh-h2">{COPY.pHeading}</h2>
            </div>
            <div className="sh-face sh-face-a" data-face="p">
              <h3 className="sh-h3">{COPY.pTitle}</h3>
              <p className="sh-copy">{COPY.pText}</p>
              <p className="sh-links"><a href={PERSPECTIVE_APP}>{COPY.openPerspective}</a></p>
            </div>
            <div className="sh-face sh-face-b" data-face="p">
              <h3 className="sh-h3">{COPY.turnTitle}</h3>
              <div className="sh-turn" role="group" aria-label={COPY.turnLabel}>
                {REGIONS.map((r, i) => (
                  <button key={r.label} type="button" className="sh-chip sh-chip-turn" data-turn={String(i)}>{r.label}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="sh-reveal" aria-labelledby="sh-reveal-h">
            <h2 id="sh-reveal-h" className="sh-h2 sh-reveal-h">{COPY.revealTitle}</h2>
            <p className="sh-reveal-t">{COPY.revealText}</p>
            <p className="sh-reveal-l"><a href="/work/perspective/">{COPY.revealP}</a> <a href="/work/watchtower/">{COPY.revealW}</a></p>
          </div>

          <div className="sh-part sh-part-w" data-part="w" aria-labelledby="sh-w-h">
            <div className="sh-part-head">
              <p className="sh-kicker">{COPY.wKicker}</p>
              <h2 id="sh-w-h" className="sh-h2">{COPY.wHeading}</h2>
            </div>
            <div className="sh-face sh-face-a" data-face="w">
              <h3 className="sh-h3">{COPY.wTitle}</h3>
              <p className="sh-copy">{COPY.wText}</p>
            </div>
            <div className="sh-face sh-face-b" data-face="w">
              <h3 className="sh-h3">{COPY.moreTitle}</h3>
              <p className="sh-links"><a href={WATCHTOWER_APP}>{COPY.openWatchtower}</a></p>
            </div>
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
