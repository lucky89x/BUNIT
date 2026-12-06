// The detective dressed from the shop: what is drawn, in which order, for each way the detective faces.
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/shop.js', 'hinh-anh/phu-kien/danh-sach.js', 'hinh-anh/phu-kien/moc.js', 'js/art/pics.js', 'js/art/wear.js');
const W = TT.wear, shop = TT.shop;
const dress = (...ids) => Object.fromEntries(ids.map(id => [shop.items[id].slot, Object.assign({ id }, shop.items[id])]));
const kinds = plan => plan.map(s => s.k + (s.id ? ':' + s.id : '') + (s.part ? ':' + s.part : ''));

test('nothing worn: only the detective', () => {
  assert.deepStrictEqual(kinds(W.plan('down', 0, {}, {})), ['body']);
});

test('seen from the front a cape hangs behind; from the back it covers the detective', () => {
  const worn = dress('cape', 'medal', 'red');
  assert.deepStrictEqual(kinds(W.plan('down', 0, worn, {})), ['item:cape', 'body', 'tint', 'item:medal']);
  assert.deepStrictEqual(kinds(W.plan('up', 0, worn, {})), ['body', 'tint', 'item:cape']);
  const tint = W.plan('down', 0, worn, {}).find(s => s.k === 'tint');
  assert.strictEqual(tint.color, shop.items.red.color);
});

test('things over the detective go back to front: on the back, round the neck, on the face', () => {
  const worn = dress('sunglasses', 'scarf', 'backpack');
  assert.deepStrictEqual(kinds(W.plan('up-left', 0, worn, {})), ['body', 'item:backpack', 'item:scarf']);
  assert.deepStrictEqual(kinds(W.plan('down-right', 0, worn, {})), ['item:backpack', 'body', 'item:scarf', 'item:sunglasses']);
});

test('wings stand out behind the detective seen from the front, and over the back seen from behind', () => {
  const worn = dress('wings', 'medal');
  assert.deepStrictEqual(kinds(W.plan('down', 0, worn, {})), ['item:wings', 'body', 'item:medal']);
  assert.deepStrictEqual(kinds(W.plan('up-right', 0, worn, {})), ['body', 'item:wings']);
});

test('each thing uses the side of its picture that matches the detective, mirrored for the left', () => {
  const s = W.plan('left', 0, dress('scarf'), {}).find(x => x.id === 'scarf');
  assert.deepStrictEqual([s.row, s.flip], [2, true]);
  const b = W.plan('left', 0, dress('scarf'), {}).find(x => x.k === 'body');
  assert.deepStrictEqual([b.row, b.flip], [2, true]);
});

test('in the rooms nobody rides; in the city the detective stands on the skateboard, the legs still', () => {
  const worn = dress('skateboard');
  assert.deepStrictEqual(kinds(W.plan('right', 3, worn, {})), ['body']);
  const city = W.plan('right', 3, worn, { ride: true });
  assert.deepStrictEqual(kinds(city), ['ride:skateboard:under', 'body']);
  const body = city.find(x => x.k === 'body');
  assert.strictEqual(body.col, 0, 'standing, not walking');
  assert.ok(body.lift > 5, 'up on the board');
});

test('on a bicycle the detective sits: legs pedalling, the body from the hips up, the front of the bicycle over it', () => {
  const worn = dress('bicycle', 'scarf');
  const front = W.plan('down', 2, worn, { ride: true });
  assert.deepStrictEqual(kinds(front), ['ride:bicycle:under', 'legs:bicycle', 'body', 'item:scarf', 'ride:bicycle:over']);
  assert.strictEqual(front.find(x => x.k === 'body').sit, true);
  const side = W.plan('right', 2, worn, { ride: true });
  assert.deepStrictEqual(kinds(side), ['ride:bicycle:under', 'legs:bicycle', 'body', 'item:scarf'], 'from the side nothing of the bicycle is nearer');
});

test('the pedals go round: the two feet are always on opposite sides of the crank', () => {
  const art = TT.wearArt.bicycle;
  const r = 2, cr = art.crank[r];
  for (const phase of [0, 1, 2.5, 4]) {
    const [a, b] = W.pedals(cr, phase);
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    assert.ok(Math.abs(mid[0] - cr.c[0]) < 1e-6 && Math.abs(mid[1] - cr.c[1]) < 1e-6, 'opposite');
  }
  const top = W.pedals(cr, Math.PI / 2)[0];
  assert.ok(top[1] < cr.c[1], 'a quarter turn later one foot is up');
});

test('a leg bends at the knee to reach the pedal, and is never longer than it is', () => {
  const hip = [0, 0], L = 25;
  for (const foot of [[0, 40], [10, 30], [0, 49.9], [5, 80]]) {
    const knee = W.knee(hip, foot, L, [1, 0]);
    assert.ok(Math.abs(Math.hypot(knee[0] - hip[0], knee[1] - hip[1]) - L) < 1e-6, 'thigh');
    const reach = Math.min(Math.hypot(foot[0], foot[1]), 2 * L);
    assert.ok(Math.abs(Math.hypot(knee[0] - foot[0], knee[1] - foot[1]) - L) < 1e-6 || reach >= 2 * L - 1e-6, 'shin');
  }
  assert.ok(W.knee(hip, [0, 40], L, [1, 0])[0] > 0, 'the knee goes forwards');
});
