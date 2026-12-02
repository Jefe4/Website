'use client';

import { useVals } from '@/lib/vals/Main';

// Generated from design/Main.dc.html by the box-side converter. Copy is verbatim from the design.
export default function MainPageInteractive() {
  const v = useVals();
  return (
    <div className="d6afc80c">
      {' '}
      <div className="d7fa0878">
        {' '}
        <h2 className="dd0f0a46">{'Watch four projects handle one threat'}</h2>{' '}
        <p className="d49b1a39">
          {
            'Watchtower spots a new vulnerability, Swarm checks the flagged machines for signs of it, PenTesting tests a fix, and Novum adds a check for next time.'
          }
        </p>{' '}
        <p className="dc7490b1">
          {
            'Concept simulation with made-up systems. It shows the intended design, and steps marked Planned are not built yet.'
          }
        </p>{' '}
      </div>{' '}
      <div className="d627e888">
        {' '}
        <button className="d46d7184" type="button" onClick={v.toggle}>
          {v.playLabel}
        </button>{' '}
        <button className="de9dfd27" type="button" onClick={v.next}>
          {'Next step'}
        </button>{' '}
        <button className="de9dfd27" type="button" onClick={v.reset}>
          {'Reset'}
        </button>{' '}
        <span className="d771d9d4" aria-live="polite">
          {'Step '}
          {v.stepNo}
          {' of 5'}
        </span>{' '}
      </div>{' '}
      <div className="d2158391">
        {' '}
        <div className="dc7a91ba">
          {' '}
          <div className="d16965c5" style={{ background: v.t1.bg, border: `1px solid ${v.t1.bd}`, opacity: v.t1.op }}>
            {' '}
            <div className="dc1f302d">
              <span className="d21a1be8">
                {'01 · Watchtower '}
                <span className="d535d00f">{'· Working build'}</span>
              </span>
              <span className="dee2665d">{v.t1.mark}</span>
            </div>{' '}
            <p className="d9a78a13">
              {'A new vulnerability is published. Watchtower checks it against the software you run.'}
            </p>{' '}
          </div>{' '}
          <div className="d16965c5" style={{ background: v.t2.bg, border: `1px solid ${v.t2.bd}`, opacity: v.t2.op }}>
            {' '}
            <div className="dc1f302d">
              <span className="d21a1be8">
                {'02 · Watchtower '}
                <span className="d535d00f">{'· Working build'}</span>
              </span>
              <span className="dee2665d">{v.t2.mark}</span>
            </div>{' '}
            <p className="d9a78a13">{'Two of your five systems use the affected component. Both are flagged.'}</p>{' '}
          </div>{' '}
          <div className="d16965c5" style={{ background: v.t3.bg, border: `1px solid ${v.t3.bd}`, opacity: v.t3.op }}>
            {' '}
            <div className="dc1f302d">
              <span className="d21a1be8">
                {'03 · Swarm '}
                <span className="d535d00f">{'· Planned'}</span>
              </span>
              <span className="dee2665d">{v.t3.mark}</span>
            </div>{' '}
            <p className="d9a78a13">
              {
                'Swarm scans the flagged machines, finds a suspicious file on one and raises an alert. With my confirmation it moves the file to quarantine. Nothing is deleted.'
              }
            </p>{' '}
          </div>{' '}
          <div className="d16965c5" style={{ background: v.t4.bg, border: `1px solid ${v.t4.bd}`, opacity: v.t4.op }}>
            {' '}
            <div className="dc1f302d">
              <span className="d21a1be8">
                {'04 · PenTesting '}
                <span className="d535d00f">{'· Planned'}</span>
              </span>
              <span className="dee2665d">{v.t4.mark}</span>
            </div>{' '}
            <p className="d9a78a13">{'PenTesting drafts a fix and tests it on a copy of the system.'}</p>{' '}
          </div>{' '}
          <div className="d16965c5" style={{ background: v.t5.bg, border: `1px solid ${v.t5.bd}`, opacity: v.t5.op }}>
            {' '}
            <div className="dc1f302d">
              <span className="d21a1be8">
                {'05 · Novum '}
                <span className="d535d00f">{'· Planned'}</span>
              </span>
              <span className="dee2665d">{v.t5.mark}</span>
            </div>{' '}
            <p className="d9a78a13">
              {'Novum studies the new vulnerability and adds a check, so the next scan looks for it.'}
            </p>{' '}
          </div>{' '}
        </div>{' '}
        <div className="de849459">
          {' '}
          <h3 className="d77c7927">{'Your systems'}</h3>{' '}
          <div className="d15895b3">
            {' '}
            <div className="d091afcc" style={{ background: v.n0.bg, border: `2px solid ${v.n0.bd}`, color: v.n0.fg }}>
              <span className="d21a1be8">{'Mail'}</span>
              <span className="d05854e5">{v.n0.st}</span>
            </div>{' '}
            <div className="d091afcc" style={{ background: v.n1.bg, border: `2px solid ${v.n1.bd}`, color: v.n1.fg }}>
              <span className="d21a1be8">{'Web app'}</span>
              <span className="d05854e5">{v.n1.st}</span>
            </div>{' '}
            <div className="d091afcc" style={{ background: v.n2.bg, border: `2px solid ${v.n2.bd}`, color: v.n2.fg }}>
              <span className="d21a1be8">{'Database'}</span>
              <span className="d05854e5">{v.n2.st}</span>
            </div>{' '}
            <div className="d091afcc" style={{ background: v.n3.bg, border: `2px solid ${v.n3.bd}`, color: v.n3.fg }}>
              <span className="d21a1be8">{'Backups'}</span>
              <span className="d05854e5">{v.n3.st}</span>
            </div>{' '}
            <div className="d091afcc" style={{ background: v.n4.bg, border: `2px solid ${v.n4.bd}`, color: v.n4.fg }}>
              <span className="d21a1be8">{'Laptop'}</span>
              <span className="d05854e5">{v.n4.st}</span>
            </div>{' '}
          </div>{' '}
          <p className="d99fa55f" aria-live="polite">
            {v.log}
          </p>{' '}
        </div>{' '}
      </div>{' '}
    </div>
  );
}
