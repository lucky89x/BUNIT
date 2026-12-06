// Every place in the game has its own look: its floor, its walls and, outdoors, what is around it.
// Rooms of one building share nothing but their style; the same room in two cases looks the same.
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'cases/tu-dien.js', 'cases/chung.js', 'js/art/sprites.js',
  'cases/trophy/data.js', 'cases/pencil/data.js', 'cases/bracelet/data.js');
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

test('a garden at home is not drawn like the school yard', () => {
  assert.notStrictEqual(TT.cases.bracelet.rooms.garden.around, TT.cases.trophy.rooms.playground.around);
});

test('the blackboard of a classroom says what that day’s lesson is', () => {
  const board = r => r.props.find(p => p.k === 'board');
  assert.match(board(TT.cases.pencil.rooms.class6a).text.join(' '), /Unit 1/);
  assert.match(board(TT.cases.trophy.rooms.class6a).text.join(' '), /Unit 8/);
});
