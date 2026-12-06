const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/world/city.js', 'cases/tu-dien.js', 'cases/chung.js', 'cases/trophy/data.js', 'cases/trophy/story.js', 'cases/pencil/data.js', 'cases/pencil/story.js');
const city = TT.city, st = TT.state;

test('every place on the map can be walked to from every other place, along the roads', () => {
  const ids = Object.keys(city.places);
  assert.ok(ids.length >= 9);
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
  assert.ok(len([city.places.home.door].concat(direct)) < 500, 'home and school are on the same street');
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
  const r = city.route({ x: city.ROAD_X[1], y: city.ROAD_Y[1] }, 'home');
  assert.deepStrictEqual(r[r.length - 1], { x: city.places.home.door.x, y: city.places.home.door.y });
  assert.strictEqual(city.route({ x: 5, y: 5 }, 'home'), null, 'a point that is not on the streets has no route');
});
test('each place says on which side of its street it stands', () => {
  assert.strictEqual(city.places.school.side, -1, 'north of the street');
  assert.strictEqual(city.places.market.side, 1, 'south of the street');
});
