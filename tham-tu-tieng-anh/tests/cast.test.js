// One person is the same person in every case: the same name, and drawn the same way. A look a case
// brings itself (LOOK.x = LOOK.x || {...}) is used only if no case loaded before it brought one, so two
// different looks for one id would make that person look different depending on the order of loading.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const caseDirs = fs.readdirSync(path.join(root, 'cases'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name);
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'cases/tu-dien.js', 'cases/chung.js',
  ...caseDirs.map(id => 'cases/' + id + '/data.js'));
const shared = Object.keys(require('vm').runInNewContext(fs.readFileSync(path.join(root, 'cases', 'chung.js'), 'utf8') + ';TT.cast.looks', {}));

test('a look a case brings itself is written the same way in every case, and never replaces a shared one', () => {
  const seen = {};
  for (const id of caseDirs) {
    const src = fs.readFileSync(path.join(root, 'cases', id, 'data.js'), 'utf8');
    for (const m of src.matchAll(/^\s*(?:LOOK|looks|TT\.cast\.looks)\.(\w+)\s*=\s*\S+\s*\|\|\s*(\{.*\});?\s*$/gm)) {
      const [, who, body] = m, norm = body.replace(/\s+/g, '');
      assert.ok(!shared.includes(who), id + ': the look “' + who + '” is already in cases/chung.js, so this one is never used');
      if (seen[who]) assert.strictEqual(norm, seen[who].norm, '“' + who + '” looks different in ' + seen[who].id + ' and ' + id);
      else seen[who] = { id, norm };
    }
  }
  assert.ok(Object.keys(seen).length >= 10);
});

test('a person who is in several cases has the same name in each', () => {
  const names = {};
  for (const C of Object.values(TT.cases)) for (const [who, p] of Object.entries(C.people || {})) {
    if (who === 'me') continue;
    if (names[who]) assert.strictEqual(p.name, names[who].name, '“' + who + '” is ' + names[who].name + ' in ' + names[who].id + ' but ' + p.name + ' in ' + C.id);
    else names[who] = { id: C.id, name: p.name };
  }
});

test('a person who is in several cases is drawn the same way in each', () => {
  const looks = {};
  for (const C of Object.values(TT.cases)) for (const [who, p] of Object.entries(C.people || {})) {
    if (who === 'me') continue;
    if (looks[who]) assert.deepStrictEqual(p.look, looks[who].look, '“' + who + '” looks different in ' + looks[who].id + ' and ' + C.id);
    else looks[who] = { id: C.id, look: p.look };
  }
});
