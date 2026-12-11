#!/usr/bin/env python3
"""Space home: the globe's coastlines (11 Dec 2026, branch space-home). My own code, no packages beyond the standard library.

Reads the Natural Earth 1:110m land outline from Perspective's own bundled copy (world-atlas 2.0.2 TopoJSON, the file
Perspective's globe already ships), decodes the TopoJSON arcs, simplifies every ring (Douglas-Peucker), drops specks,
and writes a compact, delta-encoded file the home globe draws from.

Data: Natural Earth (public domain) via world-atlas (ISC). Credited in CREDITS.md.
Usage: python3 scripts/space-land.py <path to countries-110m.json>   (run from the repo root)
Output: data/space-home/land.json  {"q": 10, "rings": [[lon0, lat0, dlon, dlat, ...], ...]}  (units of 1/q degree)
"""
import json, math, sys
from pathlib import Path

TOL = 0.3        # degrees: Douglas-Peucker tolerance
MIN_AREA = 2.0   # square degrees: smaller islands are dropped (they are under a pixel on the home globe)
Q = 10           # 0.1 degree grid

def decode_arcs(topo):
    sx, sy = topo['transform']['scale']; tx, ty = topo['transform']['translate']
    out = []
    for arc in topo['arcs']:
        x = y = 0; pts = []
        for dx, dy in arc:
            x += dx; y += dy
            pts.append((x * sx + tx, y * sy + ty))
        out.append(pts)
    return out

def ring_points(ring, arcs):
    pts = []
    for i in ring:
        a = arcs[i] if i >= 0 else list(reversed(arcs[~i]))
        pts.extend(a if not pts else a[1:])
    return pts

def perp(p, a, b):
    (x, y), (x1, y1), (x2, y2) = p, a, b
    dx, dy = x2 - x1, y2 - y1
    if dx == 0 and dy == 0: return math.hypot(x - x1, y - y1)
    t = max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)))
    return math.hypot(x - (x1 + t * dx), y - (y1 + t * dy))

def simplify(pts, tol):
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        s, e = stack.pop(); best, idx = 0.0, -1
        for i in range(s + 1, e):
            d = perp(pts[i], pts[s], pts[e])
            if d > best: best, idx = d, i
        if best > tol and idx > 0:
            keep[idx] = True; stack += [(s, idx), (idx, e)]
    return [p for p, k in zip(pts, keep) if k]

def area(pts):
    return abs(sum(x1 * y2 - x2 * y1 for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]))) / 2

def main(src):
    topo = json.load(open(src))
    arcs = decode_arcs(topo)
    rings, holes = [], []
    for geom in topo['objects']['land']['geometries']:
        polys = geom['arcs'] if geom['type'] == 'MultiPolygon' else [geom['arcs']]
        for poly in polys:
            for ri, ring in enumerate(poly):
                pts = ring_points(ring, arcs)
                # Holes (the Caspian) are turned round so they run like land; the globe paints them as sea.
                if ri: pts = list(reversed(pts))
                if area(pts) < MIN_AREA: continue
                # Split the closing point off before simplifying so the ring stays closed after it.
                s = simplify(pts, TOL)
                if len(s) < 4: continue
                q = [(round(x * Q), round(y * Q)) for x, y in s]
                flat = [q[0][0], q[0][1]]
                for (a, b), (c, d) in zip(q, q[1:]):
                    if (c, d) != (a, b): flat += [c - a, d - b]
                (holes if ri else rings).append(flat)
    out = Path('data/space-home/land.json'); out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({'q': Q, 'source': 'Natural Earth 1:110m land (public domain), via world-atlas 2.0.2', 'rings': rings, 'holes': holes}, separators=(',', ':')))
    print(len(rings), 'rings', len(holes), 'holes', sum(len(r) // 2 for r in rings), 'points', out.stat().st_size, 'bytes')

if __name__ == '__main__':
    main(sys.argv[1])