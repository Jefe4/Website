'use client';
// F1: clip player with chapters. Only the current chapter's poster loads with the page; a
// chapter's clip (preload="none") is fetched the first time that chapter is played. Chapters
// play in order and stop after the last one. Under reduced motion nothing starts by itself:
// a chapter plays only when Play is pressed, and the next chapter is not started automatically.
import { useEffect, useRef, useState } from 'react';
import type { Run } from '@/lib/showcase';
import { posterSet } from '@/lib/showcase';
import { useReducedMotion } from '@/lib/vals/useReducedMotion';

export default function ClipPlayer({ data, id }: { data: Run; id: string }) {
  const reduced = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [loaded, setLoaded] = useState<boolean[]>(() => data.chapters.map(() => false));
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const wantPlay = useRef<number | null>(null);
  const n = data.chapters.length;
  useEffect(() => setMounted(true), []);

  const stopAll = () => videos.current.forEach((v) => { if (v && !v.paused) v.pause(); });

  // Start playback once the chosen chapter's <video> exists in the DOM.
  useEffect(() => {
    const want = wantPlay.current;
    if (want === null || want !== idx || !loaded[idx]) return;
    const v = videos.current[idx];
    if (!v) return;
    wantPlay.current = null;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [idx, loaded]);

  const play = (i: number) => {
    stopAll();
    setEnded(false);
    setIdx(i);
    const v = videos.current[i];
    if (loaded[i] && v) {
      if (v.ended) v.currentTime = 0;
      v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      return;
    }
    wantPlay.current = i;
    setLoaded((l) => l.map((x, k) => (k === i ? true : x)));
  };

  const onMain = () => {
    if (playing) { videos.current[idx]?.pause(); setPlaying(false); return; }
    if (ended) { play(0); return; }
    play(idx);
  };

  const pick = (i: number) => {
    if (reduced) { stopAll(); setPlaying(false); setEnded(false); setIdx(i); setProgress((i / n) * 100); return; }
    play(i);
  };

  const onEnded = (i: number) => {
    if (i + 1 < n && !reduced) { play(i + 1); return; }
    setPlaying(false);
    if (i + 1 >= n) { setEnded(true); setProgress(100); }
  };

  const onTime = (i: number) => {
    const v = videos.current[i];
    if (!v || !v.duration) return;
    setProgress(((i + v.currentTime / v.duration) / n) * 100);
  };

  const ch = data.chapters[idx];
  const label = playing ? 'Pause' : ended ? 'Play again' : 'Play';
  return (
    <div className={data.width < 900 ? 'sc-clip sc-clip--small' : 'sc-clip'} id={id}>
      <div className="sc-clip-frame" style={{ aspectRatio: `${data.width} / ${data.height}` }}>
        {data.chapters.map((c, i) => (
          <div className="sc-clip-layer" key={c.clip} hidden={i !== idx}>
            {loaded[i] ? (
              <video
                ref={(el) => { videos.current[i] = el; }}
                className="sc-clip-video"
                muted
                playsInline
                preload="none"
                width={data.width}
                height={data.height}
                poster={`/media/${c.clip}-poster-1280.webp`}
                aria-label={`Clip ${i + 1} of ${n}: ${c.chip}`}
                onEnded={() => onEnded(i)}
                onTimeUpdate={() => onTime(i)}
                onPause={() => { if (i === idx) setPlaying(false); }}
                onPlay={() => { if (i === idx) setPlaying(true); }}
              >
                <source src={`/media/${c.clip}.webm`} type="video/webm" />
                <source src={`/media/${c.clip}.mp4`} type="video/mp4" />
              </video>
            ) : (
              i === idx && (
                <img
                  className="sc-clip-poster"
                  src={`/media/${c.clip}-poster-1280.webp`}
                  srcSet={posterSet(c.clip)}
                  sizes="(max-width: 1200px) 100vw, 1136px"
                  width={data.width}
                  height={data.height}
                  loading="lazy"
                  decoding="async"
                  alt={c.alt}
                />
              )
            )}
          </div>
        ))}
        {!playing && (
          <button type="button" className="sc-clip-big" onClick={onMain} aria-label={`${label}: ${idx + 1} · ${ch.chip}`}>
            <span aria-hidden="true">▶</span>
          </button>
        )}
      </div>
      <div className="sc-clip-bar" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
      <p className="sc-clip-cap" aria-live="polite">
        <span className="sc-clip-capn">{`${idx + 1} of ${n} · `}</span>
        {ch.caption}
      </p>
      <div className="sc-clip-ctrls">
        <button type="button" className="sc-btn sc-btn-dark" onClick={onMain}>{label}</button>
        {data.chapters.map((c, i) => (
          <button type="button" key={c.clip} className="sc-btn" aria-pressed={i === idx} onClick={() => pick(i)}>
            {`${i + 1} · ${c.chip}`}
          </button>
        ))}
        <span className="sc-clip-meta">No sound · captions under the clip</span>
      </div>
      {!mounted && (
        <ol className="sc-clip-fallback">
          {data.chapters.map((c) => (<li key={c.clip}><strong>{c.chip}.</strong> {c.caption}</li>))}
        </ol>
      )}
    </div>
  );
}
