// "Same office, six ways": six real office styles, each with a sourced description and an original, code-drawn
// isometric concept of the Mission Control office in that style. The drawings are concepts, not app screens.
// Each drawing is an SVG file written at build time from components/showcase/office-concepts.tsx (see lib/office-svg.ts).
import { mcOffice } from '@/lib/mc-office';

export default function McOfficeStyles() {
  const s = mcOffice.styles;
  return (
    <section className="sc-section mo" id="world-styles" aria-labelledby="world-styles-h">
      <div className="sc-head">
        <h2 className="sc-h2" id="world-styles-h">{s.heading}</h2>
        <p className="sc-sub">{s.sub}</p>
        <p className="sc-note">{s.legend}</p>
      </div>
      <div className="mo-cards">
        {s.cards.map((c) => (
          <article className="mo-card" key={c.key} aria-labelledby={'mo-card-' + c.key}>
            <figure className="mo-scene">
              <span className="mo-badge">{c.figureLabel} · not in the app</span>
              <img className="mo-svg" src={'/office-concepts/' + c.key + '.svg'} alt={c.figureAlt} width={496} height={346} loading="lazy" decoding="async" />
              <figcaption className="mo-sr">Concept drawing made in code for this page. It is not a screenshot and not part of the app.</figcaption>
            </figure>
            <div className="mo-card-body">
              <p className="mo-country">{c.country}</p>
              <h3 className="mo-h3" id={'mo-card-' + c.key}>{c.name}</h3>
              <h4 className="mo-h4">What defines it</h4>
              <p className="mo-text">{c.defines}</p>
              <h4 className="mo-h4">In the concept</h4>
              <ul className="mo-list">
                {c.concept.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <h4 className="mo-h4">{c.sources.length > 1 ? 'Sources' : 'Source'}</h4>
              <ul className="mo-list mo-links">
                {c.sources.map((u) => (
                  <li key={u.url}>
                    <a href={u.url} target="_blank" rel="noopener noreferrer">{u.label}<span className="mo-sr"> (opens in a new tab)</span></a>
                  </li>
                ))}
              </ul>
              {c.caution && <p className="mo-caution">{c.caution}</p>}
            </div>
          </article>
        ))}
      </div>
      <p className="mo-note">{s.note}</p>
    </section>
  );
}
