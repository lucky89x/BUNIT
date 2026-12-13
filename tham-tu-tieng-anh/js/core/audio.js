// English read aloud by the computer's own voice; short sound effects, footsteps and a quiet background
// tune, all made in code (no sound files, nothing from the internet).
// If the computer has no English voice, canSpeak() is false and the game shows text instead.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  let muted = false, voice = null, actx = null, musicOn = true;

  // The sound card, made on first use. Browsers keep it silent until the player clicks or presses a key.
  function ctx() {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) return null;
    actx = actx || new AC();
    if (actx.state === 'suspended' && !hidden()) actx.resume();
    return actx;
  }
  const hidden = () => typeof document !== 'undefined' && document.hidden;

  // ---- voices: a man's voice for the men and boys, a woman's for the women and girls --------------
  // A computer's voices carry only a name, so the name tells which is which.
  const WOMEN = 'female woman zira hazel susan samantha karen moira tessa serena libby sonia jenny aria victoria fiona kate catherine allison ava joanna salli kimberly ivy emma amy linda heather natasha clara michelle sara nancy jane elizabeth emily olivia maisie eva heera neerja veena nicky zoe ana lisa'.split(' ');
  const MEN = 'male man david george mark daniel james ryan guy alex fred thomas oliver arthur rishi tom aaron gordon lee ravi william liam brian christopher eric roger steffan andrew brandon davis jacob tony jason ralph bruce reed matthew joey justin kevin'.split(' ');
  function sexOf(v) {
    const words = String(v.name || '').toLowerCase().split(/[^a-z]+/);
    if (words.some(w => WOMEN.includes(w))) return 'f';
    if (words.some(w => MEN.includes(w))) return 'm';
    return null;
  }
  // British English first, then American, then any English.
  function castVoices(all) {
    const en = all.filter(v => /^en[-_]/i.test(v.lang));
    const rank = v => (/en[-_]GB/i.test(v.lang) ? 0 : /en[-_]US/i.test(v.lang) ? 1 : 2);
    const sorted = en.slice().sort((a, b) => rank(a) - rank(b));
    return { any: sorted[0] || null, f: sorted.find(v => sexOf(v) === 'f') || null, m: sorted.find(v => sexOf(v) === 'm') || null };
  }
  // who: {sex: 'm' | 'f', kid: true for students}. Without a voice of the right kind the pitch does the work.
  function voiceSettings(cast, who) {
    who = who || {};
    let voice = cast.any, pitch = 1;
    if (who.sex && cast[who.sex]) voice = cast[who.sex];
    else if (who.sex) pitch = who.sex === 'm' ? 0.65 : 1.3;
    if (who.kid) pitch += 0.2;
    return { voice, pitch: Math.min(2, pitch), rate: who.kid ? 0.92 : 0.88 };
  }
  let cast = { any: null, f: null, m: null };
  function pickVoice() {
    if (typeof speechSynthesis === 'undefined') return;
    cast = castVoices(speechSynthesis.getVoices());
    voice = cast.any;
  }
  if (typeof speechSynthesis !== 'undefined') {
    pickVoice();
    if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', pickVoice);
  }

  function speak(text, who) {
    if (muted || !voice) return false;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/…/g, ', '));
      const set = voiceSettings(cast, who);
      u.voice = set.voice; u.lang = set.voice.lang; u.rate = set.rate; u.pitch = set.pitch;
      duck(true); u.onend = u.onerror = () => duck(false);   // the tune steps back while someone speaks
      speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function hush() { try { if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel(); } catch (e) { /* nothing to stop */ } }

  // name -> list of [frequency Hz, start s, length s]
  const SOUNDS = {
    click: [[520, 0, 0.05]],
    ok: [[660, 0, 0.09], [880, 0.09, 0.14]],
    bad: [[220, 0, 0.12], [170, 0.12, 0.18]],
    clue: [[523, 0, 0.09], [659, 0.09, 0.09], [784, 0.18, 0.09], [1047, 0.27, 0.2]],
    door: [[300, 0, 0.06], [240, 0.06, 0.08]],
    star: [[988, 0, 0.07], [1319, 0.07, 0.12]],
    chapter: [[392, 0, 0.14], [523, 0.14, 0.14], [659, 0.28, 0.14], [784, 0.42, 0.3]],
    // for the opening films
    snap: [[1800, 0, 0.03], [900, 0.03, 0.05]],                       // a camera
    clang: [[1240, 0, 0.05], [930, 0.04, 0.12], [620, 0.12, 0.3]],     // metal on the floor
    thud: [[110, 0, 0.1], [80, 0.08, 0.16]],
    plop: [[700, 0, 0.04], [420, 0.04, 0.1]],                         // into water
    creak: [[180, 0, 0.12], [210, 0.12, 0.12], [170, 0.24, 0.18]],    // a door or a window
    steps: [[160, 0, 0.05], [150, 0.22, 0.05], [160, 0.44, 0.05]],
    tense: [[220, 0, 0.3], [208, 0.3, 0.3], [196, 0.6, 0.5]],
  };
  function sfx(name) {
    if (muted || !SOUNDS[name]) return;
    try {
      if (!ctx()) return;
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

  // ---- footsteps: a short soft knock of noise, a little different each time ----------------------
  let noise = null, foot = 0;
  function step() {
    if (muted) return;
    try {
      const a = ctx();
      if (!a) return;
      if (!noise) {
        noise = a.createBuffer(1, Math.floor(a.sampleRate * 0.08), a.sampleRate);
        const d = noise.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      }
      const src = a.createBufferSource(), lp = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime;
      src.buffer = noise;
      lp.type = 'lowpass'; lp.frequency.value = (foot++ % 2 ? 620 : 760) + Math.random() * 120;
      g.gain.value = 0.16;
      src.connect(lp); lp.connect(g); g.connect(a.destination);
      src.start(t);
    } catch (e) { /* sound is optional */ }
  }

  // ---- the background tune -------------------------------------------------------------------------
  // An original, quiet tune in A minor that loops: [MIDI note or null for a rest, length in beats].
  const tune = {
    bpm: 84, beatsPerBar: 4,
    parts: [
      { wave: 'triangle', vol: 0.035, notes: [
        [69, 1], [72, 0.5], [76, 0.5], [74, 1], [72, 1],
        [71, 1.5], [67, 0.5], [69, 2],
        [null, 0.5], [64, 0.5], [69, 0.5], [72, 0.5], [71, 1], [69, 1],
        [67, 1], [64, 1], [null, 2],
        [65, 1], [69, 0.5], [72, 0.5], [76, 1], [74, 1],
        [72, 1.5], [71, 0.5], [69, 1], [68, 1],
        [69, 0.5], [72, 0.5], [76, 0.5], [81, 0.5], [79, 1], [76, 1],
        [74, 1], [71, 1], [69, 2],
      ] },
      { wave: 'sine', vol: 0.05, notes: [
        [45, 2], [52, 2], [43, 2], [45, 2], [45, 2], [52, 2], [40, 2], [47, 2],
        [41, 2], [48, 2], [48, 2], [40, 2], [45, 2], [52, 2], [40, 2], [45, 2],
      ] },
    ],
  };
  // The parts as plain lists, as the tests read them.
  const tuneInfo = { bpm: tune.bpm, beatsPerBar: tune.beatsPerBar, parts: tune.parts.map(p => p.notes) };

  let bus = null, timer = null, playheads = [];
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  function duck(on) { if (bus && actx) bus.gain.setTargetAtTime(on ? 0.3 : 1, actx.currentTime, 0.15); }
  function note(a, part, n, t, len) {
    const o = a.createOscillator(), g = a.createGain();
    o.type = part.wave; o.frequency.value = hz(n);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(part.vol, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.15, len * 0.95));
    o.connect(g); g.connect(bus);
    o.start(t); o.stop(t + len + 0.05);
  }
  // Puts the notes of the next half second on the sound card's clock, again and again.
  function schedule() {
    const a = actx;
    if (!a || !bus) return;
    const beat = 60 / tune.bpm;
    tune.parts.forEach((part, i) => {
      const h = playheads[i];
      if (h.at < a.currentTime) h.at = a.currentTime + 0.05;       // fell behind (a hidden tab): catch up quietly
      while (h.at < a.currentTime + 0.5) {
        const [n, len] = part.notes[h.i];
        if (n !== null) note(a, part, n, h.at, len * beat);
        h.at += len * beat; h.i = (h.i + 1) % part.notes.length;
      }
    });
  }
  const wantsMusic = () => musicOn && !muted;
  function startMusic() {
    if (timer || !wantsMusic()) return;
    try {
      const a = ctx();
      if (!a) return;
      bus = a.createGain(); bus.gain.value = 1; bus.connect(a.destination);
      playheads = tune.parts.map(() => ({ i: 0, at: a.currentTime + 0.2 }));
      timer = setInterval(schedule, 120);
      schedule();
    } catch (e) { /* sound is optional */ }
  }
  function stopMusic() {
    if (timer) clearInterval(timer);
    timer = null;
    if (bus && actx) { const b = bus; b.gain.setTargetAtTime(0.0001, actx.currentTime, 0.1); setTimeout(() => b.disconnect(), 600); }
    bus = null;
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    // Some browsers (phones, tablets) wake the sound only from a tap or a key: every one of them is a chance.
    const wake = () => { if (actx && actx.state !== 'running' && !hidden()) actx.resume(); };
    for (const ev of ['pointerup', 'touchend', 'click', 'keydown']) document.addEventListener(ev, wake, true);
    // No sound while the game is hidden behind another window or tab.
    document.addEventListener('visibilitychange', () => {
      if (!actx) return;
      if (document.hidden) actx.suspend(); else actx.resume();
    });
  }

  TT.audio = {
    speak, hush, sexOf, castVoices, voiceSettings, sfx, sounds: () => Object.keys(SOUNDS), step, tune: tuneInfo, startMusic, stopMusic, wantsMusic,
    setMusic(on) { musicOn = !!on; if (wantsMusic()) startMusic(); else stopMusic(); },
    music: () => musicOn,
    playing: () => !!timer,
    canSpeak: () => !!voice,
    // A voice exists and the sound is on: only then may a question depend on listening.
    canHear: () => TT.audio.canSpeak() && !muted,
    setMute(m) {
      muted = !!m;
      if (muted && typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
      if (muted) stopMusic(); else if (actx) startMusic();       // the tune itself waits for the first click
    },
    muted: () => muted,
  };
})();
