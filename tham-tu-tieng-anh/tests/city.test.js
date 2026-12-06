const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'hinh-anh/thanh-pho/danh-sach.js', 'js/world/city.js', 'cases/tu-dien.js', 'cases/chung.js', 'cases/trophy/data.js', 'cases/trophy/story.js', 'cases/pencil/data.js', 'cases/pencil/story.js');
const city = TT.city, st = TT.state;

test('every place on the map can be walked to from every other place, along the roads', () => {
  const ids = Object.keys(city.places);
  assert.ok(ids.length >= 14);
  for (const id of ['home', 'school', 'museum', 'airport', 'shop', 'grocery', 'park', 'restaurant', 'cinema', 'market']) assert.ok(city.places[id], id);
  for (const a of ids) for (const b of ids) {
    const path = city.route(a, b);
    assert.ok(path && path.length >= 1, a + ' -> ' + b);
    const last = path[path.length - 1], door = city.places[b].door;
    assert.deepStrictEqual([last.x, last.y], [door.x, door.y], 'the walk ends at the door of ' + b);
    // every step runs along a road: straight across or straight down
    let at = city.places[a].door;
    for (const p of path) { assert.ok(p.x === at.x || p.y === at.y, a + ' -> ' + b + ': a step cuts across the grass'); at = p; }
  }
});

test('the short way is taken', () => {
  const len = path => path.reduce((s, p, i) => s + (i ? Math.hypot(p.x - path[i - 1].x, p.y - path[i - 1].y) : 0), 0);
  const direct = city.route('home', 'school');
  assert.ok(len([city.places.home.door].concat(direct)) < 20, 'home and school are on the same street, a few houses apart');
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
  const solved = { cases: { pencil: Object.assign(st.newCase(TT.cases.pencil), { finished: true }) }, earned: 140 };
  assert.strictEqual(city.status(solved, TT.cases.pencil), 'done');
  assert.strictEqual(city.status(solved, TT.cases.trophy), 'new');
});

test('the detective’s rank in the city follows the stars on the record', () => {
  assert.strictEqual(city.rank(0).title, 'Thám tử tập sự');
  assert.ok(city.rank(100000).title !== city.rank(0).title);
  assert.strictEqual(city.rank(0).next > 0, true, 'the next rank is in sight');
  assert.strictEqual(city.rank(100000).next, null);
  assert.ok(city.rank(0).nextTitle && city.rank(0).nextTitle !== city.rank(0).title, 'and has a name');
});

test('playing a solved short case again does not lock the big case', () => {
  const again = { cases: { pencil: st.newCase(TT.cases.pencil) }, solved: { pencil: true }, earned: 140 };
  assert.strictEqual(city.status(again, TT.cases.trophy), 'new');
  assert.notStrictEqual(city.status(again, TT.cases.pencil), 'locked');
});
test('a route can start in the middle of a walk, from any street corner or door', () => {
  const r = city.route({ x: city.RX[1], y: city.RY[1] }, 'home');
  assert.deepStrictEqual(r[r.length - 1], { x: city.places.home.door.x, y: city.places.home.door.y });
  assert.strictEqual(city.route({ x: 5, y: 5 }, 'home'), null, 'a point that is not on the streets has no route');
});
test('the city is big: twenty blocks with a name each, many houses, shops and trees', () => {
  assert.strictEqual(Object.keys(city.blocks).length, 20);
  const count = re => city.items.filter(i => re.test(i.k)).length;
  assert.ok(count(/^house|^home|^flats/) >= 25, 'homes: ' + count(/^house|^home|^flats/));
  assert.ok(count(/^(grocery|bakery|bookshop|cafe|pharmacy|flowers|toyshop|icecream|supermarket)$/) >= 9, 'shops');
  assert.ok(count(/^(tree|pine|bush)/) >= 100, 'trees');
  assert.ok(city.W >= 60 && city.H >= 50);
});

test('every picture on the map exists, stands inside the town and off the streets; buildings do not overlap', () => {
  const road = (v, list) => list.some(m => Math.abs(v - m) < city.ROAD);
  for (const it of city.items) {
    assert.ok(TT.cityArt[it.k], 'no picture for ' + it.k);
    assert.ok(it.x >= -0.5 && it.y >= -0.5 && it.x + it.w <= city.W + 0.5 && it.y + it.d <= city.H + 0.5, it.k + ' is outside the town');
    for (const [x, y] of [[it.x, it.y], [it.x + it.w, it.y + it.d], [it.x + it.w / 2, it.y + it.d / 2]]) assert.ok(!road(x, city.RX) && !road(y, city.RY), it.k + ' stands on a street');
  }
  const big = city.items.filter(i => i.w >= 2 && i.d >= 2);
  for (const a of big) for (const b of big) {
    if (a === b) continue;
    const apart = a.x + a.w <= b.x + 0.01 || b.x + b.w <= a.x + 0.01 || a.y + a.d <= b.y + 0.01 || b.y + b.d <= a.y + 0.01;
    assert.ok(apart, a.k + ' and ' + b.k + ' overlap at ' + a.x.toFixed(1) + ',' + a.y.toFixed(1));
  }
});

test('every place has an English name with its sound, a Vietnamese name, and a door on the street south of it', () => {
  for (const id in city.places) {
    const p = city.places[id];
    assert.ok(p.name && p.nameVi && /^\/.+\/$/.test(p.ipa), id);
    assert.ok(city.RY.includes(p.door.y) && p.door.y > p.y + p.d, id + ': the door is on the street below the building');
    assert.ok(p.door.x > p.x - 1 && p.door.x < p.x + p.w + 4, id + ': the door is in front of the building');
    assert.ok(city.items.some(i => i.of === id), id + ' has a building');
  }
});

test('every picture of the town is in the folder, and the page loads their list before the map', () => {
  const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
  for (const k in TT.cityArt) assert.ok(fs.existsSync(path.join(root, 'hinh-anh', 'thanh-pho', k + '.png')), k + '.png is missing');
  const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(page.indexOf('hinh-anh/thanh-pho/danh-sach.js') > 0 && page.indexOf('hinh-anh/thanh-pho/danh-sach.js') < page.indexOf('js/world/city.js'));
});
