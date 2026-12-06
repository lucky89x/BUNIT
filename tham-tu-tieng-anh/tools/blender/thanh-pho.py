"""Build the city in Blender: houses, shops, public buildings, trees, cars. Rendered for the 2.5D city map.

    python3 -I tools/blender/thanh-pho.py [names...]        (needs: pip install bpy pillow numpy)

Everything is seen the way the map shows it: from the south, turned 45 degrees, looking down 30 degrees, so
one square of ground becomes a diamond 64 x 32 pixels. A model stands on its plot: X runs along the front
(0..w), Y runs back from the front (0..d). The front (Y = 0) and the right side (X = w) are the walls
that show. Each picture is written to hinh-anh/thanh-pho/<name>.png, and hinh-anh/thanh-pho/danh-sach.js
lists every picture with its plot (w, d) and the point of the picture where the back corner of the plot
is (ax, ay). The game needs nothing else to put a building on the map.

The shapes and the cartoon shading come from do-vat.py.
"""
import importlib.util
import json
import math
import os
import sys
import tempfile

import bpy
import bmesh  # noqa: E402  (part of bpy: must come after it)
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
OUT = os.path.join(ROOT, 'hinh-anh', 'thanh-pho')
spec = importlib.util.spec_from_file_location('dovat', os.path.join(HERE, 'do-vat.py'))
dv = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dv)
dv.LIGHT = (-0.15, -0.5, 0.85)          # the roof is bright, the front a little darker, the right side darkest
box, cyl, seg, ball, ring = dv.box, dv.cyl, dv.seg, dv.ball, dv.ring

UNIT = 64 / math.sqrt(2)                # pixels for one square of ground, along the picture
SUPER = 2                               # rendered twice as large, then shrunk: smooth edges
GLASS, DOOR, WHITE, GREY, DARK = '#bfe3f5', '#8a5a34', '#fbf8ef', '#9aa3ad', '#3a3f4a'


# ---- shapes -------------------------------------------------------------------------------------
def solid(verts, faces, colour, ink=True):
    """A shape from its corners; the faces are turned to look outwards."""
    me = bpy.data.meshes.new('solid')
    me.from_pydata(verts, [], faces)
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('solid', me)
    bpy.context.scene.collection.objects.link(o)
    return dv.finish(o, colour, ink=ink)


def block(x0, y0, x1, y1, z0, z1, colour, **kw):
    return box((x1 - x0, y1 - y0, z1 - z0), ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), colour, **kw)


def gable(x0, y0, x1, y1, z, h, colour, over=0.15):
    """A roof with its ridge running from left to right."""
    x0 -= over; x1 += over; y0 -= over; y1 += over
    ym = (y0 + y1) / 2
    solid([(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z), (x0, ym, z + h), (x1, ym, z + h)],
          [(0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (0, 3, 2, 1)], colour)


def hip(x0, y0, x1, y1, z, h, colour, over=0.15, top=0.0):
    """A roof that slopes on all four sides; top > 0 leaves a flat piece in the middle."""
    x0 -= over; x1 += over; y0 -= over; y1 += over
    xm, ym = (x0 + x1) / 2, (y0 + y1) / 2
    t = max(top, 0.02)
    solid([(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z),
           (xm - t, ym - t, z + h), (xm + t, ym - t, z + h), (xm + t, ym + t, z + h), (xm - t, ym + t, z + h)],
          [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7), (0, 3, 2, 1)], colour)


def awning(x0, x1, y, z, colour, out=0.5, drop=0.22):
    solid([(x0, y, z), (x1, y, z), (x1, y - out, z - drop), (x0, y - out, z - drop),
           (x0, y, z - 0.06), (x1, y, z - 0.06), (x1, y - out, z - drop - 0.06), (x0, y - out, z - drop - 0.06)],
          [(0, 1, 2, 3), (4, 7, 6, 5), (0, 3, 7, 4), (1, 5, 6, 2), (3, 2, 6, 7), (0, 4, 5, 1)], colour)


def word(s, x, y, z, size, colour, side=False):
    """Letters standing on the front wall (or on the right wall with side=True), centred on x (or y)."""
    bpy.ops.object.text_add(location=(x, y, z), rotation=(math.pi / 2, 0, math.pi / 2 if side else 0))
    o = bpy.context.active_object
    o.data.body = s
    o.data.align_x = 'CENTER'; o.data.align_y = 'CENTER'
    o.data.size = size
    o.data.extrude = 0.012
    return dv.finish(o, colour, ink=False)


def sign(s, x, y, z, w, h, back, ink='#ffffff', size=None):
    """A board on the front wall with a word on it."""
    block(x - w / 2, y - 0.07, x + w / 2, y, z - h / 2, z + h / 2, back)
    word(s, x, y - 0.085, z, size or h * 0.62, ink)


def fwin(x, y, z, w=0.5, h=0.55, colour=GLASS):
    """A window on the front wall, centred on (x, z)."""
    block(x - w / 2 - 0.05, y - 0.03, x + w / 2 + 0.05, y, z - h / 2 - 0.05, z + h / 2 + 0.05, WHITE, bevel=0)
    block(x - w / 2, y - 0.05, x + w / 2, y, z - h / 2, z + h / 2, colour, bevel=0, ink=False)


def swin(x, y, z, w=0.5, h=0.55, colour=GLASS):
    """A window on the right wall, centred on (y, z)."""
    block(x, y - w / 2 - 0.05, x + 0.03, y + w / 2 + 0.05, z - h / 2 - 0.05, z + h / 2 + 0.05, WHITE, bevel=0)
    block(x, y - w / 2, x + 0.05, y + w / 2, z - h / 2, z + h / 2, colour, bevel=0, ink=False)


def fdoor(x, y, w=0.5, h=0.9, colour=DOOR, z=0.0):
    block(x - w / 2, y - 0.05, x + w / 2, y, z, z + h, colour, bevel=0)
    ball(0.035, (x + w / 2 - 0.1, y - 0.07, z + h * 0.48), '#f2d27a', ink=False)


def steps(x, y, w, n=2):
    for i in range(n):
        block(x - w / 2 - 0.1 * i, y - 0.18 * (i + 1), x + w / 2 + 0.1 * i, y, 0, 0.09 * (n - i), '#d8d1bd', bevel=0)


def tree_at(x, y, s=1.0, leaf='#3f9550', leaf2='#58b56a'):
    cyl(0.09 * s, 0.6 * s, (x, y, 0), '#7a5536', r2=0.07 * s)
    ball(0.42 * s, (x, y, 0.85 * s), leaf)
    ball(0.3 * s, (x + 0.2 * s, y - 0.12 * s, 1.12 * s), leaf2)
    ball(0.26 * s, (x - 0.22 * s, y - 0.1 * s, 0.7 * s), leaf2)


# ---- houses and shops (plots of 3 x 3) -----------------------------------------------------------
def house(wall, roof, kind=0, door=DOOR):
    def build():
        if kind == 2:                                       # two floors, roof on four sides
            block(0.45, 0.5, 2.55, 2.5, 0, 2.3, wall)
            hip(0.45, 0.5, 2.55, 2.5, 2.3, 0.85, roof)
            fdoor(1.0, 0.5, colour=door)
            for x in (1.9,): fwin(x, 0.5, 0.65)
            for x in (1.0, 1.9): fwin(x, 0.5, 1.65)
            for y in (1.0, 1.9): swin(2.55, y, 0.65); swin(2.55, y, 1.65)
        elif kind == 1:                                     # an L shape
            block(0.35, 0.9, 2.65, 2.6, 0, 1.5, wall)
            gable(0.35, 0.9, 2.65, 2.6, 1.5, 0.9, roof)
            block(1.55, 0.35, 2.65, 1.2, 0, 1.5, wall)
            hip(1.55, 0.35, 2.65, 1.2, 1.5, 0.7, roof)
            fdoor(0.95, 0.9, colour=door); fwin(2.1, 0.35, 0.8, 0.55, 0.5)
            swin(2.65, 1.9, 0.8); swin(2.65, 0.8, 0.8, w=0.4)
        else:                                               # a simple house with a chimney
            block(0.4, 0.55, 2.6, 2.5, 0, 1.55, wall)
            gable(0.4, 0.55, 2.6, 2.5, 1.55, 1.0, roof)
            block(1.95, 1.75, 2.25, 2.05, 1.8, 2.75, '#b5553c')
            fdoor(1.5, 0.55, colour=door); fwin(0.9, 0.55, 0.85); fwin(2.1, 0.55, 0.85)
            swin(2.6, 1.1, 0.85); swin(2.6, 1.95, 0.85)
        steps(1.5 if kind == 0 else 1.0 if kind == 2 else 0.95, 0.55 if kind == 0 else 0.5 if kind == 2 else 0.9, 0.6, 1)
        block(0.05, 0.05, 0.12, 2.95, 0, 0.32, WHITE, bevel=0)             # a low fence on the left
        for x in (0.2, 0.75): ball(0.17, (x, 0.3, 0.14), '#4aa55c')
    return build


def home():
    """The detective's own house: blue roof, a letter box and a flag with a star."""
    block(0.4, 0.55, 2.6, 2.5, 0, 1.6, '#fff1d6')
    gable(0.4, 0.55, 2.6, 2.5, 1.6, 1.05, '#3f7fd6')
    block(1.95, 1.75, 2.25, 2.05, 1.8, 2.85, '#b5553c')
    fdoor(1.5, 0.55, colour='#c0392b'); fwin(0.9, 0.55, 0.9); fwin(2.1, 0.55, 0.9)
    swin(2.6, 1.1, 0.9); swin(2.6, 1.95, 0.9)
    ball(0.16, (1.5, 0.52, 1.95), '#f2c230')                               # the round window under the roof
    steps(1.5, 0.55, 0.6, 1)
    cyl(0.03, 0.45, (0.3, 0.2, 0), GREY); block(0.18, 0.1, 0.42, 0.3, 0.45, 0.62, '#c0392b')   # letter box
    cyl(0.025, 3.3, (2.85, 0.25, 0), GREY)
    block(2.87, 0.23, 3.45, 0.27, 2.85, 3.25, '#f2c230', bevel=0)
    for x in (0.25, 0.8): ball(0.18, (x, 0.75, 0.15), '#e9779c')


def store(text, wall, board, shade_, extra=None, floors=1, ink='#ffffff'):
    def build():
        h = 1.55 + (floors - 1) * 1.0
        block(0.3, 0.5, 2.7, 2.6, 0, h, wall)
        block(0.22, 0.42, 2.78, 2.68, h, h + 0.14, shade_)                  # the edge of the flat roof
        sign(text, 1.5, 0.5, 1.33, 2.2, 0.36, board, ink=ink, size=0.24 if len(text) > 8 else 0.27)
        awning(0.35, 2.65, 0.5, 1.12, shade_)
        fdoor(2.15, 0.5, w=0.55, h=0.85)
        block(0.5, 0.45, 1.7, 0.5, 0.25, 0.82, GLASS, bevel=0)             # the shop window
        if floors > 1:
            for x in (0.9, 2.1): fwin(x, 0.5, h - 0.45)
            for y in (1.1, 2.0): swin(2.7, y, h - 0.45)
        swin(2.7, 1.55, 0.7, w=0.8)
        if extra: extra()
    return build


def crates():
    for i, c in enumerate(('#e0624a', '#f2c230', '#6cc070')):
        block(0.45 + i * 0.42, 0.05, 0.8 + i * 0.42, 0.35, 0, 0.22, '#c99a62')
        for k in range(2): ball(0.09, (0.55 + i * 0.42 + k * 0.14, 0.2, 0.26), c, ink=False)


def flowers():
    for i, c in enumerate(('#e9779c', '#f2c230', '#e0624a', '#8e5bb5')):
        cyl(0.11, 0.2, (0.5 + i * 0.36, 0.22, 0), '#c97a4e', r2=0.14)
        ball(0.15, (0.5 + i * 0.36, 0.22, 0.32), c)


def tables():
    for x in (0.6, 1.3):
        cyl(0.03, 0.34, (x, 0.2, 0), GREY); cyl(0.2, 0.04, (x, 0.2, 0.34), WHITE)


# ---- public buildings -----------------------------------------------------------------------------
def school():                                               # 7 x 5
    block(0.3, 1.0, 6.7, 4.6, 0, 2.3, '#ffe7ad')
    block(0.2, 0.9, 6.8, 4.7, 2.3, 2.5, '#d9743a')
    block(2.7, 0.6, 4.3, 4.6, 0, 3.2, '#fff0c4')
    gable(2.7, 0.6, 4.3, 2.2, 3.2, 0.8, '#d9743a')
    cyl(0.3, 0.05, (3.5, 0.57, 2.75), WHITE, rot=(math.pi / 2, 0, 0))
    sign('SCHOOL', 3.5, 0.6, 2.05, 1.4, 0.34, '#2f5d9a')
    fdoor(3.25, 0.6, 0.45, 1.0, '#7a4a2a'); fdoor(3.75, 0.6, 0.45, 1.0, '#7a4a2a')
    steps(3.5, 0.6, 1.2, 2)
    for x in (0.8, 1.5, 2.2, 4.8, 5.5, 6.2):
        fwin(x, 1.0, 0.7, 0.42, 0.5); fwin(x, 1.0, 1.65, 0.42, 0.5)
    for y in (1.8, 2.8, 3.8): swin(6.7, y, 0.7); swin(6.7, y, 1.65)
    cyl(0.03, 3.6, (6.2, 0.35, 0), GREY)
    block(6.22, 0.33, 6.95, 0.37, 3.1, 3.58, '#da251d', bevel=0)
    ball(0.1, (6.58, 0.3, 3.34), '#ffde00', squash=(1, 0.2, 1), ink=False)
    tree_at(0.7, 0.45, 0.9); tree_at(1.9, 0.45, 0.8)


def museum():                                               # 6 x 5
    block(0.2, 0.3, 5.8, 4.8, 0, 0.3, '#d8d1bd')
    block(0.6, 1.3, 5.4, 4.6, 0.3, 2.6, '#efe9da')
    block(0.4, 0.7, 5.6, 4.7, 2.6, 2.85, '#ddd5c0')
    solid([(0.4, 0.7, 2.85), (5.6, 0.7, 2.85), (3.0, 0.7, 3.9), (0.4, 1.6, 2.85), (5.6, 1.6, 2.85), (3.0, 1.6, 3.9)],
          [(0, 1, 2), (3, 5, 4), (0, 2, 5, 3), (1, 4, 5, 2), (0, 3, 4, 1)], '#f7f2e4')
    ball(0.22, (3.0, 0.68, 3.2), '#d9b65a', squash=(1, 0.25, 1))
    for i in range(6): cyl(0.16, 2.3, (0.8 + i * 0.88, 0.95, 0.3), '#fbf8ef')
    sign('MUSEUM', 3.0, 0.7, 2.72, 1.9, 0.26, '#7a5a2a', size=0.2)
    fdoor(3.0, 1.3, 0.8, 1.3, '#5a4630', z=0.3)
    steps(3.0, 0.3, 2.2, 2)
    for y in (2.2, 3.2, 4.0): swin(5.4, y, 1.5, h=0.9)


def civic(w, d, floors, wall, trim, text, board, extra=None, glass=GLASS, size=None):
    def build():
        h = 0.35 + floors * 1.0
        block(0.35, 0.6, w - 0.35, d - 0.3, 0, h, wall)
        block(0.25, 0.5, w - 0.25, d - 0.2, h, h + 0.16, trim)
        sign(text, w / 2, 0.6, h - 0.28, min(w - 1.0, 0.3 * len(text) + 0.5), 0.36, board, size=size or 0.25)
        fdoor(w / 2 - 0.26, 0.6, 0.5, 0.95, DARK); fdoor(w / 2 + 0.26, 0.6, 0.5, 0.95, DARK)
        steps(w / 2, 0.6, 1.3, 1)
        n = int((w - 1.6) / 0.85)
        for f in range(floors):
            for i in range(n):
                x = 0.8 + i * (w - 1.6) / max(1, n - 1) if n > 1 else w / 2
                if f == 0 and abs(x - w / 2) < 0.85: continue
                if f == floors - 1 and abs(x - w / 2) < 0.2 * len(text) + 0.2: continue
                fwin(x, 0.6, 0.72 + f * 1.0, 0.42, 0.5, glass)
            for k in range(int((d - 1.4) / 0.9)): swin(w - 0.35, 1.15 + k * 0.9, 0.72 + f * 1.0, 0.45, 0.5, glass)
        if extra: extra(w, d, h)
    return build


def cross(w, d, h):
    block(w - 1.0, 0.52, w - 0.6, 0.6, h - 0.75, h - 0.6, '#d9342b', bevel=0)
    block(w - 0.875, 0.52, w - 0.725, 0.6, h - 0.87, h - 0.48, '#d9342b', bevel=0)
    block(0.5, 0.05, 1.4, 0.5, 0, 0.5, WHITE); block(0.5, 0.0, 1.4, 0.06, 0.2, 0.32, '#d9342b', bevel=0)   # an ambulance


def lamp_blue(w, d, h):
    cyl(0.03, 1.5, (0.2, 0.3, 0), DARK); ball(0.13, (0.2, 0.3, 1.55), '#3f7fd6')
    block(w - 1.5, 0.05, w - 0.5, 0.5, 0.1, 0.45, WHITE); block(w - 1.3, 0.1, w - 0.75, 0.45, 0.45, 0.72, '#9fd0ea')
    block(w - 1.1, 0.2, w - 0.95, 0.35, 0.72, 0.8, '#3f7fd6', bevel=0)


def letterbox(w, d, h):
    cyl(0.16, 0.7, (0.6, 0.3, 0), '#d9342b'); ball(0.16, (0.6, 0.3, 0.7), '#d9342b')


def books(w, d, h):
    tree_at(0.5, 0.35, 0.8); block(w - 1.3, 0.15, w - 0.5, 0.42, 0, 0.12, '#8a623f'); block(w - 1.3, 0.15, w - 1.24, 0.42, 0.12, 0.4, '#8a623f')


def cinema():                                               # 5 x 4
    block(0.4, 0.8, 4.6, 3.7, 0, 2.6, '#7a3350')
    block(0.3, 0.7, 4.7, 3.8, 2.6, 2.78, '#5a2038')
    block(0.6, 0.3, 4.4, 0.85, 1.55, 2.25, '#f6e7c8')
    word('CINEMA', 2.5, 0.28, 1.9, 0.42, '#b9273f')
    for i in range(9):
        ball(0.055, (0.8 + i * 0.425, 0.28, 2.17), '#ffd24d', ink=False); ball(0.055, (0.8 + i * 0.425, 0.28, 1.63), '#ffd24d', ink=False)
    fdoor(2.2, 0.8, 0.5, 1.0, '#2f0f1e'); fdoor(2.8, 0.8, 0.5, 1.0, '#2f0f1e')
    for x, c in ((1.0, '#3f7fd6'), (4.0, '#e7a43a')):
        block(x - 0.3, 0.74, x + 0.3, 0.8, 0.35, 1.25, c, bevel=0)
        ball(0.14, (x, 0.72, 0.8), WHITE, squash=(1, 0.2, 1), ink=False)
    for y in (1.6, 2.6): swin(4.6, y, 1.9, h=0.6, colour='#f6e7c8')
    steps(2.5, 0.8, 1.4, 1)


def restaurant():                                           # 4 x 4
    block(0.4, 1.0, 3.6, 3.6, 0, 1.9, '#fff1d6')
    hip(0.4, 1.0, 3.6, 3.6, 1.9, 0.9, '#3f8f5a', top=0.6)
    sign('RESTAURANT', 2.0, 1.0, 1.58, 2.7, 0.34, '#3f8f5a', size=0.23)
    awning(0.5, 3.5, 1.0, 1.36, '#6cc08a', out=0.6)
    fdoor(2.0, 1.0, 0.6, 0.95, '#7a4a2a'); fwin(1.0, 1.0, 0.7, 0.7, 0.6); fwin(3.0, 1.0, 0.7, 0.7, 0.6)
    swin(3.6, 1.8, 0.8, 0.8, 0.6); swin(3.6, 2.9, 0.8, 0.8, 0.6)
    for x in (0.8, 1.9, 3.1):
        cyl(0.03, 0.36, (x, 0.35, 0), GREY); cyl(0.24, 0.04, (x, 0.35, 0.36), WHITE)
        cyl(0.02, 0.75, (x, 0.35, 0.4), GREY); cyl(0.42, 0.22, (x, 0.35, 1.05), '#e0624a', r2=0.03)


def terminal():                                             # 8 x 4
    block(0.4, 0.8, 7.0, 3.6, 0, 1.5, '#e8f1f8')
    solid([(0.3, 0.6, 1.5), (7.1, 0.6, 1.5), (7.1, 3.7, 1.5), (0.3, 3.7, 1.5), (0.3, 0.6, 1.75), (7.1, 0.6, 1.75), (7.1, 3.7, 2.3), (0.3, 3.7, 2.3)],
          [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7), (0, 3, 2, 1)], '#5d8fb5')
    block(0.7, 0.75, 6.7, 0.8, 0.3, 1.2, '#8fc6e6', bevel=0)
    for i in range(7): block(0.68 + i * 1.0, 0.72, 0.74 + i * 1.0, 0.8, 0.3, 1.2, WHITE, bevel=0)
    sign('AIRPORT', 3.7, 0.6, 1.62, 2.0, 0.34, '#2a6a9a')
    fdoor(3.7, 0.8, 0.9, 0.9, '#4a6f8f')
    cyl(0.28, 3.2, (7.45, 2.9, 0), '#dfe6ee'); cyl(0.5, 0.5, (7.45, 2.9, 3.2), '#9fd0ea', r2=0.42)
    cyl(0.55, 0.1, (7.45, 2.9, 3.7), WHITE); cyl(0.02, 0.5, (7.45, 2.9, 3.8), '#d9342b')


def plane():                                                # 5 x 4, nose to the right
    seg((0.5, 2.0, 0.75), (4.2, 2.0, 0.75), 0.36, WHITE)
    ball(0.36, (4.2, 2.0, 0.75), WHITE, squash=(1.5, 1, 1)); ball(0.36, (0.5, 2.0, 0.75), WHITE, squash=(1.2, 1, 1))
    block(4.25, 1.78, 4.5, 2.22, 0.78, 0.95, '#3c5f7a', bevel=0.04)
    solid([(1.9, 2.0, 0.6), (2.9, 2.0, 0.6), (2.3, 0.2, 0.7), (1.8, 0.2, 0.7), (1.9, 2.0, 0.7), (2.9, 2.0, 0.7), (2.3, 0.2, 0.76), (1.8, 0.2, 0.76)],
          [(0, 1, 2, 3), (4, 7, 6, 5), (0, 3, 7, 4), (1, 5, 6, 2), (3, 2, 6, 7)], '#e0624a')
    solid([(1.9, 2.0, 0.6), (2.9, 2.0, 0.6), (2.3, 3.8, 0.7), (1.8, 3.8, 0.7), (1.9, 2.0, 0.7), (2.9, 2.0, 0.7), (2.3, 3.8, 0.76), (1.8, 3.8, 0.76)],
          [(0, 3, 2, 1), (4, 5, 6, 7), (0, 4, 7, 3), (1, 2, 6, 5), (3, 7, 6, 2)], '#e0624a')
    solid([(0.3, 1.97, 0.9), (1.1, 1.97, 0.9), (0.55, 1.97, 1.9), (0.25, 1.97, 1.9), (0.3, 2.03, 0.9), (1.1, 2.03, 0.9), (0.55, 2.03, 1.9), (0.25, 2.03, 1.9)],
          [(0, 1, 2, 3), (4, 7, 6, 5), (0, 3, 7, 4), (1, 5, 6, 2), (3, 2, 6, 7), (0, 4, 5, 1)], '#e0624a')
    block(0.3, 1.3, 0.8, 2.7, 0.8, 0.86, '#e0624a')
    for x in (1.2, 1.7, 2.2, 2.7, 3.2, 3.7): ball(0.07, (x, 1.66, 0.85), '#3c5f7a', ink=False)
    for x, y in ((3.6, 2.0), (2.2, 1.6), (2.2, 2.4)):
        cyl(0.03, 0.4, (x, y, 0.05), GREY); cyl(0.13, 0.08, (x, y, 0.13), DARK, rot=(math.pi / 2, 0, 0))
    for y in (1.0, 3.0): seg((1.9, y, 0.5), (2.6, y, 0.5), 0.16, GREY)


def tower(wall, glass, floors):
    def build():
        h = floors * 0.85 + 0.3
        block(0.4, 0.5, 2.6, 2.6, 0, h, wall)
        block(0.3, 0.4, 2.7, 2.7, h, h + 0.15, DARK)
        block(1.0, 1.2, 1.9, 2.0, h + 0.15, h + 0.6, GREY)
        fdoor(1.5, 0.5, 0.6, 0.85, DARK)
        for f in range(floors):
            z = 0.75 + f * 0.85
            for x in (0.8, 1.5, 2.2):
                if f == 0 and x == 1.5: continue
                fwin(x, 0.5, z, 0.42, 0.45, glass)
            for y in (1.0, 1.6, 2.2): swin(2.6, y, z, 0.38, 0.45, glass)
    return build


# ---- the fun park, the market, the square ----------------------------------------------------------
def wheel(phase):
    def build():                                            # 4 x 2, the wheel faces the front
        cx, cy, cz, R = 2.0, 1.0, 2.5, 1.9
        for dx in (-1.0, 1.0):
            seg((cx + dx, cy - 0.35, 0), (cx, cy - 0.35, cz), 0.07, GREY); seg((cx + dx, cy + 0.35, 0), (cx, cy + 0.35, cz), 0.07, GREY)
        seg((cx, cy - 0.4, cz), (cx, cy + 0.4, cz), 0.12, DARK)
        for y in (cy - 0.18, cy + 0.18): ring(R, 0.05, (cx, y, cz), '#e0624a', rot=(math.pi / 2, 0, 0))
        cols = ('#e0624a', '#3f7fd6', '#f2c230', '#6cc070', '#8e5bb5', '#f08aa8', '#ffffff', '#f0a820')
        for k in range(8):
            a = phase + k * math.pi / 4
            px, pz = cx + math.cos(a) * R, cz + math.sin(a) * R
            seg((cx, cy, cz), (px, cy, pz), 0.025, GREY, ink=False)
            block(px - 0.2, cy - 0.2, px + 0.2, cy + 0.2, pz - 0.42, pz - 0.08, cols[k], bevel=0.05)
            block(px - 0.22, cy - 0.22, px + 0.22, cy + 0.22, pz - 0.1, pz - 0.04, DARK, bevel=0)
        block(0.6, 0.3, 3.4, 1.7, 0, 0.12, '#d8d1bd')
    return build


def tent():                                                 # 3 x 3
    cyl(1.2, 1.0, (1.5, 1.5, 0), '#fff6e0', verts=12)
    cyl(1.35, 1.2, (1.5, 1.5, 1.0), '#e0624a', r2=0.05, verts=12)
    for k in range(6):
        a = k * math.pi / 3
        seg((1.5 + math.cos(a) * 1.21, 1.5 + math.sin(a) * 1.21, 0), (1.5 + math.cos(a) * 1.21, 1.5 + math.sin(a) * 1.21, 1.0), 0.05, '#e0624a', ink=False)
    block(1.25, 0.25, 1.75, 0.34, 0, 0.75, '#7a2a1c', bevel=0)
    cyl(0.02, 0.5, (1.5, 1.5, 2.2), GREY)
    solid([(1.5, 1.5, 2.7), (1.5, 1.5, 2.45), (1.95, 1.5, 2.57)], [(0, 1, 2)], '#f2c230')


def carousel():                                             # 3 x 3
    cyl(1.25, 0.15, (1.5, 1.5, 0), '#e9779c')
    cyl(0.12, 1.4, (1.5, 1.5, 0.15), '#f2c230')
    cyl(1.35, 0.7, (1.5, 1.5, 1.5), '#3f7fd6', r2=0.08, verts=10)
    cyl(1.35, 0.12, (1.5, 1.5, 1.42), WHITE, verts=10)
    for k in range(6):
        a = k * math.pi / 3 + 0.3
        x, y = 1.5 + math.cos(a) * 0.9, 1.5 + math.sin(a) * 0.9
        cyl(0.025, 1.3, (x, y, 0.15), '#f2c230')
        block(x - 0.18, y - 0.08, x + 0.18, y + 0.08, 0.45, 0.68, ('#ffffff', '#f2c230', '#e0624a')[k % 3], bevel=0.04)
        block(x + 0.1, y - 0.06, x + 0.24, y + 0.06, 0.62, 0.86, ('#ffffff', '#f2c230', '#e0624a')[k % 3], bevel=0.04)


def gate(text, colour, w=3):
    def build():                                            # w x 1
        for x in (0.25, w - 0.25): block(x - 0.14, 0.36, x + 0.14, 0.64, 0, 1.5, colour)
        block(0.05, 0.4, w - 0.05, 0.6, 1.5, 2.0, colour)
        word(text, w / 2, 0.385, 1.75, 0.3, '#ffffff')
        for x, c in ((0.25, '#e0624a'), (w - 0.25, '#f2c230')): seg((x, 0.5, 2.0), (x, 0.5, 2.5), 0.01, GREY, ink=False); ball(0.2, (x, 0.5, 2.7), c, squash=(1, 1, 1.2))
    return build


def stall(roof, goods):
    def build():                                            # 2 x 2
        for x in (0.25, 1.75):
            for y in (0.3, 1.5): cyl(0.04, 1.3, (x, y, 0), '#7a5a34')
        solid([(0.1, 0.1, 1.2), (1.9, 0.1, 1.2), (1.9, 1.7, 1.55), (0.1, 1.7, 1.55), (0.1, 0.1, 1.27), (1.9, 0.1, 1.27), (1.9, 1.7, 1.62), (0.1, 1.7, 1.62)],
              [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 6, 7), (0, 3, 2, 1)], roof)
        block(0.25, 0.3, 1.75, 0.95, 0, 0.5, '#c99a62')
        for i in range(5):
            for j in range(2): ball(0.11, (0.42 + i * 0.29, 0.45 + j * 0.3, 0.58), goods[(i + j) % len(goods)], ink=False)
    return build


def fountain():                                             # 3 x 3
    cyl(1.3, 0.3, (1.5, 1.5, 0), '#d8d1bd'); cyl(1.15, 0.05, (1.5, 1.5, 0.3), '#7ec3e6', ink=False)
    cyl(0.18, 0.8, (1.5, 1.5, 0.3), '#d8d1bd'); cyl(0.55, 0.12, (1.5, 1.5, 1.1), '#d8d1bd', r2=0.4)
    cyl(0.48, 0.03, (1.5, 1.5, 1.22), '#7ec3e6', ink=False); ball(0.14, (1.5, 1.5, 1.42), '#bfe3f5')
    for k in range(6):
        a = k * math.pi / 3
        ball(0.07, (1.5 + math.cos(a) * 0.62, 1.5 + math.sin(a) * 0.62, 0.95), '#bfe3f5', ink=False)


def statue():                                               # 1 x 1
    block(0.2, 0.2, 0.8, 0.8, 0, 0.6, '#d8d1bd')
    cyl(0.14, 0.7, (0.5, 0.5, 0.6), '#c9a35a', r2=0.1); ball(0.15, (0.5, 0.5, 1.42), '#c9a35a')
    seg((0.5, 0.5, 1.1), (0.85, 0.42, 1.5), 0.04, '#c9a35a')


def lamp():
    cyl(0.035, 1.5, (0.5, 0.5, 0), DARK); ball(0.13, (0.5, 0.5, 1.56), '#fff2a8')


def bench():
    block(0.1, 0.35, 0.9, 0.62, 0.2, 0.26, '#cc9860'); block(0.1, 0.6, 0.9, 0.66, 0.26, 0.55, '#cc9860')
    for x in (0.18, 0.82): block(x - 0.03, 0.36, x + 0.03, 0.62, 0, 0.2, DARK, bevel=0)


def tree(s, leaf, leaf2):
    return lambda: tree_at(0.5, 0.5, s, leaf, leaf2)


def pine():
    cyl(0.08, 0.4, (0.5, 0.5, 0), '#7a5536')
    for i, (r, z) in enumerate(((0.5, 0.3), (0.4, 0.7), (0.28, 1.1))): cyl(r, 0.65, (0.5, 0.5, z), ('#2f7d4a', '#35894f', '#3f9550')[i], r2=0.02, verts=10)


def bush():
    ball(0.26, (0.4, 0.5, 0.2), '#4aa55c'); ball(0.2, (0.68, 0.45, 0.16), '#58b56a')
    for p in ((0.3, 0.32, 0.3), (0.55, 0.3, 0.3), (0.72, 0.34, 0.22)): ball(0.05, p, '#f08aa8', ink=False)


def goal():
    for x in (0.1, 1.9): cyl(0.035, 0.8, (x, 0.5, 0), WHITE)
    seg((0.1, 0.5, 0.8), (1.9, 0.5, 0.8), 0.035, WHITE)
    for x in (0.1, 1.9): seg((x, 0.5, 0.8), (x, 0.9, 0), 0.02, WHITE, ink=False)


# ---- things that drive: built round the middle of their lane, nose towards +X -----------------------
def car(colour, taxi=False):
    def build():
        block(-0.75, -0.34, 0.75, 0.34, 0.12, 0.42, colour, bevel=0.06)
        block(-0.4, -0.3, 0.3, 0.3, 0.42, 0.7, dv.mat('#cfeefb', 0.62, 0.8), bevel=0.06)
        block(-0.36, -0.31, 0.26, 0.31, 0.68, 0.73, colour, bevel=0.02)
        for x in (-0.45, 0.45):
            for y in (-0.34, 0.34): cyl(0.14, 0.1, (x, y, 0.14), DARK, rot=(math.pi / 2, 0, 0))
        for y in (-0.22, 0.22): ball(0.05, (0.75, y, 0.3), '#fff6c0', ink=False); ball(0.05, (-0.75, y, 0.3), '#d9342b', ink=False)
        if taxi: block(-0.15, -0.12, 0.1, 0.12, 0.73, 0.83, '#ffffff', bevel=0.02)
    return build


def bus():
    block(-1.3, -0.4, 1.3, 0.4, 0.14, 1.0, '#f0a820', bevel=0.07)
    block(-1.15, -0.41, 1.0, 0.41, 0.55, 0.88, dv.mat('#cfeefb', 0.62, 0.8), bevel=0)
    block(1.28, -0.34, 1.31, 0.34, 0.5, 0.9, dv.mat('#cfeefb', 0.62, 0.8), bevel=0)
    for x in (-0.8, 0.8):
        for y in (-0.4, 0.4): cyl(0.17, 0.1, (x, y, 0.17), DARK, rot=(math.pi / 2, 0, 0))
    for y in (-0.26, 0.26): ball(0.05, (1.3, y, 0.3), '#fff6c0', ink=False); ball(0.05, (-1.3, y, 0.3), '#d9342b', ink=False)


def motorbike(colour, shirt):
    def build():
        for x in (-0.3, 0.3): cyl(0.13, 0.07, (x, 0, 0.13), DARK, rot=(math.pi / 2, 0, 0))
        block(-0.3, -0.07, 0.25, 0.07, 0.18, 0.36, colour, bevel=0.04)
        seg((0.25, 0, 0.3), (0.32, 0, 0.6), 0.03, DARK); seg((0.32, -0.16, 0.6), (0.32, 0.16, 0.6), 0.02, DARK)
        block(-0.16, -0.11, 0.06, 0.11, 0.36, 0.74, shirt, bevel=0.05)
        ball(0.12, (0.0, 0, 0.86), '#f2c9a0'); ball(0.13, (-0.01, 0, 0.9), colour, squash=(1, 1, 0.75))
        seg((0.02, -0.1, 0.66), (0.3, -0.15, 0.6), 0.03, shirt, ink=False); seg((0.02, 0.1, 0.66), (0.3, 0.15, 0.6), 0.03, shirt, ink=False)
    return build


def turned(build):
    """The same thing driving the other way (nose towards -X)."""
    def go():
        build()
        for o in bpy.context.scene.objects:
            if o.type in ('MESH', 'FONT') and o.parent is None:
                o.matrix_world = __import__('mathutils').Matrix.Rotation(math.pi, 4, 'Z') @ o.matrix_world
    return go


# name: (build, w, d).  w = d = 0 marks a thing that drives: its picture hangs on the middle of the thing.
H = house
BUILD = {
    'home': (home, 3, 3),
    'house1': (H('#fbeccb', '#d9553f'), 3, 3), 'house2': (H('#e8f1f8', '#5d7fa8'), 3, 3), 'house3': (H('#ffe9d2', '#8a6a4a', 1), 3, 3),
    'house4': (H('#f6dfe6', '#a34a6a', 1), 3, 3), 'house5': (H('#fff6d6', '#3f8f6a', 2), 3, 3), 'house6': (H('#e6efd8', '#c9743a', 2), 3, 3),
    'grocery': (store('GROCERY', '#fff1d6', '#e0624a', '#e0624a', crates), 3, 3),
    'bakery': (store('BAKERY', '#ffe9c2', '#b9742a', '#e7a43a'), 3, 3),
    'bookshop': (store('BOOKSHOP', '#e3ecf7', '#2f5d9a', '#3f7fd6', floors=2), 3, 3),
    'cafe': (store('CAFE', '#efe2cf', '#6b4a2f', '#8a623f', tables), 3, 3),
    'pharmacy': (store('PHARMACY', '#eef7ee', '#2f8f5a', '#6cc08a'), 3, 3),
    'flowers': (store('FLOWERS', '#fde6ee', '#c94f7c', '#e9779c', flowers), 3, 3),
    'toyshop': (store('TOY SHOP', '#ffe0ea', '#c94f7c', '#f2c230', floors=2), 3, 3),
    'icecream': (store('ICE CREAM', '#e6f6fb', '#3aa0c4', '#f08aa8'), 3, 3),
    'school': (school, 7, 5), 'museum': (museum, 6, 5), 'cinema': (cinema, 5, 4), 'restaurant': (restaurant, 4, 4),
    'library': (civic(5, 4, 2, '#f1e3c8', '#8a5a34', 'LIBRARY', '#7a4a2a', books), 5, 4),
    'police': (civic(4, 4, 2, '#dfe8f4', '#2f4a7a', 'POLICE', '#2f4a7a', lamp_blue), 4, 4),
    'hospital': (civic(5, 4, 3, '#ffffff', '#c7d3df', 'HOSPITAL', '#d9342b', cross), 5, 4),
    'post': (civic(4, 3, 1, '#fff1d6', '#d9342b', 'POST OFFICE', '#d9342b', letterbox, size=0.2), 4, 3),
    'supermarket': (civic(6, 4, 1, '#eef3f7', '#3f8f5a', 'SUPERMARKET', '#3f8f5a', size=0.24), 6, 4),
    'terminal': (terminal, 8, 4), 'plane': (plane, 5, 4),
    'flats1': (tower('#f3d9c2', GLASS, 4), 3, 3), 'flats2': (tower('#d6e3ee', GLASS, 5), 3, 3), 'office': (tower('#9fc4dc', '#e8f6ff', 7), 3, 3),
    'wheel0': (wheel(0), 4, 2), 'wheel1': (wheel(math.pi / 16), 4, 2), 'wheel2': (wheel(math.pi / 8), 4, 2), 'wheel3': (wheel(3 * math.pi / 16), 4, 2),
    'tent': (tent, 3, 3), 'carousel': (carousel, 3, 3), 'parkgate': (gate('FUN PARK', '#3f8f6a'), 3, 1), 'marketgate': (gate('MARKET', '#e7a43a'), 3, 1),
    'stall1': (stall('#e0624a', ('#f2c230', '#e7a43a')), 2, 2), 'stall2': (stall('#3f8f6a', ('#e0624a', '#b93a37')), 2, 2), 'stall3': (stall('#3f7fd6', ('#7cc46a', '#f2c230')), 2, 2),
    'fountain': (fountain, 3, 3), 'statue': (statue, 1, 1), 'lamp': (lamp, 1, 1), 'bench': (bench, 1, 1), 'goal': (goal, 2, 1),
    'tree1': (tree(1.0, '#3f9550', '#58b56a'), 1, 1), 'tree2': (tree(1.25, '#4aa55c', '#7cc46a'), 1, 1), 'pine': (pine, 1, 1), 'bush': (bush, 1, 1),
}
for name, build in (('car_red', car('#e0624a')), ('car_blue', car('#3f7fd6')), ('car_white', car('#f4f4f0')), ('car_green', car('#6cc070')),
                    ('taxi', car('#f2c230', True)), ('bus', bus), ('bike_red', motorbike('#d9342b', '#3f7fd6')), ('bike_blue', motorbike('#3f7fd6', '#f4f4f0'))):
    BUILD[name + '_a'] = (build, 0, 0)                     # driving towards +X: down and to the right on the map
    BUILD[name + '_b'] = (turned(build), 0, 0)             # driving towards -X: up and to the left


# ---- render ---------------------------------------------------------------------------------------
def render(name):
    build, w, d = BUILD[name]
    sc, dv.INK = dv.reset()
    for ls in sc.view_layers[0].freestyle_settings.linesets:      # a thinner outline than the props in the rooms: buildings are small
        if ls.linestyle: ls.linestyle.thickness = 3.2
    build()
    pts = np.array([o.matrix_world @ v.co for o in sc.objects if o.type == 'MESH' for v in o.data.vertices])
    lo, hi = pts.min(0), pts.max(0)
    c = (lo + hi) / 2
    a = math.radians(30)
    f = np.array([-math.cos(a) / math.sqrt(2), math.cos(a) / math.sqrt(2), -math.sin(a)])       # the way the camera looks
    right = np.array([1, 1, 0]) / math.sqrt(2)
    up = np.cross(right, f)
    rel = pts - c
    need = 2 * max(np.abs(rel @ right).max(), np.abs(rel @ up).max()) + 0.6
    S = UNIT * SUPER
    R = int(math.ceil(need * S / 2) * 2)
    sc.render.resolution_x = sc.render.resolution_y = R
    cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = R / S
    o = bpy.data.objects.new('cam', cam); sc.collection.objects.link(o); sc.camera = o
    o.location = tuple(c - f * 60); o.rotation_euler = (math.radians(60), 0, math.radians(45))
    cam.clip_end = 200
    path = os.path.join(tempfile.gettempdir(), 'city-' + name + '.png')
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)
    im = Image.open(path).convert('RGBA')
    l, t, r, b = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    l -= l % SUPER; t -= t % SUPER
    im = im.crop((l, t, r, b))
    anchor = np.array([0, d, 0]) - c                        # the back corner of the plot (or the middle of a thing that drives)
    ax = (R / 2 + (anchor @ right) * S - l) / SUPER
    ay = (R / 2 - (anchor @ up) * S - t) / SUPER
    im = im.convert('RGBa').resize((math.ceil(im.width / SUPER), math.ceil(im.height / SUPER)), Image.LANCZOS).convert('RGBA')
    os.makedirs(OUT, exist_ok=True)
    im.quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(os.path.join(OUT, name + '.png'), optimize=True)
    print('%-12s %dx%d' % (name, im.width, im.height), flush=True)
    return {'w': w, 'd': d, 'ax': round(ax, 1), 'ay': round(ay, 1), 'pw': im.width, 'ph': im.height}


if __name__ == '__main__':
    names = sys.argv[1:] or list(BUILD)
    listing = os.path.join(OUT, 'danh-sach.json')
    known = json.load(open(listing, encoding='utf-8')) if os.path.exists(listing) else {}
    for n in names:
        if n not in BUILD:
            sys.exit('unknown: ' + n + ' (known: ' + ', '.join(BUILD) + ')')
        known[n] = render(n)
    known = {k: known[k] for k in BUILD if k in known}
    json.dump(known, open(listing, 'w', encoding='utf-8'), indent=0)
    with open(os.path.join(OUT, 'danh-sach.js'), 'w', encoding='utf-8') as fh:
        fh.write('// Made by tools/blender/thanh-pho.py: the pictures of the city and where each one stands on its plot.\n')
        fh.write('// w, d: the plot in squares; ax, ay: the point of the picture at the back corner of the plot; pw, ph: its size.\n')
        fh.write('var TT = globalThis.TT = globalThis.TT || {};\nTT.cityArt = ' + json.dumps(known, separators=(',', ':')).replace('},', '},\n  ').replace('{"home"', '{\n  "home"') + ';\n')
