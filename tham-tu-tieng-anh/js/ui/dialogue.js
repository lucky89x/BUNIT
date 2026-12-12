// The close-up conversation panel: a portrait, an English line with clickable words, listen and translate.
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el;
  // The face that goes with a line. The detective asks the questions, so a "why?" never makes them look worried.
  const faceFor = (mine, en) => { const m = TT.art.moodOf(en); return mine && m === 'worried' ? 'neutral' : m; };

  function panel(left, body, onNext) {
    return new Promise(resolve => {
      ui.clear();
      const done = () => { off(); TT.audio.hush(); resolve(); };
      const next = el('button', { class: 'btn primary', 'data-next': '1', onclick: done }, 'Tiếp ▸');
      ui.layer().className = 'talk';
      ui.layer().appendChild(el('div', { class: 'dialogue' }, left, el('div', { class: 'dlg-main' }, body, el('div', { class: 'dlg-foot' }, onNext || null, el('span', { class: 'dlg-nb' }, ui.notebook.button()), next))));
      const off = ui.onKey(e => { if (e.key === 'Enter' || e.key === ' ') done(); });
    });
  }

  // step: ['say', who, en, vi]
  function say(step) {
    const [, who, en, vi] = step, ctx = ui.ctx;
    const mine = who === 'me';
    const person = mine ? { name: ctx.name, role: 'Thám tử', look: ctx.look } : ctx.C.people[who];
    const voice = ui.voiceOf(person.look);
    // Thám tử giỏi (level 2 of a "Tự điều tra" case): no Dịch button and no Vietnamese under the line.
    const tr = TT.state.translates(ui.ctx.level ? ui.ctx.level() : 0);
    const help = tr && ui.helping();
    const viLine = tr ? el('div', { class: 'dlg-vi' + (help ? '' : ' hidden') }, vi) : null;
    const tools = el('div', { class: 'dlg-tools' },
      ui.speakBtn(en, 'Nghe lại', voice),
      tr ? el('button', { class: 'btn small ghost', 'data-translate': '1', onclick: () => viLine.classList.toggle('hidden') }, 'Dịch') : null);
    // Each line is read aloud as it appears, in the speaker's own voice: listening practice all the way.
    setTimeout(() => ui.autoSpeak(en, voice), 150);
    return panel(
      el('div', { class: 'portrait' + (mine ? ' me' : ''), html: TT.art.portrait(person.look, faceFor(mine, en)) }),
      [el('div', { class: 'dlg-name' }, person.name, el('span', { class: 'dlg-role' }, person.role)),
        el('div', { class: 'dlg-text' }, ui.english(en, '', null, help)), viLine],
      tools);
  }

  function narrate(vi) {
    return panel(el('div', { class: 'portrait note', html: '<div class="note-icon">📓</div>' }),
      [el('div', { class: 'dlg-name' }, 'Sổ tay thám tử'), el('div', { class: 'dlg-text vi' }, vi)]);
  }

  // "New clue" card.
  function clue(id) {
    const c = ui.ctx.C.clues[id];
    const tr = TT.state.translates(ui.ctx.level ? ui.ctx.level() : 0);
    TT.audio.sfx('clue');
    return ui.card({
      tag: 'MANH MỐI MỚI', cls: 'clue-card', title: null,
      body: el('div', { class: 'clue-new' }, el('div', { class: 'clue-art', html: TT.art.clue(id) }),
        el('div', {}, el('div', { class: 'clue-en' }, ui.english(c.en), ui.speakBtn(c.en)), el('div', { class: 'clue-vi' }, c.vi),
          el('p', {}, ui.english(c.desc, '', null, tr && ui.helping())), tr ? el('p', { class: 'muted' }, c.descVi) : null)),
      button: 'Ghi vào sổ tay ▸',
    });
  }

  // New words, shown the first time the story teaches them.
  function words(ids) {
    const C = ui.ctx.C;
    return ui.card({
      tag: 'TỪ MỚI', cls: 'words-card',
      body: el('div', { class: 'word-list' }, ids.map(id => {
        const v = C.vocab[id];
        return el('div', { class: 'word-row' },
          el('div', { class: 'word-head' }, el('b', {}, v.en), el('span', { class: 'ipa' }, v.ipa), ui.speakBtn(v.en)),
          el('div', { class: 'word-vi' }, v.vi),
          el('div', { class: 'word-ex' }, ui.english(v.ex), el('span', { class: 'muted' }, ' — ' + v.exVi)));
      })),
      button: 'Đã nhớ ▸',
    });
  }

  // A short lesson in Vietnamese. The quick question that follows is run by the game.
  function lesson(id) {
    const l = ui.ctx.C.lessons[id];
    return ui.card({
      tag: 'GÓC HỌC TẬP', cls: 'lesson-card', title: l.title,
      body: el('div', {}, el('ul', { class: 'lesson-body' }, l.body.map(b => el('li', {}, b))),
        el('div', { class: 'lesson-ex' }, l.examples.map(e => el('div', { class: 'ex' }, ui.english(e[0]), ui.speakBtn(e[0]), el('div', { class: 'muted' }, e[1]))))),
      button: 'Luyện nhanh ▸',
    });
  }

  function doc(id) {
    return ui.card({ tag: 'TÀI LIỆU', cls: 'doc-card', body: ui.docView(id), button: 'Đọc xong ▸' });
  }

  // "What do you want to ask?" Resolves the chosen beat, or null.
  function choose(person, beats) {
    return new Promise(resolve => {
      ui.clear();
      const end = b => { off(); ui.clear(); resolve(b); };
      ui.layer().className = 'talk';
      ui.layer().appendChild(el('div', { class: 'dialogue' },
        el('div', { class: 'portrait', html: TT.art.portrait(person.look, 'neutral') }),
        el('div', { class: 'dlg-main' }, el('div', { class: 'dlg-name' }, person.name, el('span', { class: 'dlg-role' }, 'Bạn muốn làm gì?')),
          el('div', { class: 'choices' }, beats.map((b, i) => el('button', { class: 'btn choice', 'data-beat': b.id, onclick: () => end(b) }, (i + 1) + '. ', ui.english(b.title || 'Talk'))),
            el('button', { class: 'btn ghost choice', onclick: () => end(null) }, 'Thôi, để sau')))));
      const off = ui.onKey(e => {
        if (e.key === 'Escape') end(null);
        const n = parseInt(e.key, 10);
        if (n >= 1 && n <= beats.length) end(beats[n - 1]);
      });
    });
  }

  ui.dialogue = { say, narrate, clue, words, lesson, doc, choose };
})();
