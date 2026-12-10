#!/usr/bin/env python3
"""Zoom depth planes, mask-only (home polish, 10 Dec 2026). Not shipped: lives in scripts/.

Same rule as scripts/mask-layers.py (Board Lab): Nano Banana 3 supplies only a cut-out SHAPE. This script reads only
the ALPHA channel of the model's reply; the model's colour values are never opened. Every colour value in the output
plane is copied pixel for pixel from the original capture (the decoded file the site already ships).

Input : <original.png>  the decoded shipped capture (e.g. public/assets/perspective-1600.webp -> PNG)
        <mask.png>      the model reply for the PADDED input (original placed top-left on a grey canvas of <padW>x<padH>)
Output: <out>.webp      lossless RGBA plane cropped to the mask's bounding box, alpha is binary (0 or 255)
        <out>.json      bounding box, coverage, the emptiest corner for the zoom target, and the reassembly proof
Usage : python3 scripts/zoom-cutouts.py <original.png> <mask.png> <padW> <padH> <out-stem>
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image

MARGIN = 2

def main():
    src, mask, pw, ph, stem = Path(sys.argv[1]), Path(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), Path(sys.argv[5])
    orig = Image.open(src).convert('RGB')
    W, H = orig.size
    rgb = np.asarray(orig)
    a = Image.open(mask).convert('RGBA').getchannel('A')            # alpha only
    a = a.resize((pw, ph), Image.LANCZOS).crop((0, 0, W, H))        # model canvas -> padded canvas -> original area
    a = np.where(np.asarray(a) >= 128, 255, 0).astype(np.uint8)     # binary: at rest the plane is bit-identical
    ys, xs = np.nonzero(a)
    x0, x1 = max(0, xs.min() - MARGIN), min(W, xs.max() + 1 + MARGIN)
    y0, y1 = max(0, ys.min() - MARGIN), min(H, ys.max() + 1 + MARGIN)
    plane = np.dstack([rgb[y0:y1, x0:x1], a[y0:y1, x0:x1]])
    plane[plane[..., 3] == 0, :3] = 0
    stem.parent.mkdir(parents=True, exist_ok=True)
    out = stem.with_suffix('.webp')
    Image.fromarray(plane, 'RGBA').save(out, 'WEBP', lossless=True, quality=100, method=6, exact=False)
    # Reassembly proof: decode the SAVED file, put it back over the original where it came from, compare.
    back = np.asarray(Image.open(out).convert('RGBA')).astype(np.int32)
    base = rgb.astype(np.int32).copy()
    region = base[y0:y1, x0:x1]
    al = back[..., 3:4] / 255.0
    comp = np.rint(back[..., :3] * al + region * (1 - al)).astype(np.int32)
    diff_px = int((np.abs(comp - region).max(axis=2) > 0).sum())
    opaque = back[..., 3] == 255
    plane_vs_orig = int((np.abs(back[..., :3] - region).max(axis=2)[opaque] > 0).sum())
    # The emptiest corner (35% x 35% of the picture) is where the next project's preview goes, so it never covers the subject.
    cw, ch = int(W * 0.35), int(H * 0.35)
    corners = {'tr': a[:ch, W - cw:], 'br': a[H - ch:, W - cw:], 'bl': a[H - ch:, :cw], 'tl': a[:ch, :cw]}
    cov = {k: round(float((v > 0).mean()), 4) for k, v in corners.items()}
    best = min(cov, key=lambda k: cov[k])
    meta = {'source': src.name, 'size': [W, H], 'plane': {'x': int(x0), 'y': int(y0), 'w': int(x1 - x0), 'h': int(y1 - y0)},
            'coverage': round(float((a > 0).mean()), 4), 'bytes': out.stat().st_size, 'corner_coverage': cov, 'corner': best,
            'reassembly_diff_px': diff_px, 'plane_pixels_differing_from_original': plane_vs_orig, 'opaque_px': int(opaque.sum())}
    stem.with_suffix('.json').write_text(json.dumps(meta, indent=1))
    Image.fromarray(a).save(str(stem) + '-mask.png', optimize=True)
    print(json.dumps(meta))

main()
