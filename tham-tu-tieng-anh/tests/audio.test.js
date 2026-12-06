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

test('voices are told apart as a man or a woman by their names', () => {
  const sex = TT.audio.sexOf;
  assert.strictEqual(sex({ name: 'Microsoft David - English (United States)' }), 'm');
  assert.strictEqual(sex({ name: 'Microsoft Zira - English (United States)' }), 'f');
  assert.strictEqual(sex({ name: 'Google UK English Female' }), 'f');
  assert.strictEqual(sex({ name: 'Google UK English Male' }), 'm');
  assert.strictEqual(sex({ name: 'Microsoft Hazel - English (Great Britain)' }), 'f');
  assert.strictEqual(sex({ name: 'Microsoft George - English (United Kingdom)' }), 'm');
  assert.strictEqual(sex({ name: 'Samantha' }), 'f');
  assert.strictEqual(sex({ name: 'Daniel' }), 'm');
  assert.strictEqual(sex({ name: 'Google US English' }), null, 'unknown');
});

test('a man and a woman get different voices; with one voice only, the pitch tells them apart', () => {
  const both = TT.audio.castVoices([
    { lang: 'en-US', name: 'Microsoft Zira - English (United States)' },
    { lang: 'en-US', name: 'Microsoft David - English (United States)' },
    { lang: 'vi-VN', name: 'Microsoft An' },
  ]);
  assert.strictEqual(both.m.name, 'Microsoft David - English (United States)');
  assert.strictEqual(both.f.name, 'Microsoft Zira - English (United States)');
  const one = TT.audio.castVoices([{ lang: 'en-GB', name: 'Google UK English Female' }]);
  assert.strictEqual(one.f.name, 'Google UK English Female');
  assert.strictEqual(one.m, null, 'no man’s voice on this computer');
  const man = TT.audio.voiceSettings(one, { sex: 'm' }), woman = TT.audio.voiceSettings(one, { sex: 'f' });
  assert.ok(man.pitch < woman.pitch, 'the man speaks lower');
  const kid = TT.audio.voiceSettings(both, { sex: 'm', kid: true }), adult = TT.audio.voiceSettings(both, { sex: 'm' });
  assert.strictEqual(kid.voice.name, adult.voice.name);
  assert.ok(kid.pitch > adult.pitch, 'a student sounds younger');
});
