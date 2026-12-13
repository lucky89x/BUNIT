// The long story on the screen: the investigation board in the detective's home (threads, red strings,
// the row of paper cranes) and the street newspaper that comes out after a case. What to show comes
// from js/core/story.js; what has been read is kept with the profile.
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el, store = TT.store, story = TT.story, A = TT.art;

  const CRANE = (found) => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 64">' +
    '<g fill="' + (found ? '#fff' : 'none') + '" stroke="' + (found ? '#7d8794' : '#b9a27a') + '" stroke-width="2" stroke-linejoin="round"' + (found ? '' : ' stroke-dasharray="5 4"') + '>' +
    '<path d="M24 40 L50 6 L62 36 Z"/><path d="M46 38 L80 8 L76 40 Z"/><path d="M24 40 L76 40 L50 54 Z"/><path d="M76 40 L96 16 L88 42 Z M96 16 L106 22 L96 23 Z"/><path d="M24 40 L4 24 L28 32 Z"/></g></svg>';

  // ---- the investigation board ---------------------------------------------------------------------
  // Shown over the page it was opened from; resolves when it is closed.
  function board(profile) {
    return new Promise(resolve => {
      const b = story.board(profile), season = TT.season;
      const host = document.getElementById('stage');
      const close = () => { off(); root.remove(); resolve(); };
      const hidden = season.threads.filter(t => !b.threads.some(x => x.id === t.id));
      const card = t => el('div', { class: 'thread', 'data-thread': t.id, style: 'left:' + t.x + '%;top:' + t.y + '%' },
        el('div', { class: 'pin' }),
        el('h3', {}, t.icon + ' ' + t.title),
        el('div', { class: 'notes' }, t.notes.map(n => el('div', { class: 'note' + (n.fresh ? ' fresh' : ''), 'data-note': n.id },
          n.fresh ? el('span', { class: 'tag-new' }, 'MỚI') : null, n.text,
          el('span', { class: 'note-from' }, '— vụ “' + TT.cases[n.case].titleVi + '”')))));
      const blank = t => el('div', { class: 'thread blank', style: 'left:' + t.x + '%;top:' + t.y + '%' }, el('div', { class: 'pin' }), el('h3', {}, '❓'), el('div', { class: 'note-from' }, 'Chưa có manh mối'));
      const at = id => season.threads.find(t => t.id === id);
      const strings = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">' +
        b.links.map(l => { const p = at(l[0]), q = at(l[1]); return '<path d="M' + p.x + ' ' + (p.y + 1.5) + ' L' + q.x + ' ' + (q.y + 1.5) + '" stroke="#d6362b" stroke-width="2.4" stroke-linecap="round" vector-effect="non-scaling-stroke" data-link="' + l.join('-') + '"/>'; }).join('') + '</svg>';
      const found = b.cranes.filter(Boolean).length;
      const root = el('div', { class: 'board-panel', id: 'board' },
        el('div', { class: 'board' },
          el('div', { class: 'board-head' },
            el('div', {}, el('h2', {}, '📌 Bảng điều tra'), el('div', { class: 'board-sub' }, 'Mùa 1: ' + season.title + ' · những chuyện chưa có lời đáp')),
            el('div', { class: 'cranes', id: 'cranes', title: 'Mỗi con hạc giấy mang một từ. Tìm đủ ' + season.cranes + ' con để đọc được cả câu.' },
              b.cranes.map((c, i) => el('div', { class: 'crane' + (c ? ' found' : ''), 'data-crane': c ? c.word : '' }, el('div', { html: CRANE(!!c) }), el('b', {}, c ? c.word : '?'))),
              el('div', { class: 'crane-count' }, 'Hạc giấy: ' + found + '/' + season.cranes)),
            b.cabinet && b.cabinet.total ? el('div', { class: 'cabinet-count', id: 'cabinet-count', title: 'Các vụ bổ sung trong Tủ vụ án của bác Nga, ở đồn công an' }, '🗄 Tủ vụ án: đã phá ' + b.cabinet.done + '/' + b.cabinet.total) : null,
            el('button', { class: 'btn', id: 'board-close', onclick: close }, '✕ Đóng')),
          el('div', { class: 'cork' },
            el('div', { class: 'strings', html: strings }),
            b.threads.map(card), hidden.map(blank),
            b.threads.length ? null : el('div', { class: 'board-empty' }, 'Bảng còn trống. Mỗi vụ án bạn phá sẽ ghim thêm ghi chú lên đây: những người bạn gặp lại, những bí ẩn còn bỏ ngỏ.'))));
      host.appendChild(root);
      const off = ui.onKey(e => { if (e.key === 'Escape') close(); });
      // Seen now: the "new" marks stay for this look and are gone the next time.
      store.see(profile.id, 'notes', b.threads.flatMap(t => t.notes.map(n => n.id)));
    });
  }

  // ---- the street newspaper ------------------------------------------------------------------------
  // One issue: the article about a solved case, in short easy English. Resolves when it is put away.
  function paper(profile, caseId) {
    return new Promise(resolve => {
      const C = TT.cases[caseId], n = C && C.news;
      if (!n) return resolve();
      const season = TT.season, before = ui.ctx;
      // The words of the article can be clicked: they are looked up in the dictionary of its case.
      ui.ctx = { C, S: { vocab: {} }, name: profile.name, look: null, reading: true, changed() {} };
      const done = () => { off(); ui.clear(); ui.ctx = before; resolve(); };
      const vi = el('div', { class: 'news-vi hidden' }, el('p', {}, el('b', {}, n.headlineVi)), n.lines.map(l => el('p', {}, l[1])));
      const all = n.lines.map(l => l[0]).join(' ');
      ui.clear();
      ui.layer().className = 'dim';
      ui.layer().appendChild(el('div', { class: 'card news', id: 'news', 'data-news': caseId },
        el('div', { class: 'news-mast' }, el('div', { class: 'news-name' }, season.paperEn.toUpperCase()), el('div', { class: 'news-sub' }, season.paper + ' · Số ' + n.no + ' · Tin về vụ “' + C.titleVi + '”')),
        el('div', { class: 'news-body' },
          el('div', { class: 'news-text' },
            el('h2', {}, ui.english(n.headline)),
            el('div', { class: 'news-by' }, 'By ' + n.by),
            n.lines.map(l => el('p', {}, ui.english(l[0]))),
            el('div', { class: 'news-tools' }, ui.speakBtn(all, 'Nghe cả bài'), el('button', { class: 'btn small ghost', id: 'news-vi', onclick: () => vi.classList.toggle('hidden') }, 'Dịch')),
            vi),
          n.picture ? el('div', { class: 'news-pic' }, el('div', { html: A.clue(n.picture) }), el('div', { class: 'news-cap' }, C.clues[n.picture].vi)) : null),
        n.next ? el('div', { class: 'news-next' }, n.next) : null,
        el('div', { class: 'card-foot' }, el('span', { class: 'muted' }, 'Bấm vào từ tiếng Anh để xem nghĩa. Báo cũ luôn có ở nhà bạn.'),
          el('button', { class: 'btn primary', 'data-next': '1', onclick: done }, 'Gấp báo lại ▸'))));
      const off = ui.onKey(e => { if (e.key === 'Enter' || e.key === 'Escape') done(); });
      store.see(profile.id, 'news', [caseId]);
    });
  }

  // Every issue so far, newest first; the detective picks one to read again.
  async function papers(profile) {
    for (;;) {
      const list = story.papers(profile).reverse();
      if (!list.length) { await ui.card({ tag: 'BÁO', title: TT.season.paper, body: el('p', {}, 'Chưa có số báo nào. Khi bạn phá một vụ án trên phố Bạch Đằng, chị phóng viên sẽ viết bài về nó.'), button: 'Đóng' }); return; }
      const pick = await new Promise(resolve => {
        ui.clear();
        const end = v => { off(); ui.clear(); resolve(v); };
        ui.layer().className = 'dim';
        ui.layer().appendChild(el('div', { class: 'card', id: 'news-list' }, el('div', { class: 'card-tag' }, 'BÁO'), el('h2', {}, '📰 ' + TT.season.paper),
          el('div', { class: 'news-rows' }, list.map(p => el('button', { class: 'go-row' + (p.fresh ? ' new' : ''), 'data-paper': p.case, onclick: () => end(p.case) },
            el('span', { class: 'go-icon' }, '📰'), el('span', { class: 'go-name' }, el('b', {}, 'Số ' + p.no + ': ' + p.headline), el('i', {}, p.headlineVi)), el('span', { class: 'go-state' }, p.fresh ? 'MỚI' : 'Đã đọc')))),
          el('div', { class: 'card-foot' }, el('button', { class: 'btn', onclick: () => end(null) }, 'Đóng'))));
        const off = ui.onKey(e => { if (e.key === 'Escape') end(null); });
      });
      if (!pick) return;
      await paper(profile, pick);
    }
  }

  ui.story = { board, paper, papers };
})();
