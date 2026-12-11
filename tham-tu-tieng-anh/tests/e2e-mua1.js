// Plays every case of Season 1 that the main browser test does not play itself, one after another,
// from its film to its ending, in a real browser (tools/choi-thu.js), answering everything right.
// Run: npm run e2e:mua1   (or with ONLY=teddy,film to play only some)
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const root = path.join(__dirname, '..');
const inMain = ['pencil', 'bracelet', 'trophy'];
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const ids = fs.readdirSync(path.join(root, 'cases'))
  .filter(d => fs.existsSync(path.join(root, 'cases', d, 'story.js')) && !inMain.includes(d) && (!only || only.includes(d)));
const shots = fs.mkdtempSync(path.join(os.tmpdir(), 'mua1-'));
const failed = [];
for (const id of ids) {
  let out = '';
  try { out = execFileSync('node', [path.join(root, 'tools', 'choi-thu.js'), id, path.join(shots, id)], { encoding: 'utf8', timeout: 300000 }); }
  catch (e) { out = (e.stdout || '') + (e.stderr || '') + e.message; }
  const ok = /\nOK\s*$/.test(out) && /errors \[\]/.test(out);
  console.log((ok ? '  ✓ ' : '  ✗ ') + id + (ok ? '' : '\n' + out.split('\n').slice(-12).join('\n')));
  if (!ok) failed.push(id);
}
fs.rmSync(shots, { recursive: true, force: true });
if (failed.length) { console.error('FAILED: ' + failed.join(', ')); process.exit(1); }
console.log('MUA 1 OK (' + ids.length + ' cases)');
