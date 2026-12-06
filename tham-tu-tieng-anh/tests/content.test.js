const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'cases/tu-dien.js', 'cases/chung.js', 'cases/trophy/data.js', 'cases/trophy/story.js');
const st = TT.state, g = TT.grader, C = TT.cases.trophy;

const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const allSteps = [];
const stepLists = [['@intro', C.intro]];
for (const id in C.things) {
  for (const b of C.things[id].beats || []) stepLists.push([id + '/' + b.id, b.steps]);
  if (C.things[id].idle) stepLists.push([id + '/idle', C.things[id].idle]);
}
C.chapters.forEach((ch, i) => stepLists.push(['@end' + (i + 1), ch.end]));
for (const [where, steps] of stepLists) for (const s of steps) allSteps.push({ where, s });
const chs = st.challenges(C);
const flagsSet = new Set(allSteps.filter(x => x.s[0] === 'flag').map(x => x.s[1]));
const beatIds = new Set(Object.values(C.things).flatMap(t => (t.beats || []).map(b => b.id)));

function condOk(cond, where) {
  for (const tok of cond || []) {
    const t = tok.replace(/^!/, '');
    if (/^ch(>=|=)\d+$/.test(t)) continue;
    const [kind, id] = t.split(':');
    const known = { clue: C.clues, stmt: C.statements, met: C.people }[kind];
    if (known) assert.ok(known[id], `${where}: unknown ${tok}`);
    else if (kind === 'flag') assert.ok(flagsSet.has(id), `${where}: flag ${id} is never set`);
    else if (kind === 'beat') assert.ok(beatIds.has(id), `${where}: unknown ${tok}`);
    else assert.fail(`${where}: bad condition ${tok}`);
  }
}

test('every step refers to things that exist', () => {
  for (const { where, s } of allSteps) {
    const [k, a] = s;
    if (k === 'say') { assert.ok(a === 'me' || C.people[a], `${where}: speaker ${a}`); assert.ok(s[2] && s[3], `${where}: say needs English and Vietnamese`); }
    else if (k === 'nar') assert.ok(a, where);
    else if (k === 'clue') assert.ok(C.clues[a], `${where}: clue ${a}`);
    else if (k === 'stmt') assert.ok(C.statements[a], `${where}: stmt ${a}`);
    else if (k === 'lesson') assert.ok(C.lessons[a], `${where}: lesson ${a}`);
    else if (k === 'doc') assert.ok(C.docs[a], `${where}: doc ${a}`);
    else if (k === 'vocab') for (const v of s.slice(1)) assert.ok(C.vocab[v], `${where}: vocab ${v}`);
    else assert.ok(['flag', 'ch', 'chapter', 'finish'].includes(k), `${where}: unknown step ${k}`);
  }
});

test('every condition refers to things that exist', () => {
  for (const id in C.things) {
    condOk(C.things[id].when, id);
    for (const b of C.things[id].beats || []) condOk(b.when, id + '/' + b.id);
  }
  C.chapters.forEach((ch, i) => ch.goals.forEach(gl => { condOk(gl.done, 'chapter ' + (i + 1)); assert.ok(gl.hints && gl.hints.length === 2, 'goal needs two hints: ' + gl.text); }));
});

test('things stand inside a real room', () => {
  for (const id in C.things) {
    const t = C.things[id];
    assert.ok(C.rooms[t.room], `${id}: room`);
    assert.ok(t.x >= 0.5 && t.x <= 19.5 && t.y >= 0.3 && t.y <= 7.7, `${id}: position`);
    if (t.npc) assert.ok(C.people[t.npc], `${id}: npc`);
    assert.ok(t.label, `${id}: label`);
  }
});

test('beat ids and challenge ids are unique', () => {
  const beats = Object.values(C.things).flatMap(t => (t.beats || []).map(b => b.id));
  assert.strictEqual(new Set(beats).size, beats.length);
  const ids = chs.flatMap(c => [c.id].concat((c.qs || []).map(q => q.id)));
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  assert.deepStrictEqual(dup, []);
});

function checkMcq(c) {
  assert.ok(c.q, c.id + ': question');
  assert.ok(c.opts.length >= 2, c.id + ': options');
  assert.strictEqual(c.opts.filter(o => o.ok).length, 1, c.id + ': exactly one right option');
  for (const o of c.opts) if (!o.ok) assert.ok(o.why, `${c.id}: wrong option "${o.t}" needs a Vietnamese explanation`);
}

test('every challenge is well formed and explains wrong answers', () => {
  for (const c of chs) {
    assert.ok(c.id, 'challenge id');
    for (const w of c.words || []) assert.ok(C.vocab[w], `${c.id}: word ${w}`);
    if (c.type === 'mcq') checkMcq(c);
    else if (c.type === 'order') { assert.ok(c.vi && c.answer.split(' ').length >= 3, c.id); }
    else if (c.type === 'fill') {
      assert.ok(c.text.includes('___') && c.answer.length && c.why, c.id);
      if (c.opts) assert.ok(c.opts.includes(c.answer[0]), c.id + ': options must contain the answer');
    } else if (c.type === 'read') { assert.ok(C.docs[c.doc], c.id + ': doc'); assert.ok(c.qs.length >= 2, c.id); c.qs.forEach(checkMcq); }
    else if (c.type === 'contra') {
      assert.ok([].concat(c.stmt).length && [].concat(c.stmt).every(s => c.stmts.includes(s)) && c.why, c.id);
      for (const s of c.stmts) assert.ok(C.statements[s], `${c.id}: ${s}`);
      for (const e of c.evid) assert.ok(C.clues[e] || C.statements[e], `${c.id}: ${e}`);
      for (const e of c.ev) assert.ok(c.evid.includes(e), `${c.id}: ${e}`);
    } else if (c.type === 'timeline') assert.ok(c.items.length >= 4 && c.items.every(i => i.t && i.en), c.id);
    else if (c.type === 'write') {
      assert.ok(c.vi && c.model && !('context' in c), c.id);
      assert.ok(g.matches(c.model, c.accepted), c.id + ': the model answer must be accepted');
    } else assert.fail(c.id + ': unknown type ' + c.type);
  }
});

test('every English word the player can meet has a meaning', () => {
  const texts = [];
  const add = (where, s) => { if (s && !VI.test(s)) texts.push([where, s]); };
  for (const { where, s } of allSteps) if (s[0] === 'say') add(where, s[2]);
  for (const id in C.things) for (const b of C.things[id].beats || []) add('beat title ' + b.id, b.title);
  for (const id in C.clues) add('clue where ' + id, C.clues[id].where);
  for (const id in C.statements) add('stmt ' + id, C.statements[id].en);
  for (const id in C.clues) { add('clue ' + id, C.clues[id].en); add('clue ' + id, C.clues[id].desc); }
  for (const id in C.vocab) add('vocab ' + id, C.vocab[id].ex);
  for (const id in C.docs) { const d = C.docs[id]; add('doc ' + id, d.title); (d.lines || []).forEach(l => add('doc ' + id, l)); (d.head || []).forEach(l => add('doc ' + id, l)); (d.rows || []).flat().forEach(l => add('doc ' + id, l)); }
  for (const id in C.lessons) (C.lessons[id].examples || []).forEach(e => add('lesson ' + id, e[0]));
  const fromMcq = c => { add(c.id, c.q); add(c.id, c.listen); c.opts.forEach(o => add(c.id, o.t)); };
  for (const c of chs) {
    if (c.type === 'mcq') fromMcq(c);
    if (c.type === 'read') c.qs.forEach(fromMcq);
    if (c.type === 'order') { add(c.id, c.answer); (c.extra || []).forEach(w => add(c.id, w)); }
    if (c.type === 'fill') { add(c.id, c.text.replace('___', ' ')); c.answer.forEach(a => add(c.id, a)); (c.opts || []).forEach(a => add(c.id, a)); }
    if (c.type === 'timeline') c.items.forEach(i => add(c.id, i.en));
    if (c.type === 'write') { add(c.id, c.model); c.accepted.flatMap(g.expand).forEach(a => add(c.id, a)); }
  }
  const missing = {};
  for (const [where, s] of texts) for (const w of st.unknownWords(C, s)) (missing[w.toLowerCase()] = missing[w.toLowerCase()] || where);
  assert.deepStrictEqual(missing, {});
});

test('the case is the size the design asks for', () => {
  const count = o => Object.keys(o).length;
  assert.strictEqual(count(C.rooms), 8);
  assert.strictEqual(C.chapters.length, 5);
  assert.strictEqual(Object.values(C.people).filter(p => p.suspect).length, 4);
  assert.ok(count(C.clues) >= 12 && count(C.clues) <= 15, 'clues: ' + count(C.clues));
  assert.ok(count(C.vocab) >= 45 && count(C.vocab) <= 60, 'core words: ' + count(C.vocab));
  assert.ok(count(C.lessons) >= 6 && count(C.lessons) <= 8, 'lessons: ' + count(C.lessons));
  assert.ok(chs.length >= 60 && chs.length <= 80, 'challenges: ' + chs.length);
});

test('every core word has full details and is taught somewhere', () => {
  const taught = new Set(chs.flatMap(c => c.words || []).concat(allSteps.filter(x => x.s[0] === 'vocab').flatMap(x => x.s.slice(1))));
  for (const id in C.vocab) {
    const v = C.vocab[id];
    assert.ok(v.en && v.vi && v.ipa && v.ex && v.exVi, 'vocab ' + id);
    assert.ok(taught.has(id), 'vocab never taught: ' + id);
  }
});

test('every lesson has a title, an explanation, examples and a quick question', () => {
  for (const id in C.lessons) {
    const l = C.lessons[id];
    assert.ok(l.title && l.body.length && l.examples.length >= 2 && l.quick, id);
    assert.ok(allSteps.some(x => x.s[0] === 'lesson' && x.s[1] === id), 'lesson never shown: ' + id);
  }
});

test('doors lead to real rooms, come in pairs, and every room can be reached', () => {
  const seen = new Set([C.start.room]), queue = [C.start.room];
  for (const id in C.rooms) for (const d of C.rooms[id].doors) {
    assert.ok(C.rooms[d.to], `${id}: door to ${d.to}`);
    assert.ok(d.x === 0 || d.x === 19 || d.y === 0 || d.y === 8, `${id}: door must be on a wall`);
    assert.ok(d.tx >= 1 && d.tx <= 18 && d.ty >= 1 && d.ty <= 7, `${id}: arrival tile`);
    assert.ok(C.rooms[d.to].doors.some(b => b.to === id), `${d.to} has no door back to ${id}`);
  }
  while (queue.length) for (const d of C.rooms[queue.pop()].doors) if (!seen.has(d.to)) { seen.add(d.to); queue.push(d.to); }
  assert.strictEqual(seen.size, 8);
});

test('a player who answers everything can finish the case, chapter by chapter', () => {
  const S = st.newCase(C), order = [];
  const run = steps => { for (const s of steps) { st.apply(S, C, s); if (s[0] === 'ch') st.score(S, s[1], 0, false); } };
  run(C.intro);
  for (let guard = 0; guard < 500 && !S.finished; guard++) {
    if (st.chapterDone(S, C)) { order.push(S.chapter); run(C.chapters[S.chapter - 1].end); continue; }
    let moved = false;
    for (const id in C.things) {
      if (!st.check(S, C.things[id].when)) continue;
      for (const b of st.beatsFor(S, C, id)) { run(b.steps); st.finishBeat(S, b); moved = true; }
    }
    assert.ok(moved, 'stuck in chapter ' + S.chapter + ': ' + st.goals(S, C).filter(x => !x.done).map(x => x.text).join('; '));
  }
  assert.strictEqual(S.finished, true);
  assert.deepStrictEqual(order, [1, 2, 3, 4, 5]);
  assert.strictEqual(S.clues.length, Object.keys(C.clues).length);
  assert.ok(C.people[C.culprit].suspect);
});

test('a chapter cannot be finished before the player has done its work', () => {
  const S = st.newCase(C);
  for (const s of C.intro) st.apply(S, C, s);
  assert.strictEqual(st.chapterDone(S, C), false);
});

// ---- found by the final review: answers a child could rightly give, and wrong ones wrongly accepted ----
const byId = id => st.challenges(C).find(c => c.id === id);
test('Lan: either of her two false statements is contradicted by the key book', () => {
  const ch = byId('c4_lan');
  assert.strictEqual(st.contraOk(ch, 'lan_notroom', 'key_log'), true);
  assert.strictEqual(st.contraOk(ch, 'lan_art', 'key_log'), true, 'she left the art room to fetch and return the key');
  assert.strictEqual(st.contraOk(ch, 'lan_art', 'gold_paint'), false);
});
test('“Today she is wearing sandals.” is as right as “She is wearing sandals today.”', () => {
  const ch = byId('c3_lan_sandals');
  assert.strictEqual(g.sameOrder(['today', 'she', 'is', 'wearing', 'sandals'], [ch.answer].concat(ch.also || [])), true);
});
test('“say the truth” is not accepted as correct English', () => {
  const ch = byId('c5_w');
  assert.strictEqual(g.matches('You should say the truth.', ch.accepted), false);
  assert.strictEqual(g.matches('You should tell the truth.', ch.accepted), true);
});
test('every extra word order of an order task uses exactly the same words', () => {
  for (const ch of st.challenges(C)) for (const alt of ch.also || []) {
    const words = s => g.normalize(s).split(' ').sort().join(' ');
    assert.strictEqual(words(alt), words(ch.answer), ch.id);
  }
});

// ---- free-written sentences are graded without any AI: each task asks for one definite sentence ----
test('every writing task gives the Vietnamese sentence to put into English', () => {
  for (const c of st.challenges(C).filter(c => c.type === 'write')) assert.match(c.vi, /“[^”]+”/, c.id + ': the task must quote the sentence to write');
});
test('writing tasks accept the usual correct variants', () => {
  const ok = (id, s) => assert.strictEqual(g.matches(s, byId(id).accepted), true, id + ': ' + s);
  ok('c2_w_where', 'where were you at 5:00');
  ok('c2_w_where', "Where were you at five o'clock, Mr. Long?");
  ok('c2_w_nam', 'Do you like sport');
  ok('c2_w_nam', 'Do you like playing sports?');
  ok('c4_w_hoa', 'Was anyone in the library at 5 pm?');
  ok('c4_w_hoa', "At five o'clock, was anybody in the library?");
  ok('c4_w_minh', 'Minh was not in the gym');
  ok('c5_w', 'You should tell the truth');
  ok('c5_w', 'You should always tell the truth.');
});
test('writing tasks do not accept wrong English', () => {
  const no = (id, s) => assert.strictEqual(g.matches(s, byId(id).accepted), false, id + ': ' + s);
  no('c2_w_where', 'Where was you at five?');
  no('c2_w_nam', 'Are you like sports?');
  no('c4_w_minh', "Minh weren't in the gym.");
  no('c5_w', 'You should to tell the truth.');
});
