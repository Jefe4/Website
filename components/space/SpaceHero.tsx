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
// The contents list in Standard: the page's numbered sections, with the header's own link words.
const TOC: readonly (readonly [string, string])[] = [['#work', 'Work'], ['#demo', 'Live demo'], ['#ask', 'Ask'], ['#experience', 'Experience'], ['#about', 'About'], ['#contact', 'Get in touch']];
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
          {/* Standard only: the printed column grid, drawn as twelve hairline columns. Hidden in Liquid. */}
          <div className="sh-cols" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <span key={i} />)}</div>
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

          {/* Standard only: the figure caption and the contents list (existing words: the scenes line and the header links). */}
          <p className="sh-fig">{COPY.figCaption}</p>
          <nav className="sh-toc" aria-label="Contents">
            <ol>
              {TOC.map(([href, label], i) => (
                <li key={href}><a href={href}><span className="sh-toc-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {label}</a></li>
              ))}
            </ol>
          </nav>

          {/* 5. near layer: generated dust and ice at the corners */}
          <div className="sh-near" data-sh-near="" aria-hidden="true" />
        </div>
      </section>
      <div className="sh-under" id="after-globe">
        <div className="sh-under-copy">
          <p className="sh-intro">{COPY.intro}</p>
          <p className="sh-scenes-note"><span className="sh-scenes-gen">{COPY.scenesGen}</span>{' '}{COPY.scenesTrue}</p>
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
