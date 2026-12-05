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
