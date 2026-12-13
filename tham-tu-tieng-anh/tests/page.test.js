// The game page must load every case that is in cases/: its data, story and pictures, in that order,
// after the shared cast and season files and before the picture list that reads the cases.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const cases = fs.readdirSync(path.join(root, 'cases')).filter(d => fs.existsSync(path.join(root, 'cases', d, 'story.js')));

function check(page) {
  const at = s => page.indexOf('<script src="' + s + '"></script>');
  const shared = ['cases/tu-dien.js', 'cases/chung.js', 'cases/mua-1.js'].map(f => [f, at(f)]);
  for (const [f, i] of shared) assert.ok(i > 0, f + ' is not loaded');
  const season = Math.max(...shared.map(s => s[1])), pics = at('js/art/pics.js');
  assert.ok(pics > 0, 'js/art/pics.js is not loaded');
  for (const id of cases) {
    const d = at('cases/' + id + '/data.js'), s = at('cases/' + id + '/story.js'), a = at('cases/' + id + '/art.js');
    assert.ok(d > 0, id + ': data.js is not loaded');
    assert.ok(d < s && s < a, id + ': data, story, art in that order');
    assert.ok(d > season && a < pics, id + ': in the wrong place');
  }
}

test('the page loads data, story and pictures of every written case, after the season and before js/art/pics.js', () => {
  assert.ok(cases.length >= 3);
  check(page);
});

test('the check notices a page without the season file, or with a case loaded before it', () => {
  const tag = f => '<script src="' + f + '"></script>';
  assert.throws(() => check(page.replace(tag('cases/mua-1.js'), '')), /mua-1/);
  const moved = page.replace(tag('cases/mua-1.js') + '\n', '').replace(tag('js/art/pics.js'), tag('cases/mua-1.js') + '\n' + tag('js/art/pics.js'));
  assert.throws(() => check(moved), /wrong place/);
});
