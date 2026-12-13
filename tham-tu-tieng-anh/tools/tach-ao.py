"""The shirt of the detective pictures, for the shop's T-shirt colours.

    python3 -I tools/tach-ao.py            (needs: pip install pillow)

For hinh-anh/nhan-vat/boy.png and girl.png (3 columns x 5 rows) it writes hinh-anh/nhan-vat/<name>-ao.png:
the shirt alone, in grey (its light and shade) on a clear background. The game tints it with a T-shirt
colour and lays it over the picture. Run it again after a detective picture is drawn anew.
tools/bo-do.py uses shirt() for the outfit pictures too.
"""
import colorsys
import os

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PEOPLE = os.path.join(ROOT, 'hinh-anh', 'nhan-vat')

# Which colours are the shirt: hue (degrees), least saturation, least brightness.
SHIRT = {
    'boy': dict(hue=(12, 34), sat=0.74, val=0.55, near_sat=0.56),     # orange
    'girl': dict(hue=(160, 192), sat=0.30, val=0.20, near_sat=0.18),  # teal
}
BELOW_HEAD = 0.38       # the shirt is never in the top part of a figure (the cap is brown-orange too)


def hsv(px):
    r, g, b = px[:3]
    h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    return h * 360, s, v


def shirt(im, who, cells):
    """The shirt of `who` in the picture im (RGBA), looked for in cells [(x0, y0, x1, y1)], each holding one
    figure. Returns the grey shirt picture, or None if there is no shirt."""
    rule = SHIRT[who]
    W, H = im.size
    px = im.load()
    lo, hi = rule['hue']

    def is_shirt(x, y, sat):
        r, g, b, a = px[x, y]
        if a < 128:
            return False
        h, s, v = hsv((r, g, b))
        return lo <= h <= hi and s >= sat and v >= rule['val']

    core = set()
    for (x0, y0, x1, y1) in cells:
        rows = [y for y in range(y0, y1) if any(px[x, y][3] > 128 for x in range(x0, x1, 2))]
        if not rows:
            continue
        top, feet = rows[0], rows[-1]
        for y in range(top + int(BELOW_HEAD * (feet - top)), y1):
            for x in range(x0, x1):
                if is_shirt(x, y, rule['sat']):
                    core.add((x, y))
    if len(core) < 50:
        return None
    # The soft edge: pixels next to the shirt that are a paler shirt colour.
    edge = set()
    for (x, y) in core:
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                q = (x + dx, y + dy)
                if q not in core and 0 <= q[0] < W and 0 <= q[1] < H and is_shirt(q[0], q[1], rule['near_sat']):
                    edge.add(q)
    vals = sorted(hsv(px[x, y])[2] for (x, y) in core)
    ref = vals[int(len(vals) * 0.9)]
    mask = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    m = mask.load()
    for (x, y) in core | edge:
        g = min(255, round(hsv(px[x, y])[2] / ref * 255))
        m[x, y] = (g, g, g, px[x, y][3] if (x, y) in core else round(px[x, y][3] * 0.75))
    return mask


def grid(W, H):
    cw, ch = W / 3, H / 5
    return [(round(c * cw), round(r * ch), round((c + 1) * cw), round((r + 1) * ch)) for r in range(5) for c in range(3)]


def main():
    for who in SHIRT:
        im = Image.open(os.path.join(PEOPLE, who + '.png')).convert('RGBA')
        shirt(im, who, grid(*im.size)).save(os.path.join(PEOPLE, who + '-ao.png'), optimize=True)
        print('hinh-anh/nhan-vat/%s-ao.png' % who)


if __name__ == '__main__':
    main()
