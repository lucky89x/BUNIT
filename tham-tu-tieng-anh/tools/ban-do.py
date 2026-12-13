"""Build the detective's town from the real map of central Hai Duong (OpenStreetMap).

    python3 -I tools/ban-do.py            (needs: pip install shapely numpy)

1. The map data of the town centre comes from OpenStreetMap (free to use, with credit:
   "© OpenStreetMap contributors", licence ODbL). It is downloaded once, in 16 pieces, into
   tools/osm/ (not kept in git); delete that folder to download it again.
2. The streets, the river, the lakes, the parks and the railway are measured in squares of
   the game (one square = SQ metres) and turned a little, so that most streets run along the
   two directions in which the buildings stand.
3. The places of the game (school, station, museum ...) are put where the same kind of place
   really is, when the map has one; the others along a street nearby. Houses and shops are
   lined up along the streets; trees fill the parks and the free ground.
4. Everything is written to js/world/ban-do.js (TT.cityMap). js/world/city.js reads it.

The names of the places in the game are the game's own (the cases are made up); the streets
keep their real names.
"""
import glob
import json
import math
import os
import random
import sys
import time
import urllib.request
import xml.etree.ElementTree as ET

import numpy as np
import shapely
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CACHE = os.path.join(HERE, 'osm')
OUT = os.path.join(ROOT, 'js', 'world', 'ban-do.js')
ART = json.load(open(os.path.join(ROOT, 'hinh-anh', 'thanh-pho', 'danh-sach.json'), encoding='utf-8'))

LAT0, LON0 = 20.9385, 106.3245        # the middle of the city
CORE = (20.938, 106.331)              # the old town centre: a name found in many places is taken nearest here
TURN = 45                             # degrees the map is turned: north is then straight up on the screen
SQ = 5                                # metres in one square: a house lot (3 squares) is 15 m, a big street 17 m wide
# The city: south, west, north, east edges (the downloaded map, a little inside its edge)
S_, W_, N_, E_ = 20.909, 106.289, 20.968, 106.360


def turned(lat, lon):
    e = (lon - LON0) * 111320 * math.cos(math.radians(LAT0))
    n = (lat - LAT0) * 110540
    a = math.radians(TURN)
    return e * math.cos(a) - n * math.sin(a), e * math.sin(a) + n * math.cos(a)


_c = [turned(la, lo) for la, lo in ((S_, W_), (S_, E_), (N_, E_), (N_, W_))]
E0, E1 = min(c[0] for c in _c), max(c[0] for c in _c)
N0, N1 = min(c[1] for c in _c), max(c[1] for c in _c)
W, H = round((E1 - E0) / SQ), round((N1 - N0) / SQ)
OVER = 4                              # streets run on this many squares into the fields round the city
KIND = {'trunk': 'big', 'primary': 'big', 'secondary': 'big', 'trunk_link': 'big', 'primary_link': 'big', 'secondary_link': 'big',
        'tertiary': 'mid', 'tertiary_link': 'mid', 'residential': 'mid', 'unclassified': 'mid', 'living_street': 'mid'}
ROAD = {'big': 1.0, 'mid': 0.7, 'lane': 0.42}   # half the roadway
EDGE = {'big': 1.7, 'mid': 1.25, 'lane': 0.72}  # half the street with its pavements (a lane: none)
STEP = 0.5                            # the grid that says what is free
random.seed(7)
PICTURE = sys.argv[sys.argv.index('--picture') + 1] if '--picture' in sys.argv else None


# ---- the data ---------------------------------------------------------------------------------------
# The whole city: ROWS x COLS small pieces from the south-west corner (the map server gives small pieces only).
LAT_S, LON_W, DLAT, DLON, ROWS, COLS = 20.906, 106.286, 0.0065, 0.007, 10, 11


def download():
    os.makedirs(CACHE, exist_ok=True)
    for i in range(ROWS):
        for j in range(COLS):
            path = os.path.join(CACHE, 'tile-%02d-%02d.osm' % (i, j))
            if os.path.exists(path):
                continue
            la, lo = LAT_S + i * DLAT, LON_W + j * DLON
            url = 'https://api.openstreetmap.org/api/0.6/map?bbox=%.4f,%.4f,%.4f,%.4f' % (lo, la, lo + DLON, la + DLAT)
            req = urllib.request.Request(url, headers={'User-Agent': 'city-game-builder/1.0'})
            for attempt in range(4):
                try:
                    data = urllib.request.urlopen(req, timeout=180).read()
                    break
                except Exception as e:
                    print('retry', path, e, flush=True)
                    time.sleep(5 * (attempt + 1))
            else:
                sys.exit('could not download ' + path)
            open(path + '.part', 'wb').write(data)
            os.replace(path + '.part', path)
            print('downloaded', path, len(data), flush=True)
            time.sleep(1)


def load():
    nodes, ways = {}, {}
    for f in sorted(glob.glob(os.path.join(CACHE, 'tile-??-??.osm'))):
        r = ET.parse(f).getroot()
        for n in r.iter('node'):
            nodes[n.get('id')] = (float(n.get('lat')), float(n.get('lon')), {x.get('k'): x.get('v') for x in n.iter('tag')})
        for w in r.iter('way'):
            ways[w.get('id')] = ([x.get('ref') for x in w.iter('nd')], {x.get('k'): x.get('v') for x in w.iter('tag')})
    return nodes, ways


def to_game(lat, lon):
    e, n = turned(lat, lon)
    return ((e - E0) / SQ, (N1 - n) / SQ)


REGION = Polygon([to_game(la, lo) for la, lo in ((S_, W_), (S_, E_), (N_, E_), (N_, W_))])


# ---- what is free ----------------------------------------------------------------------------------
class Grid:
    def __init__(self, blocked):
        xs = np.arange(-OVER - 2, W + OVER + 2, STEP) + STEP / 2
        ys = np.arange(-OVER - 2, H + OVER + 2, STEP) + STEP / 2
        self.x0, self.y0 = xs[0] - STEP / 2, ys[0] - STEP / 2
        X, Y = np.meshgrid(xs, ys)
        self.used = shapely.contains_xy(blocked, X, Y)

    def cells(self, x, y, w, d):
        i0, j0 = int(round((x - self.x0) / STEP)), int(round((y - self.y0) / STEP))
        return slice(j0, j0 + max(1, int(round(d / STEP)))), slice(i0, i0 + max(1, int(round(w / STEP))))

    def free(self, x, y, w, d):
        r, c = self.cells(x, y, w, d)
        part = self.used[r, c]
        return part.size == max(1, int(round(d / STEP))) * max(1, int(round(w / STEP))) and not part.any()

    def take(self, x, y, w, d, pad=0.0):
        r, c = self.cells(x - pad, y - pad, w + 2 * pad, d + 2 * pad)
        self.used[r, c] = True


def snap(v):
    return round(v / STEP) * STEP


# ---- the places of the game ------------------------------------------------------------------------
# Each place is a group of pictures on a lot (gw x gd squares); the first picture is the building the
# detective walks to. near: the real place of the same kind on the map (a name, or a kind of place),
# or a point in turned metres east and north of the middle (for the places the game makes up). ground: flat patches on the lot (kind, x, y, w, d).
def P(id, name, vi, ipa, near, gw, gd, items, ground=()):
    return dict(id=id, name=name, nameVi=vi, ipa=ipa, near=near, gw=gw, gd=gd, items=items, ground=ground)


PLACES = [
    P('school', 'School', 'Trường THCS Xứ Đông', '/skuːl/', 'Trường Trung học cơ sở Võ Thị Sáu', 8.6, 8.6,
      [('school', 0.8, 3.4), ('goal', 1.4, 0.55, True), ('goal', 6.2, 0.55, True)], [('yard', 0, 3.0, 8.6, 5.6), ('field', 1.3, 0.3, 6, 2.5)]),
    P('home', 'Home', 'Nhà của em', '/həʊm/', (20.937478, 106.334001), 3.4, 3.4, [('home', 0.2, 0.2)]),
    P('library', 'Library', 'Thư viện', '/ˈlaɪbrəri/', 'Thư viện tỉnh Hải Dương', 5.4, 4.4, [('library', 0.2, 0.2)]),
    P('bookshop', 'Bookshop', 'Cửa hàng sách', '/ˈbʊkʃɒp/', (20.938749, 106.334392), 3.4, 3.4, [('bookshop', 0.2, 0.2)]),
    P('museum', 'Museum', 'Bảo tàng', '/mjuˈziːəm/', 'Bảo tàng tỉnh Hải Dương', 7.4, 6.6,
      [('museum', 0.7, 0.4), ('statue', 0.1, 5.4), ('statue', 6.3, 5.4)], [('paved', 0.2, 0.6, 7.0, 6.0)]),
    P('station', 'Station', 'Nhà ga', '/ˈsteɪʃn/', 'Ga Hải Dương', 8.4, 4.4, [('station', 0.2, 0.2)]),
    P('shop', 'Toy shop', 'Cửa hàng đồ chơi', '/tɔɪ ʃɒp/', (20.943072, 106.327309), 3.4, 3.4, [('toyshop', 0.2, 0.2)]),
    P('grocery', 'Grocery', 'Tiệm tạp hoá', '/ˈɡrəʊsəri/', (20.9447, 106.326228), 3.4, 3.4, [('grocery', 0.2, 0.2)]),
    P('park', 'Fun park', 'Khu vui chơi', '/fʌn pɑːk/', 'Công viên Xứ Đông', 8.6, 8.6,
      [('parkgate', 2.8, 7.4), ('wheel0', 0.4, 3.7), ('tent', 5.4, 3.9), ('carousel', 5.2, 0.4), ('coaster', 0.5, 0.3), ('bench', 6.2, 7.2), ('lamp', 1.6, 7.4), ('lamp', 5.9, 7.4)],
      [('paved', 0, 0, 8.6, 8.6)]),
    P('townhall', 'Town hall', 'Uỷ ban nhân dân', '/ˈtaʊn hɔːl/', 'Tỉnh Uỷ Hải Dương', 7.4, 4.4, [('townhall', 0.2, 0.2)]),
    P('square', 'Square', 'Quảng trường', '/skweə(r)/', (20.934081, 106.328952), 8.6, 5.6,
      [('fountain', 2.8, 1.2), ('statue', 0.9, 1.4), ('statue', 6.7, 1.4), ('lamp', 0.2, 4.5), ('lamp', 7.4, 4.5), ('bench', 1.2, 4.2), ('bench', 6.4, 4.2), ('bed1', 0.4, 0.4), ('bed2', 6.2, 0.4)],
      [('paved', 0, 0, 8.6, 5.6)]),
    P('restaurant', 'Restaurant', 'Nhà hàng', '/ˈrestrɒnt/', (20.938078, 106.33556), 4.4, 4.4, [('restaurant', 0.2, 0.2)]),
    P('bakery', 'Bakery', 'Tiệm bánh nhà Lan', '/ˈbeɪkəri/', (20.937976, 106.333462), 3.4, 3.4, [('bakery', 0.2, 0.2)]),
    P('bank', 'Bank', 'Ngân hàng', '/bæŋk/', 'Agribank', 4.4, 4.4, [('bank', 0.2, 0.2)]),
    P('post', 'Post office', 'Bưu điện', '/ˈpəʊst ɒfɪs/', 'Bưu điện tỉnh Hải Dương', 4.4, 3.4, [('post', 0.2, 0.2)]),
    P('market', 'Market', 'Chợ', '/ˈmɑːkɪt/', 'Chợ Phú Yên', 8.6, 8.6,
      [('marketgate', 2.8, 7.4)] + [('stall%d' % n, dx, dy) for dx, dy, n in [(0.5, 4.6, 1), (3.3, 4.6, 2), (6.1, 4.6, 3), (0.5, 1.6, 2), (3.3, 1.6, 3), (6.1, 1.6, 1)]],
      [('paved', 0, 0, 8.6, 8.6)]),
    P('lakepark', 'Park', 'Công viên bờ hồ', '/pɑːk/', 'Công viên Bạch Đằng', 3.0, 3.0, [('gazebo', 0.5, 0.5)]),
    P('cinema', 'Cinema', 'Rạp chiếu phim', '/ˈsɪnəmə/', (20.941322, 106.332803), 5.4, 4.4, [('cinema', 0.2, 0.2)]),
    P('police', 'Police station', 'Công an', '/pəˈliːs ˈsteɪʃn/', (20.938922, 106.336803), 4.4, 4.4, [('police', 0.2, 0.2)]),
    P('culture', 'Culture house', 'Nhà văn hoá', '/ˈkʌltʃə haʊs/', 'Trung tâm Văn hóa Xứ Đông', 4.4, 4.4, [('culture', 0.2, 0.2)]),
    P('hospital', 'Hospital', 'Bệnh viện', '/ˈhɒspɪtl/', (20.94057, 106.327288), 5.4, 4.4, [('hospital', 0.2, 0.2)]),
    P('mall', 'Shopping mall', 'Trung tâm thương mại', '/ˈʃɒpɪŋ mɔːl/', (20.938577, 106.326206), 8.0, 7.6,
      [('mall', 0.5, 2.4)], [('tarmac', 0.2, 0.2, 7.6, 2.4)]),
    P('stadium', 'Stadium', 'Sân vận động', '/ˈsteɪdiəm/', 'Sân vận động Thành phố Hải Dương', 8.4, 8.4, [('stadium', 0.2, 0.2)]),
    P('temple', 'Pagoda', 'Chùa', '/pəˈɡəʊdə/', 'Chùa Đông Thuần', 6.4, 6.4, [('temple', 0.2, 0.2)]),
]
SHOPS = ['grocery', 'bakery', 'bookshop', 'cafe', 'pharmacy', 'flowers', 'icecream', 'toyshop']
HOUSES = ['house1', 'house2', 'house3', 'house4', 'house5', 'house6']
PLAIN = set(HOUSES + ['flats1', 'flats2', 'office'])           # no sign on them: they may be turned


def picture(path, grid, lines, water, parks, rail, items=(), places=()):
    """A flat picture of the town from above, to check it (python3 -I tools/ban-do.py --picture out.png)."""
    from PIL import Image, ImageDraw
    k = 6
    img = Image.new('RGB', (int((W + 2 * OVER) * k), int((H + 2 * OVER) * k)), (150, 200, 120))
    dr = ImageDraw.Draw(img)
    f = lambda x, y: ((x + OVER) * k, (y + OVER) * k)
    used = grid.used
    for j in range(0, used.shape[0], 2):
        for i in range(0, used.shape[1], 2):
            if used[j, i]:
                x, y = grid.x0 + i * STEP, grid.y0 + j * STEP
                dr.rectangle([f(x, y), f(x + 2 * STEP, y + 2 * STEP)], fill=(200, 190, 170))
    for _, g in parks:
        for part in getattr(g, 'geoms', [g]):
            if part.geom_type == 'Polygon':
                dr.polygon([f(*c) for c in part.exterior.coords], outline=(40, 120, 40))
    for _, _, g in water:
        for part in getattr(g, 'geoms', [g]):
            if part.geom_type == 'Polygon':
                dr.polygon([f(*c) for c in part.exterior.coords], fill=(90, 150, 220))
    for r in rail:
        dr.line([f(*c) for c in r.coords], fill=(90, 60, 40), width=3)
    for kk in lines:
        for l in lines[kk]:
            dr.line([f(*c) for c in l.coords], fill=(60, 60, 60) if kk == 'big' else (110, 110, 110), width=int(ROAD[kk] * 2 * k))
    for it in items:
        dr.rectangle([f(it['x'], it['y']), f(it['x'] + it['w'], it['y'] + it['d'])], outline=(150, 40, 40) if it['w'] > 1 else (30, 90, 30))
    for p in places:
        dr.text(f(p['x'], p['y']), p['id'], fill=(0, 0, 0))
        dr.ellipse([f(p['door']['x'] - 0.4, p['door']['y'] - 0.4), f(p['door']['x'] + 0.4, p['door']['y'] + 0.4)], fill=(255, 0, 0))
    img.save(path)


def main():
    download()
    if '--download' in sys.argv:
        return
    nodes, ways = load()
    pos = {k: to_game(v[0], v[1]) for k, v in nodes.items()}
    town = REGION.buffer(OVER, join_style='mitre')
    inner = REGION

    # streets: the ways that cars use; a node used by two streets is a crossing
    raw = []
    for wid, (nd, t) in ways.items():
        k = KIND.get(t.get('highway'))
        if not k or t.get('area') == 'yes':
            continue
        nd = [n for n in nd if n in pos]
        if len(nd) < 2:
            continue
        if k == 'mid' and t.get('highway') != 'tertiary' and not t.get('name'):
            if LineString([pos[n] for n in nd]).length * SQ < 150:
                continue                                    # a short alley without a name: left out
            k = 'lane'                                      # a longer one: narrow, no cars
        raw.append((k, t.get('name', ''), nd))
    uses = {}
    for k, name, nd in raw:
        for n in set(nd):
            uses[n] = uses.get(n, 0) + 1
    points, index = [], {}

    def node(n=None, xy=None):
        key = n or ('c%.2f,%.2f' % xy)
        if key not in index:
            index[key] = len(points)
            points.append([round(c, 2) for c in (xy or pos[n])])
        return index[key]

    streets = []
    for k, name, nd in raw:
        line = LineString([pos[n] for n in nd])
        if not line.intersects(town):
            continue
        # keep the crossings and the ends; between them, only the bends that matter
        keep = [i for i, n in enumerate(nd) if i in (0, len(nd) - 1) or uses[n] > 1]
        pts = [0]
        for a, b in zip(keep, keep[1:]):
            seg = LineString([pos[n] for n in nd[a:b + 1]]).simplify(0.12)
            inner_pts = list(seg.coords)[1:-1]
            for xy in inner_pts:
                best = min(range(a, b + 1), key=lambda i: math.dist(pos[nd[i]], xy))
                if best not in (a, b) and best not in pts:
                    pts.append(best)
            pts.append(b)
        pts = sorted(set(pts))
        ids = [nd[i] for i in pts]
        # cut at the edge of the forest
        run = []
        for a, b in zip(ids, ids[1:]):
            seg = LineString([pos[a], pos[b]])
            cut = seg.intersection(town)
            if cut.is_empty or cut.geom_type != 'LineString' or cut.length < 0.05:
                if len(run) > 1:
                    streets.append({'n': name, 'k': k, 'nd': run})
                run = []
                continue
            (x0, y0), (x1, y1) = cut.coords[0], cut.coords[-1]
            ia = node(a) if math.dist((x0, y0), pos[a]) < 1e-6 else node(xy=(x0, y0))
            ib = node(b) if math.dist((x1, y1), pos[b]) < 1e-6 else node(xy=(x1, y1))
            if not run:
                run = [ia]
            elif run[-1] != ia:
                if len(run) > 1:
                    streets.append({'n': name, 'k': k, 'nd': run})
                run = [ia]
            run.append(ib)
            if ib != node(b):                               # it left the town
                streets.append({'n': name, 'k': k, 'nd': run})
                run = []
        if len(run) > 1:
            streets.append({'n': name, 'k': k, 'nd': run})

    # only the streets joined to the main network: the detective must be able to walk everywhere
    adj = {}
    for s in streets:
        for a, b in zip(s['nd'], s['nd'][1:]):
            adj.setdefault(a, set()).add(b); adj.setdefault(b, set()).add(a)
    comps, seen = [], set()
    for n in adj:
        if n in seen:
            continue
        comp, todo = set(), [n]
        while todo:
            m = todo.pop()
            if m in comp:
                continue
            comp.add(m); todo.extend(adj[m] - comp)
        seen |= comp; comps.append(comp)
    main_net = max(comps, key=len)
    streets = [s for s in streets if s['nd'][0] in main_net]
    lines = {'big': [], 'mid': [], 'lane': []}
    for s in streets:
        lines[s['k']].append(LineString([points[i] for i in s['nd']]))

    # water, parks, the railway
    def poly(nd):
        p = [pos[n] for n in nd if n in pos]
        if len(p) < 4:
            return None
        g = Polygon(p)
        g = g if g.is_valid else g.buffer(0)
        return g.intersection(REGION.buffer(OVER + 6, join_style='mitre'))

    water, parks, rail = [], [], []
    for wid, (nd, t) in ways.items():
        if (t.get('natural') == 'water' or t.get('waterway') == 'riverbank' or t.get('landuse') == 'reservoir') and nd[0] == nd[-1]:
            g = poly(nd)
            if g and not g.is_empty and g.area > 0.6:
                water.append((t.get('name', ''), 'river' if t.get('water') == 'river' or 'Sông' in t.get('name', '') else 'lake', g))
        elif t.get('leisure') in ('park', 'garden') and nd[0] == nd[-1]:
            g = poly(nd)
            if g and not g.is_empty and g.area > 1:
                parks.append((t.get('name', ''), g))
        elif t.get('railway') == 'rail':
            p = [pos[n] for n in nd if n in pos]
            if len(p) > 1:
                g = LineString(p).intersection(town)
                for part in getattr(g, 'geoms', [g]):
                    if part.geom_type == 'LineString' and part.length > 1:
                        rail.append(part.simplify(0.1))
    wet = unary_union([g for _, _, g in water]) if water else Polygon()

    # what cannot be built on
    # (the free-ground grid looks at the middle of every half square, so the margin is a little more than that)
    roads = unary_union([l.buffer(EDGE[k] + 0.65, cap_style='flat') for k in lines for l in lines[k]] +
                        [l.buffer(EDGE[k] + 0.65) for k in lines for l in lines[k]])
    blocked = unary_union([roads, wet.buffer(0.3), unary_union([r.buffer(0.7) for r in rail]) if rail else Polygon(),
                           box(-30, -30, W + 30, H + 30).difference(inner.buffer(-0.3, join_style='mitre'))])
    grid = Grid(blocked)
    train = unary_union(rail)
    centre = unary_union([l for k in lines for l in lines[k]])

    # where the real places are
    found, core = {}, Point(to_game(*CORE))

    def mark(name, g):
        if name not in found or g.distance(core) < found[name].distance(core):
            found[name] = g
    for wid, (nd, t) in ways.items():
        if t.get('name'):
            p = [pos[n] for n in nd if n in pos]
            if p:
                mark(t['name'], Polygon(p).centroid if len(p) > 3 else Point(p[0]))
    for nid, (la, lo, t) in nodes.items():
        if t.get('name'):
            mark(t['name'], Point(pos[nid]))

    items, grounds, places, paths = [], [], {}, []

    def put(k, x, y, flip=False, of=None):
        a = ART[k]
        w, d = (a['d'], a['w']) if flip else (a['w'], a['d'])
        it = {'k': k, 'x': round(x, 2), 'y': round(y, 2), 'w': w, 'd': d}
        if flip:
            it['flip'] = True
        if of:
            it['of'] = of
        items.append(it)
        return it

    def front_gap(x, y, w, d):
        """How far the front of a lot (its +y side) is from the pavement of a street."""
        p = Point(x + w / 2, y + d + 0.1)
        return roads.exterior_distance(p) if hasattr(roads, 'exterior_distance') else p.distance(roads)

    doors = []
    for pl in sorted(PLACES, key=lambda q: -q['gw'] * q['gd']):    # the big lots first
        near = pl['near']
        if isinstance(near, tuple):                         # a point of the real map: latitude, longitude
            ax, ay = to_game(*near)
        else:
            g = found.get(near)
            if g is None:
                sys.exit('not on the map: %r' % (near,))
            ax, ay = g.x, g.y
        gw, gd = pl['gw'], pl['gd']
        best = None
        for r in np.arange(0, 30, 0.5):
            for dx in np.arange(-r, r + 0.01, 0.5):
                for dy in (-r, r) if abs(dx) < r else np.arange(-r, r + 0.01, 0.5):
                    x, y = snap(ax - gw / 2 + dx), snap(ay - gd / 2 + dy)
                    if not grid.free(x, y, gw, gd):
                        continue
                    gap = Point(x + gw / 2, y + gd + 0.05).distance(roads)
                    score = math.hypot(dx, dy) + 4 * max(0, gap - 0.4)
                    if pl['id'] == 'station':                # the station stands by the railway
                        score += 2 * max(0, train.distance(Point(x + gw / 2, y + gd / 2)) - 4)
                    if best is None or score < best[0]:
                        best = (score, x, y)
            if best and best[0] < r:
                break
        if not best:
            if PICTURE:
                picture(PICTURE, grid, lines, water, parks, rail, items, places.values())
            sys.exit('no room for %s near %.1f,%.1f' % (pl['id'], ax, ay))
        _, x, y = best
        grid.take(x, y, gw, gd, pad=0.25)
        for g in pl['ground']:
            grounds.append({'kind': g[0], 'x': round(x + g[1], 2), 'y': round(y + g[2], 2), 'w': g[3], 'd': g[4]})
        main = None
        for spec in pl['items']:
            k, dx, dy = spec[:3]
            it = put(k, x + dx, y + dy, len(spec) > 3 and spec[3], pl['id'])
            main = main or it
        # the door: on the nearest street, in front of the building
        fx, fy = main['x'] + main['w'] / 2, main['y'] + main['d']
        p = shapely.ops.nearest_points(centre, Point(fx, fy))[0]
        door = [round(p.x, 2), round(p.y, 2)]
        if any(math.dist(door, o) < 1.2 for o in doors):
            q = Point(fx + 1.6, fy)
            p = shapely.ops.nearest_points(centre, q)[0]
            door = [round(p.x, 2), round(p.y, 2)]
        doors.append(door)
        paths.append([[round(fx, 2), round(fy - 0.5, 2)], door])
        places[pl['id']] = {'id': pl['id'], 'name': pl['name'], 'nameVi': pl['nameVi'], 'ipa': pl['ipa'], 'kind': main['k'],
                            'x': main['x'], 'y': main['y'], 'w': main['w'], 'd': main['d'], 'door': {'x': door[0], 'y': door[1]}}
        if pl['id'] == 'lakepark':                          # the fountain in the middle of the lake
            lake = min((g for _, kk, g in water if kk == 'lake'), key=lambda g: g.distance(Point(fx, fy)))
            c = lake.representative_point() if not lake.contains(lake.centroid) else lake.centroid
            put('jet', c.x - 1, c.y - 1, of='lakepark')

    # houses and shops along every street, both sides
    def pick(k, facing, beside):
        """What stands on a lot by a street of kind k. A shop shows its sign to the street, so only a lot
        that has the street in front of it gets one; the others are houses and flats."""
        u = random.random()
        shop = {'big': 0.65, 'mid': 0.45, 'lane': 0.12}[k] if facing else 0
        if u < shop:
            kind = random.choice(SHOPS)
        elif k == 'big' and u < shop + 0.25 or k == 'mid' and u < shop + 0.08:
            kind = random.choice(['flats1', 'flats2', 'office' if k == 'big' else 'flats1'])
        else:
            kind = random.choice(HOUSES)
        flip = kind in PLAIN and (random.random() < 0.85 if beside else random.random() < 0.2 and not facing)
        return kind, flip

    # houses: rows of 3x3 lots along both sides of every street, facing it; along the small alleys fewer
    # of them (gardens, trees). Walked along the streets, so a big city stays quick to build.
    nets = {k: unary_union(lines[k]) for k in lines if lines[k]}
    park_area = unary_union([g for _, g in parks]) if parks else Polygon()
    fill = {'big': 0.95, 'mid': 0.85, 'lane': 0.5}
    for k in ('big', 'mid', 'lane'):
        for line in lines[k]:
            t = 1.6
            while t < line.length - 1.6:
                p, q = line.interpolate(t - 0.3), line.interpolate(t + 0.3)
                ux, uy = (q.x - p.x) / 0.6, (q.y - p.y) / 0.6
                c = line.interpolate(t)
                for side in (1, -1):
                    if random.random() > fill[k]:
                        continue
                    nx, ny = -uy * side, ux * side
                    base = EDGE[k] + 0.7 + 1.5 * (abs(nx) + abs(ny))       # the lot just clears the pavement
                    rows = 2 if k != 'lane' and random.random() < 0.6 else 1  # on the real streets often a second row behind
                    for row in range(rows):
                        for extra in (0, 0.5, 1.0):
                            off = base + extra + row * 3.4
                            x, y = snap(c.x + nx * off - 1.5), snap(c.y + ny * off - 1.5)
                            if grid.free(x, y, 3, 3) and not park_area.intersects(box(x, y, x + 3, y + 3)):
                                break
                        else:
                            break
                        kind, flip = pick(k if row == 0 else 'lane', row == 0 and ny < -0.45, nx < -0.55)
                        a_ = ART[kind]
                        if a_['w'] != 3 or a_['d'] != 3:
                            kind, flip = random.choice(HOUSES), False
                        put(kind, x, y, flip)
                        grid.take(x, y, 3, 3, pad=0.15)
                t += 3.45 / max(abs(ux), abs(uy), 0.5)             # square lots along a slanting street stand further apart

    # lamps along the big streets, trees along the pavements, in the parks and on free ground
    small = []

    def plant(x, y, k):
        if grid.free(x - 0.5, y - 0.5, 1, 1) and inner.contains(Point(x, y)):
            small.append({'k': k, 'x': round(x - 0.5, 2), 'y': round(y - 0.5, 2), 'w': 1, 'd': 1})
            grid.take(x - 0.5, y - 0.5, 1, 1, pad=0.12)
            return True
        return False

    for line in lines['big']:
        t = 1.0
        while t < line.length - 1:
            p, q = line.interpolate(t), line.interpolate(t + 0.2)
            ux, uy = (q.x - p.x) / 0.2, (q.y - p.y) / 0.2
            for side in (1, -1):
                plant(p.x - uy * side * (EDGE['big'] + 0.55), p.y + ux * side * (EDGE['big'] + 0.55), 'lamp' if int(t) % 12 < 5 else 'tree1')
            t += 5.2
    kinds = ['tree1', 'tree2', 'tree3', 'tree1', 'tree2', 'blossom', 'tree3', 'bush']
    for name, g in parks:
        minx, miny, maxx, maxy = g.bounds
        for _ in range(int(g.area * 0.35)):
            x, y = random.uniform(minx, maxx), random.uniform(miny, maxy)
            if g.contains(Point(x, y)):
                plant(x, y, random.choice(kinds[:6] + ['blossom', 'blossom']))
    # free ground near the streets gets a tree here and there (far from any street it stays open field)
    minx, miny, maxx, maxy = inner.bounds
    for _ in range(int(inner.area * 0.008)):
        x, y = random.uniform(minx, maxx), random.uniform(miny, maxy)
        plant(x, y, random.choice(kinds))
    items.extend(small)

    # round the city: a band of trees and fields, cut by the streets that run on into it
    outside = []
    out_roads = unary_union([l.buffer(EDGE[k] + 0.9) for k in lines for l in lines[k]] + [r.buffer(1.2) for r in rail] + [wet.buffer(0.4)])
    band = REGION.buffer(12, join_style='mitre').difference(REGION.buffer(0.8, join_style='mitre'))
    bx0, by0, bx1, by1 = band.bounds
    for x in np.arange(bx0, bx1, 2.2):
        for y in np.arange(by0, by1, 2.2):
            px, py = x + random.random() * 1.4, y + random.random() * 1.4
            pt = Point(px, py)
            if not band.contains(pt) or out_roads.contains(pt):
                continue
            u = random.random()
            outside.append({'k': 'pine' if u < 0.4 else 'tree3' if u < 0.65 else 'tree1' if u < 0.82 else 'tree2' if u < 0.96 else 'blossom',
                            'x': round(px - 0.5, 2), 'y': round(py - 0.5, 2), 'w': 1, 'd': 1})

    def rings(g):
        out = []
        for part in getattr(g, 'geoms', [g]):
            if part.geom_type == 'Polygon' and part.area > 0.3:
                out.append([[round(a, 2), round(b, 2)] for a, b in part.simplify(0.1).exterior.coords])
        return out

    if PICTURE:
        picture(PICTURE, grid, lines, water, parks, rail, items, places.values())
    data = {
        'source': '© OpenStreetMap contributors (ODbL)', 'sq': SQ, 'turn': TURN, 'W': W, 'H': H,
        'region': [[round(a, 2), round(b, 2)] for a, b in list(REGION.exterior.coords)[:-1]],
        'road': ROAD, 'edge': EDGE, 'nodes': points, 'streets': streets,
        'water': [{'n': n, 'k': k, 'p': r} for n, k, g in water for r in rings(g)],
        'parks': [{'n': n, 'p': r} for n, g in parks for r in rings(g)],
        'rail': [[[round(a, 2), round(b, 2)] for a, b in r.coords] for r in rail],
        'places': places, 'items': items, 'grounds': grounds, 'paths': paths, 'outside': outside,
    }
    with open(OUT, 'w', encoding='utf-8') as fh:
        fh.write('// Made by tools/ban-do.py from the map of the city of Hai Duong. Map data © OpenStreetMap contributors (ODbL).\n')
        fh.write('// Squares of the game; x runs down-right on the screen, y down-left. Do not edit by hand: run the tool again.\n')
        fh.write('var TT = globalThis.TT = globalThis.TT || {};\nTT.cityMap = ' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('town %dx%d squares, %d streets, %d crossings, %d water, %d parks, %d places, %d pictures (%d trees), %d outside, %.0f KB'
          % (W, H, len(streets), len(points), len(water), len(parks), len(places), len(items), len(small), len(outside), os.path.getsize(OUT) / 1024))


if __name__ == '__main__':
    main()
