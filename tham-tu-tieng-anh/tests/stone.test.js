// Case 5 "The Stone in the Glass Case", rewritten as the first "Tự điều tra" case (docs/cach-choi-tu-dieu-tra.md §2).
// The game asks questions instead of giving jobs: nobody says where to go, traces only say what the eye sees,
// the child shows cards ("Đưa ra…") to people and places, and the final decision needs two cards of different kinds.
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'cases/tu-dien.js', 'cases/chung.js',
  'cases/stone/data.js', 'cases/stone/story.js');
const st = TT.state, C = TT.cases.stone;

// Every line of the case with where it is: [where, step].
function lines() {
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
// The start of a case: the intro played, nothing else.
function fresh() {
  const S = st.newCase(C);
  for (const s of C.intro) st.apply(S, C, s);
  return S;
}
const run = (S, steps) => { for (const s of steps) { st.apply(S, C, s); if (s[0] === 'ch') st.score(S, s[1], 0, false); } };
const beat = (S, thing, id) => {
  const b = st.beatsFor(S, C, thing).find(x => x.id === id);
  assert.ok(b, thing + ': ' + id + ' is not open');
  run(S, b.steps); st.finishBeat(S, b);
};
const show = (S, thing, card) => {
  const f = st.showFor(S, C, thing, card);
  assert.ok(f.match && f.first, 'showing ' + card + ' to ' + thing + ' means nothing');
  run(S, f.steps); st.markShown(S, f.key);
};
const chs = () => st.challenges(C);
const chById = id => chs().find(c => c.id === id) || chs().flatMap(c => c.qs || []).find(q => q.id === id);

test('stone is switched on as a case of the new kind, revision 1, with a question for each chapter', () => {
  assert.strictEqual(C.tuDieuTra, true);
  assert.strictEqual(C.rev, 1);
  for (const ch of C.chapters) assert.ok(ch.q && ch.qVi, ch.title);
  assert.match(C.chapters[0].qVi, /12:15/);
  assert.match(C.chapters[1].qVi, /viên đá thật/i);
});

test('nobody tells the child where to go, and the narrator never says what a trace means', () => {
  const banned = [
    /talk to Mr\. Hung first/i, /hỏi chú Hùng trước/i, /Kẻ gian đã lấy chìa/i, /Look around his chair/i, /look at the museum rules again/i,
    /Count them, detective/i, /có một vật nhỏ màu trắng/i, /vật nhỏ lấp lánh/i, /Then the thief changes the stone/i,
    /Only a staff member can do that/i, /In a mirror, left is right and right is left\. The clock too/i, /Hãy xem quanh|xem quanh cái ghế/i,
  ];
  for (const [where, s] of lines()) for (const re of banned) assert.ok(!re.test(text(s)), where + ': ' + text(s));
  // the chapter summaries do not give a job either
  for (const ch of C.chapters) assert.ok(!/Việc đầu tiên|hãy hỏi|hỏi chú Hùng/i.test(ch.recap), ch.recap);
  // the decision is not preceded by a narration that lists every clue
  assert.ok(!C.chapters[1].end.some(s => s[0] === 'nar' && /xem lại các manh mối/.test(s[1])));
});

test('clue cards say only what the eye sees', () => {
  for (const id in C.clues) {
    const c = C.clues[id];
    assert.ok(!/it is the real stone|It is a photo in a mirror|Phong’s idea|\bso\b/i.test(c.desc), id + ': ' + c.desc);
    assert.ok(!/đó là đá thật|Đó là ảnh chụp vào gương|Phát hiện của Phong|vậy là|nghĩa là/i.test(c.descVi), id + ': ' + c.descVi);
  }
});

test('traces that are there from the start can be found in chapter 1: the badge under the chair, the crane, the model', () => {
  const S = fresh();
  assert.ok(st.beatsFor(S, C, 'st_chair').some(b => b.id === 'st_chair_look'), 'the badge is under the chair from the start');
  assert.ok(st.beatsFor(S, C, 'st_case').length, 'the glass case');
  assert.ok(st.beatsFor(S, C, 'st_cranething').length, 'the crane');
  beat(S, 'st_case', 'st_case_look');
  assert.ok(S.clues.includes('st_fake'));
  assert.ok(st.beatsFor(S, C, 'st_model').some(b => b.id === 'st_model_count'), 'the model can be searched once the stone is known to be a copy');
  beat(S, 'st_chair', 'st_chair_look');
  assert.ok(S.clues.includes('st_badge'));
  assert.strictEqual(S.chapter, 1);
  // the crane still goes from the room once it is in the notebook
  assert.deepStrictEqual(C.things.st_cranething.when, ['!clue:st_crane']);
  // neutral names: what the thing is, never what it hides
  assert.ok(!/lấp lánh|manh mối|bảng tên/i.test(C.things.st_chair.label));
});

test('Mr. Long no longer points at the chair or at the rules', () => {
  const long = C.things.st_long;
  for (const b of long.beats || []) for (const s of b.steps) assert.ok(!/chair|ghế|rules|nội quy/i.test(text(s)), b.id + ': ' + text(s));
});

test('the child confronts Binh by showing him his own photo, after he says when he loses his badge', () => {
  assert.ok(!chs().some(c => c.type === 'contra'), 'no "find the lie" task that tells the child there is a lie');
  const S = fresh();
  S.chapter = 2;
  S.clues.push('st_selfie', 'st_badge');
  // the photo means nothing to him before he talks about the badge
  assert.strictEqual(st.showFor(S, C, 'st_binh2', 'st_selfie').match, false);
  show(S, 'st_binh2', 'st_badge');
  assert.ok(S.stmts.includes('binh_badge'));
  show(S, 'st_binh2', 'st_selfie');
  assert.ok(S.flags.st_binh_lie);
});

test('Mr. Hung remembers the white shirt when he is shown the badge', () => {
  const S = fresh();
  S.clues.push('st_badge');
  show(S, 'st_hung', 'st_badge');
  assert.ok(S.stmts.includes('hung_shirt'));
});

test('Phong sees the backwards letters, but the child flips the photo in the mirror wall and reads 11:45', () => {
  const S = fresh();
  S.chapter = 2; S.flags.st_binh_lie = true; S.clues.push('st_selfie');
  assert.strictEqual(st.showFor(S, C, 'st_mirror', 'st_selfie').match, false, 'not before Phong talks about the letters');
  beat(S, 'st_phong2', 'st_phong_mirror');
  assert.ok(!S.clues.includes('st_backwards'), 'Phong does not hold the photo to the mirror himself');
  show(S, 'st_mirror', 'st_selfie');
  assert.ok(S.clues.includes('st_backwards'));
  const t = C.things.st_mirror.show.st_selfie, steps = Array.isArray(t) ? t : t.steps;
  assert.ok(steps.some(s => s[0] === 'ch' && s[1].id === 'st_q_realtime'), 'the child reads the clock');
  // the clock itself no longer reads the mirror for the child
  assert.ok(!/11:45|12:15/.test(C.things.st_clock.idle.map(text).join(' ')));
});

test('the real stone is found by searching the bay model, and nobody says "look in the model"', () => {
  const S = fresh();
  S.clues.push('st_fake');
  beat(S, 'st_model', 'st_model_count');
  assert.ok(S.clues.includes('st_real'));
  for (const [where, s] of lines()) if (!where.startsWith('st_model')) assert.ok(!/look in the model|tìm trong mô hình/i.test(text(s)), where);
});

test('thinking questions have no lead-in that gives the answer, and are flagged deduce', () => {
  const want = ['st_q_fake', 'st_q_namphoto', 'st_q_toan', 'st_q_backwards', 'st_q_realtime', 'st_q_alibi2', 'st_q_hide', 'st_q_islands', 'st_ra1', 'st_ra2', 'st_ra3'];
  for (const id of want) { const c = chById(id); assert.ok(c, id + ' is missing'); assert.strictEqual(c.deduce, true, id + ' is a thinking question'); }
  // the question about the copy stone does not list what the child saw
  assert.ok(!/nhẹ bẫng|MUSEUM SHOP|không có đường trắng/.test(chById('st_q_fake').q));
  // the narrator does not describe the trace again just before the question
  const look = C.things.st_case.beats[0].steps, i = look.findIndex(s => s[0] === 'ch' && s[1].id === 'st_q_fake');
  assert.ok(look[i - 1][0] !== 'nar', 'no narration right before the thinking question');
});

test('at least five times the child joins two pieces of evidence that nobody joined before', () => {
  // thinking questions plus the cards shown that move the story
  const deduce = chs().filter(c => c.deduce).length + chs().flatMap(c => c.qs || []).filter(q => q.deduce).length;
  const shows = st.answerKey(C).shows.length;
  assert.ok(deduce + shows >= 5, deduce + ' + ' + shows);
  assert.ok(shows >= 3, 'badge to Binh, photo to Binh, photo to the mirror');
});

test('the final decision: Binh with the photo in the mirror (time) and the badge under the chair (place)', () => {
  const who = chs().find(c => c.id === 'st_who');
  assert.ok(who.groups, 'a decision of the new kind');
  assert.strictEqual(who.need, 2);
  assert.ok(who.groups.time.includes('st_backwards') && who.groups.place.includes('st_badge'));
  assert.ok(st.accuse2(who, 'binh', ['st_backwards', 'st_badge']).ok);
  assert.ok(!st.accuse2(who, 'binh', ['st_book', 'st_badge']).ok, 'the STAFF line alone is not enough');
  assert.ok(!st.accuse2(who, 'binh', ['st_backwards', 'st_selfie']).ok, 'two time cards count once');
  assert.ok(!st.accuse2(who, 'toan', ['st_backwards', 'st_badge']).ok);
  assert.ok((who.weak || []).includes('st_book'));
  assert.deepStrictEqual(st.accuseLine(who, 'toan', st.accuse2(who, 'toan', []), 1).en, 'Look at the shop book again.');
});

test('every goal has the three rungs of "Hỏi bác Long" (or at least a place and a piece)', () => {
  C.chapters.forEach((ch, i) => ch.goals.forEach(g => {
    const h = g.hints2 || ch.hints2;
    assert.ok(h && h.some(r => r.where) && h.some(r => r.reveal), 'chapter ' + (i + 1) + ': ' + g.text);
  }));
});

test('two small misleading traces for a careless reader: marks on the glass, copy stones on the shop shelf', () => {
  assert.ok(/fingers|vết tay/i.test(lines().filter(([w]) => w.startsWith('st_case')).map(([, s]) => text(s)).join(' ')));
  assert.ok(C.propText && C.propText.stone_desk && /copy stones/.test(C.propText.stone_desk.en));
});

test('the timeline puts events in order without their times from level 1', () => {
  const tl = chs().find(c => c.type === 'timeline');
  assert.strictEqual(tl.noTimes, true);
});

test('a player who only does what the goals need still finishes, at level 0 the same as at level 1', () => {
  // goals are hidden from level 1, but they still end the chapters; the full player of content.test.js
  // proves the case can be finished. Here: the answer key the autoplayers use proves the decision.
  const key = st.answerKey(C);
  assert.deepStrictEqual(key.accuse.st_who.who, 'binh');
  assert.deepStrictEqual(key.accuse.st_who.ev.slice().sort(), ['st_backwards', 'st_badge']);
  for (const x of [['st_binh2', 'st_badge'], ['st_binh2', 'st_selfie'], ['st_mirror', 'st_selfie']]) assert.ok(key.shows.some(s => s.thing === x[0] && s.card === x[1]), x.join(' '));
});
