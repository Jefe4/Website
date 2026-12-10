// Original code for the "Same office, six ways" concepts. Everything here is drawn with SVG shapes computed in
// TypeScript: a 2:1 isometric projection, a few box / cylinder / ball primitives and a painter's-order sort.
// Nothing is traced from, copied from or generated from any picture. The scenes are concepts, not app screens.
import type { ReactNode } from 'react';

export const TW = 44; // tile width in px (2:1 projection)
export const TH = 22;
const HW = TW / 2;
const HH = TH / 2;
export type V = [number, number];
export type Shade = { top: string; left: string; right: string };

const rd = (n: number) => Math.round(n * 10) / 10;
export const proj = (i: number, j: number, z = 0): V => [(i - j) * HW, (i + j) * HH - z];
const P = (a: V[]) => a.map((p) => rd(p[0]) + ',' + rd(p[1])).join(' ');

function hex(c: string): [number, number, number] {
  const n = parseInt(c.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function mix(a: string, b: string, t: number): string {
  const x = hex(a);
  const y = hex(b);
  const m = x.map((v, k) => Math.round(v + (y[k] - v) * t));
  return '#' + m.map((v) => v.toString(16).padStart(2, '0')).join('');
}
/** Light comes from the upper left: the face turned towards +j is lit more than the face turned towards +i. */
export const sh = (top: string, k = 1): Shade => ({ top, left: mix(top, '#000000', 0.13 * k), right: mix(top, '#000000', 0.27 * k) });

/** A small seeded random generator so every build draws the same scene. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hull(points: V[]): V[] {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: V, a: V, b: V) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: V[] = [];
  for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  const up: V[] = [];
  for (const q of [...p].reverse()) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

const EDGE = 'rgba(40,32,24,0.28)';
export type Face = 'i+' | 'j+' | 'i-' | 'j-';
export type Person = { shirt: string; skin: string; hair: string };
export type Mark = 'ask' | 'block';

export class Scene {
  N: number;
  M: number;
  H: number; // wall height in px
  private under: ReactNode[] = [];
  private items: { d: number; el: ReactNode }[] = [];
  private over: ReactNode[] = [];
  private n = 0;
  constructor(N: number, M: number, H = 78) { this.N = N; this.M = M; this.H = H; }
  private k() { return 'e' + this.n++; }

  // ---- drawn before everything (floor, walls, flat patches) ----
  floorPoly(pts: [number, number][], fill: string, stroke?: string) {
    this.under.push(<polygon key={this.k()} points={P(pts.map(([i, j]) => proj(i, j)))} fill={fill} stroke={stroke} strokeWidth={stroke ? 0.6 : undefined} />);
  }
  floorRect(i: number, j: number, w: number, d: number, fill: string, stroke?: string) {
    this.floorPoly([[i, j], [i + w, j], [i + w, j + d], [i, j + d]], fill, stroke);
  }
  floorEllipse(ci: number, cj: number, r: number, fill: string, stroke?: string) {
    const pts: [number, number][] = [];
    for (let a = 0; a < 24; a++) pts.push([ci + r * Math.cos((a / 24) * Math.PI * 2), cj + r * Math.sin((a / 24) * Math.PI * 2)]);
    this.floorPoly(pts, fill, stroke);
  }
  /** One path with many tiles: a cheap checkerboard. */
  checker(a: string, b: string, size = 1) {
    let da = '';
    let db = '';
    for (let i = 0; i < this.N / size; i++) for (let j = 0; j < this.M / size; j++) {
      const q = [proj(i * size, j * size), proj((i + 1) * size, j * size), proj((i + 1) * size, (j + 1) * size), proj(i * size, (j + 1) * size)];
      const s = 'M' + q.map((p) => rd(p[0]) + ' ' + rd(p[1])).join('L') + 'Z';
      if ((i + j) % 2 === 0) da += s; else db += s;
    }
    this.under.push(<path key={this.k()} d={da} fill={a} />, <path key={this.k()} d={db} fill={b} />);
  }
  /** Floor boards that run along +i, with staggered joints. */
  planks(base: string, line: string, seed = 3) {
    this.floorRect(0, 0, this.N, this.M, base);
    const r = rng(seed);
    let d = '';
    for (let j = 1; j < this.M; j++) {
      const a = proj(0, j); const b = proj(this.N, j);
      d += 'M' + a[0] + ' ' + a[1] + 'L' + b[0] + ' ' + b[1];
      for (let i = r() * 3; i < this.N; i += 2.4 + r() * 2) { const p = proj(i, j - 1); const q = proj(i, j); d += 'M' + rd(p[0]) + ' ' + rd(p[1]) + 'L' + rd(q[0]) + ' ' + rd(q[1]); }
    }
    this.under.push(<path key={this.k()} d={d} stroke={line} strokeWidth={0.7} fill="none" />);
  }
  /** Floor chips scattered over the whole floor (used for terrazzo). */
  chips(colors: string[], count: number, seed = 7) {
    const r = rng(seed);
    const buckets: string[] = colors.map(() => '');
    for (let n = 0; n < count; n++) {
      const i = r() * this.N; const j = r() * this.M; const s = 0.05 + r() * 0.14; const c = Math.floor(r() * colors.length);
      const q = [proj(i, j), proj(i + s * 1.4, j + s * 0.3), proj(i + s, j + s * 1.2), proj(i - s * 0.2, j + s)];
      buckets[c] += 'M' + q.map((p) => rd(p[0]) + ' ' + rd(p[1])).join('L') + 'Z';
    }
    colors.forEach((c, k) => this.under.push(<path key={this.k()} d={buckets[k]} fill={c} />));
  }
  floorLines(color: string, step: number, w = 0.6, from = 0, to?: [number, number, number, number]) {
    const [i0, j0, i1, j1] = to ?? [0, 0, this.N, this.M];
    let d = '';
    for (let i = i0 + from; i <= i1; i += step) { const a = proj(i, j0); const b = proj(i, j1); d += 'M' + rd(a[0]) + ' ' + rd(a[1]) + 'L' + rd(b[0]) + ' ' + rd(b[1]); }
    for (let j = j0 + from; j <= j1; j += step) { const a = proj(i0, j); const b = proj(i1, j); d += 'M' + rd(a[0]) + ' ' + rd(a[1]) + 'L' + rd(b[0]) + ' ' + rd(b[1]); }
    this.under.push(<path key={this.k()} d={d} stroke={color} strokeWidth={w} fill="none" />);
  }
  /** Slab edge, the two back walls and the floor edge. */
  shell(wallL: string, wallR: string, edge: string, trim?: string) {
    const { N, M, H } = this;
    const L = [proj(0, 0), proj(0, M), proj(0, M, H), proj(0, 0, H)];
    const R = [proj(0, 0), proj(N, 0), proj(N, 0, H), proj(0, 0, H)];
    this.under.unshift(
      <polygon key={this.k()} points={P([proj(0, M), proj(N, M), proj(N, M, -7), proj(0, M, -7)])} fill={mix(edge, '#000000', 0.12)} />,
      <polygon key={this.k()} points={P([proj(N, 0), proj(N, M), proj(N, M, -7), proj(N, 0, -7)])} fill={mix(edge, '#000000', 0.28)} />,
      <polygon key={this.k()} points={P(L)} fill={wallL} />,
      <polygon key={this.k()} points={P(R)} fill={wallR} />,
    );
    if (trim) {
      this.under.push(
        <polygon key={this.k()} points={P([proj(0, 0, H - 4), proj(0, M, H - 4), proj(0, M, H), proj(0, 0, H)])} fill={trim} />,
        <polygon key={this.k()} points={P([proj(0, 0, H - 4), proj(N, 0, H - 4), proj(N, 0, H), proj(0, 0, H)])} fill={mix(trim, '#000000', 0.08)} />,
      );
    }
  }
  /** A rectangle on a back wall. plane 'L' is the wall at i = 0 (a runs along j); 'R' is the wall at j = 0 (a runs along i). */
  wallRect(plane: 'L' | 'R', a0: number, a1: number, z0: number, z1: number, fill: string, stroke?: string, op?: number) {
    const f = (a: number, z: number): V => (plane === 'L' ? proj(0, a, z) : proj(a, 0, z));
    this.under.push(<polygon key={this.k()} points={P([f(a0, z0), f(a1, z0), f(a1, z1), f(a0, z1)])} fill={fill} stroke={stroke} strokeWidth={stroke ? 0.7 : undefined} opacity={op} />);
  }
  wallLines(plane: 'L' | 'R', a0: number, a1: number, z0: number, z1: number, na: number, nz: number, color: string, w = 0.7) {
    const f = (a: number, z: number): V => (plane === 'L' ? proj(0, a, z) : proj(a, 0, z));
    let d = '';
    for (let k = 1; k < na; k++) { const a = a0 + ((a1 - a0) * k) / na; const p = f(a, z0); const q = f(a, z1); d += 'M' + rd(p[0]) + ' ' + rd(p[1]) + 'L' + rd(q[0]) + ' ' + rd(q[1]); }
    for (let k = 1; k < nz; k++) { const z = z0 + ((z1 - z0) * k) / nz; const p = f(a0, z); const q = f(a1, z); d += 'M' + rd(p[0]) + ' ' + rd(p[1]) + 'L' + rd(q[0]) + ' ' + rd(q[1]); }
    this.under.push(<path key={this.k()} d={d} stroke={color} strokeWidth={w} fill="none" />);
  }
  /** An arched window or door on a wall: straight sides up to the spring line, then a half circle. */
  wallArch(plane: 'L' | 'R', a0: number, a1: number, z0: number, zTop: number, fill: string, stroke?: string) {
    const f = (a: number, z: number): V => (plane === 'L' ? proj(0, a, z) : proj(a, 0, z));
    const rad = (a1 - a0) / 2;
    const spring = zTop - rad * 22;
    const pts: V[] = [f(a0, z0), f(a1, z0), f(a1, spring)];
    for (let t = 1; t < 12; t++) { const ang = (t / 12) * Math.PI; pts.push(f(a0 + rad + rad * Math.cos(ang), spring + rad * 22 * Math.sin(ang))); }
    pts.push(f(a0, spring));
    this.under.push(<polygon key={this.k()} points={P(pts)} fill={fill} stroke={stroke} strokeWidth={stroke ? 0.8 : undefined} />);
  }

  // ---- sorted (the things in the room) ----
  private add(d: number, el: ReactNode) { this.items.push({ d, el }); }
  box(i: number, j: number, w: number, dp: number, h: number, c: Shade, z = 0, bias = 0, faces?: { left?: string; right?: string; top?: string }) {
    const f = faces ?? {};
    const k = this.k();
    const top = [proj(i, j, z + h), proj(i + w, j, z + h), proj(i + w, j + dp, z + h), proj(i, j + dp, z + h)];
    const left = [proj(i, j + dp, z), proj(i + w, j + dp, z), proj(i + w, j + dp, z + h), proj(i, j + dp, z + h)];
    const right = [proj(i + w, j, z), proj(i + w, j + dp, z), proj(i + w, j + dp, z + h), proj(i + w, j, z + h)];
    this.add(i + w / 2 + j + dp / 2 + bias + z * 0.001,
      <g key={k} stroke={EDGE} strokeWidth={0.5} strokeLinejoin="round">
        <polygon points={P(left)} fill={f.left ?? c.left} />
        <polygon points={P(right)} fill={f.right ?? c.right} />
        <polygon points={P(top)} fill={f.top ?? c.top} />
      </g>);
  }
  /** A box whose visible faces are all see-through (glass). */
  glass(i: number, j: number, w: number, dp: number, h: number, tint: string, z = 0, op = 0.34) {
    const k = this.k();
    const left = [proj(i, j + dp, z), proj(i + w, j + dp, z), proj(i + w, j + dp, z + h), proj(i, j + dp, z + h)];
    const right = [proj(i + w, j, z), proj(i + w, j + dp, z), proj(i + w, j + dp, z + h), proj(i + w, j, z + h)];
    const top = [proj(i, j, z + h), proj(i + w, j, z + h), proj(i + w, j + dp, z + h), proj(i, j + dp, z + h)];
    this.over.push(
      <g key={k} stroke="rgba(255,255,255,0.7)" strokeWidth={0.8} fill={tint} opacity={op}>
        <polygon points={P(left)} /><polygon points={P(right)} /><polygon points={P(top)} />
      </g>);
  }
  cyl(ci: number, cj: number, r: number, h: number, c: Shade, z = 0, bias = 0) {
    const ring = (zz: number) => { const a: V[] = []; for (let t = 0; t < 20; t++) a.push(proj(ci + r * Math.cos((t / 20) * Math.PI * 2), cj + r * Math.sin((t / 20) * Math.PI * 2), zz)); return a; };
    const bot = ring(z); const top = ring(z + h);
    this.add(ci + cj + bias + z * 0.001,
      <g key={this.k()} stroke={EDGE} strokeWidth={0.5} strokeLinejoin="round">
        <polygon points={P(hull([...bot, ...top]))} fill={c.left} />
        <polygon points={P(top)} fill={c.top} />
      </g>);
  }
  /** A round ball of foliage, a lamp or a head. */
  ball(ci: number, cj: number, z: number, r: number, fill: string, bias = 0, shine = true) {
    const [x, y] = proj(ci, cj, z);
    this.add(ci + cj + bias + z * 0.001,
      <g key={this.k()}>
        <circle cx={rd(x)} cy={rd(y)} r={r} fill={fill} stroke={EDGE} strokeWidth={0.5} />
        {shine && <circle cx={rd(x - r * 0.3)} cy={rd(y - r * 0.32)} r={r * 0.45} fill="#ffffff" opacity={0.22} />}
      </g>);
  }
  /** A thin curved screen: a ribbon standing on an arc around (ci, cj). Angles are in radians from +i towards +j. */
  arc(ci: number, cj: number, r: number, a0: number, a1: number, h: number, c: Shade, z = 0, bias = 0) {
    const segs = 10;
    const parts: ReactNode[] = [];
    for (let s = 0; s < segs; s++) {
      const t0 = a0 + ((a1 - a0) * s) / segs; const t1 = a0 + ((a1 - a0) * (s + 1)) / segs; const mid = (t0 + t1) / 2;
      const q = [proj(ci + r * Math.cos(t0), cj + r * Math.sin(t0), z), proj(ci + r * Math.cos(t1), cj + r * Math.sin(t1), z), proj(ci + r * Math.cos(t1), cj + r * Math.sin(t1), z + h), proj(ci + r * Math.cos(t0), cj + r * Math.sin(t0), z + h)];
      parts.push(<polygon key={s} points={P(q)} fill={Math.sin(mid) > Math.cos(mid) ? c.left : c.right} />);
    }
    const mi = ci + r * Math.cos((a0 + a1) / 2); const mj = cj + r * Math.sin((a0 + a1) / 2);
    this.add(mi + mj + bias, <g key={this.k()} stroke={EDGE} strokeWidth={0.4}>{parts}<path d={'M' + [...Array(segs + 1).keys()].map((s) => { const t = a0 + ((a1 - a0) * s) / segs; const p = proj(ci + r * Math.cos(t), cj + r * Math.sin(t), z + h); return rd(p[0]) + ' ' + rd(p[1]); }).join('L')} fill="none" stroke={c.top} strokeWidth={1.6} /></g>);
  }
  /** A line (a cord, a rope) between two points in the room. */
  cord(i: number, j: number, z0: number, z1: number, color = '#5a5249', bias = 0) {
    const a = proj(i, j, z0); const b = proj(i, j, z1);
    this.add(i + j + bias - 0.5, <line key={this.k()} x1={rd(a[0])} y1={rd(a[1])} x2={rd(b[0])} y2={rd(b[1])} stroke={color} strokeWidth={0.8} />);
  }
  /** A small drawing on the floor or a surface (a rug, a mat) that must sort with the things on top of it. */
  patch(i: number, j: number, w: number, dp: number, fill: string, z = 0.2, stroke?: string) {
    const q = [proj(i, j, z), proj(i + w, j, z), proj(i + w, j + dp, z), proj(i, j + dp, z)];
    this.under.push(<polygon key={this.k()} points={P(q)} fill={fill} stroke={stroke} strokeWidth={stroke ? 0.6 : undefined} />);
  }
  /** A wall-mounted or screen mark drawn as a polygon in the scene's depth order. */
  rawPoly(points: V[], fill: string, d: number) { this.add(d, <polygon key={this.k()} points={P(points)} fill={fill} />); }

  // ---- composed things ----
  chair(i: number, j: number, c: string, back: Face | null = null, z = 0) {
    this.cyl(i, j, 0.07, 4, sh('#6b6b6b'), z, 0.02);
    this.box(i - 0.28, j - 0.28, 0.56, 0.56, 3, sh(c), z + 4, 0.03);
    if (back) {
      const o = 0.3;
      if (back === 'j-') this.box(i - 0.28, j - o, 0.56, 0.09, 8, sh(c), z + 7, 0.01);
      if (back === 'j+') this.box(i - 0.28, j + o - 0.09, 0.56, 0.09, 8, sh(c), z + 7, 0.05);
      if (back === 'i-') this.box(i - o, j - 0.28, 0.09, 0.56, 8, sh(c), z + 7, 0.01);
      if (back === 'i+') this.box(i + o - 0.09, j - 0.28, 0.09, 0.56, 8, sh(c), z + 7, 0.05);
    }
  }
  desk(i: number, j: number, w: number, dp: number, top: string, leg = '#8d8a84', h = 9, z = 0) {
    this.box(i + 0.06, j + 0.06, 0.12, dp - 0.12, h - 2, sh(leg), z, 0);
    this.box(i + w - 0.18, j + 0.06, 0.12, dp - 0.12, h - 2, sh(leg), z, 0);
    this.box(i, j, w, dp, 2, sh(top), z + h - 2, 0.04);
  }
  /** A monitor. facing says which way the glass points; the glass shows only when that is towards the viewer. */
  monitor(i: number, j: number, facing: Face, glow = '#7fd6c2', z = 9, frame = '#2b2b30') {
    const t = 0.07;
    const c = sh(frame);
    const screen = glow;
    const faces: { left?: string; right?: string } = {};
    if (facing === 'j+') faces.left = screen;
    if (facing === 'i+') faces.right = screen;
    if (facing === 'j+' || facing === 'j-') this.box(i - 0.3, j - t / 2, 0.6, t, 7, c, z, 0.5, faces);
    else this.box(i - t / 2, j - 0.3, t, 0.6, 7, c, z, 0.5, faces);
    this.box(i - 0.07, j - 0.07, 0.14, 0.14, 1.5, c, z - 0.01, 0.45);
  }
  /** A seated or standing person. towards is the direction the person looks. A person looking at the viewer shows a face. */
  person(i: number, j: number, towards: Face, p: Person, o: { z?: number; stand?: boolean; mark?: Mark; bias?: number } = {}) {
    const z = o.z ?? 6;
    const bodyH = o.stand ? 15 : 9;
    const b = o.bias ?? 0.3;
    this.box(i - 0.2, j - 0.2, 0.4, 0.4, bodyH, sh(p.shirt), z, b);
    const hz = z + bodyH + 4.6;
    const front = towards === 'i+' || towards === 'j+';
    const [hx, hy] = proj(i, j, hz);
    const dx = towards === 'j+' ? -1.2 : towards === 'i+' ? 1.2 : towards === 'j-' ? 1.2 : -1.2;
    this.add(i + j + b + 0.01 + z * 0.001,
      <g key={this.k()}>
        <circle cx={rd(hx)} cy={rd(hy)} r={4.6} fill={front ? p.skin : p.hair} stroke={EDGE} strokeWidth={0.5} />
        {front && <path d={'M' + rd(hx - 4.6) + ' ' + rd(hy - 0.5) + 'A4.6 4.6 0 0 1 ' + rd(hx + 4.6) + ' ' + rd(hy - 0.5) + 'Q' + rd(hx) + ' ' + rd(hy - 2.8) + ' ' + rd(hx - 4.6) + ' ' + rd(hy - 0.5) + 'Z'} fill={p.hair} />}
        {!front && <circle cx={rd(hx + dx)} cy={rd(hy + 2.4)} r={1.6} fill={p.skin} opacity={0.85} />}
        {front && <g fill="#2b2622"><circle cx={rd(hx - 1.7)} cy={rd(hy + 0.9)} r={0.62} /><circle cx={rd(hx + 1.7)} cy={rd(hy + 0.9)} r={0.62} /></g>}
        {o.mark && this.mark(hx, hy - 10, o.mark)}
      </g>);
  }
  private mark(x: number, y: number, kind: Mark): ReactNode {
    const fill = kind === 'ask' ? '#F2B544' : '#D64545';
    return (
      <g transform={'translate(' + rd(x) + ' ' + rd(y) + ')'}>
        <circle r={4.6} fill={fill} stroke="#2a2118" strokeWidth={0.8} />
        {kind === 'block'
          ? <g fill="#fff"><rect x={-0.7} y={-2.6} width={1.4} height={3.2} rx={0.5} /><circle cx={0} cy={2} r={0.85} /></g>
          : <g fill="none" stroke="#2a2118" strokeWidth={1.1} strokeLinecap="round"><path d="M-1.6 -1.2 A1.7 1.7 0 1 1 1.1 0.2 Q0 0.9 0 1.7" /><circle cx={0} cy={3} r={0.3} fill="#2a2118" /></g>}
      </g>
    );
  }
  /** Three small z marks that float above a sleeper. They only move when the visitor allows motion. */
  zzz(i: number, j: number, z: number) {
    const [x, y] = proj(i, j, z);
    this.add(i + j + 9,
      <g key={this.k()} className="mo-zz" transform={'translate(' + rd(x) + ' ' + rd(y) + ')'} fill="none" stroke="#33415f" strokeWidth={1.1} strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 0h3.4L0 4h3.4" />
        <path d="M5 -5h2.6L5 -2h2.6" />
        <path d="M9.4 -9.4h1.8L9.4 -7.4h1.8" />
      </g>);
  }
  plant(i: number, j: number, pot = '#b9774a', leaf = '#4e8a55', size = 1) {
    this.cyl(i, j, 0.3 * size, 5 * size, sh(pot), 0, 0);
    this.ball(i, j, 9 * size, 5.2 * size, leaf, 0.05);
    this.ball(i - 0.12 * size, j + 0.1 * size, 13 * size, 4.2 * size, mix(leaf, '#ffffff', 0.12), 0.06);
    this.ball(i + 0.1 * size, j - 0.08 * size, 15.5 * size, 3.2 * size, mix(leaf, '#ffffff', 0.2), 0.07);
  }

  render(width: number, title: string, desc: string, id: string): ReactNode {
    const { N, M, H } = this;
    const x0 = -M * HW - 6; const x1 = N * HW + 6; const y0 = -H - 12; const y1 = (N + M) * HH + 14;
    const sorted = [...this.items].sort((a, b) => a.d - b.d);
    return (
      <svg className="mo-svg" viewBox={[x0, y0, x1 - x0, y1 - y0].join(' ')} width={width} role="img" aria-labelledby={id + '-t ' + id + '-d'} focusable="false">
        <title id={id + '-t'}>{title}</title>
        <desc id={id + '-d'}>{desc}</desc>
        <g aria-hidden="true">
          {this.under}
          {sorted.map((s) => s.el)}
          {this.over}
        </g>
      </svg>
    );
  }
}
