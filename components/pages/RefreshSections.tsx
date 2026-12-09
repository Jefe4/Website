// Case-study sections for the project refresh (RES-12): a note, a numbers strip, what it keeps to, what it does,
// "since this page was written" rows that open on select, a contact sheet, problems and outcomes.
// Text comes from data/refresh-pages.json. Native <details>, so it works without JavaScript and has no motion.
// Addendum 12 adds two optional parts: `depth` (scroll depth cut from one real screenshot, CSS only) and
// `clip` (one short real screen recording that plays muted while on screen; poster only under reduced motion).
// Addendum 13 adds `history`: dated real pictures, oldest first, with a then / now compare per repeated screen.
import EvidenceStrip from '@/components/showcase/EvidenceStrip';
import ContactSheet from '@/components/showcase/ContactSheet';
import DepthStack, { type Depth } from '@/components/showcase/DepthStack';
import LoopClip, { type Loop } from '@/components/showcase/LoopClip';
import HistorySection, { type HistoryItem } from '@/components/showcase/HistorySection';
import raw from '@/data/refresh-pages.json';
import type { Evidence, Sheet } from '@/lib/showcase';

type Item = { title: string; text: string };
type Page = {
  note?: { heading: string; text: string; status: string };
  evidence?: Evidence;
  why?: { heading: string; paras: string[] };
  does?: { heading: string; items: Item[] };
  updates?: { heading: string; sub: string; items: Item[] };
  sheet?: Sheet;
  depth?: Depth;
  clip?: Loop;
  history?: HistoryItem[];
  historyNote?: string;
  challenges?: { heading: string; items: Item[] };
  outcomes?: { heading: string; items: string[] };
};
const pages = raw as unknown as Record<string, Page>;

export default function RefreshSections({ slug, part = 'all', label }: { slug: string; part?: 'top' | 'bottom' | 'all'; label?: string }) {
  const d = pages[slug];
  if (!d) return null;
  const top = part !== 'bottom';
  const bottom = part !== 'top';
  return (
    <>
      {top && d.evidence ? <EvidenceStrip data={d.evidence} label={label ?? 'In numbers'} /> : null}
      {top && d.note ? (
        <section className="d767a2c8" id="note" aria-labelledby="note-h">
          <h2 className="dc80d679" id="note-h">{d.note.heading}</h2>
          <div className="de47b9af">
            <p className="d2a0ca83">{d.note.text}</p>
            <p className="d2a0ca83">{d.note.status}</p>
          </div>
        </section>
      ) : null}
      {top && d.why ? (
        <section className="d767a2c8" id="rules" aria-labelledby="rules-h">
          <h2 className="dc80d679" id="rules-h">{d.why.heading}</h2>
          <div className="de47b9af">{d.why.paras.map((t) => <p className="d2a0ca83" key={t}>{t}</p>)}</div>
        </section>
      ) : null}
      {top && d.does ? (
        <section className="d767a2c8" id="does" aria-labelledby="does-h">
          <h2 className="dc80d679" id="does-h">{d.does.heading}</h2>
          <div className="de47b9af ql-does">
            {d.does.items.map((item, i) => (
              <div className="ql-does-item" key={item.title}>
                <p className="d2240b9e">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="d9d605b2">{item.title}</h3>
                <p className="d2a0ca83">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
      {bottom && d.updates ? (
        <section className="d767a2c8" id="since" aria-labelledby="since-h">
          <h2 className="dc80d679" id="since-h">{d.updates.heading}</h2>
          <div className="de47b9af">
            <p className="d2a0ca83">{d.updates.sub}</p>
            <div className="rf-list">
              {d.updates.items.map((item) => (
                <details className="rf-item" key={item.title}>
                  <summary className="rf-sum">{item.title}</summary>
                  <p className="d2a0ca83 rf-body">{item.text}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      {bottom && d.depth ? <DepthStack data={d.depth} /> : null}
      {bottom && d.clip ? <LoopClip data={d.clip} /> : null}
      {bottom && d.sheet ? (
        <section className="sc-section" id="screens" aria-labelledby="screens-h">
          <div className="sc-head">
            <h2 className="sc-h2" id="screens-h">{d.sheet.heading}</h2>
            <p className="sc-sub">{d.sheet.sub}</p>
          </div>
          <ContactSheet data={d.sheet} id="sheet" />
        </section>
      ) : null}
      {bottom && d.history ? <HistorySection items={d.history} note={d.historyNote} /> : null}
      {bottom && d.challenges ? (
        <section className="d767a2c8" id="challenges" aria-labelledby="challenges-h">
          <h2 className="dc80d679" id="challenges-h">{d.challenges.heading}</h2>
          <div className="de47b9af">
            {d.challenges.items.map((item) => (
              <div key={item.title}>
                <h3 className="d9d605b2">{item.title}</h3>
                <p className="d2a0ca83">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
      {bottom && d.outcomes ? (
        <section className="d767a2c8" id="outcomes" aria-labelledby="outcomes-h">
          <div className="d2d0b1d3">
            <h2 className="d6d396ee" id="outcomes-h">{d.outcomes.heading}</h2>
            <ul className="d5d1b84b">{d.outcomes.items.map((t) => <li className="d9784fbe" key={t}>{t}</li>)}</ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
