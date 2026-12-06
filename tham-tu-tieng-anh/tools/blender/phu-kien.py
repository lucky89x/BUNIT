"""Build the shop's things in Blender: hats, glasses, scarves, a cape, a backpack, and things to ride.

    python3 -I tools/blender/phu-kien.py [names...]        (needs: pip install bpy pillow numpy)

Each thing is seen from the five sides the detective pictures have (front, front-right, right, back-right,
back; the game mirrors them for the left), from a little above, in the cartoon style of do-vat.py. The
pictures are stacked in hinh-anh/phu-kien/<name>.png, one row per side, and hinh-anh/phu-kien/danh-sach.js
says where in a picture the thing is fixed to the detective.

Sizes are in "heads": one head is as wide as the detective's cap, 96 pixels of a cell of the detective
picture. Things to wear are fixed at the top of the head (0, 0, 0); the front is -Y. An invisible head and
body (they make holes, not pictures) hide what is behind them, so a scarf seen from the back shows only
its back. Things to ride stand on the ground under the detective's feet (0, 0, 0) and go towards -Y.
A thing to ride has two pictures per side: all of it (drawn under the detective) and the parts nearer than
the rider (drawn over).
"""
import importlib.util
import json
import math
import os
import sys
import tempfile

import bpy
import numpy as np
from mathutils import Vector
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
OUT = os.path.join(ROOT, 'hinh-anh', 'phu-kien')
spec = importlib.util.spec_from_file_location('dovat', os.path.join(HERE, 'do-vat.py'))
dv = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dv)

PX = 96                       # pixels per head in the finished picture (as in the detective's cells)
SS = 2                        # rendered this many times larger, then made smaller: smooth edges
DOWN = 14                     # degrees the camera looks down, like the detective pictures
# The five sides: the thing turns, the camera stays. The detective pictures turn less than 45 degrees in
# their three-quarter views, so things to wear do too.
YAW_WEAR = [0, 25, 90, 155, 180]
YAW_RIDE = [0, 40, 90, 140, 180]
WEAR_CELL = (300, 300, 150, 60)       # width, height, and where the top of the head is
RIDE_CELL = (300, 220, 150, 172)      # ... and where the feet are


# ---- helpers ------------------------------------------------------------------------------------
def hole(o):
    """Makes an object an invisible blocker: what is behind it does not show, and it shows nothing."""
    for c in list(o.users_collection):
        c.objects.unlink(o)
    bpy.context.scene.collection.objects.link(o)
    o.is_holdout = True
    return o


def body():
    """The detective's head and body, as blockers (heads; the top of the head at 0)."""
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(0, 0, -0.54), segments=32, ring_count=16)
    h = bpy.context.active_object; h.scale = (0.47, 0.44, 0.52); hole(h)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.16, depth=0.34, location=(0, 0, -1.05))
    hole(bpy.context.active_object)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0.01, -1.36))
    t = bpy.context.active_object; t.scale = (0.56, 0.32, 0.5)
    b = t.modifiers.new('round', 'BEVEL'); b.width = 0.1; b.segments = 3
    hole(t)


def cut_below(o, z):
    """Cuts off everything of o lower than z."""
    bpy.ops.mesh.primitive_cube_add(size=4, location=(0, 0, z - 2))
    c = bpy.context.active_object
    m = o.modifiers.new('cut', 'BOOLEAN'); m.object = c; m.operation = 'DIFFERENCE'
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.modifier_apply(modifier='cut')
    bpy.data.objects.remove(c)
    return o


def sheet(name, verts, faces, colour, thick=0.03):
    """A thin bent sheet (cloth): a mesh with some thickness."""
    o = dv.mesh(name, verts, faces, colour)
    s = o.modifiers.new('thick', 'SOLIDIFY'); s.thickness = thick
    return o


def strip(name, rows, colour, thick=0.03):
    """A sheet through rows of points: each row a list of (x, y, z), all rows the same length."""
    n = len(rows[0])
    verts = [p for row in rows for p in row]
    faces = [(r * n + i, r * n + i + 1, (r + 1) * n + i + 1, (r + 1) * n + i) for r in range(len(rows) - 1) for i in range(n - 1)]
    return sheet(name, verts, faces, colour, thick)


# ---- things to wear (heads; the top of the head at 0; the front is -Y) ---------------------------
def helmet():
    o = dv.ball(0.535, (0, 0, -0.49), '#e64a3c', squash=(1, 1.07, 1.0))
    cut_below(o, -0.47)
    dv.ring(0.53, 0.035, (0, 0, -0.47), '#f3f0ea')
    dv.ring(0.36, 0.022, (0, 0, -0.2), '#f3f0ea')
    dv.box((0.6, 0.26, 0.045), (0, -0.6, -0.43), '#2b2b33', bevel=0.02)


def conical():
    o = dv.cyl(0.8, 0.6, (0, 0, -0.38), '#e8cf8a', r2=0.0, verts=48)
    for z, r in ((-0.30, 0.69), (-0.18, 0.53), (-0.06, 0.37)):
        dv.ring(r, 0.008, (0, 0, z), '#b89a52')
    dv.ring(0.79, 0.022, (0, 0, -0.38), '#c9a95e')
    for s in (-1, 1):
        dv.seg((s * 0.42, -0.05, -0.40), (s * 0.28, -0.20, -1.0), 0.016, '#d8413a')
    dv.ball(0.05, (0, -0.24, -1.02), '#d8413a')


def beanie():
    o = dv.ball(0.54, (0, 0, -0.46), '#3b7dd8', squash=(1, 1.04, 1.08))
    cut_below(o, -0.42)
    dv.ring(0.53, 0.075, (0, 0, -0.42), '#f3f0ea')
    dv.ball(0.13, (0, 0, 0.16), '#f3f0ea')


def crown():
    gold, R, Z = '#f2c230', 0.4, -0.14
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=R, depth=0.16, location=(0, 0, Z))
    c = bpy.context.active_object
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
    for f in c.data.polygons:
        if abs(f.normal.z) > 0.9:
            f.select = True
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.delete(type='FACE'); bpy.ops.object.mode_set(mode='OBJECT')
    s = c.modifiers.new('thick', 'SOLIDIFY'); s.thickness = 0.03
    dv.finish(c, gold, smooth=True)
    for i in range(6):
        a = i / 6 * math.tau
        dv.cyl(0.15, 0.17, (R * math.sin(a), -R * math.cos(a), Z + 0.08), gold, r2=0.0, verts=4)
        dv.ball(0.035, (R * math.sin(a), -R * math.cos(a), Z + 0.26), gold)
    for i, col in enumerate(('#d8413a', '#3b7dd8', '#4caf50')):
        a = (i - 1) * 0.75
        dv.ball(0.045, ((R + 0.01) * math.sin(a), -(R + 0.01) * math.cos(a), Z), col, squash=(1, 0.6, 1))


def _glasses(lens, frame, r=0.105):
    y, z = -0.36, -0.66
    for s in (-1, 1):
        dv.ring(r, 0.018, (s * 0.165, y, z), frame, rot=(math.pi / 2, 0, 0))
        if lens:
            dv.cyl(r, 0.012, (s * 0.165, y, z), lens, rot=(math.pi / 2, 0, 0), ink=False)
        dv.seg((s * 0.27, y + 0.01, z + 0.02), (s * 0.44, 0.05, z + 0.05), 0.014, frame)
    dv.seg((-0.06, y, z + 0.02), (0.06, y, z + 0.02), 0.014, frame)


def sunglasses():
    _glasses('#20242c', '#20242c', r=0.11)


def glasses():
    _glasses(None, '#8a5a32', r=0.1)


def _collar(colour, r=0.2, z=-1.08, tube=0.07):
    dv.ring(r, tube, (0, 0, z), colour, rot=(0, 0, 0))


def redscarf():
    red = '#d8413a'
    _collar(red, 0.2, -1.15, 0.045)
    dv.ball(0.06, (0, -0.22, -1.18), red)
    strip('tail1', [[(-0.03, -0.24, -1.19), (0.03, -0.25, -1.19)], [(-0.10, -0.27, -1.42), (-0.03, -0.28, -1.44)]], red, 0.02)
    strip('tail2', [[(0.0, -0.24, -1.19), (0.06, -0.24, -1.19)], [(0.08, -0.27, -1.41), (0.15, -0.26, -1.39)]], red, 0.02)


def scarf():
    wool = '#f2c230'
    _collar(wool, 0.21, -1.14, 0.06)
    dv.box((0.16, 0.06, 0.34), (0.12, -0.25, -1.36), wool, bevel=0.03)
    dv.box((0.165, 0.065, 0.06), (0.12, -0.25, -1.40), '#d8413a', bevel=0.01)


def bowtie():
    red = '#d8413a'
    for s in (-1, 1):
        o = dv.cyl(0.085, 0.16, (s * 0.085, -0.25, -1.12), red, r2=0.02, rot=(0, -s * math.pi / 2, 0), verts=4)
    dv.ball(0.04, (0, -0.27, -1.12), red)


def cape():
    col, lining = '#6b3a8e', '#d8413a'
    rows = []
    for z, w, back in ((-1.06, 0.26, 0.10), (-1.25, 0.40, 0.23), (-1.6, 0.48, 0.30), (-1.95, 0.56, 0.34)):
        row = []
        for i in range(9):
            a = math.pi * i / 8                       # from the left shoulder round the back to the right
            row.append((-w * math.cos(a), back * math.sin(a) + 0.02, z))
        rows.append(row)
    strip('cape', rows, col, 0.035)
    dv.ring(0.22, 0.05, (0, 0.0, -1.06), col)
    dv.ball(0.05, (0, -0.22, -1.08), '#f2c230')


def backpack():
    col = '#d8413a'
    dv.box((0.44, 0.22, 0.5), (0, 0.30, -1.38), col, bevel=0.07)
    dv.box((0.34, 0.08, 0.2), (0, 0.43, -1.48), '#b8352f', bevel=0.04)
    dv.box((0.36, 0.1, 0.1), (0, 0.29, -1.13), '#f2c230', bevel=0.04)
    for s in (-1, 1):
        dv.seg((s * 0.17, 0.2, -1.14), (s * 0.2, -0.17, -1.14), 0.025, '#2b2b33')


# ---- things to ride (heads; the feet at 0; going towards -Y) ----------------------------------
FRONT, BACK = 'front', 'back'
PARTS = {}                   # object name -> FRONT / BACK, the parts that can come over the rider


def tag(o, part):
    PARTS[o.name] = part
    return o


def wheel(y, r, colour='#2b2b33', hub='#c9d0d8', tire=0.04, spokes=False):
    rot = (0, math.pi / 2, 0)
    w = [dv.ring(r - tire, tire, (0, y, r), colour, rot=rot)]
    w.append(dv.cyl(r * 0.22, 0.07, (0, y, r), hub, rot=rot))
    if spokes:
        for i in range(6):
            a = i / 6 * math.pi
            w.append(dv.seg((0, y + math.cos(a) * (r - tire), r + math.sin(a) * (r - tire)),
                            (0, y - math.cos(a) * (r - tire), r - math.sin(a) * (r - tire)), 0.006, hub, ink=False))
    return w


def skateboard():
    dv.box((0.36, 1.25, 0.05), (0, 0, 0.115), '#4caf50', bevel=0.06)
    dv.box((0.3, 1.0, 0.012), (0, 0, 0.143), '#2b2b33', bevel=0.0, ink=False)
    for y in (-0.42, 0.42):
        dv.box((0.22, 0.07, 0.04), (0, y, 0.075), '#c9d0d8', bevel=0.01)
        for x in (-0.14, 0.14):
            dv.cyl(0.05, 0.05, (x, y, 0.05), '#f2c230', rot=(0, math.pi / 2, 0))


def scooter():
    dv.box((0.26, 0.95, 0.05), (0, 0.12, 0.11), '#3b7dd8', bevel=0.03)
    dv.box((0.22, 0.8, 0.01), (0, 0.12, 0.138), '#2b2b33', bevel=0.0, ink=False)
    for o in wheel(-0.52, 0.1):
        tag(o, FRONT)
    wheel(0.66, 0.1)
    dv.seg((0, 0.58, 0.18), (0, 0.66, 0.12), 0.03, '#3b7dd8')
    tag(dv.seg((0, -0.52, 0.1), (0, -0.44, 0.95), 0.035, '#c9d0d8'), FRONT)
    tag(dv.seg((-0.3, -0.44, 0.95), (0.3, -0.44, 0.95), 0.03, '#c9d0d8'), FRONT)
    for s in (-1, 1):
        tag(dv.seg((s * 0.22, -0.44, 0.95), (s * 0.34, -0.44, 0.95), 0.045, '#2b2b33'), FRONT)


SEAT = (0, 0.12, 0.62)        # where the rider sits on the bicycle
CRANK = (0, -0.06, 0.27)      # the middle of the pedals
CRANK_R = 0.13


def bicycle():
    frame, r = '#3b7dd8', 0.29
    for o in wheel(-0.68, r, spokes=True):
        tag(o, FRONT)
    for o in wheel(0.62, r, spokes=True):
        tag(o, BACK)
    rear, front = (0, 0.62, r), (0, -0.68, r)
    head_lo, head_hi = (0, -0.52, 0.52), (0, -0.5, 0.74)
    seat_lo = (0, 0.08, 0.55)
    for p, q in ((CRANK, seat_lo), (CRANK, head_lo), (seat_lo, head_hi), (CRANK, rear), (seat_lo, rear)):
        dv.seg(p, q, 0.032, frame)
    tag(dv.seg(head_lo, head_hi, 0.04, frame), FRONT)
    tag(dv.seg(head_lo, front, 0.026, '#c9d0d8'), FRONT)
    tag(dv.seg(head_hi, (0, -0.45, 0.86), 0.025, '#c9d0d8'), FRONT)
    tag(dv.seg((-0.3, -0.45, 0.86), (0.3, -0.45, 0.86), 0.022, '#c9d0d8'), FRONT)
    for s in (-1, 1):
        tag(dv.seg((s * 0.22, -0.45, 0.86), (s * 0.33, -0.43, 0.86), 0.04, '#2b2b33'), FRONT)
    # a basket at the front, like the bicycles going to school
    b = tag(dv.box((0.42, 0.3, 0.24), (0, -0.78, 0.74), '#c9a25e', bevel=0.03), FRONT)
    tag(dv.box((0.34, 0.24, 0.02), (0, -0.78, 0.86), '#7a5a3a', bevel=0.0, ink=False), FRONT)
    dv.ball(0.11, (0, 0.13, 0.64), '#2b2b33', squash=(1.1, 1.6, 0.45))
    dv.seg((0, 0.10, 0.56), (0, 0.12, 0.62), 0.02, '#c9d0d8')
    dv.cyl(0.07, 0.06, CRANK, '#c9d0d8', rot=(0, math.pi / 2, 0))
    dv.box((0.08, 0.5, 0.025), (0, 0.29, 0.27), '#2b2b33', bevel=0.0)
    # a rack at the back
    tag(dv.box((0.2, 0.36, 0.025), (0, 0.5, 0.66), '#c9d0d8', bevel=0.01), BACK)


WEAR = {'helmet': helmet, 'conical': conical, 'beanie': beanie, 'crown': crown, 'sunglasses': sunglasses,
        'glasses': glasses, 'redscarf': redscarf, 'scarf': scarf, 'bowtie': bowtie, 'cape': cape, 'backpack': backpack}
RIDE = {'skateboard': skateboard, 'scooter': scooter, 'bicycle': bicycle}
# For each side (front, front-right, right, back-right, back): drawn over the detective ('over'), under
# ('under') or not at all (None).
LAYERS = {
    'hat': ['over'] * 5,
    'face': ['over', 'over', 'over', None, None],
    'neck': ['over'] * 5,
    'bowtie': ['over', 'over', 'over', None, None],
    'back': ['under', 'under', 'under', 'over', 'over'],
}
KIND = {'helmet': 'hat', 'conical': 'hat', 'beanie': 'hat', 'crown': 'hat', 'sunglasses': 'face', 'glasses': 'face',
        'redscarf': 'neck', 'scarf': 'neck', 'bowtie': 'bowtie', 'cape': 'back', 'backpack': 'back'}


# ---- render -------------------------------------------------------------------------------------
def camera(sc, cell):
    w, h, ox, oy = cell
    sc.render.resolution_x, sc.render.resolution_y = w * SS, h * SS
    cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = max(w, h) / PX
    o = bpy.data.objects.new('cam', cam); sc.collection.objects.link(o); sc.camera = o
    a = math.radians(DOWN)
    look = Vector((0, math.cos(a), -math.sin(a))); up = Vector((0, math.sin(a), math.cos(a)))
    # the point (0, 0, 0) must land on (ox, oy) of the picture: move the camera's middle away from it
    mid = Vector((0, 0, 0)) - up * ((h / 2 - oy) / PX) + Vector((1, 0, 0)) * ((w / 2 - ox) / PX)
    o.location = mid - look * 20
    o.rotation_euler = (math.pi / 2 - a, 0, 0)
    return o


def pixel(sc, cam, p):
    """Where the point p (after the turn) lands in the finished picture."""
    from bpy_extras.object_utils import world_to_camera_view
    v = world_to_camera_view(sc, cam, Vector(p))
    return (v.x * sc.render.resolution_x / SS, (1 - v.y) * sc.render.resolution_y / SS)


def shoot(sc, keep=None):
    """Renders; with keep, only the objects named in it show (the others are hidden)."""
    hidden = []
    if keep is not None:
        for o in sc.objects:
            if o.type == 'MESH' and not o.is_holdout and o.name not in keep:
                o.hide_render = True; hidden.append(o)
    path = os.path.join(tempfile.gettempdir(), 'phu-kien.png')
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)
    for o in hidden:
        o.hide_render = False
    im = Image.open(path).convert('RGBA')
    return im.convert('RGBa').resize((im.width // SS, im.height // SS), Image.LANCZOS).convert('RGBA')


def build(name, side):
    global PARTS
    PARTS = {}
    sc, dv.INK = dv.reset()
    sc.view_layers[0].freestyle_settings.linesets['outline'].linestyle.thickness = 2.2 * SS
    (WEAR.get(name) or RIDE.get(name))()
    if name in WEAR:
        body()
    root = bpy.data.objects.new('root', None); sc.collection.objects.link(root)
    for o in list(sc.objects):
        if o.type == 'MESH':
            o.parent = root
    root.rotation_euler = (0, 0, math.radians((YAW_WEAR if name in WEAR else YAW_RIDE)[side]))
    bpy.context.view_layer.update()
    return sc, root


def render(name):
    ride = name in RIDE
    cell = RIDE_CELL if ride else WEAR_CELL
    w, h = cell[0], cell[1]
    cols = 2 if ride else 1
    out = Image.new('RGBA', (w * cols, h * 5))
    meta = {'file': 'hinh-anh/phu-kien/%s.png' % name, 'w': w, 'h': h, 'ox': cell[2], 'oy': cell[3], 'px': PX}
    if ride:
        meta.update(over=[], seat=[], crank=[])
    else:
        meta['layers'] = LAYERS[KIND[name]]
    for side in range(5):
        if not ride and meta['layers'][side] is None:
            continue
        sc, root = build(name, side)
        cam = camera(sc, cell)
        out.paste(shoot(sc), (0, side * h))
        if ride:
            near = FRONT if side < 2 else BACK if side > 2 else None
            keep = {n for n, part in PARTS.items() if part == near}
            meta['over'].append(bool(keep))
            if keep:
                out.paste(shoot(sc, keep), (w, side * h))
            turn = root.matrix_world
            meta['seat'].append([round(v, 1) for v in pixel(sc, cam, turn @ Vector(SEAT))])
            c = pixel(sc, cam, turn @ Vector(CRANK))
            ahead = pixel(sc, cam, turn @ (Vector(CRANK) + Vector((0, -CRANK_R, 0))))
            up = pixel(sc, cam, turn @ (Vector(CRANK) + Vector((0, 0, CRANK_R))))
            side_ = pixel(sc, cam, turn @ (Vector(CRANK) + Vector((0.12, 0, 0))))
            meta['crank'].append({'c': [round(v, 1) for v in c],
                                  'ahead': [round(ahead[0] - c[0], 1), round(ahead[1] - c[1], 1)],
                                  'up': [round(up[0] - c[0], 1), round(up[1] - c[1], 1)],
                                  'side': [round(side_[0] - c[0], 1), round(side_[1] - c[1], 1)]})
    os.makedirs(OUT, exist_ok=True)
    out.quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(os.path.join(OUT, name + '.png'), optimize=True)
    print('%-10s -> hinh-anh/phu-kien/%s.png' % (name, name))
    return meta


def main():
    names = sys.argv[1:] or list(WEAR) + list(RIDE)
    listed = os.path.join(OUT, 'danh-sach.json')
    data = json.load(open(listed)) if os.path.exists(listed) else {}
    for n in names:
        if n not in WEAR and n not in RIDE:
            sys.exit('unknown thing: ' + n)
        data[n] = render(n)
    with open(listed, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=1, sort_keys=True)
    with open(os.path.join(OUT, 'danh-sach.js'), 'w', encoding='utf-8') as f:
        f.write('// Made by tools/blender/phu-kien.py: the pictures of the shop\'s things and where they are fixed.\n')
        f.write('var TT = globalThis.TT = globalThis.TT || {};\nTT.wearArt = ')
        f.write(json.dumps(data, separators=(',', ':'), sort_keys=True))
        f.write(';\n')


if __name__ == '__main__':
    main()
