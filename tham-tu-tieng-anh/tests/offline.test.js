// The game is graded entirely on the computer: nothing in it may talk to the internet.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const files = ['index.html'];
function walk(dir) {
  for (const f of fs.readdirSync(path.join(root, dir))) {
    const rel = path.join(dir, f);
    if (fs.statSync(path.join(root, rel)).isDirectory()) walk(rel);
    else if (/\.(js|css|html)$/.test(f)) files.push(rel);
  }
}
['js', 'cases', 'css'].forEach(walk);

test('no file of the game calls the network', () => {
  for (const f of files) {
    const text = fs.readFileSync(path.join(root, f), 'utf8').replace(/http:\/\/www\.w3\.org\/2000\/svg/g, '');
    assert.ok(!/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|https?:\/\//.test(text), f + ' must not reach the internet');
    assert.ok(!/apiKey|Gemini|googleapis/i.test(text), f + ' must not mention an AI service');
  }
  assert.ok(files.length > 15);
});
