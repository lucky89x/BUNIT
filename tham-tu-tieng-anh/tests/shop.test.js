// The shop: things to wear and things to ride, bought with the stars of the wallet.
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/store.js', 'js/core/shop.js');
const store = TT.store, shop = TT.shop;

function memory() {
  const m = {};
  return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; } };
}
const rich = n => { store.init(memory()); const p = store.createProfile('Bình', 'girl'); store.earn(p.id, n); return store.getProfile(p.id); };

test('every thing in the shop has a place to wear it, an English name with its sound, a meaning and a price', () => {
  const slots = shop.SLOTS.map(s => s.id);
  assert.deepStrictEqual(slots, ['face', 'neck', 'back', 'shirt', 'ride']);
  for (const s of shop.SLOTS) assert.ok(s.vi && s.en, s.id);
  const ids = Object.keys(shop.items);
  assert.ok(ids.length >= 16);
  assert.ok(shop.items.medal && shop.items.medal.slot === 'neck', 'a medal to wear round the neck');
  assert.ok(shop.items.wings && shop.items.wings.slot === 'back', 'wings on the back');
  for (const gone of ['helmet', 'conical', 'beanie', 'crown']) assert.strictEqual(shop.items[gone], undefined, 'no more hats: ' + gone);
  for (const id of ids) {
    const it = shop.items[id];
    assert.ok(slots.includes(it.slot), id);
    assert.match(it.en, /^[a-z][a-z -]+$/i, id);
    assert.match(it.ipa, /^\/.+\/$/, id);
    assert.ok(it.vi.length > 1, id);
    assert.ok(Number.isInteger(it.price) && it.price >= 30 && it.price <= 600, id);
    if (it.slot === 'shirt') assert.match(it.color, /^#[0-9a-f]{6}$/, id);
    if (it.slot === 'ride') assert.ok(it.speed > 1 && it.speed <= 3, id);
    else assert.strictEqual(it.speed, undefined, id);
  }
  for (const s of slots) assert.ok(ids.some(id => shop.items[id].slot === s), 'something for ' + s);
  assert.ok(shop.items.bicycle.price > shop.items.scooter.price && shop.items.scooter.price > shop.items.skateboard.price, 'faster costs more');
  assert.ok(shop.items.bicycle.speed > shop.items.scooter.speed && shop.items.scooter.speed > shop.items.skateboard.speed);
});

test('buying takes the price from the wallet, keeps the thing, and puts it on', () => {
  const p = rich(500);
  assert.strictEqual(store.buy(p.id, 'sunglasses', shop.items.sunglasses.price), true);
  const q = store.getProfile(p.id);
  assert.strictEqual(q.wallet, 500 - shop.items.sunglasses.price);
  assert.strictEqual(q.earned, 500, 'spending never lowers the record');
  assert.deepStrictEqual(q.items, ['sunglasses']);
  assert.strictEqual(shop.owns(q, 'sunglasses'), true);
  assert.deepStrictEqual(q.wear, { face: 'sunglasses' });
});

test('a thing cannot be bought twice, nor without enough stars', () => {
  const p = rich(100);
  assert.deepStrictEqual(shop.canBuy(p, 'bicycle'), { ok: false, short: shop.items.bicycle.price - 100 });
  assert.strictEqual(store.buy(p.id, 'bicycle', shop.items.bicycle.price), false);
  assert.strictEqual(store.getProfile(p.id).wallet, 100);
  assert.deepStrictEqual(shop.canBuy(p, 'glasses'), { ok: true, short: 0 });
  store.buy(p.id, 'glasses', shop.items.glasses.price);
  assert.deepStrictEqual(shop.canBuy(store.getProfile(p.id), 'glasses'), { ok: false, owned: true, short: 0 });
  assert.strictEqual(store.buy(p.id, 'glasses', shop.items.glasses.price), false);
  assert.strictEqual(store.getProfile(p.id).wallet, 100 - shop.items.glasses.price);
});

test('only things bought can be worn, one in each place; taking off leaves the place empty', () => {
  const p = rich(1000);
  assert.strictEqual(store.wear(p.id, 'neck', 'medal'), false, 'not bought');
  store.buy(p.id, 'medal', shop.items.medal.price);
  store.buy(p.id, 'scarf', shop.items.scarf.price);
  assert.strictEqual(store.wear(p.id, 'neck', 'medal'), true);
  assert.deepStrictEqual(store.getProfile(p.id).wear, { neck: 'medal' });
  assert.strictEqual(store.wear(p.id, 'neck', 'scarf'), true);
  assert.deepStrictEqual(store.getProfile(p.id).wear, { neck: 'scarf' });
  assert.strictEqual(store.wear(p.id, 'neck', null), true);
  assert.deepStrictEqual(store.getProfile(p.id).wear, {});
  assert.strictEqual(shop.speed(store.getProfile(p.id)), 1, 'on foot');
  store.buy(p.id, 'scooter', shop.items.scooter.price);
  assert.strictEqual(store.getProfile(p.id).wear.ride, 'scooter', 'a thing bought is put on at once');
  assert.strictEqual(shop.speed(store.getProfile(p.id)), shop.items.scooter.speed);
});

test('what is worn says, place by place, which thing; things the shop no longer sells are left out', () => {
  const p = rich(1000);
  store.buy(p.id, 'redscarf', 60); store.buy(p.id, 'red', 40);
  const q = store.getProfile(p.id);
  q.wear.face = 'oldthing'; q.items.push('oldthing');
  assert.deepStrictEqual(Object.keys(shop.worn(q)).sort(), ['neck', 'shirt']);
  assert.strictEqual(shop.worn(q).shirt.color, shop.items.red.color);
  assert.deepStrictEqual(shop.worn(null), {});
});

test('old saves get an empty wardrobe; a damaged one is cleaned; export and import keep the clothes', () => {
  const mem = memory();
  mem.setItem('tt_save_v1', JSON.stringify({ v: 1, profiles: [{ id: 'a', name: 'An', avatar: 'boy', cases: {}, earned: 9, wallet: 9 }] }));
  store.init(mem);
  assert.deepStrictEqual(store.getProfile('a').wear, {});
  mem.setItem('tt_save_v1', JSON.stringify({ v: 1, profiles: [{ id: 'b', name: 'B', avatar: 'boy', cases: {}, earned: 9, wallet: 9, items: ['wings', 5], wear: { back: 'wings', face: 'glasses', neck: 7, x: [] } }] }));
  store.init(mem);
  assert.deepStrictEqual(store.getProfile('b').wear, { back: 'wings' }, 'only things owned, by name');
  const text = store.exportProfile('b');
  const back = store.parseImport(text);
  assert.deepStrictEqual(back.items, ['wings']);
  assert.deepStrictEqual(back.wear, { back: 'wings' });
});

test('every thing to wear or ride has its picture from Blender, seen from the five sides', () => {
  const fs = require('fs'), path = require('path');
  require('../hinh-anh/phu-kien/danh-sach.js'); require('../hinh-anh/phu-kien/moc.js');
  for (const id in shop.items) {
    const it = shop.items[id];
    if (it.slot === 'shirt') continue;
    const art = TT.wearArt[id];
    assert.ok(art, 'a picture for ' + id);
    assert.ok(fs.existsSync(path.join(__dirname, '..', art.file)), art.file);
    assert.strictEqual(art.px, 96);
    // the small picture in the shop: the part of one side that is not empty, inside that side
    const [row, x, y, w, h] = art.thumb || [];
    assert.ok([1, 3].includes(row), id + ' thumb side');
    assert.ok(x >= 0 && y >= 0 && w > 10 && h > 10 && x + w <= art.w && y + h <= art.h, id + ' thumb ' + art.thumb);
    if (it.slot === 'ride') {
      assert.strictEqual(art.seat.length, 5, id);
      assert.strictEqual(art.over.length, 5, id);
    } else {
      assert.strictEqual(art.layers.length, 5, id);
      assert.ok(art.layers.every(l => l === 'over' || l === 'under' || l === null), id);
    }
  }
  // the marks of the detective pictures: 15 cells each, and the shirt to tint
  for (const who of ['boy', 'girl']) {
    assert.strictEqual(TT.wearMarks[who].cells.length, 15);
    assert.ok(fs.existsSync(path.join(__dirname, '..', 'hinh-anh/nhan-vat/' + who + '-ao.png')));
  }
});
