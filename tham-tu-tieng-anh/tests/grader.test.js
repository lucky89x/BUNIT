const test = require('node:test');
const assert = require('node:assert');
const TT = require('./load')('js/core/util.js', 'js/core/grader.js');
const g = TT.grader;

test('normalize ignores case, punctuation and number spelling', () => {
  assert.strictEqual(g.normalize("Where WERE you at five o'clock?"), g.normalize('where were you at 5 oclock'));
});
test('normalize treats contractions as their long forms', () => {
  assert.strictEqual(g.normalize("I don't know"), g.normalize('I do not know'));
  assert.strictEqual(g.normalize("He wasn't there"), g.normalize('He was not there'));
  assert.strictEqual(g.normalize("I'm sorry"), g.normalize('I am sorry'));
  assert.strictEqual(g.normalize('You mustn’t touch it'), g.normalize("You must not touch it"));
});
test('normalize treats p.m. and pm alike', () => {
  assert.strictEqual(g.normalize('at 5 p.m.'), g.normalize('at 5 pm'));
});
test('expand produces every alternative', () => {
  const out = g.expand('Where {were|was} you{ today|}?');
  assert.strictEqual(out.length, 4);
  assert.ok(out.includes('Where were you?'));
  assert.ok(out.includes('Where was you today?'));
});
test('matches accepts spacing and case differences', () => {
  assert.strictEqual(g.matches('  nam broke the trophy ', ['Nam broke the trophy.']), true);
});
test('matches rejects a different verb form', () => {
  assert.strictEqual(g.matches('Nam break the trophy', ['Nam broke the trophy.']), false);
});
test('matches understands patterns in the accepted list', () => {
  assert.strictEqual(g.matches('Where were you at 5 p.m.?', ["Where were you at five {o'clock|p.m.|}?"]), true);
});
test('matches rejects empty input', () => {
  assert.strictEqual(g.matches('   ', ['Yes.']), false);
});
test('hasVietnameseMarks spots text garbled by a Vietnamese input method', () => {
  assert.strictEqual(g.hasVietnameseMarks('bôk'), true);
  assert.strictEqual(g.hasVietnameseMarks('đoor'), true);
  assert.strictEqual(g.hasVietnameseMarks('book'), false);
});

test('sameOrder accepts any listed word order, whatever the capitals', () => {
  const ok = ['She is wearing sandals today.', 'Today she is wearing sandals.'];
  assert.strictEqual(g.sameOrder(['she', 'is', 'wearing', 'sandals', 'today'], ok), true);
  assert.strictEqual(g.sameOrder(['today', 'she', 'is', 'wearing', 'sandals'], ok), true);
  assert.strictEqual(g.sameOrder(['she', 'wearing', 'is', 'sandals', 'today'], ok), false);
  assert.strictEqual(g.sameOrder(['she', 'is', 'wearing', 'sandals'], ok), false);
});

// ---- free-written sentences are graded on the computer: what is wrong is named ------------------------
const where = ["Where were you at {five|5}{ o'clock| p.m.|}?"];
test('diagnose: a missing apostrophe is named', () => {
  const d = g.diagnose('Minh wasnt in the gym', ["Minh {wasn't|was not} in the gym."]);
  assert.strictEqual(d.kind, 'apostrophe');
  assert.match(d.hint, /wasn't/);
});
test('diagnose: one misspelt word is pointed at, without giving the answer', () => {
  const d = g.diagnose('Where where you at five oclock?', where);
  assert.strictEqual(d.kind, 'spelling');
  assert.match(d.hint, /“where”/);
  assert.match(d.hint, /thứ 2/);
  assert.ok(!/were/.test(d.hint.replace(/where/g, '')), 'the right word is not given away');
});
test('diagnose: right words in the wrong order', () => {
  assert.strictEqual(g.diagnose('Where you were at 5?', where).kind, 'order');
});
test('diagnose: a missing word, and where it is missing', () => {
  const d = g.diagnose('Where you at five?', where);
  assert.strictEqual(d.kind, 'missing');
  assert.match(d.hint, /sau từ “Where”/);   // shown as the player typed it
  assert.strictEqual(g.diagnose('were you at five?', where).kind, 'missing');
  assert.match(g.diagnose('were you at five?', where).hint, /đầu câu/);
});
test('diagnose: a word too many', () => {
  const d = g.diagnose('Where were you at at five?', where);
  assert.strictEqual(d.kind, 'extra');
  assert.match(d.hint, /“at”/);
});
test('diagnose: something else entirely gets the way the sentence starts', () => {
  const d = g.diagnose('I like football', where);
  assert.strictEqual(d.kind, 'far');
  assert.match(d.hint, /“Where were/);
});
test('diagnose compares with the closest accepted sentence', () => {
  const d = g.diagnose('Was there anybody in the libary at 5?', ["Was {anybody|anyone} in the library at {five|5}?", "Was there {anybody|anyone} in the library at {five|5}?"]);
  assert.strictEqual(d.kind, 'spelling');
  assert.match(d.hint, /“libary”/);
});
test('diagnose: a misspelt word with an apostrophe stays one word and is shown as typed', () => {
  const d = g.diagnose("Where were you at five o'clocx?", where);
  assert.strictEqual(d.kind, 'spelling');
  assert.match(d.hint, /thứ 6/);
  assert.match(d.hint, /“o'clocx”/);
});

test('the words that differ between answer choices are found, so they can be underlined', () => {
  const d = g.diffWords(['Who has the key?', 'Who have the key?', 'Who is have the key?']);
  assert.deepStrictEqual(d.map(s => [...s].sort()), [['has'], ['have'], ['have', 'is']]);
  const be = g.diffWords(['The trophy was in the cabinet.', 'The trophy were in the cabinet.', 'The trophy is in the cabinet.']);
  assert.deepStrictEqual(be.map(s => [...s]), [['was'], ['were'], ['is']]);
});

test('choices with nothing in common, or only reordered, get no underlining', () => {
  assert.ok(g.diffWords(['was', 'were', 'is']).every(s => s.size === 0), 'one word each: nothing to compare');
  assert.ok(g.diffWords(['Who has the key?', 'Who the key has?']).every(s => s.size === 0));
  assert.ok(g.diffWords(['I like cats very much.', 'She went home early today.']).every(s => s.size === 0));
});
test('contractions count as their long forms whatever apostrophe the keyboard types', () => {
  const ok = ['This is not my pencil case.'];
  for (const s of ["This isn't my pencil case", 'This isn’t my pencil case', 'This isnʼt my pencil case', 'This isn′t my pencil case', 'This isn＇t my pencil case', 'This isn´t my pencil case'])
    assert.ok(g.matches(s, ok), s);
  assert.ok(g.matches("This isn't my pencil case.", ["This isn't my pencil case."]));
  assert.ok(g.matches('This is not my pencil case', ["This isn't my pencil case."]));
  assert.ok(g.matches("Let's go to the library.", ['Let us go to the library.']));
  assert.ok(g.matches("There's a cat.", ['There is a cat.']));
  assert.ok(!g.matches("Minh's bag is red.", ['Minh is bag is red.']), "a name's 's is not 'is'");
});
test('diagnose: a missing apostrophe does not count as a wrong try', () => {
  const d = g.diagnose('This isnt my pencil case', ['This is not my pencil case.']);
  assert.strictEqual(d.kind, 'apostrophe');
  assert.strictEqual(d.soft, true);
  assert.match(d.hint, /isn’t|isn't/);
});
test('"can not", "cannot" and "can\'t" are the same', () => {
  assert.ok(g.matches('I can not find it.', ["I can't find it."]));
  assert.ok(g.matches('I cannot find it.', ['I can not find it.']));
});
