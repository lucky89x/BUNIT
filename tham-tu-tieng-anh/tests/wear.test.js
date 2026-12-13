// The detective dressed from the shop: which picture sheet is drawn, with which T-shirt colour, and which cell.
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/shop.js', 'js/art/pics.js', 'js/art/wear.js');
const W = TT.wear, shop = TT.shop;
const dress = (...ids) => Object.fromEntries(ids.map(id => [shop.items[id].slot, Object.assign({ id }, shop.items[id])]));
const sheets = (...keys) => { TT.outfitSheets = {}; for (const k of keys) TT.outfitSheets[k] = { file: k + '.png', mask: k + '-ao.png', w: 240, h: 300, ox: 120, oy: 290, k: 0.48 }; };

test('nothing worn: the detective\'s own picture, no colour', () => {
  sheets();
  assert.deepStrictEqual(W.choose('boy', {}, {}), { entry: null, ride: null, color: null });
});

test('an outfit worn is drawn from its own sheet, when this detective has one', () => {
  sheets('girl-winter');
  assert.strictEqual(W.choose('girl', dress('winter'), {}).entry.file, 'girl-winter.png');
  assert.strictEqual(W.choose('boy', dress('winter'), {}).entry, null, 'no picture of the boy: his own picture');
});

test('the T-shirt colour goes over whichever sheet is drawn', () => {
  sheets('boy-angel');
  const c = W.choose('boy', dress('angel', 'blue'), {});
  assert.strictEqual(c.entry.file, 'boy-angel.png');
  assert.strictEqual(c.color, shop.items.blue.color);
  assert.strictEqual(W.choose('boy', dress('blue'), {}).color, shop.items.blue.color);
});

test('on the city map the detective rides, drawn from the riding sheet; in the rooms the outfit is drawn', () => {
  sheets('boy-bicycle', 'boy-school');
  const worn = dress('bicycle', 'school');
  assert.deepStrictEqual([W.choose('boy', worn, { ride: true }).entry.file, W.choose('boy', worn, { ride: true }).ride], ['boy-bicycle.png', 'bicycle']);
  assert.deepStrictEqual([W.choose('boy', worn, {}).entry.file, W.choose('boy', worn, {}).ride], ['boy-school.png', null]);
  sheets('boy-school');
  assert.deepStrictEqual([W.choose('boy', worn, { ride: true }).entry.file, W.choose('boy', worn, { ride: true }).ride], ['boy-school.png', null], 'no riding picture: walking');
});

test('walking uses the steps of the sheet; riding goes round its three moments; the left is mirrored', () => {
  assert.deepStrictEqual(W.cell('down', 0, false), { row: 0, col: 0, flip: false });
  assert.deepStrictEqual(W.cell('left', Math.PI / 2 + 0.1, false), { row: 2, col: 0, flip: true });
  assert.deepStrictEqual(W.cell('up-right', 0, true), { row: 3, col: 0, flip: false }, 'standing still on the bicycle');
  const cols = [0.1, 2.2, 4.3, 6.4].map(w => W.cell('right', w, true).col);
  assert.deepStrictEqual(cols, [0, 1, 2, 0], 'three moments, then again');
  assert.strictEqual(W.cell('down-left', 1, true).flip, true);
});
