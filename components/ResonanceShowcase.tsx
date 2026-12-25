'use client';

import { useEffect, useRef, useState } from 'react';
import '@/app/resonance-showcase.css';

type QuoteCard = {
  id: string;
  image: string;
  topic: string;
  tone: string;
  author: string;
  source: string;
  quote: string;
};

const CARDS: QuoteCard[] = [
  {
    id: 'ali-1974',
    image: '/assets/resonance-card-1.webp',
    topic: 'Sports',
    tone: 'Bold',
    author: 'Muhammad Ali',
    source: 'Interview (1974)',
    quote: "I hated every minute of training, but I said, 'Don't quit. Suffer now and live the rest of your life as a champion.'",
  },
  {
    id: 'eames-1969',
    image: '/assets/resonance-card-2.webp',
    topic: 'Builders',
    tone: 'Bold',
    author: 'Charles Eames',
    source: 'Interview on Design (1969)',
    quote: 'Details are not the details. They make the design.',
  },
  {
    id: 'machiavelli-1532',
    image: '/assets/resonance-card-3.webp',
    topic: 'Detachment',
    tone: 'Classical',
    author: 'Niccolò Machiavelli',
    source: 'The Prince, Chapter 17 (1532)',
    quote: 'It is better to be feared than loved, if you cannot be both — yet a wise ruler must above all avoid being hated.',
  },
  {
    id: 'bryant-2012',
    image: '/assets/resonance-card-4.webp',
    topic: 'Sports',
    tone: 'Bold',
    author: 'Kobe Bryant',
    source: 'Interview (2012)',
    quote: 'Rest at the end, not in the middle.',
  },
  {
    id: 'frankl-1946',
    image: '/assets/resonance-card-5.webp',
    topic: 'Vision',
    tone: 'Classical',
    author: 'Viktor E. Frankl',
    source: "Man's Search for Meaning (1946)",
    quote: 'When we are no longer able to change a situation, we are challenged to change ourselves.',
  },
];

export default function ResonanceShowcase() {
  const feedRef = useRef<HTMLDivElement | null>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) {
              bestRatio = entry.intersectionRatio;
              bestIdx = idx;
            }
          }
        }
        if (bestIdx >= 0) setActive(bestIdx);
      },
      { root: feed, threshold: [0.5, 0.75] }
    );
    for (const el of slotRefs.current) if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  const jumpTo = (index: number) => {
    const clamped = Math.max(0, Math.min(CARDS.length - 1, index));
    const feed = feedRef.current;
    const slot = slotRefs.current[clamped];
    if (feed && slot) {
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      feed.scrollTo({ top: slot.offsetTop, behavior: reduced ? 'auto' : 'smooth' });
    }
    setActive(clamped);
  };

  const current = CARDS[active] ?? CARDS[0];
  const next = CARDS[(active + 1) % CARDS.length];

  return (
    <section className="res-sec" id="resonance-showcase" aria-labelledby="res-heading">
      <div className="res-wrap">
        <div>
          <p className="res-kicker">Quotes / Resonance · Swipe feed</p>
          <h2 className="res-h2" id="res-heading">
            One quote a swipe, <em>the way Resonance does it.</em>
          </h2>
          <p className="res-lead">
            Resonance is the phone web version of my Quotes app. Its feed snaps one card at a time as you swipe up. This section brings that same vertical snap feed onto the home page, with real Resonance cards.
          </p>
          <div className="res-badges">
            <span className="res-badge res-badge-good" data-res-source="">
              {'✓ Source recorded · ' + current.author + ', ' + current.source}
            </span>
            <span className="res-badge">Working build</span>
            <span className="res-badge">683 quotes in the feed</span>
          </div>
          <div className="res-actions">
            <a className="res-cta" href="https://quotes-preview.vercel.app" target="_blank" rel="noopener noreferrer">
              Open Resonance ↗ <span className="res-cta-host">quotes-preview.vercel.app</span>
            </a>
            <div className="res-nav-btns" role="group" aria-label="Quote feed controls">
              <button type="button" className="res-nav-btn" onClick={() => jumpTo(active - 1)} disabled={active === 0} >
                ↑ Previous
              </button>
              <button type="button" className="res-nav-btn" onClick={() => jumpTo(active + 1)} disabled={active === CARDS.length - 1} >
                ↓ Next
              </button>
            </div>
          </div>
          <div className="res-specs">
            <div className="res-spec"><b>Scroll</b>Pure CSS scroll-snap-type: y mandatory, one card per swipe</div>
            <div className="res-spec"><b>Progress</b>IntersectionObserver marks the active card</div>
            <div className="res-spec"><b>Weight</b>No three, motion or animejs outside the hero</div>
            <div className="res-spec"><b>Motion</b>Reduced motion: normal scrolling, snap off</div>
          </div>
        </div>
        <div className="res-stage">
          <div className="res-phone">
            <div className="res-screen">
              <div className="res-appbar" aria-hidden="true">
                <span>Resonance</span>
                <span className="res-appbar-pill">Feed</span>
              </div>
              <div
                ref={feedRef}
                className="res-feed"
                role="region"
                aria-label="Resonance vertical quote feed"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); jumpTo(active + 1); }
                  else if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); jumpTo(active - 1); }
                }}
              >
                {CARDS.map((card, idx) => (
                  <div
                    key={card.id}
                    ref={(el) => { slotRefs.current[idx] = el; }}
                    className="res-slot"
                    data-index={idx}
                  >
                    <img
                      src={card.image}
                      width={560}
                      height={985}
                      loading="lazy"
                      decoding="async"
                      alt={'Resonance quote card: ' + card.author + ', ' + card.source + ' — ' + card.quote}
                    />
                  </div>
                ))}
              </div>
              {active < CARDS.length - 1 ? <div className="res-cue" aria-hidden="true">Swipe up for next ↓</div> : null}
              <div className="res-tabbar" aria-hidden="true">
                <b>Feed</b><span>Flow</span><span>Random</span><span>People</span><span>Browse</span>
              </div>
            </div>
          </div>
          <div className="res-rail" role="group" aria-label="Choose a quote card">
            {CARDS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                className="res-dot-btn"
                aria-label={'Show quote ' + (idx + 1) + ' of ' + CARDS.length + ': ' + card.author}
                aria-current={idx === active ? 'true' : undefined}
                onClick={() => jumpTo(idx)}
              />
            ))}
            <span className="res-counter" aria-live="polite" data-res-counter="">
              {(active + 1) + '/' + CARDS.length}
            </span>
          </div>
          <div className="res-side" aria-live="polite">
            <div className="res-meta-card">
              <b>Active card</b>
              <span>{current.topic + ' · ' + current.tone}</span>
              <span>{current.author + ', ' + current.source}</span>
            </div>
            <div className="res-meta-card">
              <b>Next card</b>
              <span>{next.topic + ' · ' + next.tone}</span>
              <span>{next.author + ', ' + next.source}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}