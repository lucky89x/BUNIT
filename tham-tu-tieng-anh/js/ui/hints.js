// "Hỏi bác Long" (from level 1 of "Tự điều tra"): the card with the three rungs, and the free help of the
// safety net (a line from Lan, two cards to compare, the offer of one piece). The rules are in js/core/state.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el, st = TT.state;
  const KIND = { where: 'Chỗ nên xem', compare: 'So hai thứ', reveal: 'Một mảnh' };

  // A person of the case, or a grown-up from the shared cast when the case has no such person.
  function person(C, id) {
    const p = C.people[id];
    if (p) return p;
    const look = TT.cast && TT.cast.looks[id];
    return { name: id === 'long' ? 'Mr. Long' : id, role: '', look };
  }
  // How the child calls the grown-up who gives hints: "bác Long" unless the case says otherwise.
  const name = C => C.hintName || (st.hintBy(C) === 'long' ? 'bác Long' : person(C, st.hintBy(C)).name);
  const face = p => el('div', { class: 'portrait', html: p.look ? TT.art.portrait(p.look, 'neutral') : '' });

  // The names of the two cards of a compare rung. A card the child has not found yet is not named.
  function cardNames(C, S, ids) {
    return ids.map(id => {
      if (C.clues[id]) return S.clues.includes(id) ? C.clues[id].en + ' (' + C.clues[id].vi + ')' : 'một thứ cháu chưa tìm thấy';
      const s = (C.statements || {})[id];
      if (s) return S.stmts.includes(id) ? 'lời ' + C.people[s.who].name + ': “' + s.en + '”' : 'một lời khai cháu chưa nghe';
      return id;
    });
  }

  function rungView(C, S, r, notebook) {
    const head = el('div', { class: 'rung-tag' }, 'Bậc ' + r.n + ' · ' + KIND[r.kind] + (r.label ? ' (' + r.label + ')' : ''));
    if (r.kind !== 'compare') return el('div', { class: 'rung', 'data-rung-open': r.n }, head, el('p', {}, r.text));
    return el('div', { class: 'rung', 'data-rung-open': r.n }, head, el('p', {}, r.text),
      el('ul', { class: 'rung-cards' }, cardNames(C, S, r.ids).map(t => el('li', {}, t))),
      notebook ? el('button', { class: 'btn small', 'data-compare-open': '1', onclick: notebook }, '📓 Mở sổ tay xem hai thứ này') : null);
  }

  // The card of the hint button. o: {C, S, ask() -> rung | null, notebook()}. Resolves when closed.
  function card(o) {
    const { C, S } = o, who = person(C, st.hintBy(C));
    return new Promise(resolve => {
      const done = () => { off(); ui.clear(); resolve(); };
      const off = ui.onKey(e => { if (e.key === 'Escape' || e.key === 'Enter') done(); });
      function draw() {
        ui.clear();
        ui.layer().className = 'dim';
        const L = st.ladder(S, C), have = L ? st.opened(S, L.key) : [];
        const next = L && L.rungs.find(r => !have.includes(r.n));
        const body = !L ? el('p', {}, 'Bây giờ ' + self(C) + ' chưa có gì để gợi ý. Cháu cứ đi quanh, xem và hỏi mọi người nhé.')
          : el('div', {}, have.length ? null : el('p', { class: 'muted' }, 'Bác chỉ chỗ nên xem, không nói đáp án. Mỗi bậc chỉ trả một lần, xem lại thì miễn phí.'),
            L.rungs.filter(r => have.includes(r.n)).map(r => rungView(C, S, r, o.notebook)));
        const buy = next ? el('button', { class: 'btn' + (next.n === 3 ? ' danger' : ''), 'data-rung': next.n, onclick: () => { o.ask(); draw(); } },
          'Hỏi bậc ' + next.n + (next.label ? ' (' + next.label + ')' : '') + ' · −' + next.price + ' ⭐ của vụ') : null;
        ui.layer().appendChild(el('div', { class: 'card hint-card ask-card' },
          el('div', { class: 'card-tag' }, '🔍 HỎI ' + name(C).toUpperCase()),
          el('div', { class: 'ask-who' }, face(who), el('div', {}, el('h2', {}, name(C)), body)),
          el('div', { class: 'card-foot' }, el('span', { class: 'muted' }, 'Gợi ý trừ vào sao của vụ này, sao trong ví không bị trừ.'), buy,
            el('button', { class: 'btn primary', 'data-next': '1', onclick: done }, 'Đã hiểu ▸'))));
      }
      draw();
    });
  }

  // A free line of the safety net, said in a conversation panel. Resolves when closed.
  // A line of the safety net: written in the grown-up's voice, adapted when a friend (Lan) says it.
  const voiced = (C, due) => (due.by !== st.hintBy(C) ? st.friendVoice(due.text, name(C)) : due.text);
  // The grown-up's own word for themself: "bác", "bà", "cô".
  const self = C => name(C).split(' ')[0].toLowerCase();

  function line(C, S, due, notebook) {
    const who = person(C, due.by);
    return new Promise(resolve => {
      ui.clear();
      const done = () => { off(); ui.clear(); resolve(); };
      const off = ui.onKey(e => { if (e.key === 'Enter' || e.key === ' ') done(); });
      ui.layer().className = 'talk';
      ui.layer().appendChild(el('div', { class: 'dialogue net-line', 'data-net': due.n }, face(who),
        el('div', { class: 'dlg-main' }, el('div', { class: 'dlg-name' }, who.name, el('span', { class: 'dlg-role' }, 'gợi ý miễn phí')),
          el('div', { class: 'dlg-text vi' }, voiced(C, due)),
          due.kind === 'compare' ? el('ul', { class: 'rung-cards' }, cardNames(C, S, due.ids).map(t => el('li', {}, t))) : null,
          el('div', { class: 'dlg-foot' }, due.kind === 'compare' && notebook ? el('button', { class: 'btn small', 'data-compare-open': '1', onclick: () => { done(); notebook(); } }, '📓 Mở sổ tay') : null,
            el('button', { class: 'btn primary', 'data-next': '1', onclick: done }, 'Cảm ơn ▸')))));
    });
  }

  // "Cháu có muốn bác giúp một mảnh không?" Resolves true or false.
  function offer(C) {
    const who = person(C, st.hintBy(C));
    return new Promise(resolve => {
      ui.clear();
      const end = v => { off(); ui.clear(); resolve(v); };
      const off = ui.onKey(e => { if (e.key === 'Escape') end(false); });
      ui.layer().className = 'talk';
      ui.layer().appendChild(el('div', { class: 'dialogue net-offer' }, face(who),
        el('div', { class: 'dlg-main' }, el('div', { class: 'dlg-name' }, who.name),
          el('div', { class: 'dlg-text vi' }, 'Cháu tìm lâu rồi đấy. Cháu có muốn ' + self(C) + ' giúp một mảnh không? (Miễn phí, nhưng sẽ lộ bớt đáp án.)'),
          el('div', { class: 'dlg-foot' }, el('button', { class: 'btn ghost', 'data-offer': 'no', onclick: () => end(false) }, 'Không, cháu tự tìm'),
            el('button', { class: 'btn primary', 'data-offer': 'yes', onclick: () => end(true) }, 'Có, ' + self(C) + ' giúp cháu')))));
    });
  }

  // The same free help inside a challenge, under its feedback line. take(yes) is called when the child
  // answers the offer. Returns a node.
  function inline(C, S, due, take) {
    const who = person(C, due.by);
    const box = el('div', { class: 'net-tip', 'data-net': due.n });
    const say = t => el('span', {}, el('b', {}, '💬 ' + who.name + ': '), t);
    if (!due.offer) {
      box.appendChild(say(voiced(C, due) + (due.kind === 'compare' ? ' ' + cardNames(C, S, due.ids).join(' · ') + ' (bấm 📓 Sổ tay để xem).' : '')));
      return box;
    }
    const answer = yes => { box.innerHTML = ''; take(yes); box.appendChild(say(yes ? due.text : 'Được, cháu cứ tự tìm nhé.')); };
    box.appendChild(say('Cháu có muốn ' + self(C) + ' giúp một mảnh không? '));
    box.appendChild(el('button', { class: 'btn small', 'data-offer': 'yes', onclick: () => answer(true) }, 'Có'));
    box.appendChild(el('button', { class: 'btn small ghost', 'data-offer': 'no', onclick: () => answer(false) }, 'Không'));
    return box;
  }

  ui.hints = { card, line, offer, inline, name, person };
})();
