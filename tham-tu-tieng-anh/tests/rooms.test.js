// Every place in the game has its own look: its floor, its walls and, outdoors, what is around it.
// Rooms of one building share nothing but their style; the same room in two cases looks the same.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
// Every case folder: its data, and its art file, which may bring furniture and room styles of its own.
const caseDirs = fs.readdirSync(path.join(__dirname, '..', 'cases'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name)
  .filter(id => !process.env.ONLY || process.env.ONLY.split(',').includes(id));
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'cases/tu-dien.js', 'cases/chung.js', 'js/art/sprites.js',
  ...caseDirs.flatMap(id => ['cases/' + id + '/data.js', 'cases/' + id + '/story.js', 'cases/' + id + '/art.js']));
const S = TT.art.styles;

const rooms = [];
for (const id in TT.cases) for (const r in TT.cases[id].rooms) rooms.push({ caseId: id, id: r, room: TT.cases[id].rooms[r] });
const look = r => [r.floor, r.outdoor ? 'around:' + r.around : 'wall:' + r.wallStyle].join(' · ');

test('every room names a floor, and indoors a wall, or outdoors a surrounding, that the game can draw', () => {
  for (const { caseId, id, room } of rooms) {
    const where = caseId + '/' + id;
    assert.ok(S.floors.includes(room.floor), where + ': floor ' + room.floor);
    if (room.outdoor) assert.ok(S.around.includes(room.around), where + ': around ' + room.around);
    else assert.ok(S.walls.includes(room.wallStyle), where + ': wall ' + room.wallStyle);
  }
});

test('no two different places look alike; the same place looks the same in every case', () => {
  const byLook = {};
  for (const { caseId, id, room } of rooms) (byLook[look(room)] = byLook[look(room)] || new Set()).add(id);
  for (const k in byLook) assert.strictEqual(byLook[k].size, 1, 'these places look alike (' + k + '): ' + [...byLook[k]].join(', '));
  const byId = {};
  for (const { id, room } of rooms) (byId[id] = byId[id] || new Set()).add(look(room));
  for (const k in byId) assert.strictEqual(byId[k].size, 1, k + ' looks different in different cases');
});

test('a case can bring furniture and room styles of its own, but never replace one that exists', () => {
  const A = TT.art;
  A.addProps({ zz_test_prop() {} }, { zz_test_prop: 40 });
  assert.ok(A.hasProp('zz_test_prop'));
  assert.strictEqual(A.tall.zz_test_prop, 40);
  A.addStyles({ floors: { zz_test_floor() {} }, walls: { zz_test_wall() {} }, around: { zz_test_around() {} } });
  assert.ok(A.styles.floors.includes('zz_test_floor') && A.styles.walls.includes('zz_test_wall') && A.styles.around.includes('zz_test_around'));
  assert.throws(() => A.addProps({ desk() {} }), /desk/);
  assert.throws(() => A.addStyles({ floors: { wood() {} } }), /wood/);
  assert.throws(() => A.addProps({ zz_test_prop2() {} }, { table: 90 }), /table/, 'nor how high another piece rises');
  assert.strictEqual(A.tall.table, 20);
});

test('every piece of furniture a room or a film names can be drawn', () => {
  for (const id in TT.cases) {
    const C = TT.cases[id];
    for (const r in C.rooms) for (const p of C.rooms[r].props || []) assert.ok(TT.art.hasProp(p.k), id + '/' + r + ': ' + p.k);
    for (const t in C.things) if (C.things[t].prop) assert.ok(TT.art.hasProp(C.things[t].prop), id + '/' + t + ': ' + C.things[t].prop);
    for (const i in (C.opening && C.opening.items) || {}) assert.ok(TT.art.hasProp(C.opening.items[i].prop), id + ' film: ' + C.opening.items[i].prop);
  }
});

test('every clue has a picture, for the notebook, the map and the newspaper', () => {
  for (const id in TT.cases) for (const k in TT.cases[id].clues) assert.match(TT.art.clues[k] || '', /^<svg/, id + ': clue ' + k);
});

const have = (...ids) => ids.every(id => TT.cases[id]);
test('a garden at home is not drawn like the school yard', { skip: !have('bracelet', 'trophy') }, () => {
  assert.notStrictEqual(TT.cases.bracelet.rooms.garden.around, TT.cases.trophy.rooms.playground.around);
});

test('the blackboard of a classroom says what that day’s lesson is', { skip: !have('pencil', 'trophy') }, () => {
  const board = r => r.props.find(p => p.k === 'board');
  assert.match(board(TT.cases.pencil.rooms.class6a).text.join(' '), /Unit 1/);
  assert.match(board(TT.cases.trophy.rooms.class6a).text.join(' '), /Unit 8/);
});

test('a piece of furniture drawn with other options (alt: other colours) is not taken from the picture of the plain one', () => {
  const A = TT.art, drawn = [];
  A.addProps({ zz_cache_prop(c, x, y, w, h, p) { drawn.push(!!(p && p.alt)); } });
  const ctx = { drawImage() {} };
  const had = 'document' in globalThis, was = globalThis.document;
  globalThis.document = { createElement: () => ({ getContext: () => ({}) }) };
  try {
    A.prop(ctx, { k: 'zz_cache_prop', x: 3, y: 3, w: 1.4, h: 1 }, 64);
    A.prop(ctx, { k: 'zz_cache_prop', x: 8, y: 5, w: 1.4, h: 1, alt: true }, 64);
    A.prop(ctx, { k: 'zz_cache_prop', x: 9, y: 2, w: 1.4, h: 1, alt: true }, 64);
  } finally { if (had) globalThis.document = was; else delete globalThis.document; }
  assert.deepStrictEqual(drawn, [false, true], 'drawn once plain and once with alt, then reused');
});
