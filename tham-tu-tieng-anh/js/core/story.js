// The long story that runs through the cases (cases/mua-1.js): what hangs on the investigation board,
// which paper cranes have been found, which newspapers have come out, what is still unread, and which
// case opens which. Pure: works on a profile and the case content, no DOM.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const all = () => Object.values(TT.cases || {}).sort((a, b) => (a.order || 0) - (b.order || 0));
  // Solved once is solved for good; a finished case in the save counts too.
  function won(profile, id) {
    const S = profile.cases && profile.cases[id];
    return !!((profile.solved && profile.solved[id]) || (S && typeof S === 'object' && S.finished === true));
  }
  const seenOf = (profile, kind) => (profile.seen && profile.seen[kind]) || {};

  // The cases a case still waits for.
  const waits = (profile, C) => (C.after || []).map(id => TT.cases[id]).filter(X => X && !won(profile, X.id));
  // The cases that were waiting for this one and can begin now.
  const opens = (profile, id) => all().filter(C => (C.after || []).includes(id) && !won(profile, C.id) && !waits(profile, C).length);

  // The investigation board: the threads that have at least one note, the red strings between them, the row of cranes.
  function board(profile) {
    const season = TT.season, read = seenOf(profile, 'notes'), done = all().filter(C => won(profile, C.id));
    const threads = [];
    for (const t of season.threads) {
      const notes = done.flatMap(C => (C.notes || []).filter(n => n.thread === t.id).map(n => ({ id: n.id, case: C.id, text: n.text, fresh: !read[n.id] })));
      if (notes.length) threads.push(Object.assign({}, t, { notes }));
    }
    const shown = new Set(threads.map(t => t.id)), links = [];
    for (const C of done) for (const l of C.links || []) {
      if (shown.has(l[0]) && shown.has(l[1]) && !links.some(k => k.includes(l[0]) && k.includes(l[1]))) links.push([l[0], l[1]]);
    }
    const cranes = Array.from({ length: season.cranes }, () => null);
    for (const C of done) if (C.crane) cranes[C.crane.n - 1] = { case: C.id, word: C.crane.word };
    // Mrs. Nga's case cabinet: the add-ons installed and how many are solved (only installed ones count, so the
    // number never jumps by itself).
    const addons = all().filter(C => C.addon);
    const cabinet = { done: addons.filter(C => won(profile, C.id)).length, total: addons.length };
    return { threads, waiting: season.threads.length - threads.length, links, cranes, cabinet };
  }

  // The newspapers that have come out: one after each solved case that has an article.
  function papers(profile) {
    const read = seenOf(profile, 'news');
    return all().filter(C => C.news && won(profile, C.id)).map(C => Object.assign({ case: C.id, fresh: !read[C.id] }, C.news)).sort((a, b) => a.no - b.no);
  }

  // How many notes and newspapers are still unread.
  function fresh(profile) {
    return board(profile).threads.reduce((n, t) => n + t.notes.filter(x => x.fresh).length, 0) + papers(profile).filter(p => p.fresh).length;
  }

  // Marks notes or newspapers as read. Returns true when something changed.
  function see(profile, kind, ids) {
    if (!profile.seen || typeof profile.seen !== 'object') profile.seen = { notes: {}, news: {} };
    const map = profile.seen[kind] || (profile.seen[kind] = {});
    let changed = false;
    for (const id of ids) if (!map[id]) { map[id] = true; changed = true; }
    return changed;
  }

  TT.story = { won, waits, opens, board, papers, fresh, see };
})();
