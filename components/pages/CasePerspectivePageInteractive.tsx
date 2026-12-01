'use client';

import { useVals } from '@/lib/vals/CasePerspective';

// Generated from design/CasePerspective.dc.html by the box-side converter. Copy is verbatim from the design.
export default function CasePerspectivePageInteractive() {
  const v = useVals();
  return (
    <div className="dd22c378">
      {' '}
      <div className="d16ec97d">
        <div className="dd08feb7">
          <h2 className="d8b55b36">{'Take the tour'}</h2>
          <p className="d7b33e72">{'Click through the main screens. These are real screenshots of the app.'}</p>
        </div>{' '}
        <div className="d4997cd3">
          <span className="d33ed24f" aria-live="polite">
            {v.tno}
            {' of 5'}
          </span>
          <button className="d37a9965" type="button" onClick={v.tprev}>
            <span aria-hidden="true">{'← '}</span>
            {'Back'}
          </button>
          <button className="dfc0c117" type="button" onClick={v.tnext}>
            {'Next'}
            <span aria-hidden="true">{' →'}</span>
          </button>
        </div>
      </div>{' '}
      <div className="da772d47">
        {' '}
        <div className="d778ee7f">
          <button
            className="dd49aed3"
            type="button"
            onClick={v.tg0}
            aria-pressed={v.tb0.on}
            style={{ background: v.tb0.bg, color: v.tb0.fg, border: `1px solid ${v.tb0.bd}` }}
          >
            <span className="d71479d5">{'01'}</span>
            <span className="da981cb7">
              <span className="d21a1be8">{'Globe'}</span>
              <span className="d05854e5" style={{ display: v.td0 }}>
                {
                  'Stories are pinned where they happened. Bigger clusters mean more sources are reporting the same event.'
                }
              </span>
            </span>
          </button>
          <button
            className="dd49aed3"
            type="button"
            onClick={v.tg1}
            aria-pressed={v.tb1.on}
            style={{ background: v.tb1.bg, color: v.tb1.fg, border: `1px solid ${v.tb1.bd}` }}
          >
            <span className="d71479d5">{'02'}</span>
            <span className="da981cb7">
              <span className="d21a1be8">{'Daily Pass'}</span>
              <span className="d05854e5" style={{ display: v.td1 }}>
                {'One short briefing for the day. Each event gathers every article about it, so you read it once.'}
              </span>
            </span>
          </button>
          <button
            className="dd49aed3"
            type="button"
            onClick={v.tg2}
            aria-pressed={v.tb2.on}
            style={{ background: v.tb2.bg, color: v.tb2.fg, border: `1px solid ${v.tb2.bd}` }}
          >
            <span className="d71479d5">{'03'}</span>
            <span className="da981cb7">
              <span className="d21a1be8">{'Your region'}</span>
              <span className="d05854e5" style={{ display: v.td2 }}>
                {'Zoom to the place you choose and the news re-centres on it.'}
              </span>
            </span>
          </button>
          <button
            className="dd49aed3"
            type="button"
            onClick={v.tg3}
            aria-pressed={v.tb3.on}
            style={{ background: v.tb3.bg, color: v.tb3.fg, border: `1px solid ${v.tb3.bd}` }}
          >
            <span className="d71479d5">{'04'}</span>
            <span className="da981cb7">
              <span className="d21a1be8">{'Markets'}</span>
              <span className="d05854e5" style={{ display: v.td3 }}>
                {'Prices, a chart and the economic calendar sit next to the news that moves them.'}
              </span>
            </span>
          </button>
          <button
            className="dd49aed3"
            type="button"
            onClick={v.tg4}
            aria-pressed={v.tb4.on}
            style={{ background: v.tb4.bg, color: v.tb4.fg, border: `1px solid ${v.tb4.bd}` }}
          >
            <span className="d71479d5">{'05'}</span>
            <span className="da981cb7">
              <span className="d21a1be8">{'AI discoveries'}</span>
              <span className="d05854e5" style={{ display: v.td4 }}>
                {'A map of AI labs, topics and papers, showing who is working on what.'}
              </span>
            </span>
          </button>
        </div>{' '}
        <div className="de7ea249">
          <img
            src="/assets/perspective-1600.webp"
            srcSet="/assets/perspective-640.webp 640w, /assets/perspective-1024.webp 1024w, /assets/perspective-1600.webp 1600w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1600}
            height={1000}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Perspective globe view with story clusters over North America and Europe"
            style={{ display: v.td0 }}
          />
          <img
            src="/assets/cs-pass-1600.webp"
            srcSet="/assets/cs-pass-640.webp 640w, /assets/cs-pass-1024.webp 1024w, /assets/cs-pass-1600.webp 1600w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1600}
            height={1000}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Daily Pass screen with a top story and a list of 14 articles from 12 sources for one event"
            style={{ display: v.td1 }}
          />
          <img
            src="/assets/cs-local-1600.webp"
            srcSet="/assets/cs-local-640.webp 640w, /assets/cs-local-1024.webp 1024w, /assets/cs-local-1600.webp 1600w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1600}
            height={1000}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Globe view zoomed to the Washington, D.C. region with story pins"
            style={{ display: v.td2 }}
          />
          <img
            src="/assets/cs-markets-1600.webp"
            srcSet="/assets/cs-markets-640.webp 640w, /assets/cs-markets-1024.webp 1024w, /assets/cs-markets-1600.webp 1600w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1600}
            height={1000}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Markets screen with a quote board, a price chart and an economic calendar"
            style={{ display: v.td3 }}
          />
          <img
            src="/assets/cs-ai-1600.webp"
            srcSet="/assets/cs-ai-640.webp 640w, /assets/cs-ai-1024.webp 1024w, /assets/cs-ai-1600.webp 1600w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1600}
            height={1000}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Graph of AI labs, topics and papers connected by lines"
            style={{ display: v.td4 }}
          />
        </div>{' '}
      </div>{' '}
    </div>
  );
}
