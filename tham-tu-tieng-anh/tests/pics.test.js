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

// layout(entry, prop, T, picture width, picture height) -> { boxes: [{x, y, w, h}], rise }
const T = 64;
test('a prop picture stands on the front edge of its floor space and keeps its shape', () => {
  const L = P.layout({}, { x: 5, y: 3, w: 2, h: 1 }, T, 200, 100);
  assert.deepStrictEqual(L.boxes, [{ x: 256, y: 160, w: 128, h: 64 }]);
  assert.strictEqual(L.rise, 0);
});
test('scale makes it wider and taller; rise is how far it pokes above its floor space', () => {
  const L = P.layout({ scale: 1.5 }, { x: 5, y: 3, w: 1, h: 1 }, T, 100, 200);
  assert.deepStrictEqual(L.boxes, [{ x: 272, y: 32, w: 96, h: 192 }]);
  assert.strictEqual(L.rise, 128);
});
test('maxh caps the height (in tiles) and narrows the picture to keep its shape', () => {
  const L = P.layout({ maxh: 2 }, { x: 5, y: 3, w: 2, h: 1 }, T, 100, 200);
  assert.deepStrictEqual(L.boxes, [{ x: 288, y: 96, w: 64, h: 128 }]);
});
test('repeat puts copies side by side to fill a long space', () => {
  const L = P.layout({ maxh: 1, repeat: true }, { x: 5, y: 3, w: 4, h: 1 }, T, 100, 100);
  assert.strictEqual(L.boxes.length, 4);
  assert.deepStrictEqual(L.boxes.map(b => b.x), [192, 256, 320, 384]);
  assert.ok(L.boxes.every(b => b.w === 64 && b.h === 64 && b.y === 160));
});
test('a space deeper than wide (along a side wall) gets one copy per tile, back ones first', () => {
  const L = P.layout({ stack: true }, { x: 5, y: 3, w: 1, h: 3 }, T, 100, 150);
  assert.deepStrictEqual(L.boxes.map(b => b.y + b.h), [160, 224, 288]);
  assert.ok(L.boxes.every(b => b.w === 64 && b.h === 96 && b.x === 288));
  assert.strictEqual(L.rise, 32);
});
test('drop moves the picture down; fit rect fills the space exactly', () => {
  assert.strictEqual(P.layout({ drop: 6 }, { x: 5, y: 3, w: 2, h: 1 }, T, 200, 100).boxes[0].y, 166);
  assert.deepStrictEqual(P.layout({ fit: 'rect' }, { x: 5, y: 3, w: 2, h: 1 }, T, 10, 90).boxes, [{ x: 256, y: 160, w: 128, h: 64 }]);
});

test('a look found in no case can name its own picture (a disguise): look.pic', () => {
  TT.cases = { zz: { people: { dat: { look: { hair: 'short' } } } } };
  assert.strictEqual(P.idOf(TT.cases.zz.people.dat.look), 'dat');
  assert.strictEqual(P.idOf({ hair: 'long', pic: 'dat-toc-gia' }), 'dat-toc-gia');
  assert.strictEqual(P.idOf({ hair: 'long' }), null);
  delete TT.cases;
});
