'use client';
// Addendum 13: "then / now" compare for two real pictures of the same screen. A native range input moves a
// CSS clip-path; no library. Without scripting, or under reduced motion, it stays two pictures side by side.
import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/lib/vals/useReducedMotion';

export type Shot = { date: string; label: string; src: string; srcSet: string; width: number; height: number; alt: string };

export default function ThenNow({ then, now, id }: { then: Shot; now: Shot; id: string }) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [pos, setPos] = useState(50);
  useEffect(() => setMounted(true), []);
  const live = mounted && !reduced;
  const sizes = '(max-width: 1200px) 100vw, 1136px';
  if (!live) {
    return (
      <div className="tn-pair" id={id}>
        {[then, now].map((s, i) => (
          <figure className="tn-fig" key={s.src}>
            <img src={s.src} srcSet={s.srcSet} sizes="(max-width: 760px) 100vw, 560px" width={s.width} height={s.height} loading="lazy" decoding="async" alt={s.alt} />
            <figcaption className="tn-cap"><strong>{i === 0 ? 'Then' : 'Now'}</strong> · <time dateTime={s.date}>{s.label}</time></figcaption>
          </figure>
        ))}
      </div>
    );
  }
  const H = Math.max(then.height / then.width, now.height / now.width);
  return (
    <div className="tn" id={id}>
      <div className="tn-stage" style={{ aspectRatio: `1 / ${H.toFixed(4)}` }}>
        <img className="tn-now" src={now.src} srcSet={now.srcSet} sizes={sizes} width={now.width} height={now.height} decoding="async" alt={now.alt} />
        <img className="tn-then" src={then.src} srcSet={then.srcSet} sizes={sizes} width={then.width} height={then.height} decoding="async" alt={then.alt} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <span className="tn-line" aria-hidden="true" style={{ left: `${pos}%` }} />
      </div>
      <div className="tn-bar">
        <span className="tn-end"><strong>Then</strong> · <time dateTime={then.date}>{then.label}</time></span>
        <input
          className="tn-range"
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Compare: slide right to show more of ${then.label}, left to show more of ${now.label}`}
          aria-valuetext={`${pos}% ${then.label}, ${100 - pos}% ${now.label}`}
        />
        <span className="tn-end tn-end-r"><strong>Now</strong> · <time dateTime={now.date}>{now.label}</time></span>
      </div>
    </div>
  );
}
