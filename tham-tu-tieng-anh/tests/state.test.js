const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js');
const st = TT.state;

function fixture() {
  return {
    id: 'fx', start: { room: 'r1', x: 100, y: 100 },
    names: ['Nam'],
    people: { nam: { name: 'Nam', suspect: true }, long: { name: 'Mr. Long' } },
    clues: { cap: { en: 'lens cap', vi: 'nắp ống kính' }, glue: { en: 'glue', vi: 'keo dán' } },
    statements: { s1: { who: 'nam', en: 'I was in the library.', vi: 'Em ở thư viện.' } },
    vocab: {
      trophy: { en: 'trophy', vi: 'chiếc cúp' }, lock: { en: 'lock', vi: 'khoá', forms: ['locked'] },
      lens_cap: { en: 'lens cap', vi: 'nắp ống kính' }, glue: { en: 'glue', vi: 'keo dán' },
    },
    dict: st.parseDict('the=(mạo từ)\nis=là, ở\nunder=ở dưới\ntable=cái bàn\nrun=chạy\ntake=lấy, cầm\nstudy=học\nwas=là, ở (quá khứ)'),
    lessons: { l1: { title: 'Giới từ' } },
    things: {
      t1: { room: 'r1', x: 1, y: 1, beats: [
        { id: 'b1', steps: [['say', 'long', 'The trophy is under the table.', 'Cúp ở dưới bàn.'], ['clue', 'cap'],
          ['ch', { id: 'c1', type: 'mcq', words: ['trophy'], q: '?', opts: [{ t: 'a', ok: true }, { t: 'b' }] }]] },
        { id: 'b2', when: ['clue:cap', 'ch>=2'], steps: [['stmt', 's1']] },
        { id: 'b3', when: ['!flag:never'], steps: [['flag', 'done3']] },
      ] },
    },
    chapters: [
      { title: 'One', recap: 'Chuyện chương 1', goals: [{ text: 'Tìm nắp', done: ['clue:cap'], hints: ['h1', 'h2'] }], end: [['chapter']] },
      { title: 'Two', recap: 'Chuyện chương 2', goals: [{ text: 'Hỏi Nam', done: ['stmt:s1'] }], end: [['finish']] },
    ],
    ranks: [{ min: 0, title: 'Tập sự' }, { min: 10, title: 'Thám tử' }],
  };
}

test('newCase starts in chapter 1 at the start position', () => {
  const S = st.newCase(fixture());
  assert.deepStrictEqual([S.v, S.chapter, S.room, S.x, S.stars, S.finished], [1, 1, 'r1', 100, 0, false]);
});
test('check handles clue, flag, negation and chapter tokens', () => {
  const C = fixture(), S = st.newCase(C);
  assert.strictEqual(st.check(S, undefined), true);
  assert.strictEqual(st.check(S, ['clue:cap']), false);
  assert.strictEqual(st.check(S, ['!clue:cap', 'ch=1']), true);
  st.apply(S, C, ['clue', 'cap']);
  assert.strictEqual(st.check(S, ['clue:cap', '!flag:x']), true);
  assert.strictEqual(st.check(S, ['clue:cap', 'ch>=2']), false);
});
test('apply adds a clue only once and reports whether anything changed', () => {
  const C = fixture(), S = st.newCase(C);
  assert.strictEqual(st.apply(S, C, ['clue', 'cap']), true);
  assert.strictEqual(st.apply(S, C, ['clue', 'cap']), false);
  assert.deepStrictEqual(S.clues, ['cap']);
});
test('apply of a spoken line marks that person as met', () => {
  const C = fixture(), S = st.newCase(C);
  st.apply(S, C, ['say', 'long', 'Hi', 'Chào']);
  assert.strictEqual(st.check(S, ['met:long']), true);
  assert.strictEqual(st.check(S, ['met:nam']), false);
});
test('score gives 10, 6, 3 by wrong count, 1 when revealed, and 0 on a repeat', () => {
  const C = fixture(), S = st.newCase(C);
  assert.strictEqual(st.score(S, { id: 'a' }, 0, false), 10);
  assert.strictEqual(st.score(S, { id: 'b' }, 1, false), 6);
  assert.strictEqual(st.score(S, { id: 'c' }, 2, false), 3);
  assert.strictEqual(st.score(S, { id: 'd' }, 3, true), 1);
  assert.strictEqual(st.score(S, { id: 'a' }, 0, false), 0);
  assert.strictEqual(S.stars, 20);
  assert.deepStrictEqual([S.tries, S.firstTry], [4, 1]);
});
test('score records which words were answered wrong', () => {
  const C = fixture(), S = st.newCase(C);
  st.score(S, { id: 'a', words: ['trophy'] }, 1, false);
  st.score(S, { id: 'b', words: ['glue'] }, 0, false);
  assert.strictEqual(S.vocab.trophy.wrong, 1);
  assert.strictEqual(S.vocab.glue.right, 1);
});
test('beatsFor hides finished beats and beats whose condition is unmet', () => {
  const C = fixture(), S = st.newCase(C);
  assert.deepStrictEqual(st.beatsFor(S, C, 't1').map(b => b.id), ['b1', 'b3']);
  st.finishBeat(S, C.things.t1.beats[0]);
  st.apply(S, C, ['clue', 'cap']); st.apply(S, C, ['chapter']);
  assert.deepStrictEqual(st.beatsFor(S, C, 't1').map(b => b.id), ['b2', 'b3']);
});
test('chapterDone flips when every goal of the chapter is met', () => {
  const C = fixture(), S = st.newCase(C);
  assert.strictEqual(st.chapterDone(S, C), false);
  assert.deepStrictEqual(st.goals(S, C).map(g => g.done), [false]);
  st.apply(S, C, ['clue', 'cap']);
  assert.strictEqual(st.chapterDone(S, C), true);
});
test('recap lists only what has been found, with the chapter story', () => {
  const C = fixture(), S = st.newCase(C);
  st.apply(S, C, ['clue', 'cap']); st.apply(S, C, ['say', 'long', 'Hi', 'Chào']);
  const r = st.recap(S, C);
  assert.strictEqual(r.story, 'Chuyện chương 1');
  assert.deepStrictEqual(r.clues.map(c => c.en), ['lens cap']);
  assert.deepStrictEqual(r.people.map(p => p.name), ['Mr. Long']);
  assert.deepStrictEqual(r.goals.map(g => g.text), ['Tìm nắp']);
});
test('a hint about where to go next is free: being lost is not the lesson', () => {
  const C = fixture(), S = st.newCase(C);
  S.stars = 12;
  assert.strictEqual(st.hint(S, C).text, 'h1');
  assert.strictEqual(st.hint(S, C).text, 'h2');
  assert.strictEqual(S.stars, 12);
  assert.strictEqual(S.hints, 2);
});
test('the magnifying glass costs 30 stars the first time in a challenge, 50 the second, and then is used up', () => {
  assert.strictEqual(st.lensCost(0), 30);
  assert.strictEqual(st.lensCost(1), 50);
  assert.strictEqual(st.lensCost(2), null);
});
test('rank picks the highest rank the stars reach', () => {
  const C = fixture(), S = st.newCase(C);
  assert.strictEqual(st.rank(S, C).title, 'Tập sự');
  S.stars = 10;
  assert.strictEqual(st.rank(S, C).title, 'Thám tử');
});
test('lookup finds inflected forms', () => {
  const C = fixture();
  assert.strictEqual(st.lookup(C, 'locked').key, 'lock');
  assert.strictEqual(st.lookup(C, 'Tables').vi, 'cái bàn');
  assert.strictEqual(st.lookup(C, 'running').vi, 'chạy');
  assert.strictEqual(st.lookup(C, 'taking').vi, 'lấy, cầm');
  assert.strictEqual(st.lookup(C, 'studied').vi, 'học');
  assert.strictEqual(st.lookup(C, 'trophy').core, true);
  assert.strictEqual(st.lookup(C, 'table').core, false);
  assert.strictEqual(st.lookup(C, 'zebra'), null);
});
test('tokens keeps multi-word vocabulary together and marks names and numbers as plain', () => {
  const C = fixture();
  const toks = st.tokens(C, 'Nam, the lens cap was under the table at 4:30!');
  const words = toks.filter(t => t.hit).map(t => t.t);
  assert.deepStrictEqual(words, ['the', 'lens cap', 'was', 'under', 'the', 'table']);
  assert.strictEqual(toks.map(t => t.t).join(''), 'Nam, the lens cap was under the table at 4:30!'.replace(' at ', ' at '));
  assert.deepStrictEqual(st.unknownWords(C, 'Nam saw a zebra at 5.'), ['saw', 'a', 'zebra', 'at']);
});
test('review builds one question per word answered wrong, once', () => {
  const C = fixture(), S = st.newCase(C);
  st.score(S, { id: 'a', words: ['trophy'] }, 1, false);
  const qs = st.review(S, C, 3);
  assert.strictEqual(qs.length, 1);
  assert.strictEqual(qs[0].opts.filter(o => o.ok).length, 1);
  assert.strictEqual(qs[0].opts.find(o => o.ok).t, 'chiếc cúp');
  assert.strictEqual(st.review(S, C, 3).length, 0);
});
test('challenges walks every challenge in the case', () => {
  assert.deepStrictEqual(st.challenges(fixture()).map(c => c.id), ['c1']);
});

// ---- repair: a save that came from a file may be damaged ------------------------------------------
const C = Object.assign(fixture(), { rooms: { r1: {} }, start: { room: 'r1', x: 5, y: 4 } });
test('repair keeps a healthy save unchanged', () => {
  const S = st.newCase(C);
  S.clues.push(Object.keys(C.clues)[0]); S.stars = 42; S.cur = { thing: '@intro', beat: '@intro', i: 3 };
  const before = JSON.stringify(S);
  assert.strictEqual(st.repair(S, C), S);
  assert.strictEqual(JSON.stringify(S), before);
});

test('repair rejects what is not a save of this case', () => {
  assert.strictEqual(st.repair(null, C), null);
  assert.strictEqual(st.repair('hello', C), null);
  assert.strictEqual(st.repair([], C), null);
  assert.strictEqual(st.repair({ v: 1, caseId: 'other' }, C), null);
  assert.strictEqual(st.repair({ v: 99, caseId: C.id }, C), null);
});

test('repair fills in missing or wrong parts so the game can run', () => {
  const S = st.repair({ v: 1, caseId: C.id, chapter: 99, room: 'nowhere', x: 'a', clues: ['nope', Object.keys(C.clues)[0], 7], stars: -5, time: 'x', vocab: { zzz: 1, [Object.keys(C.vocab)[0]]: { right: 'a', wrong: 2 } }, cur: { thing: 5 }, finished: 'yes' }, C);
  assert.strictEqual(S.chapter, C.chapters.length);
  assert.strictEqual(S.room, C.start.room);
  assert.strictEqual(S.x, C.start.x);
  assert.deepStrictEqual(S.clues, [Object.keys(C.clues)[0]]);
  assert.deepStrictEqual(S.stmts, []);
  assert.strictEqual(S.stars, 0);
  assert.strictEqual(S.time, 0);
  assert.deepStrictEqual(S.vocab, { [Object.keys(C.vocab)[0]]: { right: 0, wrong: 2 } });
  assert.strictEqual(S.cur, null);
  assert.strictEqual(S.finished, true);
  assert.deepStrictEqual(S.flags, {});
  // and the repaired save works with the rules
  assert.ok(Array.isArray(st.goals(S, C)));
  assert.ok(st.recap(S, C).title);
});

test('repair puts a player standing outside the room back at the start', () => {
  const S = st.newCase(C);
  S.x = 500; S.y = -3;
  st.repair(S, C);
  assert.strictEqual(S.x, C.start.x);
  assert.strictEqual(S.y, C.start.y);
});

test('challenges also counts the ones in the opening scene, so the top score can be reached', () => {
  const K = fixture();
  const without = st.challenges(K).length;
  K.intro = [['nar', 'x'], ['ch', { id: 'intro1', type: 'mcq', q: '?', opts: [{ t: 'a', ok: true }] }]];
  assert.strictEqual(st.challenges(K).length, without + 1);
  assert.strictEqual(st.rank(st.newCase(K), K).max, (without + 1) * 10);
});

test('repair keeps a diagonal facing direction', () => {
  const S = st.newCase(C);
  S.dir = 'up-left';
  assert.strictEqual(st.repair(S, C).dir, 'up-left');
  S.dir = 'sideways';
  assert.strictEqual(st.repair(S, C).dir, 'down');
});

// ---- found by the final review ---------------------------------------------------------------------
test('contraOk: the false statement may be one id or a list of ids', () => {
  assert.strictEqual(st.contraOk({ stmt: 'a', ev: ['x', 'y'] }, 'a', 'y'), true);
  assert.strictEqual(st.contraOk({ stmt: 'a', ev: ['x'] }, 'b', 'x'), false);
  assert.strictEqual(st.contraOk({ stmt: ['a', 'b'], ev: ['x'] }, 'b', 'x'), true);
  assert.strictEqual(st.contraOk({ stmt: ['a', 'b'], ev: ['x'] }, 'b', 'z'), false);
});
test('repair keeps how many wrong answers were given on the challenge in progress', () => {
  const C = fixture(), S = st.newCase(C);
  S.cur = { thing: 'desk', beat: 'b1', i: 1, wrong: 2 };
  assert.strictEqual(st.repair(JSON.parse(JSON.stringify(S)), C).cur.wrong, 2);
  S.cur.wrong = 'many';
  assert.strictEqual(st.repair(JSON.parse(JSON.stringify(S)), C).cur.wrong, undefined);
  S.cur.wrong = 99;
  assert.strictEqual(st.repair(JSON.parse(JSON.stringify(S)), C).cur.wrong, 3);
});

test('notes with a time in them are gathered for putting the timeline in order', () => {
  const C = require('./load')('cases/tu-dien.js', 'cases/chung.js', 'cases/trophy/data.js', 'cases/trophy/story.js').cases.trophy;
  const S = st.newCase(C);
  S.stmts.push('long_430', 'lan_art');
  S.clues.push('receipt', 'glue');
  const notes = st.timedNotes(S, C);
  assert.deepStrictEqual(notes.map(n => n.id), ['long_430', 'receipt'], 'only notes that say when');
  assert.strictEqual(notes[0].who, 'Mr. Long');
  assert.match(notes[1].en, /4:55/);
  assert.ok(notes[1].vi);
});

test('a past verb shows the verb it comes from, for players who have not learnt the past yet', () => {
  const C = TT.cases.trophy;
  assert.strictEqual(st.pastBase(C, 'saw'), 'see');
  assert.strictEqual(st.pastBase(C, 'Took'), 'take');
  assert.strictEqual(st.pastBase(C, 'was'), 'is');
  assert.strictEqual(st.pastBase(C, "didn't"), "don't");
  assert.strictEqual(st.pastBase(C, 'borrowed'), 'borrow', 'a regular verb');
  assert.strictEqual(st.pastBase(C, 'dropped'), 'drop', 'a doubled letter');
  assert.strictEqual(st.pastBase(C, 'trophy'), null);
  assert.strictEqual(st.pastBase(C, 'red'), null);
  assert.strictEqual(st.pastBase(C, 'see'), null);
});
test('tokens never cuts a Vietnamese word in two (no "Ti ếng", "lầ n")', () => {
  const C = fixture();
  const text = 'Minh ___ checks his bag. (không lần nào cả) Môn Tiếng Anh, Tiếng anh, đường Trần Hưng Đạo.';
  const toks = st.tokens(C, text);
  assert.strictEqual(toks.map(t => t.t).join(''), text);
  for (const w of ['không', 'lần', 'nào', 'Tiếng', 'đường', 'Trần', 'Hưng', 'Đạo']) {
    assert.ok(toks.some(t => new RegExp('(^|[^\\p{L}])' + w + '([^\\p{L}]|$)', 'u').test(t.t)), w + ' is cut');
  }
  assert.ok(toks.filter(t => t.hit || t.unknown).every(t => /^[A-Za-z.' ’]+$/.test(t.t)), 'a Vietnamese word was taken as English');
});
test('accuse: the right person and a piece of evidence that proves it; each wrong pick says why', () => {
  const ch = { who: ['nam', 'minh'], culprit: 'minh', evid: ['a', 'b', 'c'], ev: ['b'], whyWho: { nam: 'Nam has a blue one.' }, whyEv: 'That does not show who.' };
  assert.deepStrictEqual(st.accuse(ch, 'minh', 'b'), { ok: true, who: true, ev: true, why: '' });
  const wrongPerson = st.accuse(ch, 'nam', 'b');
  assert.strictEqual(wrongPerson.ok, false); assert.strictEqual(wrongPerson.who, false);
  assert.strictEqual(wrongPerson.why, 'Nam has a blue one.');
  const wrongProof = st.accuse(ch, 'minh', 'a');
  assert.strictEqual(wrongProof.ok, false); assert.strictEqual(wrongProof.who, true); assert.strictEqual(wrongProof.ev, false);
  assert.strictEqual(wrongProof.why, 'That does not show who.');
});
