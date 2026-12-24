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
//   scenes: [{ room, cast, items, steps, cam, light, when, look, reveal, in, out, via }]
//     room: a room of the case, or null for a scene of cards only
//     cast, items, light: as in an opening film; the detective is the actor 'me'. The actor 'culprit' is a black
//                  figure with a question mark; with shadow: 'big' only a long shadow on the floor (no person)
//                  A person of the cast may carry look: { … } (as in cases/chung.js): other clothes for this scene, a disguise
//     hide: ids of the case's things (C.things) that are not in the room this time
//     cam: where the camera starts: { x, y, w } in tiles (w: how many tiles wide the picture is)
//     when: [en, vi] a small note of place and time at the start (whenFrom: seconds into the scene it waits)
//     look: 'film' (dark edges) | 'memory'
//     reveal: the actor 'culprit' is drawn as who it really is       in, out: seconds of fading in and out
//     via: 'wipe'  the scene comes in behind bands of colour that sweep across the picture (a new place, a new
//                  chapter), in place of the fade through black
//   steps, besides those of an opening film (walk, face, take, put, fall, swap, wobble, show, hide, flash,
//   shake, light, sfx, wait, together):
//     ['say', who, en, vi, { mood, below, mute }]  somebody speaks: a bubble with the English over the head (below:
//                                      under the feet, to keep what is above in sight; mute: 'meow' nobody reads
//                                      it, that sound is heard instead: a cat's line)
//     ['nar', vi, en, { quiet }]       the narrator, in Vietnamese; en is what the picture says meanwhile
//                                      (quiet: heard, but no words on the picture)
//     ['line', en, vi, { quiet, speak }]  a caption in English. speak: 'en' has it read in English even in a
//                                      film that speaks Vietnamese (the English corner: how a word sounds)
//     ['cam', to, seconds]             the camera glides to { x, y, w }, or to a person, or between people:
//                                      'lan' | ['me', 'lan'] with w as the last entry: ['me', 'lan', 11]
//     ['emote', who, sign, seconds]    a sign pops up over a head: '!', '?', '…'
//     ['card', card]                   a card over the picture until the next ['card', …]; ['card', null] takes it away
//                                      (the kinds of card, and what each is given, are in phim/san-khau.js)
//     ['music', name]                  the music from here on: 'calm' | 'march' (bright) | 'tense' (a mystery) |
//                                      'soft' | 'off'
//   Only say, nar, line and wait (and the moves) take time; cam, emote, card and music start and let the film go on.
var TT = globalThis.TT = globalThis.TT || {};
TT.films = TT.films || {};

(function () {
  const O = TT.opening;
  const GAP = 0.4;                        // a breath after each spoken line
  const MUTE = 1.6;                       // how long a line that is only a sound (a meow) stays
  const FADE = 0.45;
  const WIPE = [0.33, 0.35];              // a wipe covers the last 0.33 s of a scene and the first 0.35 s of the next
  // The camera does not stand still while people talk: it leans towards whoever speaks and comes a little
  // closer, then goes on closing in slowly while the line is said. TURN: seconds from one speaker to the next.
  const TURN = 0.75, LEAN = 0.36, CLOSER = 0.11, PUSH = 0.05, NEAREST = 8.6;
  const SETTLE = 0.34, READY = 0.16;      // a walker sinks a little on stopping, and gathers before setting off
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
  // ---- walking -------------------------------------------------------------------------------------------
  // In the game's opening films a walker goes at one speed along straight lines and turns on the spot. In a
  // film that looks stiff. Here a walk takes the same time and ends at the same place, but the walker gathers
  // speed, slows down before stopping, and goes round the corners; the legs keep time with the ground covered.
  const DIRS = ['right', 'down-right', 'down', 'down-left', 'left', 'up-left', 'up', 'up-right'];
  // Radians of the walk cycle for each tile. Walking, a step is 0.87 tiles long; running, the steps grow
  // longer (up to 1.1 tiles), as they do, so the legs do not whirr.
  const strideOf = mark => { const way = wayOf(mark), v = mark.dur ? way[way.length - 1][2] / mark.dur : 0; return Math.max(2.85, Math.min(3.6, 3.6 - (v - 2.4) * 0.65)); };
  const hurryOf = mark => { const way = wayOf(mark), v = mark.dur ? way[way.length - 1][2] / mark.dur : 0; return Math.max(0, Math.min(1, (v - 2.5) / 1.1)); };
  const CORNER = 0.9;            // tiles before a corner where the turn begins, at most
  const SPEED_UP = 0.32, SLOW_DOWN = 0.42;   // seconds to reach walking speed, and to stop

  // The way of a walk as many short stretches: [[x, y, tiles from the start], …], corners rounded.
  function wayOf(mark) {
    if (mark.way) return mark.way;
    const pts = [mark.from].concat(mark.path).filter((p, i, all) => !i || Math.hypot(p[0] - all[i - 1][0], p[1] - all[i - 1][1]) > 1e-6);
    const line = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], c = pts[i + 1];
      if (!c) { line.push(b); break; }
      const ab = Math.hypot(b[0] - a[0], b[1] - a[1]), bc = Math.hypot(c[0] - b[0], c[1] - b[1]);
      const r = Math.min(CORNER, ab * 0.45, bc * 0.45);
      const p = [b[0] + (a[0] - b[0]) * r / ab, b[1] + (a[1] - b[1]) * r / ab], q = [b[0] + (c[0] - b[0]) * r / bc, b[1] + (c[1] - b[1]) * r / bc];
      for (let k = 0; k <= 8; k++) { const u = k / 8, v = 1 - u; line.push([v * v * p[0] + 2 * v * u * b[0] + u * u * q[0], v * v * p[1] + 2 * v * u * b[1] + u * u * q[1]]); }
    }
    let far = 0;
    mark.way = line.map((p, i) => { if (i) far += Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]); return [p[0], p[1], far]; });
    return mark.way;
  }
  // How much of the way is behind the walker after age seconds (0 … 1), and how fast they go (0 … 1).
  function paceOf(mark, age) {
    const u = Math.max(0, Math.min(1, mark.dur ? age / mark.dur : 1));
    const a = Math.min(0.3, SPEED_UP / mark.dur), d = Math.min(0.3, SLOW_DOWN / mark.dur), top = 1 / (1 - a / 2 - d / 2);
    if (u < a) return { part: top * u * u / (2 * a), speed: u / a };
    if (u > 1 - d) return { part: 1 - top * (1 - u) * (1 - u) / (2 * d), speed: (1 - u) / d };
    return { part: top * (u - a / 2), speed: 1 };
  }
  // Where a walker is, which way they face and where their legs are, age seconds into the walk.
  function walkAt(mark, age) {
    const way = wayOf(mark), whole = way[way.length - 1][2], { part, speed } = paceOf(mark, age), far = part * whole;
    let i = 1;
    while (i < way.length - 1 && way[i][2] < far) i++;
    const a = way[i - 1], b = way[i] || a, k = b[2] > a[2] ? (far - a[2]) / (b[2] - a[2]) : 0;
    const dx = b[0] - a[0], dy = b[1] - a[1];
    return {
      x: a[0] + dx * k, y: a[1] + dy * k, far, speed, walk: far * strideOf(mark), hurry: hurryOf(mark),
      dir: dx || dy ? DIRS[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8] : null,
    };
  }
  // When the feet of a walk touch the ground: [{ t: seconds into the walk, x, y, foot: 0 | 1, speed, last }]. A foot
  // lands each half turn of the walk cycle, just as the picture shows the legs apart; one more step brings
  // the feet together when the walker stops.
  function footfalls(mark) {
    const out = [], whole = wayOf(mark)[wayOf(mark).length - 1][2];
    let n = 0, was = 0;
    for (let t = 0; t <= mark.dur + 1e-9; t += 1 / 240) {
      const w = walkAt(mark, t), turn = Math.floor((w.walk + Math.PI * 0.88) / Math.PI);
      if (turn > was) { was = turn; out.push({ t, x: w.x, y: w.y, foot: n++ % 2, speed: w.speed }); }
    }
    const end = walkAt(mark, mark.dur);
    if (whole > 0.2 && (!out.length || mark.dur - out[out.length - 1].t > 0.16)) out.push({ t: mark.dur, x: end.x, y: end.y, foot: n % 2, speed: 0, last: true });
    else if (out.length) out[out.length - 1].last = true;
    return out;
  }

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
          const more = { who: a, en: b, vi: c, mood: d && d.mood, below: !!(d && d.below) };
          // a sound in place of words: nothing to read aloud, the bubble stays a moment
          if (d && d.mute) return { step: ['wait', MUTE], mark: Object.assign({ kind: 'say', voice: a, lang: inVi ? 'vi' : 'en', text: inVi ? c : b, key: null, sound: MUTE - GAP, known: true, mute: d.mute }, more) };
          return spoken('say', a, inVi ? 'vi' : 'en', inVi ? c : b, more);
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
        case 'walk': { const from = (pos[a] || b[0]).slice(); pos[a] = b[b.length - 1].slice(); return { step: s, mark: { kind: 'walk', who: a, from, path: b } }; }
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
      fadeIn: sc.in != null ? sc.in : FADE, fadeOut: sc.out != null ? sc.out : FADE, via: sc.via || null,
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
      // a wipe is its own way in: nothing fades to black on either side of it
      if (scene.via === 'wipe' && i) { scene.fadeIn = 0; scenes[i - 1].fadeOut = 0; }
      scenes.push(scene);
    });
    const wipes = scenes.filter(s => s.via === 'wipe' && s.index).map(s => ({ t: s.start, from: s.start - WIPE[0], to: s.start + WIPE[1] }));
    const all = kind => scenes.flatMap(s => s.marks.filter(m => m.kind === kind).map(m => Object.assign({ t: s.start + m.start }, m)));
    const voices = ['say', 'nar', 'line'].flatMap(all).sort((a, b) => a.t - b.t);
    return { id: film.id, film, scenes, length: t, voices, sounds: all('sfx'), walks: all('walk'), music: all('music'), emotes: all('emote'), wipes };
  }

  // Everything the picture needs at second t of the episode.
  function at(built, t) {
    t = Math.max(0, Math.min(built.length, t));
    let scene = built.scenes[built.scenes.length - 1];
    for (const s of built.scenes) if (t < s.start + s.length) { scene = s; break; }
    const lt = Math.max(0, Math.min(scene.length, t - scene.start));
    const out = {
      t, lt, scene, frame: O.frame(scene.op, lt), cam: camAt(scene, lt),
      speech: null, emotes: [], card: null, fade: 0, wipe: null,
    };
    for (const w of built.wipes || []) if (t >= w.from && t < w.to) out.wipe = { p: (t - w.from) / (w.to - w.from), cut: (w.t - w.from) / (w.to - w.from) };
    for (const m of scene.marks) {
      if (m.start > lt) break;
      const age = lt - m.start;
      if ((m.kind === 'say' || m.kind === 'nar' || m.kind === 'line') && age < m.dur) out.speech = Object.assign({ age, p: Math.min(1, age / m.sound) }, m);
      else if (m.kind === 'emote' && age < m.dur) out.emotes.push(Object.assign({ age }, m));
      else if (m.kind === 'card') out.card = m.card && lt < m.end ? { card: m.card, age, left: m.end - lt } : null;
    }
    // who is walking just now goes the film's way, not the straight lines of the opening film
    for (const m of scene.marks) {
      if (m.kind !== 'walk' || m.start > lt || lt >= m.start + m.dur) continue;
      const me = out.frame.actors.find(a => a.id === m.who);
      if (!me) continue;
      const w = walkAt(m, lt - m.start);
      Object.assign(me, { x: w.x, y: w.y, walk: w.walk, moving: true, pace: w.speed, hurry: w.hurry }, w.dir ? { dir: w.dir } : null);
    }
    // the moment before a walk and the moment after it: gathering, and settling
    for (const m of scene.marks) {
      if (m.kind !== 'walk') continue;
      const me = out.frame.actors.find(a => a.id === m.who), after = lt - (m.start + m.dur), before = m.start - lt;
      if (!me || me.moving) continue;
      if (after >= 0 && after < SETTLE) me.settle = after / SETTLE;
      else if (before > 0 && before <= READY) me.ready = 1 - before / READY;
    }
    out.shot = shotAt(scene, lt, out.cam);
    if (scene.fadeIn && lt < scene.fadeIn) out.fade = 1 - lt / scene.fadeIn;
    if (scene.fadeOut && lt > scene.length - scene.fadeOut) out.fade = Math.max(out.fade, (lt - (scene.length - scene.fadeOut)) / scene.fadeOut);
    return out;
  }

  // Where the picture really looks at second lt of a scene: the camera of the script, drawn towards whoever
  // speaks. Each spoken line pulls for as long as it lasts and lets go as the next one takes over.
  function shotAt(scene, lt, cam) {
    if (!scene.room) return cam;
    let pull = 0, x = 0, y = 0, push = 0;
    for (const m of scene.marks) {
      if (m.start > lt) break;
      if (m.quiet || (m.kind !== 'say' && m.kind !== 'nar' && m.kind !== 'line')) continue;
      const age = lt - m.start;
      if (age > m.dur + TURN) continue;
      const k = ease(age / TURN) * (1 - ease((age - m.dur) / TURN));
      push += k * Math.min(1, age / m.dur);
      if (m.kind !== 'say') continue;
      if (!m.spot) { const a = O.frame(scene.op, m.start).actors.find(q => q.id === m.who); m.spot = a ? [a.x, a.y - 0.9] : [cam.x, cam.y]; }
      pull += k; x += k * m.spot[0]; y += k * m.spot[1];
    }
    if (!pull && !push) return cam;
    const near = Math.min(1, pull), w = Math.min(cam.w, Math.max(NEAREST, cam.w * (1 - CLOSER * near - PUSH * Math.min(1, push))));
    return pull ? { x: cam.x + (x / pull - cam.x) * LEAN * near, y: cam.y + (y / pull - cam.y) * LEAN * near, w } : { x: cam.x, y: cam.y, w };
  }

  // Every English sentence of an episode, heard or read on the picture (for the check of its grammar).
  const english = film => [...new Set(build(film).voices.map(v => v.en).filter(Boolean))];

  // The episode cut into short upright films (YouTube Shorts): together they are the whole episode, nothing
  // left out and nothing twice.  film.shorts = [{ from: 3, hook: 'Ai lấy *hộp bút đỏ?*', name, face, cover }, …]
  //   from    the number of the scene the short opens with (the first one opens with scene 1); it runs to the
  //           scene the next short opens with
  //   hook    the words over the picture, *…* in the bright colour;   name   its title on YouTube
  //   face    [person, mood] on its cover;   cover   the second of the short its cover picture is taken at
  // Each has its lines for the big words under the picture: a long line is shown a sentence at a time, each
  // sentence for its share of the time the line is heard.
  const SHORT_MAX = 180;                                  // seconds: longer than this is no Short
  const sentences = s => String(s || '').split(/(?<=[.!?…])(?<!\b(?:Ms|Mr|Mrs)\.)\s+/).filter(Boolean);
  function shorts(film, built) {
    const list = film.shorts || [];
    return list.map((sh, i) => {
      const first = built.scenes[sh.from - 1], next = list[i + 1] ? built.scenes[list[i + 1].from - 1] : null;
      if (!first || (i === 0 && sh.from !== 1) || (list[i + 1] && !(next && list[i + 1].from > sh.from))) throw new Error('short ' + (i + 1) + ': its scenes are out of order');
      const a = first.start, b = next ? next.start : built.length, lines = [];
      built.voices.filter(v => v.t >= a - 1e-6 && v.t < b - 1e-6).forEach((v, j, all) => {
        const end = Math.min(v.t + v.dur, all[j + 1] ? all[j + 1].t : b, b), en = sentences(v.en), vi = sentences(v.lang === 'en' ? v.vi : v.vi || v.text);
        const parts = en.length > 1 && en.length === vi.length ? en.map((e, k) => [e, vi[k]]) : [[v.en || '', v.lang === 'en' ? v.vi || '' : v.vi || v.text || '']];
        const whole = parts.reduce((n, p) => n + (p[1] || p[0]).length, 0) || 1;
        let t = v.t;
        for (const [e, w] of parts) { const d = (end - v.t) * (w || e).length / whole; lines.push({ a: t - a, b: t + d - a, en: e, vi: w, who: v.who || null }); t += d; }
      });
      return Object.assign({}, sh, { n: i + 1, of: list.length, a, b, length: b - a, lines });
    });
  }

  TT.filmCore = { GAP, WIPE, SHORT_MAX, key, guess, build, at, camAt, shotAt, english, walkAt, footfalls, shorts };
})();
