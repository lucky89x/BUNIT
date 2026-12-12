// "Đưa ra…": the child picks a clue card from the notebook and shows it to the person or thing the detective
// stands at. What happens is in the content (thing.show) and the rules in js/core/state.js (showFor).
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el;

  // target: {id, name}. Resolves the clue id picked, or null.
  function pick(C, S, target) {
    return new Promise(resolve => {
      ui.clear();
      const end = id => { off(); ui.clear(); resolve(id); };
      ui.layer().className = 'dim';
      const cards = S.clues.filter(id => C.clues[id]).map(id => {
        const c = C.clues[id];
        return el('button', { class: 'btn pick show-pick', 'data-show': id, onclick: () => end(id) },
          el('span', { class: 'pick-art', html: TT.art.clue(id) }),
          el('span', {}, el('b', {}, ui.english(c.en)), ' · ', c.vi));
      });
      ui.layer().appendChild(el('div', { class: 'card show-card' },
        el('div', { class: 'card-tag' }, '📤 ĐƯA RA…'),
        el('h2', {}, 'Đưa thẻ nào cho ' + target.name + '?'),
        el('p', { class: 'muted' }, 'Chọn một thẻ trong sổ tay. Nếu thẻ đó có liên quan, sẽ có chuyện mới.'),
        el('div', { class: 'show-grid' }, cards),
        el('div', { class: 'card-foot' }, el('button', { class: 'btn ghost', 'data-show-cancel': '1', onclick: () => end(null) }, 'Thôi, để sau'))));
      const off = ui.onKey(e => { if (e.key === 'Escape') end(null); });
    });
  }

  ui.show = { pick };
})();
