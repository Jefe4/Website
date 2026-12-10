// Addendum 12, section 5 (tier 1): scroll depth cut from one real screenshot. The base is the full capture;
// each raised plane is a crop of the same file, placed over the exact pixels it came from, so at rest the
// stack looks the same as the original. The planes move with a CSS scroll timeline (animation-timeline),
// no script. Reduced motion or no timeline support: one static picture.
// Mask-only planes (layer.src): a cut-out file whose pixels are the original capture's and whose shape (alpha) came
// from a model mask. It sits exactly over the same pixels in the base, lifts a few pixels and casts a soft shadow
// that follows its shape. No model pixel is ever shown.
import type { CSSProperties } from 'react';
import { stillSet } from '@/lib/showcase';

export type DepthLayer = { x: number; y: number; w: number; h: number; lift: number; src?: string };
export type Depth = { heading: string; sub: string; image: string; width: number; height: number; alt: string; caption: string; layers: DepthLayer[] };

const SIZES = '(max-width: 1200px) 100vw, 1136px';
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(4)}%`;

export default function DepthStack({ data, id = 'depth' }: { data: Depth; id?: string }) {
  const { width: W, height: H } = data;
  const src = `/assets/${data.image}-1440.webp`;
  return (
    <section className="sc-section" id={id} aria-labelledby={`${id}-h`}>
      <div className="sc-head">
        <h2 className="sc-h2" id={`${id}-h`}>{data.heading}</h2>
        <p className="sc-sub">{data.sub}</p>
      </div>
      <figure className="dp">
        <div className="dp-stage" style={{ aspectRatio: `${W} / ${H}` }}>
          <img className="dp-base" src={src} srcSet={stillSet(data.image)} sizes={SIZES} width={W} height={H} loading="lazy" decoding="async" alt={data.alt} />
          {data.layers.map((l) => l.src ? (
            <div
              className="dp-layer dp-cut"
              aria-hidden="true"
              key={l.src}
              style={{ left: pct(l.x, W), top: pct(l.y, H), width: pct(l.w, W), height: pct(l.h, H), '--dp-lift': l.lift + 'px' } as CSSProperties}
            >
              <img src={'/assets/' + l.src + '.webp'} width={Math.round(l.w)} height={Math.round(l.h)} loading="lazy" decoding="async" alt="" />
            </div>
          ) : (
            <div
              className="dp-layer"
              aria-hidden="true"
              key={`${l.x}-${l.y}`}
              style={{ left: pct(l.x, W), top: pct(l.y, H), width: pct(l.w, W), height: pct(l.h, H), '--dp-lift': `${l.lift}px` } as CSSProperties}
            >
              <img src={src} srcSet={stillSet(data.image)} sizes={SIZES} width={W} height={H} loading="lazy" decoding="async" alt="" style={{ width: pct(W, l.w), left: pct(-l.x, l.w), top: pct(-l.y, l.h) }} />
            </div>
          ))}
        </div>
        <figcaption className="dp-cap">{data.caption}</figcaption>
      </figure>
    </section>
  );
}
