// "Tự điều tra", searching (plan §6 items 3 and 4): which marks the rooms show at each level, the rooms
// already visited, a short description for every kind of furniture, and the thinking questions that the
// game no longer answers for the child.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const ids = fs.readdirSync(path.join(root, 'cases')).filter(d => fs.existsSync(path.join(root, 'cases', d, 'story.js')));
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/world/world.js', 'cases/tu-dien.js', 'cases/chung.js',
  ...ids.flatMap(id => ['cases/' + id + '/data.js', 'cases/' + id + '/story.js']));
const st = TT.state, W = TT.world;

const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

function fixture() {
  return {
    id: 'fx', start: { room: 'r1', x: 5, y: 4 },
    rooms: { r1: { doors: [{ x: 19, y: 4, to: 'r2', tx: 1, ty: 4 }], props: [] }, r2: { doors: [{ x: 0, y: 4, to: 'r1', tx: 18, ty: 4 }], props: [] } },
    people: { nam: { name: 'Nam' }, lan: { name: 'Lan' }, hoa: { name: 'Ms. Hoa' } },
    clues: { cap: { en: 'lens cap', vi: 'nắp ống kính', desc: 'A cap.', descVi: 'Một cái nắp.' } }, statements: {}, vocab: {}, lessons: {},
    things: {
      t_nam: { room: 'r1', npc: 'nam', beats: [{ id: 'b_nam', steps: [['say', 'nam', 'Hi.', 'Chào.']] }], idle: [['say', 'nam', 'Hello.', 'Chào.']] },
      t_lan: { room: 'r1', npc: 'lan', idle: [['say', 'lan', 'Hi.', 'Chào.']] },
      t_hoa: { room: 'r1', npc: 'hoa', beats: [{ id: 'b_hoa2', when: ['flag:x'], steps: [] }], idle: [['say', 'hoa', 'Hi.', 'Chào.']] },
      t_desk: { room: 'r1', prop: 'desk', beats: [{ id: 'b_desk', steps: [['clue', 'cap']] }] },
      t_chip: { room: 'r1', spot: 'chip', beats: [{ id: 'b_chip', steps: [] }] },
    },
    chapters: [{ title: 'One', titleVi: 'Một', goals: [], end: [] }],
  };
}

// ---- marks over people and things ------------------------------------------------------------------
test('marker at level 0 is what it always was: a "!" over every person or thing with something to give', () => {
  const C = fixture(), S = st.newCase(C);
  assert.deepStrictEqual(['t_nam', 't_lan', 't_hoa', 't_desk', 't_chip'].map(id => st.marker(S, C, id, 0)), ['bang', null, null, 'bang', 'bang']);
  S.beats.b_desk = true;
  assert.strictEqual(st.marker(S, C, 't_desk', 0), null);
});
test('marker at level 1: "!" only over people not met yet, a speech bubble over a person met who has something new, nothing on things', () => {
  const C = fixture(), S = st.newCase(C);
  assert.deepStrictEqual(['t_nam', 't_lan', 't_hoa', 't_desk', 't_chip'].map(id => st.marker(S, C, id, 1)), ['bang', 'bang', 'bang', null, null]);
  S.met.nam = true; S.met.lan = true; S.met.hoa = true;
  assert.strictEqual(st.marker(S, C, 't_nam', 1), 'talk', 'met, and has a beat waiting');
  assert.strictEqual(st.marker(S, C, 't_lan', 1), null, 'met, nothing new');
  assert.strictEqual(st.marker(S, C, 't_hoa', 1), null, 'its beat is not open yet');
  S.flags.x = true;
  assert.strictEqual(st.marker(S, C, 't_hoa', 1), 'talk');
});
test('marker at level 2: nothing over anybody or anything', () => {
  const C = fixture(), S = st.newCase(C);
  for (const id in C.things) assert.strictEqual(st.marker(S, C, id, 2), null, id);
});

// ---- doors to rooms not visited yet ----------------------------------------------------------------
test('visit remembers the rooms the detective has been in, once each', () => {
  const C = fixture(), S = st.newCase(C);
  assert.deepStrictEqual(S.visited, []);
  st.visit(S, 'r1'); st.visit(S, 'r1'); st.visit(S, 'r2');
  assert.deepStrictEqual(S.visited, ['r1', 'r2']);
});
test('doorMark: a door gets a mark at levels 1 and 2 while its room has not been visited, never at level 0', () => {
  const C = fixture(), S = st.newCase(C), door = C.rooms.r1.doors[0];
  assert.strictEqual(st.doorMark(S, door, 0), false);
  assert.strictEqual(st.doorMark(S, door, 1), true);
  assert.strictEqual(st.doorMark(S, door, 2), true);
  st.visit(S, 'r2');
  assert.strictEqual(st.doorMark(S, door, 1), false);
  assert.strictEqual(st.doorMark(S, door, 2), false);
  delete S.visited;                                        // a save from before
  assert.strictEqual(st.doorMark(S, door, 1), true);
});
test('repair cleans the visited rooms: unknown rooms and repeats go, a broken list becomes empty', () => {
  const C = fixture();
  const S = st.newCase(C); S.visited = ['r2', 'nowhere', 'r2', 7, 'r1'];
  assert.deepStrictEqual(st.repair(S, C).visited, ['r2', 'r1']);
  const T = st.newCase(C); T.visited = 'r1';
  assert.deepStrictEqual(st.repair(T, C).visited, []);
  const U = st.newCase(C); delete U.visited;
  assert.deepStrictEqual(st.repair(U, C).visited, [], 'a save from before rooms were remembered');
  assert.strictEqual(U.v, 1, 'S.v never changes');
});
test('restartChapter keeps the rooms already visited', () => {
  const C = fixture(); C.chapters[0].goals = [{ text: 'x', done: ['flag:never'] }];
  const S = st.newCase(C); st.visit(S, 'r1'); st.visit(S, 'r2'); C.rev = 1;
  assert.deepStrictEqual(st.restartChapter(S, C).visited, ['r1', 'r2']);
});

// ---- furniture: every kind has a short description -------------------------------------------------
const kinds = {};
for (const id in TT.cases) for (const r in TT.cases[id].rooms) for (const p of TT.cases[id].rooms[r].props || []) (kinds[p.k] = kinds[p.k] || new Set()).add(id);

test('every kind of furniture used in any room has a short name, one English sentence and its Vietnamese', () => {
  assert.ok(Object.keys(kinds).length >= 100, 'Season 1 has about 115 kinds');
  const missing = Object.keys(kinds).filter(k => !TT.props[k]);
  assert.deepStrictEqual(missing, []);
  for (const k in kinds) {
    const d = TT.props[k];
    assert.ok(d.name && VI.test(d.name), k + ': a Vietnamese name for the [E] label');
    assert.ok(d.en && !VI.test(d.en) && /[.!]$/.test(d.en), k + ': English, ending with a full stop');
    assert.ok(d.vi && VI.test(d.vi), k + ': Vietnamese');
  }
});
test('every English word of a furniture description has a meaning in the dictionary of each case that has it', () => {
  const missing = {};
  for (const k in kinds) for (const id of kinds[k]) for (const w of st.unknownWords(TT.cases[id], TT.props[k].en)) missing[w] = k + ' (' + id + ')';
  assert.deepStrictEqual(missing, {});
});
test('furniture descriptions use only the English of Units 1–4, and say what is seen, never what it means', () => {
  const beyond = /\b(will|won't|could|was|were|has been|have been|going to|must|should|did|didn't)\b|'ll\b|\b\w+est\b/i;
  const ok = new Set(['forest', 'interest', 'nest', 'rest', 'west', 'chest']);
  for (const k in TT.props) {
    const en = TT.props[k].en;
    const m = beyond.exec(en);
    assert.ok(!m || ok.has(m[0].toLowerCase()), k + ': "' + en + '" uses ' + (m && m[0]));
    assert.doesNotMatch(TT.props[k].vi, /vậy là|nghĩa là|chứng tỏ/i, k);
  }
});
test('propText: a case may give its own words for a kind; otherwise the shared ones', () => {
  const C = fixture();
  assert.strictEqual(st.propText(C, 'desk'), TT.props.desk);
  C.propText = { desk: { name: 'Bàn cô Mai', en: 'It is a desk.', vi: 'Đó là một cái bàn.' } };
  assert.strictEqual(st.propText(C, 'desk').name, 'Bàn cô Mai');
  assert.strictEqual(st.propText(C, 'no_such_kind'), null);
});
test('propLabel: floors one walks on (rugs, paths) are not clicked; everything else is, by its name', () => {
  const C = fixture();
  assert.strictEqual(st.propLabel(C, { k: 'desk' }), TT.props.desk.name);
  assert.strictEqual(st.propLabel(C, { k: 'rug', flat: true }), null);
  assert.strictEqual(st.propLabel(C, { k: 'path', flat: true }), null);
  assert.strictEqual(st.propLabel(C, { k: 'window', flat: true }), TT.props.window.name, 'a window on the wall can be looked at');
  assert.strictEqual(st.propLabel(C, { k: 'no_such_kind' }), null);
});

// ---- furniture in the room: what a click finds -----------------------------------------------------
test('propTargets: the furniture of a room that can be clicked, with ids "~<index>", floors left out', () => {
  const room = { props: [{ k: 'desk', x: 5, y: 3, w: 2, h: 1 }, { k: 'rug', x: 10, y: 5, w: 4, h: 2, flat: true }, { k: 'window', x: 4, y: 0.5, w: 2, h: 0.7, flat: true }] };
  const C = fixture();
  const list = W.propTargets(room, p => st.propLabel(C, p));
  assert.deepStrictEqual(list.map(t => t.id), ['~0', '~2']);
  assert.deepStrictEqual([list[0].x, list[0].y, list[0].w, list[0].h, list[0].label], [5, 3, 2, 1, TT.props.desk.name]);
  assert.strictEqual(list[1].up, 0, 'flat: nothing rises above it');
  assert.deepStrictEqual(W.propTargets(room, () => null), [], 'level 0: no furniture is clicked');
});
test('pickAt: a person or a thing always wins over the furniture under or behind it', () => {
  const things = W.targets([{ id: 'cap', x: 5, y: 3.4, spot: 'chip' }]);
  const props = [{ id: '~0', x: 5, y: 3, w: 2, h: 1, up: 0.9 }];
  assert.strictEqual(W.pickAt(things, props, 5, 3.4), 'cap');
  assert.strictEqual(W.pickAt(things, props, 5.8, 2.8), '~0');
  assert.strictEqual(W.pickAt(things, props, 12, 6), null);
  assert.strictEqual(W.nearOf(things, props, 5, 4.2), 'cap', 'the E key: the thing first');
  assert.strictEqual(W.nearOf([], props, 5, 4.2), '~0', 'then the furniture');
});

// ---- thinking questions ----------------------------------------------------------------------------
test('thinking: a question flagged deduce is answered by the child alone from level 1; at level 0 it explains as before', () => {
  const ch = { id: 'q', type: 'mcq', deduce: true }, plain = { id: 'p', type: 'mcq' };
  assert.strictEqual(st.thinking(ch, ch, 0), false);
  assert.strictEqual(st.thinking(ch, ch, 1), true);
  assert.strictEqual(st.thinking(ch, ch, 2), true);
  assert.strictEqual(st.thinking(plain, plain, 1), false);
  const read = { id: 'r', type: 'read', qs: [{ id: 'r1' }, { id: 'r2', deduce: true }] };
  assert.strictEqual(st.thinking(read, read.qs[0], 1), false, 'one question of a reading task');
  assert.strictEqual(st.thinking(read, read.qs[1], 1), true);
});
test('lensHelps: from level 1 the magnifying glass never picks the culprit or the false statement, and stays out of thinking questions', () => {
  for (const type of ['mcq', 'read', 'order', 'fill', 'timeline', 'contra', 'accuse', 'write']) assert.strictEqual(st.lensHelps(type, false, 0), true, type + ' at level 0');
  assert.strictEqual(st.lensHelps('mcq', true, 0), true, 'level 0 as before');
  for (const lvl of [1, 2]) {
    assert.strictEqual(st.lensHelps('accuse', false, lvl), false);
    assert.strictEqual(st.lensHelps('contra', false, lvl), false);
    assert.strictEqual(st.lensHelps('mcq', true, lvl), false, 'a thinking question');
    assert.strictEqual(st.lensHelps('mcq', false, lvl), true, 'an English question: one wrong option goes');
    for (const type of ['order', 'fill', 'write', 'timeline']) assert.strictEqual(st.lensHelps(type, false, lvl), true, type);
  }
});
test('timelineView: the notes start open at level 0 and closed from level 1; noTimes hides the times of the slots from level 1', () => {
  const ch = { id: 't', type: 'timeline', items: [{ t: '4:30', en: 'A' }, { t: '4:45', en: 'B' }] };
  assert.deepStrictEqual(st.timelineView(ch, 0), { notesOpen: true, slots: ['4:30', '4:45'], noTimes: false });
  assert.deepStrictEqual(st.timelineView(ch, 1), { notesOpen: false, slots: ['4:30', '4:45'], noTimes: false });
  const no = Object.assign({ noTimes: true }, ch);
  assert.deepStrictEqual(st.timelineView(no, 0), { notesOpen: true, slots: ['4:30', '4:45'], noTimes: false }, 'level 0 as before');
  assert.deepStrictEqual(st.timelineView(no, 2), { notesOpen: false, slots: ['Thứ 1', 'Thứ 2'], noTimes: true });
});
