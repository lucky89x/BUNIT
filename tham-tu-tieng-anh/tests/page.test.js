// The game page must load every case that is in cases/: its data, story and pictures, in that order,
// after the shared cast and season files and before the picture list that reads the cases.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), at = s => page.indexOf('<script src="' + s + '"></script>');
const cases = fs.readdirSync(path.join(root, 'cases')).filter(d => fs.existsSync(path.join(root, 'cases', d, 'story.js')));

test('the page loads data, story and pictures of every written case, after the season and before js/art/pics.js', () => {
  assert.ok(cases.length >= 3);
  for (const id of cases) {
    const d = at('cases/' + id + '/data.js'), s = at('cases/' + id + '/story.js'), a = at('cases/' + id + '/art.js');
    assert.ok(d > 0, id + ': data.js is not loaded');
    assert.ok(d < s && s < a, id + ': data, story, art in that order');
    assert.ok(d > at('cases/mua-1.js') && a < at('js/art/pics.js'), id + ': in the wrong place');
  }
});
