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
      <div className="tnw-pair" id={id}>
        {[then, now].map((s, i) => (
          <figure className="tnw-fig" key={s.src}>
            <img src={s.src} srcSet={s.srcSet} sizes="(max-width: 760px) 100vw, 560px" width={s.width} height={s.height} loading="lazy" decoding="async" alt={s.alt} />
            <figcaption className="tnw-cap"><strong>{i === 0 ? 'Then' : 'Now'}</strong> · <time dateTime={s.date}>{s.label}</time></figcaption>
          </figure>
        ))}
      </div>
    );
  }
  const H = Math.max(then.height / then.width, now.height / now.width);
  return (
    <div className="tnw" id={id}>
      <div className="tnw-stage" style={{ aspectRatio: `1 / ${H.toFixed(4)}` }}>
        <img className="tnw-now" src={now.src} srcSet={now.srcSet} sizes={sizes} width={now.width} height={now.height} decoding="async" alt={now.alt} />
        <img className="tnw-then" src={then.src} srcSet={then.srcSet} sizes={sizes} width={then.width} height={then.height} decoding="async" alt={then.alt} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
        <span className="tnw-line" aria-hidden="true" style={{ left: `${pos}%` }} />
      </div>
      <div className="tnw-bar">
        <span className="tnw-end"><strong>Then</strong> · <time dateTime={then.date}>{then.label}</time></span>
        <input
          className="tnw-range"
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Compare: slide right to show more of ${then.label}, left to show more of ${now.label}`}
          aria-valuetext={`${pos}% ${then.label}, ${100 - pos}% ${now.label}`}
        />
        <span className="tnw-end tnw-end-r"><strong>Now</strong> · <time dateTime={now.date}>{now.label}</time></span>
      </div>
    </div>
  );
}
