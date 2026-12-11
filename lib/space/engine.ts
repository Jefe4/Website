// Space home: the stars, the drawn globe and the five scroll steps (branch space-home, 11 Dec 2026).
// My own code: hand-written orthographic maths on a 2D canvas, no packages. Coastlines are Natural Earth 1:110m land
// (public domain), prepared by scripts/space-land.py. Loaded only after the page has loaded (components/space/SpaceBoot.tsx),
// so nothing here is part of the first paint.
//
// Modes (decided by CSS, read here): "pinned" (wide screens, motion allowed) keeps one globe on screen while five steps
// scroll past; "stacked" (phones, reduced motion, or no script) shows the same parts as plain sections.
import { COPY } from './copy';
import { REGIONS, TOPICS, WATCHTOWER_ORIGIN, addedWithin, clockET, longDate, matchesTopic, shortDate, storyCount,
  type Cluster, type Headline, type Land, type SpaceData, type StatusFeed, type Topic } from './data';
import { LIVE_STATUS, liveEnabled, loadLive, loadStatus, type PartState } from './feeds';

const D2R = Math.PI / 180;
const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Step boundaries as a share of the pinned track's scroll distance.
const STEPS = [0, 0.12, 0.3, 0.58, 0.8];

type Theme = { ocean0: string; ocean1: string; land: string; coast: string; grid: string; rim: string; glow: string; dot: [number, number, number]; out: [number, number, number]; sel: string };
function themeOf(el: Element): Theme {
  const s = getComputedStyle(el);
  const v = (n: string, f: string) => s.getPropertyValue(n).trim() || f;
  const rgb = (n: string, f: [number, number, number]): [number, number, number] => {
    const m = /^#?([0-9a-f]{6})$/i.exec(v(n, ''));
    return m ? [parseInt(m[1].slice(0, 2), 16), parseInt(m[1].slice(2, 4), 16), parseInt(m[1].slice(4, 6), 16)] : f;
  };
  return {
    ocean0: v('--sh-ocean-0', '#0d1a26'), ocean1: v('--sh-ocean-1', '#04080d'), land: v('--sh-land', '#1d3a34'),
    coast: v('--sh-coast', '#8cc3ae'), grid: v('--sh-grid', 'rgba(140,195,174,0.10)'), rim: v('--sh-rim', 'rgba(140,195,174,0.55)'),
    glow: v('--sh-glow', 'rgba(140,195,174,0.18)'), dot: rgb('--sh-dot', [242, 181, 68]), out: rgb('--sh-dot-out', [255, 122, 107]), sel: v('--sh-sel', '#ffffff'),
  };
}

// ---------- Stars: a seeded field, drawn at device resolution so it stays sharp on any screen ----------
type Star = { x: number; y: number; z: number; r: number; a: number; tw: number; ph: number; c: number };
const STAR_COLOURS = ['255,255,255', '214,232,255', '255,236,214'];
function seeded(seed: number) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

class Stars {
  ctx: CanvasRenderingContext2D; w = 0; h = 0; dpr = 1; stars: Star[] = [];
  constructor(public cv: HTMLCanvasElement) { this.ctx = cv.getContext('2d')!; }
  resize() {
    const r = this.cv.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 3);
    this.w = Math.max(1, r.width); this.h = Math.max(1, r.height);
    this.cv.width = Math.round(this.w * this.dpr); this.cv.height = Math.round(this.h * this.dpr);
    const rnd = seeded(20261211);
    const n = Math.round(clamp((this.w * this.h) / 2400, 90, 650));
    this.stars = Array.from({ length: n }, () => {
      const z = rnd();
      return { x: rnd(), y: rnd(), z, r: 0.35 + z * z * 1.15, a: 0.25 + rnd() * 0.65, tw: 0.4 + rnd() * 1.6, ph: rnd() * 6.283, c: rnd() < 0.7 ? 0 : rnd() < 0.5 ? 1 : 2 };
    });
  }
  draw(t: number, still: boolean) {
    const { ctx, w, h, dpr } = this;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const sec = still ? 0 : t / 1000;
    for (const s of this.stars) {
      // Slow drift to the left, faster for nearer stars; a little twinkle.
      let x = (s.x * w - sec * (1.2 + s.z * 4.5)) % w; if (x < 0) x += w;
      const y = s.y * h;
      const a = s.a * (still ? 0.85 : 0.72 + 0.28 * Math.sin(sec * s.tw + s.ph));
      ctx.fillStyle = 'rgba(' + STAR_COLOURS[s.c] + ',' + a.toFixed(3) + ')';
      if (s.r < 0.9) ctx.fillRect(x, y, s.r * 1.4, s.r * 1.4);
      else { ctx.beginPath(); ctx.arc(x, y, s.r, 0, 6.283); ctx.fill(); }
    }
  }
}

// ---------- The globe: orthographic projection by hand ----------
type Ring = { lon: Float32Array; lat: Float32Array; n: number; sinLat: Float32Array; cosLat: Float32Array; sinLon: Float32Array; cosLon: Float32Array };
// One stretch of a ring on the front half: entry crossing (ai, ix, iy), points from..from+len-1, exit crossing (ao, ox, oy).
type Run = { ai: number; ix: number; iy: number; from: number; len: number; ao: number; ox: number; oy: number };
const TAU = Math.PI * 2;
function ringsOf(land: Land, list: number[][]): Ring[] {
  return list.map((flat) => {
    const n = flat.length / 2; const lon = new Float32Array(n), lat = new Float32Array(n);
    let x = 0, y = 0;
    for (let i = 0; i < n; i++) { x += flat[i * 2]; y += flat[i * 2 + 1]; if (i === 0) { x = flat[0]; y = flat[1]; } lon[i] = (x / land.q) * D2R; lat[i] = (y / land.q) * D2R; }
    const f = (src: Float32Array, fn: (v: number) => number) => src.map(fn);
    return { lon, lat, n, sinLat: f(lat, Math.sin), cosLat: f(lat, Math.cos), sinLon: f(lon, Math.sin), cosLon: f(lon, Math.cos) };
  });
}
// Fixed graticule every 30 degrees, sampled every 3.
function graticule(): Ring[] {
  const lines: [number, number][][] = [];
  for (let lo = -180; lo < 180; lo += 30) { const l: [number, number][] = []; for (let la = -84; la <= 84; la += 3) l.push([lo, la]); lines.push(l); }
  for (let la = -60; la <= 60; la += 30) { const l: [number, number][] = []; for (let lo = -180; lo <= 180; lo += 3) l.push([lo, la]); lines.push(l); }
  return lines.map((pts) => {
    const lon = Float32Array.from(pts.map((p) => p[0] * D2R)), lat = Float32Array.from(pts.map((p) => p[1] * D2R));
    return { lon, lat, n: pts.length, sinLat: lat.map(Math.sin), cosLat: lat.map(Math.cos), sinLon: lon.map(Math.sin), cosLon: lon.map(Math.cos) };
  });
}

type Dot = { c: Cluster; i: number; x: number; y: number; r: number; vis: number };

class Globe {
  ctx: CanvasRenderingContext2D; w = 0; h = 0; dpr = 1; R = 0; cx = 0; cy = 0;
  lam = -40 * D2R; phi = 20 * D2R; // view centre (longitude, latitude)
  land: Ring[]; holes: Ring[]; grid = graticule(); dots: Dot[] = [];
  bx: Float32Array; by: Float32Array; bz: Float32Array; // projected ring points, reused every frame
  constructor(public cv: HTMLCanvasElement, land: Land) {
    this.ctx = cv.getContext('2d')!; this.land = ringsOf(land, land.rings); this.holes = ringsOf(land, land.holes ?? []);
    const most = [...this.land, ...this.holes].reduce((m, r) => Math.max(m, r.n), 0);
    this.bx = new Float32Array(most); this.by = new Float32Array(most); this.bz = new Float32Array(most);
  }
  resize() {
    const r = this.cv.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    this.w = Math.max(1, r.width); this.h = Math.max(1, r.height);
    this.cv.width = Math.round(this.w * this.dpr); this.cv.height = Math.round(this.h * this.dpr);
    this.R = Math.min(this.w, this.h) / 2 - 6; this.cx = this.w / 2; this.cy = this.h / 2;
  }
  // Draws the globe. b: brightness 0..1. m: shift 0..1 (story dots fade and turn coral, then are gone).
  draw(th: Theme, clusters: Cluster[], topic: Topic, sel: number, b: number, m: number, t: number) {
    const { ctx, R, cx, cy, dpr } = this;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, this.w, this.h);
    const sl = Math.sin(this.lam), cl = Math.cos(this.lam), sp = Math.sin(this.phi), cp = Math.cos(this.phi);
    ctx.globalAlpha = 0.3 + 0.7 * b;
    // Atmosphere and ocean.
    const glow = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.12);
    glow.addColorStop(0, th.glow); glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, R * 1.12, 0, 6.283); ctx.fill();
    const sea = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
    sea.addColorStop(0, th.ocean0); sea.addColorStop(1, th.ocean1);
    ctx.fillStyle = sea; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.fill();
    // Project one point: returns z (visible when > 0) and writes x, y.
    const P = { x: 0, y: 0 };
    const proj = (sinLat: number, cosLat: number, sinLon: number, cosLon: number) => {
      const cd = cosLon * cl + sinLon * sl, sd = sinLon * cl - cosLon * sl; // cos and sin of (lon - lam)
      const x = cosLat * sd, y = cp * sinLat - sp * cosLat * cd, z = sp * sinLat + cp * cosLat * cd;
      P.x = cx + R * x; P.y = cy - R * y; return { z, x, y };
    };
    // Graticule (front half only).
    ctx.strokeStyle = th.grid; ctx.lineWidth = 1; ctx.beginPath();
    for (const g of this.grid) {
      let pen = false;
      for (let i = 0; i < g.n; i++) {
        const { z } = proj(g.sinLat[i], g.cosLat[i], g.sinLon[i], g.cosLon[i]);
        if (z > 0) { if (pen) ctx.lineTo(P.x, P.y); else ctx.moveTo(P.x, P.y); pen = true; } else pen = false;
      }
    }
    ctx.stroke();
    // Land, clipped to the visible half by hand: each ring is walked edge by edge; where it goes behind the globe it is cut
    // at the horizon, and the cut ends are joined along the rim in the ring's own turning direction. Coast: visible edges only.
    const coast = new Path2D();
    const X = this.bx, Y = this.by, Z = this.bz;
    const cross = (i: number, j: number) => {
      const t = Z[i] / (Z[i] - Z[j]); const x = X[i] + (X[j] - X[i]) * t, y = Y[i] + (Y[j] - Y[i]) * t; const k = Math.hypot(x, y) || 1;
      return { x: x / k, y: y / k, a: Math.atan2(-y / k, x / k) };
    };
    // Builds one ring's visible shape as the current path. Each stretch of the ring that is on the front half runs from
    // where it comes over the horizon to where it goes back; from each exit the rim is followed (clockwise on screen) to
    // the nearest entry still waiting, which may be another stretch of the same ring. Returns false when the ring is hidden.
    const shape = (g: Ring) => {
      const n = g.n; let vis = 0;
      for (let i = 0; i < n; i++) {
        const q = proj(g.sinLat[i], g.cosLat[i], g.sinLon[i], g.cosLon[i]);
        X[i] = q.x; Y[i] = q.y; Z[i] = q.z; if (q.z > 0) vis++;
      }
      if (!vis) return false;
      let pen = false;
      for (let i = 0; i <= n; i++) { const j = i % n; if (Z[j] > 0) { const sx = cx + R * X[j], sy = cy - R * Y[j]; if (pen) coast.lineTo(sx, sy); else coast.moveTo(sx, sy); pen = true; } else pen = false; }
      ctx.beginPath();
      if (vis === n) {
        for (let i = 0; i < n; i++) { const sx = cx + R * X[i], sy = cy - R * Y[i]; if (i) ctx.lineTo(sx, sy); else ctx.moveTo(sx, sy); }
        ctx.closePath(); return true;
      }
      const runs: Run[] = [];
      let k = 0; while (!(Z[k] > 0 && Z[(k - 1 + n) % n] <= 0)) k++;
      let cur: Run | null = null;
      for (let s = 0; s < n; s++) {
        const i = (k - 1 + s + n) % n, j = (i + 1) % n; const vi = Z[i] > 0, vj = Z[j] > 0;
        if (!vi && vj) { const c = cross(i, j); cur = { ai: c.a, ix: c.x, iy: c.y, from: j, len: 1, ao: 0, ox: 0, oy: 0 }; }
        else if (vi && vj) { if (cur) cur.len++; }
        else if (vi && !vj && cur) { const c = cross(i, j); cur.ao = c.a; cur.ox = c.x; cur.oy = c.y; runs.push(cur); cur = null; }
      }
      const used = new Uint8Array(runs.length);
      for (let st = 0; st < runs.length; st++) {
        if (used[st]) continue;
        ctx.moveTo(cx + R * runs[st].ix, cy - R * runs[st].iy);
        let r = st;
        for (let guard = 0; guard <= runs.length; guard++) {
          used[r] = 1; const u = runs[r];
          for (let q = 0; q < u.len; q++) { const p = (u.from + q) % n; ctx.lineTo(cx + R * X[p], cy - R * Y[p]); }
          ctx.lineTo(cx + R * u.ox, cy - R * u.oy);
          let best = st, bd = 9;
          for (let t = 0; t < runs.length; t++) {
            if (used[t] && t !== st) continue;
            const d = (((runs[t].ai - u.ao) % TAU) + TAU) % TAU;
            if (d < bd) { bd = d; best = t; }
          }
          ctx.arc(cx, cy, R, u.ao, u.ao + bd, false);
          if (best === st) break;
          r = best;
        }
        ctx.closePath();
      }
      return true;
    };
    ctx.fillStyle = th.land;
    for (const g of this.land) if (shape(g)) ctx.fill();
    // Lakes and inland seas (the Caspian) are painted back as sea.
    ctx.fillStyle = sea;
    for (const g of this.holes) if (shape(g)) ctx.fill();
    ctx.strokeStyle = th.coast; ctx.lineWidth = 0.9; ctx.globalAlpha = (0.3 + 0.7 * b) * 0.8; ctx.stroke(coast);
    ctx.globalAlpha = 1;
    // Rim.
    ctx.strokeStyle = th.rim; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.stroke();
    // Story dots.
    this.dots = [];
    // Story dots light up only as the visitor steps in (b rises from 0.2 to 1).
    const dotA = clamp((b - 0.3) / 0.7) * (1 - m);
    const k = Math.max(0.7, R / 300);
    clusters.forEach((c, i) => {
      const la = c.lat * D2R, lo = c.lon * D2R;
      const { z } = proj(Math.sin(la), Math.cos(la), Math.sin(lo), Math.cos(lo));
      if (z <= 0.04) return;
      const vis = clamp((z - 0.04) / 0.2);
      const on = matchesTopic(c, topic) ? 1 : 0.18;
      const r = (2.6 + Math.sqrt(c.count) * 1.55) * k * (1 - 0.35 * m);
      this.dots.push({ c, i, x: P.x, y: P.y, r, vis: vis * on * dotA });
      if (dotA <= 0.01) return;
      const col = [0, 1, 2].map((j) => Math.round(mix(th.dot[j], th.out[j], m))).join(',');
      const a = vis * on * dotA;
      const pulse = 0.5 + 0.5 * Math.sin(t / 700 + i);
      ctx.fillStyle = 'rgba(' + col + ',' + (a * 0.18 * (0.6 + 0.4 * pulse)).toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(P.x, P.y, r * (1.9 + 0.5 * pulse), 0, 6.283); ctx.fill();
      ctx.fillStyle = 'rgba(' + col + ',' + a.toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(P.x, P.y, r, 0, 6.283); ctx.fill();
      if (i === sel) { ctx.strokeStyle = th.sel; ctx.globalAlpha = a; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(P.x, P.y, r + 4, 0, 6.283); ctx.stroke(); ctx.globalAlpha = 1; }
    });
  }
  hit(x: number, y: number): number {
    let best = -1, bd = 1e9;
    for (const d of this.dots) { if (d.vis < 0.3) continue; const dd = Math.hypot(d.x - x, d.y - y); if (dd < Math.max(16, d.r + 8) && dd < bd) { bd = dd; best = d.i; } }
    return best;
  }
}

// ---------- DOM helpers (same markup as the server render) ----------
function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e;
}
function headlineLi(h: Headline): HTMLLIElement {
  const li = el('li', 'sh-hl');
  if (h.url) { const a = el('a', 'sh-hl-t', h.title); a.href = h.url; a.rel = 'noopener noreferrer'; li.append(a); }
  else li.append(el('span', 'sh-hl-t', h.title));
  const meta = [h.source, h.publishedAt ? clockET(h.publishedAt) : ''].filter(Boolean).join(' · ');
  if (meta) li.append(el('span', 'sh-hl-m', meta));
  return li;
}

export type Handle = { stop: () => void };

export function start(root: HTMLElement, sample: SpaceData, land: Land): Handle {
  const $ = <T extends Element>(s: string) => root.querySelector<T>(s);
  const $$ = <T extends Element>(s: string) => Array.from(root.querySelectorAll<T>(s));
  const stage = $<HTMLElement>('[data-sh-stage]')!;
  const starsCv = $<HTMLCanvasElement>('[data-sh-stars]')!;
  const globeCv = $<HTMLCanvasElement>('[data-sh-globe]')!;
  const stars = new Stars(starsCv);
  const globe = new Globe(globeCv, land);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  let data = sample;
  let pState: PartState = 'sample', wState: PartState = 'sample';
  let topic: Topic = 'Top stories';
  let sel = 0;
  let step = 1, inP = 0, bright = 0.2, m = 0, mTarget = 0;
  let pinned = false, visible = true, raf = 0, last = 0, spin = true;
  let dragging = false, dx0 = 0, dy0 = 0, lam0 = 0, phi0 = 0, moved = false;
  let turn: { from: [number, number]; to: [number, number]; t0: number; dur: number } | null = null;
  let theme = themeOf(stage);
  let statusAsked = false;
  const offs: (() => void)[] = [];
  const on = <E extends Event>(t: EventTarget, ev: string, fn: (e: E) => void, o?: AddEventListenerOptions) => { t.addEventListener(ev, fn as EventListener, o); offs.push(() => t.removeEventListener(ev, fn as EventListener, o)); };

  // ---- panels ----
  function renderStatus() {
    const date = longDate(data.sampleDate);
    const ps = $<HTMLElement>('[data-sh-status="p"]'), ws = $<HTMLElement>('[data-sh-status="w"]');
    if (ps) ps.textContent = pState === 'live' ? COPY.statusLiveP(clockET(data.perspective.generatedAt), storyCount(data.perspective)) : pState === 'fallback' ? COPY.statusFallback(date) : COPY.statusSample(date);
    if (ws) ws.textContent = wState === 'live' ? COPY.statusLiveW(clockET(data.watchtower.generatedAt)) : wState === 'fallback' ? COPY.statusFallback(date) : COPY.statusSample(date);
    root.dataset.feedP = pState; root.dataset.feedW = wState;
  }
  function renderAi() {
    const ul = $<HTMLUListElement>('[data-sh-ai]'); if (!ul) return;
    ul.replaceChildren(...(data.perspective.ai.length ? data.perspective.ai.map(headlineLi) : [el('li', 'sh-empty', COPY.emptyAi)]));
  }
  function renderPlace() {
    const cs = data.perspective.clusters;
    const c = cs[sel];
    const name = $<HTMLElement>('[data-sh-place-name]'), meta = $<HTMLElement>('[data-sh-place-meta]'), ul = $<HTMLUListElement>('[data-sh-place-top]');
    if (name) name.textContent = c ? c.place : COPY.emptyStories;
    if (meta) meta.textContent = c ? COPY.stories(c.count) + (c.topic ? ' · ' + c.topic : '') : '';
    if (ul) ul.replaceChildren(...(c ? c.top.map(headlineLi) : []));
    for (const b of $$<HTMLButtonElement>('[data-place]')) b.setAttribute('aria-pressed', String(Number(b.dataset.place) === sel));
  }
  function renderPlaces() {
    const ul = $<HTMLUListElement>('[data-sh-places]'); if (!ul) return;
    const sum = $<HTMLElement>('[data-sh-places-sum]');
    if (sum) sum.textContent = COPY.allPlaces(data.perspective.clusters.length);
    ul.replaceChildren(...data.perspective.clusters.map((c, i) => {
      const li = el('li', 'sh-pl');
      const b = el('button', 'sh-pl-b'); b.type = 'button'; b.dataset.place = String(i); b.setAttribute('aria-pressed', String(i === sel));
      b.append(el('span', 'sh-pl-n', c.place), el('span', 'sh-pl-c', COPY.stories(c.count) + (c.topic ? ' · ' + c.topic : '')));
      const inner = el('ul', 'sh-hls sh-pl-hls'); inner.append(...c.top.map(headlineLi));
      li.append(b, inner); return li;
    }));
  }
  function renderExploited() {
    const w = data.watchtower;
    const ul = $<HTMLUListElement>('[data-sh-exploited]');
    if (ul) ul.replaceChildren(...(w.items.length ? w.items.slice(0, 5).map((it) => {
      const li = el('li', 'sh-x');
      if (it.url) { const a = el('a', 'sh-x-t', it.title); a.href = it.url; a.rel = 'noopener noreferrer'; li.append(a); } else li.append(el('span', 'sh-x-t', it.title));
      li.append(el('span', 'sh-x-m', [it.cves.join(', '), it.publishedAt ? 'added ' + shortDate(it.publishedAt) : ''].filter(Boolean).join(' · ')));
      return li;
    }) : [el('li', 'sh-empty', COPY.exploitedEmpty)]));
    const cnt = $<HTMLElement>('[data-sh-count]');
    if (cnt) cnt.textContent = w.items.length ? (wState === 'live' ? COPY.exploitedCountLive : COPY.exploitedCountSample)(addedWithin(w, 7)) : '';
    const todo = $<HTMLElement>('[data-sh-todo]');
    if (todo) { todo.hidden = !w.whatToDo || !w.items.length; const t = todo.querySelector('[data-sh-todo-text]'); if (t) t.textContent = w.whatToDo; }
  }
  // "Down right now": every number and name below comes from Watchtower's status feed (see normalizeStatus in data.ts).
  const GROUPS = ['outage', 'degraded', 'maintenance', 'unknown'] as const;
  const MAX_NAMES = 8;
  function renderDown(feed: StatusFeed | null) {
    const box = $<HTMLElement>('[data-sh-down]'); if (!box) return;
    const kids: HTMLElement[] = [];
    if (!feed) {
      const p = el('p', 'sh-empty', COPY.downFail + ' ');
      const a = el('a', undefined, COPY.openWatchtower); a.href = WATCHTOWER_ORIGIN; p.append(a);
      kids.push(p); box.dataset.state = 'failed';
    } else {
      box.dataset.state = 'live';
      kids.push(el('p', 'sh-down-sum', COPY.downSummary(feed.up, feed.total)));
      const ul = el('ul', 'sh-down-list');
      for (const g of GROUPS) {
        const names = feed.services.filter((s) => s.state === g);
        if (!names.length && g !== 'outage') continue;
        if (!names.length && feed.up === feed.total) continue;
        const li = el('li', 'sh-down-row'); li.dataset.group = g;
        li.append(el('strong', undefined, COPY.downGroup[g] + ': '));
        if (!names.length) { li.lastElementChild!.textContent = COPY.downNone; ul.append(li); continue; }
        names.slice(0, MAX_NAMES).forEach((s, i) => {
          if (i) li.append(document.createTextNode(', '));
          if (s.url) { const a = el('a', undefined, s.name); a.href = s.url; a.rel = 'noopener noreferrer'; li.append(a); } else li.append(document.createTextNode(s.name));
        });
        if (names.length > MAX_NAMES) li.append(document.createTextNode(COPY.downMore(names.length - MAX_NAMES)));
        ul.append(li);
      }
      if (ul.children.length) kids.push(ul);
      const t = clockET(feed.generatedAt);
      if (t) kids.push(el('p', 'sh-status', COPY.downChecked(t)));
    }
    box.replaceChildren(...kids);
  }
  // Fetched in the browser, once, when the visitor scrolls toward the Watchtower panel; never at build time.
  function askStatus() {
    if (statusAsked || !LIVE_STATUS) return; statusAsked = true;
    loadStatus().then(renderDown);
  }
  function renderAll() { renderStatus(); renderAi(); renderPlaces(); renderPlace(); renderExploited(); }
  function setTopic(t: Topic) {
    topic = t;
    for (const b of $$<HTMLButtonElement>('[data-topic]')) b.setAttribute('aria-pressed', String(b.dataset.topic === t));
    // Keep the selection on a place that matches the topic, if there is one.
    const cs = data.perspective.clusters;
    if (cs[sel] && !matchesTopic(cs[sel], t)) { const j = cs.findIndex((c) => matchesTopic(c, t)); if (j >= 0) { sel = j; renderPlace(); } }
    root.dataset.topic = t;
    kick();
  }
  function select(i: number, face = false) {
    const c = data.perspective.clusters[i]; if (!c) return;
    sel = i; renderPlace();
    if (face) turnTo(c.lon, Math.max(-30, Math.min(40, c.lat)));
    kick();
  }
  function turnTo(lon: number, lat: number) {
    spin = false;
    const from: [number, number] = [globe.lam, globe.phi];
    let to = lon * D2R; while (to - from[0] > Math.PI) to -= 2 * Math.PI; while (to - from[0] < -Math.PI) to += 2 * Math.PI;
    if (reduce.matches) { globe.lam = to; globe.phi = lat * D2R; turn = null; }
    else turn = { from, to: [to, lat * D2R], t0: performance.now(), dur: 1100 };
    kick();
  }

  // ---- panels sized to their content (pinned mode) ----
  // The two frames carry the panel material and the faces cross-fade over them, so each frame is given the height of the face
  // that is on show on its side (left: .sh-face-a, right: .sh-face-b), capped by --sh-a-h / --sh-b-h in the CSS.
  function sizePanels() {
    if (!pinned) { stage.style.removeProperty('--sh-fh-a'); stage.style.removeProperty('--sh-fh-b'); return; }
    const kind = step >= 4 ? 'w' : 'p';
    for (const side of ['a', 'b']) {
      const f = $<HTMLElement>('.sh-face-' + side + '[data-face="' + kind + '"]');
      if (f && f.offsetHeight) stage.style.setProperty('--sh-fh-' + side, f.offsetHeight + 'px');
    }
  }
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => sizePanels());
    for (const f of $$<HTMLElement>('.sh-face')) ro.observe(f);
    offs.push(() => ro.disconnect());
  }
  // Phones and reduced motion: the status is fetched when the Watchtower part is about to come into view.
  const nearWatchtower = () => { const wp = $<HTMLElement>('[data-part="w"]'); return !!wp && wp.getBoundingClientRect().top < innerHeight + 900; };

  // ---- scroll steps (pinned mode only) ----
  function readMode() {
    pinned = getComputedStyle(stage).position === 'sticky';
    root.dataset.mode = pinned ? 'pinned' : 'stacked';
    sizePanels();
  }
  function trackFrac(): number {
    const r = root.getBoundingClientRect(); const span = r.height - innerHeight;
    return span > 0 ? clamp(-r.top / span) : 0;
  }
  function onScroll() {
    if (!pinned) { bright = 1; inP = 1; mTarget = 0; if (!statusAsked && nearWatchtower()) askStatus(); return; }
    const p = trackFrac();
    let s = 1; for (let i = 1; i < STEPS.length; i++) if (p >= STEPS[i]) s = i + 1;
    inP = clamp((p - 0.03) / 0.21);
    stage.style.setProperty('--sh-in', inP.toFixed(3));
    stage.style.setProperty('--sh-p', p.toFixed(3));
    // Once the headline has faded out it is switched off completely (opacity, blur, shadow), so no ghost is left behind.
    stage.toggleAttribute('data-arrive-gone', inP >= 0.77);
    if (s >= 2) askStatus();
    if (s !== step) {
      step = s; stage.dataset.step = String(s);
      // Faces that are not on show cannot be reached; frames stay where they are.
      for (const f of $$<HTMLElement>('[data-face="p"]')) f.inert = s >= 4;
      for (const f of $$<HTMLElement>('[data-face="w"]')) f.inert = s < 4;
      mTarget = s >= 4 ? 1 : 0;
      if (reduce.matches) m = mTarget;
      sizePanels();
    }
    bright = 0.2 + 0.8 * ease(inP);
    kick();
  }
  // Keyboard users who tab into a panel before it is on show are scrolled to the step that shows it.
  function onFocus(e: FocusEvent) {
    if (!pinned) return;
    const t = e.target as HTMLElement; if (!t.matches || !t.matches(':focus-visible')) return;
    const face = t.closest<HTMLElement>('[data-face]'); if (!face) return;
    const want = face.dataset.face === 'w' ? 4 : 3;
    if (step === want) return;
    const r = root.getBoundingClientRect(); const span = r.height - innerHeight;
    const target = want === 3 ? (STEPS[2] + STEPS[3]) / 2 : (STEPS[3] + STEPS[4]) / 2;
    window.scrollTo({ top: window.scrollY + r.top + span * target, behavior: 'instant' as ScrollBehavior });
  }

  // ---- frame loop ----
  function frame(t: number) {
    raf = 0;
    const still = reduce.matches;
    const dt = last ? Math.min(64, t - last) : 16; last = t;
    if (turn) { const k = clamp((t - turn.t0) / turn.dur); const e = ease(k); globe.lam = mix(turn.from[0], turn.to[0], e); globe.phi = mix(turn.from[1], turn.to[1], e); if (k >= 1) turn = null; }
    else if (spin && !still && !dragging) globe.lam += dt * 0.0000525; // about 3 degrees a second
    if (m !== mTarget) { const d = dt / 900; m = m < mTarget ? Math.min(mTarget, m + d) : Math.max(mTarget, m - d); }
    stars.draw(t, still);
    globe.draw(theme, data.perspective.clusters, topic, sel, bright, ease(m), still ? 0 : t);
    if (visible && !document.hidden && (!still || turn || m !== mTarget)) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && visible) raf = requestAnimationFrame(frame); }

  // ---- pointer: drag to turn, click a dot to select it ----
  on<PointerEvent>(globeCv, 'pointerdown', (e) => { dragging = true; moved = false; dx0 = e.clientX; dy0 = e.clientY; lam0 = globe.lam; phi0 = globe.phi; turn = null; globeCv.setPointerCapture(e.pointerId); });
  on<PointerEvent>(globeCv, 'pointermove', (e) => {
    if (!dragging) return; const ddx = e.clientX - dx0, ddy = e.clientY - dy0;
    if (Math.abs(ddx) + Math.abs(ddy) > 4) { moved = true; spin = false; }
    if (moved) { globe.lam = lam0 - ddx / globe.R; globe.phi = clamp(phi0 + ddy / globe.R, -1.2, 1.2); kick(); }
  });
  on<PointerEvent>(globeCv, 'pointerup', (e) => {
    dragging = false;
    if (!moved) { const r = globeCv.getBoundingClientRect(); const i = globe.hit(e.clientX - r.left, e.clientY - r.top); if (i >= 0) select(i); }
  });
  on<PointerEvent>(globeCv, 'pointercancel', () => { dragging = false; });

  // ---- controls ----
  on<MouseEvent>(root, 'click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button'); if (!b || !root.contains(b)) return;
    if (b.dataset.topic) setTopic(b.dataset.topic as Topic);
    else if (b.dataset.turn) { const r = REGIONS[Number(b.dataset.turn)]; if (r) turnTo(r.lon, r.lat); }
    else if (b.dataset.place) select(Number(b.dataset.place), true);
  });
  on<FocusEvent>(root, 'focusin', onFocus);
  // Liquid: the light in each glass panel follows the pointer.
  let pf = 0, px = 0, py = 0;
  on<PointerEvent>(stage, 'pointermove', (e) => {
    if (document.documentElement.dataset.design !== 'liquid' || reduce.matches || e.pointerType !== 'mouse') return;
    px = e.clientX; py = e.clientY;
    if (!pf) pf = requestAnimationFrame(() => {
      pf = 0;
      for (const f of $$<HTMLElement>('.sh-frame, .sh-reveal')) {
        const r = f.getBoundingClientRect(); if (!r.width || !r.height) continue;
        f.style.setProperty('--mx', (((px - r.left) / r.width) * 100).toFixed(1) + '%');
        f.style.setProperty('--my', (((py - r.top) / r.height) * 100).toFixed(1) + '%');
      }
    });
  }, { passive: true });
  on(window, 'scroll', onScroll, { passive: true });
  let rz = 0;
  on(window, 'resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { readMode(); stars.resize(); globe.resize(); theme = themeOf(stage); onScroll(); kick(); }); });
  // Design or theme switch: re-read the colour tokens (Standard and Liquid draw the globe in different colours).
  const mo = new MutationObserver(() => { theme = themeOf(stage); readMode(); stars.resize(); globe.resize(); onScroll(); kick(); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-design', 'data-theme'] });
  offs.push(() => mo.disconnect());
  // Pause everything off screen and in a background tab.
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => { visible = es.some((x) => x.isIntersecting); if (visible) kick(); }, { rootMargin: '100px 0px' });
    io.observe(root); offs.push(() => io.disconnect());
  }
  on(document, 'visibilitychange', () => { last = 0; kick(); });
  on(reduce, 'change', () => { readMode(); onScroll(); kick(); });

  // ---- go ----
  readMode(); stars.resize(); globe.resize();
  if (TOPICS.indexOf(topic) < 0) topic = 'Top stories';
  renderAll();
  onScroll();
  root.dataset.ready = '';
  kick();

  if (liveEnabled()) {
    root.dataset.feedP = 'loading'; root.dataset.feedW = 'loading';
    for (const k of ['p', 'w']) { const s = $<HTMLElement>('[data-sh-status="' + k + '"]'); if (s) s.textContent = COPY.statusLoading; }
    loadLive(sample).then((r) => { data = r.data; pState = r.p; wState = r.w; sel = 0; renderAll(); setTopic(topic); })
      .catch(() => { pState = wState = 'fallback'; renderAll(); });
  }

  return { stop() { cancelAnimationFrame(raf); offs.forEach((f) => f()); delete root.dataset.ready; } };
}
