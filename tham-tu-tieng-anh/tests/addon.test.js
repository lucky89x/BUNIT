// Add-on cases ("vụ bổ sung", docs/mua-2.md §4) and Mrs. Nga's case cabinet ("Tủ vụ án của bác Nga") in the
// police station, and the first add-on, VT01 "The Fish on the Hook" (the practice case of "Tự điều tra").
// An add-on is a side case (side: true) with addon: true, order >= 100 and its own `after`; its card says
// "Vụ bổ sung" and the units it reviews ("Ôn Unit 1–4"); the city sends the child to the practice add-on
// (tutorial: true) before the next main case; the investigation board counts the add-ons installed.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), path = require('path');
const has = id => fs.existsSync(path.join(__dirname, '..', 'cases', id, 'story.js'));
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'hinh-anh/thanh-pho/danh-sach.js', 'js/world/ban-do.js',
  'js/world/city.js', 'cases/tu-dien.js', 'cases/chung.js', 'cases/mua-1.js', 'js/core/story.js',
  'cases/pencil/data.js', 'cases/pencil/story.js', 'cases/bracelet/data.js', 'cases/bracelet/story.js', 'cases/trophy/data.js', 'cases/trophy/story.js',
  'cases/oldbook/data.js', 'cases/oldbook/story.js',
  ...(has('vt01') ? ['cases/vt01/data.js', 'cases/vt01/story.js'] : []));
const city = TT.city, st = TT.state;

const done = (...ids) => ({ cases: Object.fromEntries(ids.map(id => [id, { caseId: id, finished: true }])), solved: Object.fromEntries(ids.map(id => [id, true])) });
// Fake cases for the city rules, taken out again after each test.
// The real add-ons are put aside meanwhile, so that only the fakes count.
function withFakes(list, fn) {
  const real = Object.values(TT.cases).filter(C => C.addon);
  for (const C of real) delete TT.cases[C.id];
  for (const C of list) TT.cases[C.id] = C;
  try { fn(); } finally { for (const C of list) delete TT.cases[C.id]; for (const C of real) TT.cases[C.id] = C; }
}
const tut = { id: 'zz_tut', side: true, addon: true, tutorial: true, place: 'police', order: 100, unit: 4, units: [1, 4], size: 'mini', after: ['pencil'] };
const add2 = { id: 'zz_add', side: true, addon: true, place: 'police', order: 101, unit: 5, units: [2, 5], size: 'mini', after: ['pencil'] };
const side = { id: 'zz_side', side: true, place: 'post', order: 2.5, unit: 2, size: 'mini', after: ['pencil'] };

// ---- the engine: labels, the way to the next case, the cabinet ---------------------------------------

test('labels: an add-on is a "Vụ bổ sung" that reviews a range of units; a side story a "Chuyện nhỏ"; a main case its number', () => {
  assert.strictEqual(city.label({ side: true, addon: true, order: 100 }), 'Vụ bổ sung');
  assert.strictEqual(city.label({ side: true, order: 2.5 }), 'Chuyện nhỏ');
  assert.strictEqual(city.label({ order: 5 }), 'Vụ 5');
  assert.strictEqual(city.unitLabel({ unit: 4, units: [1, 4], addon: true }), 'Ôn Unit 1–4');
  assert.strictEqual(city.unitLabel({ unit: 3, units: [3, 3], addon: true }), 'Ôn Unit 3');
  assert.strictEqual(city.unitLabel({ unit: 5 }), 'Unit 5');
});

test('a case where somebody is badly hurt carries the ⚠ label (the switch that hides such cases comes in release 1.2)', () => {
  assert.strictEqual(city.warn({ addon: true, injury: true }), '⚠ Có người bị thương nặng');
  assert.strictEqual(city.warn({ addon: true }), null);
  assert.strictEqual(city.warn({}), null);
});

test('an add-on waits only for the case it names in `after`, and no case of the season waits for it', () => {
  withFakes([tut], () => {
    assert.strictEqual(city.status({ cases: {}, solved: {} }, tut), 'locked');
    assert.strictEqual(city.status(done('pencil'), tut), 'new');
    assert.deepStrictEqual(city.before(done('pencil'), TT.cases.bracelet), [], 'the next case never waits for an add-on');
  });
});

test('where to go next: a case being played, then the practice add-on, then a new main case, then a going add-on, then new side stories and add-ons', () => {
  withFakes([tut, add2, side], () => {
    assert.strictEqual(city.next(done('pencil')).id, 'zz_tut', 'the practice add-on comes before the next main case');
    const playing = done('pencil'); playing.cases.bracelet = { caseId: 'bracelet', stars: 10 };
    assert.strictEqual(city.next(playing).id, 'bracelet', 'a main case being played comes first');
    const tutGoing = done('pencil'); tutGoing.cases.zz_tut = { caseId: 'zz_tut', stars: 10 };
    assert.strictEqual(city.next(tutGoing).id, 'zz_tut', 'a practice case begun is still the one to finish');
    assert.strictEqual(city.next(done('pencil', 'zz_tut')).id, 'bracelet', 'then the new main case');
    const solvedOnly = done('pencil'); solvedOnly.solved.zz_tut = true;
    assert.strictEqual(city.next(solvedOnly).id, 'bracelet', 'a practice case solved once (even with no save left) is not suggested again');
    const addGoing = done('pencil', 'zz_tut'); addGoing.cases.zz_add = { caseId: 'zz_add', stars: 10 };
    assert.strictEqual(city.next(addGoing).id, 'bracelet', 'a new main case comes before an add-on being played');
    const later = done('pencil', 'bracelet', 'trophy', 'zz_tut'); later.cases.zz_add = { caseId: 'zz_add', stars: 10 };
    assert.strictEqual(city.next(later).id, 'zz_add', 'an add-on being played comes before new side stories');
    assert.strictEqual(city.next(done('pencil', 'bracelet', 'trophy', 'zz_tut')).id, 'zz_side', 'new side stories come in order: the side story first');
    // (oldbook is loaded for the greeting test; stone, which it waits for, is not, so it counts as solved here)
    assert.strictEqual(city.next(done('pencil', 'bracelet', 'trophy', 'zz_tut', 'zz_side', 'oldbook')).id, 'zz_add', 'then the new add-on');
    const sideGoing = done('pencil', 'zz_tut'); sideGoing.cases.zz_side = { caseId: 'zz_side', stars: 10 };
    assert.strictEqual(city.next(sideGoing).id, 'zz_side', 'a side story being played still comes first, as before');
  });
});

test('the cabinet lists the add-ons installed: how many are solved, how many there are, which are new', () => {
  withFakes([tut, add2, side], () => {
    let cab = city.cabinet(done('pencil'));
    assert.deepStrictEqual(cab.cases.map(C => C.id).filter(id => id.startsWith('zz_')), ['zz_tut', 'zz_add'], 'add-ons only, in order');
    const others = cab.cases.length - 2;
    assert.strictEqual(cab.total, 2 + others);
    assert.strictEqual(cab.done, 0);
    assert.ok(cab.fresh.includes('zz_tut') && cab.fresh.includes('zz_add'));
    cab = city.cabinet(done('pencil', 'zz_tut'));
    assert.strictEqual(cab.done, 1);
    assert.ok(!cab.fresh.includes('zz_tut'));
    assert.strictEqual(city.cabinet({ cases: {}, solved: {} }).fresh.filter(id => id.startsWith('zz_')).length, 0, 'a locked add-on is not new');
  });
});

test('the investigation board has the row "Tủ vụ án: đã phá x/y", counting only the add-ons installed', () => {
  withFakes([tut, add2], () => {
    const b = TT.story.board(done('pencil', 'zz_tut'));
    const cab = city.cabinet(done('pencil', 'zz_tut'));
    assert.deepStrictEqual(b.cabinet, { done: cab.done, total: cab.total });
    assert.ok(b.cabinet.done >= 1 && b.cabinet.total >= 2);
  });
});

// ---- VT01 "The Fish on the Hook" ------------------------------------------------------------------------
const V = TT.cases.vt01;
test('VT01 is in the game', () => assert.ok(V, 'cases/vt01 has no story yet'));

if (V) {
  const chs = st.challenges(V);
  const lines = [];
  const add = (where, steps) => (steps || []).forEach(s => lines.push([where, s]));
  add('intro', V.intro);
  for (const id in V.things) {
    const t = V.things[id];
    for (const b of t.beats || []) add(id + '/' + b.id, b.steps);
    add(id + '/idle', t.idle);
    for (const card in t.show || {}) { const v = t.show[card]; add(id + '/show ' + card, Array.isArray(v) ? v : v.steps); }
  }
  V.chapters.forEach((ch, i) => add('end' + (i + 1), ch.end));
  const text = s => (s[0] === 'say' ? s[2] + ' ' + s[3] : s[0] === 'nar' ? s[1] : '');
  const all = JSON.stringify([V, V.things, V.chapters, V.intro, V.opening]);
  const run = (S, steps) => { for (const s of steps) { st.apply(S, V, s); if (s[0] === 'ch') st.score(S, s[1], 0, false); } };
  const fresh = () => { const S = st.newCase(V); run(S, V.intro); return S; };
  const beat = (S, thing, id) => {
    const b = st.beatsFor(S, V, thing).find(x => x.id === id);
    assert.ok(b, thing + ': ' + id + ' is not open');
    run(S, b.steps); st.finishBeat(S, b);
  };

  test('VT01 is an add-on of Mrs. Nga’s cabinet: a practice case after recipe, reviewing Units 1–4, of the new kind', () => {
    assert.strictEqual(V.id, 'vt01');
    assert.ok(V.side && V.addon && V.tutorial && !V.injury);
    assert.strictEqual(V.place, 'police', 'its card is in the cabinet at the police station');
    assert.ok(V.order >= 100);
    assert.deepStrictEqual(V.after, ['recipe']);
    assert.deepStrictEqual(V.units, [1, 4]);
    assert.ok(V.unit >= 1 && V.unit <= 4);
    assert.strictEqual(V.tuDieuTra, true);
    assert.strictEqual(V.rev, 1);
    assert.strictEqual(V.hintBy, 'nga');
    assert.strictEqual(V.hintName, 'bác Nga');
    assert.strictEqual(city.label(V), 'Vụ bổ sung');
    assert.strictEqual(city.unitLabel(V), 'Ôn Unit 1–4');
    assert.ok(V.minutes >= 12 && V.minutes <= 20, 'about 15 minutes');
  });

  test('VT01: the people are Grandma Lua, Bong, Tun, the dog Vang and Mrs. Nga, drawn as in oldbook', () => {
    for (const id of ['lua', 'bong', 'tun', 'vang', 'nga']) assert.ok(V.people[id], id);
    assert.strictEqual(V.people.nga.name, TT.cases.oldbook.people.nga.name);
    assert.deepStrictEqual(V.people.nga.look, TT.cases.oldbook.people.nga.look);
    assert.strictEqual(V.people.vang.look.animal, 'dog');
    assert.ok(V.people.bong.look.size < 1 && V.people.tun.look.size < V.people.bong.look.size, 'Tun is the smallest, Bong small too');
    assert.ok(Object.keys(V.clues).every(id => id.startsWith('vf_')), 'clue ids start with vf_');
  });

  test('VT01: Mrs. Nga starts the cabinet ("We have some cases for the young detectives.") and the flag for oldbook is set when the child meets her', () => {
    assert.ok(lines.some(([, s]) => s[0] === 'say' && s[1] === 'nga' && /We have some cases for the young detectives\./.test(s[2])));
    const S = fresh();
    assert.strictEqual(S.flags.vt01_met_nga, true);
    assert.strictEqual(S.met.nga, true);
    // oldbook carries the flag from the vt01 save of the same profile
    const O = TT.cases.oldbook, So = st.newCase(O);
    assert.strictEqual(st.carry(So, O, id => (id === 'vt01' ? S : null)), true);
    assert.strictEqual(So.flags.vt01_met_nga, true);
  });

  test('VT01 teaches the new way: search everything, the hint button and "Đưa ra…", without saying where to go', () => {
    const tips = lines.filter(([, s]) => s[0] === 'nar').map(([, s]) => s[1]).join(' ');
    assert.match(tips, /bấm vào mọi thứ/);
    assert.match(tips, /phím H/);
    assert.match(tips, /Đưa ra…/);
    assert.match(tips, /phím F/);
    // no direction lines: nobody says "go and ask / go and look"
    for (const [where, s] of lines) assert.doesNotMatch(text(s), /Talk to |Go to |Look at the (hook|stool|box)|(hãy|đi) hỏi|ra (phố|gầm cầu) (xem|đi)/, where);
    for (const ch of V.chapters) assert.doesNotMatch(ch.recap, /(Hãy|hãy|Việc đầu tiên|bấm vào)/, 'a recap tells the story, never the next job');
  });

  test('VT01: two chapters, each with a question; every goal has the three rungs of "Hỏi bác Nga" and the two old hints', () => {
    assert.strictEqual(V.chapters.length, 2);
    for (const ch of V.chapters) {
      assert.ok(ch.q && ch.qVi);
      for (const g of ch.goals) {
        assert.strictEqual((g.hints || []).length, 2, g.text);
        assert.ok(Array.isArray(g.hints2) && g.hints2.length >= 2 && g.hints2[0].where, g.text);
      }
    }
  });

  test('VT01: traces that are there from the start can be found in chapter 1 (the drops and the box under the bridge)', () => {
    const S = fresh();
    beat(S, 'vt_drops', 'vt_drops_look');
    beat(S, 'vt_box', 'vt_box_look');
    assert.ok(S.clues.includes('vf_drops') && S.clues.includes('vf_nest'));
    assert.strictEqual(S.chapter, 1);
  });

  test('VT01: the child shows the small sandal print to Bong ("Đưa ra…") once she says where she is; other cards get a shrug', () => {
    const S = fresh();
    assert.strictEqual(st.showFor(S, V, 'vt_bong', 'vf_print').match, false, 'not before she has said anything');
    S.chapter = 2; S.clues.push('vf_print');
    beat(S, 'vt_bong', 'vt_bong_talk');
    const f = st.showFor(S, V, 'vt_bong', 'vf_print');
    assert.ok(f.match && f.first);
    run(S, f.steps); st.markShown(S, f.key);
    assert.ok(st.check(S, ['shown:vf_print@vt_bong']));
    assert.ok(V.things.vt_bong.show['*'], 'a wrong card has its own line');
    assert.deepStrictEqual(st.answerKey(V).shows.map(x => x.thing + '/' + x.card), ['vt_bong/vf_print']);
  });

  test('VT01 ends with "Ai đã lấy con cá?": a decision of the new kind with two kinds of cards, never the word "thủ phạm"', () => {
    const ch = chs.find(c => c.type === 'accuse');
    assert.ok(ch && ch.groups, 'a decision of the new kind');
    assert.strictEqual(ch.culprit, 'bong');
    assert.match(ch.whoQ + ' ' + ch.q, /Ai đã lấy con cá\?/);
    assert.doesNotMatch(all, /thủ phạm/i);
    const kinds = new Set(ch.ev.map(id => st.groupOf(ch, id)));
    assert.strictEqual(kinds.size, 2, 'the proof takes two kinds of cards');
    assert.strictEqual(ch.need, 2);
    assert.deepStrictEqual(st.answerKey(V).accuse[ch.id], { who: 'bong', ev: ch.ev.slice(0, 2) });
    assert.strictEqual(st.accuse2(ch, 'bong', ['vf_print', 'vf_nest']).ok, true);
    assert.strictEqual(st.accuse2(ch, 'bong', ['vf_print', 'vf_drops']).ok, false, 'the drops show the way, not who');
    assert.strictEqual(st.accuse2(ch, 'vang', ['vf_print', 'vf_nest']).ok, false);
  });

  test('VT01 asks the child to join evidence at least five times: thinking questions, the show and the decision', () => {
    const think = chs.filter(c => c.deduce).length;
    assert.ok(think >= 3, 'thinking questions: ' + think);
    assert.ok(think + 1 + 1 >= 5);
  });

  test('VT01 English stays in Units 1–4: describing people, prepositions, comparatives; no must, no past tense of the story', () => {
    const en = lines.filter(([, s]) => s[0] === 'say').map(([, s]) => s[2]).concat(chs.flatMap(c => [c.answer, c.model].concat((c.opts || []).map(o => o.t)))).filter(Boolean).join(' ');
    assert.match(en, /\b(smaller|bigger|taller|higher) than\b/, 'comparatives (Unit 4)');
    assert.match(en, /\b(next to|under|behind|between|in front of)\b/, 'prepositions (Unit 2)');
    assert.match(en, /\b(has|have) (two|short|long|a)\b/, 'describing people (Unit 3)');
    assert.doesNotMatch(en, /\bmust(n['’]t)?\b|\bmustn['’]t\b|\bwas\b|\bwere\b|\bdid\b|\btook\b|\bwent\b/i);
  });

  test('VT01 is gentle: no weapons, no blood; the girl says sorry, Grandma Lua takes the kittens, Tun is happy', () => {
    assert.doesNotMatch(all, /knife|gun|blood|dao |súng|máu/i);
    const end = V.chapters[1].end.map(text).join(' ');
    assert.match(end, /sorry/i);
    assert.match(end, /kittens/);
    assert.ok(V.chapters[1].end.some(s => s[0] === 'say' && s[1] === 'tun'));
  });
}

test('VT01: Bống is drawn as the story tells her: two short pigtails (one hair tie is on the box of kittens)', { skip: !has('vt01') }, () => {
  const C = TT.cases.vt01;
  assert.strictEqual(C.people.bong.look.style, 'pigtails');
  const src = fs.readFileSync(path.join(__dirname, '..', 'js/art/people.js'), 'utf8') + fs.readFileSync(path.join(__dirname, '..', 'js/art/portraits.js'), 'utf8');
  assert.strictEqual((src.match(/style === 'pigtails'/g) || []).length >= 3, true, 'the walking figure (front, back) and the portrait draw it');
});
