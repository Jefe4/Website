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
// Standard (engineering drawing): the line work over the globe, in a 1440 x 900 drawing space stretched to the hero.
// Orbital arcs share the planet's centre (lower right, off the hero); rulers tick the left and bottom edges; small
// crosses mark grid nodes. All of it is decoration and hidden from assistive tech.
const ORBIT = { cx: 1490, cy: 1160 };
const ARCS = [[1240, 1080, 0], [1420, 1235, 6], [1610, 1400, 0]] as const; // rx, ry, dash
const onArc = (rx: number, ry: number, deg: number) => {
  const t = (deg * Math.PI) / 180;
  const x = ORBIT.cx + rx * Math.cos(t), y = ORBIT.cy + ry * Math.sin(t);
  return [x, y] as const;
};
// Two markers, in the open navy above the headline (r2 B8: a marker at the lower left touched the "w" of "Software").
const MARKS = [onArc(1240, 1080, 250), onArc(1420, 1235, 228)];
const TICKS_Y = Array.from({ length: 31 }, (_, i) => i * 30);
const TICKS_X = Array.from({ length: 49 }, (_, i) => i * 30);
const CROSSES = [[360, 240], [720, 120], [1080, 240], [240, 480], [600, 360]] as const;
// Standard callouts are numbered balloons on the drawing, each with a leader line from one of the fixed orbit markers.
// They carry no words (r2): a place name read as a map pin on a turning globe (A1), and "drawn in code" was said three times (A4).
// Each balloon's position is its marker's, as a share of the 1440 x 900 drawing space.
const CALLOUTS = MARKS.map(([x, y]) => ({ left: (x / 1440) * 100, top: (y / 900) * 100 }));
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
          {/* Standard only (engineering drawing): orbital arcs, edge rulers and grid crosses, drawn as thin lines. Hidden in Liquid. */}
          <svg className="sh-eng" aria-hidden="true" focusable="false" viewBox="0 0 1440 900" preserveAspectRatio="none">
            <g className="sh-eng-arcs">
              {ARCS.map(([rx, ry, dash]) => <ellipse key={rx} cx={ORBIT.cx} cy={ORBIT.cy} rx={rx} ry={ry} strokeDasharray={dash ? dash + ' ' + dash : undefined} vectorEffect="non-scaling-stroke" />)}
            </g>
            <g className="sh-eng-marks">
              {MARKS.map(([x, y], i) => <rect key={i} x={x - 4} y={y - 4} width="8" height="8" vectorEffect="non-scaling-stroke" />)}
            </g>
            <g className="sh-eng-ticks">
              {TICKS_Y.map((y) => <line key={'y' + y} x1="0" x2={y % 150 ? 10 : 22} y1={y} y2={y} vectorEffect="non-scaling-stroke" />)}
              {TICKS_X.map((x) => <line key={'x' + x} y1="900" y2={x % 150 ? 890 : 878} x1={x} x2={x} vectorEffect="non-scaling-stroke" />)}
            </g>
            <g className="sh-eng-cross">
              {CROSSES.map(([x, y]) => <path key={x + '-' + y} d={'M' + (x - 7) + ' ' + y + 'H' + (x + 7) + 'M' + x + ' ' + (y - 7) + 'V' + (y + 7)} vectorEffect="non-scaling-stroke" />)}
            </g>
          </svg>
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

          {/* Standard only: numbered balloons with leader lines from the orbit markers. Hidden in Liquid. */}
          <ol className="sh-callouts" aria-hidden="true">
            {CALLOUTS.map((c, i) => (
              <li key={i} className={'sh-co sh-co-' + (i + 1)} style={{ left: c.left.toFixed(2) + '%', top: c.top.toFixed(2) + '%' }}><span className="sh-co-n">{String(i + 1).padStart(2, '0')}</span></li>
            ))}
          </ol>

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
