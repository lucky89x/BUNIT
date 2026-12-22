// The film camera, the part that keeps the time: an episode ("tập phim") is a list of scenes, a scene is a
// room with people and a list of steps. Here only what is where, said and shown at second t of the episode.
// Drawing it is phim/san-khau.js; the sound is tools/phim/long-tieng.js.
//
// Moving people and things is the work of the game's own opening films (js/core/opening.js): every scene is
// turned into one of those, and each step of the film becomes exactly one step there. The film's own steps
// become waits, and are kept beside them as "marks" with their start and length.
//
// An episode (TT.films[id], see phim/tap-01.js):
//   id, case: the case it tells         hero: 'girl' | 'boy'      heroName: what the narrator calls the detective
//   speak: 'vi' | 'en' (default)        which language is heard. 'vi': every voice speaks Vietnamese and the words
//                                       on the picture are English. 'en': people speak English, with Vietnamese
//                                       subtitles, and the narrator speaks Vietnamese.
//   scenes: [{ room, cast, items, steps, cam, light, when, look, reveal, in, out }]
//     room: a room of the case, or null for a scene of cards only
//     cast, items, light: as in an opening film; the detective is the actor 'me'
//     cam: where the camera starts: { x, y, w } in tiles (w: how many tiles wide the picture is)
//     when: [en, vi] a small note of place and time at the start      look: 'film' (dark edges) | 'memory'
//     reveal: the actor 'culprit' is drawn as who it really is       in, out: seconds of fading in and out
//   steps, besides those of an opening film (walk, face, take, put, fall, swap, wobble, show, hide, flash,
//   shake, light, sfx, wait, together):
//     ['say', who, en, vi, { mood, below }]  somebody speaks: a bubble with the English over the head (below: under
//                                      the feet, to keep what is above in sight)
//     ['nar', vi, en, { quiet }]       the narrator, in Vietnamese; en is what the picture says meanwhile
//                                      (quiet: heard, but no words on the picture)
//     ['line', en, vi, { quiet, speak }]  a caption in English. speak: 'en' has it read in English even in a
//                                      film that speaks Vietnamese (the English corner: how a word sounds)
//     ['cam', to, seconds]             the camera glides to { x, y, w }, or to a person, or between people:
//                                      'lan' | ['me', 'lan'] with w as the last entry: ['me', 'lan', 11]
//     ['emote', who, sign, seconds]    a sign pops up over a head: '!', '?', '…'
//     ['card', card]                   a card over the picture until the next ['card', …]; ['card', null] takes it away
//     ['music', name]                  the tune from here on: 'calm' | 'soft' | 'tense' | 'off'
//   Only say, nar, line and wait (and the moves) take time; cam, emote, card and music start and let the film go on.
var TT = globalThis.TT = globalThis.TT || {};
TT.films = TT.films || {};

(function () {
  const O = TT.opening;
  const GAP = 0.4;                        // a breath after each spoken line
  const FADE = 0.45;
  const WHOLE = { x: 10, y: 4.5, w: 16 }; // the camera when a scene names none

  // A short name for a spoken line, the same in the browser and in Node: the sound file is called this.
  function key(voice, text) {
    const s = voice + '|' + text;
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) {
      const ch = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return ((h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0'));
  }
  const words = s => String(s).split(/\s+/).filter(Boolean).length;
  const READ = en => 0.7 + words(en) * 0.3;    // seconds a learner needs to read an English line
  // How long a line takes when its sound has not been made yet.
  const guess = (lang, text) => (lang === 'vi' ? 0.7 + words(text) * 0.27 : 0.8 + words(text) * 0.4);

  const ease = p => (p <= 0 ? 0 : p >= 1 ? 1 : p * p * (3 - 2 * p));
  const mix = (a, b, p) => ({ x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, w: a.w + (b.w - a.w) * p });

  // Where the camera is at second t of a scene, from the glides that began before t.
  function camAt(scene, t) {
    let cur = scene.cam0;
    for (const g of scene.glides) {
      if (g.start > t) break;
      cur = mix(g.from, g.to, ease(g.dur ? (t - g.start) / g.dur : 1));
    }
    return cur;
  }

  // One scene as an opening film plus the marks of the film's own steps.
  function compile(film, sc, heard) {
    const pos = {}, inVi = film.speak === 'vi';
    for (const id in sc.cast || {}) pos[id] = [sc.cast[id].x, sc.cast[id].y];
    const marks = [];                      // one for each step of the opening film, in the order of its timeline
    const spoken = (kind, voice, lang, text, more) => {
      const k = key(voice, text), sound = heard && heard[k] != null ? heard[k] : null;
      const len = sound != null ? sound : guess(lang, text);
      // English that is read while Vietnamese is heard stays long enough to be read, however short the voice is.
      const read = inVi && lang === 'vi' && more.en && !more.quiet ? READ(more.en) : 0;
      return { step: ['wait', Math.max(len + GAP, read)], mark: Object.assign({ kind, voice, lang, text, key: k, sound: len, known: sound != null }, more) };
    };
    // A camera aim: a place, or the middle of some people (a little above their feet).
    const aim = to => {
      if (to && !Array.isArray(to) && typeof to === 'object') return { x: to.x, y: to.y, w: to.w || WHOLE.w };
      const list = [].concat(to), w = typeof list[list.length - 1] === 'number' ? list.pop() : 11;
      const pts = list.map(id => { if (!pos[id]) throw new Error('camera: nobody called ' + id + ' in this scene'); return pos[id]; });
      return { x: pts.reduce((n, p) => n + p[0], 0) / pts.length, y: pts.reduce((n, p) => n + p[1], 0) / pts.length - 0.9, w };
    };
    const one = s => {
      const [kind, a, b, c, d] = s;
      switch (kind) {
        case 'say': {
          if (a !== 'me' && !(sc.cast && sc.cast[a])) throw new Error('say: ' + a + ' is not in this scene');
          return spoken('say', a, inVi ? 'vi' : 'en', inVi ? c : b, { who: a, en: b, vi: c, mood: d && d.mood, below: !!(d && d.below) });
        }
        case 'nar': {
          const o = typeof b === 'object' ? b : c;
          return spoken('nar', 'nar', 'vi', a, { vi: a, en: typeof b === 'string' ? b : '', quiet: !!(o && o.quiet) });
        }
        case 'line': {
          const inEn = !inVi || !!(c && c.speak === 'en');
          return spoken('line', inEn ? 'line' : 'nar', inEn ? 'en' : 'vi', inEn ? a : b, { en: a, vi: b, quiet: !!(c && c.quiet) });
        }
        case 'cam': return { step: ['wait', 0], mark: { kind: 'cam', to: aim(a), dur: b == null ? 1.4 : b } };
        case 'emote': return { step: ['wait', 0], mark: { kind: 'emote', who: a, sign: b, dur: c || 1.6 } };
        case 'card': return { step: ['wait', 0], mark: { kind: 'card', card: a || null } };
        case 'music': return { step: ['wait', 0], mark: { kind: 'music', name: a } };
        case 'walk': pos[a] = b[b.length - 1].slice(); return { step: s, mark: { kind: 'walk', who: a } };
        case 'sfx': return { step: s, mark: { kind: 'sfx', name: a } };
        default: return { step: s, mark: null };
      }
    };
    const steps = [];
    for (const s of sc.steps || []) {
      if (s[0] === 'together') {
        const parts = s.slice(1).map(one);
        steps.push(['together', ...parts.map(p => p.step)]);
        for (const p of parts) marks.push(p.mark);
      } else { const p = one(s); steps.push(p.step); marks.push(p.mark); }
    }
    const op = { room: sc.room || null, when: sc.when || null, light: sc.light || 0, cast: sc.cast || {}, items: sc.items || {}, steps };
    const tl = O.timeline(op);
    const out = [];
    tl.steps.forEach((st, i) => { const m = marks[i]; if (m) out.push(Object.assign(m, { start: st.start, dur: m.dur != null ? m.dur : st.dur })); });
    const scene = {
      src: sc, op, room: sc.room || null, length: tl.length, marks: out,
      fadeIn: sc.in != null ? sc.in : FADE, fadeOut: sc.out != null ? sc.out : FADE,
      cam0: sc.cam ? { x: sc.cam.x, y: sc.cam.y, w: sc.cam.w || WHOLE.w } : WHOLE, glides: [],
    };
    for (const m of out) if (m.kind === 'cam') { m.from = camAt(scene, m.start); scene.glides.push(m); }
    // A card stays until the next card step, or the end of the scene.
    const cards = out.filter(m => m.kind === 'card');
    cards.forEach((m, i) => { m.end = i + 1 < cards.length ? cards[i + 1].start : tl.length; });
    return scene;
  }

  // The whole episode on one clock. heard: { key: seconds } of the sound files made so far.
  function build(film, heard) {
    const scenes = [];
    let t = 0;
    film.scenes.forEach((sc, i) => {
      let scene;
      try { scene = compile(film, sc, heard); } catch (e) { throw new Error('scene ' + (i + 1) + ': ' + e.message); }
      scene.start = t; scene.index = i;
      t += scene.length;
      scenes.push(scene);
    });
    const all = kind => scenes.flatMap(s => s.marks.filter(m => m.kind === kind).map(m => Object.assign({ t: s.start + m.start }, m)));
    const voices = ['say', 'nar', 'line'].flatMap(all).sort((a, b) => a.t - b.t);
    return { id: film.id, film, scenes, length: t, voices, sounds: all('sfx'), walks: all('walk'), music: all('music') };
  }

  // Everything the picture needs at second t of the episode.
  function at(built, t) {
    t = Math.max(0, Math.min(built.length, t));
    let scene = built.scenes[built.scenes.length - 1];
    for (const s of built.scenes) if (t < s.start + s.length) { scene = s; break; }
    const lt = Math.max(0, Math.min(scene.length, t - scene.start));
    const out = {
      t, lt, scene, frame: O.frame(scene.op, lt), cam: camAt(scene, lt),
      speech: null, emotes: [], card: null, fade: 0,
    };
    for (const m of scene.marks) {
      if (m.start > lt) break;
      const age = lt - m.start;
      if ((m.kind === 'say' || m.kind === 'nar' || m.kind === 'line') && age < m.dur) out.speech = Object.assign({ age, p: Math.min(1, age / m.sound) }, m);
      else if (m.kind === 'emote' && age < m.dur) out.emotes.push(Object.assign({ age }, m));
      else if (m.kind === 'card') out.card = m.card && lt < m.end ? { card: m.card, age, left: m.end - lt } : null;
    }
    if (scene.fadeIn && lt < scene.fadeIn) out.fade = 1 - lt / scene.fadeIn;
    if (scene.fadeOut && lt > scene.length - scene.fadeOut) out.fade = Math.max(out.fade, (lt - (scene.length - scene.fadeOut)) / scene.fadeOut);
    return out;
  }

  // Every English sentence of an episode, heard or read on the picture (for the check of its grammar).
  const english = film => [...new Set(build(film).voices.map(v => v.en).filter(Boolean))];

  TT.filmCore = { GAP, key, guess, build, at, camAt, english };
})();
