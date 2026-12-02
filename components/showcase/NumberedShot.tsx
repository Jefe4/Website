'use client';
// F2: a real screenshot with numbered points. Each point is a button placed by percentage
// over the picture. Back and Next step through them. Without JavaScript the same text shows
// as a numbered list under the picture. Nothing here animates.
import { useEffect, useState } from 'react';
import type { Points } from '@/lib/showcase';
import { stillSet } from '@/lib/showcase';

export default function NumberedShot({ data, id }: { data: Points; id: string }) {
  const [cur, setCur] = useState(0);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const n = data.points.length;
  const p = data.points[cur];
  return (
    <div className="sc-points" id={id}>
      <div className="sc-points-pic">
        <img
          src={`/assets/${data.image}-1440.webp`}
          srcSet={stillSet(data.image)}
          sizes="(max-width: 1200px) 100vw, 820px"
          width={data.width}
          height={data.height}
          loading="lazy"
          decoding="async"
          alt={data.alt}
        />
        {mounted && data.points.map((q, i) => (
          <button
            key={q.title}
            type="button"
            className="sc-pin"
            style={{ left: `${q.x}%`, top: `${q.y}%` }}
            aria-pressed={i === cur}
            aria-label={`Point ${i + 1} of ${n}: ${q.title}`}
            onClick={() => setCur(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
      {mounted ? (
        <div className="sc-points-panel">
          <p className="sc-kicker" aria-live="polite">{`Point ${cur + 1} of ${n}`}</p>
          <h3 className="sc-points-title">{p.title}</h3>
          <p className="sc-points-body">{p.body}</p>
          <div className="sc-row">
            <button type="button" className="sc-btn" onClick={() => setCur((cur + n - 1) % n)}>
              <span aria-hidden="true">← </span>Back
            </button>
            <button type="button" className="sc-btn" onClick={() => setCur((cur + 1) % n)}>
              Next<span aria-hidden="true"> →</span>
            </button>
          </div>
        </div>
      ) : (
        <ol className="sc-points-list">
          {data.points.map((q) => (<li key={q.title}><strong>{q.title}.</strong> {q.body}</li>))}
        </ol>
      )}
    </div>
  );
}
