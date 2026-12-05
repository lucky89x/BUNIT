// English read aloud by the computer's own voice, and short sound effects made in code.
// If the computer has no English voice, canSpeak() is false and the game shows text instead.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  let muted = false, voice = null, actx = null;

  function pickVoice() {
    if (typeof speechSynthesis === 'undefined') return;
    const voices = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang));
    voice = voices.find(v => /en[-_]GB/i.test(v.lang)) || voices.find(v => /en[-_]US/i.test(v.lang)) || voices[0] || null;
  }
  if (typeof speechSynthesis !== 'undefined') {
    pickVoice();
    if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', pickVoice);
  }

  function speak(text) {
    if (muted || !voice) return false;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/…/g, ', '));
      u.voice = voice; u.lang = voice.lang; u.rate = 0.88;
      speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  // name -> list of [frequency Hz, start s, length s]
  const SOUNDS = {
    click: [[520, 0, 0.05]],
    ok: [[660, 0, 0.09], [880, 0.09, 0.14]],
    bad: [[220, 0, 0.12], [170, 0.12, 0.18]],
    clue: [[523, 0, 0.09], [659, 0.09, 0.09], [784, 0.18, 0.09], [1047, 0.27, 0.2]],
    door: [[300, 0, 0.06], [240, 0.06, 0.08]],
    star: [[988, 0, 0.07], [1319, 0.07, 0.12]],
    chapter: [[392, 0, 0.14], [523, 0.14, 0.14], [659, 0.28, 0.14], [784, 0.42, 0.3]],
  };
  function sfx(name) {
    if (muted || !SOUNDS[name]) return;
    try {
      const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!AC) return;
      actx = actx || new AC();
      if (actx.state === 'suspended') actx.resume();
      for (const [freq, at, len] of SOUNDS[name]) {
        const osc = actx.createOscillator(), gain = actx.createGain(), t = actx.currentTime + at;
        osc.type = name === 'bad' ? 'sawtooth' : 'triangle';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.12, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
        osc.connect(gain); gain.connect(actx.destination);
        osc.start(t); osc.stop(t + len + 0.02);
      }
    } catch (e) { /* sound is optional */ }
  }

  TT.audio = {
    speak, sfx,
    canSpeak: () => !!voice,
    // A voice exists and the sound is on: only then may a question depend on listening.
    canHear: () => TT.audio.canSpeak() && !muted,
    setMute(m) { muted = !!m; if (muted && typeof speechSynthesis !== 'undefined') speechSynthesis.cancel(); },
    muted: () => muted,
  };
})();
