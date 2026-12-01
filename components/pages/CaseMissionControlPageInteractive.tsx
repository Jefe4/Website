'use client';

import { useVals } from '@/lib/vals/CaseMissionControl';

// Generated from design/CaseMissionControl.dc.html by the box-side converter. Copy is verbatim from the design.
export default function CaseMissionControlPageInteractive() {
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
            {' of 3'}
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
              <span className="d21a1be8">{'The office'}</span>
              <span className="d05854e5" style={{ display: v.td0 }}>
                {'Each AI helper has a desk. What it is doing at its desk reflects its real status.'}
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
              <span className="d21a1be8">{'Activity'}</span>
              <span className="d05854e5" style={{ display: v.td1 }}>
                {'A top-down view with a running list of recent messages and status changes.'}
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
              <span className="d21a1be8">{'Ask and tell'}</span>
              <span className="d05854e5" style={{ display: v.td2 }}>
                {'Click a helper to ask it a question or give it an instruction, in a game-style dialogue.'}
              </span>
            </span>
          </button>
        </div>{' '}
        <div className="de7ea249">
          <img
            src="/assets/mission-control-cropped-1440.webp"
            srcSet="/assets/mission-control-cropped-640.webp 640w, /assets/mission-control-cropped-1024.webp 1024w, /assets/mission-control-cropped-1440.webp 1440w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1440}
            height={860}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Mission Control showing the agent fleet as an isometric pixel-art office"
            style={{ display: v.td0 }}
          />
          <img
            src="/assets/mc-2d-1440.webp"
            srcSet="/assets/mc-2d-640.webp 640w, /assets/mc-2d-1024.webp 1024w, /assets/mc-2d-1440.webp 1440w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1440}
            height={860}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Top-down view of the office with an activity panel listing recent messages and status changes"
            style={{ display: v.td1 }}
          />
          <img
            src="/assets/mc-chat-1440.webp"
            srcSet="/assets/mc-chat-640.webp 640w, /assets/mc-chat-1024.webp 1024w, /assets/mc-chat-1440.webp 1440w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1440}
            height={744}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="A chat dialogue open over the office, with a sample question and reply"
            style={{ display: v.td2 }}
          />
        </div>{' '}
      </div>{' '}
    </div>
  );
}
