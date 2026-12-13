// Shared pieces of the interface: the overlay layer, clickable English text, documents, key handling.
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el;

  // Set by the game when a case starts: {C, S, name, look, changed()}.
  ui.ctx = null;

  ui.layer = () => document.getElementById('overlay');
  ui.clear = () => { ui.layer().innerHTML = ''; ui.layer().className = ''; closePop(); };

  // Only the newest key handler receives keys; closing it gives keys back to the one before.
  const keyStack = [];
  ui.onKey = function (fn) {
    keyStack.push(fn);
    return () => { const i = keyStack.indexOf(fn); if (i >= 0) keyStack.splice(i, 1); };
  };
  ui.keyBusy = () => keyStack.length > 0;
  document.addEventListener('keydown', e => {
    if (!keyStack.length) return;
    e.ttHandled = true;   // the game's own key handler must leave this key alone
    if (e.repeat) return;
    const typing = /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
    if (typing && e.key !== 'Enter' && e.key !== 'Escape') return;
    if (keyStack[keyStack.length - 1](e, typing) !== false && [' ', 'Enter', 'ArrowUp', 'ArrowDown'].includes(e.key) && !typing) e.preventDefault();
  });

  ui.toast = function (msg, kind) {
    const box = document.getElementById('toasts');
    const t = el('div', { class: 'toast ' + (kind || '') }, msg);
    box.appendChild(t);
    while (box.children.length > 4) box.firstChild.remove();   // many at once: only the newest stay
    setTimeout(() => t.classList.add('gone'), 2200);
    setTimeout(() => t.remove(), 2800);
  };

  // who: the voice to use ({sex, kid}, see ui.voiceOf); without it the usual reading voice.
  ui.speakBtn = function (text, label, who) {
    if (!TT.audio.canSpeak()) return null;
    return el('button', { class: 'btn small ghost speak', title: 'Nghe đọc', onclick: e => { e.stopPropagation(); TT.audio.speak(text, who); } }, '🔊' + (label ? ' ' + label : ''));
  };
  // The voice of a person drawn with this look: a man or a woman, a student or a grown-up.
  ui.voiceOf = look => (look ? { sex: look.sex, kid: !look.adult } : null);
  // Read aloud by itself (a line just said, a sentence just put right), unless the player turned that off.
  ui.autoSpeak = (text, who) => { if (TT.store.setting('autoSpeak') !== false) TT.audio.speak(text, who); };

  // ---- clickable English ------------------------------------------------------------------------
  let pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  document.addEventListener('click', e => { if (pop && !pop.contains(e.target) && !e.target.classList.contains('w')) closePop(); });

  function showWord(span, hit) {
    closePop();
    const C = ui.ctx.C, S = ui.ctx.S, v = hit.core ? C.vocab[hit.key] : null;
    const keep = v && !ui.ctx.reading;      // reading the newspaper at home is outside any case: nothing goes into a notebook
    if (keep && !S.vocab[hit.key]) { S.vocab[hit.key] = { right: 0, wrong: 0 }; ui.ctx.changed(); }
    pop = el('div', { class: 'wordpop' },
      el('div', { class: 'wp-head' }, el('b', {}, v ? v.en : span.textContent.toLowerCase()), v ? el('span', { class: 'ipa' }, v.ipa) : null, ui.speakBtn(v ? v.en : span.textContent)),
      el('div', { class: 'wp-vi' }, hit.vi),
      keep ? el('div', { class: 'wp-note' }, '★ Từ của vụ án, đã lưu vào sổ tay') : null);
    const stage = document.getElementById('stage');
    stage.appendChild(pop);
    const scale = stage.getBoundingClientRect().width / 1280;
    const r = span.getBoundingClientRect(), s = stage.getBoundingClientRect();
    const x = (r.left - s.left) / scale, y = (r.top - s.top) / scale;
    pop.style.left = Math.max(10, Math.min(1280 - 330, x - 20)) + 'px';
    pop.style.top = (y > 150 ? y - pop.offsetHeight - 10 : y + r.height / scale + 8) + 'px';
  }

  // English text in which every known word can be clicked for its meaning.
  // mark: lower-case words to underline (where answer choices differ, see TT.grader.diffWords).
  // help: in the help mode, a past verb carries the verb it comes from in small letters: saw (see).
  ui.helping = () => TT.store.setting('helpVi') === true;
  ui.english = function (text, cls, mark, help) {
    const out = el('span', { class: 'en ' + (cls || '') });
    const marked = t => !!mark && mark.size > 0 && (t.toLowerCase().replace(/’/g, "'").match(/[a-z]+(?:'[a-z]+)*/g) || []).some(w => mark.has(w));
    for (const tok of TT.state.tokens(ui.ctx.C, text)) {
      // Inside an answer button a click chooses the answer; the meaning still shows when the mouse rests on the word.
      if (tok.hit) {
        out.appendChild(el('span', { class: 'w' + (tok.hit.core ? ' core' : '') + (marked(tok.t) ? ' diff' : ''), title: tok.hit.vi, onclick: e => { if (e.target.closest('button')) return; e.stopPropagation(); showWord(e.target, tok.hit); } }, tok.t));
        const base = help && TT.state.pastBase(ui.ctx.C, tok.t);
        if (base) out.appendChild(el('span', { class: 'past-base', title: 'Quá khứ của “' + base + '”' }, '(' + base + ')'));
      } else if (marked(tok.t)) for (const part of tok.t.split(/(\p{L}+(?:['’]\p{L}+)*)/u)) { if (part) out.appendChild(marked(part) ? el('u', { class: 'diff' }, part) : document.createTextNode(part)); }
      else out.appendChild(document.createTextNode(tok.t));
    }
    return out;
  };

  // ---- documents (evidence on paper) ------------------------------------------------------------
  ui.docView = function (docId) {
    const d = ui.ctx.C.docs[docId];
    const body = el('div', { class: 'doc-body' });
    if (d.kind === 'table') {
      body.appendChild(el('table', {},
        el('tr', {}, d.head.map(h => el('th', {}, ui.english(h)))),
        d.rows.map(r => el('tr', {}, r.map(c => el('td', {}, ui.english(c)))))));
    } else for (const l of d.lines) body.appendChild(el('p', {}, ui.english(l)));
    const vi = el('div', { class: 'doc-vi hidden' }, d.vi.map(l => el('p', {}, l)));
    return el('div', { class: 'doc doc-' + d.kind },
      el('div', { class: 'doc-title' }, ui.english(d.title)), body,
      el('button', { class: 'btn small ghost', onclick: () => vi.classList.toggle('hidden') }, 'Dịch'), vi);
  };

  // A centred card with a title, some content and one button. Resolves when the button is pressed.
  ui.card = function (opts) {
    return new Promise(resolve => {
      ui.clear();
      const done = () => { off(); ui.clear(); resolve(); };
      const btn = el('button', { class: 'btn primary', 'data-next': '1', onclick: done }, opts.button || 'Tiếp ▸');
      ui.layer().className = 'dim';
      ui.layer().appendChild(el('div', { class: 'card ' + (opts.cls || '') },
        opts.tag ? el('div', { class: 'card-tag' }, opts.tag) : null,
        opts.title ? el('h2', {}, opts.title) : null,
        opts.body, el('div', { class: 'card-foot' }, opts.extra || null, btn)));
      const off = ui.onKey(e => { if (e.key === 'Enter' || e.key === ' ') done(); });
    });
  };

  // A yes/no question. Resolves true or false.
  ui.confirm = function (title, text, yes, no) {
    return new Promise(resolve => {
      ui.clear();
      const end = v => { off(); ui.clear(); resolve(v); };
      ui.layer().className = 'dim';
      ui.layer().appendChild(el('div', { class: 'card' }, el('h2', {}, title), el('p', {}, text),
        el('div', { class: 'card-foot' }, el('button', { class: 'btn ghost', onclick: () => end(false) }, no || 'Không'), el('button', { class: 'btn primary', onclick: () => end(true) }, yes || 'Có'))));
      const off = ui.onKey(e => { if (e.key === 'Escape') end(false); });
    });
  };

  // Saves text as a file on the computer.
  ui.download = function (name, text) {
    const a = el('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: name });
    document.body.appendChild(a); a.click(); a.remove();
  };
})();
