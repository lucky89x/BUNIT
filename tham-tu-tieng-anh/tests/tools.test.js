// The helper tools for writing cases must leave the game folder as they found it.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), path = require('path'), os = require('os');
const { spawnSync } = require('child_process');
const root = path.join(__dirname, '..');

test('tools/choi-thu.js removes its copy of the page even when the browser cannot start', () => {
  const id = 'zz_tools_test', temp = path.join(root, '.choi-thu-' + id + '.html');
  const shots = fs.mkdtempSync(path.join(os.tmpdir(), 'choi-thu-test-'));
  try {
    const r = spawnSync(process.execPath, [path.join(root, 'tools', 'choi-thu.js'), id, shots],
      { encoding: 'utf8', timeout: 60000, env: Object.assign({}, process.env, { PLAYWRIGHT_BROWSERS_PATH: path.join(shots, 'no-browsers-here') }) });
    assert.notStrictEqual(r.status, 0, 'it says the case could not be played');
    assert.ok(!fs.existsSync(temp), 'the copy of index.html is gone');
  } finally {
    fs.rmSync(temp, { force: true });
    fs.rmSync(shots, { recursive: true, force: true });
  }
});
