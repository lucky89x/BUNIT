// Small shared helpers. Every script hangs its public API on the one global TT.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};
TT.ui = TT.ui || {};
TT.art = TT.art || {};

TT.util = {
  // el('div', {class:'x', onclick:fn, html:'<b>..</b>'}, child, 'text', [more])
  el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat(Infinity)) {
      if (kid == null || kid === false) continue;
      e.appendChild(typeof kid === 'object' ? kid : document.createTextNode(String(kid)));
    }
    return e;
  },
  shuffle(arr, rnd) {
    const a = arr.slice(), r = rnd || Math.random;
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  fmtTime(sec) {
    const m = Math.floor(sec / 60);
    return m < 60 ? m + "'" : Math.floor(m / 60) + 'g' + String(m % 60).padStart(2, '0') + "'";
  },
  esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  },
};
