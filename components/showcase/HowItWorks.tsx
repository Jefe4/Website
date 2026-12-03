'use client';
// F4: the "How it works" boxes as buttons. Selecting a box shows one extra sentence in it.
// The heading and the boxes' own text are unchanged from the page. A box with no extra
// sentence (PenTesting) stays a plain box with its heading.
import { useState } from 'react';

export type HowBox = { title: string; text?: string; extra?: string; state?: 'done' | 'progress' | 'planned' };
const STATE_WORD = { done: 'done', progress: 'in progress', planned: 'planned' } as const;
const Dot = ({ s }: { s?: HowBox['state'] }) => s ? (<span className="sc-how-state"><span className={`pf-dot pf-dot-${s}`} aria-hidden="true" />{STATE_WORD[s]}</span>) : null;

export default function HowItWorks({ boxes, id }: { boxes: HowBox[]; id: string }) {
  const [cur, setCur] = useState<number | null>(null);
  return (
    <div className="sc-how">
      <div className="d350bba4">
        {boxes.map((b, i) => (
          <div className="sc-how-cell" key={b.title}>
            {i > 0 && (<div className="de25392f" aria-hidden="true">{'→'}</div>)}
            {!b.extra ? (
              <div className="d9d7e806 sc-how-box sc-how-static">
                <h3 className="d77c7927">{b.title}</h3>
                <Dot s={b.state} />
                {b.text && <p className="d301560c">{b.text}</p>}
              </div>
            ) : (
            <button
              type="button"
              className="d9d7e806 sc-how-box"
              aria-expanded={cur === i}
              aria-controls={`${id}-${i}`}
              onClick={() => setCur(cur === i ? null : i)}
            >
              <span className="d77c7927">{b.title}</span>
              <Dot s={b.state} />
              {b.text && <span className="d301560c">{b.text}</span>}
              <span className="sc-how-extra" id={`${id}-${i}`} hidden={cur !== i}>{b.extra}</span>
              <span className="sc-how-hint" aria-hidden="true">{cur === i ? 'Less' : 'More'}</span>
            </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
