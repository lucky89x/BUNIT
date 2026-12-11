// The opening scene of a case: a short film of the moment the trouble happened, played before the case
// begins. Here only the timing: where everyone and everything is at a moment of the film. Drawing it is
// js/ui/opening.js. The culprit is the actor 'culprit': drawn as a black figure, so nobody knows who it is.
//
// A film (C.opening, in the case's story.js):
//   room: the room it happens in          when: [en, vi]  the day and time, shown at the start
//   light: how dark the room is (0–1)      cast: { id: { x, y, dir, hidden } }   people, by key of C.people
//                                          (cast.culprit.look: the disguise the culprit wears, for the truth replay)
//   items: { id: { prop, x, y, w, h, hidden } }   small things that are taken, put down, dropped
//   steps, one after another:
//     ['line', en, vi]         a caption, until the next one   ['clear']   no caption
//     ['walk', who, [[x, y], …], speed]                        ['face', who, dir]
//     ['take', who, item]      the item goes along in the hand  ['put', item, x, y, lift]   it is put down (lift: on a table)
//     ['fall', item, x, y]     it drops to the floor           ['swap', item, prop]  it looks different now
//     ['wobble', item]         it rocks                         ['show', id] / ['hide', id]
//     ['flash']                a camera flash                   ['shake', seconds]   the picture shakes
//     ['light', dark]          the light changes                ['sfx', name]        a sound
//     ['wait', seconds]        ['together', step, step, …]     these at the same time
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const SPEED = 2.2;          // tiles per second, a calm walk
  const STRIDE = 2.6;         // how far the legs swing for each tile walked
  const DIRS = ['right', 'down-right', 'down', 'down-left', 'left', 'up-left', 'up', 'up-right'];
  const dirOf = (dx, dy) => DIRS[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8];

  const wayLength = (from, pts) => {
    let n = 0, a = from;
    for (const p of pts) { n += Math.hypot(p[0] - a[0], p[1] - a[1]); a = p; }
    return n;
  };
  const words = s => String(s).split(/\s+/).filter(Boolean).length;

  // How long a step takes. A walk needs to know where its walker stands when it starts.
  function duration(step, where) {
    switch (step[0]) {
      case 'line': return Math.max(2.4, 1.2 + words(step[1]) * 0.38);
      case 'walk': return wayLength(where(step[1]), step[2]) / (step[3] || SPEED);
      case 'take': return 0.5;
      case 'put': return 0.4;
      case 'fall': return 0.5;
      case 'wobble': return 0.8;
      case 'flash': return 0.6;
      case 'shake': return step[1] || 0.5;
      case 'light': return 0.8;
      case 'wait': return step[1] || 0;
      default: return 0;
    }
  }

  // The steps with their start times: {start, dur, step}. A "together" step becomes its parts, all with the
  // same start; the next step starts when the longest part is over.
  function timeline(op) {
    const pos = {};
    for (const id in op.cast || {}) pos[id] = [op.cast[id].x, op.cast[id].y];
    const where = id => pos[id] || [0, 0];
    const out = [];
    let t = 0;
    const place = (step, start) => {
      const dur = duration(step, where);
      out.push({ start, dur, step });
      if (step[0] === 'walk') pos[step[1]] = step[2][step[2].length - 1].slice();
      return dur;
    };
    for (const step of op.steps || []) {
      if (step[0] === 'together') t += Math.max(0, ...step.slice(1).map(s => place(s, t)));
      else t += place(step, t);
    }
    return { steps: out, length: t };
  }

  // Everyone and everything at moment t (seconds from the start).
  function frame(op, t) {
    const tl = timeline(op);
    const actors = {}, items = {};
    for (const id in op.cast || {}) {
      const c = op.cast[id];
      actors[id] = { id, x: c.x, y: c.y, dir: c.dir || 'down', hidden: !!c.hidden, moving: false, walk: 0 };
    }
    for (const id in op.items || {}) {
      const i = op.items[id];
      items[id] = { id, prop: i.prop, x: i.x, y: i.y, w: i.w || 0.6, h: i.h || 0.5, hidden: !!i.hidden, heldBy: null, lift: i.lift || 0, wobble: 0 };
    }
    const out = { room: op.room, when: op.when || null, caption: null, flash: 0, shake: 0, dark: op.light || 0, done: t >= tl.length, actors: [], items: [] };
    for (const { start, dur, step } of tl.steps) {
      if (t < start) break;
      const p = dur ? Math.min(1, (t - start) / dur) : 1;
      const [kind, a, b, c] = step;
      switch (kind) {
        case 'line': out.caption = [a, b]; break;
        case 'clear': out.caption = null; break;
        case 'walk': {
          const me = actors[a];
          let left = wayLength([me.x, me.y], b) * p, from = [me.x, me.y], walked = left;
          for (const q of b) {
            const seg = Math.hypot(q[0] - from[0], q[1] - from[1]);
            if (seg > 1e-9) me.dir = dirOf(q[0] - from[0], q[1] - from[1]);
            if (left <= seg) { const k = seg ? left / seg : 1; me.x = from[0] + (q[0] - from[0]) * k; me.y = from[1] + (q[1] - from[1]) * k; left = -1; break; }
            left -= seg; from = q;
          }
          if (left >= 0) { me.x = from[0]; me.y = from[1]; }
          me.moving = p < 1;
          me.walk = p < 1 ? walked * STRIDE : 0;
          break;
        }
        case 'face': actors[a].dir = b; break;
        case 'take': items[b].heldBy = a; items[b].hidden = false; break;
        case 'put': Object.assign(items[a], { heldBy: null, x: b, y: c, lift: step[4] || 0 }); break;
        case 'fall': {
          const it = items[a];
          if (it.heldBy) { const h = actors[it.heldBy]; Object.assign(it, { heldBy: null, x: h.x + 0.3, y: h.y + 0.05, lift: 0.7 }); }
          const x0 = it.x, y0 = it.y, l0 = it.lift;
          it.x = x0 + (b - x0) * p; it.y = y0 + (c - y0) * p; it.lift = l0 * (1 - p * p);
          break;
        }
        case 'swap': items[a].prop = b; break;
        case 'wobble': items[a].wobble = p < 1 ? Math.sin(p * 28) * 0.18 * (1 - p) : 0; break;
        case 'show': (actors[a] || items[a]).hidden = false; break;
        case 'hide': (actors[a] || items[a]).hidden = true; break;
        case 'flash': out.flash = t - start < 0.5 ? Math.max(0, 1 - (t - start) / 0.5) : 0; break;
        case 'shake': out.shake = p < 1 ? 7 * (1 - p) : 0; break;
        case 'light': out.dark = out.dark + (a - out.dark) * p; break;
        default: break;
      }
    }
    // A thing in a hand goes where the hand goes.
    for (const id in items) {
      const it = items[id];
      if (it.heldBy) { const h = actors[it.heldBy]; Object.assign(it, { x: h.x + 0.3, y: h.y + 0.05, lift: 0.7 }); }
    }
    out.actors = Object.values(actors);
    out.items = Object.values(items);
    return out;
  }

  // The sounds whose moment comes after t0 and not after t1.
  function cues(op, t0, t1) {
    return timeline(op).steps.filter(s => s.step[0] === 'sfx' && s.start > t0 && s.start <= t1).map(s => s.step[1]);
  }

  // Every English caption, for the dictionary check.
  function lines(op) {
    const out = [];
    const walk = steps => { for (const s of steps || []) { if (s[0] === 'line') out.push(s[1]); else if (s[0] === 'together') walk(s.slice(1)); } };
    walk(op.steps);
    return out;
  }

  // How someone looks when the film is watched again for the truth. The culprit may wear a disguise in the
  // film: cast.culprit.look, else the culprit's own look.
  function lookOf(C, op, id) {
    if (id === 'culprit') return (op.cast.culprit && op.cast.culprit.look) || (C.people[C.culprit] || {}).look;
    return (C.people[id] || {}).look;
  }

  TT.opening = { SPEED, timeline, frame, cues, lines, lookOf };
})();
