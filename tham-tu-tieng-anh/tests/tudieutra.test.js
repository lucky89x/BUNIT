// "Tự điều tra" (self-investigation) foundation: the per-case switch, the player's level, the parent's PIN,
// the chapter question that replaces the to-do list, and saves that survive a case being rewritten.
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/core/store.js');
const st = TT.state, store = TT.store;

function memory(initial) {
  const m = Object.assign({}, initial);
  return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, _m: m };
}

// A tiny two-chapter case. tuDieuTra and rev are switched on per test.
function fixture() {
  return {
    id: 'fx', start: { room: 'r1', x: 5, y: 4 }, rooms: { r1: {}, r2: {} },
    blurb: 'Hộp bút của Lan biến mất.',
    people: { nam: { name: 'Nam' }, long: { name: 'Mr. Long' } },
    clues: { cap: { en: 'lens cap', vi: 'nắp ống kính', desc: 'A black lens cap.', descVi: 'Một cái nắp ống kính màu đen.' }, glue: { en: 'glue', vi: 'keo dán', desc: 'It is on the desk.', descVi: 'Nó ở trên bàn.' } },
    statements: { s1: { who: 'nam', en: 'I am in the library.', vi: 'Em ở thư viện.' } },
    vocab: { glue: { en: 'glue', vi: 'keo dán' } },
    lessons: { l1: { title: 'Giới từ' } },
    intro: [['say', 'long', 'Hello.', 'Chào.'], ['flag', 'intro']],
    things: {
      t1: { room: 'r1', x: 1, y: 1, beats: [
        { id: 'b1', steps: [['say', 'nam', 'Look!', 'Nhìn kìa!'], ['clue', 'cap'], ['ch', { id: 'c1', type: 'mcq', q: '?', opts: [{ t: 'a', ok: true }] }]] },
        { id: 'b2', when: ['ch>=2'], steps: [['stmt', 's1']] },
      ] },
      t2: { room: 'r2', x: 1, y: 1, when: ['ch>=2'], beats: [{ id: 'b3', steps: [['clue', 'glue'], ['lesson', 'l1']] }] },
    },
    chapters: [
      { title: 'One', titleVi: 'Một', recap: 'Chuyện chương 1', q: 'Where is the pencil case?', qVi: 'Hộp bút đang ở đâu?',
        goals: [{ text: 'Hỏi Nam', done: ['clue:cap'], hints: ['h1', 'h2'] }], end: [['flag', 'end1'], ['chapter']] },
      { title: 'Two', titleVi: 'Hai', recap: 'Chuyện chương 2',
        goals: [{ text: 'Tìm keo', done: ['clue:glue'] }, { text: 'Hỏi lại Nam', done: ['stmt:s1'] }], end: [['finish']] },
    ],
    ranks: [{ min: 0, title: 'Tập sự' }],
  };
}

// ---- the level ---------------------------------------------------------------------------------------
test('TT.level: a case that is not switched on always plays at level 0 (Tập sự), whatever the profile says', () => {
  const C = fixture();
  for (const level of [0, 1, 2, undefined]) assert.strictEqual(TT.level({ level }, C), 0);
  assert.strictEqual(TT.level(null, C), 0);
});
test('TT.level: a switched-on case plays at the profile level; a missing or broken level means 1 (Thám tử)', () => {
  const C = Object.assign(fixture(), { tuDieuTra: true });
  assert.strictEqual(TT.level({ level: 0 }, C), 0);
  assert.strictEqual(TT.level({ level: 1 }, C), 1);
  assert.strictEqual(TT.level({ level: 2 }, C), 2);
  assert.strictEqual(TT.level({}, C), 1);
  assert.strictEqual(TT.level({ level: 7 }, C), 1);
  assert.strictEqual(TT.level({ level: '2' }, C), 1);
  assert.strictEqual(TT.state.level, TT.level);
});

// ---- the profile level and the parent PIN in storage ---------------------------------------------
test('a new profile starts at level 1; the level is kept per profile and survives a restart', () => {
  const mem = memory();
  store.init(mem);
  const a = store.createProfile('An', 'boy'), b = store.createProfile('Bình', 'girl');
  assert.strictEqual(a.level, 1);
  assert.strictEqual(store.setLevel(a.id, 2), true);
  assert.strictEqual(store.setLevel(b.id, 0), true);
  assert.strictEqual(store.setLevel(b.id, 5), false, 'only 0, 1 or 2');
  assert.strictEqual(store.setLevel('nobody', 1), false);
  store.init(mem);
  assert.deepStrictEqual(store.profiles().map(p => p.level), [2, 0]);
});
test('a profile saved before levels existed plays at level 1; a broken level is put back to 1', () => {
  const old = { v: 1, profiles: [{ id: 'p1', name: 'An', cases: {} }, { id: 'p2', name: 'Bình', cases: {}, level: 'x' }, { id: 'p3', name: 'Chi', cases: {}, level: 0 }] };
  store.init(memory({ tt_save_v1: JSON.stringify(old) }));
  assert.deepStrictEqual(store.profiles().map(p => p.level), [1, 1, 0]);
});
test('the level goes out with the save file and comes back with it', () => {
  store.init(memory());
  const a = store.createProfile('An', 'boy');
  store.setLevel(a.id, 2);
  const file = store.exportProfile(a.id);
  store.init(memory());
  const p = store.importProfile(file);
  assert.strictEqual(p.level, 2);
  assert.strictEqual(store.getProfile(a.id).level, 2);
  // a file from before levels existed
  const older = JSON.parse(file); delete older.profile.level;
  assert.strictEqual(store.parseImport(JSON.stringify(older)).level, 1);
});
test('the parent PIN: four digits, one for the whole computer, kept after a restart, never in a save file', () => {
  const mem = memory();
  store.init(mem);
  assert.strictEqual(store.hasPin(), false);
  assert.strictEqual(store.pinOk('1234'), false, 'no PIN yet: nothing opens');
  for (const bad of ['123', '12345', '12a4', '', null, 1234]) assert.strictEqual(store.setPin(bad), false, String(bad));
  assert.strictEqual(store.hasPin(), false);
  assert.strictEqual(store.setPin('2468'), true);
  assert.strictEqual(store.pinOk('2468'), true);
  assert.strictEqual(store.pinOk('2469'), false);
  const p = store.createProfile('An', 'boy');
  store.init(mem);
  assert.strictEqual(store.hasPin(), true);
  assert.strictEqual(store.pinOk('2468'), true);
  const file = store.exportProfile(p.id);
  assert.ok(!file.includes('2468'), 'the PIN stays on this computer');
  // a save file brought from another computer does not change the PIN here
  store.importProfile(file);
  assert.strictEqual(store.pinOk('2468'), true);
});

// ---- what the top bar says -----------------------------------------------------------------------
test('goalLine at level 0: the next goal and the counter, as before', () => {
  const C = fixture(), S = st.newCase(C);
  assert.deepStrictEqual(st.goalLine(S, C, 0), { label: '🎯 Việc cần làm', text: 'Hỏi Nam', count: '0/1' });
  st.apply(S, C, ['clue', 'cap']);
  assert.deepStrictEqual(st.goalLine(S, C, 0), { label: '🎯 Việc cần làm', text: 'Đã xong mọi việc của chương này!', count: '1/1' });
});
test('goalLine at level 1: the chapter question, no counter; at level 2: nothing', () => {
  const C = Object.assign(fixture(), { tuDieuTra: true }), S = st.newCase(C);
  assert.deepStrictEqual(st.goalLine(S, C, 1), { label: '🔎 Câu hỏi của chương', text: 'Hộp bút đang ở đâu?', count: '' });
  assert.strictEqual(st.goalLine(S, C, 2), null);
  // a chapter without a question falls back on the case summary
  S.chapter = 2;
  assert.strictEqual(st.goalLine(S, C, 1).text, C.blurb);
});
test('question gives the chapter question in English and Vietnamese', () => {
  const C = fixture(), S = st.newCase(C);
  assert.deepStrictEqual(st.question(S, C), { en: 'Where is the pencil case?', vi: 'Hộp bút đang ở đâu?' });
  S.chapter = 2;
  assert.deepStrictEqual(st.question(S, C), { en: '', vi: C.blurb });
});
test('recap carries the chapter question and what is known: the clues found, as written', () => {
  const C = fixture(), S = st.newCase(C);
  st.apply(S, C, ['clue', 'cap']);
  const r = st.recap(S, C);
  assert.deepStrictEqual(r.question, { en: 'Where is the pencil case?', vi: 'Hộp bút đang ở đâu?' });
  assert.deepStrictEqual(r.known, [{ id: 'cap', en: 'lens cap', vi: 'nắp ống kính', desc: 'A black lens cap.', descVi: 'Một cái nắp ống kính màu đen.' }]);
  assert.strictEqual(r.goals.length, 1, 'goals are still there for level 0');
});

// ---- saves when a case is rewritten (C.rev) ------------------------------------------------------
test('a new save remembers the revision of the case; repair cleans a broken revision', () => {
  const C = Object.assign(fixture(), { rev: 3 });
  assert.strictEqual(st.newCase(C).rev, 3);
  assert.strictEqual(st.newCase(fixture()).rev, 0);
  const S = st.newCase(C); S.rev = 'x';
  assert.strictEqual(st.repair(S, C).rev, 0);
  const T = st.newCase(C); delete T.rev;
  assert.strictEqual(st.repair(T, C).rev, 0, 'a save from before revisions counts as revision 0');
});
test('revChanged: only an unfinished save with another revision than the case', () => {
  const C = fixture(), S = st.newCase(C);
  assert.strictEqual(st.revChanged(S, C), false);
  C.rev = 1;
  assert.strictEqual(st.revChanged(S, C), true);
  S.finished = true;
  assert.strictEqual(st.revChanged(S, C), false, 'a solved case is not played again by step index');
  S.finished = false; S.rev = 1;
  assert.strictEqual(st.revChanged(S, C), false);
});
test('restartChapter in chapter 2: the chapter starts again from what the new content gives, stars and answers kept', () => {
  const C = fixture(), S = st.newCase(C);
  for (const s of C.intro) st.apply(S, C, s);
  st.apply(S, C, ['clue', 'cap']); st.finishBeat(S, { id: 'b1' }); st.score(S, { id: 'c1' }, 0, false);
  for (const s of C.chapters[0].end) st.apply(S, C, s);
  st.apply(S, C, ['clue', 'glue']); st.finishBeat(S, { id: 'b3' });
  S.cur = { thing: 't1', beat: 'b2', i: 0 }; S.time = 300; S.hints = 2; S.flags.opening = true; S.room = 'r2';
  C.rev = 2;                                   // the case was rewritten
  const R = st.restartChapter(S, C);
  assert.strictEqual(R.chapter, 2);
  assert.strictEqual(R.cur, null);
  assert.strictEqual(R.rev, 2);
  assert.strictEqual(R.stars, 10, 'stars kept');
  assert.deepStrictEqual(R.chDone, { c1: true }, 'answered challenges are not paid twice');
  assert.deepStrictEqual(R.clues, ['cap'], 'what was found in chapter 2 must be found again');
  assert.deepStrictEqual(Object.keys(R.beats), ['b1']);
  assert.strictEqual(R.flags.intro, true);
  assert.strictEqual(R.flags.end1, true);
  assert.strictEqual(R.flags.opening, true, 'the film is not shown again');
  assert.deepStrictEqual([R.time, R.hints, R.room], [300, 2, 'r2']);
  assert.strictEqual(st.revChanged(R, C), false);
});
test('restartChapter in chapter 1: back to the beginning of the case (its intro too), stars kept, the film not again', () => {
  const C = fixture(), S = st.newCase(C);
  for (const s of C.intro) st.apply(S, C, s);
  st.apply(S, C, ['clue', 'cap']); st.score(S, { id: 'c1' }, 1, false); st.apply(S, C, ['lesson', 'l1']);
  S.cur = { thing: 't1', beat: 'b1', i: 1 }; S.flags.opening = true; S.room = 'r2';
  C.rev = 1;
  const R = st.restartChapter(S, C);
  assert.strictEqual(R.chapter, 1);
  assert.deepStrictEqual(R.clues, []);
  assert.strictEqual(R.flags.intro, undefined, 'the intro runs again');
  assert.strictEqual(R.flags.opening, true);
  assert.strictEqual(R.stars, 6);
  assert.deepStrictEqual(R.lessons, ['l1'], 'lessons learnt stay in the notebook');
  assert.strictEqual(R.room, 'r1', 'back at the start');
  assert.strictEqual(R.rev, 1);
});
test('restartChapter when the new content cannot be replayed to that chapter keeps what was found and drops only the step index', () => {
  const C = fixture(), S = st.newCase(C);
  for (const s of C.intro) st.apply(S, C, s);
  st.apply(S, C, ['clue', 'cap']);
  for (const s of C.chapters[0].end) st.apply(S, C, s);
  S.cur = { thing: 't1', beat: 'b2', i: 0 };
  C.chapters[0].goals[0].done = ['flag:never'];   // the rewritten chapter 1 cannot be finished by replaying beats
  C.rev = 1;
  const R = st.restartChapter(S, C);
  assert.deepStrictEqual([R.chapter, R.cur, R.rev], [2, null, 1]);
  assert.deepStrictEqual(R.clues, ['cap']);
});

// Some cases (stone, review, oldbook, film, headline, meeting) name their intro flag otherwise (st_intro) or
// set none. The game knows the intro has been played by S.flags.intro, so it must not depend on the content.
function namedIntro() {
  const C = fixture();
  C.intro = [['say', 'long', 'Hello.', 'Chào.'], ['flag', 'fx_intro']];
  return C;
}
test('introPlayed: a save that has got past the intro counts as such, whatever the intro flag of the case is called', () => {
  const C = namedIntro(), S = st.newCase(C);
  assert.strictEqual(st.introPlayed(S), false, 'a new save');
  for (const s of C.intro) st.apply(S, C, s);
  S.cur = { thing: '@intro', beat: '@intro', i: 1 };
  assert.strictEqual(st.introPlayed(S), false, 'still in the intro');
  S.cur = null; st.apply(S, C, ['clue', 'cap']); st.finishBeat(S, { id: 'b1' });
  assert.strictEqual(st.introPlayed(S), true, 'beats done after it');
  const T = st.newCase(C); T.chapter = 2;
  assert.strictEqual(st.introPlayed(T), true, 'a later chapter');
  const U = st.newCase(C); U.flags.intro = true;
  assert.strictEqual(st.introPlayed(U), true);
});
test('introPlayed on an old save (made before the game set flags.intro) of a case whose intro flag has another name', () => {
  const C = namedIntro(), S = st.newCase(C);
  for (const s of C.intro) st.apply(S, C, s);
  st.apply(S, C, ['clue', 'cap']); st.finishBeat(S, { id: 'b1' });
  delete S.rev;
  const R = st.repair(JSON.parse(JSON.stringify(S)), C);
  assert.strictEqual(st.introPlayed(R), true, 'the intro is not played again');
  const fresh = st.repair(JSON.parse(JSON.stringify(st.newCase(C))), C);
  assert.strictEqual(st.introPlayed(fresh), false, 'nothing played: the intro is still to come');
});
test('restartChapter in chapter 2 of a case whose intro flag has another name: the intro is not played again', () => {
  const C = namedIntro(), S = st.newCase(C);
  for (const s of C.intro) st.apply(S, C, s);
  st.apply(S, C, ['clue', 'cap']); st.finishBeat(S, { id: 'b1' }); st.score(S, { id: 'c1' }, 0, false);
  for (const s of C.chapters[0].end) st.apply(S, C, s);
  C.rev = 1;
  const R = st.restartChapter(S, C);
  assert.strictEqual(R.chapter, 2);
  assert.strictEqual(R.flags.intro, true);
  const S1 = st.newCase(C);
  for (const s of C.intro) st.apply(S1, C, s);
  const R1 = st.restartChapter(S1, C);
  assert.strictEqual(R1.flags.intro, undefined, 'chapter 1 starts the case again from its intro');
});

test('translates: the Dịch button and the Vietnamese under English lines are there at levels 0 and 1, not at level 2 (Thám tử giỏi)', () => {
  assert.strictEqual(st.translates(0), true);
  assert.strictEqual(st.translates(1), true);
  assert.strictEqual(st.translates(2), false);
  assert.strictEqual(st.translates(undefined), true);
});
