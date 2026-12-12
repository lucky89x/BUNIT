// "Tự điều tra", show and accuse (plan §2 steps 3 and 6, §6 items 6 and 7): "Đưa ra…" a clue card to a
// person or a thing (thing.show), and the final decision with two cards of different kinds (accuse v2).
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js');
const st = TT.state;

function fixture() {
  return {
    id: 'fx2', tuDieuTra: true, rev: 1, culprit: 'binh', start: { room: 'r1', x: 5, y: 4 }, rooms: { r1: {}, r2: {} },
    people: { binh: { name: 'Mr. Binh' }, toan: { name: 'Mr. Toan' }, hien: { name: 'Ms. Hien' }, lan: { name: 'Lan' } },
    clues: { photo: { en: 'photo', vi: 'ảnh' }, badge: { en: 'badge', vi: 'bảng tên' }, log: { en: 'shop book', vi: 'sổ' },
      crane: { en: 'crane', vi: 'hạc' }, mirror: { en: 'mirror photo', vi: 'ảnh soi gương' }, cap: { en: 'cap', vi: 'mũ' } },
    statements: {}, vocab: {}, lessons: {},
    intro: [['flag', 'intro']],
    things: {
      t_binh: { room: 'r1', x: 2, y: 2, npc: 'binh', label: 'Mr. Binh',
        beats: [{ id: 'b_binh', steps: [['say', 'binh', 'Hello.', 'Chào.'], ['clue', 'photo']] }],
        show: {
          photo: [['say', 'binh', 'Oh! That is my photo.', 'Ồ! Đó là ảnh của tôi.'], ['clue', 'badge'], ['flag', 'binh_shown'], ['chapter']],
          badge: { when: ['ch>=2'], steps: [['say', 'binh', 'It is my badge.', 'Đó là bảng tên của tôi.']] },
          '*': [['say', 'binh', 'I do not know.', 'Tôi không biết.']],
        } },
      t_toan: { room: 'r1', x: 4, y: 2, npc: 'toan', label: 'Mr. Toan' },
      t_wall: { room: 'r2', x: 4, y: 1, prop: 'wall', label: 'Mirror wall',
        show: { photo: [['clue', 'mirror'], ['ch', { id: 'wall_q', type: 'mcq', q: 'What time?', opts: [{ t: '11:45', ok: true }, { t: '12:15', why: 'x' }] }]] } },
      t_door: { room: 'r2', x: 8, y: 1, prop: 'door', label: 'Door', when: ['shown:photo@t_wall'], beats: [{ id: 'b_door', steps: [['clue', 'crane']] }] },
    },
    chapters: [
      { title: 'One', titleVi: 'Một', q: 'Who?', qVi: 'Ai?', goals: [{ text: 'x', done: ['flag:binh_shown'], hints: ['a', 'b'] }], end: [] },
      { title: 'Two', titleVi: 'Hai', q: 'Where?', qVi: 'Đâu?', goals: [{ text: 'y', done: ['clue:crane'], hints: ['a', 'b'] }], end: [['finish']] },
    ],
    ranks: [{ min: 0, title: 'Tập sự' }],
  };
}

// The final decision of the new kind: a person and two cards of different kinds.
function acc() {
  return {
    id: 'acc2', type: 'accuse', q: 'Ai đã xô chú Hùng?', who: ['binh', 'toan', 'hien'], culprit: 'binh',
    evid: ['photo', 'badge', 'log', 'crane', 'mirror', 'cap'],
    groups: { time: ['mirror', 'log'], place: ['badge'], object: ['crane', 'photo'], look: ['cap'] },
    ev: ['mirror', 'badge', 'cap'], weak: ['log'], need: 2,
    excludes: { log: ['toan'], cap: ['hien'] },
    whyWho: { toan: ['Look at the shop book again.', 'Xem lại sổ bán hàng đi.'] },
    why: 'Đúng rồi!',
  };
}

// ---- "Đưa ra…" -------------------------------------------------------------------------------------
test('a new save has nothing shown; the condition shown:clue@thing holds once that card was shown to that thing', () => {
  const C = fixture(), S = st.newCase(C);
  assert.deepStrictEqual(S.shown, []);
  assert.strictEqual(st.check(S, ['shown:photo@t_wall']), false);
  assert.strictEqual(st.check(S, ['!shown:photo@t_wall']), true);
  st.markShown(S, 'photo@t_wall');
  st.markShown(S, 'photo@t_wall');
  assert.deepStrictEqual(S.shown, ['photo@t_wall']);
  assert.strictEqual(st.check(S, ['shown:photo@t_wall']), true);
  assert.strictEqual(st.check(S, ['shown:photo@t_binh']), false);
});

test('showFor: the matching steps run the first time; afterwards the lines again, never a chapter or the end twice', () => {
  const C = fixture(), S = st.newCase(C);
  let f = st.showFor(S, C, 't_binh', 'photo');
  assert.deepStrictEqual([f.key, f.match, f.first], ['photo@t_binh', true, true]);
  assert.deepStrictEqual(f.steps.map(s => s[0]), ['say', 'clue', 'flag', 'chapter']);
  st.markShown(S, f.key);
  f = st.showFor(S, C, 't_binh', 'photo');
  assert.deepStrictEqual([f.match, f.first], [true, false]);
  assert.deepStrictEqual(f.steps.map(s => s[0]), ['say', 'clue', 'flag'], 'no second chapter step');
});

test('showFor: a card that means nothing there runs the "*" lines, or a shrug of the person, or "Nothing happens." for a thing', () => {
  const C = fixture(), S = st.newCase(C);
  let f = st.showFor(S, C, 't_binh', 'crane');
  assert.strictEqual(f.match, false);
  assert.deepStrictEqual(f.steps, [['say', 'binh', 'I do not know.', 'Tôi không biết.']]);
  f = st.showFor(S, C, 't_toan', 'photo');
  assert.strictEqual(f.match, false);
  assert.strictEqual(f.steps.length, 1);
  assert.deepStrictEqual(f.steps[0].slice(0, 2), ['say', 'toan'], 'a person with no show lines shrugs in their own voice');
  f = st.showFor(S, C, 't_wall', 'crane');
  assert.deepStrictEqual(f.steps[0].slice(0, 3), ['say', 'me', 'Nothing happens.']);
  f = st.showFor(S, C, '~3', 'crane');
  assert.deepStrictEqual(f.steps[0].slice(0, 3), ['say', 'me', 'Nothing happens.'], 'furniture accepts a card too, and nothing happens');
});

test('showFor: a show line with a when waits for it (until then the "*" lines run)', () => {
  const C = fixture(), S = st.newCase(C);
  assert.strictEqual(st.showFor(S, C, 't_binh', 'badge').match, false);
  S.chapter = 2;
  const f = st.showFor(S, C, 't_binh', 'badge');
  assert.strictEqual(f.match, true);
  assert.deepStrictEqual(f.steps, [['say', 'binh', 'It is my badge.', 'Đó là bảng tên của tôi.']]);
});

test('showable: only a case that has show lines offers "Đưa ra…"', () => {
  const C = fixture();
  assert.strictEqual(st.showable(C), true);
  delete C.things.t_binh.show; delete C.things.t_wall.show;
  assert.strictEqual(st.showable(C), false);
});

test('showsFor lists the shows a player can still do there: the card is held, not shown yet, its when holds', () => {
  const C = fixture(), S = st.newCase(C);
  assert.deepStrictEqual(st.showsFor(S, C, 't_binh'), []);
  S.clues.push('photo');
  assert.deepStrictEqual(st.showsFor(S, C, 't_binh').map(x => x.card), ['photo']);
  S.clues.push('badge');
  assert.deepStrictEqual(st.showsFor(S, C, 't_binh').map(x => x.card), ['photo'], 'badge waits for chapter 2');
  st.markShown(S, 'photo@t_binh');
  assert.deepStrictEqual(st.showsFor(S, C, 't_binh'), []);
});

test('the challenges of a case include those inside show lines; the do-everything player shows cards too', () => {
  const C = fixture();
  assert.ok(st.challenges(C).some(c => c.id === 'wall_q'));
  const S = st.replayTo(C, 2);
  assert.ok(S, 'chapter 2 is reached by showing the photo to Mr. Binh');
  assert.ok(S.shown.includes('photo@t_binh'));
  assert.ok(S.clues.includes('badge'));
});

test('repair cleans the shown list; a show counts as progress for the safety net', () => {
  const C = fixture(), S = st.newCase(C);
  S.shown = ['photo@t_wall', 'photo@t_wall', 'nope@t_wall', 'photo@nothing', 7, 'photo'];
  st.repair(S, C);
  assert.deepStrictEqual(S.shown, ['photo@t_wall']);
  S.shown = 'broken';
  st.repair(S, C);
  assert.deepStrictEqual(S.shown, []);
  S.shown = ['photo@~2'];
  st.repair(S, C);
  assert.deepStrictEqual(S.shown, ['photo@~2'], 'a card shown to furniture is kept');
  // the safety net: showing a card is progress, so its waiting starts again
  const T = st.newCase(C);
  T.activeMs = 0;
  C.chapters[0].hints2 = [{ where: 'Xem kỹ.' }];
  st.netDue(T, C, 1);
  T.activeMs = 5 * 60000;
  st.markShown(T, 'photo@t_wall');
  assert.strictEqual(st.netDue(T, C, 1), null, 'the wait starts again after a show');
});

// ---- accuse v2 -------------------------------------------------------------------------------------
test('the four kinds of evidence have an icon and a question', () => {
  assert.deepStrictEqual(Object.keys(st.GROUPS), ['time', 'place', 'object', 'look']);
  assert.deepStrictEqual(Object.values(st.GROUPS).map(g => g.icon), ['⏰', '📍', '🔧', '👤']);
  assert.strictEqual(st.groupOf(acc(), 'badge'), 'place');
  assert.strictEqual(st.groupOf(acc(), 'nothing'), null);
});

test('accuse2: the right person with two proving cards of different kinds solves it', () => {
  const ch = acc();
  assert.strictEqual(st.accuse2(ch, 'binh', ['mirror', 'badge']).ok, true);
  assert.strictEqual(st.accuse2(ch, 'binh', ['cap', 'badge', 'mirror']).ok, true);
});
test('accuse2: two cards of the same kind count once; one proving card is not enough', () => {
  const ch = acc();
  ch.ev = ['mirror', 'badge', 'cap', 'log']; ch.weak = [];
  let r = st.accuse2(ch, 'binh', ['mirror', 'log']);
  assert.deepStrictEqual([r.ok, r.who, r.proof, r.groups], [false, true, false, 1]);
  r = st.accuse2(acc(), 'binh', ['mirror', 'crane']);
  assert.deepStrictEqual([r.ok, r.who, r.proof], [false, true, false]);
});
test('accuse2: a card that proves nothing spoils the proof (picking every card does not work); a weak card neither counts nor spoils', () => {
  const ch = acc();
  assert.strictEqual(st.accuse2(ch, 'binh', ch.evid).ok, false);
  assert.deepStrictEqual(st.accuse2(ch, 'binh', ['mirror', 'badge', 'crane']).bad, ['crane']);
  assert.strictEqual(st.accuse2(ch, 'binh', ['mirror', 'badge', 'log']).ok, true, 'the STAFF line is true but proves nothing alone');
  assert.strictEqual(st.accuse2(ch, 'binh', ['mirror', 'log']).ok, false);
});
test('accuse2: the wrong person never solves it, whatever the cards', () => {
  const ch = acc();
  for (const p of ['toan', 'hien']) assert.deepStrictEqual([st.accuse2(ch, p, ['mirror', 'badge']).ok, st.accuse2(ch, p, ['mirror', 'badge']).who], [false, false]);
});

test('accuseLine: from level 1 a wrong answer says only "Chưa đủ chứng cứ…" or the short whyWho line, never the answer', () => {
  const ch = acc();
  const toan = st.accuseLine(ch, 'toan', st.accuse2(ch, 'toan', ['mirror', 'badge']), 1);
  assert.deepStrictEqual([toan.en, toan.vi], ['Look at the shop book again.', 'Xem lại sổ bán hàng đi.']);
  const hien = st.accuseLine(ch, 'hien', st.accuse2(ch, 'hien', ['mirror', 'badge']), 1);
  assert.strictEqual(hien.vi, 'Chưa đủ chứng cứ, cháu tìm thêm đi.');
  const few = st.accuseLine(ch, 'binh', st.accuse2(ch, 'binh', ['mirror', 'crane']), 1);
  assert.strictEqual(few.vi, 'Chưa đủ chứng cứ, cháu tìm thêm đi.');
  for (const l of [toan, hien, few]) assert.ok(!/Binh/.test((l.en || '') + l.vi), 'never names the culprit');
});
test('accuseLine at level 0 explains, as Season 1 did', () => {
  const ch = acc();
  ch.whyWho.hien = 'Chị Hiền đang ở quầy lúc đó.';
  assert.strictEqual(st.accuseLine(ch, 'hien', st.accuse2(ch, 'hien', ['mirror', 'badge']), 0).vi, 'Chị Hiền đang ở quầy lúc đó.');
  assert.match(st.accuseLine(ch, 'binh', st.accuse2(ch, 'binh', ['mirror', 'log']), 0).vi, /hình khác nhau|chứng minh/);
});

test('proofKey picks one held proving card of each kind until enough; null when the cards held are not enough', () => {
  const ch = acc();
  assert.deepStrictEqual(st.proofKey(ch, ['photo', 'badge', 'mirror', 'cap']), { who: 'binh', ev: ['mirror', 'badge'] });
  assert.strictEqual(st.proofKey(ch, ['photo', 'mirror']), null);
  const k = st.proofKey(ch, ch.evid);
  assert.strictEqual(st.accuse2(ch, k.who, k.ev).ok, true);
});

test('answerKey: the shows that move the story and the proof of each decision of the new kind', () => {
  const C = fixture();
  C.chapters[1].end = [['ch', acc()], ['finish']];
  const key = st.answerKey(C);
  assert.deepStrictEqual(key.shows.map(s => s.card + '@' + s.thing).sort(), ['badge@t_binh', 'photo@t_binh', 'photo@t_wall']);
  assert.deepStrictEqual(key.accuse.acc2, { who: 'binh', ev: ['mirror', 'badge'] });
});

test('a wrong decision from level 1 costs 5 case stars (level 2: 10) and a 60-second wait; the case score never goes below 0', () => {
  const C = fixture(), S = st.newCase(C), ch = acc();
  S.stars = 30;
  const r = st.missAccuse(S, ch, 1, 1000, 1);
  assert.deepStrictEqual(r, { cost: 5, until: 61000 });
  assert.deepStrictEqual(S.lock, { at: 'acc2', until: 61000, n: 1 });
  assert.strictEqual(S.penalty, 5);
  assert.strictEqual(st.caseStars(S), 25);
  assert.strictEqual(st.lockLeft(S, 'acc2', 31000), 30);
  assert.strictEqual(st.lockLeft(S, 'acc2', 70000), 0);
  assert.strictEqual(st.lockLeft(S, 'other', 31000), 0);
  assert.strictEqual(st.lockLeft(S, 'acc2', -999999), 60, 'a clock turned back never makes the wait longer than a minute');
  st.missAccuse(S, ch, 2, 2000, 2);
  assert.strictEqual(S.penalty, 15);
  S.hintCost = 20;
  assert.strictEqual(st.caseStars(S), 0);
  assert.strictEqual(st.rank(S, Object.assign(C, { chapters: C.chapters })).stars, 0);
});

test('repair cleans the penalty and the wait; a chapter started again keeps the penalty and drops the wait', () => {
  const C = fixture(), S = st.newCase(C);
  S.penalty = -3; S.lock = { at: 5, until: 'x' };
  st.repair(S, C);
  assert.deepStrictEqual([S.penalty, S.lock], [0, null]);
  S.penalty = 10; S.lock = { at: 'acc2', until: 5000, n: 2, junk: 1 };
  st.repair(S, C);
  assert.deepStrictEqual(S.lock, { at: 'acc2', until: 5000, n: 2 });
  S.chapter = 2; S.flags.intro = true;
  const R = st.restartChapter(S, C);
  assert.deepStrictEqual([R.penalty, R.lock], [10, null]);
});

test('the end screen and the top bar say what was taken off the case score: hints and wrong decisions', () => {
  const S = st.newCase(fixture());
  assert.strictEqual(st.deducted(S), '');
  S.hintCost = 15;
  assert.strictEqual(st.deducted(S), ' (đã trừ 15 sao gợi ý)');
  S.penalty = 5;
  assert.strictEqual(st.deducted(S), ' (đã trừ 15 sao gợi ý, 5 sao kết luận sai)');
});

test('cards shown where they mean nothing count as wrong answers at that place for the safety net, until progress', () => {
  const C = fixture(), S = st.newCase(C);
  C.chapters[0].hints2 = [{ where: 'Xem kỹ.' }, { compare: ['photo', 'badge'] }];
  S.activeMs = 0;
  assert.strictEqual(st.netDue(S, C, 1), null);
  for (let k = 0; k < 2; k++) st.showMissed(S, 't_toan');
  assert.strictEqual(st.netDue(S, C, 1), null, 'two wrong cards: nothing yet');
  st.showMissed(S, 't_toan');
  assert.strictEqual(st.netDue(S, C, 1).n, 2, 'three wrong cards at one person: two cards to compare');
  // progress (a new clue) starts again, and the wrong cards are forgotten
  S.clues.push('photo');
  assert.strictEqual(st.netDue(S, C, 1), null);
  assert.strictEqual(S.wrong, null);
  // a wrong answer inside a challenge is not forgotten that way
  S.wrong = { at: 'some_challenge', n: 3 };
  S.clues.push('badge');
  st.netDue(S, C, 1);
  assert.deepStrictEqual(S.wrong, { at: 'some_challenge', n: 3 });
});
