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
