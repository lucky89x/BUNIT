// Pictures drawn outside the game (for example with an image generator) replace the drawn figures.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const TT = require('./load')('js/core/util.js', 'js/art/pics.js');
const P = TT.pics;

test('a 5-row sheet: each direction has its own row, the left ones are the right ones mirrored', () => {
  assert.deepStrictEqual(P.frame('down', 0, 5), { row: 0, col: 0, flip: false });
  assert.deepStrictEqual(P.frame('down-right', 0, 5), { row: 1, col: 0, flip: false });
  assert.deepStrictEqual(P.frame('right', 0, 5), { row: 2, col: 0, flip: false });
  assert.deepStrictEqual(P.frame('up-right', 0, 5), { row: 3, col: 0, flip: false });
  assert.deepStrictEqual(P.frame('up', 0, 5), { row: 4, col: 0, flip: false });
  assert.deepStrictEqual(P.frame('left', 0, 5), { row: 2, col: 0, flip: true });
  assert.deepStrictEqual(P.frame('up-left', 0, 5), { row: 3, col: 0, flip: true });
  assert.deepStrictEqual(P.frame('down-left', 0, 5), { row: 1, col: 0, flip: true });
});
test('a 3-row sheet (front, side, back): the diagonals use the side view', () => {
  assert.deepStrictEqual(P.frame('down', 0, 3), { row: 0, col: 0, flip: false });
  assert.deepStrictEqual(P.frame('down-left', 0, 3), { row: 1, col: 0, flip: true });
  assert.deepStrictEqual(P.frame('up-right', 0, 3), { row: 1, col: 0, flip: false });
  assert.deepStrictEqual(P.frame('up', 0, 3), { row: 2, col: 0, flip: false });
});
test('walking steps left foot, stand, right foot, stand; standing still uses the first column', () => {
  const q = Math.PI / 2;
  const cols = [0.1, q + 0.1, 2 * q + 0.1, 3 * q + 0.1, 4 * q + 0.1].map(w => P.frame('down', w, 5).col);
  assert.deepStrictEqual(cols, [1, 0, 2, 0, 1]);
  assert.strictEqual(P.frame('down', 0, 5).col, 0);
});
test('a portrait sheet: five faces in a row follow the mood, one face serves every mood', () => {
  assert.strictEqual(P.moodCell('surprised', 5), 3);
  assert.strictEqual(P.moodCell('sad', 5), 4);
  assert.strictEqual(P.moodCell('nonsense', 5), 0);
  assert.strictEqual(P.moodCell('happy', 1), 0);
});
test('every picture the list names is in the game folder', () => {
  const root = path.join(__dirname, '..');
  const src = fs.readFileSync(path.join(root, 'hinh-anh', 'danh-sach.js'), 'utf8');
  let listed = null;
  const fake = { pics: { list: m => { listed = m; } } };
  new Function('TT', src)(fake);
  assert.ok(listed && listed.people && listed.portraits && listed.props, 'the list has people, portraits and props');
  const files = [].concat(Object.values(listed.people), Object.values(listed.portraits), Object.values(listed.props)).map(e => (typeof e === 'string' ? e : e.file));
  for (const f of files) assert.ok(fs.existsSync(path.join(root, f)), f + ' is missing');
});
