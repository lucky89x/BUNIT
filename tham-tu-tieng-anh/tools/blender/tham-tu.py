"""The detective built in Blender, to dress in the shop's outfits and render as a picture sheet.

    python3 -I tools/blender/tham-tu.py <who> <outfit> [out.png]     (needs: pip install bpy pillow numpy)
    python3 -I tools/blender/tham-tu.py boy none                     (no outfit: to compare with boy.png)

Renders the sheet the game uses: 3 columns (standing, left foot forward, right foot forward) x 5 rows
(front, front three-quarter, side, back three-quarter, back), on a clear background, into
hinh-anh/nhan-vat/bo/goc/<who>-<outfit>.png; then tools/bo-do.py fits it like a ChatGPT picture.
Sizes in metres-ish: the detective is about 2.3 tall, facing -Y, the feet at z = 0.
"""
import importlib.util
import math
import os
import sys
import tempfile

import bpy
from mathutils import Vector
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
spec = importlib.util.spec_from_file_location('dovat', os.path.join(HERE, 'do-vat.py'))
dv = importlib.util.module_from_spec(spec)
spec.loader.exec_module(dv)

YAW = [0, 32, 90, 148, 180]       # the five rows: how far the detective has turned to our right
CELL = 420                        # pixels per cell in the finished picture
SS = 2                            # rendered this many times larger, then made smaller
DOWN = 12                         # degrees the camera looks down
VIEW = 2.6                        # how much of the scene a cell shows (height, in scene units)

LOOKS = {
    'boy': dict(skin='#f6c9a0', hair='#3a2418', shirt='#ee7a24', pants='#2f4170', shoes='#3b3a44', cap='#8d5a2e',
                long_hair=False),
    'girl': dict(skin='#f6cfaa', hair='#4a2a1a', shirt='#2aa59a', pants='#5b4d63', shoes='#3b3a44', cap='#8d5a2e',
                 long_hair=True),
}
INK = '#2e1e16'


def part(o, name):
    o.name = name
    return o


# ---- the body -------------------------------------------------------------------------------------
def head(L, outfit):
    dv.ball(0.56, (0, 0, 1.6), L['skin'], squash=(1.0, 0.92, 0.95))
    for s in (-1, 1):
        dv.ball(0.11, (s * 0.54, 0.02, 1.55), L['skin'], squash=(0.6, 1, 1))
    # the face: big dark eyes with two shines, brows, an open smile, rosy cheeks
    for s in (-1, 1):
        dv.ball(0.105, (s * 0.2, -0.47, 1.56), '#2a1810', squash=(0.95, 0.45, 1.4))
        dv.ball(0.075, (s * 0.2, -0.485, 1.53), '#6a3c22', squash=(0.9, 0.4, 1.1), ink=False)
        dv.ball(0.04, (s * 0.2 + 0.035, -0.53, 1.62), '#ffffff', ink=False)
        dv.ball(0.018, (s * 0.2 - 0.03, -0.53, 1.5), '#ffffff', ink=False)
        dv.seg((s * 0.11, -0.49, 1.74), (s * 0.29, -0.46, 1.75), 0.018, L['hair'], ink=False)
        dv.ball(0.065, (s * 0.33, -0.42, 1.42), '#f3a58a', squash=(1, 0.4, 0.6), ink=False)
    dv.ball(0.075, (0, -0.5, 1.38), '#8a2e22', squash=(1.1, 0.4, 0.75))
    dv.ball(0.045, (0, -0.52, 1.36), '#e8726a', squash=(1, 0.4, 0.6), ink=False)
    hair(L, outfit)


def hair(L, outfit):
    h = L['hair']
    dv.ball(0.585, (0, 0.06, 1.66), h, squash=(1.0, 0.95, 0.92))          # the back and top of the hair
    # the fringe: spiky tufts over the forehead, and down the sides in front of the ears
    for x, t in ((-0.34, 25), (-0.2, 10), (-0.06, -8), (0.08, 12), (0.22, -10), (0.36, -25)):
        y = -0.47 + 0.55 * x * x
        dv.cyl(0.1, 0.24, (x, y, 1.85), h, r2=0.0, rot=(math.radians(195), math.radians(t), 0), verts=10)
    for s in (-1, 1):
        dv.cyl(0.09, 0.3, (s * 0.5, -0.12, 1.7), h, r2=0.0, rot=(math.radians(185), math.radians(-s * 12), 0), verts=10)
    if L['long_hair']:
        for s in (-1, 1):
            dv.ball(0.22, (s * 0.46, 0.12, 1.28), h, squash=(0.8, 0.9, 1.6))
        dv.ball(0.4, (0, 0.3, 1.33), h, squash=(1.1, 0.7, 1.2))


def cap(L):
    c = L['cap']
    o = dv.ball(0.6, (0, 0.04, 1.86), c, squash=(1.02, 1.0, 0.72))
    cut(o, 1.84)
    brim = dv.cyl(0.36, 0.05, (0, -0.48, 1.84), c, rot=(math.radians(-14), 0, 0))
    brim.scale = (1.15, 0.7, 1)
    dv.ring(0.6, 0.035, (0, 0.04, 1.86), '#7a4a24')
    dv.ball(0.07, (0, 0.04, 2.3), c)
    for a in range(6):
        t = a / 6 * math.tau
        dv.seg((0, 0.04, 2.28), (0.56 * math.sin(t), 0.04 - 0.56 * math.cos(t), 1.92), 0.009, '#6e4322', ink=False)


def cut(o, z):
    """Cuts off everything of o lower than z."""
    bpy.ops.mesh.primitive_cube_add(size=6, location=(0, 0, z - 3))
    c = bpy.context.active_object
    m = o.modifiers.new('cut', 'BOOLEAN'); m.object = c; m.operation = 'DIFFERENCE'
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.modifier_apply(modifier='cut')
    bpy.data.objects.remove(c)
    return o


def body(L, step):
    """step: 0 standing, 1 left foot forward, -1 right foot forward."""
    swing = math.radians(26) * step
    # legs: from the hips, swinging forward (-Y) and back
    for s in (-1, 1):
        a = swing * (1 if s < 0 else -1)              # the left leg (x < 0) goes forward with step 1
        hip = Vector((s * 0.15, 0, 0.74))
        foot = hip + Vector((0, -math.sin(a) * 0.6, -math.cos(a) * 0.6))
        dv.seg(hip, foot, 0.135, L['pants'])
        dv.ball(0.14, (foot.x, foot.y - 0.08, 0.08 + max(0, -math.sin(a)) * 0.04), L['shoes'], squash=(0.9, 1.5, 0.6))
    # the T-shirt and the arms (swinging the other way)
    dv.ball(0.37, (0, 0, 0.98), L['shirt'], squash=(1, 0.72, 0.9))
    dv.cyl(0.33, 0.22, (0, 0, 0.66), L['shirt'], r2=0.36).scale = (1, 0.72, 1)
    dv.cyl(0.1, 0.12, (0, 0, 1.22), L['skin'])
    for s in (-1, 1):
        a = -swing * (1 if s < 0 else -1)
        sh = Vector((s * 0.36, 0, 1.13))
        dv.ball(0.15, sh, L['shirt'])
        hand = sh + Vector((s * 0.1, -math.sin(a) * 0.42, -math.cos(a) * 0.42))
        dv.seg(sh, hand, 0.075, L['skin'])
        dv.ball(0.095, hand, L['skin'])
    return hand


def bag(L):
    brown = '#7a4a26'
    dv.seg((-0.3, -0.24, 1.18), (0.3, -0.28, 0.72), 0.03, '#5a3418')
    dv.seg((0.3, -0.28, 0.72), (0.35, 0.2, 1.1), 0.03, '#5a3418')
    dv.box((0.12, 0.26, 0.3), (0.42, -0.08, 0.66), brown, bevel=0.04)
    dv.box((0.13, 0.27, 0.14), (0.425, -0.08, 0.76), '#6a3e1e', bevel=0.03)


def magnifier(at):
    x, y, z = at
    dv.seg((x, y - 0.02, z), (x, y - 0.06, z + 0.26), 0.035, '#6a3e1e')
    dv.ring(0.13, 0.03, (x, y - 0.08, z + 0.4), '#4a2e1a', rot=(math.pi / 2, 0, 0))
    dv.cyl(0.12, 0.01, (x, y - 0.08, z + 0.4), '#cfe6f2', rot=(math.pi / 2, 0, 0), ink=False)


# ---- outfits ---------------------------------------------------------------------------------------
def beanie(colour='#3b7dd8'):
    o = dv.ball(0.6, (0, 0.05, 1.84), colour, squash=(1, 1, 0.85))
    cut(o, 1.84)
    dv.ring(0.59, 0.08, (0, 0.05, 1.86), '#f3f0ea')
    dv.ball(0.13, (0, 0.05, 2.37), '#f3f0ea')


def woolly_scarf():
    dv.ring(0.22, 0.08, (0, 0, 1.2), '#f2c230')
    dv.box((0.16, 0.07, 0.4), (0.13, -0.28, 0.95), '#f2c230', bevel=0.03)
    dv.box((0.165, 0.075, 0.06), (0.13, -0.28, 0.8), '#d8413a', bevel=0.01)


OUTFITS = {
    'none': dict(hat='cap', extra=[]),
    'winter': dict(hat='beanie', extra=[woolly_scarf]),
}


def build(who, outfit, step):
    L = LOOKS[who]
    sc, dv.INK = dv.reset()
    sc.view_layers[0].freestyle_settings.linesets['outline'].linestyle.thickness = 2.4 * SS
    o = OUTFITS[outfit]
    head(L, o)
    if o['hat'] == 'cap':
        cap(L)
    elif o['hat'] == 'beanie':
        beanie()
    hand = body(L, step)
    bag(L)
    magnifier((-0.46, -0.1, 0.72))
    for f in o['extra']:
        f()
    root = bpy.data.objects.new('root', None); sc.collection.objects.link(root)
    for ob in list(sc.objects):
        if ob.type == 'MESH':
            ob.parent = root
    return sc, root


def camera(sc):
    sc.render.resolution_x = sc.render.resolution_y = CELL * SS
    cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = VIEW
    o = bpy.data.objects.new('cam', cam); sc.collection.objects.link(o); sc.camera = o
    a = math.radians(DOWN)
    look = Vector((0, math.cos(a), -math.sin(a)))
    o.location = Vector((0, 0, VIEW / 2 - 0.12)) - look * 20
    o.rotation_euler = (math.pi / 2 - a, 0, 0)


def shoot(sc):
    path = os.path.join(tempfile.gettempdir(), 'tham-tu.png')
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)
    im = Image.open(path).convert('RGBA')
    return im.resize((CELL, CELL), Image.LANCZOS)


def main():
    who, outfit = sys.argv[1], sys.argv[2]
    out = sys.argv[3] if len(sys.argv) > 3 else os.path.join(ROOT, 'hinh-anh', 'nhan-vat', 'bo', 'goc', '%s-%s.png' % (who, outfit))
    sheet = Image.new('RGBA', (CELL * 3, CELL * 5), (0, 0, 0, 0))
    for r, yaw in enumerate(YAW):
        for c, step in enumerate((0, 1, -1)):
            sc, root = build(who, outfit, step)
            sc.cycles.samples = 6
            root.rotation_euler = (0, 0, math.radians(yaw))
            camera(sc)
            sheet.paste(shoot(sc), (c * CELL, r * CELL))
    sheet.save(out)
    print(out)


if __name__ == '__main__':
    main()
