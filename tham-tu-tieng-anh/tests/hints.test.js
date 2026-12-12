// "Tự điều tra", help without answers (plan §3 and §6 item 5): "Hỏi bác Long" with three rungs paid in
// case stars, the time really played, the safety net that helps for free when the child is stuck for long,
// and the two badges at the end of a case.
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/core/store.js');
const st = TT.state, store = TT.store;
const MIN = 60 * 1000;

function memory(initial) {
  const m = Object.assign({}, initial);
  return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; }, _m: m };
}

function fixture() {
  return {
    id: 'fx', tuDieuTra: true, rev: 1, culprit: 'nam', start: { room: 'r1', x: 5, y: 4 }, rooms: { r1: {}, r2: {} },
    people: { nam: { name: 'Nam' }, lan: { name: 'Lan' }, phong: { name: 'Phong' }, long: { name: 'Mr. Long' } },
    clues: { cap: { en: 'lens cap', vi: 'nắp' }, glue: { en: 'glue', vi: 'keo' }, map: { en: 'map', vi: 'bản đồ' } },
    statements: { s1: { who: 'nam', en: 'I am in the library.', vi: 'Em ở thư viện.' } }, vocab: {}, lessons: {},
    intro: [['flag', 'intro']],
    things: {
      t1: { room: 'r1', x: 1, y: 1, beats: [{ id: 'b1', steps: [['clue', 'cap']] }, { id: 'b2', steps: [['clue', 'glue']] }] },
      t2: { room: 'r2', x: 1, y: 1, beats: [{ id: 'b3', when: ['ch>=2'], steps: [['clue', 'map'], ['ch', { id: 'acc', type: 'accuse', who: ['nam', 'lan'], culprit: 'nam', evid: ['cap'], ev: ['cap'] }]] }] },
    },
    chapters: [
      { title: 'One', titleVi: 'Một', q: 'Where?', qVi: 'Ở đâu?', goals: [
        { text: 'Tìm nắp', done: ['clue:cap'], hints: ['cũ 1', 'cũ 2'],
          hints2: [{ where: 'Phòng này còn 3 chỗ cháu chưa xem kỹ.' }, { compare: ['cap', 's1'] }, { reveal: 'Nhìn dưới gầm bàn.' }] },
        { text: 'Tìm keo', done: ['clue:glue'], hints: ['keo 1', 'keo 2'] },
      ], end: [['chapter']] },
      { title: 'Two', titleVi: 'Hai', q: 'Who?', qVi: 'Ai?', hints2: [{ where: 'Sang phòng bên cạnh.' }, { reveal: 'Bản đồ ở trên tường.' }],
        goals: [{ text: 'Tìm bản đồ', done: ['clue:map'], hints: ['bđ 1', 'bđ 2'] }], end: [['finish']] },
    ],
    ranks: [{ min: 0, title: 'Tập sự' }, { min: 20, title: 'Thám tử' }],
  };
}

// ---- the ladder of "Hỏi bác Long" ------------------------------------------------------------------
test('ladder: three rungs from hints2, priced 5 / 10 / 20 case stars; the third says it gives away part of the answer', () => {
  const C = fixture(), S = st.newCase(C);
  const L = st.ladder(S, C);
  assert.strictEqual(L.key, '1:0');
  assert.deepStrictEqual(L.rungs.map(r => [r.n, r.kind, r.price]), [[1, 'where', 5], [2, 'compare', 10], [3, 'reveal', 20]]);
  assert.strictEqual(L.rungs[0].text, 'Phòng này còn 3 chỗ cháu chưa xem kỹ.');
  assert.deepStrictEqual(L.rungs[1].ids, ['cap', 's1']);
  assert.strictEqual(L.rungs[1].text, 'Đặt hai thứ này cạnh nhau xem.');
  assert.strictEqual(L.rungs[2].label, 'lộ bớt đáp án');
  assert.strictEqual(L.rungs[2].text, 'Nhìn dưới gầm bàn.');
});
test('ladder falls back on the old hints when a goal has no hints2: rung 1 = hint 1, rung 3 = hint 2 labelled "lộ đáp án"', () => {
  const C = fixture(), S = st.newCase(C);
  st.apply(S, C, ['clue', 'cap']);
  const L = st.ladder(S, C);
  assert.strictEqual(L.key, '1:1');
  assert.deepStrictEqual(L.rungs.map(r => [r.n, r.kind, r.price, r.text]), [[1, 'where', 5, 'keo 1'], [3, 'reveal', 20, 'keo 2']]);
  assert.strictEqual(L.rungs[1].label, 'lộ đáp án');
});
test('ladder uses the chapter hints2 when the goal has none; no unfinished goal means no ladder', () => {
  const C = fixture(), S = st.newCase(C);
  S.chapter = 2;
  const L = st.ladder(S, C);
  assert.strictEqual(L.key, '2:*');
  assert.deepStrictEqual(L.rungs.map(r => [r.n, r.text]), [[1, 'Sang phòng bên cạnh.'], [3, 'Bản đồ ở trên tường.']]);
  st.apply(S, C, ['clue', 'map']);
  assert.strictEqual(st.ladder(S, C), null);
});

// ---- asking costs case stars, never the wallet -------------------------------------------------------
test('ask: each rung is paid once, in order, into S.hintCost; S.stars is not touched; seeing them again is free', () => {
  const C = fixture(), S = st.newCase(C);
  S.stars = 40;
  assert.deepStrictEqual(st.opened(S, '1:0'), []);
  const a = st.ask(S, C);
  assert.deepStrictEqual([a.n, a.price], [1, 5]);
  assert.deepStrictEqual([S.hintCost, S.stars, st.caseStars(S)], [5, 40, 35]);
  assert.deepStrictEqual(st.opened(S, '1:0'), [1]);
  assert.strictEqual(st.ask(S, C).n, 2);
  assert.strictEqual(st.ask(S, C).n, 3);
  assert.strictEqual(st.ask(S, C), null, 'nothing more to ask for this goal');
  assert.strictEqual(S.hintCost, 35);
  assert.strictEqual(st.asked(S), 3);
  assert.deepStrictEqual(st.opened(S, '1:0'), [1, 2, 3]);
  st.ladder(S, C); st.opened(S, '1:0');           // looking again costs nothing
  assert.strictEqual(S.hintCost, 35);
  assert.deepStrictEqual(st.compareNow(S, C), ['cap', 's1'], 'rung 2 is open: the notebook lights these two up');
  S.stars = 20;
  assert.strictEqual(st.caseStars(S), 0, 'the case score never goes below 0');
  assert.strictEqual(st.rank(S, C).stars, 0, 'the rank is worked out on the case stars after hints');
});
test('ask on the fallback ladder skips the missing rung 2; compareNow is null without an open compare rung', () => {
  const C = fixture(), S = st.newCase(C);
  st.apply(S, C, ['clue', 'cap']);
  assert.strictEqual(st.ask(S, C).n, 1);
  assert.strictEqual(st.compareNow(S, C), null);
  const r = st.ask(S, C);
  assert.deepStrictEqual([r.n, r.price, r.label], [3, 20, 'lộ đáp án']);
  assert.strictEqual(S.hintCost, 25);
});

// ---- time really played ------------------------------------------------------------------------------
test('tick: active time grows only while the child has pressed a key or clicked in the last 60 seconds', () => {
  const S = st.newCase(fixture());
  assert.strictEqual(S.activeMs, 0);
  st.tick(S, 1000, 0);
  st.tick(S, 1000, 59 * 1000);
  st.tick(S, 1000, 60 * 1000);      // a minute without a key or a click: the clock stops
  st.tick(S, 1000, 5 * MIN);
  assert.strictEqual(S.activeMs, 2000);
});

// ---- the safety net (mocked clock: S.activeMs is set by hand) -----------------------------------------
test('net at level 1: about 4 minutes without progress gives a free rung 1 said by Lan, 8 minutes rung 2, 15 minutes an offer from bác Long', () => {
  const C = fixture(), S = st.newCase(C);
  assert.strictEqual(st.netDue(S, C, 1), null);
  S.activeMs = 3.9 * MIN;
  assert.strictEqual(st.netDue(S, C, 1), null);
  S.activeMs = 4 * MIN;
  let due = st.netDue(S, C, 1);
  assert.deepStrictEqual([due.n, due.kind, due.by, !!due.offer], [1, 'where', 'lan', false]);
  st.netGive(S, C, due, true);
  assert.deepStrictEqual(st.opened(S, '1:0'), [1], 'a free rung is open for good: seeing it again costs nothing');
  assert.strictEqual(S.hintCost, 0, 'the safety net is free');
  assert.strictEqual(st.asked(S), 0, 'and is not counted as asking');
  assert.strictEqual(st.netDue(S, C, 1), null, 'once only');
  S.activeMs = 8 * MIN;
  due = st.netDue(S, C, 1);
  assert.deepStrictEqual([due.n, due.kind, due.by], [2, 'compare', 'long']);
  st.netGive(S, C, due, true);
  S.activeMs = 15 * MIN;
  due = st.netDue(S, C, 1);
  assert.deepStrictEqual([due.n, due.kind, due.by, due.offer], [3, 'reveal', 'long', true]);
  st.netGive(S, C, due, false);                  // the child says no thanks
  assert.deepStrictEqual(st.opened(S, '1:0'), [1, 2]);
  assert.strictEqual(st.netDue(S, C, 1), null, 'not asked again until something new is found');
  assert.strictEqual(S.hintCost, 0);
});
test('net: progress (a new clue, beat or chapter) starts the waiting again', () => {
  const C = fixture(), S = st.newCase(C);
  S.activeMs = 3 * MIN;
  assert.strictEqual(st.netDue(S, C, 1), null);
  st.apply(S, C, ['clue', 'cap']);
  assert.strictEqual(st.netDue(S, C, 1), null, 'the game looks every second, so the clue is noticed at once');
  S.activeMs = 6 * MIN;                          // 3 minutes since the clue
  assert.strictEqual(st.netDue(S, C, 1), null);
  S.activeMs = 7 * MIN;
  assert.strictEqual(st.netDue(S, C, 1).n, 1);
  st.finishBeat(S, { id: 'b2' });               // a beat done is progress too
  assert.strictEqual(st.netDue(S, C, 1), null);
});
test('net: wrong answers in one place: 3 give rung 2 at once, 6 give the offer', () => {
  const C = fixture(), S = st.newCase(C);
  st.wrongAt(S, 'ch1'); st.wrongAt(S, 'ch1');
  assert.strictEqual(st.netDue(S, C, 1), null);
  assert.strictEqual(st.wrongAt(S, 'ch1'), 3);
  let due = st.netDue(S, C, 1);
  assert.strictEqual(due.n, 2);
  st.netGive(S, C, due, true);
  assert.strictEqual(st.wrongAt(S, 'ch2'), 1, 'another place counts from the start');
  for (let k = 0; k < 5; k++) st.wrongAt(S, 'ch2');
  due = st.netDue(S, C, 1);
  assert.deepStrictEqual([due.n, due.offer], [3, true]);
  st.wrongDone(S);
  assert.strictEqual(S.wrong, null);
});
test('net skips a rung the child already paid for, and on the fallback ladder never gives a rung 2', () => {
  const C = fixture(), S = st.newCase(C);
  st.ask(S, C);                                   // rung 1 paid
  S.activeMs = 4 * MIN;
  assert.strictEqual(st.netDue(S, C, 1), null, 'rung 1 is open already');
  S.activeMs = 8 * MIN;
  assert.strictEqual(st.netDue(S, C, 1).n, 2);
  const T = st.newCase(C);
  st.apply(T, C, ['clue', 'cap']);               // the second goal has only old hints
  T.activeMs = 9 * MIN;
  const due = st.netDue(T, C, 1);
  assert.strictEqual(due.n, 1, 'no compare rung: the free line is rung 1');
  st.netGive(T, C, due, true);
  assert.strictEqual(st.netDue(T, C, 1), null);
  T.activeMs = 24 * MIN;
  assert.strictEqual(st.netDue(T, C, 1).n, 3);
});
test('net at level 2 is slower (10 / 25 minutes); level 0 has no net at all', () => {
  const C = fixture(), S = st.newCase(C);
  S.activeMs = 9 * MIN;
  assert.strictEqual(st.netDue(S, C, 2), null);
  S.activeMs = 10 * MIN;
  const due = st.netDue(S, C, 2);
  assert.strictEqual(due.n, 1);
  st.netGive(S, C, due, true);
  S.activeMs = 24 * MIN;
  assert.strictEqual(st.netDue(S, C, 2), null);
  S.activeMs = 25 * MIN;
  assert.deepStrictEqual([st.netDue(S, C, 2).n, st.netDue(S, C, 2).offer], [3, true]);
  const Z = st.newCase(C);
  Z.activeMs = 60 * MIN;
  for (let k = 0; k < 9; k++) st.wrongAt(Z, 'x');
  assert.strictEqual(st.netDue(Z, C, 0), null);
});
test('friend: the free line comes from Lan, else Phong, else the grown-up of the case; hintBy defaults to Mr. Long', () => {
  const C = fixture();
  assert.strictEqual(st.friend(C), 'lan');
  delete C.people.lan;
  assert.strictEqual(st.friend(C), 'phong');
  delete C.people.phong;
  assert.strictEqual(st.friend(C), 'long');
  assert.strictEqual(st.hintBy(C), 'long');
  C.hintBy = 'nga';
  assert.strictEqual(st.hintBy(C), 'nga');
  assert.strictEqual(st.friend(C), 'nga');
});

// ---- saves -----------------------------------------------------------------------------------------
test('repair cleans the new fields; restartChapter keeps what was paid, asked and played', () => {
  const C = fixture(), S = st.newCase(C);
  assert.deepStrictEqual([S.hintCost, S.activeMs, S.hintLog, S.wrong, S.accWrong], [0, 0, [], null, 0]);
  Object.assign(S, { hintCost: -3, activeMs: 'x', hintLog: [{ k: '1:0', r: 1, free: false }, { k: 7, r: 1 }, { k: '1:0', r: 9 }, 'junk', { k: '1:0', r: 1, free: true }], wrong: { at: 5, n: 'x' }, accWrong: NaN, net: 'x' });
  const R = st.repair(S, C);
  assert.deepStrictEqual([R.hintCost, R.activeMs, R.accWrong, R.wrong, R.net], [0, 0, 0, null, null]);
  assert.deepStrictEqual(R.hintLog, [{ k: '1:0', r: 1, free: false }], 'bad entries and repeats are dropped');
  const old = st.newCase(C);
  for (const k of ['hintCost', 'activeMs', 'hintLog', 'wrong', 'accWrong', 'net']) delete old[k];
  const O = st.repair(old, C);
  assert.deepStrictEqual([O.hintCost, O.activeMs, O.hintLog, O.wrong, O.accWrong, O.net], [0, 0, [], null, 0, null], 'a save from before has nothing paid');
  const G = st.newCase(C);
  G.wrong = { at: 'c1', n: 2 }; G.net = { sig: '1|0|0', at: 1000, given: 1 };
  const K = st.repair(G, C);
  assert.deepStrictEqual([K.wrong, K.net], [{ at: 'c1', n: 2 }, { sig: '1|0|0', at: 1000, given: 1 }]);
  const P = st.newCase(C);
  st.ask(P, C); P.activeMs = 12345; P.accWrong = 1;
  const Q = st.restartChapter(P, C);
  assert.deepStrictEqual([Q.hintCost, Q.activeMs, Q.accWrong, Q.hintLog.length], [5, 12345, 1, 1]);
});

// ---- badges -----------------------------------------------------------------------------------------
test('badges: "Tự phá án" with no paid hint, "Một phát ăn ngay" when the decision was right at once; none at level 0', () => {
  const C = fixture(), S = st.newCase(C);
  st.score(S, { id: 'acc' }, 0, false); st.accused(S, 0);
  assert.deepStrictEqual(st.badges(S, C, 1), ['tuPha', 'motPhat']);
  assert.deepStrictEqual(st.badges(S, C, 0), [], 'the old guided way gives no badge');
  S.activeMs = 20 * MIN; st.netGive(S, C, st.netDue(S, C, 1), true);
  assert.deepStrictEqual(st.badges(S, C, 1), ['tuPha', 'motPhat'], 'free help from the safety net does not count');
  st.ask(S, C);
  assert.deepStrictEqual(st.badges(S, C, 2), ['motPhat']);
  const T = st.newCase(C);
  st.score(T, { id: 'acc' }, 1, false); st.accused(T, 1);
  assert.deepStrictEqual(st.badges(T, C, 1), ['tuPha']);
  const U = st.newCase(C);                         // the decision not made yet
  assert.deepStrictEqual(st.badges(U, C, 1), ['tuPha']);
  assert.deepStrictEqual(Object.keys(st.BADGES), ['tuPha', 'motPhat']);
  assert.strictEqual(st.BADGES.tuPha.name, 'Tự phá án');
  assert.strictEqual(st.BADGES.motPhat.name, 'Một phát ăn ngay');
});
test('badges are saved on the profile, once, and go out and come back with the save file', () => {
  store.init(memory());
  const a = store.createProfile('An', 'boy');
  assert.deepStrictEqual(a.badges, {});
  assert.deepStrictEqual(store.award(a.id, 'stone', ['tuPha']), ['tuPha']);
  assert.deepStrictEqual(store.award(a.id, 'stone', ['tuPha', 'motPhat']), ['motPhat'], 'only new badges are reported');
  assert.deepStrictEqual(store.award('nobody', 'stone', ['tuPha']), []);
  const file = store.exportProfile(a.id);
  store.init(memory());
  const p = store.importProfile(file);
  assert.deepStrictEqual(p.badges, { stone: { tuPha: true, motPhat: true } });
  const older = JSON.parse(file); older.profile.badges = { stone: { tuPha: 'yes', motPhat: true }, x: 5, '': { a: true } };
  assert.deepStrictEqual(store.parseImport(JSON.stringify(older)).badges, { stone: { motPhat: true } }, 'broken badges are dropped');
  delete older.profile.badges;
  assert.deepStrictEqual(store.parseImport(JSON.stringify(older)).badges, {});
});

// Rung 1 of the safety net is said by a friend of the child (Lan, Phong) but written in the grown-up's voice.
test('friendVoice: a hint written for the grown-up, said by Lan: "cháu" becomes "cậu", the grown-up is named', () => {
  assert.strictEqual(st.friendVoice('Phòng này còn vài chỗ cháu chưa xem kỹ.', 'bác Long'), 'Phòng này còn vài chỗ cậu chưa xem kỹ.');
  assert.strictEqual(st.friendVoice('Cháu đã nhìn kỹ dưới các đồ đạc chưa?', 'bác Long'), 'Cậu đã nhìn kỹ dưới các đồ đạc chưa?');
  assert.strictEqual(st.friendVoice('Bác đang chờ cháu ở Phòng Vịnh Hạ Long đây.', 'bác Long'), 'Bác Long đang chờ cậu ở Phòng Vịnh Hạ Long đây.');
  assert.strictEqual(st.friendVoice('Một người bạn cũ của bác đang chờ cháu.', 'bác Long'), 'Một người bạn cũ của bác Long đang chờ cậu.');
  assert.strictEqual(st.friendVoice('Trong tiệm của bà còn vài chỗ cháu chưa xem kỹ.', 'bà Hạnh'), 'Trong tiệm của bà Hạnh còn vài chỗ cậu chưa xem kỹ.');
  assert.strictEqual(st.friendVoice('Bác Nga đứng ở bàn. Bà Lụa ở quầy.', 'bác Long'), 'Bác Nga đứng ở bàn. Bà Lụa ở quầy.', 'names stay as they are');
  assert.strictEqual(st.friendVoice('Ngoài phố có hai bạn nhỏ.', 'bác Long'), 'Ngoài phố có hai bạn nhỏ.');
});
