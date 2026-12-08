// Health page extras (RES-9): hero picture, research-only notice, evidence strip, what it does, a contact sheet of redacted
// screenshots, engineering challenges and outcomes. Text comes from data/health-page.json. No live link, no source link.
import EvidenceStrip from '@/components/showcase/EvidenceStrip';
import ContactSheet from '@/components/showcase/ContactSheet';
import raw from '@/data/health-page.json';
import { stillSet } from '@/lib/showcase';
import type { Evidence, Sheet } from '@/lib/showcase';

type Item = { title: string; text: string };
const d = raw as unknown as {
  disclaimer: { heading: string; text: string; status: string };
  heroAlt: string;
  evidence: Evidence;
  why: { heading: string; paras: string[] };
  does: { heading: string; items: Item[] };
  sheet: Sheet;
  challenges: { heading: string; items: Item[] };
  outcomes: { heading: string; items: string[] };
  detail: { heading: string; intro: string; items: Item[]; caveat: string; sheet: Sheet };
};

export function HealthAfterHero() {
  return (
    <>
      <section className="d767a2c8" aria-label="Health Bot home screen">
        <img
          src="/assets/health-home-1440.webp"
          srcSet={stillSet('health-home')}
          sizes="(max-width: 1240px) 94vw, 1136px"
          width={1440}
          height={900}
          decoding="async"
          fetchPriority="high"
          className="dd0c4f90"
          alt={d.heroAlt}
        />
      </section>
      <EvidenceStrip data={d.evidence} label="Health Bot in numbers" />
      <section className="d767a2c8" id="research-only" aria-labelledby="research-only-h">
        <h2 className="dc80d679" id="research-only-h">{d.disclaimer.heading}</h2>
        <div className="de47b9af">
          <p className="d2a0ca83">{d.disclaimer.text}</p>
          <p className="d2a0ca83">{d.disclaimer.status}</p>
        </div>
      </section>
      <section className="d767a2c8" id="why" aria-labelledby="why-h">
        <h2 className="dc80d679" id="why-h">{d.why.heading}</h2>
        <div className="de47b9af">
          {d.why.paras.map((t) => <p className="d2a0ca83" key={t}>{t}</p>)}
        </div>
      </section>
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
    </>
  );
}

export function HealthPictures() {
  return (
    <>
      <section className="sc-section" id="screens" aria-labelledby="screens-h">
        <div className="sc-head">
          <h2 className="sc-h2" id="screens-h">{d.sheet.heading}</h2>
          <p className="sc-sub">{d.sheet.sub}</p>
        </div>
        <ContactSheet data={d.sheet} id="sheet" />
      </section>
      <section className="d767a2c8" id="paper-detail" aria-labelledby="paper-detail-h">
        <h2 className="dc80d679" id="paper-detail-h">{d.detail.heading}</h2>
        <div className="de47b9af">
          <p className="d2a0ca83">{d.detail.intro}</p>
          {d.detail.items.map((item) => (
            <div key={item.title}>
              <h3 className="d9d605b2">{item.title}</h3>
              <p className="d2a0ca83">{item.text}</p>
            </div>
          ))}
          <p className="d2a0ca83">{d.detail.caveat}</p>
        </div>
      </section>
      <section className="sc-section" id="detail-screens" aria-labelledby="detail-screens-h">
        <div className="sc-head">
          <h2 className="sc-h2" id="detail-screens-h">{d.detail.sheet.heading}</h2>
          <p className="sc-sub">{d.detail.sheet.sub}</p>
        </div>
        <ContactSheet data={d.detail.sheet} id="detail-sheet" />
      </section>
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
      <section className="d767a2c8" id="outcomes" aria-labelledby="outcomes-h">
        <div className="d2d0b1d3">
          <h2 className="d6d396ee" id="outcomes-h">{d.outcomes.heading}</h2>
          <ul className="d5d1b84b">
            {d.outcomes.items.map((t) => <li className="d9784fbe" key={t}>{t}</li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
