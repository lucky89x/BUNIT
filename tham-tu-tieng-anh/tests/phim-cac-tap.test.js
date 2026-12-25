// The later episodes of the film (phim/tap-03.js …): each keeps to its case and to the English of its unit.
// What an episode is and how it is timed is tested in phim.test.js; Episode 2 and the short films in
// phim-tap-02.test.js.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

// [episode, case, -ed words that are no past tense]
const EPISODES = [
  ['tap-03', 'teddy', ['red', 'closed', 'need', 'scared']],
  ['tap-04', 'recipe', ['red', 'closed', 'need']],
  ['tap-05', 'stone', ['red', 'closed', 'need', 'retired']],
  ['tap-06', 'tet', ['red', 'closed', 'need']],
  ['tap-07', 'film', ['red', 'closed', 'need']],
  ['tap-08', 'meeting', ['red', 'closed', 'need']],
].filter(e => fs.existsSync(path.join(__dirname, '..', 'phim', e[0] + '.js')));
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/core/opening.js', 'cases/tu-dien.js', 'cases/chung.js',
  ...EPISODES.flatMap(e => ['cases/' + e[1] + '/data.js', 'cases/' + e[1] + '/story.js']), 'phim/may-quay.js', ...EPISODES.map(e => 'phim/' + e[0] + '.js'));
const F = TT.filmCore;
const VIET = /[àáạảãâăèéẹẻẽêìíịỉĩòóọỏõôơùúụủũưỳýỵỷỹđ]/i;
// Grade 6, units 1 to 6: no past tense, no future with will, no present perfect.
const BEYOND = /\b(was|were|wasn't|weren't|did|didn't|will|won't|could|couldn't|went|took|had|saw|found|said|came|got|made|ran|fell|gave|going to)\b|\b\w+['’]ll\b|\b(have|has)\s+\w+ed\b/i;

for (const [id, caseId, fineEd] of EPISODES) {
  const film = TT.films[id], C = TT.cases[caseId], built = F.build(film);
  const cards = built.scenes.flatMap(s => s.marks.filter(m => m.kind === 'card' && m.card).map(m => ({ s, card: m.card })));

  test(id + ' uses only rooms, people, things, clues, papers and words of its case', () => {
    assert.strictEqual(film.case, caseId);
    for (const sc of built.scenes) {
      if (sc.room) assert.ok(C.rooms[sc.room], 'no room ' + sc.room);
      for (const who in sc.src.cast || {}) assert.ok(who === 'me' || who === 'culprit' || C.people[who], 'nobody called ' + who);
      for (const th of sc.src.hide || []) assert.ok(C.things[th] && C.things[th].room === sc.room, 'no thing ' + th + ' in ' + sc.room);
    }
    for (const { card } of cards) {
      if (card.kind === 'clue') assert.ok(C.clues[card.id], 'no clue ' + card.id);
      if (card.kind === 'doc') assert.ok(C.docs[card.id], 'no paper ' + card.id);
      if (card.kind === 'word') assert.ok(C.vocab[card.id], 'no word ' + card.id);
      if (card.kind === 'quiz') { assert.ok(card.opts[card.ok], 'the right answer must be one of the answers'); for (const o of card.opts) assert.ok(!o.who || C.people[o.who], 'nobody called ' + o.who); }
      if (card.who) assert.ok(card.who === 'me' || C.people[card.who], 'nobody called ' + card.who);
    }
    assert.ok(built.scenes.length >= 8 && built.length > 240, 'an episode is more than four minutes');
    for (const e of built.emotes) { const sc = built.scenes.find(s => e.t >= s.start && e.t < s.start + s.length); assert.ok(sc.src.cast[e.who], e.who + ' is not in the scene of the sign'); }
  });

  test(id + ' keeps to the English of its unit', () => {
    const lines = F.english(film);
    assert.ok(lines.length > 40);
    for (const s of lines) {
      assert.ok(!BEYOND.test(s), 'beyond the unit: ' + s);
      assert.ok(!VIET.test(s.replace(/café/gi, '')), 'Vietnamese in an English line: ' + s);     // café is an English word
      for (const w of s.toLowerCase().match(/\b[a-z]+ed\b/g) || []) assert.ok(fineEd.includes(w), 'a past form "' + w + '" in: ' + s);
    }
  });

  test(id + ' is heard in Vietnamese and read in English, and every speaker is somebody of the scene', () => {
    assert.strictEqual(film.speak, 'vi');
    for (const v of built.voices) {
      if (v.mute) continue;
      if (v.lang === 'en') { assert.ok(v.voice === 'line' && v.quiet, 'heard in English outside the English corner: ' + v.text); continue; }
      assert.ok(/\S/.test(v.text), 'nothing to say for: ' + v.en);
      if (!v.quiet) assert.ok(v.en && /[a-z]/i.test(v.en), 'no English on the picture for: ' + v.text);
      if (v.who) { const sc = built.scenes.find(s => v.t >= s.start && v.t < s.start + s.length); assert.ok(sc.src.cast[v.who], v.who + ' speaks but is not in the scene'); }
    }
  });

  test(id + ' lets the viewer guess before the truth is told, and names the next episode', () => {
    const guess = cards.find(c => c.card.kind === 'quiz' && c.card.opts.some(o => o.who === C.culprit));
    const truth = built.scenes.find(s => s.src.reveal);
    assert.ok(guess && truth && guess.s.index < truth.index, 'the guess with the culprit comes before the scene of the truth');
    assert.strictEqual(guess.card.opts[guess.card.ok].who, C.culprit);
    assert.ok(cards.some(c => c.card.kind === 'stamp') && cards.some(c => c.card.kind === 'title') && cards.some(c => c.card.kind === 'hook'));
    assert.strictEqual(cards[cards.length - 1].card.kind, 'next');
  });

  test(id + ' is cut into short films that are the whole episode', () => {
    const list = F.shorts(film, built);
    assert.ok(list.length >= 3 && list[0].a === 0);
    list.forEach((s, i) => {
      assert.ok(Math.abs(s.b - (list[i + 1] ? list[i + 1].a : built.length)) < 1e-9);
      assert.ok(s.length > 20 && s.length <= F.SHORT_MAX, 'short ' + s.n + ' lasts ' + s.length.toFixed(1));
      assert.ok(s.hook && s.name && s.name.length <= 60 && s.face && (s.cover == null || s.cover < s.length));
    });
  });
}
