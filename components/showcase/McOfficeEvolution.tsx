// "How the office changed": a dated, oldest-first timeline of the Mission Control office with the differences
// called out at each step. Dates come from the app's git history; pictures are the app's own screenshots.
import BeforeAfter from '@/components/showcase/BeforeAfter';
import { mcOffice, evoSet, type Step } from '@/lib/mc-office';

const TAG = { new: 'New', changed: 'Changed' } as const;

function StepBody({ s }: { s: Step }) {
  return (
    <div className="mo-body">
      <h3 className="mo-h3">{s.title}</h3>
      <p className="mo-text">{s.text}</p>
      <ul className="mo-diff" aria-label={'What changed in step ' + s.n}>
        {s.changes.map((c, k) => (
          <li className={'mo-' + c.kind} key={k}>
            <span className="mo-tag">{TAG[c.kind]}</span>
            <span>{c.text}</span>
          </li>
        ))}
      </ul>
      {s.compare && (
        <BeforeAfter
          id={'mo-cmp-' + s.n}
          data={{ heading: s.title, before: s.compare.before, after: s.compare.after, width: s.compare.width, height: s.compare.height, beforeAlt: s.compare.beforeAlt, afterAlt: s.compare.afterAlt, caption: s.compare.caption }}
        />
      )}
      {s.image && (
        <figure className="mo-fig">
          <img
            src={'/assets/mc-evo-' + s.image.key + '-' + s.image.sizes[s.image.sizes.length - 1] + '.webp'}
            srcSet={evoSet(s.image.key, s.image.sizes)}
            sizes="(max-width: 820px) 100vw, 760px"
            width={s.image.w}
            height={s.image.h}
            loading="lazy"
            decoding="async"
            alt={s.image.alt}
          />
          <figcaption className="mo-cap">{s.image.caption}</figcaption>
        </figure>
      )}
      {s.gap && <p className="mo-gap">{s.gap}</p>}
      {s.interlude && <p className="mo-note">{s.interlude}</p>}
      <p className="mo-from">Source: {s.source}</p>
    </div>
  );
}

export default function McOfficeEvolution() {
  const e = mcOffice.evolution;
  return (
    <section className="sc-section mo" id="evolution" aria-labelledby="evolution-h">
      <div className="sc-head">
        <h2 className="sc-h2" id="evolution-h">{e.heading}</h2>
        <p className="sc-sub">{e.sub}</p>
      </div>
      <div className="mo-start">
        <h3 className="mo-h3">{e.startNow.heading}</h3>
        <BeforeAfter id="mo-start" data={e.startNow} />
      </div>
      <ol className="mo-tl">
        {e.steps.map((s) => (
          <li className="mo-step" id={'mo-step-' + s.n} key={s.n}>
            <div className="mo-when">
              <span className="mo-n" aria-hidden="true">{s.n}</span>
              {s.date ? <time dateTime={s.date}>{s.dateLabel}</time> : <span className="mo-undated">{s.dateLabel}</span>}
              {s.commit && <code className="mo-commit">{s.commit}</code>}
            </div>
            <StepBody s={s} />
          </li>
        ))}
      </ol>
      <p className="mo-note">{e.branchNote}</p>
      <div className="mo-gaps">
        <h3 className="mo-h3">{e.gapsHeading}</h3>
        <ul className="mo-gaplist">
          {e.gaps.map((g) => <li key={g}>{g}</li>)}
        </ul>
      </div>
    </section>
  );
}
