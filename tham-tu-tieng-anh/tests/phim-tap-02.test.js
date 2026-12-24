// Episode 2 of the film (phim/tap-02.js), and an episode cut into short upright films (shorts in phim/may-quay.js).
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/core/opening.js', 'cases/tu-dien.js', 'cases/chung.js',
  'cases/pencil/data.js', 'cases/pencil/story.js', 'cases/bracelet/data.js', 'cases/bracelet/story.js', 'phim/may-quay.js', 'phim/tap-01.js', 'phim/tap-02.js');
const F = TT.filmCore;
const film = TT.films['tap-02'], C = TT.cases.bracelet, built = F.build(film);

test('Episode 2 uses only rooms, people, things, clues, papers and words of its case', () => {
  for (const sc of built.scenes) {
    if (sc.room) assert.ok(C.rooms[sc.room], 'no room ' + sc.room);
    for (const id in sc.src.cast || {}) assert.ok(id === 'me' || id === 'culprit' || C.people[id], 'nobody called ' + id);
    for (const id of sc.src.hide || []) assert.ok(C.things[id] && C.things[id].room === sc.room, 'no thing ' + id + ' in ' + sc.room);
    for (const m of sc.marks) {
      if (m.kind !== 'card' || !m.card) continue;
      if (m.card.kind === 'clue') assert.ok(C.clues[m.card.id], 'no clue ' + m.card.id);
      if (m.card.kind === 'doc') assert.ok(C.docs[m.card.id], 'no paper ' + m.card.id);
      if (m.card.kind === 'word') assert.ok(C.vocab[m.card.id], 'no word ' + m.card.id);
      if (m.card.kind === 'quiz') assert.ok(m.card.opts[m.card.ok], 'the right answer of a guess must be one of its answers');
    }
  }
  assert.ok(built.scenes.length >= 8 && built.length > 240, 'an episode is more than four minutes');
  const names = new Set(['calm', 'march', 'tense', 'soft', 'off']);
  for (const m of built.music) assert.ok(names.has(m.name), 'no music called ' + m.name);
  for (const e of built.emotes) { const sc = built.scenes.find(s => e.t >= s.start && e.t < s.start + s.length); assert.ok(sc.src.cast[e.who], e.who + ' is not in the scene of the sign'); }
});

test('Episode 2 keeps to the English of Unit 2: the present simple', () => {
  const lines = F.english(film);
  assert.ok(lines.length > 40);
  const beyond = /\b(was|were|wasn't|weren't|did|didn't|will|won't|could|couldn't|went|took|had|saw|found|said|came|got|made|going to)\b|\b\w+'ll\b|\b(have|has)\s+\w+ed\b/i;
  const FINE_ED = new Set(['red', 'closed', 'need', 'locked', 'bed', 'worried']);   // the locked room, "The case is closed.", a worried grandma
  for (const s of lines) {
    assert.ok(!beyond.test(s), 'beyond Unit 2: ' + s);
    for (const w of s.toLowerCase().match(/\b[a-z]+ed\b/g) || []) assert.ok(FINE_ED.has(w), 'a past form "' + w + '" in: ' + s);
  }
});

test('Episode 2 is heard in Vietnamese and read in English; the cat only meows; the culprit stays a shadow until the end', () => {
  assert.strictEqual(film.speak, 'vi');
  for (const v of built.voices) {
    if (v.mute) { assert.strictEqual(v.voice, 'muop'); assert.strictEqual(v.key, null); assert.ok(v.known && v.dur > 1); continue; }
    if (v.lang === 'en') { assert.ok(v.voice === 'line' && v.quiet, 'heard in English outside the English corner: ' + v.text); continue; }
    assert.ok(/\S/.test(v.text), 'nothing to say for: ' + v.en);
    if (!v.quiet) assert.ok(v.en && /[a-z]/i.test(v.en) && !/[àáạảãâăèéẹẻẽêìíịỉĩòóọỏõôơùúụủũưỳýỵỷỹđ]/i.test(v.en), 'no English on the picture for: ' + v.text);
  }
  assert.ok(built.voices.some(v => v.mute === 'meow'));
  const withCulprit = built.scenes.filter(s => s.src.cast && s.src.cast.culprit);
  assert.strictEqual(withCulprit.length, 2);
  assert.ok(!withCulprit[0].src.reveal && withCulprit[1].src.reveal, 'the cat is shown only when the truth is told');
  assert.strictEqual(withCulprit[0].src.cast.culprit.shadow, 'big', 'before that it is no person: only a shadow');
  const guess = built.scenes.findIndex(s => s.marks.some(m => m.kind === 'card' && m.card && m.card.kind === 'quiz' && m.card.opts.some(o => o.who === C.culprit)));
  assert.ok(guess >= 0 && guess < withCulprit[1].index);
  // the cat itself walks about only after the guess: before it, it sleeps as a thing of the room
  for (const s of built.scenes) if (s.src.cast && s.src.cast.muop) assert.ok(s.index > guess && s.src.hide.includes('b_cat'));
});

test('the short films of an episode are the whole episode, in order, each short enough', () => {
  for (const id of ['tap-01', 'tap-02']) {
    const f = TT.films[id], b = F.build(f), list = F.shorts(f, b);
    assert.ok(list.length >= 3, id);
    assert.strictEqual(list[0].a, 0);
    list.forEach((s, i) => {
      assert.strictEqual(s.n, i + 1); assert.strictEqual(s.of, list.length);
      assert.ok(Math.abs(s.b - (list[i + 1] ? list[i + 1].a : b.length)) < 1e-9, 'a gap after short ' + s.n);
      assert.ok(s.length > 20 && s.length <= F.SHORT_MAX, id + ' short ' + s.n + ' lasts ' + s.length.toFixed(1));
      assert.ok(s.hook && s.name && s.name.length <= 70 && s.face, 'short ' + s.n + ' needs its words and a face');
      assert.ok(s.cover == null || s.cover < s.length);
      // its lines are inside it, one after the other, and each has words to show
      let t = 0;
      for (const l of s.lines) { assert.ok(l.a >= t - 1e-6 && l.b > l.a && l.b <= s.length + 1e-6, 'a line out of place in short ' + s.n); t = l.b; assert.ok(l.en || l.vi); }
    });
    const said = b.voices.length, shown = list.reduce((n, s) => n + s.lines.length, 0);
    assert.ok(shown >= said, 'every line is in some short');
  }
});

test('a long line is shown a sentence at a time, but a title like Ms. is no end of a sentence', () => {
  const f = { id: 'x', case: 'pencil', speak: 'vi', shorts: [{ from: 1, hook: 'a', name: 'b', face: ['lan', 'happy'] }],
    scenes: [{ room: 'class6a', in: 0, out: 0, cast: { lan: { x: 2, y: 5, dir: 'down' } }, steps: [
      ['say', 'lan', 'It is red. It has a cat sticker.', 'Nó màu đỏ. Trên đó có hình dán con mèo.'],
      ['nar', 'Cô Mai gọi An.', 'Ms. Mai calls An.'],
    ] }] };
  const [s] = F.shorts(f, F.build(f));
  assert.deepStrictEqual(s.lines.map(l => l.en), ['It is red.', 'It has a cat sticker.', 'Ms. Mai calls An.']);
  assert.deepStrictEqual(s.lines.map(l => l.vi), ['Nó màu đỏ.', 'Trên đó có hình dán con mèo.', 'Cô Mai gọi An.']);
  assert.ok(s.lines[1].b - s.lines[1].a > s.lines[0].b - s.lines[0].a, 'the longer sentence stays longer');
});
