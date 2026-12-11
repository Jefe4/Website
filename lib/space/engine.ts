// Space home: the stars and the drawn globe behind the headline (branch space-home, 11 Dec 2026; r4: an atmospheric backdrop).
// My own code: hand-written orthographic maths on a 2D canvas, no packages. Coastlines are Natural Earth 1:110m land
// (public domain), prepared by scripts/space-land.py. Loaded only after the page has loaded (components/space/SpaceBoot.tsx),
// so nothing here is part of the first paint.
//
// Modes (decided by CSS, read here): "pinned" (wide screens, motion allowed) keeps the stage on screen while the page
// scrolls through it: the globe turns and grows behind the headline, then fades as the headline does and hands off to the
// work below; "stacked" (phones, reduced motion, or no script) shows the headline and the globe as plain sections.
export type Land = { q: number; rings: number[][]; holes?: number[][] };

const D2R = Math.PI / 180;
const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

// Three beats of the pinned scroll, as a share of the track's scroll distance:
// 1 Arrive (headline in front of the globe), 2 Approach (globe turns and grows), 3 Hand off (headline and globe fade).
const STEPS = [0, 0.34, 0.7];
const clamp01 = (v: number) => clamp(v);

type Theme = { ocean0: string; ocean1: string; land: string; coast: string; grid: string; rim: string; glow: string };
function themeOf(el: Element): Theme {
  const s = getComputedStyle(el);
  const v = (n: string, f: string) => s.getPropertyValue(n).trim() || f;
  return {
    ocean0: v('--sh-ocean-0', '#0d1a26'), ocean1: v('--sh-ocean-1', '#04080d'), land: v('--sh-land', '#1d3a34'),
    coast: v('--sh-coast', '#8cc3ae'), grid: v('--sh-grid', 'rgba(140,195,174,0.10)'), rim: v('--sh-rim', 'rgba(140,195,174,0.55)'),
    glow: v('--sh-glow', 'rgba(140,195,174,0.18)'),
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

class Globe {
  ctx: CanvasRenderingContext2D; w = 0; h = 0; dpr = 1; R = 0; cx = 0; cy = 0;
  lam = -40 * D2R; phi = 20 * D2R; // view centre (longitude, latitude)
  land: Ring[]; holes: Ring[]; grid = graticule();
  bx: Float32Array; by: Float32Array; bz: Float32Array; // projected ring points, reused every frame
  constructor(public cv: HTMLCanvasElement, land: Land) {
    this.ctx = cv.getContext('2d')!; this.land = ringsOf(land, land.rings); this.holes = ringsOf(land, land.holes ?? []);
    const most = [...this.land, ...this.holes].reduce((m, r) => Math.max(m, r.n), 0);
    this.bx = new Float32Array(most); this.by = new Float32Array(most); this.bz = new Float32Array(most);
  }
  resize() {
    // The box is scaled by CSS while it zooms; measure the unscaled size so the drawing is never stretched.
    const r = { width: this.cv.offsetWidth, height: this.cv.offsetHeight };
    this.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    this.w = Math.max(1, r.width); this.h = Math.max(1, r.height);
    this.cv.width = Math.round(this.w * this.dpr); this.cv.height = Math.round(this.h * this.dpr);
    this.R = Math.min(this.w, this.h) / 2 - 6; this.cx = this.w / 2; this.cy = this.h / 2;
    // Standard (engineering drawing) crops the globe like a planet's edge: its CSS gives the radius as a share of the
    // canvas width and the centre as shares of the width and height (the centre may lie outside the canvas). Liquid sets
    // none of these, so it keeps the centred globe above.
    const cs = getComputedStyle(this.cv);
    const gr = parseFloat(cs.getPropertyValue('--sh-gr')), gx = parseFloat(cs.getPropertyValue('--sh-gx')), gy = parseFloat(cs.getPropertyValue('--sh-gy'));
    if (gr > 0) { this.R = gr * this.w; this.cx = (Number.isFinite(gx) ? gx : 0.5) * this.w; this.cy = (Number.isFinite(gy) ? gy : 0.5) * this.h; }
  }
  // Draws the globe (land, graticule, rim; nothing else). b: brightness 0..1.
  draw(th: Theme, b: number) {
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
  }
}

export type Handle = { stop: () => void };

export function start(root: HTMLElement, land: Land): Handle {
  const $ = <T extends Element>(s: string) => root.querySelector<T>(s);
  const stage = $<HTMLElement>('[data-sh-stage]')!;
  const starsCv = $<HTMLCanvasElement>('[data-sh-stars]')!;
  const globeCv = $<HTMLCanvasElement>('[data-sh-globe]')!;
  const stars = new Stars(starsCv);
  const globe = new Globe(globeCv, land);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  let step = 1, bright = 1, progress = 0;
  let pinned = false, visible = true, raf = 0, last = 0, spin = true;
  let dragging = false, dx0 = 0, dy0 = 0, lam0 = 0, phi0 = 0, moved = false;
  let theme = themeOf(stage);
  const offs: (() => void)[] = [];
  const on = <E extends Event>(t: EventTarget, ev: string, fn: (e: E) => void, o?: AddEventListenerOptions) => { t.addEventListener(ev, fn as EventListener, o); offs.push(() => t.removeEventListener(ev, fn as EventListener, o)); };

  // ---- scroll steps (pinned mode only) ----
  function readMode() {
    pinned = getComputedStyle(stage).position === 'sticky';
    root.dataset.mode = pinned ? 'pinned' : 'stacked';
  }
  function trackFrac(): number {
    const r = root.getBoundingClientRect(); const span = r.height - innerHeight;
    return span > 0 ? clamp(-r.top / span) : 0;
  }
  function onScroll() {
    if (!pinned) {
      // Stacked: phones with motion get a little parallax on the far and near layers; reduced motion stays still.
      progress = 0; bright = 1;
      const r = root.getBoundingClientRect();
      const sp = reduce.matches ? 0 : clamp(-r.top / Math.max(1, r.height));
      stage.style.setProperty('--sh-sp', sp.toFixed(3));
      for (const v of ['--sh-p', '--sh-fp', '--sh-hp', '--sh-gp', '--sh-np', '--sh-out']) stage.style.setProperty(v, '0');
      stage.removeAttribute('data-arrive-gone'); stage.removeAttribute('data-near-gone');
      return;
    }
    const p = trackFrac(); progress = p;
    let n = 1; for (let i = 1; i < STEPS.length; i++) if (p >= STEPS[i]) n = i + 1;
    if (n !== step) { step = n; stage.dataset.step = String(n); }
    const f = (v: number) => v.toFixed(3);
    stage.style.setProperty('--sh-p', f(p));
    stage.style.setProperty('--sh-fp', f(p));                      // far: across the whole track
    const hp = clamp01(p / 0.25); stage.style.setProperty('--sh-hp', f(hp));   // headline: gone by 25%
    stage.style.setProperty('--sh-gp', f(clamp01(p / 0.7)));        // globe: risen and grown by 70%
    const np = clamp01(p / 0.3); stage.style.setProperty('--sh-np', f(np));    // near: gone by 30%
    // Hand off: from 72% of the track the globe fades, reaching nothing exactly as the stage lets go.
    stage.style.setProperty('--sh-out', f(clamp01((p - 0.72) / 0.28)));
    stage.toggleAttribute('data-arrive-gone', hp >= 0.999);
    stage.toggleAttribute('data-near-gone', np >= 0.999);
    bright = 1;
    kick();
  }

  // ---- frame loop ----
  function frame(t: number) {
    raf = 0;
    const still = reduce.matches;
    const dt = last ? Math.min(64, t - last) : 16; last = t;
    // Keeps turning, a little faster as the visitor scrolls in (about 3 degrees a second, up to about 7).
    if (spin && !still && !dragging) globe.lam += dt * (0.0000525 + 0.00007 * progress);
    stars.draw(t, still);
    globe.draw(theme, bright);
    if (visible && !document.hidden && !still) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && visible) raf = requestAnimationFrame(frame); }

  // ---- pointer: drag to turn ----
  on<PointerEvent>(globeCv, 'pointerdown', (e) => { dragging = true; moved = false; dx0 = e.clientX; dy0 = e.clientY; lam0 = globe.lam; phi0 = globe.phi; globeCv.setPointerCapture(e.pointerId); });
  on<PointerEvent>(globeCv, 'pointermove', (e) => {
    if (!dragging) return; const ddx = e.clientX - dx0, ddy = e.clientY - dy0;
    if (Math.abs(ddx) + Math.abs(ddy) > 4) { moved = true; spin = false; }
    if (moved) { globe.lam = lam0 - ddx / globe.R; globe.phi = clamp(phi0 + ddy / globe.R, -1.2, 1.2); kick(); }
  });
  on<PointerEvent>(globeCv, 'pointerup', () => { dragging = false; });
  on<PointerEvent>(globeCv, 'pointercancel', () => { dragging = false; });

  // Liquid pointer tilt on desktop: a few pixels, eased, off for touch and reduced motion.
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  let tx = 0, ty = 0, gx = 0, gy = 0, tiltRaf = 0;
  const tiltOn = () => pinned && fine.matches && !reduce.matches && document.documentElement.getAttribute('data-design') === 'liquid';
  function tiltStep() {
    tiltRaf = 0;
    gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
    stage.style.setProperty('--sh-tx', gx.toFixed(2) + 'px'); stage.style.setProperty('--sh-ty', gy.toFixed(2) + 'px');
    if (Math.abs(tx - gx) > 0.05 || Math.abs(ty - gy) > 0.05) tiltRaf = requestAnimationFrame(tiltStep);
  }
  function tiltKick() { if (!tiltRaf) tiltRaf = requestAnimationFrame(tiltStep); }
  on<PointerEvent>(window, 'pointermove', (e) => {
    if (e.pointerType === 'touch' || !tiltOn()) { if (tx || ty) { tx = 0; ty = 0; tiltKick(); } return; }
    tx = (e.clientX / innerWidth - 0.5) * -12; ty = (e.clientY / innerHeight - 0.5) * -8;
    tiltKick();
  }, { passive: true });
  offs.push(() => cancelAnimationFrame(tiltRaf));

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
  onScroll();
  root.dataset.ready = '';
  kick();

  return { stop() { cancelAnimationFrame(raf); offs.forEach((f) => f()); delete root.dataset.ready; } };
}
