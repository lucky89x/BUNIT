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
      // "Hỏi bác Long" (from level 1): rungs opened [{k: goal key, r: rung, free}], their price in case
      // stars, the time really played, wrong answers in the place the child is at, the safety net's memory.
      hintLog: [], hintCost: 0, activeMs: 0, wrong: null, net: null,
      accWrong: 0,         // wrong answers in the final decision ("Một phát ăn ngay")
      shown: [],           // "Đưa ra…": the cards shown, as 'clueId@thingId'
      penalty: 0,          // case stars lost to wrong final decisions (from level 1), taken off like hintCost
      lock: null,          // the wait after a wrong final decision: {at: challenge id, until: ms, n: wrong so far}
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
        else if (kind === 'shown') ok = Array.isArray(S.shown) && S.shown.includes(id);
        else throw new Error('Unknown condition: ' + tok);
      }
      return neg ? !ok : ok;
    });
  }

  // A 'say' or 'nar' step may end with {when: [...]}: it is played only when that holds, so one line can be
  // for some players only (oldbook greets a child who met Mrs. Nga in VT01). A step skipped keeps its place
  // in the list, so a save that points at a step index still finds the same line.
  function stepWhen(step) {
    const o = step[0] === 'say' ? step[4] : step[0] === 'nar' ? step[2] : null;
    return o && typeof o === 'object' && Array.isArray(o.when) ? o.when : null;
  }
  const stepOn = (S, step) => check(S, stepWhen(step));
  // Flags another case leaves for this one: C.carry = {flagId: caseId}. saveOf(caseId) gives that case's save
  // on this profile (or null). Returns true when a flag was added.
  function carry(S, C, saveOf) {
    let added = false;
    for (const f in (C && C.carry) || {}) {
      const o = saveOf(C.carry[f]);
      if (o && typeof o === 'object' && o.flags && o.flags[f] === true && !S.flags[f]) { S.flags[f] = true; added = true; }
    }
    return added;
  }

  // Applies the lasting effect of one step. Returns true when progress changed.
  function apply(S, C, step) {
    if (!stepOn(S, step)) return false;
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

  // ---- "Đưa ra…": showing a clue card to a person or a thing (every level) ---------------------------
  // thing.show = { [clueId]: steps or {when, steps}, '*': steps }. The matching lines run when that card is
  // shown there; any other card runs the '*' lines, or a shrug. Once a card has been shown, showing it again
  // replays its lines but never moves the story on twice (no 'chapter', no 'finish').
  const SHRUG = { npc: ["Sorry, I don't know.", 'Xin lỗi, tôi không biết.'], thing: ['Nothing happens.', 'Không có gì xảy ra.'] };
  const showable = C => Object.values(C.things || {}).some(t => t.show && Object.keys(t.show).some(k => k !== '*'));
  const showList = S => (Array.isArray(S.shown) ? S.shown : (S.shown = []));
  function markShown(S, key) { const l = showList(S); if (!l.includes(key)) l.push(key); }
  // The lines a show entry runs and its condition, from either form.
  const showEntry = v => (Array.isArray(v) ? { when: null, steps: v } : v && Array.isArray(v.steps) ? { when: v.when || null, steps: v.steps } : null);
  // -> {key, match, first, steps} for showing card to thing (a thing id, or '~n' for furniture).
  function showFor(S, C, thingId, card) {
    const t = C.things[thingId], key = card + '@' + thingId, map = (t && t.show) || {};
    const e = card !== '*' ? showEntry(map[card]) : null;
    if (e && check(S, e.when)) {
      const first = !showList(S).includes(key);
      return { key, match: true, first, steps: first ? e.steps : e.steps.filter(s => s[0] !== 'chapter' && s[0] !== 'finish') };
    }
    const any = showEntry(map['*']);
    const shrug = t && t.npc ? [['say', t.npc, SHRUG.npc[0], SHRUG.npc[1]]] : [['say', 'me', SHRUG.thing[0], SHRUG.thing[1]]];
    return { key, match: false, first: false, steps: any ? any.steps : shrug };
  }
  // The shows a player can still do at a thing: the card is held, not shown there yet, and its when holds.
  function showsFor(S, C, thingId) {
    const map = (C.things[thingId] && C.things[thingId].show) || {}, out = [];
    for (const card in map) {
      if (card === '*' || !S.clues.includes(card) || showList(S).includes(card + '@' + thingId)) continue;
      const e = showEntry(map[card]);
      if (e && check(S, e.when)) out.push({ card, thing: thingId, key: card + '@' + thingId, steps: e.steps });
    }
    return out;
  }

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

  // ---- accuse v2: a person and cards of different kinds (only when the accuse step has groups) --------
  // ch = { who, culprit, evid, groups: {time: [ids], place, object, look}, ev: [proving ids], weak?: [ids],
  //        need: 2, excludes: {clueId: [people it rules out]}, whyWho?: {person: 'vi' | [en, vi]}, why }
  // Each card shows the icon of its kind. Two proving cards of the same kind count once. A card that proves
  // nothing spoils the proof (so picking every card does not work); a weak card (true, but proving nothing
  // alone, like the STAFF line) neither counts nor spoils.
  const GROUPS = {
    time: { icon: '⏰', vi: 'Lúc nào?' }, place: { icon: '📍', vi: 'Ở đâu?' },
    object: { icon: '🔧', vi: 'Đồ vật gì?' }, look: { icon: '👤', vi: 'Trông thế nào?' },
  };
  function groupOf(ch, id) {
    for (const g in ch.groups || {}) if ((ch.groups[g] || []).includes(id)) return g;
    return null;
  }
  const needOf = ch => ch.need || 2;
  function accuse2(ch, who, picks) {
    const valid = picks.filter(id => ch.ev.includes(id));
    const bad = picks.filter(id => !ch.ev.includes(id) && !(ch.weak || []).includes(id));
    const groups = new Set(valid.map(id => groupOf(ch, id)).filter(Boolean)).size;
    const rightWho = who === ch.culprit, proof = !bad.length && groups >= needOf(ch);
    return { ok: rightWho && proof, who: rightWho, proof, groups, need: needOf(ch), bad };
  }
  const NOT_ENOUGH = 'Chưa đủ chứng cứ, cháu tìm thêm đi.';
  // What a wrong decision is told: {en?, vi}. From level 1 only "not enough proof" or the short whyWho line
  // the author wrote for that person (a pointer back to the notebook), never why or who. Level 0 explains.
  function accuseLine(ch, who, r, lvl) {
    const line = v => (Array.isArray(v) ? { en: v[0], vi: v[1] } : { vi: v });
    const own = !r.who && ch.whyWho && ch.whyWho[who];
    if (own) return line(own);
    if (lvl >= 1) return { vi: NOT_ENOUGH };
    if (!r.who) return { vi: 'Chưa đúng người. Đọc lại sổ tay rồi thử lại nhé.' };
    if (r.bad.length) return { vi: (ch.whyE && ch.whyE[r.bad[0]]) || ch.whyEv || 'Có một thẻ chưa chứng minh được gì. Bỏ nó ra và chọn thẻ khác.' };
    return { vi: 'Chưa đủ chứng cứ: cần ' + needOf(ch) + ' thẻ có hình khác nhau, thẻ nào cũng phải chứng minh được. Hai thẻ cùng hình chỉ tính là một.' };
  }
  // A right answer from the cards held: the culprit and one proving card of each kind until enough, or null.
  function proofKey(ch, held) {
    const ev = [], seen = new Set();
    for (const id of ch.ev) {
      const g = groupOf(ch, id);
      if (!held.includes(id) || !g || seen.has(g)) continue;
      seen.add(g); ev.push(id);
      if (ev.length >= needOf(ch)) return { who: ch.culprit, ev };
    }
    return null;
  }
  // What the autoplayers need to play a case of the new kind: the shows that move the story and the proof
  // of each decision of the new kind (read from the content itself).
  function answerKey(C) {
    const shows = [];
    for (const id in C.things) for (const card in C.things[id].show || {}) {
      const e = card !== '*' && showEntry(C.things[id].show[card]);
      if (e) shows.push({ thing: id, card, when: e.when });
    }
    const accuse = {};
    for (const ch of challenges(C)) if (ch.type === 'accuse' && ch.groups) accuse[ch.id] = proofKey(ch, ch.evid);
    return { shows, accuse };
  }
  // A wrong final decision from level 1: 5 case stars (level 2: 10) and a minute to wait.
  const WAIT_MS = 60 * 1000;
  function missAccuse(S, ch, lvl, now, wrong) {
    const cost = lvl >= 2 ? 10 : 5, until = now + WAIT_MS;
    S.penalty = (S.penalty || 0) + cost;
    S.lock = { at: ch.id, until, n: wrong || 0 };
    return { cost, until };
  }
  // Seconds still to wait before deciding again (never more than a minute, even with the clock turned back).
  function lockLeft(S, chId, now) {
    if (!S.lock || S.lock.at !== chId) return 0;
    return Math.max(0, Math.min(WAIT_MS / 1000, Math.ceil((S.lock.until - now) / 1000)));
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

  // The Dịch button and the Vietnamese under English lines: language help at levels 0 and 1, none at level 2.
  const translates = lvl => !(lvl >= 2);

  // Level 0 "Chỉ đường": the next hint for the first unfinished goal, two levels, free (being lost is not
  // the lesson). S.hints counts how often it was asked. From level 1 "Hỏi bác Long" (ladder, ask) is used.
  function hint(S, C) {
    const list = goals(S, C), i = list.findIndex(g => !g.done);
    if (i < 0 || !list[i].hints.length) return null;
    const key = S.chapter + ':' + i;
    const level = Math.min((S.hintAt[key] || 0) + 1, list[i].hints.length);
    if (S.hintAt[key] !== level) { S.hints++; S.hintAt[key] = level; }
    return { level, last: level === list[i].hints.length, text: list[i].hints[level - 1] };
  }

  // ---- "Hỏi bác Long": help that points at places, never at the answer (from level 1) ---------------
  // Three rungs for the first unfinished goal, from goal.hints2 or else the chapter's hints2:
  //   [{ where: 'vi' }, { compare: [clueOrStatementA, B] }, { reveal: 'vi' }]
  // A goal without any falls back on its two old hints: rung 1 = hint 1, rung 3 = hint 2 ("lộ đáp án").
  // Each rung is paid once in case stars (S.hintCost, taken off the case score at the end, never from the
  // wallet); seeing an open rung again is free.
  const HINT_PRICE = [5, 10, 20];
  const COMPARE_LINE = 'Đặt hai thứ này cạnh nhau xem.';
  const hintBy = C => (C && C.hintBy) || 'long';
  // Who lets slip the free rung-1 line of the safety net: Lan, else Phong, else the grown-up of the case.
  const friend = C => (C.people && C.people.lan ? 'lan' : C.people && C.people.phong ? 'phong' : hintBy(C));
  // A hint written in the grown-up's voice, said by a friend of the child instead (rung 1 of the safety net):
  // "cháu" becomes "cậu", and the grown-up's own word for themself ("bác", "bà") becomes their name ("bác Long").
  // A word already followed by a name (Bác Nga, bà Lụa) stays as it is.
  function friendVoice(text, grownUp) {
    const self = grownUp.split(' ')[0];
    const cap = w => w.charAt(0).toUpperCase() + w.slice(1);
    return String(text)
      .replace(/(^|[^\p{L}])(c|C)háu(?![\p{L}])/gu, (m, a, c) => a + (c === 'C' ? 'Cậu' : 'cậu'))
      .replace(new RegExp('(^|[^\\p{L}])(' + self + '|' + cap(self) + ')(?![\\p{L}])(?!\\s+\\p{Lu})', 'gu'), (m, a, w) => a + (w === self ? grownUp : cap(grownUp)));
  }
  const log = S => (Array.isArray(S.hintLog) ? S.hintLog : (S.hintLog = []));
  function ladder(S, C) {
    const ch = C.chapters[S.chapter - 1], i = goals(S, C).findIndex(g => !g.done);
    if (i < 0) return null;
    const g = ch.goals[i], own = g.hints2 || null, h2 = own || ch.hints2 || null;
    const key = S.chapter + ':' + (own || !h2 ? i : '*');
    const rungs = [];
    const add = (n, r) => rungs.push(Object.assign({ n, price: HINT_PRICE[n - 1] }, r));
    if (h2) {
      const by = k => h2.find(x => x && x[k]);
      if (by('where')) add(1, { kind: 'where', text: by('where').where });
      if (by('compare')) add(2, { kind: 'compare', ids: by('compare').compare.slice(0, 2), text: COMPARE_LINE });
      if (by('reveal')) add(3, { kind: 'reveal', text: by('reveal').reveal, label: 'lộ bớt đáp án' });
    } else {
      const h = g.hints || [];
      if (h[0]) add(1, { kind: 'where', text: h[0] });
      if (h[1]) add(3, { kind: 'reveal', text: h[1], label: 'lộ đáp án' });
    }
    return rungs.length ? { key, goal: g.text, rungs } : null;
  }
  // The rungs open for a goal key, in order.
  const opened = (S, key) => log(S).filter(e => e.k === key).map(e => e.r).sort((a, b) => a - b);
  function open(S, key, r, free) {
    if (opened(S, key).includes(r)) return false;
    log(S).push({ k: key, r, free: !!free });
    return true;
  }
  // Buys the next rung not open yet. Returns that rung, or null when there is nothing more to ask.
  function ask(S, C) {
    const L = ladder(S, C);
    if (!L) return null;
    const have = opened(S, L.key), r = L.rungs.find(x => !have.includes(x.n));
    if (!r) return null;
    open(S, L.key, r.n, false);
    S.hintCost = (S.hintCost || 0) + r.price;
    return r;
  }
  // What was taken off the case score, for the end screen and the top bar: '' or ' (đã trừ …)'.
  function deducted(S) {
    const parts = [];
    if (S.hintCost) parts.push(S.hintCost + ' sao gợi ý');
    if (S.penalty) parts.push(S.penalty + ' sao kết luận sai');
    return parts.length ? ' (đã trừ ' + parts.join(', ') + ')' : '';
  }
  // How many rungs were paid for (free help from the safety net does not count).
  const asked = S => log(S).filter(e => !e.free).length;
  // The case score: stars won minus what the hints cost, never below 0.
  // Wrong final decisions (S.penalty) are taken off the same way.
  const caseStars = S => Math.max(0, (S.stars || 0) - (S.hintCost || 0) - (S.penalty || 0));
  // The two cards the notebook lights up while rung 2 of the current goal is open, or null.
  function compareNow(S, C) {
    const L = ladder(S, C);
    if (!L || !opened(S, L.key).includes(2)) return null;
    const r = L.rungs.find(x => x.n === 2);
    return r ? r.ids : null;
  }

  // ---- time really played and the safety net ----------------------------------------------------------
  // S.time counts every frame; S.activeMs only while the child has pressed a key or clicked in the last minute.
  const IDLE_MS = 60 * 1000;
  function tick(S, dtMs, sinceInputMs) {
    if (!(sinceInputMs < IDLE_MS)) return false;
    S.activeMs = (S.activeMs || 0) + dtMs;
    return true;
  }
  // When the free help comes (minutes of active play without progress; wrong answers in one place).
  // Level 1: rung 1 at 4 min, rung 2 at 8 min or 3 wrong, the offer of rung 3 at 15 min or 6 wrong.
  // Level 2: rung 1 at 10 min, the offer at 25 min or 6 wrong (no compare rung: level 2 is for strong
  // detectives, and the hint button is gone there too). Level 0 has no net: its hints are free anyway.
  const NET = { 1: { min: [4, 8, 15], wrong: [null, 3, 6] }, 2: { min: [10, null, 25], wrong: [null, null, 6] } };
  // Progress = a new clue, a beat done or a new chapter.
  // A card shown ("Đưa ra…") counts too.
  const progressSig = S => S.chapter + '|' + S.clues.length + '|' + Object.keys(S.beats).length + (Array.isArray(S.shown) && S.shown.length ? '|' + S.shown.length : '');
  function wrongAt(S, place) {
    if (!S.wrong || S.wrong.at !== place) S.wrong = { at: place, n: 0 };
    return ++S.wrong.n;
  }
  const wrongDone = S => { S.wrong = null; };
  // A card shown where it means nothing ("Đưa ra…") is a wrong answer at that place too.
  const SHOW_AT = 'show@';
  const showMissed = (S, thingId) => wrongAt(S, SHOW_AT + thingId);
  // The help the safety net gives now, or null: {n, kind, text, ids?, by, offer, key}. Notices progress
  // as it goes (the game asks about every second), which starts the waiting again.
  function netDue(S, C, lvl) {
    const rule = NET[lvl];
    if (!rule) return null;
    const sig = progressSig(S);
    if (!S.net || typeof S.net !== 'object') S.net = { sig, at: 0, given: 0 };
    if (S.net.sig !== sig) {
      S.net = { sig, at: S.activeMs || 0, given: 0 };
      // progress forgets wrong cards shown (a challenge keeps its own count until it closes)
      if (S.wrong && S.wrong.at.startsWith(SHOW_AT)) S.wrong = null;
    }
    const mins = ((S.activeMs || 0) - S.net.at) / 60000, wrong = S.wrong ? S.wrong.n : 0;
    let want = 0;
    for (let r = 1; r <= 3; r++) if ((rule.min[r - 1] !== null && mins >= rule.min[r - 1]) || (rule.wrong[r - 1] !== null && wrong >= rule.wrong[r - 1])) want = r;
    const L = want && ladder(S, C);
    if (!L) return null;
    const have = opened(S, L.key);
    const r = L.rungs.filter(x => x.n <= want && x.n > S.net.given && !have.includes(x.n)).pop();
    if (!r) return null;
    return Object.assign({}, r, { key: L.key, by: r.n === 1 ? friend(C) : hintBy(C), offer: r.n === 3 });
  }
  // The net has given (or offered) this help: accepted opens the rung for free, for good.
  function netGive(S, C, due, accepted) {
    if (!due) return;
    if (accepted) open(S, due.key, due.n, true);
    S.net.given = Math.max(S.net.given, due.n);
  }

  // ---- badges at the end of a case (from level 1), kept on the profile -----------------------------
  const BADGES = {
    tuPha: { name: 'Tự phá án', about: 'Phá án mà không hỏi bác Long lần nào.' },
    motPhat: { name: 'Một phát ăn ngay', about: 'Kết luận đúng ngay lần đầu.' },
  };
  // The final decision was answered with this many wrong tries.
  const accused = (S, wrong) => { S.accWrong = (S.accWrong || 0) + (wrong || 0); };
  function badges(S, C, lvl) {
    if (!(lvl >= 1)) return [];
    const out = [];
    if (asked(S) === 0) out.push('tuPha');
    const acc = challenges(C).filter(c => c.type === 'accuse');
    if (acc.length && acc.every(c => S.chDone[c.id]) && !S.accWrong) out.push('motPhat');
    return out;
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
      for (const card in C.things[id].show || {}) { const e = showEntry(C.things[id].show[card]); if (e) walk(e.steps); }
    }
    walk(C.intro);
    for (const ch of C.chapters) walk(ch.end);
    for (const id in C.lessons || {}) if (C.lessons[id].quick) out.push(C.lessons[id].quick);
    return out;
  }

  function rank(S, C) {
    const max = challenges(C).length * 10, stars = caseStars(S);
    const r = C.ranks.slice().sort((a, b) => b.min - a.min).find(x => stars >= x.min) || C.ranks[0];
    return { title: r.title, stars, max };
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
    // "Hỏi bác Long" and the safety net (all optional: a save from before has nothing paid).
    for (const k of ['hintCost', 'activeMs', 'accWrong']) S[k] = num(S[k]);
    const seen = {};
    S.hintLog = (Array.isArray(S.hintLog) ? S.hintLog : []).filter(e => e && typeof e === 'object' && typeof e.k === 'string' && [1, 2, 3].includes(e.r) && !seen[e.k + '#' + e.r] && (seen[e.k + '#' + e.r] = true))
      .slice(0, 300).map(e => ({ k: e.k, r: e.r, free: e.free === true }));
    const w = S.wrong;
    S.wrong = w && typeof w === 'object' && typeof w.at === 'string' && Number.isInteger(w.n) && w.n > 0 ? { at: w.at, n: w.n } : null;
    const nt = S.net;
    S.net = nt && typeof nt === 'object' && typeof nt.sig === 'string' && num(nt.at) === nt.at && [0, 1, 2, 3].includes(nt.given) ? { sig: nt.sig, at: nt.at, given: nt.given } : null;
    // "Đưa ra…" and the wait after a wrong final decision (optional too).
    S.shown = (Array.isArray(S.shown) ? S.shown : []).filter((k, i, l) => {
      if (typeof k !== 'string' || l.indexOf(k) !== i) return false;
      const at = k.indexOf('@'), card = k.slice(0, at), thing = k.slice(at + 1);
      return at > 0 && !!C.clues[card] && (!!C.things[thing] || /^~\d+$/.test(thing));
    });
    S.penalty = num(S.penalty);
    const lk = S.lock;
    S.lock = lk && typeof lk === 'object' && typeof lk.at === 'string' && num(lk.until) === lk.until ? { at: lk.at, until: lk.until, n: Number.isInteger(lk.n) && lk.n > 0 ? lk.n : 0 } : null;
    return S;
  }

  // The intro of the case has been played: the game sets flags.intro when it ends. Saves made before that
  // (and cases whose own intro flag has another name) count as past it once anything after it was done.
  function introPlayed(S) {
    if (S.flags && S.flags.intro) return true;
    if (S.cur && S.cur.thing === '@intro') return false;
    return S.chapter > 1 || Object.keys(S.beats || {}).length > 0 || (S.clues || []).length > 0 || (S.stmts || []).length > 0 || Object.keys(S.chDone || {}).length > 0;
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
        for (const x of showsFor(S, C, id)) { run(x.steps); markShown(S, x.key); moved = true; }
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
    R.hintLog = (S.hintLog || []).slice();
    for (const k of ['hintCost', 'activeMs', 'accWrong', 'penalty']) R[k] = S[k] || 0;
    R.net = { sig: progressSig(R), at: R.activeMs, given: 0 };
    if (S.flags.opening) R.flags.opening = true;
    if (n > 1) { R.room = S.room; R.x = S.x; R.y = S.y; R.dir = S.dir; R.flags.intro = true; }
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
    deducted, showMissed, showable, showFor, showsFor, markShown, SHRUG, GROUPS, groupOf, accuse2, accuseLine, proofKey, answerKey, missAccuse, lockLeft, WAIT_MS,
    ladder, opened, ask, asked, caseStars, compareNow, hintBy, friend, friendVoice, tick, netDue, netGive, wrongAt, wrongDone, accused, badges, BADGES, HINT_PRICE,
    level, profileLevel, question, marker, visit, doorMark, propText, propLabel, thinking, lensHelps, timelineView, goalLine, translates, revChanged, replayTo, restartChapter, introPlayed,
    timedNotes, pastBase, lensCost, newCase, check, stepWhen, stepOn, carry, apply, beatsFor, finishBeat, score, goals, chapterDone, hint, recap,
    challenges, rank, review, parseDict, lookup, tokens, unknownWords, repair, contraOk, accuse,
  };
})();
