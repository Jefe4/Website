// The short block on the Mission Control case study that points to the design history page. The full timeline and
// the six office-style concepts live on /work/mission-control/office/ so this page stays light.
import { mcOffice } from '@/lib/mc-office';

export const OFFICE_PAGE = '/work/mission-control/office/';

export default function McOfficeTeaser() {
  const t = mcOffice.teaser;
  return (
    <section className="sc-section mo" id="office-design" aria-labelledby="office-design-h">
      <div className="sc-head">
        <h2 className="sc-h2" id="office-design-h">{t.heading}</h2>
        <p className="sc-sub">{t.sub}</p>
        <p className="sc-note">{t.note}</p>
      </div>
      <ul className="mo-thumbs" aria-label={t.thumbsLabel}>
        {mcOffice.styles.cards.map((c) => (
          <li key={c.key}>
            <a className="mo-thumb" href={OFFICE_PAGE + '#mo-card-' + c.key}>
              <img src={'/office-concepts/' + c.key + '.svg'} alt="" width={496} height={346} loading="lazy" decoding="async" />
              <span className="mo-thumb-l">{c.country}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mo-cta">
        <a className="mo-btn" href={OFFICE_PAGE}>{t.cta}<span className="mo-arrow" aria-hidden="true"> →</span></a>
        <span className="mo-cta-sub">{t.ctaSub}</span>
      </p>
    </section>
  );
}
