const test = require('node:test');
const assert = require('node:assert');

// A computer that has an English voice.
globalThis.speechSynthesis = { getVoices: () => [{ lang: 'en-GB', name: 'Test' }], cancel() {}, speak() {} };
const TT = require('./load')('js/core/audio.js');

test('with sound switched off nothing can be heard, even though a voice exists', () => {
  TT.audio.setMute(false);
  assert.strictEqual(TT.audio.canSpeak(), true);
  assert.strictEqual(TT.audio.canHear(), true);
  TT.audio.setMute(true);
  assert.strictEqual(TT.audio.canSpeak(), true);
  assert.strictEqual(TT.audio.canHear(), false);
  TT.audio.setMute(false);
});

test('background music plays only when it is switched on and the sound is not off', () => {
  TT.audio.setMute(false);
  TT.audio.setMusic(true);
  assert.strictEqual(TT.audio.wantsMusic(), true);
  TT.audio.setMute(true);
  assert.strictEqual(TT.audio.wantsMusic(), false, 'switching the sound off silences the music too');
  TT.audio.setMute(false);
  TT.audio.setMusic(false);
  assert.strictEqual(TT.audio.wantsMusic(), false);
});

test('the tune loops cleanly: every part fills the same whole number of bars', () => {
  const T = TT.audio.tune;
  const len = part => part.reduce((s, n) => s + n[1], 0);
  assert.ok(T.parts.length >= 2, 'a melody and a bass at least');
  const bars = len(T.parts[0]) / T.beatsPerBar;
  assert.ok(Number.isInteger(bars) && bars >= 4);
  for (const p of T.parts) assert.strictEqual(len(p), bars * T.beatsPerBar);
  for (const p of T.parts) for (const [note] of p) assert.ok(note === null || (note >= 36 && note <= 84), 'a playable note: ' + note);
});

test('music never starts in a place without sound (no AudioContext): nothing breaks', () => {
  TT.audio.setMusic(true);
  assert.doesNotThrow(() => TT.audio.startMusic());
  assert.doesNotThrow(() => TT.audio.step());
  TT.audio.stopMusic();
});
