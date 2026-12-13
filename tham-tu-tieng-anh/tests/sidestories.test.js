// The two side stories after the stone case, rewritten for "Tự điều tra" like stone (docs/cach-choi-tu-dieu-tra.md):
// "The Bad Review" (review, a writer to find) and "Mr. Long's Old Notebook" (oldbook, no culprit).
// The game asks questions instead of giving jobs, traces say only what the eye sees, the child shows a card
// ("Đưa ra…") once in each story, review ends with a decision of the new kind, oldbook asks "Ai…?" as a
// thinking question. Oldbook greets a child who already met Mrs. Nga in the add-on case VT01.
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'cases/tu-dien.js', 'cases/chung.js',
  'cases/review/data.js', 'cases/review/story.js', 'cases/oldbook/data.js', 'cases/oldbook/story.js');
const st = TT.state, R = TT.cases.review, O = TT.cases.oldbook;

// Every line of a case with where it is: [where, step].
function lines(C) {
  const out = [];
  const add = (where, steps) => (steps || []).forEach(s => out.push([where, s]));
  add('intro', C.intro);
  for (const id in C.things) {
    const t = C.things[id];
    for (const b of t.beats || []) add(id + '/' + b.id, b.steps);
    add(id + '/idle', t.idle);
    for (const card in t.show || {}) { const v = t.show[card]; add(id + '/show ' + card, Array.isArray(v) ? v : v.steps); }
  }
  C.chapters.forEach((ch, i) => add('end' + (i + 1), ch.end));
  return out;
}
const text = s => (s[0] === 'say' ? s[2] + ' ' + s[3] : s[0] === 'nar' ? s[1] : '');
function fresh(C) {
  const S = st.newCase(C);
  for (const s of C.intro) st.apply(S, C, s);
  return S;
}
const runner = C => (S, steps) => { for (const s of steps) { st.apply(S, C, s); if (s[0] === 'ch') st.score(S, s[1], 0, false); } };
const beat = (C, S, thing, id) => {
  const b = st.beatsFor(S, C, thing).find(x => x.id === id);
  assert.ok(b, thing + ': ' + id + ' is not open');
  runner(C)(S, b.steps); st.finishBeat(S, b);
};
const show = (C, S, thing, card) => {
  const f = st.showFor(S, C, thing, card);
  assert.ok(f.match && f.first, 'showing ' + card + ' to ' + thing + ' means nothing');
  runner(C)(S, f.steps); st.markShown(S, f.key);
};
const chs = C => st.challenges(C);
const chById = (C, id) => chs(C).find(c => c.id === id) || chs(C).flatMap(c => c.qs || []).find(q => q.id === id);
const deduceCount = C => chs(C).filter(c => c.deduce).length + chs(C).flatMap(c => c.qs || []).filter(q => q.deduce).length;
// The step right before a challenge, wherever the challenge is.
function before(C, id) {
  const lists = lines(C).reduce((m, [w, s]) => ((m[w] = m[w] || []).push(s), m), {});
  for (const w in lists) { const i = lists[w].findIndex(s => s[0] === 'ch' && s[1].id === id); if (i >= 0) return lists[w][i - 1] || null; }
  return undefined;
}

// ---- one-line steps for some players only, and flags another case leaves -------------------------

test('a say or nar step with {when} is played only when it holds (state.stepOn), and apply skips it otherwise', () => {
  const C = { people: { nga: {} } };
  const S = { chapter: 1, flags: {}, met: {}, clues: [], stmts: [], beats: {}, shown: [] };
  const line = ['say', 'nga', 'Hello again!', 'Lại gặp cháu!', { when: ['flag:x'] }];
  assert.strictEqual(st.stepOn(S, line), false);
  assert.strictEqual(st.apply(S, C, line), false);
  assert.strictEqual(S.met.nga, undefined, 'a line not played does not count as meeting');
  assert.strictEqual(st.stepOn(S, ['nar', 'Một câu.', { when: ['!flag:x'] }]), true);
  assert.strictEqual(st.stepOn(S, ['say', 'nga', 'Hi', 'Chào']), true, 'a plain step is always played');
  S.flags.x = true;
  assert.strictEqual(st.stepOn(S, line), true);
  st.apply(S, C, line);
  assert.strictEqual(S.met.nga, true);
});

test('state.carry copies the flags a case names in C.carry from the save of the case that sets them', () => {
  const C = { carry: { vt01_met_nga: 'vt01' } };
  const S = { flags: {} };
  assert.strictEqual(st.carry(S, C, () => null), false, 'no save of that case: nothing');
  assert.strictEqual(st.carry(S, C, id => (id === 'vt01' ? { flags: {} } : null)), false, 'the flag is not in it: nothing');
  assert.strictEqual(st.carry(S, C, id => (id === 'vt01' ? { flags: { vt01_met_nga: true } } : null)), true);
  assert.strictEqual(S.flags.vt01_met_nga, true);
  assert.strictEqual(st.carry(S, C, () => ({ flags: { vt01_met_nga: true } })), false, 'once is enough');
  assert.strictEqual(st.carry({ flags: {} }, {}, () => ({ flags: { a: true } })), false, 'a case without carry takes nothing');
  assert.strictEqual(st.carry({ flags: {} }, C, () => 'broken'), false, 'a broken save is ignored');
});

// ---- review: "The Bad Review" -----------------------------------------------------------------------

test('review is a case of the new kind, revision 1, with a question for its chapter, and Grandma Hanh gives the hints', () => {
  assert.strictEqual(R.tuDieuTra, true);
  assert.strictEqual(R.rev, 1);
  for (const ch of R.chapters) assert.ok(ch.q && ch.qVi, ch.title);
  assert.match(R.chapters[0].qVi, /Ai/);
  assert.strictEqual(R.hintBy, 'hanh');
  assert.strictEqual(R.hintName, 'bà Hạnh');
});

test('review: nobody tells the child where to go or what the traces mean', () => {
  const banned = [
    /Look at the people in our street/i, /Our rules are on the wall\. Read them/i, /Look at that young man/i,
    /He is not in the book/i, /They know our shop very well/i, /The writer of this review does not know the bakery/i,
    /Bạn ghi lời ông vào sổ tay/, /Trên trang nháp có đúng những lời chê/, /xem lại các manh mối/, /Lan chạy vào, mở sổ ra/,
  ];
  for (const [where, s] of lines(R)) for (const re of banned) assert.ok(!re.test(text(s)), where + ': ' + text(s));
  for (const ch of R.chapters) assert.ok(!/Việc đầu tiên|hãy hỏi|hãy xem/i.test(ch.recap), ch.recap);
  assert.ok(!R.chapters[0].end.some(s => s[0] === 'nar' && /sổ tay/.test(s[1])), 'no narration that lists the clues before the decision');
});

test('review: clue cards say only what the eye sees', () => {
  for (const id in R.clues) {
    const c = R.clues[id];
    assert.ok(!/know the bakery|not in the book|the same as the card|\bso\b/i.test(c.desc), id + ': ' + c.desc);
    assert.ok(!/biết tiệm bánh|không có trong sổ|giống hệt tấm thiệp|vậy là|nghĩa là/i.test(c.descVi), id + ': ' + c.descVi);
  }
});

test('review: the shop rules, the book and the clean tables are not hidden behind talking to Grandma Hanh', () => {
  const S = fresh(R);
  assert.ok(st.beatsFor(S, R, 'rv_till').some(b => b.id === 'rv_book_look'), 'the book lies on the till from the start');
  beat(R, S, 'rv_board', 'rv_card_look');
  assert.ok(st.beatsFor(S, R, 'rv_rules').length, 'the rules, once the card is read');
  assert.ok(st.beatsFor(S, R, 'rv_table').length, 'the tables, once the card is read');
  assert.ok(!S.beats.rv_hanh_talk);
});

test('review: the child shows the yellow card to the man on the bench, and his notebook falls open', () => {
  assert.ok(!(R.things.rv_sang.beats || []).some(b => b.id === 'rv_sang_note'), 'no beat that waits for every other clue');
  const S = fresh(R);
  beat(R, S, 'rv_board', 'rv_card_look');
  assert.strictEqual(st.showFor(S, R, 'rv_sang', 'rv_card').match, false, 'not before he says he never goes into the bakery');
  beat(R, S, 'rv_sang', 'rv_sang_talk');
  assert.ok(S.stmts.includes('sang_never'));
  show(R, S, 'rv_sang', 'rv_card');
  assert.ok(S.clues.includes('rv_note'));
  const steps = R.things.rv_sang.show.rv_card.steps;
  assert.ok(steps.some(s => s[0] === 'ch' && s[1].id === 'rv_note_q'));
});

test('review: thinking questions have no lead-in and are flagged deduce', () => {
  for (const id of ['rv_lie', 'rv_q_dog', 'rv_note_q']) { const c = chById(R, id); assert.ok(c, id + ' is missing'); assert.strictEqual(c.deduce, true, id); }
  assert.ok(!/Monday|thứ Hai/i.test(chById(R, 'rv_lie').q), 'the question does not quote the line it is about');
  for (const id of ['rv_lie', 'rv_q_dog', 'rv_note_q']) { const b = before(R, id); assert.ok(!b || b[0] !== 'nar', id + ': no narration right before'); }
});

test('review: the final decision is of the new kind: the writer with two cards of different kinds', () => {
  const who = chs(R).find(c => c.id === 'rv_who');
  assert.ok(who.groups, 'a decision of the new kind');
  assert.strictEqual(who.need, 2);
  assert.ok(st.accuse2(who, 'sang', ['rv_note', 'rv_sign']).ok);
  assert.ok(st.accuse2(who, 'sang', ['rv_note', 'rv_book']).ok);
  assert.ok(!st.accuse2(who, 'sang', ['rv_card', 'rv_note']).ok, 'the card and the notebook are the same kind');
  assert.ok(!st.accuse2(who, 'sang', ['rv_sign', 'rv_book']).ok, 'without his notebook nothing ties the card to him');
  assert.ok(!st.accuse2(who, 'ongtam', ['rv_note', 'rv_sign']).ok);
  assert.ok((who.weak || []).includes('rv_card'));
  assert.deepStrictEqual(who.excludes.rv_book.slice().sort(), ['cokim', 'ongtam']);
  for (const p of ['ongtam', 'cokim']) assert.ok(Array.isArray(who.whyWho[p]) && who.whyWho[p][0].length <= 90, p);
});

test('review: every goal has a place and a piece for "Hỏi bà Hạnh"', () => {
  R.chapters.forEach(ch => ch.goals.forEach(g => {
    const h = g.hints2 || ch.hints2;
    assert.ok(h && h.some(r => r.where) && h.some(r => r.reveal), g.text);
  }));
});

test('review: two small misleading traces: yellow napkins on the tea table, and Mr. Tam who complains every day', () => {
  assert.ok(R.propText && R.propText.review_teatable && /yellow/.test(R.propText.review_teatable.en));
  assert.ok(lines(R).some(([w, s]) => w.startsWith('rv_tam') && /Too hot/.test(text(s))));
});

test('review: the child joins two pieces of evidence at least five times, and the answer key proves the decision', () => {
  const key = st.answerKey(R);
  assert.ok(key.shows.some(s => s.thing === 'rv_sang' && s.card === 'rv_card'));
  assert.strictEqual(key.accuse.rv_who.who, 'sang');
  assert.ok(deduceCount(R) + key.shows.length + Object.keys(key.accuse).length >= 5, deduceCount(R) + ' + ' + key.shows.length);
});

// ---- oldbook: "Mr. Long's Old Notebook" ---------------------------------------------------------------

test('oldbook is a case of the new kind, revision 1, with a question for its chapter', () => {
  assert.strictEqual(O.tuDieuTra, true);
  assert.strictEqual(O.rev, 1);
  for (const ch of O.chapters) assert.ok(ch.q && ch.qVi, ch.title);
});

test('oldbook: nobody tells the child where to go, and no lead-in before the thinking questions', () => {
  const banned = [/Now show the detective your old notebook/i, /Can you put it in order/i, /in the grey cabinet/i, /Hình như bạn đã gặp chuyện này/];
  for (const [where, s] of lines(O)) for (const re of banned) assert.ok(!re.test(text(s)), where + ': ' + text(s));
  for (const id of ['ob_same', 'ob_who']) {
    const c = chById(O, id);
    assert.ok(c, id + ' is missing');
    assert.strictEqual(c.deduce, true, id);
    const b = before(O, id);
    assert.ok(!b || b[0] !== 'nar', id + ': no narration right before');
  }
  assert.match(chById(O, 'ob_who').q, /^Ai /, 'with no culprit to accuse, the child still thinks about who');
});

test('oldbook: the child shows the old page to Mrs. Nga, who opens the file of the bike shop', () => {
  assert.ok(!(O.things.ob_files.beats || []).length, 'the locked cabinet opens only for Mrs. Nga');
  const S = fresh(O);
  beat(O, S, 'ob_thoa', 'ob_hello');
  beat(O, S, 'ob_long', 'ob_book');
  assert.strictEqual(st.showFor(S, O, 'ob_thoa', 'ob_page').first, true);
  beat(O, S, 'ob_table', 'ob_order');
  assert.ok(S.clues.includes('ob_page'));
  show(O, S, 'ob_thoa', 'ob_page');
  assert.ok(S.clues.includes('ob_photo'));
  assert.ok(st.answerKey(O).shows.some(s => s.thing === 'ob_thoa' && s.card === 'ob_page'));
});

test('oldbook: Mrs. Nga greets a child who met her in VT01 with one line, and is introduced only to the others', () => {
  assert.deepStrictEqual(O.carry, { vt01_met_nga: 'vt01' });
  const hello = O.things.ob_thoa.beats.find(b => b.id === 'ob_hello').steps;
  const played = S => hello.filter(s => st.stepOn(S, s)).map(text).join(' ');
  const greet = hello.filter(s => s[0] === 'say' && s[4] && JSON.stringify(s[4].when) === '["flag:vt01_met_nga"]');
  assert.strictEqual(greet.length, 1, 'exactly one greeting line for those who met her');
  assert.strictEqual(greet[0][1], 'nga');
  const S = fresh(O);
  assert.ok(!played(S).includes(greet[0][2]), 'no flag: the line is not shown');
  assert.match(played(S), /Nice to meet you/);
  S.flags.vt01_met_nga = true;
  assert.ok(played(S).includes(greet[0][2]));
  assert.doesNotMatch(played(S), /Nice to meet you|this is Mrs\. Nga/, 'she is not introduced twice');
});

test('oldbook: every goal has a place and a piece for "Hỏi bác Long"', () => {
  O.chapters.forEach(ch => ch.goals.forEach(g => {
    const h = g.hints2 || ch.hints2;
    assert.ok(h && h.some(r => r.where) && h.some(r => r.reveal), g.text);
  }));
});

test('oldbook: the child joins evidence on their own at least three times (a short story with no culprit)', () => {
  assert.ok(deduceCount(O) + st.answerKey(O).shows.length >= 3);
});
