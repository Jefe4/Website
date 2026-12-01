'use client';

import { useVals } from '@/lib/vals/CaseNovum';

// Generated from design/CaseNovum.dc.html by the box-side converter. Copy is verbatim from the design.
export default function CaseNovumPageInteractive() {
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
              <span className="d21a1be8">{'A task in progress'}</span>
              <span className="d05854e5" style={{ display: v.td0 }}>
                {'You describe the job. A small model plans it, a larger one does the work, and you watch each step.'}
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
              <span className="d21a1be8">{'Rewind'}</span>
              <span className="d05854e5" style={{ display: v.td1 }}>
                {'Before anything is undone, Novum lists exactly which files will change and waits for you to confirm.'}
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
              <span className="d21a1be8">{'Progress notes'}</span>
              <span className="d05854e5" style={{ display: v.td2 }}>
                {'The task, the decisions made, what is still open and the next action, kept up to date as it works.'}
              </span>
            </span>
          </button>
        </div>{' '}
        <div className="de7ea249">
          <img
            src="/assets/novum-1400.webp"
            srcSet="/assets/novum-640.webp 640w, /assets/novum-1024.webp 1024w, /assets/novum-1400.webp 1400w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1400}
            height={900}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Novum build screen with a task card, progress notes and a terminal panel"
            style={{ display: v.td0 }}
          />
          <img
            src="/assets/nv-rewind-control-1400.webp"
            srcSet="/assets/nv-rewind-control-640.webp 640w, /assets/nv-rewind-control-1024.webp 1024w, /assets/nv-rewind-control-1400.webp 1400w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1400}
            height={900}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Rewind control listing the files that will change, with confirm and cancel buttons"
            style={{ display: v.td1 }}
          />
          <img
            src="/assets/nv-progress-notes-1400.webp"
            srcSet="/assets/nv-progress-notes-640.webp 640w, /assets/nv-progress-notes-1024.webp 1024w, /assets/nv-progress-notes-1400.webp 1400w"
            sizes="(max-width: 820px) 100vw, 800px"
            width={1400}
            height={900}
            decoding="async"
            loading="lazy"
            className="d5a4fb69"
            alt="Progress notes panel with the task, decisions, open issues and next action"
            style={{ display: v.td2 }}
          />
        </div>{' '}
      </div>{' '}
    </div>
  );
}
