'use client';
// Addendum 12, section 4: one short real screen recording on a project page. Only the poster loads with the
// page. The clip is fetched the first time the frame scrolls into view, plays muted on a loop while it is on
// screen and pauses when it leaves. A Pause button stops it for good. Reduced motion: the poster only.
import { useEffect, useRef, useState } from 'react';
import { posterSet } from '@/lib/showcase';
import { useReducedMotion } from '@/lib/vals/useReducedMotion';

export type Loop = { heading: string; sub: string; clip: string; width: number; height: number; alt: string; caption: string };

export default function LoopClip({ data, id = 'clip' }: { data: Loop; id?: string }) {
  const reduced = useReducedMotion();
  const frame = useRef<HTMLDivElement | null>(null);
  const video = useRef<HTMLVideoElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = frame.current;
    if (!el || reduced || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => {
      setOnScreen(e.isIntersecting);
      if (e.isIntersecting) setArmed(true);
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (onScreen && !stopped && !reduced) v.play().catch(() => setPlaying(false));
    else if (!v.paused) v.pause();
  }, [armed, onScreen, stopped, reduced]);

  const showVideo = armed && !reduced;
  const poster = `/media/${data.clip}-poster-1280.webp`;
  return (
    <section className="sc-section" id={id} aria-labelledby={`${id}-h`}>
      <div className="sc-head">
        <h2 className="sc-h2" id={`${id}-h`}>{data.heading}</h2>
        <p className="sc-sub">{data.sub}</p>
      </div>
      <figure className="sc-clip lc">
        <div className="sc-clip-frame" ref={frame} style={{ aspectRatio: `${data.width} / ${data.height}` }}>
          {showVideo ? (
            <video
              ref={video}
              className="sc-clip-video"
              muted
              loop
              playsInline
              preload="none"
              width={data.width}
              height={data.height}
              poster={poster}
              aria-label={data.alt}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            >
              <source src={`/media/${data.clip}.webm`} type="video/webm" />
              <source src={`/media/${data.clip}.mp4`} type="video/mp4" />
            </video>
          ) : (
            <img className="sc-clip-poster" src={poster} srcSet={posterSet(data.clip)} sizes="(max-width: 1200px) 100vw, 1136px" width={data.width} height={data.height} loading="lazy" decoding="async" alt={data.alt} />
          )}
        </div>
        <figcaption className="sc-clip-cap">{data.caption}</figcaption>
        {showVideo ? (
          <div className="sc-clip-ctrls">
            <button type="button" className="sc-btn sc-btn-dark" aria-pressed={stopped} onClick={() => setStopped((s) => !s)}>
              {stopped || !playing ? 'Play' : 'Pause'}
            </button>
            <span className="sc-clip-meta">No sound · plays while on screen</span>
          </div>
        ) : null}
      </figure>
    </section>
  );
}
