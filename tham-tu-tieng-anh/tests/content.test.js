const test = require('node:test');
const assert = require('node:assert');

// What each case must be: a big case has many rooms and chapters, a short one is over in about 20 minutes,
// a side story (side: true, a "chuyện nhỏ" between cases) in about 5 minutes.
// notYet: clues found only after the final decision, so not on its table.
const ALL = {
  trophy: { rooms: 8, chapters: 5, suspects: 4, clues: [12, 15], words: [45, 60], lessons: [6, 8], challenges: [60, 80], notYet: ['trophy'] },
  pencil: { rooms: 4, chapters: 2, suspects: 2, clues: [3, 6], words: [12, 16], lessons: [2, 3], challenges: [15, 24] },
  bracelet: { rooms: 4, chapters: 2, suspects: 3, clues: [3, 6], words: [12, 16], lessons: [2, 3], challenges: [20, 28] },
  teddy: { rooms: 4, chapters: 2, suspects: 3, clues: [5, 8], words: [14, 20], lessons: [2, 3], challenges: [24, 34] },
  recipe: { rooms: 4, chapters: 2, suspects: 3, clues: [5, 8], words: [14, 20], lessons: [2, 3], challenges: [24, 34] },
  stone: { rooms: 4, chapters: 2, suspects: 3, clues: [5, 8], words: [14, 20], lessons: [2, 3], challenges: [24, 34] },
  tet: { rooms: 4, chapters: 2, suspects: 3, clues: [5, 8], words: [14, 20], lessons: [2, 3], challenges: [24, 34], notYet: ['tt_luc'] },
  film: { rooms: 4, chapters: 2, suspects: 3, clues: [5, 8], words: [14, 20], lessons: [2, 3], challenges: [24, 34] },
  meeting: { rooms: 6, chapters: 4, suspects: 4, clues: [12, 16], words: [36, 56], lessons: [5, 8], challenges: [55, 80] },
  headline: { side: true, rooms: 1, chapters: 1, suspects: 0, clues: [1, 3], words: [4, 8], lessons: [0, 1], challenges: [6, 12] },
  riddle: { side: true, rooms: 1, chapters: 1, suspects: 0, clues: [1, 3], words: [4, 8], lessons: [0, 1], challenges: [6, 12] },
  review: { side: true, rooms: 2, chapters: 1, suspects: 3, clues: [2, 4], words: [4, 8], lessons: [0, 1], challenges: [6, 12] },
  oldbook: { side: true, rooms: 1, chapters: 1, suspects: 0, clues: [1, 3], words: [4, 8], lessons: [0, 1], challenges: [6, 12] },
  lostcat: { side: true, rooms: 1, chapters: 1, suspects: 0, clues: [1, 3], words: [4, 8], lessons: [0, 1], challenges: [6, 12] },
  // Add-on cases (docs/mua-2.md §4): side cases of Mrs. Nga's cabinet, 15–35 minutes, always with a decision.
  vt01: { side: true, rooms: 3, chapters: 2, suspects: 3, clues: [4, 6], words: [8, 12], lessons: [1, 2], challenges: [16, 24] },
};
// ONLY=a,b checks just those cases (used while a case is being written; the full run checks all of them).
// A case still being written (no story.js yet) waits until it has one.
const SPECS = {};
const written = id => require('fs').existsSync(require('path').join(__dirname, '..', 'cases', id, 'story.js'));
for (const id in ALL) if ((!process.env.ONLY || process.env.ONLY.split(',').includes(id)) && written(id)) SPECS[id] = ALL[id];
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/core/opening.js', 'js/core/audio.js', 'js/world/world.js', 'cases/tu-dien.js', 'cases/chung.js',
  ...Object.keys(SPECS).flatMap(id => ['cases/' + id + '/data.js', 'cases/' + id + '/story.js']));
const st = TT.state, g = TT.grader;


test('every case in the game has its rules checked here', () => {
  assert.deepStrictEqual(Object.keys(TT.cases).sort(), Object.keys(SPECS).sort());
  // a case folder with a story.js is in the game: it must have its spec above, or none of its rules are checked
  const dirs = require('fs').readdirSync(require('path').join(__dirname, '..', 'cases'), { withFileTypes: true }).filter(d => d.isDirectory() && written(d.name)).map(d => d.name);
  for (const id of dirs) assert.ok(ALL[id], id + ' has no spec in tests/content.test.js, so its rules are never checked');
});
test('clue ids are different in every case: their pictures share one table', () => {
  const ids = Object.values(TT.cases).flatMap(C => Object.keys(C.clues));
  assert.deepStrictEqual(ids.filter((x, i) => ids.indexOf(x) !== i), []);
});

const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

// "Hỏi bác Long": hints2 = [{ where }, { compare: [a, b] }, { reveal }] on a goal or a chapter. Returns what is wrong.
function hintIssues(C) {
  const out = [], culprit = C.culprit && C.people[C.culprit] ? C.people[C.culprit].name.replace(/^(Mr|Mrs|Ms|Miss)\.? /, '') : null;
  const lists = [];
  C.chapters.forEach((ch, i) => {
    if (ch.hints2) lists.push(['chapter ' + (i + 1), ch.hints2]);
    ch.goals.forEach(g => { if (g.hints2) lists.push(['goal "' + g.text + '"', g.hints2]); });
  });
  for (const [where, h] of lists) {
    if (!Array.isArray(h) || !h.length) { out.push(where + ': hints2 must be a list'); continue; }
    for (const r of h) {
      const kinds = ['where', 'compare', 'reveal'].filter(k => r && r[k] !== undefined);
      if (kinds.length !== 1) { out.push(where + ': each rung has exactly one of where / compare / reveal'); continue; }
      const k = kinds[0], v = r[k];
      if (k === 'compare') {
        if (!Array.isArray(v) || v.length !== 2 || v[0] === v[1]) out.push(where + ': compare names two different cards');
        else for (const id of v) if (!C.clues[id] && !(C.statements || {})[id]) out.push(where + ': compare names an unknown card ' + id);
      } else if (typeof v !== 'string' || !v.trim()) out.push(where + ': ' + k + ' needs a line');
      else if (culprit && v.includes(culprit)) out.push(where + ': ' + k + ' names the culprit');
    }
  }
  return out;
}
test('hintIssues notices broken hints2 and a rung that names the culprit', () => {
  const C = { culprit: 'binh', people: { binh: { name: 'Mr. Binh' } }, clues: { a: {}, b: {} }, statements: { s: {} },
    chapters: [{ hints2: [{ where: 'Xem kỹ phòng này.' }, { compare: ['a', 's'] }, { reveal: 'Nhìn dưới ghế.' }], goals: [] }] };
  assert.deepStrictEqual(hintIssues(C), []);
  C.chapters[0].goals = [{ text: 'x', hints2: [{ where: '' }, { compare: ['a', 'zz'] }, { reveal: 'Chính là Binh!' }, { where: 'a', reveal: 'b' }] }];
  assert.deepStrictEqual(hintIssues(C), ['goal "x": where needs a line', 'goal "x": compare names an unknown card zz', 'goal "x": reveal names the culprit', 'goal "x": each rung has exactly one of where / compare / reveal']);
});

// Accuse v2 (a person and cards of different kinds, ch.groups). Returns what is wrong with one such step.
// The excludes tags are the author's: each clue lists the people it rules out, so every person who did not
// do it must be ruled out by some card. The machine checks the tags, not the reasoning.
function accuseIssues(C, ch) {
  const out = [], KINDS = Object.keys(st.GROUPS), others = ch.who.filter(p => p !== ch.culprit);
  if (!Number.isInteger(ch.need) || ch.need < 2) out.push('need must be 2 or more');
  for (const g in ch.groups) {
    if (!KINDS.includes(g)) out.push('unknown kind ' + g);
    for (const id of ch.groups[g] || []) if (!ch.evid.includes(id)) out.push(id + ' has a kind but is not on the table');
  }
  for (const id of ch.evid) {
    const n = KINDS.filter(g => (ch.groups[g] || []).includes(id)).length;
    if (n !== 1) out.push(id + ' must have exactly one kind (has ' + n + ')');
  }
  for (const id of ch.ev) if (!ch.evid.includes(id)) out.push('proving card ' + id + ' is not on the table');
  for (const id of ch.weak || []) if (!ch.evid.includes(id) || ch.ev.includes(id)) out.push('weak card ' + id + ' must be on the table and not proving');
  const key = st.proofKey(ch, ch.evid);
  if (!key) out.push('the proving cards do not cover ' + (ch.need || 2) + ' different kinds');
  else {
    if (!st.accuse2(ch, ch.culprit, key.ev).ok) out.push('the right answer is refused');
    for (const p of others) if (st.accuse2(ch, p, key.ev).ok) out.push('accusing ' + p + ' is accepted');
  }
  const ex = ch.excludes || {};
  for (const id in ex) {
    if (!ch.evid.includes(id)) out.push('excludes: ' + id + ' is not on the table');
    for (const p of ex[id]) {
      if (p === ch.culprit) out.push('excludes: ' + id + ' rules out the culprit');
      else if (!ch.who.includes(p)) out.push('excludes: ' + p + ' is not someone to choose');
    }
  }
  for (const p of others) if (!Object.values(ex).some(l => l.includes(p))) out.push(p + ' is ruled out by no card (excludes)');
  const name = C.people[ch.culprit] ? C.people[ch.culprit].name.replace(/^(Mr|Mrs|Ms|Miss)\.? /, '') : null;
  for (const p in ch.whyWho || {}) {
    if (!others.includes(p)) out.push('whyWho: ' + p + ' is not a wrong person to choose');
    const parts = [].concat(ch.whyWho[p]);
    if (parts.some(t => typeof t !== 'string' || !t.trim() || t.length > 90)) out.push('whyWho: the line for ' + p + ' must be short');
    if (name && parts.some(t => String(t).includes(name))) out.push('whyWho: the line for ' + p + ' names the culprit');
  }
  if (!ch.why) out.push('why: the line said when it is right');
  return out;
}
test('accuseIssues notices a decision of the new kind that cannot be solved, or that lets a wrong person go free', () => {
  const C = { people: { binh: { name: 'Mr. Binh' }, toan: { name: 'Mr. Toan' }, hien: { name: 'Ms. Hien' } } };
  const good = () => ({ id: 'a', type: 'accuse', q: '?', who: ['binh', 'toan', 'hien'], culprit: 'binh', evid: ['m', 'b', 'l', 'c'],
    groups: { time: ['m', 'l'], place: ['b'], object: ['c'] }, ev: ['m', 'b'], weak: ['l'], need: 2,
    excludes: { l: ['toan'], c: ['hien'] }, whyWho: { toan: ['Look at the shop book again.', 'Xem lại sổ bán hàng đi.'] }, why: 'Đúng!' });
  assert.deepStrictEqual(accuseIssues(C, good()), []);
  let ch = good(); ch.ev = ['m', 'l']; ch.weak = [];
  assert.deepStrictEqual(accuseIssues(C, ch), ['the proving cards do not cover 2 different kinds']);
  ch = good(); ch.excludes = { l: ['toan', 'binh'] };
  assert.deepStrictEqual(accuseIssues(C, ch), ['excludes: l rules out the culprit', 'hien is ruled out by no card (excludes)']);
  ch = good(); ch.groups = { time: ['m', 'l', 'b'], place: ['b'], smell: ['c'] }; ch.need = 1;
  assert.deepStrictEqual(accuseIssues(C, ch), ['need must be 2 or more', 'unknown kind smell', 'b must have exactly one kind (has 2)', 'c must have exactly one kind (has 0)']);
  ch = good(); ch.whyWho = { binh: 'Không phải Binh.', toan: 'It is Mr. Binh!' };
  assert.deepStrictEqual(accuseIssues(C, ch), ['whyWho: binh is not a wrong person to choose', 'whyWho: the line for binh names the culprit', 'whyWho: the line for toan names the culprit']);
});

// "Đưa ra…": thing.show = { clueId: steps or {when, steps}, '*': steps }. Returns what is wrong.
function showIssues(C) {
  const out = [];
  for (const id in C.things) for (const card in C.things[id].show || {}) {
    const v = C.things[id].show[card];
    if (card !== '*' && !C.clues[card]) out.push(id + ': show of an unknown card ' + card);
    const steps = Array.isArray(v) ? v : v && v.steps;
    if (!Array.isArray(steps) || !steps.length) out.push(id + ': show ' + card + ' needs steps');
    if (card === '*' && v && v.when) out.push(id + ': the "*" lines have no when');
  }
  return out;
}
test('showIssues notices a show of a card that does not exist, or with no lines', () => {
  const C = { clues: { photo: {} }, things: { t: { show: { photo: [['flag', 'x']], '*': [['flag', 'y']] } } } };
  assert.deepStrictEqual(showIssues(C), []);
  C.things.t.show.nope = [['flag', 'z']]; C.things.t.show.photo = { when: ['ch>=2'], steps: [] };
  assert.deepStrictEqual(showIssues(C), ['t: show photo needs steps', 't: show of an unknown card nope']);
});

function rules(C, spec) {
  const allSteps = [];
  const stepLists = [['@intro', C.intro]];
  for (const id in C.things) {
    for (const b of C.things[id].beats || []) stepLists.push([id + '/' + b.id, b.steps]);
    if (C.things[id].idle) stepLists.push([id + '/idle', C.things[id].idle]);
    for (const card in C.things[id].show || {}) { const v = C.things[id].show[card]; stepLists.push([id + '/show ' + card, (Array.isArray(v) ? v : v && v.steps) || []]); }
  }
  C.chapters.forEach((ch, i) => stepLists.push(['@end' + (i + 1), ch.end]));
  for (const [where, steps] of stepLists) for (const s of steps) allSteps.push({ where, s });
  const chs = st.challenges(C);
  // flags set by a step of this case, or carried over from another case of the profile (C.carry = {flag: caseId})
  const flagsSet = new Set(allSteps.filter(x => x.s[0] === 'flag').map(x => x.s[1]).concat(Object.keys(C.carry || {})));
  const beatIds = new Set(Object.values(C.things).flatMap(t => (t.beats || []).map(b => b.id)));

  function condOk(cond, where) {
    for (const tok of cond || []) {
      const t = tok.replace(/^!/, '');
      if (/^ch(>=|=)\d+$/.test(t)) continue;
      const [kind, id] = t.split(':');
      if (kind === 'shown') {
        const [card, thing] = id.split('@');
        assert.ok(C.clues[card] && (C.things[thing] || /^~\d+$/.test(thing)), `${where}: unknown ${tok}`);
        continue;
      }
      const known = { clue: C.clues, stmt: C.statements, met: C.people }[kind];
      if (known) assert.ok(known[id], `${where}: unknown ${tok}`);
      else if (kind === 'flag') assert.ok(flagsSet.has(id), `${where}: flag ${id} is never set`);
      else if (kind === 'beat') assert.ok(beatIds.has(id), `${where}: unknown ${tok}`);
      else assert.fail(`${where}: bad condition ${tok}`);
    }
  }

  test(C.id + ': ' + 'every step refers to things that exist', () => {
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

  test(C.id + ': ' + 'every condition refers to things that exist', () => {
    for (const id in C.things) {
      condOk(C.things[id].when, id);
      for (const b of C.things[id].beats || []) condOk(b.when, id + '/' + b.id);
      for (const card in C.things[id].show || {}) { const v = C.things[id].show[card]; if (v && !Array.isArray(v)) condOk(v.when, id + '/show ' + card); }
    }
    assert.deepStrictEqual(showIssues(C), []);
    // a line for some players only: ['say', who, en, vi, {when}] or ['nar', vi, {when}]
    for (const { where, s } of allSteps) if (st.stepWhen(s)) condOk(st.stepWhen(s), where + ' (one line)');
    for (const f in C.carry || {}) assert.ok(typeof C.carry[f] === 'string' && C.carry[f] !== C.id, 'carry: ' + f + ' names another case');
    C.chapters.forEach((ch, i) => ch.goals.forEach(gl => { condOk(gl.done, 'chapter ' + (i + 1)); assert.ok(gl.hints && gl.hints.length === 2, 'goal needs two hints: ' + gl.text); }));
  });

  test(C.id + ': ' + 'things stand inside a real room', () => {
    for (const id in C.things) {
      const t = C.things[id];
      assert.ok(C.rooms[t.room], `${id}: room`);
      assert.ok(t.x >= 0.5 && t.x <= 19.5 && t.y >= 0.3 && t.y <= 7.7, `${id}: position`);
      if (t.npc) assert.ok(C.people[t.npc], `${id}: npc`);
      assert.ok(t.label, `${id}: label`);
    }
  });

  // The mouse: a child clicks a thing and the detective walks to it. (The keyboard is not asked for.)
  test(C.id + ': ' + 'every thing can be pointed at and walked to with a click, from wherever its room is entered', () => {
    const W = TT.world;
    for (const roomId in C.rooms) {
      const things = Object.keys(C.things).filter(id => C.things[id].room === roomId).map(id => Object.assign({ id }, C.things[id]));
      const rects = W.solids(C.rooms[roomId], things), list = W.targets(things);
      const from = [];
      if (C.start.room === roomId) from.push({ x: C.start.x, y: C.start.y });
      for (const r in C.rooms) for (const d of C.rooms[r].doors) if (d.to === roomId) from.push({ x: d.tx + 0.5, y: d.ty + 0.5 });
      for (const t of list) {
        for (const f of from) assert.ok(W.findPath(rects, f, { x: t.x, y: t.y }, t), `${t.id}: no way to it from (${f.x}, ${f.y}) in ${roomId}`);
        let mine = 0, all = 0;
        for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { all++; if (W.thingAt(list, t.x - t.w / 2 + t.w * (i + 0.5) / 9, t.y - t.h / 2 + t.h * (j + 0.5) / 9) === t.id) mine++; }
        assert.ok(mine / all >= 0.75, `${t.id}: something in front of it takes the click (${Math.round(100 * mine / all)}% of it can be clicked)`);
      }
    }
  });

  // The film before the case: the moment of the crime, with the culprit as a black figure.
  test(C.id + ': ' + 'the opening film shows the moment of the crime without telling who did it', () => {
    const op = C.opening, O = TT.opening;
    if (spec.side && !op) return;                            // a side story may start without a film
    assert.ok(op, 'every case begins with an opening film');
    assert.ok(C.rooms[op.room], 'room');
    assert.ok(op.when && op.when[0] && VI.test(op.when[1]), 'the day and time, in English and Vietnamese');
    assert.ok(op.cast.culprit, 'the culprit is in the film, as a black figure');
    assert.ok(!op.cast[C.culprit], 'the culprit is never shown by name');
    for (const id in op.cast) if (id !== 'culprit') assert.ok(C.people[id], 'cast: ' + id);
    for (const id in op.items || {}) assert.ok(op.items[id].prop, 'item: ' + id);
    const inside = (x, y, what) => assert.ok(x >= 0.5 && x <= 19.5 && y >= 0.5 && y <= 8.6, what + ` (${x}, ${y}) is outside the room`);
    for (const id in op.cast) inside(op.cast[id].x, op.cast[id].y, id);
    const flat = []; const walk = steps => steps.forEach(s => (s[0] === 'together' ? walk(s.slice(1)) : flat.push(s))); walk(op.steps);
    const actor = id => assert.ok(op.cast[id], 'no such person in the film: ' + id), item = id => assert.ok((op.items || {})[id], 'no such thing in the film: ' + id);
    const sounds = TT.audio.sounds();
    for (const s of flat) {
      const [k, a, b, c] = s;
      if (k === 'line') assert.ok(a && VI.test(b), 'a caption needs English and Vietnamese: ' + a);
      else if (k === 'walk') { actor(a); b.forEach(p => inside(p[0], p[1], a)); }
      else if (k === 'face') actor(a);
      else if (k === 'take') { actor(a); item(b); }
      else if (k === 'put' || k === 'fall') { item(a); inside(b, c, a); }
      else if (k === 'swap' || k === 'wobble') item(a);
      else if (k === 'show' || k === 'hide') assert.ok(op.cast[a] || (op.items || {})[a], k + ' ' + a);
      else if (k === 'sfx') assert.ok(sounds.includes(a), 'no such sound: ' + a);
      else assert.ok(['clear', 'flash', 'shake', 'light', 'wait'].includes(k), 'unknown step ' + k);
    }
    const who = C.people[C.culprit].name.toLowerCase();
    for (const s of flat.filter(s => s[0] === 'line')) assert.ok(!s[1].toLowerCase().includes(who) && !s[2].toLowerCase().includes(who), 'the caption gives away the culprit: ' + s[1]);
    const len = O.timeline(op).length;
    assert.ok(len >= 15 && len <= 50, 'a short film: ' + Math.round(len) + ' seconds');
  });

  test(C.id + ': ' + 'beat ids and challenge ids are unique', () => {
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

  test(C.id + ': ' + 'every challenge is well formed and explains wrong answers', () => {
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
      } else if (c.type === 'accuse') {
        assert.ok(c.q && c.who.includes(c.culprit) && c.who.every(id => C.people[id]), c.id + ': people');
        if (c.groups) { assert.ok(c.evid.every(e => C.clues[e]), c.id + ': clues'); assert.deepStrictEqual(accuseIssues(C, c), [], c.id); continue; }
        assert.ok(c.evid.every(e => C.clues[e]) && c.ev.length && c.ev.every(e => c.evid.includes(e)) && c.whyEv && c.why, c.id + ': clues');
        for (const id of c.who) if (id !== c.culprit) assert.ok(c.whyWho[id], `${c.id}: why not ${id}`);
      } else if (c.type === 'timeline') assert.ok(c.items.length >= 4 && c.items.every(i => i.t && i.en), c.id);
      else if (c.type === 'write') {
        assert.ok(c.vi && c.model && !('context' in c), c.id);
        assert.ok(g.matches(c.model, c.accepted), c.id + ': the model answer must be accepted');
      } else assert.fail(c.id + ': unknown type ' + c.type);
    }
  });

  test(C.id + ': ' + 'every English word the player can meet has a meaning', () => {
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
    if (C.opening) { TT.opening.lines(C.opening).forEach(l => add('opening', l)); add('opening time', C.opening.when[0]); }
    const fromMcq = c => { add(c.id, c.q); add(c.id, c.listen); c.opts.forEach(o => add(c.id, o.t)); };
    for (const c of chs) {
      if (c.type === 'mcq') fromMcq(c);
      if (c.type === 'read') c.qs.forEach(fromMcq);
      if (c.type === 'order') { add(c.id, c.answer); (c.extra || []).forEach(w => add(c.id, w)); }
      if (c.type === 'fill') { add(c.id, c.text.replace('___', ' ')); c.answer.forEach(a => add(c.id, a)); (c.opts || []).forEach(a => add(c.id, a)); }
      if (c.type === 'timeline') c.items.forEach(i => add(c.id, i.en));
      if (c.type === 'write') { add(c.id, c.model); c.accepted.flatMap(g.expand).forEach(a => add(c.id, a)); }
    }
    // the lines anyone says to a card shown to them that means nothing there ("Đưa ra…")
    add('shrug', st.SHRUG.npc[0]); add('shrug', st.SHRUG.thing[0]);
    const missing = {};
    for (const [where, s] of texts) for (const w of st.unknownWords(C, s)) (missing[w.toLowerCase()] = missing[w.toLowerCase()] || where);
    assert.deepStrictEqual(missing, {});
  });

  test(C.id + ': ' + 'the case is the size the design asks for', () => {
    const count = o => Object.keys(o).length;
    const within = (n, r, what) => assert.ok(n >= r[0] && n <= r[1], `${what}: ${n}, wanted ${r[0]}–${r[1]}`);
    assert.strictEqual(count(C.rooms), spec.rooms);
    assert.strictEqual(C.chapters.length, spec.chapters);
    assert.strictEqual(Object.values(C.people).filter(p => p.suspect).length, spec.suspects);
    within(count(C.clues), spec.clues, 'clues');
    within(count(C.vocab), spec.words, 'core words');
    within(count(C.lessons), spec.lessons, 'lessons');
    within(chs.length, spec.challenges, 'challenges');
    assert.ok(C.title && C.titleVi && C.blurb && C.unit >= 1 && C.order >= 1 && C.minutes > 0 && C.focus, 'what the city map shows about the case');
    assert.ok(C.clues[C.cover], 'the picture of the case on the map is one of its clues');
  });

  test(C.id + ': ' + 'every core word has full details and is taught somewhere', () => {
    const taught = new Set(chs.flatMap(c => c.words || []).concat(allSteps.filter(x => x.s[0] === 'vocab').flatMap(x => x.s.slice(1))));
    for (const id in C.vocab) {
      const v = C.vocab[id];
      assert.ok(v.en && v.vi && v.ipa && v.ex && v.exVi, 'vocab ' + id);
      assert.ok(taught.has(id), 'vocab never taught: ' + id);
    }
  });

  test(C.id + ': ' + 'every lesson has a title, an explanation, examples and a quick question', () => {
    for (const id in C.lessons) {
      const l = C.lessons[id];
      assert.ok(l.title && l.body.length && l.examples.length >= 2 && l.quick, id);
      assert.ok(allSteps.some(x => x.s[0] === 'lesson' && x.s[1] === id), 'lesson never shown: ' + id);
    }
  });

  test(C.id + ': ' + 'doors lead to real rooms, come in pairs, and every room can be reached', () => {
    const seen = new Set([C.start.room]), queue = [C.start.room];
    for (const id in C.rooms) for (const d of C.rooms[id].doors) {
      assert.ok(C.rooms[d.to], `${id}: door to ${d.to}`);
      assert.ok(d.x === 0 || d.x === 19 || d.y === 0 || d.y === 8, `${id}: door must be on a wall`);
      assert.ok(d.tx >= 1 && d.tx <= 18 && d.ty >= 1 && d.ty <= 7, `${id}: arrival tile`);
      assert.ok(C.rooms[d.to].doors.some(b => b.to === id), `${d.to} has no door back to ${id}`);
    }
    while (queue.length) for (const d of C.rooms[queue.pop()].doors) if (!seen.has(d.to)) { seen.add(d.to); queue.push(d.to); }
    assert.strictEqual(seen.size, spec.rooms);
  });

  test(C.id + ': ' + 'a player who answers everything can finish the case, chapter by chapter', () => {
    const S = st.newCase(C), order = [];
    const run = steps => { for (const s of steps) { st.apply(S, C, s); if (s[0] === 'ch') st.score(S, s[1], 0, false); } };
    run(C.intro);
    for (let guard = 0; guard < 500 && !S.finished; guard++) {
      if (st.chapterDone(S, C)) { order.push(S.chapter); run(C.chapters[S.chapter - 1].end); continue; }
      let moved = false;
      for (const id in C.things) {
        if (!st.check(S, C.things[id].when)) continue;
        for (const b of st.beatsFor(S, C, id)) { run(b.steps); st.finishBeat(S, b); moved = true; }
        for (const x of st.showsFor(S, C, id)) { run(x.steps); st.markShown(S, x.key); moved = true; }
      }
      assert.ok(moved, 'stuck in chapter ' + S.chapter + ': ' + st.goals(S, C).filter(x => !x.done).map(x => x.text).join('; '));
    }
    assert.strictEqual(S.finished, true);
    assert.deepStrictEqual(order, C.chapters.map((_, i) => i + 1));
    assert.strictEqual(S.clues.length, Object.keys(C.clues).length);
    if (!spec.side || C.culprit) assert.ok(C.people[C.culprit].suspect);
  });

  test(C.id + ': ' + 'a chapter cannot be finished before the player has done its work', () => {
    const S = st.newCase(C);
    for (const s of C.intro) st.apply(S, C, s);
    assert.strictEqual(st.chapterDone(S, C), false);
  });

  test(C.id + ': a case of the new kind (tuDieuTra) has a revision number and a question for every chapter', () => {
    if (C.rev !== undefined) assert.ok(Number.isInteger(C.rev) && C.rev >= 0, 'rev must be a whole number');
    if (!C.tuDieuTra) return;
    assert.ok(Number.isInteger(C.rev) && C.rev >= 1, 'a rewritten case starts at rev 1, so older saves are noticed');
    C.chapters.forEach((ch, i) => assert.ok(ch.q && ch.qVi, 'chapter ' + (i + 1) + ' needs q and qVi'));
  });

  test(C.id + ': the rungs of "Hỏi bác Long" (hints2) point at places and cards, and never name the culprit', () => {
    assert.deepStrictEqual(hintIssues(C), []);
  });

  test(C.id + ': every extra word order of an order task uses exactly the same words', () => {
    for (const ch of chs) for (const alt of ch.also || []) {
      const words = s => g.normalize(s).split(' ').sort().join(' ');
      assert.strictEqual(words(alt), words(ch.answer), ch.id);
    }
  });
  test(C.id + ': every writing task gives the Vietnamese sentence to put into English', () => {
    for (const c of chs.filter(c => c.type === 'write')) assert.match(c.vi, /“[^”]+”/, c.id + ': the task must quote the sentence to write');
  });
  test(C.id + ': every chapter has a title and a summary of the story so far; every rank has a title', () => {
    for (const ch of C.chapters) assert.ok(ch.title && ch.titleVi && ch.recap && ch.goals.length, 'chapter ' + ch.title);
    assert.strictEqual(C.ranks[0].min, 0);
    assert.ok(C.ranks[C.ranks.length - 1].min <= chs.length * 10, 'the top rank can be reached');
  });
  test(C.id + ': a listening question is said by a person of the case (the page draws their face)', () => {
    for (const c of chs.concat(chs.flatMap(c => c.qs || []))) if (c.speaker) assert.ok(C.people[c.speaker], c.id + ': no such person ' + c.speaker);
  });
  test(C.id + ': people who can be met outside their part of the story still have something to say', () => {
    for (const id in C.things) if (C.things[id].npc) assert.ok((C.things[id].idle || []).length, id + ' needs idle lines');
  });
}
for (const id in SPECS) rules(TT.cases[id], SPECS[id]);
if (!process.env.ONLY) {

const C = TT.cases.trophy;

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

// ---- free-written sentences are graded without any AI: each task asks for one definite sentence ----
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

// ---- the bracelet case: found by its review ----
const B = TT.cases.bracelet, bById = id => st.challenges(B).find(c => c.id === id);
const beatOf = id => { for (const t in B.things) for (const b of B.things[t].beats || []) if (b.id === id) return b; };
test('bracelet: nobody speaks of the second key, or of Tuan, before Grandma tells about them', () => {
  for (const id of ['tuan_talk', 'window_look']) assert.ok(beatOf(id).when.includes('beat:hanh_talk'), id);
});
test('bracelet: the paper crane is found after Thu Ha points at it, and she stands near that window', () => {
  assert.ok(beatOf('sill_look').when.includes('clue:br_photo'));
  assert.ok(Math.abs(B.things.b_thuha.x - B.things.b_sill.x) <= 2.5, 'Phong calls her “a stranger next to Grandma’s window”');
});
test('bracelet: writing tasks accept the short form ’s = is that the case itself teaches', () => {
  const ok = (id, s) => assert.strictEqual(g.matches(s, bById(id).accepted), true, id + ': ' + s);
  ok('b_w_open', 'The window’s open.');
  ok('b_w_open', "the window's open");
  ok('b_w_found', "The bracelet's in the vase.");
  ok('b_w_found', 'Her bracelet is in the vase.');
  ok('b_w_found', 'The bracelet is inside the vase.');
  const no = (id, s) => assert.strictEqual(g.matches(s, bById(id).accepted), false, id + ': ' + s);
  no('b_w_open', 'The window are open.');
  no('b_w_found', 'The bracelet is on the vase.');
});
test('bracelet: “There is” with things that are not counted (flour, dust, fish) is explained, since the case says it', () => {
  assert.match(B.lessons.there.body.join(' '), /There is flour/);
});
test('bracelet: the flour is on the floor from the start, so its picture and its words agree', () => {
  const idle = JSON.stringify(B.things.b_flour.idle);
  assert.doesNotMatch(idle, /dựng/, 'the bag is not standing');
  assert.match(idle, /đổ/);
});
// Every case ends with the detective deciding: who did it, and which clue of the notebook proves it.
// A side story checks the same when it has such a step (an add-on case always has one).
}
const decides = id => !SPECS[id].side || st.challenges(TT.cases[id]).some(c => c.type === 'accuse');
for (const [id, notYet] of Object.keys(SPECS).filter(decides).map(id => [id, SPECS[id].notYet || []])) test('case ' + id + ' ends with the detective deciding who did it, from the clues in the notebook', () => {
  const C = TT.cases[id];
  const ch = st.challenges(C).find(c => c.type === 'accuse');
  assert.ok(ch, 'there is a step where the detective decides');
  assert.strictEqual(ch.culprit, C.culprit);
  assert.ok(ch.who.length >= 3 && ch.who.every(p => C.people[p]), 'at least three people to choose from');
  assert.deepStrictEqual(ch.evid.slice().sort(), Object.keys(C.clues).filter(k => !notYet.includes(k)).sort(), 'every clue of the notebook found by then is on the table');
  // The new kind (ch.groups): two cards of different kinds, each wrong person ruled out by some card, and
  // no narration that lists the clues for the child (the rule is on the screen).
  if (ch.groups) { assert.deepStrictEqual(accuseIssues(C, ch), []); return; }
  assert.ok(ch.who.filter(p => p !== ch.culprit).every(p => ch.whyWho[p]), 'each wrong person says why not');
  assert.ok(ch.ev.length && ch.ev.every(e => ch.evid.includes(e)) && ch.whyEv);
  assert.ok(ch.evid.filter(e => !ch.ev.includes(e)).every(e => ch.whyE[e]), 'each clue that does not prove it says why');
  // the steps it is in: the final scene, or the talk where everybody waits for the answer
  const lists = C.chapters.map(c => c.end).concat(Object.values(C.things || {}).flatMap(t => (t.beats || []).map(b => b.steps)));
  const steps = lists.find(l => l.some(s => s[0] === 'ch' && s[1] === ch));
  assert.ok(steps, 'it is in a scene');
  const at = steps.findIndex(s => s[0] === 'ch' && s[1] === ch);
  assert.ok(steps.slice(0, at).some(s => s[0] === 'nar' && /sổ tay/.test(s[1])), 'the detective is told to look through the notebook first');
  assert.ok(!st.challenges(C).some(c => c.type === 'mcq' && /^Ai (đã|đang)/.test(c.q) && c.opts.some(o => o.ok)) , 'no plain question asks the same any more');
});


if (!process.env.ONLY) {
// ---- found by the review of the cases ----
test('help mode shows the base verb next to closed, used and wanted too', () => {
  const C = TT.cases.trophy;
  assert.strictEqual(st.pastBase(C, 'closed'), 'close');
  assert.strictEqual(st.pastBase(C, 'used'), 'use');
  assert.strictEqual(st.pastBase(C, 'wanted'), 'want');
});
test('a writing answer may say the name of the person it is said to', () => {
  const C = TT.cases.trophy, chs = st.challenges(C), by = id => chs.find(c => c.id === id);
  const ok = (id, text) => assert.ok(TT.grader.matches(text, by(id).accepted), id + ': ' + text);
  ok('c5_w', 'You should tell the truth, Nam.');
  ok('c5_w', 'Nam, you should tell the truth.');
  ok('c2_w_nam', 'Do you like sports, Nam?');
  ok('c2_w_where', "Mr. Long, where were you at five o'clock?");
});
}
