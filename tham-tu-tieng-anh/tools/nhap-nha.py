"""Put buildings drawn with ChatGPT into the city map, in place of the ones rendered with Blender.

    python3 -I tools/nhap-nha.py [names...]          (needs: pip install pillow numpy scipy)

Drop each drawn picture in hinh-anh/thanh-pho-ve/<name>.png (or .jpg/.webp), named like the Blender
picture it replaces (school, bakery, house1 ...: see hinh-anh/HUONG-DAN-VE-NHA.md). For every one:
  1. the background goes: real transparency is kept; a plain or checkered background is cut away
     from the edges inwards;
  2. the picture is cut to the building and made the right size for its plot: the building is
     assumed to stand on its plot with a margin of M squares all round;
  3. the lowest point of the building is taken as the front corner of that footprint, which says
     where the picture stands on the map;
  4. it is saved twice as large as the map needs (sharp when the map is brought near), and
     hinh-anh/thanh-pho/danh-sach.js is written again.
A picture whose proportions do not fit its plot (drawn turned the wrong way, or too long) is
reported. The Blender tool leaves every name that has a drawn picture alone.
"""
import json
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = os.path.join(ROOT, 'hinh-anh', 'thanh-pho-ve')
OUT = os.path.join(ROOT, 'hinh-anh', 'thanh-pho')
LISTING = os.path.join(OUT, 'danh-sach.json')
M = 0.3                    # squares of plot left free round the building
SCALE = 2                  # pixels in the file for one pixel on the map
MARGIN = {'stadium': 0.2, 'temple': 0.15, 'station': 0.25, 'mall': 0.25, 'school': 0.25, 'terminal': 0.25}


def write_listing(known):
    json.dump(known, open(LISTING, 'w', encoding='utf-8'), indent=0)
    with open(os.path.join(OUT, 'danh-sach.js'), 'w', encoding='utf-8') as fh:
        fh.write('// Made by tools/blender/thanh-pho.py and tools/nhap-nha.py: the pictures of the city and where each one stands on its plot.\n')
        fh.write('// w, d: the plot in squares; ax, ay: the point of the picture at the back corner of the plot; pw, ph: its size on the map;\n')
        fh.write('// h: how tall the thing is; f: where it stands on its plot (x0, y0, x1, y1); drawn: a picture drawn by hand.\n')
        fh.write('var TT = globalThis.TT = globalThis.TT || {};\nTT.cityArt = ' + json.dumps(known, separators=(',', ':')).replace('},', '},\n  ').replace('{"home"', '{\n  "home"') + ';\n')


def cut_out(im):
    """The building alone, on a transparent background."""
    a = np.asarray(im.convert('RGBA')).astype(np.int32)
    alpha = a[..., 3]
    if (alpha < 250).mean() > 0.05:                         # it came with real transparency
        return a
    rgb = a[..., :3]
    border = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    keys, counts = np.unique(border // 12, axis=0, return_counts=True)
    near = np.zeros(rgb.shape[:2], bool)
    for i in np.argsort(-counts)[:3]:                       # the commonest colours of the edge (a checkerboard has two)
        if counts[i] >= len(border) * 0.08:
            near |= np.abs(rgb - (keys[i] * 12 + 6)).sum(-1) < 54
    lab, _ = ndimage.label(near)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    gone = np.isin(lab, list(edge))
    gone = ndimage.binary_opening(gone, iterations=1) | gone
    keep = ~gone
    soft = ndimage.gaussian_filter(keep.astype(float), 0.7)  # a soft edge, no white fringe
    a[..., 3] = np.minimum(alpha, (np.clip(soft * 1.4 - 0.2, 0, 1) * 255).astype(np.int32))
    return a


def fit(name, w, d, path):
    m = MARGIN.get(name, M)
    a = cut_out(Image.open(path))
    solid = a[..., 3] > 128
    lab, n = ndimage.label(solid)
    if n > 1:                                               # crumbs left from the background
        sizes = ndimage.sum(solid, lab, range(1, n + 1))
        solid = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > sizes.max() * 0.002])
        a[..., 3][~ndimage.binary_dilation(solid, iterations=2)] = 0
    ys, xs = np.nonzero(solid)
    l, r, t, b = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
    a = a[t:b, l:r]
    solid = solid[t:b, l:r]
    # the front corner: the middle of the lowest few rows of the building
    rows = solid[-max(3, solid.shape[0] // 60):]
    xf = np.nonzero(rows.any(0))[0].mean()
    width = (w + d - 4 * m) * 32 * 1.04                     # the footprint across the screen, and a little for the eaves
    k = width / solid.shape[1]
    pw, ph = round(solid.shape[1] * k), round(solid.shape[0] * k)
    split = xf / solid.shape[1]
    want = (w - m * 2) / (w + d - m * 4)
    if abs(split - want) > 0.14:
        print('  ! %s: the front corner is at %.0f%% of the width, the plot wants %.0f%%: drawn turned the other way, or with other proportions?'
              % (name, split * 100, want * 100))
    big = Image.fromarray(a.astype(np.uint8), 'RGBA').resize((pw * SCALE, ph * SCALE), Image.LANCZOS)
    big.save(os.path.join(OUT, name + '.png'), optimize=True)
    ax = xf * k - (w - d) * 32
    ay = ph - (w + d - 2 * m) * 16
    h = max(0.5, (ay + 2 * m * 16) / 39.2)
    return {'w': w, 'd': d, 'ax': round(float(ax), 1), 'ay': round(float(ay), 1), 'pw': pw, 'ph': ph, 'h': round(float(h), 2),
            'f': [m, m, w - m, d - m], 'drawn': SCALE}


def main(names):
    known = json.load(open(LISTING, encoding='utf-8'))
    os.makedirs(SRC, exist_ok=True)
    found = {os.path.splitext(f)[0]: os.path.join(SRC, f) for f in sorted(os.listdir(SRC)) if f.lower().endswith(('.png', '.jpg', '.jpeg', '.webp'))}
    for n in names or list(found):
        if n not in found:
            sys.exit('no picture hinh-anh/thanh-pho-ve/%s.png' % n)
        if n not in known:
            sys.exit('%s: not a picture of the city (known: %s)' % (n, ', '.join(known)))
        known[n] = fit(n, known[n]['w'], known[n]['d'], found[n])
        print('%-12s %dx%d' % (n, known[n]['pw'], known[n]['ph']))
    write_listing(known)


if __name__ == '__main__':
    main(sys.argv[1:])
