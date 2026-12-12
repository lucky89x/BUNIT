// The detective's notebook: clues, people, words, lessons and the story so far.
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el;
  const TABS = [['clues', '🔎 Manh mối'], ['people', '👥 Nghi phạm'], ['words', '🔤 Từ mới'], ['lessons', '🎓 Góc học tập'], ['recap', '📝 Tóm tắt']];

  const PAGES = {
    clues(C, S) {
      if (!S.clues.length) return el('p', { class: 'empty' }, level() >= 1 ? 'Chưa có manh mối nào. Hãy đi khắp các phòng, bấm vào đồ vật và hỏi mọi người.' : 'Chưa có manh mối nào. Hãy đi quanh và soi các đồ vật có dấu chấm than.');
      // Rung 2 of "Hỏi bác Long" lights up two cards: "Đặt hai thứ này cạnh nhau xem."
      const hl = compare();
      const grid = el('div', { class: 'grid' }, S.clues.map(id => {
        const c = C.clues[id];
        const more = c.doc ? el('div', { class: 'hidden' }, ui.docView(c.doc)) : null;
        return el('div', { class: 'nb-card' + (hl.includes(id) ? ' hl' : ''), 'data-clue': id }, el('div', { class: 'nb-art', html: TT.art.clue(id) }),
          el('div', { class: 'nb-info' }, el('div', { class: 'nb-en' }, ui.english(c.en), ui.speakBtn(c.en)), el('div', { class: 'nb-vi' }, c.vi),
            el('p', {}, ui.english(c.desc)), el('p', { class: 'muted' }, c.descVi), el('p', { class: 'where' }, '📍 ', ui.english(c.where)),
            more ? el('button', { class: 'btn small ghost', onclick: () => more.classList.toggle('hidden') }, 'Xem tài liệu') : null, more,
            // "Đưa ra…": opened in free play next to a person or a thing, each card can be shown to them.
            giveTo ? el('div', { class: 'nb-give' }, el('button', { class: 'btn small', 'data-give': id, onclick: () => give(id) }, '📤 Đưa cho ' + giveTo.name)) : null));
      }));
      return hl.length ? el('div', {}, el('p', { class: 'nb-compare' }, '💡 ' + ui.hints.name(C) + ': Đặt hai thứ này cạnh nhau xem.' + (hl.some(id => !C.clues[id]) ? ' (Một thứ là lời khai, ở trang “Mọi người”.)' : '')), grid) : grid;
    },
    people(C, S) {
      const ids = Object.keys(C.people).filter(id => S.met[id]);
      if (!ids.length) return el('p', { class: 'empty' }, 'Bạn chưa gặp ai.');
      // From level 1 nobody is marked as a suspect: who is suspicious is the detective's own idea.
      const tagged = id => C.people[id].suspect && level() < 1;
      return el('div', { class: 'people' }, ids.map(id => {
        const p = C.people[id], said = S.stmts.filter(s => C.statements[s].who === id);
        return el('div', { class: 'nb-card person' + (tagged(id) ? ' suspect' : ''), 'data-person': id },
          el('div', { class: 'nb-face', html: TT.art.portrait(p.look, 'neutral') }),
          el('div', { class: 'nb-info' }, el('div', { class: 'nb-en' }, p.name, tagged(id) ? el('span', { class: 'tag' }, 'suspect') : null),
            el('div', { class: 'nb-vi' }, p.role), el('p', { class: 'muted' }, p.about),
            said.length ? el('div', { class: 'said' }, el('b', {}, 'Lời khai:'), said.map(s => el('div', { class: 'stmt' + (compare().includes(s) ? ' hl' : ''), 'data-stmt': s }, ui.english('“' + C.statements[s].en + '”'), el('div', { class: 'muted' }, C.statements[s].vi)))) : null));
      }));
    },
    words(C, S) {
      const ids = Object.keys(S.vocab).filter(id => C.vocab[id]);
      if (!ids.length) return el('p', { class: 'empty' }, 'Chưa có từ nào. Bấm vào một từ tiếng Anh bất kỳ để xem nghĩa.');
      return el('div', {}, el('p', { class: 'muted' }, ids.length + ' / ' + Object.keys(C.vocab).length + ' từ của vụ án. Từ có dấu ⚠ là từ bạn từng trả lời sai, nên ôn lại.'),
        el('table', { class: 'words' }, el('tr', {}, ['Từ', 'Phiên âm', 'Nghĩa', 'Ví dụ'].map(h => el('th', {}, h))),
          ids.map(id => {
            const v = C.vocab[id], weak = S.vocab[id].wrong > 0;
            return el('tr', { class: weak ? 'weak' : '' }, el('td', {}, weak ? '⚠ ' : '', el('b', {}, v.en), ' ', ui.speakBtn(v.en)), el('td', { class: 'ipa' }, v.ipa), el('td', {}, v.vi),
              el('td', {}, ui.english(v.ex), el('div', { class: 'muted' }, v.exVi)));
          })));
    },
    lessons(C, S) {
      if (!S.lessons.length) return el('p', { class: 'empty' }, 'Chưa có bài học nào. Các mẫu câu bạn gặp trong vụ án sẽ được lưu ở đây.');
      return el('div', {}, S.lessons.map(id => {
        const l = C.lessons[id];
        return el('details', { class: 'lesson' }, el('summary', {}, l.title),
          el('ul', { class: 'lesson-body' }, l.body.map(b => el('li', {}, b))),
          el('div', { class: 'lesson-ex' }, l.examples.map(e => el('div', { class: 'ex' }, ui.english(e[0]), ui.speakBtn(e[0]), el('div', { class: 'muted' }, e[1])))));
      }));
    },
    recap(C, S) { return recapView(C, S, level()); },
  };
  // "Đưa ra…" from the notebook: who the cards can be shown to while it is open ({id, name}), and what to do.
  let giveTo = null, give = () => {};
  // The level the case is played at (TT.level); 0 outside a case.
  const level = () => (ui.ctx && ui.ctx.level ? ui.ctx.level() : 0);
  // The two cards to compare ("Hỏi bác Long", rung 2), or none.
  const compare = () => (ui.ctx && ui.ctx.compare && ui.ctx.compare()) || [];

  // The chapter question: English (words clickable) with its Vietnamese under it.
  function questionView(q) {
    return el('div', { class: 'ch-question' }, q.en ? el('div', { class: 'q-en' }, ui.english(q.en), ui.speakBtn(q.en)) : null, q.vi ? el('div', { class: 'q-vi' }, q.vi) : null);
  }

  // Level 0: the goal checklist. From level 1: the chapter question and "Điều mình đã biết",
  // the clues found so far exactly as written, with no tick list of what is left to do.
  function goalsOrKnown(r, lvl) {
    if (lvl < 1) return el('div', {}, el('h4', {}, 'Việc cần làm'), el('ul', { class: 'goals' }, r.goals.map(g => el('li', { class: g.done ? 'done' : '' }, (g.done ? '✔ ' : '○ ') + g.text))));
    return el('div', { class: 'known' }, el('h4', {}, 'Câu hỏi của chương'), questionView(r.question),
      el('h4', {}, 'Điều mình đã biết'),
      r.known.length ? el('ul', { class: 'known-list' }, r.known.map(k => el('li', { 'data-known': k.id }, el('b', {}, ui.english(k.en)), ' — ', ui.english(k.desc || ''), el('div', { class: 'muted' }, k.vi + (k.descVi ? ': ' + k.descVi : '')))))
        : el('p', { class: 'muted' }, 'Chưa biết gì. Hãy đi quanh, xem và hỏi.'));
  }

  // Also used by the "welcome back" screen.
  function recapView(C, S, lvl) {
    const r = TT.state.recap(S, C);
    return el('div', { class: 'recap' },
      el('h3', {}, 'Chương ' + r.chapter + ': ' + r.title),
      el('p', { class: 'story' }, r.story),
      el('div', { class: 'recap-cols' },
        goalsOrKnown(r, lvl || 0),
        el('div', {}, (lvl || 0) >= 1 ? null : [el('h4', {}, 'Manh mối đã có (' + r.clues.length + ')'),
          r.clues.length ? el('div', { class: 'chips' }, r.clues.map(c => el('span', { class: 'chip' }, c.en + ' — ' + c.vi))) : el('p', { class: 'muted' }, 'Chưa có.')],
          el('h4', {}, 'Người đã gặp (' + r.people.length + ')'),
          r.people.length ? el('div', { class: 'chips' }, r.people.map(p => el('span', { class: 'chip' }, p.name))) : el('p', { class: 'muted' }, 'Chưa gặp ai.'))),
      r.words.length ? el('div', {}, el('h4', {}, 'Từ khoá gần đây'), el('div', { class: 'chips' }, r.words.map(w => el('span', { class: 'chip word' }, el('b', {}, w.en), ' — ' + w.vi)))) : null);
  }

  // The notebook has a layer of its own above the conversation layer: opening it never closes what is underneath.
  // opts.showTo {id, name}: each clue card gets a button to show it there; the notebook then resolves {show: id}.
  let openNow = null;
  function open(page, opts) {
    if (openNow) return openNow;
    return openNow = new Promise(resolve => {
      giveTo = (opts && opts.showTo) || null;
      const { C, S } = ui.ctx;
      const layer = el('div', { id: 'notebook-layer' });
      document.getElementById('stage').appendChild(layer);
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      const body = el('div', { class: 'nb-body' });
      const tabs = el('div', { class: 'nb-tabs' });
      const show = id => {
        tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.tab === id));
        body.innerHTML = ''; body.appendChild(PAGES[id](C, S)); body.scrollTop = 0;
      };
      // From level 1: the people tab does not say "suspects", and the recap is what the detective knows.
      const NEW = { recap: '📝 Điều mình đã biết', people: '👥 Mọi người' };
      for (const [id, label] of TABS) tabs.appendChild(el('button', { class: 'tab', 'data-tab': id, onclick: () => show(id) }, level() >= 1 && NEW[id] ? NEW[id] : label));
      const close = v => { off(); layer.remove(); openNow = null; giveTo = null; resolve(v); };
      give = id => close({ show: id });
      layer.appendChild(el('div', { class: 'notebook' }, el('div', { class: 'nb-head' }, el('h2', {}, '📓 Sổ tay thám tử'), tabs, el('button', { class: 'btn ghost', 'data-close': '1', onclick: () => close() }, '✕ Đóng')), body));
      const off = ui.onKey(e => { if (e.key === 'Escape' || e.key.toLowerCase() === 'n') close(); });
      show(page || 'clues');
    });
  }

  // A small button for conversations and challenges.
  const button = () => el('button', { class: 'btn small ghost nb-btn', 'data-notebook': '1', title: 'Mở sổ tay thám tử', onclick: e => { e.currentTarget.blur(); open(); } }, '📓 Sổ tay');

  ui.notebook = { open, recapView, questionView, button };
})();
