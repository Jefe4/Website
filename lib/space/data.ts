// Space home: data shapes and helpers (branch space-home, 11 Dec 2026). My own code.
// Shapes follow the proposed Perspective /api/today.json (DESIGN-live-home.md section 1 and 8) and Watchtower's live
// /api/feed.json?category=exploited (checked 11 Dec 2026, see live-home-preflight-2026-12-11.md). Used by the server
// markup (components/space/SpaceHero.tsx) and by the globe script (lib/space/engine.ts), so both show the same thing.

export type Headline = { title: string; source: string; url: string; publishedAt: string };
export type Cluster = { place: string; lat: number; lon: number; count: number; topic: string; top: Headline[] };
export type Today = { generatedAt: string; window: string; clusters: Cluster[]; ai: Headline[] };
export type Exploited = { id: string; title: string; cves: string[]; sourceName: string; publishedAt: string; url: string };
export type ExploitedFeed = { generatedAt: string; whatToDo: string; items: Exploited[] };
// Watchtower's public status feed (/api/status.json, checked 11 Dec 2026): one result per service with a state.
export type ServiceState = 'operational' | 'degraded' | 'maintenance' | 'outage' | 'unknown';
export type Service = { name: string; state: ServiceState; url: string };
export type StatusFeed = { generatedAt: string; total: number; up: number; services: Service[] };
export type SpaceData = { sampleDate: string; perspective: Today; watchtower: ExploitedFeed };
export type Land = { q: number; rings: number[][]; holes?: number[][] };

// Topic chips: "Top stories" (no filter) first and "AI" second (Jeffrey's decision 2, 11 Dec 2026). No Markets chip.
export const TOPICS = ['Top stories', 'AI', 'Tech', 'Science', 'Economy', 'World'] as const;
export type Topic = (typeof TOPICS)[number];
// "Turn to" regions: the globe turns to face each one (longitude, latitude of the view centre).
export const REGIONS = [
  { label: 'Americas', lon: -78, lat: 18 },
  { label: 'Europe and Africa', lon: 16, lat: 24 },
  { label: 'Asia and Pacific', lon: 118, lat: 12 },
] as const;

export const LIMITS = { clusters: 12, top: 3, ai: 5, exploited: 6, text: 180 } as const;
export const WATCHTOWER_ORIGIN = 'https://watchtower-web-rust.vercel.app';

export function matchesTopic(c: Cluster, t: Topic): boolean {
  return t === 'Top stories' || c.topic.toLowerCase() === t.toLowerCase();
}

// Only plain http(s) links are ever rendered; anything else becomes unlinked text.
export function safeUrl(u: unknown, base?: string): string {
  if (typeof u !== 'string' || !u) return '';
  try {
    const url = base ? new URL(u, base) : new URL(u);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
  } catch { return ''; }
}

const str = (v: unknown, max: number = LIMITS.text): string => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const num = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const obj = (v: unknown): Record<string, unknown> | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

function headline(v: unknown): Headline | null {
  const o = obj(v); if (!o) return null;
  const title = str(o.title); if (!title) return null;
  return { title, source: str(o.source, 60), url: safeUrl(o.url), publishedAt: str(o.publishedAt, 40) };
}

// Checks and trims a today.json response. Returns null when it is not the expected shape.
export function normalizeToday(v: unknown): Today | null {
  const o = obj(v); if (!o || !Array.isArray(o.clusters)) return null;
  const clusters: Cluster[] = [];
  for (const c of arr(o.clusters)) {
    const k = obj(c); if (!k) continue;
    const lat = num(k.lat), lon = num(k.lon), count = num(k.count);
    const place = str(k.place, 60);
    if (!place || lat === null || lon === null || Math.abs(lat) > 90 || Math.abs(lon) > 180) continue;
    clusters.push({ place, lat, lon, count: Math.max(1, Math.round(count ?? 1)), topic: str(k.topic, 40),
      top: arr(k.top).map(headline).filter((h): h is Headline => !!h).slice(0, LIMITS.top) });
    if (clusters.length >= LIMITS.clusters) break;
  }
  clusters.sort((a, b) => b.count - a.count);
  return { generatedAt: str(o.generatedAt, 40), window: str(o.window, 12) || '24h', clusters,
    ai: arr(o.ai).map(headline).filter((h): h is Headline => !!h).slice(0, LIMITS.ai) };
}

// Checks and trims Watchtower's feed (?category=exploited). Vulnerabilities stay a list: no place, no globe marker.
export function normalizeExploited(v: unknown): ExploitedFeed | null {
  const o = obj(v); if (!o || !Array.isArray(o.items)) return null;
  const items: Exploited[] = []; let whatToDo = str(o.whatToDo, 400);
  for (const it of arr(o.items)) {
    const k = obj(it); if (!k) continue;
    if (k.exploited === false) continue;
    const title = str(k.title); if (!title) continue;
    if (!whatToDo) whatToDo = str(k.whatToDo, 400);
    items.push({ id: str(k.id, 80) || title, title, cves: arr(k.cves).map((c) => str(c, 40)).filter(Boolean).slice(0, 3),
      sourceName: str(k.sourceName, 60), publishedAt: str(k.publishedAt, 40),
      url: safeUrl(k.href, WATCHTOWER_ORIGIN) || safeUrl(k.url) });
  }
  items.sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
  return { generatedAt: str(o.generatedAt, 40), whatToDo, items };
}

const STATES: ServiceState[] = ['operational', 'degraded', 'maintenance', 'outage', 'unknown'];
// Checks Watchtower's status feed. Every count is worked out here from the per-service rows, so nothing is hard-coded and
// the numbers always agree with the names shown. "Up" means state "operational"; degraded and maintenance are named, not counted as up.
export function normalizeStatus(v: unknown): StatusFeed | null {
  const o = obj(v); if (!o || !Array.isArray(o.results)) return null;
  const services: Service[] = [];
  for (const r of arr(o.results)) {
    const k = obj(r); if (!k) continue;
    const name = str(k.name, 60); if (!name) continue;
    const raw = typeof k.state === 'string' ? k.state.toLowerCase() : '';
    const state: ServiceState = (STATES as string[]).includes(raw) ? (raw as ServiceState) : 'unknown';
    services.push({ name, state, url: safeUrl(k.href, WATCHTOWER_ORIGIN) });
  }
  if (!services.length) return null;
  return { generatedAt: str(o.generatedAt, 40), total: services.length, up: services.filter((s) => s.state === 'operational').length, services };
}

// How many items were added in the n days before the feed's own time.
export function addedWithin(feed: ExploitedFeed, days: number): number {
  const end = Date.parse(feed.generatedAt); if (!Number.isFinite(end)) return 0;
  return feed.items.filter((i) => { const t = Date.parse(i.publishedAt); return Number.isFinite(t) && end - t <= days * 864e5 && t <= end; }).length;
}

export function storyCount(t: Today): number {
  return t.clusters.reduce((n, c) => n + c.count, 0);
}

const ET = 'America/New_York';
// "11 December 2026" (day and month in Eastern time).
export function longDate(iso: string): string {
  const d = new Date(iso.length <= 10 ? iso + 'T12:00:00Z' : iso);
  if (!Number.isFinite(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: ET });
}
// "6:12 AM ET"
export function clockET(iso: string): string {
  const d = new Date(iso); if (!Number.isFinite(d.getTime())) return '';
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: ET }) + ' ET';
}
export function shortDate(iso: string): string {
  const d = new Date(iso); if (!Number.isFinite(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
}

// The committed sample, checked the same way as a live response, so the server markup and the globe agree.
export function prepare(raw: unknown): SpaceData {
  const o = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  return {
    sampleDate: typeof o.sampleDate === 'string' ? o.sampleDate : '',
    perspective: normalizeToday(o.perspective) ?? { generatedAt: '', window: '24h', clusters: [], ai: [] },
    watchtower: normalizeExploited(o.watchtower) ?? { generatedAt: '', whatToDo: '', items: [] },
  };
}
