// Space home hero (branch layered-scenes, 11 Dec 2026; Phase 1 of the layered-scenes brief). Server component.
// Stack, back to front: far layer (generated nebula), code-drawn stars, headline, code-drawn globe, near layer (generated
// dust and ice at the corners). At rest the globe sits low and only its top edge meets the bottom of the headline's second
// line; as you scroll the globe rises over the words and grows while the near layer passes the camera.
// The scene pictures are NOT in this markup: they are added after the page has loaded (SpaceBoot), so nothing but the
// headline paints first. Without script a <noscript> picture shows the far layer behind the headline.
// The globe is not presented as any particular app (r4). Styles: app/space-home.css. Wording: lib/space/copy.ts.
import { COPY } from '@/lib/space/copy';
import { assertNoSampleInProduction } from '@/lib/space/guard';
import SpaceBoot from './SpaceBoot';

// The parts of the hero that render sample or placeholder text. None do. If one is ever added it must be named here,
// and a production build then stops (lib/space/guard.ts).
// Standard (r3, 13 Dec 2026): one real screen recording of Perspective's Globe tab, edge to edge from the top of the page,
// darkened so the headline reads. Its still first frame is the poster (a CSS background, so Liquid never downloads it);
// SpaceBoot adds the video only after the page has loaded, and never for reduced motion or Save-Data.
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
          {/* Standard only: the screen recording (decorative; the caption says what it is). Hidden in Liquid. */}
          <div className="sh-media" data-sh-media="" aria-hidden="true">
            <video className="sh-video" data-sh-video="" muted loop playsInline preload="none" disablePictureInPicture />
          </div>
          {/* 1. far layer: generated nebula and distant stars */}
          <div className="sh-far" data-sh-far="" aria-hidden="true">
          </div>
          {/* 2. code-drawn stars */}
          <div className="sh-sky" aria-hidden="true">
            <canvas className="sh-stars" data-sh-stars="" />
          </div>

          {/* 3. headline */}
          <div className="sh-arrive">
            <p className="sh-eyebrow">{COPY.eyebrow}</p>
            <h1 id="sh-title" className="sh-title"><span className="sh-l1">{COPY.title1}</span> <em className="sh-l2">{COPY.title2}</em></h1>
            <p className="sh-hint" aria-hidden="true">{COPY.scrollHint + ' ↓'}</p>
          </div>

          {/* 4. code-drawn globe */}
          <div className="sh-globe-box" aria-hidden="true">
            <canvas className="sh-globe" data-sh-globe="" />
          </div>

          {/* Standard only: what the moving picture is. Hidden in Liquid. */}
          <p className="sh-caption">{COPY.videoCaption}</p>

          {/* 5. near layer: generated dust and ice at the corners */}
          <div className="sh-near" data-sh-near="" aria-hidden="true" />
        </div>
      </section>
      <div className="sh-under" id="after-globe">
        <div className="sh-under-copy">
          <p className="sh-intro">{COPY.intro}</p>
          <p className="sh-scenes-note"><span className="sh-scenes-gen">{COPY.scenesGen}</span>{' '}{COPY.scenesTrue}</p>
          <p className="sh-roles">{COPY.roles}</p>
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
