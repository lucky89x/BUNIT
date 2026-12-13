"""Cut pictures drawn with an image generator into the pieces the game reads.

    python3 -I tools/cat-anh.py <folder with the original pictures>

Reads the pictures named in JOBS below from that folder and writes:
  hinh-anh/nhan-vat/<id>.png   people sheets: 3 columns x 5 rows, equal cells, feet on the bottom edge,
                                 the head in the middle of every cell
  hinh-anh/chan-dung/<id>.png  portraits: 5 square faces in a row (neutral, happy, worried, surprised, sad)
  hinh-anh/do-vat/<kind>.png   props: each object trimmed to its own picture
and prints the people's cell sizes. Needs Pillow, numpy and scipy.

To add a new picture later, put it in the folder and add a line to JOBS.
"""
import os
import sys

import numpy as np
from PIL import Image
from scipy import ndimage as nd

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'hinh-anh')
OUTLINE = np.array([46, 30, 22], float)        # the dark brown of the outlines
FACE_BG = (223, 232, 245)                      # #dfe8f5, the portrait background in the game

# ---- what to cut -------------------------------------------------------------------------------
PEOPLE = {  # id: picture with 3 columns x 5 rows
    'boy': 'tham-tu-nam-sheet.png', 'girl': 'tham-tu-nu-sheet.png', 'mai': 'mai-sheet.png',
    'long': 'long-sheet.png', 'hoa': 'hoa-sheet.png', 'minh': 'minh-sheet.png',
    'phong': 'phong-sheet.png', 'lan': 'lan-sheet.png', 'nam': 'nam-sheet.png',
}
# Portraits: a picture with one row of 5 faces, or a sheet of groups cut by (columns, rows, which group).
# 'panels': five faces in boxes drawn with dark borders.
PORTRAITS = {
    'boy': ('chan-dung-tham-tu-nam.png', 'panels'),
    'phong': ('chan-dung-phong-lon.png', None), 'nam': ('chan-dung-nam-lon.png', None),
    'lan': ('chan-dung-lan-lon.png', None),
    'girl': ('chan-dung-8-nguoi.png', (2, 4, 0)), 'mai': ('chan-dung-8-nguoi.png', (2, 4, 1)),
    'long': ('chan-dung-8-nguoi.png', (2, 4, 2)), 'hoa': ('chan-dung-8-nguoi.png', (2, 4, 3)),
    'minh': ('chan-dung-8-nguoi.png', (2, 4, 4)),
}
# Props: (picture, rows of objects) -> the kind of each object, left to right, row by row; None = not used.
PROPS = [
    ('do-vat-nhom-1.png', [['desk', 'tdesk', 'cshelf', 'plant', 'window']]),
    ('do-vat-nhom-2.png', [['bench', 'lockers', 'shelf', 'table', 'counter']]),
    ('do-vat-nhom-3.png', [['cabinet', 'cups', 'phototable', 'rope']]),
    ('do-vat-nhom-4.png', [['easel', 'arttable', 'paints'], ['box', 'sink', 'stool']]),
    ('do-vat-nhom-5.png', [['gdesk', 'chair', 'bed', 'kettle']]),
]


# ---- helpers -----------------------------------------------------------------------------------
def load(path):
    return np.array(Image.open(path).convert('RGBA')).astype(float)


def clean(a, low=48, solid=225):
    """Drop the faint glow round the figures and darken the soft edge into the outline colour."""
    alpha = a[..., 3]
    a[alpha < low] = 0
    edge = (alpha >= low) & (alpha < solid)
    k = ((alpha[edge] - low) / (solid - low))[:, None]
    a[edge, :3] = a[edge, :3] * (0.35 + 0.65 * k) + OUTLINE * (0.65 - 0.65 * k)
    a[edge, 3] = 255 * np.clip(k[:, 0] * 1.15, 0, 1)
    return a


def pieces(mask, min_size):
    """Connected parts of a mask bigger than min_size: (labels, [(index, size, centre y, centre x)])."""
    lab, n = nd.label(mask, structure=np.ones((3, 3)))
    if not n:
        return lab, []
    sizes = nd.sum(mask, lab, range(1, n + 1))
    centres = nd.center_of_mass(mask, lab, range(1, n + 1))
    return lab, [(i + 1, s, c[0], c[1]) for i, (s, c) in enumerate(zip(sizes, centres)) if s >= min_size]


def runs(flags, min_len=1, join=0):
    """Runs of True in a 1-D array, joining runs split by gaps of at most join."""
    out, i, n = [], 0, len(flags)
    while i < n:
        if flags[i]:
            j = i
            while j < n and flags[j]:
                j += 1
            if out and i - out[-1][1] <= join:
                out[-1] = (out[-1][0], j)
            else:
                out.append((i, j))
            i = j
        else:
            i += 1
    return [r for r in out if r[1] - r[0] >= min_len]


def save(arr, *path):
    p = os.path.join(OUT, *path)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    # 256 colours look the same in a cartoon and make the file about five times smaller.
    method = Image.Quantize.FASTOCTREE if im.mode == 'RGBA' else Image.Quantize.MEDIANCUT
    im.quantize(256, method=method, dither=Image.Dither.NONE).save(p, optimize=True)
    return p


def shrink(arr, scale):
    im = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))
    w, h = max(1, round(im.width * scale)), max(1, round(im.height * scale))
    # Resize with premultiplied alpha so the transparent pixels do not bleed a dark rim.
    if im.mode == 'RGBA':
        return np.array(im.convert('RGBa').resize((w, h), Image.LANCZOS).convert('RGBA')).astype(float)
    return np.array(im.resize((w, h), Image.LANCZOS)).astype(float)


# ---- people ------------------------------------------------------------------------------------
def person(src, rows=5, cols=3, fig_h=210):
    a = clean(load(src))
    H, W = a.shape[:2]
    mask = a[..., 3] > 0
    lab, parts = pieces(mask, 60)
    cells = {}
    for idx, size, cy, cx in parts:          # every part belongs to the cell its centre falls in
        key = (min(rows - 1, int(cy / (H / rows))), min(cols - 1, int(cx / (W / cols))))
        cells.setdefault(key, []).append(idx)
    figs = {}
    for key, idxs in cells.items():
        m = np.isin(lab, idxs)
        ys, xs = np.where(m)
        y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        crop = a[y0:y1, x0:x1].copy()
        crop[~m[y0:y1, x0:x1]] = 0
        top = m[y0:y0 + max(4, int((y1 - y0) * 0.28)), x0:x1]      # the head: centre on it
        hx = np.where(top.any(0))[0]
        figs[key] = (crop, (hx.min() + hx.max()) / 2)
    tallest = max(f[0].shape[0] for f in figs.values())
    k = fig_h / tallest
    half = max(max(cx, f.shape[1] - cx) for f, cx in figs.values()) * k
    cw, ch = int(np.ceil(half * 2)) + 6, fig_h + 6
    sheet = np.zeros((ch * rows, cw * cols, 4))
    for (r, c), (crop, cx) in figs.items():
        s = shrink(crop, k)
        h, w = s.shape[:2]
        x = c * cw + int(round(cw / 2 - cx * k))
        y = r * ch + ch - 2 - h
        x = max(c * cw, min(x, c * cw + cw - w))
        region = sheet[y:y + h, x:x + w]
        al = s[..., 3:4] / 255
        region[..., :3] = s[..., :3] * al + region[..., :3] * (1 - al)
        region[..., 3] = np.maximum(region[..., 3], s[..., 3])
    return sheet, (cw, ch), len(figs)


# ---- portraits ---------------------------------------------------------------------------------
def nonbg(rgb, bg, d=48):
    return np.sqrt(((rgb - np.array(bg, float)) ** 2).sum(-1)) > d


def faces_in(rgb, box, bg, size=256):
    """Five faces in a row inside box -> one strip of five square cells."""
    x0, y0, x1, y1 = box
    region = rgb[y0:y1, x0:x1]
    m = nonbg(region, bg)
    m = nd.binary_opening(m, iterations=2)
    cols = runs(m.sum(0) > 3, min_len=20, join=int((x1 - x0) / 220))
    cols = sorted(sorted(cols, key=lambda r: r[1] - r[0])[-5:])
    if len(cols) != 5:
        raise SystemExit('expected 5 faces, found %d in %s' % (len(cols), box))
    strip = np.zeros((size, size * 5, 3))
    for i, (a, b) in enumerate(cols):
        rows = np.where(m[:, a:b].sum(1) > 2)[0]
        top, bottom = rows.min(), rows.max() + 1
        side = int(max(b - a, bottom - top) * 1.06)
        cx = (a + b) // 2
        cell = np.zeros((side, side, 3)) + FACE_BG
        sx0, sy0 = cx - side // 2, bottom - side
        # copy what lies inside the region; outside it stays background
        gx0, gy0 = max(sx0, 0), max(sy0, 0)
        gx1, gy1 = min(sx0 + side, region.shape[1]), min(bottom, region.shape[0])
        piece = region[gy0:gy1, gx0:gx1]
        # keep only the face and things near it: the panel edges of the neighbours become background
        keep = nd.binary_dilation(nonbg(piece, bg, 30), iterations=3)
        keep = nd.binary_fill_holes(keep)
        lab, parts = pieces(keep, 50)
        if parts:
            big = max(parts, key=lambda p: p[1])
            boxes = nd.find_objects(lab)
            wide = lambda p: boxes[p[0] - 1][1].stop - boxes[p[0] - 1][1].start > side * 0.06   # not a panel line
            near = [p[0] for p in parts if p[1] > 0.004 * keep.size and abs(p[3] - big[3]) < side * 0.45 and wide(p)]
            keep = np.isin(lab, near)
        tgt = cell[gy0 - sy0:gy1 - sy0, gx0 - sx0:gx1 - sx0]
        tgt[keep] = piece[keep]
        strip[:, i * size:(i + 1) * size] = shrink(cell, size / side)[:size, :size]
    return strip


def panels(rgb, size=256, inset=4):
    """Five faces in boxes with dark borders: cut inside each box, pad it to a square with its own background."""
    H, W = rgb.shape[:2]
    dark = rgb.mean(-1) < 90
    cols = runs(dark[int(H * 0.2):int(H * 0.8)].mean(0) > 0.6)
    rows = runs(dark[:, int(W * 0.02):int(W * 0.98)].mean(1) > 0.6)
    top, bottom = rows[0][1] + inset, rows[-1][0] - inset       # the outer frame; lines between are hair
    if len(cols) != 6:
        raise SystemExit('expected 5 boxes, found %d borders' % len(cols))
    strip = np.zeros((size, size * 5, 3))
    for i in range(5):
        box = rgb[top:bottom, cols[i][1] + inset:cols[i + 1][0] - inset]
        h, w = box.shape[:2]
        side = max(h, w)
        cell = np.zeros((side, side, 3)) + np.median(box[:12, :12].reshape(-1, 3), 0)
        cell[side - h:, (side - w) // 2:(side - w) // 2 + w] = box
        strip[:, i * size:(i + 1) * size] = shrink(cell, size / side)[:size, :size]
    return strip


def portrait(src, group, bg=None):
    rgb = np.array(Image.open(src).convert('RGB')).astype(float)
    H, W = rgb.shape[:2]
    if group == 'panels':
        return panels(rgb)
    if bg is None:
        bg = np.median(rgb[:8].reshape(-1, 3), 0)
    if group is None:
        return faces_in(rgb, (0, 0, W, H), bg)
    gc, gr, gi = group
    m = nonbg(rgb, bg)
    bands = runs(m.sum(1) > 20, min_len=40, join=12)
    bands = sorted(sorted(bands, key=lambda r: r[1] - r[0])[-gr:])
    r, c = divmod(gi, gc)
    y0, y1 = bands[r]
    return faces_in(rgb, (c * W // gc, max(0, y0 - 4), (c + 1) * W // gc, min(H, y1 + 4)), bg)


def boy_portrait(sheet_path, size=256):
    """The boy has no portrait: take his head and shoulders from the front standing pose."""
    a = clean(load(sheet_path))
    H, W = a.shape[:2]
    cell = a[:H // 5, :W // 3]
    ys, xs = np.where(cell[..., 3] > 0)
    y0, x0, x1 = ys.min(), xs.min(), xs.max() + 1
    side = int((x1 - x0) * 1.05)
    cx = (x0 + x1) // 2
    crop = cell[y0:y0 + side, max(0, cx - side // 2):cx + side // 2]
    out = np.zeros((side, side, 3)) + FACE_BG
    h, w = crop.shape[:2]
    ox = (side - w) // 2
    al = crop[..., 3:4] / 255
    out[side - h:, ox:ox + w] = crop[..., :3] * al + out[side - h:, ox:ox + w] * (1 - al)
    out[:side - h] = FACE_BG
    return shrink(out, size / side)


# ---- props -------------------------------------------------------------------------------------
def props(src, layout, max_w=360):
    a = clean(load(src))
    mask = a[..., 3] > 0
    lab, parts = pieces(mask, 200)
    mask = np.isin(lab, [p[0] for p in parts])
    out = {}
    bands = runs(mask.sum(1) > 0, min_len=30, join=6) if len(layout) > 1 else [(0, mask.shape[0])]
    if len(bands) != len(layout):
        raise SystemExit('%s: expected %d rows, found %d' % (src, len(layout), len(bands)))
    for (y0, y1), names in zip(bands, layout):
        cols = runs(mask[y0:y1].sum(0) > 0, min_len=20, join=6)
        cols = sorted(sorted(cols, key=lambda r: r[1] - r[0])[-len(names):])
        for (x0, x1), name in zip(cols, names):
            if not name:
                continue
            m = mask[y0:y1, x0:x1]
            ys, xs = np.where(m)
            piece = a[y0:y1, x0:x1].copy()
            piece[~m] = 0
            piece = piece[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
            if piece.shape[1] > max_w:
                piece = shrink(piece, max_w / piece.shape[1])
            out[name] = piece
    return out


def main(src_dir):
    pth = lambda f: os.path.join(src_dir, f)
    for pid, f in PEOPLE.items():
        sheet, (cw, ch), n = person(pth(f))
        save(sheet, 'nhan-vat', pid + '.png')
        print('person %-6s cells %dx%d, %d poses' % (pid, cw, ch, n))
    for pid, (f, group) in PORTRAITS.items():
        save(portrait(pth(f), group), 'chan-dung', pid + '.png')
        print('portrait', pid)
    if 'boy' not in PORTRAITS:                 # no portrait drawn: take his head from the sheet
        save(boy_portrait(pth(PEOPLE['boy'])), 'chan-dung', 'boy.png')
        print('portrait boy (from his sheet)')
    for f, layout in PROPS:
        for name, piece in props(pth(f), layout).items():
            save(piece, 'do-vat', name + '.png')
            print('prop %-10s %dx%d' % (name, piece.shape[1], piece.shape[0]))


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
