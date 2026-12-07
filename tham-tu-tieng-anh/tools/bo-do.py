"""Fit the outfit and riding pictures drawn with ChatGPT to the game.

    python3 -I tools/bo-do.py                       (needs: pip install pillow numpy)
    python3 -I tools/bo-do.py <from folder> <to folder>

Put the pictures as ChatGPT gives them in hinh-anh/nhan-vat/bo/goc/, named <who>-<thing>.png, for example
boy-winter.png, girl-bicycle.png (the names of the things are in js/core/shop.js; prompts in
hinh-anh/PROMPT-CUA-HANG.md). Each is the detective sheet redrawn: 3 columns x 5 rows. ChatGPT draws it on
its own canvas, often on white, with its own spacing and size, so for each picture this:
  1. makes a white or plain background clear (what touches the edge and has the edge's colour);
  2. finds the 5 rows and the 3 figures in each row (by the empty gaps between them);
  3. finds in each figure the point between the feet (under the wheels when riding);
  4. sizes it like the detective's own picture (by comparing the heights of the figures);
  5. lays the 15 figures in even cells, the feet at the same point of each cell;
  6. finds the shirt, for the T-shirt colours (tools/tach-ao.py).
It writes <to folder>/<who>-<thing>.png (and -ao.png, the shirt) and <to folder>/danh-sach.js, the list
the game reads. A picture that looks too big or too small in the game can be sized by hand in
<from folder>/chinh.json: {"girl-bicycle": {"scale": 1.1}}.
"""
import importlib.util
import json
import os
import sys

import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PEOPLE = os.path.join(ROOT, 'hinh-anh', 'nhan-vat')
spec = importlib.util.spec_from_file_location('tachao', os.path.join(HERE, 'tach-ao.py'))
ao = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ao)

CELL = (300, 300)            # each fitted cell, in pixels of the detective's own picture
FEET = (150, 286)            # where the point between the feet goes in a cell
GAME_HEIGHT = 104            # how tall a cell of the detective's own picture is drawn in the game (js/art/pics.js)
WHO = ('boy', 'girl')


def clear_background(im):
    """A picture without clear pixels: what touches the edge and has the edge's colour becomes clear."""
    a = np.array(im)
    if (a[:, :, 3] < 32).mean() > 0.05:
        return im                                           # already on a clear background
    rgb = im.convert('RGB')
    mark = (1, 254, 3)
    W, H = rgb.size
    for x, y in [(x, 0) for x in range(0, W, 6)] + [(x, H - 1) for x in range(0, W, 6)] + \
                [(0, y) for y in range(0, H, 6)] + [(W - 1, y) for y in range(0, H, 6)]:
        if rgb.getpixel((x, y)) != mark:
            ImageDraw.floodfill(rgb, (x, y), mark, thresh=48)
    b = np.array(rgb)
    gone = np.all(b == mark, axis=2)
    a[gone, 3] = 0
    # the pale fringe left round the figure, one pixel deep
    near = np.zeros_like(gone)
    near[1:, :] |= gone[:-1, :]; near[:-1, :] |= gone[1:, :]; near[:, 1:] |= gone[:, :-1]; near[:, :-1] |= gone[:, 1:]
    pale = a[:, :, :3].min(axis=2) > 215
    a[near & pale & ~gone, 3] = 0
    return Image.fromarray(a)


def bands(solid, n, need_gaps=False):
    """Splits the indices where `solid` (a list of counts) has something into n groups, at the n-1 widest
    empty gaps; if there are not enough gaps, into n equal parts (or none, with need_gaps). Returns
    [(start, end)]."""
    idx = [i for i, v in enumerate(solid) if v > 0]
    if not idx:
        return []
    lo, hi = idx[0], idx[-1] + 1
    gaps, i = [], lo
    while i < hi:
        if solid[i] == 0:
            j = i
            while j < hi and solid[j] == 0:
                j += 1
            gaps.append((j - i, i, j))
            i = j
        else:
            i += 1
    if need_gaps and len(gaps) < n - 1:
        return []
    if len(gaps) >= n - 1:
        cuts = sorted(sorted(gaps, reverse=True)[:n - 1], key=lambda g: g[1])
        edges = [lo] + [(g[1] + g[2]) // 2 for g in cuts] + [hi]
    else:
        edges = [round(lo + (hi - lo) * k / n) for k in range(n + 1)]
    return [(edges[k], edges[k + 1]) for k in range(n)]


def figures(im):
    """The 15 figures of a sheet, row by row: (x0, y0, x1, y1) of each, around its own pixels."""
    a = np.array(im)[:, :, 3] > 128
    out = []
    # the rows must stand apart; in a row, wings may touch the next figure, so equal parts will do
    for y0, y1 in bands(list(a.sum(axis=1)), 5, need_gaps=True):
        row = a[y0:y1]
        for x0, x1 in bands(list(row.sum(axis=0)), 3):
            part = a[y0:y1, x0:x1]
            ys, xs = np.nonzero(part)
            out.append((x0 + xs.min(), y0 + ys.min(), x0 + xs.max() + 1, y0 + ys.max() + 1))
    if len(out) != 15:
        raise SystemExit('could not find 3 x 5 figures')
    return out


def feet(im, box):
    """The point between the feet of the figure in box: the middle of its lowest fifth, at its bottom."""
    a = np.array(im.crop(box))[:, :, 3] > 128
    h = a.shape[0]
    ys, xs = np.nonzero(a[int(h * 0.8):])
    return box[0] + xs.mean(), box[3]


def size(own_boxes, boxes):
    """How much to scale the figures to match the detective's own: the middle of the 15 ratios of the
    figures' heights (a hat or wings make a few figures taller, the middle one stays true)."""
    return float(np.median([(a[3] - a[1]) / (b[3] - b[1]) for a, b in zip(own_boxes, boxes)]))


def fit(src, who, scale_by_hand):
    im = clear_background(Image.open(src).convert('RGBA'))
    boxes = figures(im)
    own = Image.open(os.path.join(PEOPLE, who + '.png')).convert('RGBA')
    own_boxes = figures(own)
    scale = size(own_boxes, boxes) * scale_by_hand
    out = Image.new('RGBA', (CELL[0] * 3, CELL[1] * 5), (0, 0, 0, 0))
    for i, box in enumerate(boxes):
        fx, fy = feet(im, box)
        fig = im.crop(box)
        fig = fig.resize((max(1, round(fig.width * scale)), max(1, round(fig.height * scale))), Image.LANCZOS)
        r, c = divmod(i, 3)
        x = c * CELL[0] + FEET[0] - round((fx - box[0]) * scale)
        y = r * CELL[1] + FEET[1] - round((fy - box[1]) * scale)
        cell = Image.new('RGBA', out.size, (0, 0, 0, 0))
        cell.paste(fig, (x, y))
        # nothing may spill into the next cell
        keep = Image.new('L', out.size, 0)
        keep.paste(255, (c * CELL[0], r * CELL[1], (c + 1) * CELL[0], (r + 1) * CELL[1]))
        out.alpha_composite(Image.composite(cell, Image.new('RGBA', out.size, (0, 0, 0, 0)), keep))
    cells = [(c * CELL[0], r * CELL[1], (c + 1) * CELL[0], (r + 1) * CELL[1]) for r in range(5) for c in range(3)]
    return out, ao.shirt(out, who, cells), own.height / 5


def main():
    src = sys.argv[1] if len(sys.argv) > 2 else os.path.join(PEOPLE, 'bo', 'goc')
    dst = sys.argv[2] if len(sys.argv) > 2 else os.path.join(PEOPLE, 'bo')
    os.makedirs(dst, exist_ok=True)
    by_hand = {}
    if os.path.exists(os.path.join(src, 'chinh.json')):
        by_hand = json.load(open(os.path.join(src, 'chinh.json')))
    rel = os.path.relpath(os.path.abspath(dst), ROOT).replace(os.sep, '/')
    listed = {}
    for name in sorted(os.listdir(src)) if os.path.isdir(src) else []:
        key, ext = os.path.splitext(name)
        if ext.lower() != '.png' or key.split('-')[0] not in WHO:
            continue
        who = key.split('-')[0]
        try:
            sheet, shirt, own_cell = fit(os.path.join(src, name), who, by_hand.get(key, {}).get('scale', 1))
        except SystemExit as e:
            print('%-20s !! %s: left out (ask ChatGPT again for 3 columns x 5 rows, well apart)' % (name, e))
            continue
        sheet.save(os.path.join(dst, key + '.png'), optimize=True)
        entry = {'file': rel + '/' + key + '.png', 'mask': None, 'w': CELL[0], 'h': CELL[1],
                 'ox': FEET[0], 'oy': FEET[1], 'k': round(GAME_HEIGHT / own_cell, 5)}
        if shirt:
            shirt.save(os.path.join(dst, key + '-ao.png'), optimize=True)
            entry['mask'] = rel + '/' + key + '-ao.png'
        listed[key] = entry
        print('%-20s -> %s/%s.png%s' % (name, rel, key, '' if shirt else '   (no shirt found)'))
    with open(os.path.join(dst, 'danh-sach.js'), 'w', encoding='utf-8') as f:
        f.write('// Made by tools/bo-do.py: the outfit and riding pictures of the detectives, fitted to the game.\n')
        f.write('var TT = globalThis.TT = globalThis.TT || {};\nTT.outfitSheets = ')
        f.write(json.dumps(listed, indent=1, sort_keys=True))
        f.write(';\n')


if __name__ == '__main__':
    main()
