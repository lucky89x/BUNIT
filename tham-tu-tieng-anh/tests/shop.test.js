// The shop: things to wear and things to ride, bought with the stars of the wallet.
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/store.js', 'js/core/shop.js');
const store = TT.store, shop = TT.shop;

function memory() {
  const m = {};
  return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; } };
}
const all = () => { TT.outfitSheets = {}; for (const id in shop.items) for (const who of ['boy', 'girl']) TT.outfitSheets[who + '-' + id] = { file: who + '-' + id + '.png' }; };
const rich = n => { all(); store.init(memory()); const p = store.createProfile('Bình', 'girl'); store.earn(p.id, n); return store.getProfile(p.id); };

test('the shop sells whole outfits, T-shirt colours and things to ride; each is an English word with a price', () => {
  const slots = shop.SLOTS.map(s => s.id);
  assert.deepStrictEqual(slots, ['outfit', 'shirt', 'ride']);
  for (const s of shop.SLOTS) assert.ok(s.vi && s.en, s.id);
  const ids = Object.keys(shop.items);
  const of = slot => ids.filter(id => shop.items[id].slot === slot);
  assert.deepStrictEqual(of('outfit'), ['winter', 'school', 'scientist', 'superhero', 'summer', 'angel']);
  assert.deepStrictEqual(of('ride'), ['skateboard', 'scooter', 'bicycle']);
  assert.strictEqual(of('shirt').length, 6);
  for (const id of ids) {
    const it = shop.items[id];
    assert.ok(slots.includes(it.slot), id);
    assert.match(it.en, /^[a-z][a-z -]+$/i, id);
    assert.match(it.ipa, /^\/.+\/$/, id);
    assert.ok(it.vi.length > 1, id);
    assert.ok(Number.isInteger(it.price) && it.price >= 30 && it.price <= 600, id);
    if (it.slot === 'shirt') assert.match(it.color, /^#[0-9a-f]{6}$/, id);
    if (it.slot === 'outfit') assert.ok(it.parts && it.parts.length > 3, id + ': what the outfit has, in Vietnamese');
    if (it.slot === 'ride') assert.ok(it.speed > 1 && it.speed <= 3, id);
    else assert.strictEqual(it.speed, undefined, id);
  }
  for (const gone of ['helmet', 'crown', 'sunglasses', 'medal', 'cape', 'wings', 'backpack']) assert.strictEqual(shop.items[gone], undefined, 'not sold alone: ' + gone);
  assert.ok(shop.items.bicycle.price > shop.items.scooter.price && shop.items.scooter.price > shop.items.skateboard.price, 'faster costs more');
  assert.ok(shop.items.bicycle.speed > shop.items.scooter.speed && shop.items.scooter.speed > shop.items.skateboard.speed);
});

test('an outfit or a ride is only sold once its picture of this detective is there; T-shirts always', () => {
  const p = rich(1000);                                    // a girl
  TT.outfitSheets = {};
  assert.deepStrictEqual(shop.canBuy(p, 'winter'), { ok: false, soon: true, short: 0 });
  assert.strictEqual(shop.ready('girl', 'winter'), false);
  assert.strictEqual(shop.ready('girl', 'red'), true);
  TT.outfitSheets = { 'boy-winter': { file: 'x.png' } };
  assert.strictEqual(shop.canBuy(p, 'winter').soon, true, 'the boy\'s picture is not the girl\'s');
  TT.outfitSheets['girl-winter'] = { file: 'y.png' };
  assert.deepStrictEqual(shop.canBuy(p, 'winter'), { ok: true, short: 0 });
  assert.strictEqual(shop.sheet('girl', 'winter').file, 'y.png');
  assert.strictEqual(shop.sheet('girl', 'red'), null);
});

test('buying takes the price from the wallet, keeps the thing, and puts it on', () => {
  const p = rich(500);
  assert.strictEqual(store.buy(p.id, 'winter', shop.items.winter.price), true);
  const q = store.getProfile(p.id);
  assert.strictEqual(q.wallet, 500 - shop.items.winter.price);
  assert.strictEqual(q.earned, 500, 'spending never lowers the record');
  assert.deepStrictEqual(q.items, ['winter']);
  assert.strictEqual(shop.owns(q, 'winter'), true);
  assert.deepStrictEqual(q.wear, { outfit: 'winter' });
});

test('a thing cannot be bought twice, nor without enough stars', () => {
  const p = rich(100);
  assert.deepStrictEqual(shop.canBuy(p, 'bicycle'), { ok: false, short: shop.items.bicycle.price - 100 });
  assert.strictEqual(store.buy(p.id, 'bicycle', shop.items.bicycle.price), false);
  assert.strictEqual(store.getProfile(p.id).wallet, 100);
  assert.deepStrictEqual(shop.canBuy(p, 'red'), { ok: true, short: 0 });
  store.buy(p.id, 'red', shop.items.red.price);
  assert.deepStrictEqual(shop.canBuy(store.getProfile(p.id), 'red'), { ok: false, owned: true, short: 0 });
  assert.strictEqual(store.buy(p.id, 'red', shop.items.red.price), false);
  assert.strictEqual(store.getProfile(p.id).wallet, 100 - shop.items.red.price);
});

test('only things bought can be worn, one in each place; taking off leaves the place empty', () => {
  const p = rich(1000);
  assert.strictEqual(store.wear(p.id, 'outfit', 'angel'), false, 'not bought');
  store.buy(p.id, 'angel', shop.items.angel.price);
  store.buy(p.id, 'summer', shop.items.summer.price);
  assert.strictEqual(store.wear(p.id, 'outfit', 'angel'), true);
  assert.deepStrictEqual(store.getProfile(p.id).wear, { outfit: 'angel' });
  assert.strictEqual(store.wear(p.id, 'outfit', 'summer'), true);
  assert.deepStrictEqual(store.getProfile(p.id).wear, { outfit: 'summer' });
  assert.strictEqual(store.wear(p.id, 'outfit', null), true);
  assert.deepStrictEqual(store.getProfile(p.id).wear, {});
  assert.strictEqual(shop.speed(store.getProfile(p.id)), 1, 'on foot');
  store.buy(p.id, 'scooter', shop.items.scooter.price);
  assert.strictEqual(store.getProfile(p.id).wear.ride, 'scooter', 'a thing bought is put on at once');
  assert.strictEqual(shop.speed(store.getProfile(p.id)), shop.items.scooter.speed);
});

test('what is worn says, place by place, which thing; things the shop no longer sells are left out', () => {
  const p = rich(1000);
  store.buy(p.id, 'school', shop.items.school.price); store.buy(p.id, 'red', 40);
  const q = store.getProfile(p.id);
  q.wear.face = 'sunglasses'; q.items.push('sunglasses');       // bought before the shop sold outfits
  assert.deepStrictEqual(Object.keys(shop.worn(q)).sort(), ['outfit', 'shirt']);
  assert.strictEqual(shop.worn(q).shirt.color, shop.items.red.color);
  assert.deepStrictEqual(shop.worn(null), {});
});

test('old saves get an empty wardrobe; a damaged one is cleaned; export and import keep the clothes', () => {
  const mem = memory();
  mem.setItem('tt_save_v1', JSON.stringify({ v: 1, profiles: [{ id: 'a', name: 'An', avatar: 'boy', cases: {}, earned: 9, wallet: 9 }] }));
  store.init(mem);
  assert.deepStrictEqual(store.getProfile('a').wear, {});
  mem.setItem('tt_save_v1', JSON.stringify({ v: 1, profiles: [{ id: 'b', name: 'B', avatar: 'boy', cases: {}, earned: 9, wallet: 9, items: ['angel', 5], wear: { outfit: 'angel', face: 'glasses', neck: 7, x: [] } }] }));
  store.init(mem);
  assert.deepStrictEqual(store.getProfile('b').wear, { outfit: 'angel' }, 'only things owned, by name');
  const text = store.exportProfile('b');
  const back = store.parseImport(text);
  assert.deepStrictEqual(back.items, ['angel']);
  assert.deepStrictEqual(back.wear, { outfit: 'angel' });
});

test('the outfit pictures listed are there, each with its shirt to tint when it has one', () => {
  const fs = require('fs'), path = require('path');
  delete TT.outfitSheets;
  require('../hinh-anh/nhan-vat/bo/danh-sach.js');
  for (const key in TT.outfitSheets) {
    const e = TT.outfitSheets[key], [who, id] = key.split('-');
    assert.ok(['boy', 'girl'].includes(who) && shop.items[id] && shop.items[id].slot !== 'shirt', key);
    assert.ok(fs.existsSync(path.join(__dirname, '..', e.file)), e.file);
    if (e.mask) assert.ok(fs.existsSync(path.join(__dirname, '..', e.mask)), e.mask);
    assert.ok(e.w > 20 && e.h > 20 && e.ox > 0 && e.oy > 0 && e.k > 0, key);
  }
  assert.ok(fs.existsSync(path.join(__dirname, '..', 'hinh-anh/nhan-vat/boy-ao.png')));
  assert.ok(fs.existsSync(path.join(__dirname, '..', 'hinh-anh/nhan-vat/girl-ao.png')));
});
