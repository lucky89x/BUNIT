"""Build props in Blender from simple shapes and render them in the game's cartoon style.

    python3 -I tools/blender/do-vat.py [names...]          (needs: pip install bpy pillow numpy)

Each prop is modelled in code below, coloured with flat cartoon shading (three tones, no shadows),
outlined in dark brown and seen from the rooms' angle: from the front, looking down at 40 degrees.
The picture is trimmed and written to hinh-anh/do-vat/<name>.png in 256 colours, like the props cut
from drawn pictures. With no names it renders every prop in BUILD.

To add a prop: write a function that builds it from the helpers (box, cyl, ball, ...), add it to BUILD,
run this file, then list it in hinh-anh/danh-sach.js.
"""
import math
import os
import sys
import tempfile

import bpy
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'hinh-anh', 'do-vat')
OUTLINE = '#2e1e16'
LIGHT = (-0.45, -0.55, 0.70)            # where the light comes from: front left, above
LOOK_DOWN = 40                          # degrees the camera looks down
RENDER = 900                            # render size in pixels; the result is shrunk to MAX_W x MAX_H
MAX_W, MAX_H = 360, 560


def lin(hex_):
    """'#rrggbb' -> linear RGBA, the colour space Blender works in."""
    c = [int(hex_[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(((v + 0.055) / 1.055) ** 2.4 if v > 0.04045 else v / 12.92 for v in c) + (1,)


# ---- scene -------------------------------------------------------------------------------------
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MATS.clear()
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = 24
    sc.cycles.use_denoising = False
    sc.render.film_transparent = True
    sc.view_settings.view_transform = 'Standard'       # colours come out as written
    sc.render.resolution_x = sc.render.resolution_y = RENDER
    sc.render.use_freestyle = True
    sc.render.line_thickness_mode = 'ABSOLUTE'
    ink = bpy.data.collections.new('ink')               # only things in here get an outline
    sc.collection.children.link(ink)
    fs = sc.view_layers[0].freestyle_settings
    fs.crease_angle = math.radians(120)
    ls = fs.linesets.new('outline')
    ls.select_by_collection = True
    ls.collection = ink
    ls.select_silhouette = ls.select_border = ls.select_crease = True
    ls.linestyle.color = lin(OUTLINE)[:3]
    ls.linestyle.thickness = 6
    return sc, ink


MATS = {}


def mat(hex_, dark=0.70, mid=0.86):
    """Flat cartoon shading: the colour in three tones depending on how a face turns to the light."""
    key = (hex_, dark, mid)
    if key in MATS:
        return MATS[key]
    m = bpy.data.materials.new(hex_)
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    geo = nt.nodes.new('ShaderNodeNewGeometry')
    dot = nt.nodes.new('ShaderNodeVectorMath'); dot.operation = 'DOT_PRODUCT'
    L = np.array(LIGHT) / np.linalg.norm(LIGHT)
    dot.inputs[1].default_value = tuple(L)
    ramp = nt.nodes.new('ShaderNodeValToRGB'); ramp.color_ramp.interpolation = 'CONSTANT'
    els = ramp.color_ramp.elements
    els[0].position, els[0].color = 0.0, (dark,) * 3 + (1,)
    els[1].position, els[1].color = 0.55, (mid,) * 3 + (1,)
    e3 = els.new(0.78); e3.color = (1, 1, 1, 1)
    to01 = nt.nodes.new('ShaderNodeMapRange')            # dot in -1..1 -> 0..1
    to01.inputs['From Min'].default_value = -1
    mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.blend_type = 'MULTIPLY'
    mix.inputs['Factor'].default_value = 1
    mix.inputs['A'].default_value = lin(hex_)
    emit = nt.nodes.new('ShaderNodeEmission')
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(geo.outputs['Normal'], dot.inputs[0])
    nt.links.new(dot.outputs['Value'], to01.inputs['Value'])
    nt.links.new(to01.outputs['Result'], ramp.inputs['Fac'])
    nt.links.new(ramp.outputs['Color'], mix.inputs['B'])
    nt.links.new(mix.outputs['Result'], emit.inputs['Color'])
    nt.links.new(emit.outputs['Emission'], out.inputs['Surface'])
    MATS[key] = m
    return m


# ---- shapes ------------------------------------------------------------------------------------
INK = None


def finish(o, colour, ink=True, smooth=False, bevel=0.0):
    o.data.materials.append(mat(colour) if isinstance(colour, str) else colour)
    for c in list(o.users_collection):
        c.objects.unlink(o)
    (INK if ink else bpy.context.scene.collection).objects.link(o)
    if bevel:
        b = o.modifiers.new('bevel', 'BEVEL'); b.width = bevel; b.segments = 2
    if smooth:
        for p in o.data.polygons:
            p.use_smooth = True
    return o


def box(size, at, colour, bevel=0.015, **kw):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at)
    o = bpy.context.active_object
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    return finish(o, colour, bevel=bevel, **kw)


def cyl(r, h, at, colour, r2=None, rot=(0, 0, 0), verts=32, **kw):
    """A cylinder (or cone, with r2) standing on `at`, or turned by rot."""
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r, radius2=r if r2 is None else r2, depth=h,
                                    location=at, rotation=rot)
    o = bpy.context.active_object
    if rot == (0, 0, 0):
        o.location.z += h / 2
    return finish(o, colour, smooth=True, **kw)


def seg(p, q, r, colour, **kw):
    """A round bar from point p to point q."""
    from mathutils import Vector
    p, q = Vector(p), Vector(q)
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=r, depth=(q - p).length, location=(p + q) / 2,
                                        rotation=(q - p).to_track_quat('Z', 'Y').to_euler())
    return finish(bpy.context.active_object, colour, smooth=True, **kw)


def ball(r, at, colour, squash=(1, 1, 1), **kw):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=at, segments=40, ring_count=20)
    o = bpy.context.active_object
    o.scale = squash
    return finish(o, colour, smooth=True, **kw)


def ring(R, r, at, colour, rot=(0, 0, 0), **kw):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, location=at, rotation=rot,
                                     major_segments=48, minor_segments=12)
    return finish(bpy.context.active_object, colour, smooth=True, **kw)


def mesh(name, verts, faces, colour, **kw):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    o = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(o)
    return finish(o, colour, **kw)


def net(width, height, at, rot, cells, colour='#c9d0d8', thick=0.03):
    """A net: a grid of strings over a faint white veil, without outline."""
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=cells[0], y_subdivisions=cells[1], size=1, location=at, rotation=rot)
    o = bpy.context.active_object
    o.scale = (width, height, 1)
    bpy.ops.object.transform_apply(scale=True)
    w = o.modifiers.new('strings', 'WIREFRAME'); w.thickness = thick
    finish(o, mat(colour, 0.8, 0.9), ink=False)
    bpy.ops.mesh.primitive_plane_add(size=1, location=at, rotation=rot)
    v = bpy.context.active_object
    v.scale = (width, height, 1)
    return finish(v, veil(), ink=False)


def veil(alpha=0.28):
    """Half-transparent white, for the cloth between the strings of a net."""
    m = bpy.data.materials.new('veil')
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    emit = nt.nodes.new('ShaderNodeEmission'); emit.inputs['Color'].default_value = lin('#ffffff')
    clear = nt.nodes.new('ShaderNodeBsdfTransparent')
    mix = nt.nodes.new('ShaderNodeMixShader'); mix.inputs['Fac'].default_value = alpha
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    nt.links.new(clear.outputs[0], mix.inputs[1]); nt.links.new(emit.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs['Surface'])
    return m


# ---- the props ---------------------------------------------------------------------------------
def tree():
    cyl(0.17, 1.05, (0, 0, 0), '#8a5a32', r2=0.11)
    blobs = [(-0.05, 0.12, 1.72, 0.40, '#4f9e40'), (0.22, 0.12, 1.62, 0.36, '#4f9e40'),
                          (0, 0.05, 1.40, 0.58, '#5cae4a'), (-0.40, 0, 1.22, 0.42, '#55a645'),
                          (0.42, -0.02, 1.20, 0.44, '#55a645'), (0.02, -0.28, 1.10, 0.40, '#63b84f')]
    for x, y, z, r, c in blobs:
        ball(r, (x, y, z), c)
    for x, z in [(-0.30, 1.32), (0.28, 1.50), (0.08, 1.02), (-0.12, 1.70), (0.50, 1.15), (-0.55, 1.12)]:
        ball(0.06, (x, front(blobs, x, z), z), '#e0443a')


def front(blobs, x, z):
    """The y of the front surface of a cluster of balls at (x, z), seen from the front: where fruit sits."""
    ys = [y - math.sqrt(r * r - (x - bx) ** 2 - (z - bz) ** 2) for bx, y, bz, r, _ in blobs
          if (x - bx) ** 2 + (z - bz) ** 2 < r * r]
    return min(ys) - 0.02 if ys else -0.5


def bush():
    for x, r in [(-0.62, 0.30), (-0.30, 0.36), (0.02, 0.38), (0.34, 0.35), (0.64, 0.29)]:
        ball(r, (x, 0, r * 0.78), '#5aa848', squash=(1, 0.9, 0.85))
    for x, z, c in [(-0.55, 0.42, '#ffffff'), (-0.25, 0.55, '#ffd1dc'), (0.05, 0.36, '#ffffff'),
                    (0.30, 0.56, '#ffffff'), (0.58, 0.40, '#ffd1dc'), (-0.05, 0.60, '#ffe066'), (0.45, 0.25, '#ffe066')]:
        ball(0.05, (x, -0.26, z), c, ink=False)


def flag():
    cyl(0.22, 0.10, (0, 0, 0), '#b9b2a6')
    cyl(0.13, 0.10, (0, 0, 0.10), '#cfc8bb')
    cyl(0.035, 3.0, (0, 0, 0.20), '#dcdfe3')
    ball(0.07, (0, 0, 3.24), '#f2c230')
    # The cloth: waving gently, red with a yellow star.
    w, h, top, n = 0.95, 0.62, 3.12, 24
    wave = lambda x: 0.06 * math.sin(x / w * 2.6 * math.pi)
    vs, fs = [], []
    for i in range(n + 1):
        x = 0.04 + w * i / n
        vs += [(x, wave(x - 0.04), top - h), (x, wave(x - 0.04), top)]
        if i:
            a = 2 * (i - 1)
            fs.append((a, a + 2, a + 3, a + 1))
    mesh('cloth', vs, fs, '#d8262d', smooth=True)
    cx, cz, R = 0.04 + w / 2, top - h / 2, 0.19
    sv = [(cx, wave(cx - 0.04) - 0.03, cz)]
    for k in range(10):
        a = math.pi / 2 + k * math.pi / 5
        rr = R if k % 2 == 0 else R * 0.4
        x = cx + rr * math.cos(a)
        sv.append((x, wave(x - 0.04) - 0.03, cz + rr * math.sin(a)))
    mesh('star', sv, [(0, 1 + k, 1 + (k + 1) % 10) for k in range(10)], mat('#ffd23a', 1, 1), ink=False)


def hoop():
    box((0.55, 0.40, 0.14), (0, 0.35, 0.07), '#3c4a5c')
    cyl(0.06, 2.45, (0, 0.35, 0.14), '#4a5a70')
    box((0.08, 0.40, 0.08), (0, 0.18, 2.30), '#4a5a70')
    box((1.10, 0.05, 0.72), (0, 0, 2.35), '#f6f6f4')
    for size, at in [((0.40, 0.012, 0.035), (0, -0.03, 2.20)), ((0.40, 0.012, 0.035), (0, -0.03, 2.48)),
                     ((0.035, 0.012, 0.31), (-0.185, -0.03, 2.34)), ((0.035, 0.012, 0.31), (0.185, -0.03, 2.34))]:
        box(size, at, '#e04a3a', bevel=0, ink=False)
    ring(0.21, 0.022, (0, -0.24, 2.10), '#ff7a1a')
    bpy.ops.mesh.primitive_cone_add(vertices=14, radius1=0.21, radius2=0.14, depth=0.36, location=(0, -0.24, 1.92),
                                    end_fill_type='NOTHING')
    o = bpy.context.active_object
    o.modifiers.new('strings', 'WIREFRAME').thickness = 0.012
    finish(o, mat('#f2f2f2', 0.8, 0.9), ink=False)


def goal():
    W, H, D, white = 2.6, 1.25, 1.0, '#f7f7f7'
    for x in (-W / 2, W / 2):
        seg((x, 0, 0), (x, 0, H), 0.05, white)              # front posts
        seg((x, D, 0), (x, D, 0.8 * H), 0.03, white)        # back posts
        seg((x, 0, H), (x, D, 0.8 * H), 0.03, white)        # top sides
        seg((x, 0, 0.03), (x, D, 0.03), 0.03, white)        # ground sides
    seg((-W / 2 - 0.05, 0, H), (W / 2 + 0.05, 0, H), 0.05, white)
    seg((-W / 2, D, 0.8 * H), (W / 2, D, 0.8 * H), 0.03, white)
    seg((-W / 2, D, 0.03), (W / 2, D, 0.03), 0.03, white)
    net(W, 0.8 * H, (0, D, 0.4 * H), (math.pi / 2, 0, 0), (26, 8))
    net(W, math.hypot(D, 0.2 * H), (0, D / 2, 0.9 * H), (math.atan2(-0.2 * H, D), 0, 0), (26, 7))
    for x in (-W / 2, W / 2):
        net(D, 0.9 * H, (x, D / 2, 0.45 * H), (math.pi / 2, 0, math.pi / 2), (7, 9))


def rack():
    grey, dark = '#9aa3ad', '#5b6470'
    for x in (-0.95, 0.95):
        for y in (-0.22, 0.22):
            cyl(0.03, 1.10, (x, y, 0.06), grey)
            ball(0.06, (x, y, 0.05), dark)
    for z in (0.15, 0.85):
        box((2.0, 0.50, 0.04), (0, 0, z), grey)
        box((2.0, 0.03, 0.03), (0, -0.25, z + 0.02), dark, bevel=0.005)
    for x in (-0.62, 0, 0.62):
        basketball((x, 0, 1.09))
        football((x, -0.04, 0.39))


def basketball(at, r=0.22):
    ball(r, at, '#ef7d22')
    ring(r * 1.0, 0.008, at, '#4a2a14', rot=(0, math.pi / 2, 0), ink=False)
    ring(r * 1.0, 0.008, at, '#4a2a14', rot=(math.pi / 2, 0, 0), ink=False)
    ring(r * 0.93, 0.008, at, '#4a2a14', rot=(0, 0, 0), ink=False)


def football(at, r=0.20):
    from mathutils import Vector
    ball(r, at, '#fbfbf8')
    # Black pentagons: one facing the camera and five round it, as on a real football.
    a = math.radians(LOOK_DOWN)
    d = Vector((0, -math.cos(a), math.sin(a)))
    u = Vector((1, 0, 0)); w = d.cross(u)
    dirs = [d] + [(math.cos(1.1) * d + math.sin(1.1) * (math.cos(f) * u + math.sin(f) * w)).normalized()
                  for f in (math.pi / 2 + k * 2 * math.pi / 5 for k in range(5))]
    for n in dirs:
        bpy.ops.mesh.primitive_cylinder_add(vertices=5, radius=0.075, depth=0.012, location=Vector(at) + n * (r + 0.002),
                                            rotation=n.to_track_quat('Z', 'Y').to_euler())
        finish(bpy.context.active_object, '#2b2b2b', ink=False)


BUILD = {'tree': tree, 'bush': bush, 'flag': flag, 'hoop': hoop, 'goal': goal, 'rack': rack}


# ---- render ------------------------------------------------------------------------------------
def frame(sc):
    """An orthographic camera from the front, looking down, that sees everything."""
    pts = [o.matrix_world @ v.co for o in sc.objects if o.type == 'MESH' for v in o.data.vertices]
    lo = np.min(np.array(pts), 0); hi = np.max(np.array(pts), 0)
    centre = (lo + hi) / 2
    a = math.radians(LOOK_DOWN)
    cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'
    cam.ortho_scale = max(hi[0] - lo[0], (hi[2] - lo[2]) * math.cos(a) + (hi[1] - lo[1]) * math.sin(a)) * 1.25
    o = bpy.data.objects.new('cam', cam); sc.collection.objects.link(o); sc.camera = o
    d = 20
    o.location = (centre[0], centre[1] - d * math.cos(a), centre[2] + d * math.sin(a))
    o.rotation_euler = (math.pi / 2 - a, 0, 0)


def render(name):
    global INK
    sc, INK = reset()
    BUILD[name]()
    frame(sc)
    path = os.path.join(tempfile.gettempdir(), 'prop-' + name + '.png')
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)
    im = Image.open(path).convert('RGBA')
    im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox())
    k = min(1, MAX_W / im.width, MAX_H / im.height)
    im = im.convert('RGBa').resize((round(im.width * k), round(im.height * k)), Image.LANCZOS).convert('RGBA')
    os.makedirs(OUT, exist_ok=True)
    dst = os.path.join(OUT, name + '.png')
    im.quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(dst, optimize=True)
    print('prop %-6s %dx%d -> %s' % (name, im.width, im.height, os.path.relpath(dst, ROOT)))


if __name__ == '__main__':
    for n in sys.argv[1:] or list(BUILD):
        if n not in BUILD:
            sys.exit('unknown prop: ' + n + ' (known: ' + ', '.join(BUILD) + ')')
        render(n)
