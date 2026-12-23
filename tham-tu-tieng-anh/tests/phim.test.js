// The film: the clock of an episode (phim/may-quay.js) and the script of Episode 1 (phim/tap-01.js).
const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/core/opening.js', 'cases/tu-dien.js', 'cases/chung.js',
  'cases/pencil/data.js', 'cases/pencil/story.js', 'phim/may-quay.js', 'phim/tap-01.js');
const F = TT.filmCore;
const near = (a, b, what) => assert.ok(Math.abs(a - b) < 1e-6, (what || '') + ' ' + a + ' is not ' + b);

// A film of two short scenes, to count seconds by hand.
const small = () => ({
  id: 'small', case: 'pencil',
  scenes: [
    { room: 'class6a', cam: { x: 5, y: 4, w: 16 }, in: 0, out: 0, cast: { lan: { x: 2, y: 5, dir: 'down' }, me: { x: 6, y: 5, dir: 'left' } },
      steps: [
        ['say', 'lan', 'It is red.', 'Nó màu đỏ.'],
        ['cam', { x: 9, y: 4, w: 8 }, 2],
        ['card', { kind: 'note', text: 'a' }],
        ['nar', 'Một câu dẫn.'],
        ['card', null],
        ['walk', 'lan', [[4, 5]], 2],
        ['cam', ['lan', 'me', 10], 0],
        ['wait', 1],
      ] },
    { room: null, steps: [['line', 'The end.', 'Hết.'], ['sfx', 'ok']] },
  ],
});

test('a spoken line lasts as long as its sound, plus a breath', () => {
  const film = small(), keyOf = (v, t) => F.key(v, t);
  const heard = { [keyOf('lan', 'It is red.')]: 1.5, [keyOf('nar', 'Một câu dẫn.')]: 2 };
  const b = F.build(film, heard);
  const [say, nar, line] = b.voices;
  near(say.t, 0, 'say starts at'); near(say.sound, 1.5); assert.ok(say.known);
  near(nar.t, 1.5 + F.GAP, 'the narrator starts at');
  // the walk: 2 tiles at 2 tiles a second, then a wait of one second
  near(b.scenes[0].length, 1.5 + F.GAP + 2 + F.GAP + 1 + 1, 'scene 1 lasts');
  near(line.t, b.scenes[0].length, 'scene 2 starts with its line at');
  assert.ok(!line.known, 'a line without a sound file is guessed');
  near(line.sound, F.guess('en', 'The end.'));
  near(b.length, b.scenes[0].length + b.scenes[1].length);
  assert.deepStrictEqual(b.sounds.map(s => s.name), ['ok']);
  assert.deepStrictEqual(b.walks.map(w => [w.who, w.dur]), [['lan', 1]]);
});

test('the name of a sound file depends on the voice and the words, and on nothing else', () => {
  assert.strictEqual(F.key('lan', 'It is red.'), F.key('lan', 'It is red.'));
  assert.notStrictEqual(F.key('lan', 'It is red.'), F.key('mai', 'It is red.'));
  assert.notStrictEqual(F.key('lan', 'It is red.'), F.key('lan', 'It is red!'));
  assert.match(F.key('nar', 'Sáng thứ Hai'), /^[0-9a-f]{16}$/);
});

test('at a moment: who speaks, where the camera is, which card shows', () => {
  const heard = { [F.key('lan', 'It is red.')]: 1.5, [F.key('nar', 'Một câu dẫn.')]: 2 };
  const b = F.build(small(), heard), gap = F.GAP;
  let s = F.at(b, 0.75);
  assert.strictEqual(s.speech.who, 'lan'); near(s.speech.p, 0.5, 'half of the line is said:');
  assert.deepStrictEqual(s.cam, { x: 5, y: 4, w: 16 });
  assert.strictEqual(s.card, null);
  // the camera glides for two seconds from the end of Lan's line; the card shows while the narrator speaks
  s = F.at(b, 1.5 + gap + 1);
  assert.strictEqual(s.speech.kind, 'nar');
  near(s.cam.x, 7, 'half way, the camera is at x'); near(s.cam.w, 12);
  assert.strictEqual(s.card.card.text, 'a');
  s = F.at(b, 1.5 + gap + 2 + gap + 0.5);
  assert.strictEqual(s.card, null, 'the card is taken away');
  assert.strictEqual(s.speech, null);
  near(s.frame.actors.find(a => a.id === 'lan').x, 3, 'Lan is half way:');
  // a camera aimed at people looks at the middle of them, where they stand by then
  s = F.at(b, b.scenes[0].length - 0.5);
  near(s.cam.x, 5); assert.strictEqual(s.cam.w, 10);
  // the second scene has no room, and the same moment always gives the same answer
  s = F.at(b, b.scenes[0].length + 0.2);
  assert.strictEqual(s.scene.room, null); assert.strictEqual(s.speech.kind, 'line');
  assert.deepStrictEqual(JSON.stringify(F.at(b, 3.21).frame), JSON.stringify(F.at(b, 3.21).frame));
});

test('a script that names somebody who is not in the scene is refused', () => {
  const film = small();
  film.scenes[0].steps.push(['say', 'minh', 'Hi!', 'Chào!']);
  assert.throws(() => F.build(film), /scene 1: say: minh is not in this scene/);
  const film2 = small();
  film2.scenes[0].steps.push(['cam', 'nam', 1]);
  assert.throws(() => F.build(film2), /nobody called nam/);
});

test('a film that speaks Vietnamese: every voice reads the Vietnamese, the English stays for the picture', () => {
  const film = small();
  film.speak = 'vi';
  film.scenes[0].steps.splice(3, 1, ['nar', 'Một câu dẫn.', 'A line of the story.']);
  film.scenes[1].steps.push(['line', 'pencil case', '', { quiet: true, speak: 'en' }]);
  const b = F.build(film), [say, nar, line, word] = b.voices;
  assert.deepStrictEqual([say.voice, say.lang, say.text, say.en], ['lan', 'vi', 'Nó màu đỏ.', 'It is red.']);
  assert.deepStrictEqual([nar.voice, nar.text, nar.en], ['nar', 'Một câu dẫn.', 'A line of the story.']);
  // a caption is read by the narrator, in Vietnamese; only a word of the English corner is heard in English
  assert.deepStrictEqual([line.voice, line.lang, line.text, line.en], ['nar', 'vi', 'Hết.', 'The end.']);
  assert.deepStrictEqual([word.voice, word.lang, word.text, word.quiet], ['line', 'en', 'pencil case', true]);
  assert.deepStrictEqual(F.english(film), ['It is red.', 'A line of the story.', 'The end.', 'pencil case']);
  // a short Vietnamese voice does not take the English away before it can be read
  const quick = F.build(film, { [F.key('lan', 'Nó màu đỏ.')]: 0.5 });
  near(quick.voices[1].t, 0.7 + 3 * 0.3, 'three English words stay for');
  // the same script in a film that speaks English: people speak English, the narrator Vietnamese
  film.speak = 'en';
  assert.deepStrictEqual(F.build(film).voices.map(v => v.voice + ':' + v.lang), ['lan:en', 'nar:vi', 'line:en', 'line:en']);
});

test('a walker gathers speed, goes round the corner, slows down, and is where the opening film puts them at the end', () => {
  const mark = { who: 'lan', from: [2, 5], path: [[6, 5], [6, 8]], dur: 3.5 };
  const at = t => F.walkAt(mark, t);
  near(at(0).x, 2, 'starts at'); near(at(3.5).x, 6, 'ends at x'); near(at(3.5).y, 8, 'ends at y');
  // slow at both ends, at speed in between
  assert.ok(at(0.2).far < 0.2 * (at(1.7).far - at(1.5).far) / 0.2, 'no faster at the start than in the middle');
  assert.ok(at(0.1).speed < 0.5 && at(1.5).speed === 1 && at(3.45).speed < 0.3);
  // never leaves the corner's square, never stands on the corner itself, and turns through the diagonal
  let onCorner = false, diagonal = false, last = -1;
  for (let t = 0; t <= 3.5; t += 0.01) {
    const w = at(t);
    assert.ok(w.x >= 2 - 1e-9 && w.x <= 6 + 1e-9 && w.y >= 5 - 1e-9 && w.y <= 8 + 1e-9);
    assert.ok(w.far >= last - 1e-9, 'never goes back'); last = w.far;
    if (Math.hypot(w.x - 6, w.y - 5) < 0.05) onCorner = true;
    if (w.dir === 'down-right') diagonal = true;
  }
  assert.ok(!onCorner && diagonal);
  // a foot lands again and again, evenly once at speed, and once more to stop
  const steps = F.footfalls(mark), gaps = steps.slice(2, -2).map((s, i) => s.t - steps[i + 1].t);
  assert.ok(steps.length >= 6 && steps[steps.length - 1].last);
  assert.ok(Math.max(...gaps) - Math.min(...gaps) < 0.03, 'an even step: ' + gaps.map(g => g.toFixed(2)).join(' '));
  assert.ok(steps.every((s, i) => !i || s.foot !== steps[i - 1].foot), 'left, right, left');
  // in the film: the walker of the small episode is moved by the film's walk while it lasts
  const b = F.build(small()), w = b.walks[0], lan = t => F.at(b, t).frame.actors.find(a => a.id === 'lan');
  const before = lan(w.t - 0.01).x, mid = lan(w.t + w.dur / 2);
  assert.ok(mid.moving && mid.pace > 0 && Math.min(before, 4) < mid.x && mid.x < Math.max(before, 4));
  near(lan(w.t + w.dur + 0.01).x, 4, 'after the walk');
  assert.ok(!lan(w.t + w.dur + 0.01).moving);
});

// ---- Episode 1 ------------------------------------------------------------------------------------------
const film = TT.films['tap-01'], C = TT.cases.pencil, built = F.build(film);

test('Episode 1 uses only rooms, people, clues, papers and words of its case', () => {
  for (const sc of built.scenes) {
    if (sc.room) assert.ok(C.rooms[sc.room], 'no room ' + sc.room);
    for (const id in sc.src.cast || {}) assert.ok(id === 'me' || id === 'culprit' || C.people[id], 'nobody called ' + id);
    for (const m of sc.marks) {
      if (m.kind !== 'card' || !m.card) continue;
      if (m.card.kind === 'clue') assert.ok(C.clues[m.card.id], 'no clue ' + m.card.id);
      if (m.card.kind === 'doc') assert.ok(C.docs[m.card.id], 'no paper ' + m.card.id);
      if (m.card.kind === 'word') assert.ok(C.vocab[m.card.id], 'no word ' + m.card.id);
      if (m.card.kind === 'quiz') assert.ok(m.card.opts[m.card.ok], 'the right answer of a guess must be one of its answers');
    }
  }
  assert.ok(built.scenes.length >= 8 && built.length > 240, 'an episode is more than four minutes');
});

test('Episode 1 keeps to the English of Unit 1: the present simple', () => {
  const lines = F.english(film);
  assert.ok(lines.length > 40);
  const beyond = /\b(was|were|wasn't|weren't|did|didn't|will|won't|could|couldn't|went|took|had|saw|found|said|came|got|made|going to)\b|\b\w+'ll\b|\b(have|has)\s+\w+ed\b/i;
  const FINE_ED = new Set(['red', 'closed', 'need', 'locked']); // "The case is closed." and the locked room are the game's own words
  for (const s of lines) {
    assert.ok(!beyond.test(s), 'beyond Unit 1: ' + s);
    for (const w of s.toLowerCase().match(/\b[a-z]+ed\b/g) || []) assert.ok(FINE_ED.has(w), 'a past form "' + w + '" in: ' + s);
  }
});

test('Episode 1 is heard in Vietnamese and read in English, and the culprit stays a shadow until the end', () => {
  assert.strictEqual(film.speak, 'vi');
  for (const v of built.voices) {
    // only the words and examples of the English corner are heard in English, and they are on a card already
    if (v.lang === 'en') { assert.ok(v.voice === 'line' && v.quiet, 'heard in English outside the English corner: ' + v.text); continue; }
    assert.ok(/\S/.test(v.text), 'nothing to say for: ' + v.en);
    if (!v.quiet) assert.ok(v.en && /[a-z]/i.test(v.en) && !/[àáạảãâăèéẹẻẽêìíịỉĩòóọỏõôơùúụủũưỳýỵỷỹđ]/i.test(v.en), 'no English on the picture for: ' + v.text);
  }
  const withCulprit = built.scenes.filter(s => s.src.cast && s.src.cast.culprit);
  assert.strictEqual(withCulprit.length, 2);
  assert.ok(!withCulprit[0].src.reveal && withCulprit[1].src.reveal, 'the face is shown only when the truth is told');
  // the truth is told after the viewer has been asked to guess
  const guess = built.scenes.findIndex(s => s.marks.some(m => m.kind === 'card' && m.card && m.card.kind === 'quiz' && m.card.opts.some(o => o.who === C.culprit)));
  assert.ok(guess >= 0 && guess < withCulprit[1].index);
});

test('the camera leans towards whoever speaks, comes closer, and lets go when the line is over', () => {
  const heard = { [F.key('lan', 'It is red.')]: 3, [F.key('nar', 'Một câu dẫn.')]: 2 };
  const b = F.build(small(), heard);
  // before a word is said the picture is the camera of the script
  assert.deepStrictEqual(F.at(b, 0).shot, F.at(b, 0).cam);
  // well into Lan's line: nearer to Lan (who stands left of the middle), and closer, but the script's camera is untouched
  const s = F.at(b, 2);
  assert.deepStrictEqual(s.cam, { x: 5, y: 4, w: 16 });
  assert.ok(s.shot.x < s.cam.x && s.shot.x > 2, 'leans to the speaker: ' + s.shot.x);
  assert.ok(s.shot.w < s.cam.w && s.shot.w > s.cam.w * 0.8, 'a little closer: ' + s.shot.w);
  // it never jumps: what it adds to the script's camera changes little from one thirtieth of a second to the next
  const added = t => { const q = F.at(b, t); return [q.shot.x - q.cam.x, q.shot.w / q.cam.w]; };
  let before = added(0);
  for (let t = 1 / 30; t < b.scenes[0].length; t += 1 / 30) {
    const now = added(t);
    assert.ok(Math.abs(now[0] - before[0]) < 0.1 && Math.abs(now[1] - before[1]) < 0.02, 'the camera jumps at ' + t.toFixed(2));
    before = now;
  }
  // a scene of cards has no camera to move
  const last = F.at(b, b.length - 0.1);
  assert.deepStrictEqual(last.shot, last.cam);
});

test('a wipe covers the cut between two scenes, and nothing fades to black there', () => {
  const film = small();
  film.scenes[1].via = 'wipe';
  const b = F.build(film), cut = b.scenes[1].start;
  assert.deepStrictEqual(b.wipes.map(w => w.t), [cut]);
  near(b.wipes[0].from, cut - F.WIPE[0]); near(b.wipes[0].to, cut + F.WIPE[1]);
  assert.strictEqual(F.at(b, cut - 1).wipe, null);
  const a = F.at(b, cut - 0.1), c = F.at(b, cut + 0.1);
  assert.ok(a.wipe && c.wipe && a.wipe.p < c.wipe.p, 'the bands move on');
  assert.strictEqual(a.scene.index, 0); assert.strictEqual(c.scene.index, 1);
  assert.strictEqual(a.fade, 0); assert.strictEqual(c.fade, 0);
  // without the wipe the second scene comes out of black
  assert.ok(F.at(F.build(small()), cut + 0.1).fade > 0);
});

test('a walker gathers before setting off and sinks a little on stopping', () => {
  const heard = { [F.key('lan', 'It is red.')]: 1.5, [F.key('nar', 'Một câu dẫn.')]: 2 };
  const b = F.build(small(), heard), w = b.walks[0], lan = t => F.at(b, t).frame.actors.find(a => a.id === 'lan');
  assert.ok(lan(w.t - 0.05).ready > 0, 'ready just before the walk');
  assert.ok(lan(w.t + w.dur / 2).moving && lan(w.t + w.dur / 2).ready == null && lan(w.t + w.dur / 2).settle == null);
  const after = lan(w.t + w.dur + 0.1);
  assert.ok(!after.moving && after.settle > 0 && after.settle < 1, 'settling just after it');
  assert.ok(lan(w.t + w.dur + 0.6).settle == null);
});

test('Episode 1 opens on a picture, with its question, and changes place behind a wipe', () => {
  const first = F.at(built, 0);
  assert.strictEqual(first.fade, 0, 'the first picture is not black');
  assert.ok(first.card && first.card.card.kind === 'hook' && /\?$/.test(first.card.card.text));
  assert.ok(first.cam.w < 9, 'it opens close on the pencil case');
  assert.ok(built.wipes.length >= 6);
  // every piece of music the script asks for has a recording (tools/phim/long-tieng.js: BEDS)
  for (const m of built.music) assert.ok(['calm', 'march', 'tense', 'soft', 'off'].includes(m.name), 'no music called ' + m.name);
  // signs over heads only for people who are in the scene
  for (const e of built.emotes) assert.ok(built.scenes.some(s => e.t >= s.start && e.t < s.start + s.length && s.src.cast && s.src.cast[e.who]), 'a sign for nobody: ' + e.who);
});
