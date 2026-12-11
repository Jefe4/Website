// Space home hero (branch space-home, 11 Dec 2026; DESIGN-space-home.md section 1, step 6.2). Server component.
// Replaces the old capture hero, the "Three rooms" section and the bench section. Five steps on one pinned globe:
// Arrive, Step in, Explore, The shift, The reveal. Every panel below is real HTML rendered from the dated sample, so it
// reads out, works with the keyboard and stays when scripting is off; the globe and the stars are drawn after load by
// lib/space/engine.ts (via SpaceBoot). Styles: app/space-home.css. All new wording is DRAFT (lib/space/copy.ts).
import sampleJson from '@/data/space-home/sample-2026-12-11.json';
import { COPY } from '@/lib/space/copy';
import { REGIONS, TOPICS, addedWithin, clockET, longDate, prepare, shortDate, type Headline } from '@/lib/space/data';
import { assertNoSampleInProduction } from '@/lib/space/guard';
import SpaceBoot from './SpaceBoot';

const DATA = prepare(sampleJson);
const PERSPECTIVE_APP = 'https://perspective-web-azure.vercel.app';
const WATCHTOWER_APP = 'https://watchtower-web-rust.vercel.app';
// Set before the hero is parsed, so the pinned layout is there from the first paint (no shift). Without script the
// attribute never appears and the hero stays as plain stacked sections with the real capture.
const MARK = "document.documentElement.setAttribute('data-sh-js','')";

function Hl({ h }: { h: Headline }) {
  const meta = [h.source, h.publishedAt ? clockET(h.publishedAt) : ''].filter(Boolean).join(' · ');
  return (
    <li className="sh-hl">
      {h.url ? <a className="sh-hl-t" href={h.url} rel="noopener noreferrer">{h.title}</a> : <span className="sh-hl-t">{h.title}</span>}
      {meta ? <span className="sh-hl-m">{meta}</span> : null}
    </li>
  );
}

export default function SpaceHero() {
  // A production build stops here while the hero would still show the sample (lib/space/guard.ts).
  assertNoSampleInProduction();
  const p = DATA.perspective, w = DATA.watchtower;
  const first = p.clusters[0];
  const date = longDate(DATA.sampleDate);
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: MARK }} />
      <section className="sh-hero" id="space" aria-labelledby="sh-title" data-sh-root="" data-feed-p="sample" data-feed-w="sample">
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
            <div className="sh-controls" data-face="p">
              <div className="sh-chips" role="group" aria-label={COPY.topicsLabel}>
                {TOPICS.map((t, i) => (
                  <button key={t} type="button" className="sh-chip" data-topic={t} aria-pressed={i === 0 ? 'true' : 'false'}>{t}</button>
                ))}
              </div>
              <div className="sh-turn" role="group" aria-label={COPY.turnLabel}>
                <span className="sh-turn-l" aria-hidden="true">{COPY.turnLabel}</span>
                {REGIONS.map((r, i) => (
                  <button key={r.label} type="button" className="sh-chip sh-chip-turn" data-turn={String(i)}>{r.label}</button>
                ))}
              </div>
            </div>
            <div className="sh-face sh-face-a" data-face="p">
              <h3 className="sh-h3">{COPY.aiTitle}</h3>
              <ul className="sh-hls" data-sh-ai="">
                {p.ai.length ? p.ai.map((h) => <Hl key={h.title} h={h} />) : <li className="sh-empty">{COPY.emptyAi}</li>}
              </ul>
              <p className="sh-status" data-sh-status="p">{COPY.statusSample(date)}</p>
              <p className="sh-mini">{COPY.miniNote + ' '}<a href={PERSPECTIVE_APP}>{COPY.openPerspective}</a></p>
            </div>
            <div className="sh-face sh-face-b" data-face="p">
              <p className="sh-kicker">{COPY.placeKicker}</p>
              <h3 className="sh-h3" data-sh-place-name="">{first ? first.place : COPY.emptyStories}</h3>
              <p className="sh-meta" data-sh-place-meta="">{first ? COPY.stories(first.count) + (first.topic ? ' · ' + first.topic : '') : ''}</p>
              <ul className="sh-hls" data-sh-place-top="">{first ? first.top.map((h) => <Hl key={h.title} h={h} />) : null}</ul>
              <details className="sh-places">
                <summary data-sh-places-sum="">{COPY.allPlaces(p.clusters.length)}</summary>
                <ul className="sh-pls" data-sh-places="">
                  {p.clusters.map((c, i) => (
                    <li key={c.place} className="sh-pl">
                      <button type="button" className="sh-pl-b" data-place={String(i)} aria-pressed={i === 0 ? 'true' : 'false'}>
                        <span className="sh-pl-n">{c.place}</span>
                        <span className="sh-pl-c">{COPY.stories(c.count) + (c.topic ? ' · ' + c.topic : '')}</span>
                      </button>
                      <ul className="sh-hls sh-pl-hls">{c.top.map((h) => <Hl key={h.title} h={h} />)}</ul>
                    </li>
                  ))}
                </ul>
              </details>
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
              <h3 className="sh-h3">{COPY.downTitle}</h3>
              <div className="sh-down" data-sh-down="" data-state="loading" aria-live="polite">
                <p className="sh-empty" data-sh-down-loading="">{COPY.downLoading}</p>
              </div>
              <noscript><p className="sh-empty">{COPY.downNoscript + ' '}<a href={WATCHTOWER_APP}>{COPY.openWatchtower}</a></p></noscript>
            </div>
            <div className="sh-face sh-face-b" data-face="w">
              <h3 className="sh-h3">{COPY.exploitedTitle}</h3>
              <p className="sh-meta" data-sh-count="">{w.items.length ? COPY.exploitedCountSample(addedWithin(w, 7)) : ''}</p>
              <ul className="sh-xs" data-sh-exploited="">
                {w.items.length ? w.items.slice(0, 5).map((it) => (
                  <li key={it.id} className="sh-x">
                    {it.url ? <a className="sh-x-t" href={it.url} rel="noopener noreferrer">{it.title}</a> : <span className="sh-x-t">{it.title}</span>}
                    <span className="sh-x-m">{[it.cves.join(', '), it.publishedAt ? 'added ' + shortDate(it.publishedAt) : ''].filter(Boolean).join(' · ')}</span>
                  </li>
                )) : <li className="sh-empty">{COPY.exploitedEmpty}</li>}
              </ul>
              <p className="sh-todo" data-sh-todo="" hidden={!w.whatToDo || !w.items.length}><strong>{COPY.todoLabel}</strong><span data-sh-todo-text="">{w.whatToDo}</span></p>
              <p className="sh-status" data-sh-status="w">{COPY.statusSample(date)}</p>
              <p className="sh-mini"><a href={WATCHTOWER_APP}>{COPY.openWatchtower}</a></p>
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
