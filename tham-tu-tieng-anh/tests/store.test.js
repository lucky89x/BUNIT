const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/store.js');
const store = TT.store;

function memory(initial) {
  const m = Object.assign({}, initial);
  return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, _m: m };
}
const broken = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('denied'); }, removeItem() {} };

test('a profile and its case progress survive a restart', () => {
  const mem = memory();
  store.init(mem);
  const p = store.createProfile('Bình', 'girl');
  store.putCase(p.id, 'case1', { v: 1, stars: 30, chapter: 2 });
  store.init(mem);
  assert.strictEqual(store.profiles().length, 1);
  assert.strictEqual(store.profiles()[0].name, 'Bình');
  assert.strictEqual(store.getCase(p.id, 'case1').stars, 30);
});
test('blocked storage reports unavailable and never throws', () => {
  store.init(broken);
  assert.strictEqual(store.available(), false);
  const p = store.createProfile('A', 'boy');
  store.putCase(p.id, 'case1', { v: 1, stars: 1 });
  assert.strictEqual(store.getCase(p.id, 'case1').stars, 1);
});
test('corrupt saved data starts with no profiles', () => {
  store.init(memory({ tt_save_v1: '{not json', tt_settings_v1: 'xx' }));
  assert.strictEqual(store.available(), true);
  assert.deepStrictEqual(store.profiles(), []);
  assert.strictEqual(store.setting('mute'), undefined);
});
test('export leaves out settings and the API key', () => {
  store.init(memory());
  const p = store.createProfile('Bình', 'girl');
  store.setSetting('apiKey', 'SECRET-123');
  const text = store.exportProfile(p.id);
  assert.ok(!text.includes('SECRET-123'));
  assert.strictEqual(JSON.parse(text).profile.name, 'Bình');
});
test('import rejects bad files and leaves profiles untouched', () => {
  store.init(memory());
  store.createProfile('Bình', 'girl');
  for (const bad of ['{}', 'hello', JSON.stringify({ app: 'tham-tu-tieng-anh', v: 99, profile: { id: 'x', name: 'N', cases: {} } }),
    JSON.stringify({ app: 'other', v: 1, profile: { id: 'x', name: 'N', cases: {} } }),
    JSON.stringify({ app: 'tham-tu-tieng-anh', v: 1, profile: { id: 'x' } })]) {
    assert.throws(() => store.importProfile(bad), /./);
  }
  assert.deepStrictEqual(store.profiles().map(p => p.name), ['Bình']);
});
test('import replaces only the profile with the same id', () => {
  store.init(memory());
  const a = store.createProfile('An', 'boy'), b = store.createProfile('Bình', 'girl');
  store.putCase(a.id, 'case1', { v: 1, stars: 5 });
  const file = store.exportProfile(a.id);
  store.putCase(a.id, 'case1', { v: 1, stars: 99 });
  store.importProfile(file);
  assert.strictEqual(store.profiles().length, 2);
  assert.strictEqual(store.getCase(a.id, 'case1').stars, 5);
  assert.strictEqual(store.profiles().find(p => p.id === b.id).name, 'Bình');
});
test('removeProfile deletes one profile', () => {
  store.init(memory());
  const a = store.createProfile('An', 'boy'); store.createProfile('Bình', 'girl');
  store.removeProfile(a.id);
  assert.deepStrictEqual(store.profiles().map(p => p.name), ['Bình']);
});
test('settings persist separately from saves', () => {
  const mem = memory();
  store.init(mem); store.setSetting('mute', true);
  store.init(mem);
  assert.strictEqual(store.setting('mute'), true);
  assert.ok(!(mem._m.tt_save_v1 || '').includes('mute'));
});
