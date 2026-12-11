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
const toStreet = p => Math.min(...segs.map(s => segDist(p, s.a, s.b)));
// how far a point is from the pavement of the nearest street (below 0: on the street)
const offStreet = p => Math.min(...segs.map(s => segDist(p, s.a, s.b) - map.edge[s.k]));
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
  for (const n of ['Hồng Quang', 'Quang Trung', 'Trần Hưng Đạo', 'Nguyễn Du', 'Bạch Đằng', 'Phạm Hồng Thái'])
    assert.ok([...names].some(x => x.includes(n)), 'the street ' + n);
  assert.ok(map.water.some(w => w.k === 'river'), 'the river');
  assert.ok(map.water.filter(w => w.k === 'lake').length >= 3, 'the lakes');
  assert.ok(map.rail.length >= 1, 'the railway');
  assert.ok(map.streets.length >= 120, 'many streets: ' + map.streets.length);
});

test('every place can be walked to from every other place, along the streets', () => {
  const ids = Object.keys(city.places);
  for (const a of ids) for (const b of ids) {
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
  assert.ok(off <= mids.length * 0.15, 'most of the walk is on the pavement: ' + off + ' of ' + mids.length + ' steps in the road');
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
  assert.ok(Math.hypot(city.places.bakery.door.x - city.places.home.door.x, city.places.bakery.door.y - city.places.home.door.y) < 12, 'Lan’s bakery is close to the detective’s home');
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
  assert.ok(count(/^house|^home|^flats/) >= 400, 'homes: ' + count(/^house|^home|^flats/));
  assert.ok(count(/^(grocery|bakery|bookshop|cafe|pharmacy|flowers|toyshop|icecream|mall)$/) >= 30, 'shops');
  assert.ok(count(TREE) >= 500, 'a green town: ' + count(TREE) + ' trees');
  assert.ok(city.W >= 120 && city.H >= 120);
});

test('every picture exists and stands inside the town, off the streets and out of the water; buildings do not overlap', () => {
  for (const it of city.items) {
    assert.ok(TT.cityArt[it.k], 'no picture for ' + it.k);
    assert.ok(it.x >= -0.5 && it.y >= -0.5 && it.x + it.w <= city.W + 0.5 && it.y + it.d <= city.H + 0.5, it.k + ' is outside the town');
    const corners = [[it.x, it.y], [it.x + it.w, it.y], [it.x, it.y + it.d], [it.x + it.w, it.y + it.d], [it.x + it.w / 2, it.y + it.d / 2]];
    for (const p of corners) assert.ok(offStreet(p) > 0, it.k + ' stands on a street at ' + p.map(v => v.toFixed(1)));
    if (it.k !== 'jet') assert.ok(!wet([it.x + it.w / 2, it.y + it.d / 2]), it.k + ' stands in the water');
  }
  const big = city.items.filter(i => i.w >= 2 && i.d >= 2);
  for (let i = 0; i < big.length; i++) for (let j = i + 1; j < big.length; j++) {
    const a = big[i], b = big[j];
    const apart = a.x + a.w <= b.x + 0.01 || b.x + b.w <= a.x + 0.01 || a.y + a.d <= b.y + 0.01 || b.y + b.d <= a.y + 0.01;
    assert.ok(apart, a.k + ' and ' + b.k + ' overlap at ' + a.x.toFixed(1) + ',' + a.y.toFixed(1));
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
    assert.ok(Math.hypot(gx, gy) < 4, id + ': the door is right by the building (' + Math.hypot(gx, gy).toFixed(1) + ')');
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

test('round the town: a forest, and none of it on a road out of the town', () => {
  assert.ok(city.outside.length >= 300, 'a forest: ' + city.outside.length);
  for (const it of city.outside) {
    assert.ok(TT.cityArt[it.k], 'no picture for ' + it.k);
    const c = [it.x + it.w / 2, it.y + it.d / 2];
    assert.ok(c[0] < 0 || c[0] > city.W || c[1] < 0 || c[1] > city.H, it.k + ' stands inside the town');
    assert.ok(toStreet(c) > 1.5, it.k + ' stands on a road at ' + c.map(v => v.toFixed(1)));
  }
});

test('nothing grows on a sports field, a car park or a paved square', () => {
  for (const g of city.grounds.filter(g => g.kind !== 'yard'))
    for (const t of city.items.filter(i => TREE.test(i.k)))
      assert.ok(!(t.x + 0.5 > g.x + 0.2 && t.x + 0.5 < g.x + g.w - 0.2 && t.y + 0.5 > g.y + 0.2 && t.y + 0.5 < g.y + g.d - 0.2), t.k + ' stands on a ' + g.kind);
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
