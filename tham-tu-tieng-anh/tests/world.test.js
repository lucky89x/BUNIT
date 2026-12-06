const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/world/world.js', 'cases/tu-dien.js', 'cases/chung.js', 'cases/trophy/data.js', 'cases/trophy/story.js');
const W = TT.world, C = TT.cases.trophy;

test('blocked stops the player at walls and at furniture', () => {
  const rects = [{ x0: 5, y0: 3, x1: 7, y1: 4 }];
  assert.strictEqual(W.blocked(rects, 10, 4), false);
  assert.strictEqual(W.blocked(rects, 1.1, 4), true, 'left wall');
  assert.strictEqual(W.blocked(rects, 10, 7.9), true, 'bottom wall');
  assert.strictEqual(W.blocked(rects, 6, 3.5), true, 'inside the table');
  assert.strictEqual(W.blocked(rects, 7.2, 3.5), true, 'touching the table edge');
  assert.strictEqual(W.blocked(rects, 7.5, 3.5), false, 'beside the table');
});

test('nearest picks the closest thing within reach, or nothing', () => {
  const list = [{ id: 'a', x: 5, y: 3, w: 2, h: 1 }, { id: 'b', x: 8, y: 3, w: 0.7, h: 0.6 }];
  assert.strictEqual(W.nearest(list, 5, 4.2), 'a');
  assert.strictEqual(W.nearest(list, 7.6, 3.9), 'b');
  assert.strictEqual(W.nearest(list, 12, 6), null);
});

test('solids leaves out flat props and hidden things', () => {
  const room = { props: [{ k: 'rug', x: 5, y: 5, w: 2, h: 2, flat: true }, { k: 'desk', x: 10, y: 5, w: 2, h: 1 }] };
  const things = [{ id: 'n', x: 3, y: 3, npc: 'x' }, { id: 's', x: 4, y: 4, spot: 'chip' }];
  const rects = W.solids(room, things);
  assert.strictEqual(rects.length, 2);
  assert.deepStrictEqual(rects[0], { x0: 9, y0: 4.5, x1: 11, y1: 5.5 });
});

// Walks every room from each door and makes sure nothing is walled in.
test('in every room the player can reach every door and every thing', () => {
  for (const roomId in C.rooms) {
    const room = C.rooms[roomId];
    const things = Object.keys(C.things).filter(id => C.things[id].room === roomId).map(id => Object.assign({ id }, C.things[id]));
    const rects = W.solids(room, things), list = W.targets(things);
    const start = Object.values(C.rooms).flatMap(r => r.doors).find(d => d.to === roomId);
    const sx = start.tx + 0.5, sy = start.ty + 0.5;
    assert.strictEqual(W.blocked(rects, sx, sy), false, `${roomId}: arrival tile is blocked`);
    const step = 0.25, seen = new Set(), queue = [[sx, sy]], found = new Set(), doorsHit = new Set();
    const key = (x, y) => Math.round(x * 4) + ',' + Math.round(y * 4);
    seen.add(key(sx, sy));
    while (queue.length) {
      const [x, y] = queue.pop();
      const n = W.nearest(list, x, y);
      if (n) found.add(n);
      for (const d of room.doors) if (W.doorAt(room, x, y, d.x === 0 ? -1 : d.x === 19 ? 1 : 0, d.y === 0 ? -1 : d.y === 8 ? 1 : 0) === d) doorsHit.add(d.to);
      for (const [dx, dy] of [[step, 0], [-step, 0], [0, step], [0, -step]]) {
        const nx = x + dx, ny = y + dy, k = key(nx, ny);
        if (!seen.has(k) && !W.blocked(rects, nx, ny)) { seen.add(k); queue.push([nx, ny]); }
      }
    }
    for (const t of things) assert.ok(found.has(t.id), `${roomId}: cannot reach ${t.id}`);
    for (const d of room.doors) assert.ok(doorsHit.has(d.to), `${roomId}: cannot reach the door to ${d.to}`);
  }
});

test('the start position is free', () => {
  const things = Object.keys(C.things).filter(id => C.things[id].room === C.start.room).map(id => Object.assign({ id }, C.things[id]));
  assert.strictEqual(W.blocked(W.solids(C.rooms[C.start.room], things), C.start.x, C.start.y), false);
});

// ---- eight directions -----------------------------------------------------------------------------
test('dirOf names all eight directions', () => {
  const d = TT.world.dirOf;
  assert.deepStrictEqual([d(0, -1), d(1, -1), d(1, 0), d(1, 1), d(0, 1), d(-1, 1), d(-1, 0), d(-1, -1)],
    ['up', 'up-right', 'right', 'down-right', 'down', 'down-left', 'left', 'up-left']);
  assert.strictEqual(d(0, 0), null);
});
test('dirOf picks the nearest of the eight for any vector, so people can turn to face the player', () => {
  const d = TT.world.dirOf;
  assert.strictEqual(d(3, 0.4), 'right');
  assert.strictEqual(d(2, 1.7), 'down-right');
  assert.strictEqual(d(-0.2, -5), 'up');
  assert.strictEqual(d(-2, 2.2), 'down-left');
});
test('a diagonal step is no faster than a straight one', () => {
  const m = TT.world.moveVec;
  const a = m(1, 0, 1), b = m(1, 1, 1);
  assert.ok(Math.abs(Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y)) < 1e-9);
  assert.ok(Math.abs(b.x - b.y) < 1e-9);
});

// ---- found by the final review: the mouse can point at a person or an object -------------------------
test('thingAt finds what is drawn under the pointer, the nearer thing first', () => {
  const list = [
    { id: 'desk', x: 5, y: 3, w: 2, h: 1, up: 0.9 },
    { id: 'mai', x: 5, y: 4.2, w: 0.7, h: 0.5, up: 1.7 },
    { id: 'rug', x: 12, y: 6, w: 3, h: 2, up: 0 },
  ];
  assert.strictEqual(W.thingAt(list, 5, 2.2), 'desk', 'the upper part of the desk picture');
  assert.strictEqual(W.thingAt(list, 5, 3.2), 'mai', 'her head is in front of the desk');
  assert.strictEqual(W.thingAt(list, 12, 6.5), 'rug');
  assert.strictEqual(W.thingAt(list, 12, 4.5), null, 'a flat thing has no height');
  assert.strictEqual(W.thingAt(list, 16, 2), null);
});
test('targets say how tall each kind of thing is drawn', () => {
  const t = W.targets([{ id: 'a', npc: 'mai', x: 1, y: 1 }, { id: 'b', prop: 'desk', x: 3, y: 3, w: 2, h: 1 }, { id: 'c', prop: 'rug', flat: true, x: 6, y: 6, w: 2, h: 2 }]);
  assert.ok(t[0].up > 1.2 && t[1].up > 0.5 && t[2].up === 0);
});

test('footfalls: a foot lands each time the stride passes half a turn, the same moments the picture changes feet', () => {
  assert.strictEqual(W.footfalls(0, 0.5), 0);
  assert.strictEqual(W.footfalls(3.0, 3.3), 1);              // passes π
  assert.strictEqual(W.footfalls(6.2, 6.4), 1);              // passes 2π
  assert.strictEqual(W.footfalls(0.1, 0.1), 0, 'standing still');
});

test('a click on the floor finds a way round the furniture', () => {
  const rects = [{ x0: 5, y0: 1, x1: 6, y1: 6 }];   // a wall of furniture with a gap below it
  const path = W.findPath(rects, { x: 3, y: 3 }, { x: 8, y: 3 });
  assert.ok(path && path.length >= 2, 'a way exists');
  const end = path[path.length - 1];
  assert.ok(Math.hypot(end.x - 8, end.y - 3) < 0.3, 'it ends where the player clicked');
  let at = { x: 3, y: 3 };
  for (const p of path) {           // every straight piece of the way is free
    for (let k = 0; k <= 20; k++) assert.strictEqual(W.blocked(rects, at.x + (p.x - at.x) * k / 20, at.y + (p.y - at.y) * k / 20), false);
    at = p;
  }
});

test('a click on furniture walks the player up to it; a click on nothing reachable does nothing', () => {
  const rects = [{ x0: 9, y0: 4, x1: 11, y1: 5 }];
  const thing = { x: 10, y: 4.5, w: 2, h: 1 };
  const path = W.findPath(rects, { x: 3, y: 3 }, { x: 10, y: 4.5 }, thing);
  const end = path[path.length - 1];
  assert.strictEqual(W.nearest([Object.assign({ id: 'desk' }, thing)], end.x, end.y), 'desk', 'close enough to use it');
  const boxed = [{ x0: 1, y0: 1, x1: 19, y1: 2.5 }, { x0: 1, y0: 3.5, x1: 19, y1: 8 }];   // a closed corridor
  assert.strictEqual(W.findPath(boxed.concat([{ x0: 9, y0: 2.5, x1: 10, y1: 3.5 }]), { x: 3, y: 3 }, { x: 15, y: 3 }), null);
});
