// Space home: where the data comes from (11 Dec 2026). My own code.
// LIVE_FEEDS is OFF. Until Jeffrey approves the Perspective /api/today.json deploy and the portfolio push, the page shows
// the dated sample committed in data/space-home/ and makes no outside request at all.
// When it is switched on, the only requests allowed are plain GETs (no custom headers, so no CORS preflight, no cookies)
// to exactly these two hosts of Jeffrey's own (decision 1, 11 Dec 2026). Anything slow, failing or malformed falls back to
// the sample with a plain "Live data did not load." label; the page never pretends a sample is live.
import { normalizeExploited, normalizeToday, type SpaceData, type Today, type ExploitedFeed } from './data';

export const LIVE_FEEDS = false;
export const FEED_URLS = {
  perspective: 'https://perspective-web-azure.vercel.app/api/today.json',
  watchtower: 'https://watchtower-web-rust.vercel.app/api/feed.json?category=exploited',
} as const;
export const FEED_HOSTS = ['perspective-web-azure.vercel.app', 'watchtower-web-rust.vercel.app'] as const;
export const FEED_TIMEOUT_MS = 4000;

export type PartState = 'sample' | 'live' | 'fallback';
export type Loaded = { data: SpaceData; p: PartState; w: PartState };

// Tests (and only tests) can turn the live path on for one page with window.__shLive = true, to check the live, slow,
// error and empty states against mocked responses. Nothing on the site sets it.
export function liveEnabled(): boolean {
  return LIVE_FEEDS || (typeof window !== 'undefined' && (window as unknown as { __shLive?: boolean }).__shLive === true);
}

async function getJson(url: string): Promise<unknown> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), FEED_TIMEOUT_MS);
  try {
    const r = await fetch(url, { method: 'GET', mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', signal: ctl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally { clearTimeout(t); }
}

export async function loadLive(sample: SpaceData): Promise<Loaded> {
  const [p, w] = await Promise.allSettled([getJson(FEED_URLS.perspective), getJson(FEED_URLS.watchtower)]);
  const today: Today | null = p.status === 'fulfilled' ? normalizeToday(p.value) : null;
  const feed: ExploitedFeed | null = w.status === 'fulfilled' ? normalizeExploited(w.value) : null;
  return {
    data: { sampleDate: sample.sampleDate, perspective: today ?? sample.perspective, watchtower: feed ?? sample.watchtower },
    p: today ? 'live' : 'fallback',
    w: feed ? 'live' : 'fallback',
  };
}
