#!/usr/bin/env python3
"""Mask-only depth layers (Addendum 12, section 6, rule b). Not shipped: lives in scripts/, writes to a folder you name.

Input : the ORIGINAL capture (PNG) and the three transparency masks that Nano Banana 3 returned for it
        (layer_1.png, layer_2.png, layer_3.png, 2496x1664, RGBA). Only the ALPHA channel of those files is read.
        The RGB of every model file, and the model's background layer (layer_0), are never opened.
Output: one RGBA WebP per mask. Its colour is copied from the original capture, pixel for pixel; the model
        contributes only the cut-out shape. Each file is cropped to the mask's bounding box.
Usage : python3 scripts/mask-layers.py <original.png> <model-layer-dir> <out-dir>
Needs : Pillow and numpy (already on the machine; nothing installed).
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

NAMES = {1: 'board', 2: 'bench', 3: 'panel'}   # layer_1: ESP32 + wires, layer_2: breadboard + servo + supply, layer_3: lesson panel
MARGIN = 2                                      # pixels kept around each mask's bounding box

def clean_alpha(path, size):
    """Model alpha -> original resolution: a hard shape on the original pixel grid (slightly generous, so thin wires keep
    their full width), then a 0.5 px feather so the edge has no stair-steps. No erosion: the plane has to cover the same
    pixels its base copy has, or a thin line would show twice when the plane lifts."""
    a = Image.open(path).convert('RGBA').getchannel('A')          # alpha only
    a = a.resize(size, Image.LANCZOS)                              # 2496x1664 -> original size
    a = a.point(lambda v: 255 if v >= 90 else 0)                   # binary shape, threshold 35%
    a = a.filter(ImageFilter.GaussianBlur(0.5))                    # soft 1-px edge
    arr = np.asarray(a).astype(np.uint8)
    arr[arr < 12] = 0
    return arr

def main():
    src, mdir, out = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
    out.mkdir(parents=True, exist_ok=True)
    orig = Image.open(src).convert('RGB')
    W, H = orig.size
    rgb = np.asarray(orig)
    meta = {'source': src.name, 'size': [W, H], 'layers': {}}
    for n, name in NAMES.items():
        a = clean_alpha(mdir / f'layer_{n}.png', (W, H))
        ys, xs = np.nonzero(a)
        x0, x1 = max(0, xs.min() - MARGIN), min(W, xs.max() + 1 + MARGIN)
        y0, y1 = max(0, ys.min() - MARGIN), min(H, ys.max() + 1 + MARGIN)
        rgba = np.dstack([rgb[y0:y1, x0:x1], a[y0:y1, x0:x1]])
        rgba[rgba[..., 3] == 0, :3] = 0
        im = Image.fromarray(rgba, 'RGBA')
        f = out / f'{name}.webp'
        im.save(f, 'WEBP', lossless=True, quality=100, method=6, exact=False)
        Image.fromarray(a).save(out / f'{name}-mask.png', optimize=True)
        meta['layers'][name] = {'x': int(x0), 'y': int(y0), 'w': int(x1 - x0), 'h': int(y1 - y0), 'bytes': f.stat().st_size, 'coverage': round(float((a > 127).mean()), 4)}
        print(name, meta['layers'][name])
    (out / 'layers.json').write_text(json.dumps(meta, indent=1))

main()
