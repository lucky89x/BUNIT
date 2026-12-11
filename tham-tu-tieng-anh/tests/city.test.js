const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'hinh-anh/thanh-pho/danh-sach.js', 'js/world/ban-do.js', 'js/world/city.js', 'cases/tu-dien.js', 'cases/chung.js', 'cases/mua-1.js', 'js/core/story.js', 'cases/trophy/data.js', 'cases/trophy/story.js', 'cases/pencil/data.js', 'cases/pencil/story.js', 'cases/bracelet/data.js', 'cases/bracelet/story.js');
const city = TT.city, st = TT.state, map = TT.cityMap;

// ---- small helpers: distances on the flat map ----
const segDist = (p, a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy;
  const t = L ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L)) : 0;
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
};
const segs = map.streets.flatMap(s => s.nd.slice(1).map((n, i) => ({ a: map.nodes[s.nd[i]], b: map.nodes[n], k: s.k })));
// the pieces of street in buckets of 8 squares, so that a big city stays quick to check
const CELL = 8, buckets = new Map();
for (const s of segs) {
  const x0 = Math.floor((Math.min(s.a[0], s.b[0]) - 3) / CELL), x1 = Math.floor((Math.max(s.a[0], s.b[0]) + 3) / CELL);
  const y0 = Math.floor((Math.min(s.a[1], s.b[1]) - 3) / CELL), y1 = Math.floor((Math.max(s.a[1], s.b[1]) + 3) / CELL);
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) { const k = x + ',' + y; if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(s); }
}
const near = p => buckets.get(Math.floor(p[0] / CELL) + ',' + Math.floor(p[1] / CELL)) || [];
// how far a point is from the nearest street (99: no street within 3 squares)
const toStreet = p => Math.min(99, ...near(p).map(s => segDist(p, s.a, s.b)));
// how far a point is from the pavement of the nearest street (below 0: on the street)
const offStreet = p => Math.min(99, ...near(p).map(s => segDist(p, s.a, s.b) - map.edge[s.k]));
const inPoly = (p, poly) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const wet = p => map.water.some(w => inPoly(p, w.p));
const TREE = /^(tree|pine|bush|blossom)/;

test('the town is drawn from the real map of central Hai Duong, with the credit OpenStreetMap asks for', () => {
  assert.match(map.source, /OpenStreetMap/);
  const names = new Set(map.streets.map(s => s.n));
  for (const n of ['Hồng Quang', 'Quang Trung', 'Trần Hưng Đạo', 'Nguyễn Du', 'Bạch Đằng', 'Phạm Hồng Thái', 'Nguyễn Lương Bằng', 'Lê Thanh Nghị', 'Thống Nhất', 'Ngô Quyền', 'Điện Biên Phủ', 'Nguyễn Văn Linh'])
    assert.ok([...names].some(x => x.includes(n)), 'the street ' + n);
  assert.ok(map.water.some(w => w.k === 'river'), 'the river');
  assert.ok(map.water.filter(w => w.k === 'lake').length >= 3, 'the lakes');
  assert.ok(map.rail.length >= 1, 'the railway');
  assert.ok(map.streets.length >= 1000, 'the streets of the whole city: ' + map.streets.length);
});

test('the whole city of Hai Duong, north straight up on the screen, streets and houses at their real size', () => {
  assert.strictEqual(map.sq, 5, 'one square is 5 metres');
  assert.ok(city.W >= 1500 && city.H >= 1500, 'about 7 km across');
  assert.strictEqual(map.region.length, 4);
  const big = map.road.big * 2 * map.sq, lot = 3 * map.sq;
  assert.ok(big >= 8 && big <= 14, 'a big street is ' + big + ' m wide');
  assert.ok(lot >= 12 && lot <= 18, 'a house lot is ' + lot + ' m');
  // on the screen x - y runs to the right, x + y down: the hospital (north of the square) is higher up
  const scr = p => ({ right: p.x + p.w / 2 - (p.y + p.d / 2), down: p.x + p.w / 2 + p.y + p.d / 2 });
  const h = scr(city.places.hospital), q = scr(city.places.square);
  assert.ok(h.down < q.down - 80, 'north is up');
  assert.ok(Math.abs(h.right - q.right) < (q.down - h.down) / 2, 'and not off to one side');
});

test('the school has a name that fits Hai Duong', () => {
  assert.strictEqual(city.places.school.nameVi, 'Trường THCS Xứ Đông');
  const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
  const files = ['cases/pencil/story.js', 'cases/trophy/story.js', 'cases/trophy/data.js', 'cases/trophy/art.js', 'cases/bracelet/story.js', 'js/world/ban-do.js'];
  for (const f of files) assert.doesNotMatch(fs.readFileSync(path.join(root, f), 'utf8'), /Sao Mai|SAO MAI/, f);
});

test('every place can be walked to from home and from the school, along the streets', () => {
  const ids = Object.keys(city.places);
  for (const a of ['home', 'school']) for (const b of ids) {
    const path = city.route(a, b);
    assert.ok(path && path.length >= 1, a + ' -> ' + b);
    const last = path[path.length - 1], door = city.places[b].door;
    assert.ok(Math.hypot(last.x - door.x, last.y - door.y) < 1e-6, 'the walk ends at the door of ' + b);
    let at = city.places[a].door;
    for (const p of path) {
      const mid = [(at.x + p.x) / 2, (at.y + p.y) / 2];
      assert.ok(toStreet(mid) < 0.05, a + ' -> ' + b + ': a step cuts across the grass at ' + mid.map(v => v.toFixed(1)));
      at = p;
    }
  }
});

test('the short way is taken', () => {
  const len = (from, path) => path.reduce((s, p, i) => s + Math.hypot(p.x - (i ? path[i - 1] : from).x, p.y - (i ? path[i - 1] : from).y), 0);
  const a = city.places.home.door, b = city.places.museum.door;
  const way = len(a, city.route('home', 'museum'));
  assert.ok(way < Math.hypot(a.x - b.x, a.y - b.y) * 1.8, 'not a long way round: ' + way.toFixed(1));
});

test('a route can start in the middle of a walk, from a street corner; a point off the streets has no route', () => {
  const corner = city.route('home', 'school')[2];
  assert.ok(corner.node !== undefined, 'every point of a walk says which corner it is');
  const r = city.route(corner.node, 'home');
  assert.deepStrictEqual([r[r.length - 1].x, r[r.length - 1].y], [city.places.home.door.x, city.places.home.door.y]);
  assert.ok(city.route({ x: corner.x, y: corner.y }, 'home'), 'a corner given by its place on the map');
  assert.strictEqual(city.route({ x: 0.3, y: 0.3 }, 'home'), null);
});

test('the walk keeps to the pavement: beside the roadway, never in the middle of the street', () => {
  const walk = city.walk('home', 'school');
  assert.ok(walk.length >= 3);
  // between two corners the detective is on a pavement; only the crossings go over a roadway
  const mids = walk.slice(1).map((p, i) => [(p.x + walk[i].x) / 2, (p.y + walk[i].y) / 2]);
  const off = mids.filter(p => toStreet(p) < 0.4).length;
  assert.ok(off <= mids.length * 0.25, 'most of the walk is on the pavement (the corners cross the street): ' + off + ' of ' + mids.length + ' steps in the road');
  const s = city.places.school.stand;
  assert.deepStrictEqual(walk[walk.length - 1], { x: s.x, y: s.y }, 'it ends in front of the school');
  assert.ok(Math.hypot(s.x - city.places.school.door.x, s.y - city.places.school.door.y) < 1.6, 'on the pavement by its door');
});

test('every case has a place on the map, an order and a size; the cases of a place come in order', () => {
  const all = city.cases();
  assert.ok(all.length >= 2);
  for (const C of all) {
    assert.ok(city.places[C.place], C.id + ' place');
    assert.ok(['short', 'big'].includes(C.size), C.id + ' size');
    assert.ok(Number.isInteger(C.unit) && C.unit >= 1 && C.unit <= 12, C.id + ' unit');
  }
  assert.deepStrictEqual(all.map(C => C.order), all.map(C => C.order).slice().sort((a, b) => a - b));
  assert.deepStrictEqual(city.casesAt('school').map(C => C.id), ['pencil', 'trophy']);
});

test('a short case is open from the start; the big case opens after a short one is solved, or if it was already begun', () => {
  const fresh = { cases: {}, earned: 0 };
  assert.strictEqual(city.status(fresh, TT.cases.pencil), 'new');
  assert.strictEqual(city.status(fresh, TT.cases.trophy), 'locked');
  const begun = { cases: { trophy: Object.assign(st.newCase(TT.cases.trophy), { stars: 30 }) }, earned: 30 };
  assert.strictEqual(city.status(begun, TT.cases.trophy), 'going', 'nobody is locked out of a case they are in');
  const solved = { cases: { pencil: Object.assign(st.newCase(TT.cases.pencil), { finished: true }) }, solved: { bracelet: true }, earned: 140 };
  assert.strictEqual(city.status(solved, TT.cases.pencil), 'done');
  assert.strictEqual(city.status(solved, TT.cases.trophy), 'new');
});

test('a case of the long story waits for the case before it, and happens at its own place', () => {
  const fresh = { cases: {}, earned: 0 };
  assert.strictEqual(city.status(fresh, TT.cases.bracelet), 'locked');
  const solved = { cases: {}, solved: { pencil: true }, earned: 140 };
  assert.strictEqual(city.status(solved, TT.cases.bracelet), 'new');
  const begun = { cases: { bracelet: Object.assign(st.newCase(TT.cases.bracelet), { stars: 10 }) }, earned: 10 };
  assert.strictEqual(city.status(begun, TT.cases.bracelet), 'going', 'nobody is locked out of a case they are in');
  assert.deepStrictEqual(city.casesAt('bakery').map(C => C.id), ['bracelet']);
  assert.ok(Math.hypot(city.places.bakery.door.x - city.places.home.door.x, city.places.bakery.door.y - city.places.home.door.y) * map.sq < 200, 'Lan’s bakery is close to the detective’s home');
});

test('the detective’s rank in the city follows the stars on the record', () => {
  assert.strictEqual(city.rank(0).title, 'Thám tử tập sự');
  assert.ok(city.rank(100000).title !== city.rank(0).title);
  assert.strictEqual(city.rank(0).next > 0, true, 'the next rank is in sight');
  assert.strictEqual(city.rank(100000).next, null);
  assert.ok(city.rank(0).nextTitle && city.rank(0).nextTitle !== city.rank(0).title, 'and has a name');
});

test('playing a solved short case again does not lock the big case', () => {
  const again = { cases: { pencil: st.newCase(TT.cases.pencil) }, solved: { pencil: true, bracelet: true }, earned: 140 };
  assert.strictEqual(city.status(again, TT.cases.trophy), 'new');
  assert.notStrictEqual(city.status(again, TT.cases.pencil), 'locked');
});

test('the city is big and full: many houses, shops and trees', () => {
  const count = re => city.items.filter(i => re.test(i.k)).length;
  assert.ok(count(/^house|^home|^flats/) >= 8000, 'homes: ' + count(/^house|^home|^flats/));
  assert.ok(count(/^(grocery|bakery|bookshop|cafe|pharmacy|flowers|toyshop|icecream|mall)$/) >= 1000, 'shops');
  assert.ok(count(TREE) >= 3000, 'a green town: ' + count(TREE) + ' trees');
});

test('every picture exists and stands inside the city, off the streets and out of the water; buildings do not overlap', () => {
  const grid = new Map();
  for (const it of city.items) {
    assert.ok(TT.cityArt[it.k], 'no picture for ' + it.k);
    assert.ok(inPoly([it.x + it.w / 2, it.y + it.d / 2], map.region), it.k + ' is outside the city');
    const corners = [[it.x, it.y], [it.x + it.w, it.y], [it.x, it.y + it.d], [it.x + it.w, it.y + it.d], [it.x + it.w / 2, it.y + it.d / 2]];
    for (const p of corners) assert.ok(offStreet(p) > 0, it.k + ' stands on a street at ' + p.map(v => v.toFixed(1)));
    if (it.k !== 'jet') assert.ok(!wet([it.x + it.w / 2, it.y + it.d / 2]), it.k + ' stands in the water');
    if (it.w >= 2 && it.d >= 2) {
      for (let x = Math.floor(it.x / 10); x <= Math.floor((it.x + it.w) / 10); x++) for (let y = Math.floor(it.y / 10); y <= Math.floor((it.y + it.d) / 10); y++) {
        const k = x + ',' + y, here = grid.get(k) || [];
        for (const b of here) {
          const apart = it.x + it.w <= b.x + 0.01 || b.x + b.w <= it.x + 0.01 || it.y + it.d <= b.y + 0.01 || b.y + b.d <= it.y + 0.01;
          assert.ok(apart, it.k + ' and ' + b.k + ' overlap at ' + it.x.toFixed(1) + ',' + it.y.toFixed(1));
        }
        here.push(it); grid.set(k, here);
      }
    }
  }
  const jet = city.items.find(i => i.k === 'jet');
  assert.ok(jet && wet([jet.x + 1, jet.y + 1]), 'the fountain plays in the middle of a lake');
});

test('every place has an English name with its sound, a Vietnamese name, a building, and a door on a street in front of it', () => {
  for (const id in city.places) {
    const p = city.places[id];
    assert.ok(p.name && p.nameVi && /^\/.+\/$/.test(p.ipa), id);
    assert.ok(toStreet([p.door.x, p.door.y]) < 0.01, id + ': the door is on a street');
    const gx = Math.max(p.x - p.door.x, 0, p.door.x - p.x - p.w), gy = Math.max(p.y - p.door.y, 0, p.door.y - p.y - p.d);
    assert.ok(Math.hypot(gx, gy) < 5, id + ': the door is right by the building (' + Math.hypot(gx, gy).toFixed(1) + ')');
    assert.ok(city.items.some(i => i.of === id), id + ' has a building');
  }
});

test('every picture of the town is in the folder, and the page loads the pictures and the map before the town', () => {
  const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
  for (const k in TT.cityArt) assert.ok(fs.existsSync(path.join(root, 'hinh-anh', 'thanh-pho', k + '.png')), k + '.png is missing');
  const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), at = s => page.indexOf(s);
  assert.ok(at('hinh-anh/thanh-pho/danh-sach.js') > 0 && at('hinh-anh/thanh-pho/danh-sach.js') < at('js/world/city.js'));
  assert.ok(at('js/world/ban-do.js') > 0 && at('js/world/ban-do.js') < at('js/world/city.js'));
});

test('the sights of a Vietnamese town are there, the station by the railway, and no two places share a door', () => {
  for (const id of ['home', 'school', 'museum', 'shop', 'grocery', 'park', 'restaurant', 'cinema', 'market', 'townhall', 'temple', 'stadium', 'station', 'bank', 'post', 'culture', 'mall', 'lakepark', 'bookshop', 'bakery', 'police', 'hospital', 'library', 'square'])
    assert.ok(city.places[id], id);
  const doors = Object.values(city.places).map(p => p.door);
  for (let i = 0; i < doors.length; i++) for (let j = i + 1; j < doors.length; j++) assert.ok(Math.hypot(doors[i].x - doors[j].x, doors[i].y - doors[j].y) > 1, 'two doors in one spot');
  const s = city.places.station, railSegs = map.rail.flatMap(r => r.slice(1).map((p, i) => [r[i], p]));
  assert.ok(Math.min(...railSegs.map(([a, b]) => segDist([s.x + s.w / 2, s.y + s.d / 2], a, b))) < 14, 'the station is by the railway');
});

test('round the city: trees and fields, and none of it on a road out of the city', () => {
  assert.ok(city.outside.length >= 3000, 'a forest: ' + city.outside.length);
  for (const it of city.outside) {
    assert.ok(TT.cityArt[it.k], 'no picture for ' + it.k);
    const c = [it.x + it.w / 2, it.y + it.d / 2];
    assert.ok(!inPoly(c, map.region), it.k + ' stands inside the city');
    assert.ok(toStreet(c) > 1.5, it.k + ' stands on a road at ' + c.map(v => v.toFixed(1)));
  }
});

test('nothing grows on a sports field, a car park or a paved square', () => {
  const trees = city.items.filter(i => TREE.test(i.k));
  for (const g of city.grounds.filter(g => g.kind !== 'yard'))
    for (const t of trees.filter(t => Math.abs(t.x - g.x) < 20 && Math.abs(t.y - g.y) < 20))
      assert.ok(!(t.x + 0.5 > g.x + 0.2 && t.x + 0.5 < g.x + g.w - 0.2 && t.y + 0.5 > g.y + 0.2 && t.y + 0.5 < g.y + g.d - 0.2), t.k + ' stands on a ' + g.kind);
});

// ---- walking freely: anywhere on the streets and pavements, with the keys or by clicking the map ----
test('the detective can stand on any street or pavement, not in a house, a lake or a field', () => {
  const home = city.places.home;
  assert.ok(city.walkable(home.stand.x, home.stand.y), 'in front of home');
  assert.ok(city.walkable(home.door.x, home.door.y), 'on the street');
  const house = city.items.find(i => /^house/.test(i.k));
  assert.ok(!city.walkable(house.x + house.w / 2, house.y + house.d / 2), 'not inside a house');
  const lake = map.water.find(w => w.k === 'lake'), c = lake.p.reduce((a, p) => [a[0] + p[0] / lake.p.length, a[1] + p[1] / lake.p.length], [0, 0]);
  if (inPoly(c, lake.p) && toStreet(c) > 3) assert.ok(!city.walkable(c[0], c[1]), 'not in a lake');
  assert.ok(!city.walkable(3, 3), 'not out in the fields');
});

test('walking with the keys: along the street, sliding along it when the key points a little off it, never into a house', () => {
  const s = map.streets.find(x => x.k === 'mid' && x.nd.length >= 2), a = map.nodes[s.nd[0]], b = map.nodes[s.nd[1]];
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
  let p = { x: a[0] + ux * Math.min(1, L / 3), y: a[1] + uy * Math.min(1, L / 3) };
  const q = city.slide(p.x, p.y, ux * 0.3, uy * 0.3);
  assert.ok(Math.hypot(q.x - p.x, q.y - p.y) > 0.25, 'it moves along the street');
  // straight at the side of the street, for a long while: it stops at the edge
  for (let i = 0; i < 60; i++) p = city.slide(p.x, p.y, -uy * 0.2, ux * 0.2);
  assert.ok(city.walkable(p.x, p.y), 'still on the street or the pavement');
  // a little off the street: it slides on along the street
  const r = city.slide(p.x, p.y, ux * 0.3 - uy * 0.15, uy * 0.3 + ux * 0.15);
  assert.ok(city.walkable(r.x, r.y) && Math.hypot(r.x - p.x, r.y - p.y) > 0.1, 'slides along');
});

test('clicking a point of the map: the walk goes there along the streets, and from there on to a place', () => {
  const home = city.places.home, school = city.places.school;
  const spot = { x: school.door.x, y: school.door.y };
  const w = city.walk('home', spot);
  assert.ok(w && w.length >= 2, 'a walk to a point');
  const end = w[w.length - 1];
  assert.ok(Math.hypot(end.x - spot.x, end.y - spot.y) < 2, 'it ends at the point (or on the pavement beside it)');
  assert.ok(w.every(p => city.walkable(p.x, p.y)), 'every corner of it is on a street or a pavement');
  const back = city.walk(spot, 'home');
  assert.deepStrictEqual(back[back.length - 1], { x: home.stand.x, y: home.stand.y }, 'from a point to a place');
  const nodes = city.nodes.length;
  city.walk(spot, { x: home.door.x, y: home.door.y });
  assert.strictEqual(city.nodes.length, nodes, 'the map is left as it was');
  assert.strictEqual(city.walk({ x: 3, y: 3 }, 'home'), null, 'nowhere to start from out in the fields');
});

test('standing in front of a place: the game knows which door the detective is at', () => {
  const s = city.places.bakery.stand;
  assert.strictEqual(city.doorAt(s.x, s.y), 'bakery');
  assert.strictEqual(city.doorAt(s.x + 30, s.y + 30), null);
  // on the little path up to the door, too
  for (const id of ['bakery', 'home', 'school']) {
    const p = city.places[id], path = city.map.paths.find(([a, b]) => [a, b].some(([x, y]) => Math.hypot(x - p.door.x, y - p.door.y) < 0.01));
    assert.ok(path, id + ' has a path to its door');
    const [[ax, ay], [bx, by]] = path;
    assert.strictEqual(city.doorAt((ax + bx) / 2, (ay + by) / 2), id, 'half-way up the path of ' + id);
    assert.strictEqual(city.doorAt(p.door.x, p.door.y), id, 'at the end of the path of ' + id);
    const far = Math.hypot(ax - p.door.x, ay - p.door.y) > 0.01 ? [ax, ay] : [bx, by];
    assert.strictEqual(city.doorAt(far[0], far[1]), id, 'right up at the house of ' + id);
  }
});

test('cases open in the order of the units of the book: Unit 8 waits until Unit 1 and Unit 2 are solved', () => {
  const first = { cases: {}, solved: { pencil: true }, earned: 140 };
  assert.strictEqual(city.status(first, TT.cases.bracelet), 'new', 'Unit 2 comes after Unit 1');
  assert.strictEqual(city.status(first, TT.cases.trophy), 'locked', 'Unit 8 does not jump the queue');
  assert.deepStrictEqual(city.before(first, TT.cases.trophy).map(C => C.id), ['bracelet']);
  const both = { cases: {}, solved: { pencil: true, bracelet: true }, earned: 300 };
  assert.strictEqual(city.status(both, TT.cases.trophy), 'new');
  assert.deepStrictEqual(city.before(both, TT.cases.trophy), []);
  assert.deepStrictEqual(city.before({ cases: {}, earned: 0 }, TT.cases.pencil), [], 'the first case never waits');
});

test('a side story waits only for the case it follows, and never holds up the cases of the season', () => {
  const side = { id: 'zz_side', side: true, place: 'post', order: 9, unit: 2, size: 'mini', after: ['bracelet'] };
  TT.cases.zz_side = side;
  try {
    assert.strictEqual(city.status({ cases: {}, solved: { pencil: true } }, side), 'locked', 'it waits for the case it follows');
    const two = { cases: {}, solved: { pencil: true, bracelet: true } };
    assert.strictEqual(city.status(two, side), 'new', 'and for nothing else');
    assert.deepStrictEqual(city.before(two, TT.cases.trophy), [], 'the next case never waits for a side story');
    side.order = 1;
    assert.deepStrictEqual(city.before({ cases: {}, solved: {} }, TT.cases.bracelet).map(C => C.id), ['pencil']);
  } finally { delete TT.cases.zz_side; }
});

// ---- found by the review of the free walking ----
const wayLen = (from, w) => w.reduce((s, p, i) => s + Math.hypot(p.x - (i ? w[i - 1].x : from.x), p.y - (i ? w[i - 1].y : from.y)), 0);

test('from anywhere on the path up to a door the detective can walk on with the mouse, and back to it', () => {
  for (const id in city.places) {
    const p = city.places[id], path = map.paths.find(q => q.some(([x, y]) => Math.hypot(x - p.door.x, y - p.door.y) < 0.01));
    const [[ax, ay], [bx, by]] = path;
    for (let t = 0; t <= 1.0001; t += 0.1) {
      const pt = { x: ax + (bx - ax) * t, y: ay + (by - ay) * t };
      if (!city.walkable(pt.x, pt.y)) continue;
      const other = id === 'school' ? 'home' : 'school';
      const out = city.walk(pt, other);
      assert.ok(out && out.length, 'from the path of ' + id + ' at ' + t.toFixed(1));
      assert.ok(wayLen(pt, out) < wayLen(city.places[id].stand, city.walk(id, other)) + 8, 'no detour from the path of ' + id);
      const back = city.walk(other, pt);
      assert.ok(back && back.length, 'to the path of ' + id + ' at ' + t.toFixed(1));
      assert.ok(Math.hypot(back[back.length - 1].x - pt.x, back[back.length - 1].y - pt.y) < 0.01, 'ends on that spot');
    }
  }
});

test('two spots on the same piece of street: the walk goes straight from one to the other, and the map is left as it was', () => {
  const links = () => city.nodes.reduce((s, n) => s + n.to.length, 0);
  let tried = 0;
  for (const s of map.streets) {
    if (tried >= 30) break;
    for (let i = 1; i < s.nd.length && tried < 30; i++) {
      const a = map.nodes[s.nd[i - 1]], b = map.nodes[s.nd[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (L < 20) continue;
      const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, side = city.SIDE[s.k];
      const P = { x: a[0] + ux * L * 0.3 - uy * side, y: a[1] + uy * L * 0.3 + ux * side };
      const Q = { x: a[0] + ux * L * 0.6 - uy * side, y: a[1] + uy * L * 0.6 + ux * side };
      if (!city.walkable(P.x, P.y) || !city.walkable(Q.x, Q.y)) continue;
      const n0 = links(), direct = Math.hypot(Q.x - P.x, Q.y - P.y), w = city.walk(P, Q);
      tried++;
      assert.ok(w && wayLen(P, w) < direct + 2 * side + 1, 'straight along the street (' + (w && wayLen(P, w).toFixed(1)) + ' for ' + direct.toFixed(1) + ')');
      assert.strictEqual(links(), n0, 'no link added or lost');
    }
  }
  assert.ok(tried >= 10);
});

test('every point of a walk is on a street, a pavement or a door path', () => {
  const ids = Object.keys(city.places);
  for (const a of ids) for (const b of ids) {
    if (a === b) continue;
    for (const p of city.walk(a, b)) assert.ok(city.walkable(p.x, p.y), a + ' -> ' + b + ': ' + JSON.stringify(p) + ' is off the pavement');
  }
});

test('a detective a little off the pavement is never stuck: some key brings them back', () => {
  for (const s of map.streets.slice(0, 200)) {
    const a = map.nodes[s.nd[0]], b = map.nodes[s.nd[1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (L < 6) continue;
    const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, off = map.edge[s.k] + 0.3;
    const P = { x: (a[0] + b[0]) / 2 - uy * off, y: (a[1] + b[1]) / 2 + ux * off };
    if (city.walkable(P.x, P.y)) continue;
    const moved = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const n = city.slide(P.x, P.y, dx * 0.1, dy * 0.1); return n.x !== P.x || n.y !== P.y; });
    assert.ok(moved, 'stuck at ' + JSON.stringify(P));
  }
});

test('the case to go to next: one being played first, then a new case of the season before a new side story', () => {
  const side = { id: 'zz_side', side: true, place: 'post', order: 2.5, unit: 2, size: 'mini', after: ['pencil'] };
  TT.cases.zz_side = side;
  try {
    const done = (...ids) => ({ cases: Object.fromEntries(ids.map(id => [id, { caseId: id, finished: true }])), solved: Object.fromEntries(ids.map(id => [id, true])) });
    assert.strictEqual(city.next(done('pencil')).id, 'bracelet', 'the next case of the season, though the side story opened too');
    assert.strictEqual(city.next(done('pencil', 'bracelet', 'trophy')).id, 'zz_side');
    const playing = done('pencil'); playing.cases.zz_side = { caseId: 'zz_side', stars: 10 };
    assert.strictEqual(city.next(playing).id, 'zz_side', 'a case being played comes first');
    assert.strictEqual(city.next(done('pencil', 'bracelet', 'trophy', 'zz_side')), null);
  } finally { delete TT.cases.zz_side; }
});
