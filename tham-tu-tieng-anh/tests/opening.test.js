// The opening scene of a case: a short silent film of the moment of the crime, played before the case
// begins. The culprit is a black figure. Here only the timing is checked: where everyone is at a moment.
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/opening.js');
const O = TT.opening;

const film = () => ({
  room: 'r', when: ['Monday, 9:00', 'Thứ Hai, 9 giờ'],
  cast: { culprit: { x: 2, y: 4, dir: 'right' }, lan: { x: 10, y: 4, hidden: true } },
  items: { box: { prop: 'redcase', x: 6, y: 4, w: 0.5, h: 0.4 } },
  steps: [
    ['line', 'A quiet morning.', 'Một buổi sáng yên tĩnh.'],
    ['walk', 'culprit', [[6, 4]]],                 // 4 tiles
    ['take', 'culprit', 'box'],
    ['sfx', 'click'],
    ['flash'],
    ['walk', 'culprit', [[6, 6], [2, 6]], 4],      // 6 tiles, fast
    ['put', 'box', 2, 7],
    ['show', 'lan'],
    ['clear'],
    ['wait', 1],
  ],
});

const at = (f, t) => O.frame(f, t);
const who = (fr, id) => fr.actors.find(a => a.id === id);
const thing = (fr, id) => fr.items.find(i => i.id === id);

test('the film is as long as its steps; a walk takes as long as its way at its speed', () => {
  const tl = O.timeline(film());
  const walk = tl.steps.find(s => s.step[0] === 'walk');
  assert.ok(Math.abs(walk.dur - 4 / O.SPEED) < 1e-9);
  const fast = tl.steps.filter(s => s.step[0] === 'walk')[1];
  assert.ok(Math.abs(fast.dur - 6 / 4) < 1e-9);
  assert.ok(Math.abs(tl.length - tl.steps.reduce((n, s) => n + s.dur, 0)) < 1e-9);
  assert.ok(tl.length > 6 && tl.length < 20);
});

test('before anything happens everyone is where the cast puts them', () => {
  const fr = at(film(), 0);
  assert.deepStrictEqual([who(fr, 'culprit').x, who(fr, 'culprit').y, who(fr, 'culprit').dir], [2, 4, 'right']);
  assert.strictEqual(who(fr, 'lan').hidden, true);
  assert.deepStrictEqual([thing(fr, 'box').x, thing(fr, 'box').y], [6, 4]);
  assert.deepStrictEqual(fr.when, ['Monday, 9:00', 'Thứ Hai, 9 giờ']);
});

test('a walk moves step by step, facing the way it goes, and stops at the end', () => {
  const f = film(), tl = O.timeline(f), walk = tl.steps.find(s => s.step[0] === 'walk');
  const mid = who(at(f, walk.start + walk.dur / 2), 'culprit');
  assert.ok(Math.abs(mid.x - 4) < 1e-6 && mid.y === 4);
  assert.strictEqual(mid.moving, true);
  assert.strictEqual(mid.dir, 'right');
  assert.ok(mid.walk > 0, 'the legs move');
  const end = who(at(f, walk.start + walk.dur + 0.01), 'culprit');
  assert.deepStrictEqual([end.x, end.y, end.moving], [6, 4, false]);
  // The second walk turns the corner: first down, then left.
  const fast = tl.steps.filter(s => s.step[0] === 'walk')[1];
  assert.strictEqual(who(at(f, fast.start + 0.2), 'culprit').dir, 'down');
  assert.strictEqual(who(at(f, fast.start + fast.dur - 0.1), 'culprit').dir, 'left');
});

test('a thing taken goes along in the hand; a thing put down stays where it is put', () => {
  const f = film(), tl = O.timeline(f);
  const fast = tl.steps.filter(s => s.step[0] === 'walk')[1];
  const fr = at(f, fast.start + fast.dur / 2), c = who(fr, 'culprit'), b = thing(fr, 'box');
  assert.strictEqual(b.heldBy, 'culprit');
  assert.ok(Math.abs(b.x - c.x) < 0.6 && Math.abs(b.y - c.y) < 1.2);
  const end = at(f, tl.length);
  assert.deepStrictEqual([thing(end, 'box').x, thing(end, 'box').y, thing(end, 'box').heldBy], [2, 7, null]);
});

test('a thing put on a table stays up on the table top', () => {
  const f = film();
  f.steps = [['take', 'culprit', 'box'], ['put', 'box', 4, 4.4, 0.45]];
  const it = thing(at(f, 10), 'box');
  assert.deepStrictEqual([it.x, it.y, it.lift, it.heldBy], [4, 4.4, 0.45, null]);
});

test('a caption stays until the next one, or until it is cleared', () => {
  const f = film(), tl = O.timeline(f);
  assert.deepStrictEqual(at(f, 0.1).caption, ['A quiet morning.', 'Một buổi sáng yên tĩnh.']);
  const walk = tl.steps.find(s => s.step[0] === 'walk');
  assert.deepStrictEqual(at(f, walk.start + 0.5).caption, ['A quiet morning.', 'Một buổi sáng yên tĩnh.']);
  assert.strictEqual(at(f, tl.length).caption, null);
  assert.ok(tl.steps[0].dur >= 2, 'a line is shown long enough to read');
});

test('a flash is bright at once and gone half a second later; hidden people can come on', () => {
  const f = film(), tl = O.timeline(f), flash = tl.steps.find(s => s.step[0] === 'flash');
  assert.ok(at(f, flash.start + 0.01).flash > 0.9);
  assert.strictEqual(at(f, flash.start + 0.6).flash, 0);
  assert.strictEqual(who(at(f, tl.length), 'lan').hidden, false);
});

test('the sounds of the film come at their moments, each once', () => {
  const f = film(), tl = O.timeline(f), click = tl.steps.find(s => s.step[0] === 'sfx');
  assert.deepStrictEqual(O.cues(f, 0, click.start - 0.01), []);
  assert.deepStrictEqual(O.cues(f, click.start - 0.01, click.start + 0.01), ['click']);
  assert.deepStrictEqual(O.cues(f, click.start + 0.01, tl.length), []);
});

test('steps in "together" run at the same time; the longest sets the length', () => {
  const f = film();
  f.steps = [['together', ['walk', 'culprit', [[4, 4]]], ['walk', 'lan', [[10, 8]]]]];
  const tl = O.timeline(f);
  assert.ok(Math.abs(tl.length - 4 / O.SPEED) < 1e-9);
  const fr = at(f, 2 / O.SPEED);
  assert.ok(Math.abs(who(fr, 'culprit').x - 4) < 1e-6, 'the short walk is over');
  assert.ok(Math.abs(who(fr, 'lan').y - 6) < 1e-6, 'the long one is half way');
});

test('a shake and a change of light last a moment; the film knows when it is over', () => {
  const f = film();
  f.light = 0.2;
  f.steps = [['shake', 0.5], ['light', 0.6], ['wait', 1]];
  const tl = O.timeline(f);
  assert.ok(at(f, 0.1).shake > 0);
  assert.strictEqual(at(f, 0.6).shake, 0);
  assert.strictEqual(at(f, 0).dark, 0.2);
  assert.ok(Math.abs(at(f, tl.length).dark - 0.6) < 1e-9);
  assert.strictEqual(at(f, tl.length - 0.1).done, false);
  assert.strictEqual(at(f, tl.length).done, true);
});

test('every English line of a film can be listed, for the dictionary check', () => {
  assert.deepStrictEqual(O.lines(film()), ['A quiet morning.']);
});

test('in the truth replay the culprit is drawn as who they are, in the disguise the film gives them if any', () => {
  const C = { culprit: 'dat', people: { dat: { look: { hair: 'short' } }, lan: { look: { hair: 'bun' } } } };
  assert.deepStrictEqual(O.lookOf(C, { cast: { culprit: {} } }, 'culprit'), { hair: 'short' });
  assert.deepStrictEqual(O.lookOf(C, { cast: { culprit: { look: { hair: 'long', hat: 'cap' } } } }, 'culprit'), { hair: 'long', hat: 'cap' });
  assert.deepStrictEqual(O.lookOf(C, { cast: { culprit: {}, lan: {} } }, 'lan'), { hair: 'bun' });
  assert.strictEqual(O.lookOf(C, { cast: { ti: {} } }, 'ti'), undefined);
});
