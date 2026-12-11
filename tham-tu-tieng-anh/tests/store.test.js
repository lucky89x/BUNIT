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
  store.putCase(p.id, 'trophy', { v: 1, stars: 30, chapter: 2 });
  store.init(mem);
  assert.strictEqual(store.profiles().length, 1);
  assert.strictEqual(store.profiles()[0].name, 'Bình');
  assert.strictEqual(store.getCase(p.id, 'trophy').stars, 30);
});
test('blocked storage reports unavailable and never throws', () => {
  store.init(broken);
  assert.strictEqual(store.available(), false);
  const p = store.createProfile('A', 'boy');
  store.putCase(p.id, 'trophy', { v: 1, stars: 1 });
  assert.strictEqual(store.getCase(p.id, 'trophy').stars, 1);
});
test('corrupt saved data starts with no profiles', () => {
  store.init(memory({ tt_save_v1: '{not json', tt_settings_v1: 'xx' }));
  assert.strictEqual(store.available(), true);
  assert.deepStrictEqual(store.profiles(), []);
  assert.strictEqual(store.setting('mute'), undefined);
});
test('export leaves out the settings of this computer', () => {
  store.init(memory());
  const p = store.createProfile('Bình', 'girl');
  store.setSetting('note', 'SECRET-123');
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
  store.putCase(a.id, 'trophy', { v: 1, stars: 5 });
  const file = store.exportProfile(a.id);
  store.putCase(a.id, 'trophy', { v: 1, stars: 99 });
  store.importProfile(file);
  assert.strictEqual(store.profiles().length, 2);
  assert.strictEqual(store.getCase(a.id, 'trophy').stars, 5);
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

// ---- found by the final review ---------------------------------------------------------------------
test('a save that cannot be read is reported and its raw text is kept aside', () => {
  const mem = memory({ tt_save_v1: '{bad json' });
  store.init(mem);
  assert.strictEqual(store.corrupt(), true);
  assert.strictEqual(store.profiles().length, 0);
  assert.strictEqual(mem._m.tt_save_v1_bad, '{bad json');
  store.createProfile('Mới', 'boy');
  assert.strictEqual(mem._m.tt_save_v1_bad, '{bad json', 'the copy survives later saves');
});
test('a healthy or empty storage is not reported as damaged', () => {
  store.init(memory());
  assert.strictEqual(store.corrupt(), false);
  const mem = memory();
  store.init(mem); store.createProfile('A', 'boy'); store.init(mem);
  assert.strictEqual(store.corrupt(), false);
});
test('entries that are not profiles are dropped without breaking the rest', () => {
  const good = { id: 'p1', name: 'An', avatar: 'boy', cases: {} };
  const mem = memory({ tt_save_v1: JSON.stringify({ v: 1, profiles: [null, 7, good, { id: 'x' }] }) });
  store.init(mem);
  assert.deepStrictEqual(store.profiles().map(p => p.id), ['p1']);
  assert.strictEqual(store.corrupt(), true);
});
test('reading a save file does not replace anything until it is put in', () => {
  const mem = memory();
  store.init(mem);
  const p = store.createProfile('An', 'boy');
  store.putCase(p.id, 'trophy', { v: 1, stars: 90 });
  const file = JSON.stringify({ app: 'tham-tu-tieng-anh', v: 1, profile: { id: p.id, name: 'An cũ', avatar: 'boy', cases: { trophy: { v: 1, stars: 10 } } } });
  const incoming = store.parseImport(file);
  assert.strictEqual(incoming.name, 'An cũ');
  assert.strictEqual(store.hasProfile(incoming.id), true);
  assert.strictEqual(store.getCase(p.id, 'trophy').stars, 90, 'nothing replaced yet');
  store.putProfile(incoming);
  assert.strictEqual(store.getCase(p.id, 'trophy').stars, 10);
  assert.strictEqual(store.profiles().length, 1);
  assert.strictEqual(store.hasProfile('nobody'), false);
});

test('an AI key left behind by an earlier version of the game is thrown away', () => {
  const mem = memory({ tt_settings_v1: JSON.stringify({ mute: true, apiKey: 'OLD-KEY', aiModel: 'm' }) });
  store.init(mem);
  assert.strictEqual(store.setting('apiKey'), undefined);
  assert.strictEqual(store.setting('mute'), true);
  assert.ok(!mem._m.tt_settings_v1.includes('OLD-KEY'));
});

test('a save from before the city keeps its progress: the trophy case moves to its new name, its stars fill the purse', () => {
  const old = { v: 1, profiles: [{ id: 'p1', name: 'Cũ', avatar: 'boy', cases: { case1: { v: 1, caseId: 'case1', stars: 120, chapter: 3 } } }] };
  store.init(memory({ tt_save_v1: JSON.stringify(old) }));
  const p = store.profiles()[0];
  assert.strictEqual(store.getCase('p1', 'trophy').stars, 120);
  assert.strictEqual(store.getCase('p1', 'trophy').caseId, 'trophy');
  assert.strictEqual(store.getCase('p1', 'case1'), null);
  assert.strictEqual(p.earned, 120);
  assert.strictEqual(p.wallet, 120);
  assert.deepStrictEqual(p.items, []);
  const file = JSON.stringify({ app: 'tham-tu-tieng-anh', v: 1, profile: old.profiles[0] });
  assert.strictEqual(store.parseImport(file).cases.trophy.caseId, 'trophy', 'an old save file is moved the same way');
});

test('stars earned fill the purse and the record; spending empties only the purse and never goes below zero', () => {
  store.init(memory());
  const p = store.createProfile('Sao', 'girl');
  assert.strictEqual(p.earned, 0);
  store.earn(p.id, 40);
  assert.deepStrictEqual([p.earned, p.wallet], [40, 40]);
  assert.strictEqual(store.spend(p.id, 30), true);
  assert.deepStrictEqual([p.earned, p.wallet], [40, 10], 'the record never goes down');
  assert.strictEqual(store.spend(p.id, 30), false, 'not enough in the purse');
  assert.strictEqual(p.wallet, 10);
  assert.strictEqual(store.spend(p.id, -5), false);
});

// ---- the city: a case played again must not pay its stars twice ------------------------------------
test('stars of a case reach the purse once: playing the case again pays only what goes above the best score', () => {
  store.init(memory());
  const p = store.createProfile('Lại', 'boy');
  assert.strictEqual(store.earnCase(p.id, 'pencil', 10), 10);
  assert.strictEqual(store.earnCase(p.id, 'pencil', 30), 20);
  assert.deepStrictEqual([p.earned, p.wallet, p.best.pencil], [30, 30, 30]);
  assert.strictEqual(store.earnCase(p.id, 'pencil', 10), 0, 'a second run starts below the best score');
  assert.strictEqual(store.earnCase(p.id, 'pencil', 30), 0);
  assert.strictEqual(store.earnCase(p.id, 'pencil', 36), 6, 'only the stars above the best score are new');
  assert.strictEqual(store.earnCase(p.id, 'trophy', 10), 10, 'each case keeps its own best score');
  assert.deepStrictEqual([p.earned, p.wallet], [46, 46]);
});
test('a solved case stays solved when it is played again, and the detective’s place in the city is remembered', () => {
  const mem = memory();
  store.init(mem);
  const p = store.createProfile('Phố', 'girl');
  assert.deepStrictEqual([p.solved, p.at], [{}, 'home']);
  store.solve(p.id, 'pencil');
  store.setAt(p.id, 'school');
  store.putCase(p.id, 'pencil', { v: 1, caseId: 'pencil', stars: 0 });
  store.init(mem);
  assert.deepStrictEqual([store.profiles()[0].solved, store.profiles()[0].at], [{ pencil: true }, 'school']);
});
test('a detective who stopped in the middle of a street is found there again; a broken spot is dropped', () => {
  const mem = memory();
  store.init(mem);
  const p = store.createProfile('Phố', 'boy');
  assert.strictEqual(p.pos, null);
  store.setPos(p.id, { x: 1150.5, y: 870.25 });
  store.init(mem);
  assert.deepStrictEqual(store.profiles()[0].pos, { x: 1150.5, y: 870.25 });
  store.setPos(p.id, null);
  store.init(mem);
  assert.strictEqual(store.profiles()[0].pos, null, 'back at a place');
  const raw = JSON.parse(mem.getItem('tt_save_v1')); raw.profiles[0].pos = { x: 'a', y: 2 };
  store.init(memory({ tt_save_v1: JSON.stringify(raw) }));
  assert.strictEqual(store.profiles()[0].pos, null);
});
test('an older save gets its best scores and solved cases from the cases it holds', () => {
  const old = { v: 1, profiles: [{ id: 'p1', name: 'Cũ', avatar: 'boy', cases: { case1: { v: 1, caseId: 'case1', stars: 120, finished: true }, x: 'junk' } }] };
  store.init(memory({ tt_save_v1: JSON.stringify(old) }));
  const p = store.profiles()[0];
  assert.deepStrictEqual(p.best, { trophy: 120 });
  assert.deepStrictEqual(p.solved, { trophy: true });
  assert.strictEqual(p.at, 'home');
  assert.strictEqual(store.earnCase('p1', 'trophy', 120), 0, 'stars already counted are not paid again');
  const back = store.parseImport(store.exportProfile('p1'));
  assert.deepStrictEqual([back.best, back.solved, back.at], [{ trophy: 120 }, { trophy: true }, 'home'], 'a save file carries them');
});
