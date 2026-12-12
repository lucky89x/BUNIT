// The rules of a case in progress: what has been found, what is available next, how answers score.
// Pure: works on plain objects (S = saved progress, C = case content), no DOM.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  function newCase(C) {
    return {
      v: 1, caseId: C.id, chapter: 1,
      room: C.start.room, x: C.start.x, y: C.start.y, dir: 'down',
      flags: {}, met: {}, clues: [], stmts: [], beats: {}, chDone: {},
      vocab: {}, lessons: [], stars: 0, tries: 0, firstTry: 0, hints: 0, hintAt: {},
      time: 0, cur: null, finished: false,
      rev: C.rev || 0,     // the content revision this save was made with
      visited: [],         // rooms the detective has been in (doors to the others get a mark from level 1)
    };
  }

  // ---- "Tự điều tra" levels: 0 Tập sự (guided, as Season 1 was), 1 Thám tử, 2 Thám tử giỏi --------
  // The level stored on a profile; missing or broken means 1.
  const profileLevel = p => (p && [0, 1, 2].includes(p.level) ? p.level : 1);
  // The level a case is played at. Only cases rewritten for it (C.tuDieuTra) use the profile level;
  // every other case plays at level 0. Every level-dependent rule asks this one function.
  const level = (p, C) => (C && C.tuDieuTra ? profileLevel(p) : 0);

  // cond is a list of tokens that must all hold; a leading "!" negates one.
  function check(S, cond) {
    if (!cond) return true;
    return cond.every(tok => {
      const neg = tok[0] === '!';
      const t = neg ? tok.slice(1) : tok;
      let ok;
      const m = /^ch(>=|=)(\d+)$/.exec(t);
      if (m) ok = m[1] === '=' ? S.chapter === +m[2] : S.chapter >= +m[2];
      else {
        const i = t.indexOf(':'), kind = t.slice(0, i), id = t.slice(i + 1);
        if (kind === 'clue') ok = S.clues.includes(id);
        else if (kind === 'stmt') ok = S.stmts.includes(id);
        else if (kind === 'flag') ok = !!S.flags[id];
        else if (kind === 'beat') ok = !!S.beats[id];
        else if (kind === 'met') ok = !!S.met[id];
        else throw new Error('Unknown condition: ' + tok);
      }
      return neg ? !ok : ok;
    });
  }

  // Applies the lasting effect of one step. Returns true when progress changed.
  function apply(S, C, step) {
    const kind = step[0];
    const addTo = (list, id) => (list.includes(id) ? false : (list.push(id), true));
    if (kind === 'clue') return addTo(S.clues, step[1]);
    if (kind === 'stmt') return addTo(S.stmts, step[1]);
    if (kind === 'lesson') return addTo(S.lessons, step[1]);
    if (kind === 'flag') { const had = !!S.flags[step[1]]; S.flags[step[1]] = true; return !had; }
    if (kind === 'say') { const had = !!S.met[step[1]]; if (C.people[step[1]]) S.met[step[1]] = true; return !had; }
    if (kind === 'vocab') {
      let changed = false;
      for (const id of step.slice(1)) if (!S.vocab[id]) { S.vocab[id] = { right: 0, wrong: 0 }; changed = true; }
      return changed;
    }
    if (kind === 'chapter') { if (S.chapter < C.chapters.length) { S.chapter++; return true; } return false; }
    if (kind === 'finish') { const had = S.finished; S.finished = true; return !had; }
    return false;
  }

  function beatsFor(S, C, thingId) {
    return (C.things[thingId].beats || []).filter(b => !S.beats[b.id] && check(S, b.when));
  }
  function finishBeat(S, beat) { S.beats[beat.id] = true; }

  // ---- marks in the rooms ("Tự điều tra", searching) -----------------------------------------------
  // The mark over a thing: 'bang' (the yellow "!"), 'talk' (a small speech bubble) or null.
  // Level 0: a "!" over whatever has something to give, as Season 1 always did. Level 1: a "!" only over
  // people not met yet, a bubble over a person met who has something new to say, nothing on objects or
  // traces. Level 2: nothing at all.
  function marker(S, C, id, lvl) {
    const t = C.things[id], open = beatsFor(S, C, id).length > 0;
    if (!lvl) return open ? 'bang' : null;
    if (lvl >= 2 || !t.npc) return null;
    if (!S.met[t.npc]) return 'bang';
    return open ? 'talk' : null;
  }
  function visit(S, room) {
    if (!Array.isArray(S.visited)) S.visited = [];
    if (!S.visited.includes(room)) S.visited.push(room);
  }
  // From level 1 a door to a room not visited yet has a mark (level 2 has no other mark at all).
  const doorMark = (S, door, lvl) => lvl >= 1 && !(Array.isArray(S.visited) && S.visited.includes(door.to));

  // ---- furniture: a short description for every kind (cases/chung.js, TT.props) --------------------
  // A case may give its own words for a kind in C.propText.
  const propText = (C, k) => (C && C.propText && C.propText[k]) || (TT.props && TT.props[k]) || null;
  // The name a piece of furniture is clicked by, or null when it is not clicked: a floor one walks on
  // (rug, path) or a kind with no description.
  const propLabel = (C, p) => { const d = propText(C, p.k); return d && !d.floor ? d.name : null; };

  // ---- thinking questions ---------------------------------------------------------------------------
  // A question flagged deduce (on the challenge, or on one question of a reading task) is the child's own
  // thinking from level 1: no explanation, the answer never shown, try again.
  const thinking = (ch, q, lvl) => lvl >= 1 && !!((q && q.deduce) || ch.deduce);
  // Whether the magnifying glass may help. From level 1 it never picks the culprit or the false statement,
  // and it stays out of thinking questions; English questions keep their help.
  const lensHelps = (type, think, lvl) => lvl < 1 || (!think && type !== 'accuse' && type !== 'contra');
  // The timeline: its notes open at level 0, closed from level 1. ch.noTimes hides the times of the
  // slots from level 1 (the child puts the events in order only).
  function timelineView(ch, lvl) {
    const noTimes = !!ch.noTimes && lvl >= 1;
    return { notesOpen: lvl < 1, slots: ch.items.map((it, i) => (noTimes ? 'Thứ ' + (i + 1) : it.t)), noTimes };
  }

  // "Find the contradiction": ch.stmt is the false statement, or a list when more than one is false.
  const contraOk = (ch, stmt, ev) => [].concat(ch.stmt).includes(stmt) && ch.ev.includes(ev);

  // "Who did it?": the detective names one person and one clue from the notebook that proves it.
  // -> {ok, who, ev, why}: why explains the first wrong pick (the person first, then the clue).
  function accuse(ch, who, ev) {
    const rightWho = who === ch.culprit, rightEv = ch.ev.includes(ev);
    const why = !rightWho ? (ch.whyWho && ch.whyWho[who]) || '' : !rightEv ? ((ch.whyE && ch.whyE[ev]) || ch.whyEv || '') : '';
    return { ok: rightWho && rightEv, who: rightWho, ev: rightEv, why };
  }

  // Stars for a challenge. A challenge id scores once, so replaying a conversation gives nothing.
  function score(S, ch, wrong, revealed) {
    if (S.chDone[ch.id]) return 0;
    const stars = revealed ? 1 : ([10, 6, 3][wrong] || 1);
    S.chDone[ch.id] = true;
    S.stars += stars;
    S.tries++;
    const clean = wrong === 0 && !revealed;
    if (clean) S.firstTry++;
    for (const w of ch.words || []) {
      const v = S.vocab[w] || (S.vocab[w] = { right: 0, wrong: 0 });
      if (clean) v.right++; else v.wrong++;
    }
    return stars;
  }

  function goals(S, C) {
    return C.chapters[S.chapter - 1].goals.map(g => ({ text: g.text, done: check(S, g.done), hints: g.hints || [] }));
  }
  function chapterDone(S, C) { return goals(S, C).every(g => g.done); }

  // The question of the current chapter: {en, vi}. A chapter without one falls back on the case summary.
  function question(S, C) {
    const ch = C.chapters[S.chapter - 1];
    if (!ch.q && !ch.qVi) return { en: '', vi: C.blurb || '' };
    return { en: ch.q || '', vi: ch.qVi || '' };
  }

  // What the top bar shows: at level 0 the next goal and a counter, at level 1 the chapter question,
  // at level 2 nothing (null). Goals still end the chapter at every level; they are just not shown.
  function goalLine(S, C, lvl) {
    if (lvl >= 2) return null;
    if (lvl === 1) { const q = question(S, C); return { label: '🔎 Câu hỏi của chương', text: q.vi || q.en, count: '' }; }
    const list = goals(S, C), next = list.find(g => !g.done);
    return { label: '🎯 Việc cần làm', text: next ? next.text : 'Đã xong mọi việc của chương này!', count: list.filter(g => g.done).length + '/' + list.length };
  }

  // Next hint for the first unfinished goal: level 1 costs 5 stars, level 2 costs 10.
  function hint(S, C) {
    const list = goals(S, C), i = list.findIndex(g => !g.done);
    if (i < 0 || !list[i].hints.length) return null;
    const key = S.chapter + ':' + i;
    const level = Math.min((S.hintAt[key] || 0) + 1, list[i].hints.length);
    if (S.hintAt[key] !== level) { S.hints++; S.hintAt[key] = level; }
    return { level, last: level === list[i].hints.length, text: list[i].hints[level - 1] };
  }
  // The magnifying glass inside a challenge: dear, so the player thinks first. used: times used in this challenge.
  const lensCost = used => [30, 50][used] || null;

  function recap(S, C) {
    return {
      chapter: S.chapter,
      title: C.chapters[S.chapter - 1].titleVi || C.chapters[S.chapter - 1].title,
      story: C.chapters[S.chapter - 1].recap,
      clues: S.clues.map(id => Object.assign({ id }, C.clues[id])),
      people: Object.keys(C.people).filter(id => S.met[id]).map(id => Object.assign({ id }, C.people[id])),
      goals: goals(S, C),
      question: question(S, C),
      // "Điều mình đã biết": the clues found so far, exactly as written on their cards.
      known: S.clues.filter(id => C.clues[id]).map(id => ({ id, en: C.clues[id].en, vi: C.clues[id].vi, desc: C.clues[id].desc, descVi: C.clues[id].descVi })),
      words: Object.keys(S.vocab).filter(id => C.vocab[id]).slice(-8).map(id => Object.assign({ id }, C.vocab[id])),
    };
  }

  function challenges(C) {
    const out = [];
    const walk = steps => { for (const s of steps || []) if (s[0] === 'ch') out.push(s[1]); };
    for (const id in C.things) {
      for (const b of C.things[id].beats || []) walk(b.steps);
      walk(C.things[id].idle);
    }
    walk(C.intro);
    for (const ch of C.chapters) walk(ch.end);
    for (const id in C.lessons || {}) if (C.lessons[id].quick) out.push(C.lessons[id].quick);
    return out;
  }

  function rank(S, C) {
    const max = challenges(C).length * 10;
    const r = C.ranks.slice().sort((a, b) => b.min - a.min).find(x => S.stars >= x.min) || C.ranks[0];
    return { title: r.title, stars: S.stars, max };
  }

  // Words answered wrong come back once as a quick "what does it mean?" question.
  function review(S, C, n) {
    const ids = Object.keys(C.vocab);
    const due = Object.keys(S.vocab).filter(id => C.vocab[id] && S.vocab[id].wrong > (S.vocab[id].rev || 0)).slice(0, n);
    return due.map(id => {
      S.vocab[id].rev = S.vocab[id].wrong;
      const at = ids.indexOf(id);
      const others = [1, 2].map(k => C.vocab[ids[(at + k * 3 + 1) % ids.length]]).filter(v => v && v.vi !== C.vocab[id].vi);
      return {
        id: 'rev_' + id + '_' + S.chapter + '_' + S.vocab[id].wrong, type: 'mcq', words: [id],
        q: 'Ôn lại: “' + C.vocab[id].en + '” nghĩa là gì?',
        opts: [{ t: C.vocab[id].vi, ok: true }].concat(others.map(v => ({ t: v.vi, why: '“' + v.en + '” mới là ' + v.vi + '.' }))),
      };
    });
  }

  // "word=nghĩa" lines -> {word: nghĩa}
  function parseDict(text) {
    const d = {};
    for (const line of text.split('\n')) {
      const i = line.indexOf('=');
      if (i > 0) d[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim();
    }
    return d;
  }

  function index(C) {
    if (C._idx) return C._idx;
    const idx = {};
    for (const w in C.dict || {}) idx[w] = { key: w, vi: C.dict[w], core: false };
    for (const id in C.vocab || {}) {
      const v = C.vocab[id], hit = { key: id, vi: v.vi, core: true };
      for (const f of [v.en].concat(v.forms || [])) idx[f.toLowerCase()] = hit;
    }
    Object.defineProperty(C, '_idx', { value: idx, enumerable: false });
    return idx;
  }

  // Finds the dictionary entry for a word as written, trying common English endings.
  function lookup(C, word) {
    const idx = index(C);
    let w = String(word).toLowerCase().replace(/[’‘]/g, "'");
    const tries = [w];
    if (w.endsWith("'s")) { w = w.slice(0, -2); tries.push(w); }
    const strip = (suffix, add) => { if (w.endsWith(suffix) && w.length > suffix.length + 1) tries.push(w.slice(0, -suffix.length) + (add || '')); };
    strip('ies', 'y'); strip('ied', 'y'); strip('es'); strip('s'); strip('ed'); strip('d'); strip('ing'); strip('ing', 'e');
    for (const suffix of ['ed', 'ing']) {
      const m = new RegExp('^(.*)([b-df-hj-np-tv-z])\\2' + suffix + '$').exec(w);
      if (m) tries.push(m[1] + m[2]);
    }
    for (const t of tries) if (idx[t]) return idx[t];
    return null;
  }

  // Splits English text into pieces. Pieces with a `hit` are words the player can click for the meaning.
  function tokens(C, text) {
    const idx = index(C);
    const names = new Set((C.names || []).map(n => n.toLowerCase()));
    // Whole words of any alphabet are cut out, so a Vietnamese word (Tiếng, lần) stays in one piece and
    // is never looked up as English.
    const parts = String(text).match(/[ap]\.m\.|\p{L}+(?:['’]\p{L}+)*|[^\p{L}]+/gu) || [];
    const out = [];
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (!/^[A-Za-z]/.test(p) || /[^A-Za-z.'’]/.test(p)) { out.push({ t: p }); continue; }
      // A letter glued to a digit (6A, 4:30 p.m. handled by dict) is a label, not a word.
      const prev = out.length ? out[out.length - 1].t : '';
      if (/\d$/.test(prev) && p.length === 1) { out.push({ t: p }); continue; }
      let joined = null;
      for (const span of [3, 2]) {
        const end = i + (span - 1) * 2;
        if (end < parts.length && parts.slice(i, end + 1).every((x, k) => (k % 2 ? x === ' ' : /^[A-Za-z]/.test(x)))) {
          const phrase = parts.slice(i, end + 1).join('');
          if (idx[phrase.toLowerCase()]) { joined = { t: phrase, hit: idx[phrase.toLowerCase()] }; i = end; break; }
        }
      }
      if (joined) { out.push(joined); continue; }
      if (/^[ap]\.m\.$/.test(p)) { out.push(idx[p] ? { t: p, hit: idx[p] } : { t: p }); continue; }
      if (names.has(p.replace(/['’]s$/, '').toLowerCase())) { out.push({ t: p }); continue; }
      const hit = lookup(C, p);
      out.push(hit ? { t: p, hit } : { t: p, unknown: true });
    }
    return out;
  }

  function unknownWords(C, text) {
    return tokens(C, text).filter(t => t.unknown).map(t => t.t);
  }

  // A save read from storage or from a file may be damaged or hand-edited. Returns it made safe to play,
  // or null when it is not a save of this case at all.
  function repair(S, C) {
    if (!S || typeof S !== 'object' || Array.isArray(S) || S.v !== 1 || S.caseId !== C.id) return null;
    const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
    const num = v => (typeof v === 'number' && isFinite(v) && v >= 0 ? v : 0);
    const ids = (list, known) => (Array.isArray(list) ? list.filter((id, i) => typeof id === 'string' && known[id] && list.indexOf(id) === i) : []);
    const n = C.chapters.length;
    S.chapter = Number.isInteger(S.chapter) ? Math.min(Math.max(S.chapter, 1), n) : 1;
    const inRoom = typeof S.x === 'number' && typeof S.y === 'number' && S.x >= 1 && S.x <= 19 && S.y >= 1 && S.y <= 8;
    if (!(C.rooms && C.rooms[S.room]) || !inRoom) { S.room = C.start.room; S.x = C.start.x; S.y = C.start.y; }
    if (!['up', 'down', 'left', 'right', 'up-left', 'up-right', 'down-left', 'down-right'].includes(S.dir)) S.dir = 'down';
    for (const k of ['flags', 'met', 'beats', 'chDone', 'hintAt']) S[k] = obj(S[k]);
    S.clues = ids(S.clues, C.clues); S.stmts = ids(S.stmts, C.statements || {}); S.lessons = ids(S.lessons, C.lessons || {});
    const vocab = {}, old = obj(S.vocab);
    for (const id in old) if (C.vocab[id] && old[id] && typeof old[id] === 'object') {
      vocab[id] = { right: num(old[id].right), wrong: num(old[id].wrong) };
      if (old[id].rev !== undefined) vocab[id].rev = num(old[id].rev);
    }
    S.vocab = vocab;
    for (const k of ['stars', 'tries', 'firstTry', 'hints', 'time']) S[k] = num(S[k]);
    const cur = S.cur;
    S.cur = cur && typeof cur === 'object' && typeof cur.thing === 'string' && typeof cur.beat === 'string' && Number.isInteger(cur.i) && cur.i >= 0 ? { thing: cur.thing, beat: cur.beat, i: cur.i } : null;
    if (S.cur && Number.isInteger(cur.wrong) && cur.wrong > 0) S.cur.wrong = Math.min(cur.wrong, 3);
    S.finished = !!S.finished;
    S.rev = Number.isInteger(S.rev) && S.rev >= 0 ? S.rev : 0;
    S.visited = ids(S.visited, C.rooms);
    return S;
  }

  // ---- saves of a case that has been rewritten since (C.rev) ---------------------------------------
  // S.cur resumes by step index, which means nothing once the lines of a case have changed.
  const revChanged = (S, C) => !S.finished && (S.rev || 0) !== (C.rev || 0);

  // Plays the case as a player who does everything available, up to the start of chapter n.
  // Returns that save, or null when the content cannot get there this way.
  function replayTo(C, n) {
    const S = newCase(C);
    const run = steps => { for (const s of steps || []) apply(S, C, s); };
    run(C.intro);
    for (let guard = 0; S.chapter < n && guard < 1000; guard++) {
      if (chapterDone(S, C)) { run(C.chapters[S.chapter - 1].end); continue; }
      let moved = false;
      for (const id in C.things) {
        if (!check(S, C.things[id].when)) continue;
        for (const b of beatsFor(S, C, id)) { run(b.steps); finishBeat(S, b); moved = true; }
      }
      if (!moved) return null;
    }
    return S.chapter === n ? S : null;
  }

  // "Chơi lại chương này?": the current chapter starts again from what the new content gives at its
  // start. Stars, answered challenges, words, lessons, hints and time are kept; the film is not shown again.
  // Chapter 1 starts the case again from its intro. If the new content cannot be replayed to the chapter,
  // what was found is kept and only the step index is dropped.
  function restartChapter(S, C) {
    const n = S.chapter;
    const R = n > 1 ? replayTo(C, n) : newCase(C);
    if (!R) { S.cur = null; S.rev = C.rev || 0; return S; }
    for (const k of ['stars', 'tries', 'firstTry', 'hints', 'time']) R[k] = S[k];
    R.chDone = Object.assign({}, S.chDone);
    R.hintAt = Object.assign({}, S.hintAt);
    R.vocab = Object.assign({}, R.vocab, S.vocab);
    R.lessons = S.lessons.concat(R.lessons.filter(id => !S.lessons.includes(id)));
    R.visited = (S.visited || []).slice();
    if (S.flags.opening) R.flags.opening = true;
    if (n > 1) { R.room = S.room; R.x = S.x; R.y = S.y; R.dir = S.dir; }
    R.cur = null;
    R.rev = C.rev || 0;
    return R;
  }

  // The verb a past form comes from (saw -> see), or null when the word is not a past verb.
  // For players who have not learnt the past yet (Global Success 6, Unit 8).
  const IRREGULAR = { was: 'is', were: 'are', "wasn't": "isn't", "weren't": "aren't", did: 'do', "didn't": "don't", saw: 'see', took: 'take', hid: 'hide', broke: 'break', went: 'go', bought: 'buy', found: 'find', lost: 'lose', came: 'come', said: 'say', had: 'have', drew: 'draw', told: 'tell', knew: 'know', made: 'make', got: 'get', ate: 'eat', thought: 'think', wore: 'wear', gave: 'give', left: 'leave', ran: 'run', sat: 'sit', stood: 'stand', wrote: 'write', heard: 'hear', forgot: 'forget' };
  function pastBase(C, word) {
    const w = String(word).toLowerCase().replace(/’/g, "'");
    if (IRREGULAR[w]) return IRREGULAR[w];
    if (!/ed$/.test(w)) return null;
    const own = index(C)[w];
    if (own && !own.core) { const m = /quá khứ của ([a-z]+)/.exec(own.vi); return m ? m[1] : null; }   // closed, scared: words of their own
    const hit = own || lookup(C, w);
    if (!hit) return null;
    const base = hit.core ? C.vocab[hit.key].en : hit.key;
    return base !== w ? base : null;
  }

  // The notes that say when something happened: what is needed to put the timeline in order.
  const TIMED = /\d:\d\d|o'clock/i;
  function timedNotes(S, C) {
    const out = [];
    for (const id of S.stmts) { const s = C.statements[id]; if (s && TIMED.test(s.en)) out.push({ id, who: C.people[s.who].name, en: s.en, vi: s.vi }); }
    for (const id of S.clues) { const c = C.clues[id]; if (c && TIMED.test(c.desc)) out.push({ id, who: c.en, en: c.desc, vi: c.descVi }); }
    return out;
  }

  TT.level = level;
  TT.state = {
    level, profileLevel, question, marker, visit, doorMark, propText, propLabel, thinking, lensHelps, timelineView, goalLine, revChanged, replayTo, restartChapter,
    timedNotes, pastBase, lensCost, newCase, check, apply, beatsFor, finishBeat, score, goals, chapterDone, hint, recap,
    challenges, rank, review, parseDict, lookup, tokens, unknownWords, repair, contraOk, accuse,
  };
})();
