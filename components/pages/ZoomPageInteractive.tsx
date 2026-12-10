'use client';

import type { CSSProperties } from 'react';
import { useZoom, N } from '@/lib/vals/Zoom';
import SCENES from '@/data/zoom-scenes.json';

// Six scenes, one per project. Copy is verbatim from design/Zoom.dc.html; PenTesting and Quantum lab now show their
// real captures instead of the drawn illustrations, and Watchtower shows its Security screen. Each picture carries a
// depth plane: the subject cut out of the SAME capture (Nano Banana supplied only the shape; every pixel is original).
type Plane = { file: string; x: number; y: number; w: number; h: number };
type SceneData = { name: string; label: string; tagline: string; href: string; image: string; widths: number[]; width: number; height: number; alt: string; corner: 'tl' | 'tr' | 'bl' | 'br'; plane: Plane; round?: boolean };
const DATA = SCENES as SceneData[];
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(4) + '%';

export default function ZoomPageInteractive() {
  const v = useZoom();
  const cur = DATA[v.level];
  const next = DATA[(v.level + 1) % N];
  return (
    <main className="d2605477" id="main-content">
      <div className="d133b210">
        <h1 className="d582dbfb">{'Every project holds the next one.'}</h1>
        <p className="dee00c02">
          {'Select the small picture inside each project to zoom into it. After the sixth, you are back at the first.'}
        </p>
      </div>
      <div className="daac5186 zm-stage" ref={v.stage} data-zooming={v.zooming ? 'true' : 'false'}>
        {DATA.map((d, i) => {
          const s = v.scenes[i];
          const big = d.widths[d.widths.length - 1];
          return (
            <div
              key={d.name}
              className="d1e817af zm-scene"
              data-zm-scene={i}
              style={{ transformOrigin: s.or, transform: s.tf, zIndex: s.z, transition: s.tr, visibility: s.vis }}
            >
              <div className="d5c127d9 zm-text">
                <p className="d1c92a65">{d.label}</p> <h2 className="da8738e9">{d.name}</h2>
                <p className="daf6560a">{d.tagline}</p>
              </div>
              <div className="d6958d2f zm-pic">
                <div className="zm-frame" style={{ aspectRatio: d.width + ' / ' + d.height }}>
                  <img
                    src={'/assets/' + d.image + '-' + big + '.webp'}
                    srcSet={d.widths.map((w) => '/assets/' + d.image + '-' + w + '.webp ' + w + 'w').join(', ')}
                    sizes="(max-width: 640px) 92vw, 680px"
                    width={d.width}
                    height={d.height}
                    decoding="async"
                    loading={i === 0 ? 'eager' : 'lazy'}
                    fetchPriority={i === 0 ? 'high' : 'low'}
                    className="zm-base"
                    alt={d.alt}
                  />
                  {v.armed && (i === v.level || i === (v.level + 1) % N) && (<img
                    src={'/assets/' + d.plane.file}
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                    fetchPriority="low"
                    className={'zm-plane' + (d.round ? ' zm-plane--round' : '') + (s.lift ? ' zm-plane--lift' : '')}
                    style={{ left: pct(d.plane.x, d.width), top: pct(d.plane.y, d.height), width: pct(d.plane.w, d.width), height: pct(d.plane.h, d.height) } as CSSProperties}
                  />)}
                  <span className={'zm-slot zm-slot--' + d.corner} data-zm-slot aria-hidden="true" />
                </div>
              </div>
            </div>
          );
        })}
        <button
          className="d347be85 zm-target"
          data-corner={cur.corner}
          type="button"
          onClick={v.zoom}
          style={v.slot ? { left: v.slot.x * 100 + '%', top: v.slot.y * 100 + '%', width: v.slot.f * 100 + '%', height: v.slot.f * 100 + '%' } : { display: 'none' }}
        >
          <span className="zm-tag">{'Zoom into ' + next.name}</span>
        </button>
      </div>
      <div className="d627e888">
        <button className="d46d7184" type="button" onClick={v.zoom}>
          {'Zoom in →'}
        </button>
        <button className="de9dfd27" type="button" onClick={v.restart}>
          {'Start over'}
        </button>
        <a className="db7ac55c" href={cur.href}>
          {'Read about '}
          {cur.name}
          {' →'}
        </a>
        <span className="d771d9d4" aria-live="polite">
          {'Project '}
          {v.level + 1}
          {' of 6'}
        </span>
      </div>
    </main>
  );
}
