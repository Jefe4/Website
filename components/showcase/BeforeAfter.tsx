'use client';
// F3: two real screenshots of the same view, stacked. A native range input moves the split,
// so a mouse, a finger and the arrow keys all work. No animation.
import { useState } from 'react';
import type { BeforeAfterData } from '@/lib/showcase';
import { stillSet } from '@/lib/showcase';

export default function BeforeAfter({ data, id }: { data: BeforeAfterData; id: string }) {
  const [pos, setPos] = useState(50);
  const sizes = '(max-width: 1200px) 100vw, 1136px';
  return (
    <figure className="sc-ba" id={id}>
      <div className="sc-ba-pic" style={{ aspectRatio: `${data.width} / ${data.height}` }}>
        <img src={`/assets/${data.after}-1440.webp`} srcSet={stillSet(data.after)} sizes={sizes} width={data.width} height={data.height} loading="lazy" decoding="async" alt={data.afterAlt} />
        <img className="sc-ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} src={`/assets/${data.before}-1440.webp`} srcSet={stillSet(data.before)} sizes={sizes} width={data.width} height={data.height} loading="lazy" decoding="async" alt={data.beforeAlt} />
        <span className="sc-ba-line" style={{ left: `${pos}%` }} aria-hidden="true" />
        <span className="sc-ba-tag sc-ba-tag-l">Before</span>
        <span className="sc-ba-tag sc-ba-tag-r">After</span>
      </div>
      <div className="sc-ba-ctrl">
        <label htmlFor={`${id}-range`}>Slide to compare</label>
        <input id={`${id}-range`} type="range" min={0} max={100} step={1} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-valuetext={`${pos}% before, ${100 - pos}% after`} />
      </div>
      <figcaption className="sc-ba-cap">{data.caption}</figcaption>
    </figure>
  );
}
