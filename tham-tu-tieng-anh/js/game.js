// The game itself: joins the world, the conversations, the challenges and the save file.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const ui = TT.ui, el = TT.util.el, store = TT.store, st = TT.state;
  const $ = id => document.getElementById(id);
  const MOVE = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' };
  // The same keys by their place on the keyboard: a Vietnamese typing tool (Unikey) can turn the letter W into "ư".
  const CODE = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', KeyE: 'e', KeyN: 'n', KeyH: 'h', KeyF: 'f' };
  const keyOf = e => CODE[e.code] || (e.key.length === 1 ? e.key.toLowerCase() : e.key);
  let unikeyTold = false;

  let mode = 'title';      // 'title' (any full-screen page) or 'play'
  let profile = null, C = null, S = null, world = null;
  let busy = false;        // a conversation, card or menu is open: the detective stands still
  let keys = {}, last = 0, sinceSave = 0, shownTime = -1;
  let lastInput = 0, sinceNet = 0;   // the last key or click (for the time really played); the safety net looks once a second

  // The level this case is played at, read each time: the parent may change it in the middle of a case.
  const lvl = () => TT.level(profile, C);

  // Enters a room and remembers it was visited (doors to rooms not visited get a mark from level 1).
  function enterRoom(room, x, y, dir) {
    world.enter(room, x, y, dir);
    st.visit(S, room);
  }

  // ---- saving ---------------------------------------------------------------------------------------
  function save() {
    if (!S || !profile) return;
    if (world && mode === 'play') Object.assign(S, world.pos());
    store.putCase(profile.id, C.id, S);
    sinceSave = 0;
  }

  // ---- the bar at the top --------------------------------------------------------------------------
  function hud() {
    if (!S || mode !== 'play') return;
    const ch = C.chapters[S.chapter - 1], line = st.goalLine(S, C, TT.level(profile, C));
    $('hud-case').textContent = C.title; $('hud-case').title = C.title; $('hud-case').classList.toggle('long', C.title.length > 22);
    $('hud-chapter').textContent = 'Chương ' + S.chapter + '/' + C.chapters.length + ' · ' + ch.titleVi;
    // Level 0: the next goal and a counter. Level 1: the chapter question. Level 2: nothing at all.
    $('hud-mid').classList.toggle('hidden-goal', !line);
    $('hud-goal-label').textContent = line ? line.label : '';
    $('hud-goal').textContent = line ? line.text : '';
    $('hud-goal').title = line ? line.text : '';
    // A chapter question too long for one line gets two smaller lines instead of being cut off.
    $('hud-goal').classList.remove('long');
    if (line && !line.count && $('hud-goal').scrollWidth > $('hud-goal').clientWidth) $('hud-goal').classList.add('long');
    $('hud-goal-n').textContent = line ? line.count : '';
    const room = C.rooms[world ? world.pos().room : S.room];
    $('hud-room').textContent = '📍 ' + room.nameVi + ' · ' + room.name;
    // The case stars after what "Hỏi bác Long" cost (at level 0 nothing is ever charged).
    $('hud-stars').textContent = '⭐ ' + st.caseStars(S);
    $('hud-stars').title = 'Sao của vụ án này' + st.deducted(S);
    $('hud-wallet').textContent = '👛 ' + profile.wallet;
    $('btn-mute').textContent = TT.audio.muted() ? '🔇 Đang tắt tiếng' : '🔊 Âm thanh';
    // The hint button: "Chỉ đường" at level 0, "Hỏi bác Long" at level 1, none at level 2.
    const lv = lvl();
    $('btn-hint').textContent = lv >= 1 ? '🔍 Hỏi ' + ui.hints.name(C) + ' (H)' : '🧭 Chỉ đường (H)';
    $('btn-hint').classList.toggle('hidden', lv >= 2);
    // "Đưa ra…" only in a case that has show lines (every level); other cases look as before.
    $('btn-show').classList.toggle('hidden', !st.showable(C));
    clock();
  }
  function clock() {
    const sec = Math.floor(S.time);
    if (sec !== shownTime) { shownTime = sec; $('hud-time').textContent = '⏱ ' + TT.util.fmtTime(sec); }
  }

  // ---- running the story ---------------------------------------------------------------------------
  async function challenge(ch) {
    if (S.chDone[ch.id]) return;
    // Wrong answers are written into the save at once, so closing the game cannot wipe them.
    const purse = { has: () => profile.wallet, pay: n => { const ok = store.spend(profile.id, n); hud(); return ok; } };
    // Wrong answers in this one place also feed the safety net (from level 1), which may help under the feedback.
    const onWrong = n => { if (S.cur) S.cur.wrong = n; S.wrong = { at: ch.id, n }; save(); };
    // Accuse v2 from level 1: a wrong decision costs case stars and a minute's wait, both kept in the save
    // (S.penalty, S.lock), so leaving or closing the game does not skip them. Inside a conversation the child
    // may leave the decision and search more; the conversation can be started again later.
    const lock = S.lock && S.lock.at === ch.id ? S.lock : null;
    const missed = n => { const r = st.missAccuse(S, ch, lvl(), Date.now(), n); save(); hud(); return r; };
    const res = await ui.challenge.run(ch, { wrong: Math.max((S.cur && S.cur.wrong) || 0, lock ? lock.n : 0), onWrong, afterWrong: netInline, purse, level: lvl(),
      missed, lockUntil: lock ? lock.until : 0, canLeave: !!(S.cur && S.cur.thing[0] !== '@') });
    st.wrongDone(S);
    if (res.left) { save(); return 'left'; }
    if (S.lock && S.lock.at === ch.id) S.lock = null;   // decided: no wait is left over
    if (ch.type === 'accuse') st.accused(S, res.wrong);
    const gained = st.score(S, ch, res.wrong, res.revealed);
    if (gained) store.earnCase(profile.id, C.id, S.stars);   // into the purse and onto the record, once: a case played again pays only above its best score
    save(); hud();
    if (gained) { TT.audio.sfx('star'); ui.toast('+' + gained + ' ⭐', 'star'); }
  }

  // ---- the safety net (from level 1): free help when the child has been stuck for long -------------
  // Inside a challenge: the help goes under the feedback line.
  function netInline() {
    if (lvl() < 1) return null;
    const due = st.netDue(S, C, lvl());
    if (!due) return null;
    st.netGive(S, C, due, !due.offer);    // an offer is asked once; it opens only if the child says yes
    save();
    return ui.hints.inline(C, S, due, yes => { if (yes) { st.netGive(S, C, due, true); save(); } });
  }
  // In free play: a line from Lan (rung 1), two cards from bác Long (rung 2) or his offer (rung 3).
  async function netCheck() {
    if (busy || mode !== 'play' || ui.keyBusy() || S.finished || S.cur || lvl() < 1) return;
    const due = st.netDue(S, C, lvl());
    if (!due) return;
    busy = true; keys = {};
    if (due.offer) {
      st.netGive(S, C, due, false); save();
      if (await ui.hints.offer(C)) { st.netGive(S, C, due, true); save(); await ui.hints.line(C, S, Object.assign({}, due, { by: st.hintBy(C) })); }
    } else {
      st.netGive(S, C, due, true); save();
      await ui.hints.line(C, S, due, compareNotebook);
    }
    busy = false;
    save(); hud();
  }
  const compareNotebook = () => ui.notebook.open('clues');

  function chapterCard() {
    const ch = C.chapters[S.chapter - 1];
    TT.audio.sfx('chapter');
    // From level 1 the chapter opens with its question, not with a to-do list.
    const todo = TT.level(profile, C) >= 1
      ? [el('h4', {}, 'Câu hỏi của chương'), ui.notebook.questionView(st.question(S, C))]
      : [el('h4', {}, 'Việc cần làm'), el('ul', { class: 'goals' }, ch.goals.map(g => el('li', {}, '○ ' + g.text)))];
    return ui.card({
      tag: 'CHƯƠNG ' + S.chapter + ' / ' + C.chapters.length, cls: 'chapter-card', title: ch.title,
      body: el('div', {}, el('div', { class: 'chapter-vi' }, ch.titleVi), ...todo),
      button: 'Bắt đầu điều tra ▸',
    });
  }

  // Moving on to the next chapter: a quick review of words answered wrong, then the new chapter's card.
  async function nextChapter(step) {
    st.apply(S, C, step);
    S.cur = null;
    save(); hud(); world.refresh();
    const again = st.review(S, C, 3);
    if (again.length) {
      await ui.card({ tag: 'ÔN NHANH', title: 'Ôn lại vài từ trước khi sang chương mới', body: el('p', {}, 'Đây là những từ bạn từng trả lời chưa đúng. Phần ôn này không tính sao.'), button: 'Bắt đầu ▸' });
      for (const ch of again) {
        ch.noStars = true;
        const res = await ui.challenge.run(ch);
        if (!res.wrong && !res.revealed) S.vocab[ch.words[0]].right++;
      }
      save();
    }
    if (store.available() && !store.setting('backupTold')) {
      store.setSetting('backupTold', true);
      await ui.card({ tag: 'MẸO', title: 'Tiến độ được lưu tự động', body: el('p', {}, 'Bạn có thể tắt game bất cứ lúc nào, lần sau mở lại sẽ chơi tiếp từ chỗ cũ. Để sao lưu hoặc mang sang máy khác, ở màn hình chính hãy bấm “Xuất tệp lưu”.'), button: 'Đã hiểu ▸' });
    }
    await chapterCard();
  }

  // resumed: this is the step the player was on when they last closed the game.
  async function runStep(step, resumed) {
    if (!st.stepOn(S, step)) return;          // a line for some players only ({when} on a say or nar)
    const kind = step[0];
    if (kind === 'say') { st.apply(S, C, step); await ui.dialogue.say(step); }
    else if (kind === 'nar') await ui.dialogue.narrate(step[1]);
    else if (kind === 'clue') { if (st.apply(S, C, step) || resumed) { hud(); await ui.dialogue.clue(step[1]); } }
    else if (kind === 'stmt') { if (st.apply(S, C, step)) ui.toast('Đã ghi lời khai vào sổ tay.', 'good'); }
    else if (kind === 'flag') st.apply(S, C, step);
    else if (kind === 'vocab') { if (st.apply(S, C, step) || resumed) await ui.dialogue.words(step.slice(1)); }
    else if (kind === 'doc') await ui.dialogue.doc(step[1]);
    else if (kind === 'ch') { if (await challenge(step[1]) === 'left') return 'left'; }
    else if (kind === 'lesson') {
      const quick = C.lessons[step[1]].quick, fresh = st.apply(S, C, step);
      if (quick ? !S.chDone[quick.id] : (fresh || resumed)) {
        await ui.dialogue.lesson(step[1]);
        if (quick) await challenge(quick);
      }
    }
    else if (kind === 'chapter') await nextChapter(step);
    else if (kind === 'finish') {
      st.apply(S, C, step);
      S.cur = null;
      save();
      store.solve(profile.id, C.id);
      store.award(profile.id, C.id, st.badges(S, C, lvl()));   // "Tự phá án", "Một phát ăn ngay" (from level 1)
      TT.audio.sfx('chapter');
      ui.clear(); busy = false;
      showEnding();
      return 'stop';
    }
  }

  // Runs a list of steps. With a beat id the place is saved before every step, so closing the game
  // in the middle of a conversation brings the player back to the same line.
  async function runSeq(thing, beat, steps, from) {
    busy = true; keys = {};
    // Coming back to a challenge that was left half-way: its wrong answers still count.
    const was = S.cur && S.cur.thing === thing && S.cur.beat === beat && S.cur.i === from ? S.cur.wrong : 0;
    for (let i = from; i < steps.length; i++) {
      if (beat) S.cur = { thing, beat, i };
      if (beat && i === from && was) S.cur.wrong = was;
      save();
      const r = await runStep(steps[i], i === from && from > 0);
      if (r === 'stop') return;
      if (r === 'left') return leaveSeq();
      hud();
    }
    // The intro is over (whatever the case calls its own intro flag); a card shown for the first time is
    // remembered (shown:clue@thing); a beat is done.
    if (thing === '@intro') S.flags.intro = true;
    if (beat && thing[0] !== '@') { if (beat.startsWith('show:')) st.markShown(S, beat.slice(5) + '@' + thing); else st.finishBeat(S, { id: beat }); }
    S.cur = null;
    save();
    ui.clear(); busy = false;
    world.refresh(); hud();
    await afterSeq();
  }

  // The child left a final decision to search more: the conversation is not done and can be started again.
  function leaveSeq() {
    S.cur = null;
    save();
    ui.clear(); busy = false;
    world.refresh(); hud();
    ui.toast('Cứ đi tìm thêm. Khi sẵn sàng, quay lại nói chuyện để kết luận.', '');
  }

  // When every goal of the chapter is done, the chapter's closing scene starts by itself.
  async function afterSeq() {
    if (mode === 'play' && !S.finished && !S.cur && st.chapterDone(S, C)) await runSeq('@end', 'end' + S.chapter, C.chapters[S.chapter - 1].end, 0);
  }

  function stepsOf(cur) {
    if (cur.thing === '@intro') return C.intro;
    if (cur.thing === '@end') return cur.beat === 'end' + S.chapter ? C.chapters[S.chapter - 1].end : null;
    if (cur.beat.startsWith('show:')) { const f = st.showFor(S, C, cur.thing, cur.beat.slice(5)); return f.match && f.first ? f.steps : null; }
    const thing = C.things[cur.thing], beat = thing && (thing.beats || []).find(b => b.id === cur.beat);
    return beat && !S.beats[beat.id] ? beat.steps : null;
  }

  async function interact(id) {
    if (busy || mode !== 'play') return;
    id = id || world.near();
    if (id && id[0] === '~') return lookAtProp(id);
    const thing = id && C.things[id];
    if (!thing) return;
    TT.audio.sfx('click');
    const beats = st.beatsFor(S, C, id);
    let beat = beats[0] || null;
    if (beats.length > 1) {
      busy = true;
      const who = thing.npc ? C.people[thing.npc] : { name: thing.label, look: ui.ctx.look };
      beat = await ui.dialogue.choose(who, beats);
      busy = false;
      if (!beat) return;
    }
    if (beat) await runSeq(id, beat.id, beat.steps, 0);
    else await runSeq(id, null, thing.idle || [], 0);
  }

  // From level 1 every piece of furniture can be looked at: one plain sentence of what is seen. Free.
  async function lookAtProp(id) {
    const hit = world.prop(id), text = hit && st.propText(C, hit.p.k);
    if (!text) return;
    TT.audio.sfx('click');
    await runSeq(id, null, [['say', 'me', text.en, text.vi]], 0);
  }

  // ---- "Đưa ra…": show a clue card to the person or thing the detective stands at (every level) -------
  // Only in a case that has show lines; there every person, thing and piece of furniture accepts a card
  // (most shrug), so the button itself never points at the right place.
  function showTarget() {
    const id = world && world.near();
    if (!id) return null;
    if (id[0] === '~') { const hit = world.prop(id); return hit && hit.label ? { id, name: hit.label } : null; }
    const t = C.things[id];
    return t ? { id, name: t.npc ? C.people[t.npc].name : t.label } : null;
  }
  async function showCard(id, card) {
    if (busy || mode !== 'play' || !card) return;
    TT.audio.sfx('click');
    const f = st.showFor(S, C, id, card);
    // From level 1 a card that means nothing there counts as a wrong answer for the safety net.
    if (!f.match && lvl() >= 1) { st.showMissed(S, id); save(); }
    // The first time a card means something there it runs like a beat (saved line by line, then remembered).
    if (f.match && f.first) await runSeq(id, 'show:' + card, f.steps, 0);
    else await runSeq(id, null, f.steps, 0);
  }
  async function pickShow() {
    if (busy || mode !== 'play' || !st.showable(C)) return;
    const target = showTarget();
    if (!target) return ui.toast('Hãy đứng cạnh một người hoặc một đồ vật rồi bấm “Đưa ra…”.', '');
    if (!S.clues.length) return ui.toast('Sổ tay chưa có thẻ nào để đưa ra.', '');
    busy = true;
    const card = await ui.show.pick(C, S, target);
    busy = false;
    if (card) await showCard(target.id, card);
  }

  // ---- buttons at the bottom -----------------------------------------------------------------------
  async function notebook(page) {
    if (busy || mode !== 'play') return;
    busy = true;
    // Next to a person or a thing, each card of the notebook can be shown to them from here too.
    const target = st.showable(C) ? showTarget() : null;
    const r = await ui.notebook.open(page, target ? { showTo: target } : null);
    busy = false; save();
    if (r && r.show && target) await showCard(target.id, r.show);
  }

  async function hint() {
    if (busy || mode !== 'play') return;
    if (lvl() >= 2) return;                 // Thám tử giỏi: no hint button (the safety net still helps, later)
    if (lvl() >= 1) return askLong();
    busy = true;
    const goals = st.goals(S, C), i = goals.findIndex(g => !g.done);
    if (i < 0 || !goals[i].hints.length) ui.toast('Hiện chưa có gợi ý nào.', '');
    else {
      // Where to go next is told for free: being lost is not the lesson. Thinking help (the magnifying glass) is what costs.
      const h = st.hint(S, C);
      save(); hud();
      await ui.card({ tag: 'CHỈ ĐƯỜNG ' + h.level, cls: 'hint-card', title: 'Việc cần làm: ' + goals[i].text, body: el('p', {}, h.text),
        extra: el('span', { class: 'muted' }, h.last ? 'Miễn phí' : 'Miễn phí · bấm Gợi ý lần nữa để xem chỉ dẫn rõ hơn'), button: 'Đã hiểu ▸' });
    }
    busy = false;
  }

  // From level 1: "Hỏi bác Long", three rungs paid in case stars, each once; open rungs can be read again free.
  async function askLong() {
    busy = true;
    await ui.hints.card({ C, S, ask: () => { const r = st.ask(S, C); save(); hud(); return r; }, notebook: compareNotebook });
    busy = false;
    save(); hud();
  }

  function toggleMute() {
    const m = !TT.audio.muted();
    store.setSetting('mute', m); TT.audio.setMute(m);
    hud();
  }

  async function menu() {
    if (busy || mode !== 'play') return;
    busy = true; save();
    const pick = await new Promise(resolve => {
      ui.clear();
      const end = v => { off(); ui.clear(); resolve(v); };
      const item = (id, label, cls) => el('button', { class: 'btn big ' + (cls || ''), 'data-menu': id, onclick: () => end(id) }, label);
      ui.layer().className = 'dim';
      ui.layer().appendChild(el('div', { class: 'card menu' }, el('h2', {}, '☰ Tạm dừng'),
        el('p', { class: 'muted' }, 'Tiến độ của bạn đã được lưu tự động. Bạn có thể tắt game bất cứ lúc nào.'),
        item('resume', '▸ Chơi tiếp', 'primary'), item('notebook', '📓 Sổ tay thám tử'), C.opening ? item('film', '🎬 Xem lại cảnh mở đầu') : null, item('settings', '⚙ Cài đặt'),
        item('export', '⬇ Xuất tệp lưu'), item('exit', '🏙 Về thành phố')));
      const off = ui.onKey(e => { if (e.key === 'Escape') end('resume'); });
    });
    if (pick === 'settings') { await ui.screens.settings(profile); hud(); }
    if (pick === 'film') await ui.opening.play(C, { go: 'Chơi tiếp ▸' });
    busy = false;
    if (pick === 'notebook') notebook();
    else if (pick === 'export') exportSave();
    else if (pick === 'exit') { save(); showCity(profile); }
  }

  function exportSave() {
    save();
    ui.download(ui.screens.saveName(profile), store.exportProfile(profile.id));
    ui.toast('Đã xuất tệp lưu.', 'good');
  }

  // ---- pages ---------------------------------------------------------------------------------------
  function showTitle() {
    mode = 'title'; world = null; S = null; busy = false; keys = {};
    ui.clear();
    ui.screens.title({
      play: showCity,
      create: () => ui.screens.newProfile(showCity, showTitle),
      settings: () => ui.screens.settings(),
    });
  }

  // The city map: where the detective is between cases.
  function showCity(p) {
    mode = 'title'; world = null; S = null; busy = false; keys = {};
    profile = p;
    TT.wear.set(p);                         // what this detective wears, in the rooms and on the map
    ui.clear();
    ui.city.open(p, {
      open: openCase,
      replay: id => { store.putCase(p.id, id, st.newCase(TT.cases[id])); openCase(id); },
      back: showTitle,
      settings: () => ui.screens.settings(p),
    });
  }

  function setCtx() {
    // level() is read each time: the parent may change it in the settings in the middle of a case.
    // compare(): the two cards rung 2 of "Hỏi bác Long" asks to put side by side (the notebook lights them up).
    ui.ctx = { C, S, name: profile.name, look: C.playerLooks[profile.avatar === 'girl' ? 'girl' : 'boy'], changed: save, level: () => TT.level(profile, C),
      compare: () => (TT.level(profile, C) >= 1 ? st.compareNow(S, C) : null) };
  }

  function openCase(id) {
    C = TT.cases[id];
    const saved = st.repair(store.getCase(profile.id, id), C);
    S = saved || st.newCase(C);
    if (!saved) store.putCase(profile.id, id, S);
    // flags left by another case of this profile (C.carry), e.g. oldbook knows the child met Mrs. Nga in VT01
    const carried = () => st.carry(S, C, other => store.getCase(profile.id, other));
    if (carried()) store.putCase(profile.id, id, S);
    setCtx();
    if (S.finished) return showEnding();
    if (saved && st.revChanged(S, C)) {
      // The case was rewritten since this save: nothing played yet just takes the new revision; otherwise
      // the current chapter starts again ("Chơi lại chương này?"), since S.cur points at old lines.
      if (!st.introPlayed(S) && !S.cur) { S.rev = C.rev || 0; save(); }
      else return ui.screens.revised(profile, C, S, {
        restart: () => { S = st.restartChapter(S, C); carried(); save(); setCtx(); startPlay({ card: true }); },
        home: () => showCity(profile),
      });
    }
    if (saved && (st.introPlayed(S) || S.cur)) ui.screens.welcome(profile, C, S, () => startPlay());
    else startPlay();
  }

  function showEnding() {
    mode = 'title'; world = null;
    setCtx();
    const ended = C;
    ui.screens.ending(profile, C, S, {
      // On the way back to the city the street newspaper comes out, once, if this case has an article.
      home: async () => {
        if (ended.news && TT.story.papers(profile).some(p => p.case === ended.id && p.fresh)) await ui.story.paper(profile, ended.id);
        showCity(profile);
      },
      notebook: () => ui.notebook.open('words'),
      truth: ended.opening ? () => ui.opening.play(ended, { reveal: true, go: 'Xong ▸' }) : null,
      save: exportSave,
      replay: () => { store.putCase(profile.id, C.id, st.newCase(C)); openCase(C.id); },
    });
  }

  // opts.card: show the chapter card first (a chapter started again after the case was rewritten).
  async function startPlay(opts) {
    ui.screens.hide(); ui.clear();
    mode = 'play'; busy = true; keys = {}; shownTime = -1;
    world = TT.world.create($('world'), C, {
      visible: thing => st.check(S, thing.when),
      marker: id => st.marker(S, C, id, lvl()),
      door: d => st.doorMark(S, d, lvl()),
      propLabel: p => (lvl() >= 1 ? st.propLabel(C, p) : null),
    });
    world.setLook(ui.ctx.look);
    enterRoom(S.room, S.x, S.y, S.dir);
    hud();
    const steps = S.cur && stepsOf(S.cur);
    if (steps) return runSeq(S.cur.thing, S.cur.beat, steps, Math.min(S.cur.i, steps.length));
    S.cur = null;
    if (!st.introPlayed(S)) {
      // A new case begins with its film: the moment of the crime, the culprit a black figure. Once only.
      if (C.opening && !S.flags.opening) { S.flags.opening = true; save(); await ui.opening.play(C); }
      await chapterCard();
      return runSeq('@intro', '@intro', C.intro, 0);
    }
    if (opts && opts.card) await chapterCard();
    busy = false;
    await afterSeq();
  }

  // ---- the loop ------------------------------------------------------------------------------------
  function frame(t) {
    requestAnimationFrame(frame);
    const dt = Math.min((t - last) / 1000, 0.1);
    last = t;
    if (mode !== 'play' || !world) return;
    S.time += dt; clock();
    st.tick(S, dt * 1000, t - lastInput);          // the time really played: stops after a minute with no key or click
    sinceNet += dt;
    if (sinceNet >= 1) { sinceNet = 0; netCheck(); }
    const still = busy || ui.keyBusy();
    const door = world.update(dt, still ? { dx: 0, dy: 0, hold: true } : { dx: (keys.right ? 1 : 0) - (keys.left ? 1 : 0), dy: (keys.down ? 1 : 0) - (keys.up ? 1 : 0) });
    if (world.takeSteps()) TT.audio.step();
    const arrived = world.takeArrival();
    if (arrived && !still) interact(arrived);
    if (door) {
      enterRoom(door.to, door.tx + 0.5, door.ty + 0.5);
      TT.audio.sfx('door');
      save(); hud();
    }
    world.draw(t);
    sinceSave += dt;
    if (sinceSave > 10) save();
  }

  function fit() {
    const k = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    $('stage').style.transform = 'translate(-50%, -50%) scale(' + k + ')';
  }

  function boot() {
    let storage = null;
    try { storage = window.localStorage; } catch (e) { /* blocked: the game runs from memory */ }
    store.init(storage);
    TT.audio.setMute(!!store.setting('mute'));
    // Browsers play sound only after the player has clicked or pressed a key: the tune starts then.
    const firstTouch = () => {
      document.removeEventListener('pointerdown', firstTouch, true); document.removeEventListener('keydown', firstTouch, true);
      TT.audio.setMusic(store.setting('music') !== false);
    };
    document.addEventListener('pointerdown', firstTouch, true); document.addEventListener('keydown', firstTouch, true);
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('blur', () => { keys = {}; });
    document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
    window.addEventListener('pagehide', save);

    const touched = () => { lastInput = performance.now(); };
    document.addEventListener('keydown', touched, true);
    document.addEventListener('pointerdown', touched, true);
    document.addEventListener('keydown', e => {
      if (e.ttHandled || mode !== 'play' || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
      const k = keyOf(e);
      if (MOVE[k]) { keys[MOVE[k]] = true; e.preventDefault(); return; }
      if (TT.grader.hasVietnameseMarks(e.key) && !unikeyTold) {
        unikeyTold = true;
        ui.toast('Bộ gõ tiếng Việt (Unikey) đang bật nên phím chữ không dùng được. Hãy tắt bộ gõ, hoặc đi bằng phím mũi tên và bấm phím cách.', 'bad');
      }
      if (busy || e.repeat) return;
      if (k === 'e' || k === ' ' || k === 'Enter') { e.preventDefault(); interact(); }
      else if (k === 'n') notebook();
      else if (k === 'f') pickShow();
      else if (k === 'h') hint();
      else if (k === 'Escape') menu();
    });
    document.addEventListener('keyup', e => {
      const k = keyOf(e);
      if (MOVE[k]) keys[MOVE[k]] = false;
    });

    // The mouse: clicking the floor or a door walks the detective there; clicking a person or an object
    // walks up to it and then does the same as pressing E.
    $('world').addEventListener('click', e => {
      if (busy || mode !== 'play' || !world || ui.keyBusy()) return;
      const r = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width * TT.world.COLS, y = (e.clientY - r.top) / r.height * TT.world.ROWS;
      const id = world.at(x, y);
      if (id && world.inReach(id)) return interact(id);
      if (!world.walkTo(x, y, id) && id) ui.toast('Chưa tìm được đường tới “' + (C.things[id] ? C.things[id].label : (world.prop(id) || {}).label) + '”. Thử đi bằng phím mũi tên nhé.', '');
    });

    $('btn-notebook').addEventListener('click', e => { e.currentTarget.blur(); notebook(); });
    $('btn-hint').addEventListener('click', e => { e.currentTarget.blur(); hint(); });
    $('btn-show').addEventListener('click', e => { e.currentTarget.blur(); pickShow(); });
    $('btn-mute').addEventListener('click', e => { e.currentTarget.blur(); toggleMute(); });
    $('btn-menu').addEventListener('click', e => { e.currentTarget.blur(); menu(); });

    showTitle();
    requestAnimationFrame(frame);
  }

  TT.game = {
    boot,
    // For the end-to-end test: lets a script stand in for walking.
    test: {
      state: () => S, busy: () => busy, near: () => (world ? world.near() : null), pos: () => (world ? world.pos() : null),
      use: id => interact(id),
      warp(room, x, y) { enterRoom(room, x, y); hud(); },
      // The marks over the things of this room and the doors that have one: {things: {id: 'bang'|'talk'|null}, doors: [room ids]}.
      marks: () => (world ? world.marks() : null),
      // Where a piece of furniture of this room is, on the screen: for clicking it like a player.
      propAt: k => { const room = C.rooms[world.pos().room], i = (room.props || []).findIndex(p => p.k === k); return i < 0 ? null : { i, x: room.props[i].x, y: room.props[i].y }; },
      walking: () => (world ? world.walking() : false),
      // The safety net looks now instead of within a second; touch() counts as a key press (active time).
      net: () => netCheck(), touch: () => { lastInput = performance.now(); },
      // Runs a challenge the way the story does (scored, wrong answers fed to the safety net).
      challenge: ch => challenge(ch),
      // "Đưa ra…": shows a card to a thing without walking there (the autoplayers), and who the detective stands at.
      show: (id, card) => showCard(id, card), target: () => showTarget(),
    },
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  }
})();
