// Radar page extras (Addendum 9 item 6): the five-box flow, what it has caught, a real recorded run and
// the six ideas that are planned. Text comes from data/radar-page.json.
import HowItWorks, { type HowBox } from '@/components/showcase/HowItWorks';
import TerminalReplay from '@/components/showcase/TerminalReplay';
import raw from '@/data/radar-page.json';
import type { Terminal } from '@/lib/showcase';

type Caught = { title: string; date: string; text: string; source: string; href: string };
type Idea = { title: string; text: string; credit?: string; href?: string; credit2?: string; href2?: string };
const d = raw as unknown as {
  terminal: Terminal; how: HowBox[];
  caught: { heading: string; sub: string; items: Caught[] };
  next: { heading: string; sub: string; items: Idea[] };
};

export function RadarFlow() {
  return (
    <section className="sc-section" id="how" aria-labelledby="how-h">
      <div className="sc-head">
        <h2 className="sc-h2" id="how-h">{'How it works'}</h2>
        <p className="sc-sub">{'Five steps. Select a box for one more detail.'}</p>
      </div>
      <HowItWorks boxes={d.how} id="radar-how" />
    </section>
  );
}

export function RadarMore() {
  return (
    <>
      <section className="sc-section" id="caught" aria-labelledby="caught-h">
        <div className="sc-head">
          <h2 className="sc-h2" id="caught-h">{d.caught.heading}</h2>
          <p className="sc-sub">{d.caught.sub}</p>
        </div>
        <ul className="rd-list">
          {d.caught.items.map((c) => (
            <li className="rd-item" key={c.title}>
              <h3 className="rd-h3">{c.title}</h3>
              <p className="rd-date">{c.date}</p>
              <p className="rd-text">{c.text}</p>
              <p className="rd-src"><a href={c.href} target="_blank" rel="noopener noreferrer">{`Source: ${c.source}`}</a></p>
            </li>
          ))}
        </ul>
      </section>
      <section className="sc-section" id="run" aria-labelledby="run-h">
        <div className="sc-head">
          <h2 className="sc-h2" id="run-h">{d.terminal.heading}</h2>
          <p className="sc-sub">{d.terminal.sub}</p>
        </div>
        <TerminalReplay data={d.terminal} id="replay" />
      </section>
      <section className="sc-section" id="next" aria-labelledby="next-h">
        <div className="sc-head">
          <h2 className="sc-h2" id="next-h">{d.next.heading}</h2>
          <p className="sc-sub">{d.next.sub}</p>
        </div>
        <ul className="rd-list">
          {d.next.items.map((c) => (
            <li className="rd-item" key={c.title}>
              <h3 className="rd-h3">{c.title}<span className="rd-tag">{'Planned'}</span></h3>
              <p className="rd-text">{c.text}</p>
              {c.credit && c.href ? (
                <p className="rd-src">
                  {'Idea from '}<a href={c.href} target="_blank" rel="noopener noreferrer">{c.credit}</a>
                  {c.credit2 && c.href2 ? (<>{' and '}<a href={c.href2} target="_blank" rel="noopener noreferrer">{c.credit2}</a></>) : null}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
