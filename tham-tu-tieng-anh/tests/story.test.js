// The long story that runs through the cases: threads on the investigation board, paper cranes,
// the street newspaper, and what a profile has already read.
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/core/store.js', 'cases/tu-dien.js', 'cases/chung.js',
  'cases/mua-1.js', 'js/core/story.js',
  'cases/trophy/data.js', 'cases/trophy/story.js', 'cases/pencil/data.js', 'cases/pencil/story.js', 'cases/bracelet/data.js', 'cases/bracelet/story.js');
const story = TT.story, season = TT.season, st = TT.state;

const profile = (...solved) => ({ id: 'p1', name: 'An', cases: {}, solved: Object.fromEntries(solved.map(id => [id, true])) });
const thread = (b, id) => b.threads.find(t => t.id === id);

test('a new detective has an empty board: no notes, no cranes, no newspaper', () => {
  const b = story.board(profile());
  assert.deepStrictEqual(b.threads, []);
  assert.strictEqual(b.waiting, season.threads.length);
  assert.strictEqual(b.cranes.length, season.cranes);
  assert.ok(b.cranes.every(c => c === null));
  assert.deepStrictEqual(b.links, []);
  assert.deepStrictEqual(story.papers(profile()), []);
  assert.strictEqual(story.fresh(profile()), 0);
});

test('the first case starts the side stories: the bakery, the rival', () => {
  const b = story.board(profile('pencil'));
  assert.ok(thread(b, 'bakery').notes.length >= 1);
  assert.ok(thread(b, 'phong').notes.length >= 1);
  assert.ok(!thread(b, 'cranes'), 'no crane has been found yet');
  assert.ok(b.cranes.every(c => c === null));
  assert.ok(b.waiting < season.threads.length);
});

test('the bracelet case brings the first crane, the first newspaper and the company that wants the street', () => {
  const p = profile('pencil', 'bracelet'), b = story.board(p);
  assert.deepStrictEqual(b.cranes[0], { case: 'bracelet', word: 'SAVE' });
  assert.ok(b.cranes.slice(1).every(c => c === null));
  assert.ok(thread(b, 'cranes').notes.length >= 1);
  assert.ok(thread(b, 'quach').notes.length >= 1);
  assert.ok(thread(b, 'bakery').notes.length >= 2, 'the bakery story goes on');
  assert.ok(b.links.some(l => l.includes('bakery') && l.includes('quach')), 'a red string joins the bakery and the company');
  const papers = story.papers(p);
  assert.strictEqual(papers.length, 1);
  assert.strictEqual(papers[0].case, 'bracelet');
  assert.strictEqual(papers[0].no, 1);
  assert.ok(papers[0].headline && papers[0].lines.length >= 3 && papers[0].lines.length <= 5);
});

test('a case that is finished in the save counts as solved even without the solved mark', () => {
  const p = profile();
  p.cases.pencil = { caseId: 'pencil', finished: true };
  assert.ok(thread(story.board(p), 'bakery'));
});

test('new notes and newspapers are marked until they have been read', () => {
  const p = profile('pencil', 'bracelet');
  const b = story.board(p), n = b.threads.flatMap(t => t.notes).length;
  assert.ok(b.threads.every(t => t.notes.every(x => x.fresh)));
  assert.strictEqual(story.fresh(p), n + 1, 'every note and one newspaper');
  assert.strictEqual(story.see(p, 'notes', b.threads.flatMap(t => t.notes.map(x => x.id))), true);
  assert.strictEqual(story.fresh(p), 1);
  assert.ok(story.board(p).threads.every(t => t.notes.every(x => !x.fresh)));
  assert.strictEqual(story.see(p, 'news', ['bracelet']), true);
  assert.strictEqual(story.fresh(p), 0);
  assert.strictEqual(story.papers(p)[0].fresh, false);
  assert.strictEqual(story.see(p, 'news', ['bracelet']), false, 'reading it again changes nothing');
});

test('solving a case opens the cases that wait for it', () => {
  assert.deepStrictEqual(story.opens(profile('pencil'), 'pencil').map(C => C.id), ['bracelet']);
  assert.deepStrictEqual(story.opens(profile('pencil', 'bracelet'), 'bracelet').map(C => C.id), []);
  assert.strictEqual(story.waits(profile(), TT.cases.bracelet).map(C => C.id).join(), 'pencil');
  assert.deepStrictEqual(story.waits(profile('pencil'), TT.cases.bracelet), []);
});

// ---- the content of the season: every piece fits the others ----------------------------------------
test('every note hangs on a thread of the season and has its own id', () => {
  const ids = [];
  for (const C of Object.values(TT.cases)) for (const n of C.notes || []) {
    assert.ok(season.threads.some(t => t.id === n.thread), `${C.id}: thread ${n.thread}`);
    assert.ok(n.id && n.text, C.id + ': a note needs an id and a text');
    ids.push(n.id);
  }
  assert.deepStrictEqual(ids.filter((x, i) => ids.indexOf(x) !== i), []);
  assert.ok(ids.length >= 6);
});
test('red strings join threads that exist and that already have a note by then', () => {
  for (const C of Object.values(TT.cases)) for (const l of C.links || []) {
    assert.strictEqual(l.length, 2);
    for (const id of l) assert.ok(season.threads.some(t => t.id === id), `${C.id}: link to ${id}`);
  }
  const b = story.board(profile(...Object.keys(TT.cases)));
  for (const l of b.links) for (const id of l) assert.ok(thread(b, id), 'a string must end on a thread that is shown: ' + id);
});
test('each crane has its own place in the row', () => {
  const ns = Object.values(TT.cases).filter(C => C.crane).map(C => C.crane.n);
  assert.strictEqual(new Set(ns).size, ns.length);
  for (const n of ns) assert.ok(Number.isInteger(n) && n >= 1 && n <= season.cranes);
  for (const C of Object.values(TT.cases)) if (C.crane) assert.match(C.crane.word, /^[A-Z ]+$/);
});
test('cases wait only for cases that exist, and never for each other in a circle', () => {
  for (const C of Object.values(TT.cases)) {
    const seen = new Set();
    const walk = X => { assert.ok(!seen.has(X.id), 'circle at ' + X.id); seen.add(X.id); for (const id of X.after || []) { assert.ok(TT.cases[id], `${X.id} waits for ${id}`); walk(TT.cases[id]); } seen.delete(X.id); };
    walk(C);
  }
});
test('the newspaper is short, easy English with a translation, and every word has a meaning', () => {
  const nos = [];
  for (const C of Object.values(TT.cases)) {
    const n = C.news;
    if (!n) continue;
    nos.push(n.no);
    assert.ok(n.headline && n.headlineVi && n.by && n.lines.length >= 3 && n.lines.length <= 5, C.id);
    assert.ok(!n.picture || C.clues[n.picture], C.id + ': the picture is one of the clues');
    const missing = [];
    for (const [en, vi] of n.lines.concat([[n.headline, n.headlineVi]])) {
      assert.ok(en && vi, C.id + ': each line in English and Vietnamese');
      assert.ok(en.split(' ').length <= 14, C.id + ': a short sentence: ' + en);
      missing.push(...st.unknownWords(C, en));
    }
    assert.deepStrictEqual(missing, [], C.id);
  }
  assert.deepStrictEqual(nos.slice().sort((a, b) => a - b), nos.map((_, i) => i + 1), 'issues are numbered 1, 2, 3…');
});
test('the first case ends with the invitation to the bakery and with the rival', () => {
  const end = TT.cases.pencil.chapters[1].end, said = who => end.filter(s => s[0] === 'say' && s[1] === who).map(s => s[2]).join(' ');
  assert.match(said('lan'), /bakery/i);
  assert.match(said('lan'), /Bach Dang/);
  assert.ok(said('phong').length > 0, 'Phong shows up');
  assert.strictEqual(end[end.length - 1][0], 'finish');
});

// ---- what has been read is kept with the profile ----------------------------------------------------
function memory() { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; } }; }
test('what a detective has read survives a restart, an export and an import', () => {
  const mem = memory();
  TT.store.init(mem);
  const p = TT.store.createProfile('Bình', 'girl');
  assert.deepStrictEqual(p.seen, { notes: {}, news: {} });
  assert.strictEqual(TT.store.see(p.id, 'news', ['bracelet']), true);
  TT.store.init(mem);
  assert.deepStrictEqual(TT.store.getProfile(p.id).seen, { notes: {}, news: { bracelet: true } });
  const file = TT.store.exportProfile(p.id);
  TT.store.removeProfile(p.id);
  assert.deepStrictEqual(TT.store.importProfile(file).seen, { notes: {}, news: { bracelet: true } });
});
test('a save from before the long story is brought up to date, and a damaged list is cleaned', () => {
  const mem = memory();
  mem.setItem('tt_save_v1', JSON.stringify({ v: 1, profiles: [
    { id: 'a', name: 'Cũ', cases: {} },
    { id: 'b', name: 'Hỏng', cases: {}, seen: { notes: { n1: true, n2: 'x' }, news: [1, 2] } },
  ] }));
  TT.store.init(mem);
  assert.deepStrictEqual(TT.store.getProfile('a').seen, { notes: {}, news: {} });
  assert.deepStrictEqual(TT.store.getProfile('b').seen, { notes: { n1: true }, news: {} });
});
test('a save made by a later version keeps the cases this version does not know', () => {
  const mem = memory();
  mem.setItem('tt_save_v1', JSON.stringify({ v: 1, profiles: [{ id: 'a', name: 'Mai', cases: { future: { v: 1, caseId: 'future', finished: true, stars: 90 } }, solved: { future: true } }] }));
  TT.store.init(mem);
  const p = TT.store.getProfile('a');
  assert.strictEqual(p.cases.future.stars, 90);
  assert.strictEqual(p.solved.future, true);
  assert.doesNotThrow(() => story.board(p));
  assert.doesNotThrow(() => story.papers(p));
});
