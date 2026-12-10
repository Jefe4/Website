#!/usr/bin/env python3
"""Globe planes, redone (10 Dec 2026, branch globe-cleanup). My own code, no model calls.

The Nano Banana masks gave a good SHAPE but were thresholded to 0/255 (no anti-aliasing), cut half of the 1.5 px
rim stroke, clipped two marker rings at the sphere edge (one with a see-through hole) and left a sliver of a glow
blob. Here the sphere is a fitted circle (from the Nano Banana mask edge, robust least squares), the alpha is
generated analytically with a 1 px feather at the size of each shipped capture, the rim stroke is kept whole, and the
two edge markers (Watchtower) and the label that crosses the edge (Perspective) are added back as whole, clean shapes.
Every colour value is copied from the shipped capture of the same size (alpha is the only thing generated).
Plane boxes are multiples of 25 (1600 wide) or 45 (1440 wide) master px, which land on whole pixels at 640 and 1024.
Usage: python3 scripts/globe-planes.py   (run from the repo root)"""
import json
from pathlib import Path
import numpy as np
from PIL import Image

A = Path('public/assets'); OUT = A / 'immersive'
EDGE = 1.25    # master px the alpha reaches beyond the fitted rim line, so the whole 1.5 px stroke stays
FEATHER = 1.0  # px of anti-aliased edge at every size

def sdf_round_rect(X, Y, x0, y0, x1, y1, rad):
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; hw, hh = (x1 - x0) / 2 - rad, (y1 - y0) / 2 - rad
    qx, qy = np.abs(X - cx) - hw, np.abs(Y - cy) - hh
    return np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - rad

def cov(d, f):  # signed distance (negative inside) -> coverage with an f px linear edge
    return np.clip(0.5 - d / f, 0, 1)

JOBS = {
  'perspective': dict(tag='globe', master=(1600, 1000), sizes=[640, 1024, 1600], q=25,
    circle=(799.44, 632.34, 289.29),
    rects=[dict(x0=960.5, y0=396.5, x1=1026.5, y1=437.5, rad=4.0, name='CRISIS label')],
    disks=[]),
  'wt-globe': dict(tag='globe', master=(1440, 900), sizes=[640, 1024, 1440], q=45,
    circle=(554.49, 484.42, 347.50),
    rects=[], disks=[dict(cx=548.1, cy=137.5, r=9.4, name='top marker'), dict(cx=804.9, cy=244.4, r=9.4, name='rim marker')]),
}

def refine_disk(cap, cx, cy, r):
    g = np.asarray(cap.convert('L')).astype(float)
    ys, xs = np.mgrid[int(cy - 14):int(cy + 15), int(cx - 14):int(cx + 15)]
    w = g[ys, xs]; w = np.where(np.hypot(xs - cx, ys - cy) < 12, np.maximum(w - np.median(w), 0), 0)
    return float((xs * w).sum() / w.sum()), float((ys * w).sum() / w.sum())

report = {}
for base, J in JOBS.items():
    MW, MH = J['master']; cx, cy, r = J['circle']
    master = Image.open(A / ('%s-%d.webp' % (base, MW))).convert('RGB')
    disks = []
    for d in J['disks']:
        rx, ry = refine_disk(master, d['cx'], d['cy'], d['r']); disks.append(dict(d, cx=rx + 0.0, cy=ry + 0.0))
    ra = r + EDGE
    x0 = min([cx - ra - 1] + [q['x0'] - 1 for q in J['rects']] + [d['cx'] - d['r'] - 1 for d in disks])
    y0 = min([cy - ra - 1] + [q['y0'] - 1 for q in J['rects']] + [d['cy'] - d['r'] - 1 for d in disks])
    x1 = max([cx + ra + 1] + [q['x1'] + 1 for q in J['rects']] + [d['cx'] + d['r'] + 1 for d in disks])
    y1 = max([cy + ra + 1] + [q['y1'] + 1 for q in J['rects']] + [d['cy'] + d['r'] + 1 for d in disks])
    Q = J['q']; bx0, by0 = int(np.floor(x0 / Q) * Q), int(np.floor(y0 / Q) * Q); bx1, by1 = int(np.ceil(x1 / Q) * Q), int(np.ceil(y1 / Q) * Q)
    box = [bx0, by0, bx1 - bx0, by1 - by0]
    res = {'base': base, 'tag': J['tag'], 'master': [MW, MH], 'box': box, 'circle_master_px': [round(cx, 2), round(cy, 2), round(r, 2)], 'disks': [[round(d['cx'], 2), round(d['cy'], 2), d['r']] for d in disks], 'planes': {}}
    for s in J['sizes']:
        k = s / MW
        src = Image.open(A / ('%s-%d.webp' % (base, s))).convert('RGB'); W, H = src.size
        px0, py0, pw, ph = [round(v * k) for v in box]
        assert abs(px0 - box[0] * k) < 1e-6 and abs(pw - box[2] * k) < 1e-6 and abs(py0 - box[1] * k) < 1e-6 and abs(ph - box[3] * k) < 1e-6, (s, box)
        Y, X = np.mgrid[py0:py0 + ph, px0:px0 + pw]; X = X + 0.5; Y = Y + 0.5
        al = cov(np.hypot(X - (cx + 0.5) * k, Y - (cy + 0.5) * k) - ra * k, FEATHER)
        for q in J['rects']:
            al = np.maximum(al, cov(sdf_round_rect(X, Y, (q['x0'] + 0.5) * k, (q['y0'] + 0.5) * k, (q['x1'] + 0.5) * k, (q['y1'] + 0.5) * k, q['rad'] * k), FEATHER))
        for d in disks:
            al = np.maximum(al, cov(np.hypot(X - (d['cx'] + 0.5) * k, Y - (d['cy'] + 0.5) * k) - d['r'] * k, FEATHER))
        a8 = np.round(al * 255).astype(np.uint8)
        rgb = np.asarray(src)[py0:py0 + ph, px0:px0 + pw].copy(); rgb[a8 == 0] = 0
        plane = np.dstack([rgb, a8]); out = OUT / ('%s-%s-%d.webp' % (base, J['tag'], s))
        Image.fromarray(plane, 'RGBA').save(out, 'WEBP', lossless=True, quality=100, method=6, exact=True)
        back = np.asarray(Image.open(out).convert('RGBA')).astype(np.int32)
        region = np.asarray(src)[py0:py0 + ph, px0:px0 + pw].astype(np.int32)
        diff = int((np.abs(back[..., :3] - region).max(axis=2)[back[..., 3] > 0] > 0).sum())
        res['planes'][s] = {'file': out.name, 'size': [pw, ph], 'box_px': [px0, py0, pw, ph], 'bytes': out.stat().st_size, 'visible_px_differing_from_capture': diff,
                            'opaque': int((back[..., 3] == 255).sum()), 'feather_px': int(((back[..., 3] > 0) & (back[..., 3] < 255)).sum())}
    res['pct'] = [round(100 * box[0] / MW, 4), round(100 * box[1] / MH, 4), round(100 * box[2] / MW, 4), round(100 * box[3] / MH, 4)]
    report[base] = res
Path('data/globe-planes.json').write_text(json.dumps(report, indent=1))
print(json.dumps({b: {'box': r_['box'], 'pct': r_['pct'], 'disks': r_['disks'], 'planes': {s: [p['size'], p['bytes'], p['visible_px_differing_from_capture'], p['feather_px']] for s, p in r_['planes'].items()}} for b, r_ in report.items()}, indent=1))

