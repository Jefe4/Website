'use client';

import { useVals } from '@/lib/vals/CaseWatchtower';

// Generated from design/CaseWatchtower.dc.html by the box-side converter. Copy is verbatim from the design.
export default function CaseWatchtowerPageInteractive() {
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
            {' of 4'}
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
              <span className="d21a1be8">{'Status board'}</span>
              <span className="d05854e5" style={{ display: v.td0 }}>
                {'Every service I depend on, with a clear mark for anything that is having trouble.'}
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
              <span className="d21a1be8">{'Down Detector'}</span>
              <span className="d05854e5" style={{ display: v.td1 }}>
                {'Watchtower checks each service itself and records how fast it answers and how often it is up.'}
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
              <span className="d21a1be8">{'Security feed'}</span>
              <span className="d05854e5" style={{ display: v.td2 }}>
                {'New vulnerabilities, with the ones already being used in attacks counted at the top.'}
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
              <span className="d21a1be8">{'Globe'}</span>
              <span className="d05854e5" style={{ display: v.td3 }}>
                {'Internet outages and incidents by country, so a regional problem is visible at a glance.'}
              </span>
            </span>
          </button>
        </div>{' '}
        <div className="de7ea249">
          <img
            src="/assets/watchtower-status-1280.webp"
            srcSet="/assets/watchtower-status-640.webp 640w, /assets/watchtower-status-1024.webp 1024w, /assets/watchtower-status-1280.webp 1280w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1280}
            height={832}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Watchtower status board showing which services are up and which have an outage"
            style={{ display: v.td0 }}
          />
          <img
            src="/assets/wt-downdetector-1280.webp"
            srcSet="/assets/wt-downdetector-640.webp 640w, /assets/wt-downdetector-1024.webp 1024w, /assets/wt-downdetector-1280.webp 1280w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1280}
            height={832}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Down Detector table of services with reachability, latency and uptime"
            style={{ display: v.td1 }}
          />
          <img
            src="/assets/wt-security-stats-1280.webp"
            srcSet="/assets/wt-security-stats-640.webp 640w, /assets/wt-security-stats-1024.webp 1024w, /assets/wt-security-stats-1280.webp 1280w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1280}
            height={832}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Security screen with counts of critical and actively exploited vulnerabilities and a filtered list"
            style={{ display: v.td2 }}
          />
          <img
            src="/assets/wt-globe-1280.webp"
            srcSet="/assets/wt-globe-640.webp 640w, /assets/wt-globe-1024.webp 1024w, /assets/wt-globe-1280.webp 1280w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1280}
            height={832}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Globe showing internet outages and incidents as coloured bubbles, with a list of layers"
            style={{ display: v.td3 }}
          />
        </div>{' '}
      </div>{' '}
    </div>
  );
}
