"""Measure the detective pictures for the shop's clothes.

    python3 -I tools/tach-ao.py            (needs: pip install pillow)

For hinh-anh/nhan-vat/boy.png and girl.png (3 columns x 5 rows) it writes:
  hinh-anh/nhan-vat/<name>-ao.png   the shirt alone, in grey (its light and shade) on a clear background.
                                    The game tints it with a T-shirt colour and lays it over the picture.
  hinh-anh/phu-kien/moc.js          for every cell: the top of the head, the middle of the head, and the
                                    bottom of the shirt (where the legs start), in pixels of the cell.
Run it again after a detective picture is drawn anew.
"""
import colorsys
import json
import os

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PEOPLE = os.path.join(ROOT, 'hinh-anh', 'nhan-vat')
OUT = os.path.join(ROOT, 'hinh-anh', 'phu-kien')

# Which colours are the shirt: hue (degrees), least saturation, least brightness.
SHIRT = {
    'boy': dict(hue=(12, 34), sat=0.74, val=0.55, near_sat=0.56),     # orange
    'girl': dict(hue=(160, 192), sat=0.30, val=0.20, near_sat=0.18),  # teal
}
BELOW_HEAD = 0.38       # the shirt is never in the top part of a cell (the cap is brown-orange too)


def hsv(px):
    r, g, b = px[:3]
    h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    return h * 360, s, v


def measure(name):
    rule = SHIRT[name]
    im = Image.open(os.path.join(PEOPLE, name + '.png')).convert('RGBA')
    W, H = im.size
    cw, ch = W / 3, H / 5
    px = im.load()
    lo, hi = rule['hue']

    def is_shirt(x, y, sat):
        r, g, b, a = px[x, y]
        if a < 128:
            return False
        h, s, v = hsv((r, g, b))
        return lo <= h <= hi and s >= sat and v >= rule['val']

    core = set()
    for r in range(5):
        for c in range(3):
            x0, y0, x1, y1 = round(c * cw), round(r * ch), round((c + 1) * cw), round((r + 1) * ch)
            for y in range(y0 + int(BELOW_HEAD * ch), y1):
                for x in range(x0, x1):
                    if is_shirt(x, y, rule['sat']):
                        core.add((x, y))
    # The soft edge: pixels next to the shirt that are a paler shirt colour.
    edge = set()
    for (x, y) in core:
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                q = (x + dx, y + dy)
                if q not in core and 0 <= q[0] < W and 0 <= q[1] < H and is_shirt(q[0], q[1], rule['near_sat']):
                    edge.add(q)
    shirt = core | edge
    vals = sorted(hsv(px[x, y])[2] for (x, y) in core)
    ref = vals[int(len(vals) * 0.9)]
    mask = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    m = mask.load()
    for (x, y) in shirt:
        g = min(255, round(hsv(px[x, y])[2] / ref * 255))
        m[x, y] = (g, g, g, px[x, y][3] if (x, y) in core else round(px[x, y][3] * 0.75))
    mask.save(os.path.join(PEOPLE, name + '-ao.png'), optimize=True)

    alpha = im.getchannel('A').load()
    cells = []
    for r in range(5):
        for c in range(3):
            x0, y0, x1, y1 = round(c * cw), round(r * ch), round((c + 1) * cw), round((r + 1) * ch)
            top = next(y for y in range(y0, y1) if any(alpha[x, y] > 128 for x in range(x0, x1)))
            yy = top + int(0.13 * ch)
            xs = [x for x in range(x0, x1) if alpha[x, yy] > 128]
            cx = (xs[0] + xs[-1]) / 2
            ys = [y for (x, y) in core if abs(x - cx) <= 14 and y0 <= y < y1]   # the middle: not a sleeve
            hip = max(ys) if ys else y0 + 0.62 * ch
            cells.append([top - y0, round(cx - x0, 1), hip - y0])
    print('%s: %d x %d, shirt %d pixels' % (name, W, H, len(shirt)))
    return {'w': round(cw, 2), 'h': round(ch, 2), 'cells': cells}


def main():
    data = {n: measure(n) for n in SHIRT}
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, 'moc.js'), 'w', encoding='utf-8') as f:
        f.write('// Made by tools/tach-ao.py from the detective pictures: do not edit by hand.\n')
        f.write('// For every cell (row by row: front, front-right, right, back-right, back; 3 steps each):\n')
        f.write('// [top of the head, middle of the head, bottom of the shirt], in pixels of the cell.\n')
        f.write('var TT = globalThis.TT = globalThis.TT || {};\nTT.wearMarks = ')
        f.write(json.dumps(data, separators=(',', ':')))
        f.write(';\n')


if __name__ == '__main__':
    main()
