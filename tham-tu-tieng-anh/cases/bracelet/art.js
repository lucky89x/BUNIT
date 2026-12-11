// Case "The Bracelet in the Locked Room" — pictures of the clues, shown in the notebook, on the city map,
// in some challenges and in the street newspaper.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  // A window with iron bars; open: the right half is pushed open.
  const win = (x, y, w, h) => `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="4" fill="#fbf6ea" stroke="#6b4a2f" stroke-width="2.5"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#a9d8f2"/><rect x="${x - 8}" y="${y + h + 4}" width="${w + 16}" height="7" rx="2" fill="#e8dcc4" stroke="#6b4a2f" stroke-width="1.5"/>`;
  const bars = (x, y, w, h, n) => Array.from({ length: n }, (_, i) => `<path d="M${x + (i + 1) * w / (n + 1)} ${y} V${y + h}" stroke="#3d434d" stroke-width="4" stroke-linecap="round"/>`).join('') + `<path d="M${x} ${y + h / 2} H${x + w}" stroke="#3d434d" stroke-width="3"/>`;
  // An orange tabby cat sitting, seen from the front. (cx, by): the middle of its feet.
  const cat = (cx, by, k) => `<path d="M${cx + 13 * k} ${by - 4 * k} Q${cx + 30 * k} ${by - 6 * k} ${cx + 26 * k} ${by - 24 * k}" stroke="#b9661f" stroke-width="${5 * k}" fill="none" stroke-linecap="round"/>
    <ellipse cx="${cx}" cy="${by - 14 * k}" rx="${15 * k}" ry="${15 * k}" fill="#e8973a" stroke="#6b3a12" stroke-width="1.5"/><ellipse cx="${cx}" cy="${by - 9 * k}" rx="${7 * k}" ry="${9 * k}" fill="#fff7ea"/>
    <path d="M${cx - 12 * k} ${by - 36 * k} L${cx - 14 * k} ${by - 50 * k} L${cx - 3 * k} ${by - 42 * k} Z M${cx + 12 * k} ${by - 36 * k} L${cx + 14 * k} ${by - 50 * k} L${cx + 3 * k} ${by - 42 * k} Z" fill="#e8973a" stroke="#6b3a12" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="${cx}" cy="${by - 34 * k}" r="${13 * k}" fill="#e8973a" stroke="#6b3a12" stroke-width="1.5"/>
    <circle cx="${cx - 5 * k}" cy="${by - 36 * k}" r="${2 * k}" fill="#2a2a2a"/><circle cx="${cx + 5 * k}" cy="${by - 36 * k}" r="${2 * k}" fill="#2a2a2a"/>
    <path d="M${cx - 2 * k} ${by - 31 * k} H${cx + 2 * k} L${cx} ${by - 28.5 * k} Z" fill="#d9534f"/>
    <ellipse cx="${cx - 6 * k}" cy="${by - 1 * k}" rx="${5 * k}" ry="${3 * k}" fill="#fff" stroke="#6b3a12" stroke-width="1"/><ellipse cx="${cx + 6 * k}" cy="${by - 1 * k}" rx="${5 * k}" ry="${3 * k}" fill="#fff" stroke="#6b3a12" stroke-width="1"/>`;
  // A folded paper crane with a word on its wing.
  const crane = (x, y, k, word) => `<path d="M${x - 30 * k} ${y + 8 * k} L${x - 4 * k} ${y - 30 * k} L${x + 8 * k} ${y + 4 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 8 * k} ${y + 6 * k} L${x + 26 * k} ${y - 26 * k} L${x + 22 * k} ${y + 8 * k} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x + 22 * k} ${y + 8 * k} L${x - 4 * k} ${y + 22 * k} Z" fill="#dfe4ea" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x + 22 * k} ${y + 8 * k} L${x + 42 * k} ${y - 16 * k} L${x + 34 * k} ${y + 10 * k} Z M${x + 42 * k} ${y - 16 * k} L${x + 52 * k} ${y - 10 * k} L${x + 42 * k} ${y - 9 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x - 50 * k} ${y - 8 * k} L${x - 26 * k} ${y} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    ${word ? `<text x="${x - 9 * k}" y="${y - 2 * k}" font-size="${10 * k}" text-anchor="middle" fill="#2f5fb0" font-weight="700" font-family="Arial" transform="rotate(-52 ${x - 9 * k} ${y - 2 * k})">${word}</text>` : ''}`;
  const paw = (x, y, k, col) => `<ellipse cx="${x}" cy="${y}" rx="${4 * k}" ry="${3.4 * k}" fill="${col}"/><circle cx="${x - 4.5 * k}" cy="${y - 5 * k}" r="${1.7 * k}" fill="${col}"/><circle cx="${x - 1.5 * k}" cy="${y - 6.6 * k}" r="${1.7 * k}" fill="${col}"/><circle cx="${x + 1.8 * k}" cy="${y - 6.6 * k}" r="${1.7 * k}" fill="${col}"/><circle cx="${x + 4.8 * k}" cy="${y - 5 * k}" r="${1.7 * k}" fill="${col}"/>`;
  const bracelet = (cx, cy, r) => `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.62}" fill="none" stroke="#1f7a5c" stroke-width="${r * 0.36}"/><ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.62}" fill="none" stroke="#3fb58a" stroke-width="${r * 0.22}"/>
    <path d="M${cx - r * 0.8} ${cy - r * 0.3} Q${cx - r * 0.4} ${cy - r * 0.62} ${cx + r * 0.1} ${cy - r * 0.62}" stroke="rgba(255,255,255,.75)" stroke-width="${r * 0.08}" fill="none" stroke-linecap="round"/>`;

  Object.assign(TT.art.clues, {
    br_window: svg(`<rect width="160" height="120" fill="#e8dccb"/>${win(34, 16, 92, 70)}<path d="M84 16 H126 V86 H84 Z" fill="rgba(255,255,255,.45)" stroke="#6b4a2f" stroke-width="1.5"/>${bars(34, 16, 92, 70, 6)}
      <rect x="20" y="100" width="120" height="14" rx="3" fill="#b98452" stroke="#6b4a2f" stroke-width="1.5"/>`),
    br_key: svg(`<rect width="160" height="120" fill="#efe6d2"/><rect x="0" y="86" width="160" height="34" fill="#b98452"/><path d="M0 86 H160" stroke="#6b4a2f" stroke-width="2"/>
      <rect x="18" y="46" width="30" height="40" rx="6" fill="#f08aa8" stroke="#778" stroke-width="1.5"/><rect x="112" y="46" width="30" height="40" rx="6" fill="#8fc9ea" stroke="#778" stroke-width="1.5"/>
      <g transform="rotate(-12 80 78)"><circle cx="58" cy="78" r="13" fill="none" stroke="#c9a23a" stroke-width="7"/><rect x="70" y="74.5" width="46" height="7" rx="2" fill="#c9a23a"/><rect x="100" y="81" width="6" height="9" fill="#c9a23a"/><rect x="109" y="81" width="6" height="7" fill="#c9a23a"/></g>
      ${Array.from({ length: 34 }, (_, i) => `<circle cx="${44 + (i * 37) % 76}" cy="${62 + (i * 23) % 30}" r="${1 + (i % 3) * 0.6}" fill="rgba(120,110,95,.5)"/>`).join('')}
      <ellipse cx="82" cy="80" rx="46" ry="16" fill="rgba(160,150,130,.28)"/>`),
    br_photo: svg(`<rect x="8" y="6" width="144" height="108" rx="3" fill="#fff" stroke="#b9b2a0" stroke-width="2"/><rect x="16" y="14" width="128" height="80" fill="#cfe3b8"/><rect x="16" y="14" width="128" height="54" fill="#efe2c9"/>
      ${win(46, 22, 68, 40)}${cat(84, 62, 0.85)}${bars(46, 22, 68, 40, 5)}
      <text x="80" y="108" font-size="9" text-anchor="middle" fill="#666" font-family="Arial">Bach Dang Street · this morning</text>`),
    br_crane: svg(`<rect width="160" height="120" fill="#cfe3b8"/><rect x="0" y="84" width="160" height="36" fill="#e8dcc4"/><path d="M0 84 H160" stroke="#6b4a2f" stroke-width="2"/>
      ${crane(80, 62, 1.25, 'SAVE')}${paw(132, 104, 0.9, '#fff')}${paw(146, 96, 0.9, '#fff')}`),
    br_flour: svg(`<rect width="160" height="120" fill="#d9e2dc"/>${[0, 1, 2, 3].map(i => `<path d="M${i * 40} 0 V120" stroke="#c3cec7" stroke-width="1.5"/>`).join('')}<path d="M0 60 H160" stroke="#c3cec7" stroke-width="1.5"/>
      <ellipse cx="96" cy="84" rx="56" ry="24" fill="#fff"/><ellipse cx="126" cy="64" rx="22" ry="12" fill="#fff"/>
      <g transform="rotate(-38 42 60)"><rect x="22" y="26" width="42" height="62" rx="6" fill="#f1e8d0" stroke="#8a7a52" stroke-width="2"/><rect x="22" y="26" width="42" height="12" rx="5" fill="#d9c9a0" stroke="#8a7a52" stroke-width="1.5"/><rect x="29" y="50" width="28" height="18" rx="2" fill="#d9534f"/><text x="43" y="62.5" font-size="8.5" text-anchor="middle" fill="#fff" font-weight="700" font-family="Arial">FLOUR</text></g>
      ${paw(84, 86, 1.2, '#cfc6b2')}${paw(104, 74, 1.2, '#cfc6b2')}${paw(122, 88, 1.2, '#cfc6b2')}${paw(140, 72, 1.2, '#cfc6b2')}`),
    br_bracelet: svg(`<rect width="160" height="120" fill="#e8dccb"/><rect x="0" y="92" width="160" height="28" fill="#b98452"/><path d="M0 92 H160" stroke="#6b4a2f" stroke-width="2"/>
      ${[[-28, '#d9534f'], [0, '#f3c13a'], [26, '#e86aa0']].map(([dx, col]) => `<path d="M80 40 Q${80 + dx * 0.6} 24 ${80 + dx} 14" stroke="#3a8f48" stroke-width="3" fill="none"/><circle cx="${80 + dx}" cy="14" r="9" fill="${col}"/><circle cx="${80 + dx}" cy="14" r="3" fill="#fff3c4"/>`).join('')}
      <path d="M62 38 H98 L108 70 L100 92 H60 L52 70 Z" fill="rgba(143,201,234,.55)" stroke="#2f5f8a" stroke-width="2.5" stroke-linejoin="round"/><rect x="58" y="32" width="44" height="8" rx="4" fill="#a9d6f0" stroke="#2f5f8a" stroke-width="2"/>
      ${bracelet(80, 78, 15)}<path d="M66 46 L62 68" stroke="rgba(255,255,255,.7)" stroke-width="4" stroke-linecap="round"/>
      ${paw(22, 102, 0.9, '#fff')}${paw(36, 110, 0.9, '#fff')}${paw(124, 104, 0.9, '#fff')}`),
  });

  // ---- in the garden: Grandma's window and the crane on its sill, as two things --------------------
  // The crane is a small thing of its own (b_crane) so that it is gone once the detective takes it; the
  // window (b_sill) stays, with the small white footprints on its sill.
  const A = TT.art, D = A.draw;
  if (!A.addProps) return;
  A.addProps({
    // The barred window seen from the garden, with three small white paw prints on the sill.
    br_pawwindow(c, x, y, w, h) {
      A.prop(c, { k: 'barwindow', x: (x + w / 2) / 64, y: (y + h / 2) / 64, w: w / 64, h: h / 64 }, 64);
      for (const [dx, dy] of [[0.62, 5], [0.72, 6], [0.82, 5]]) {
        D.circle(c, x + w * dx, y + h + dy, 2.2, '#fff');
        D.circle(c, x + w * dx - 2.5, y + h + dy - 2.8, 1, '#fff'); D.circle(c, x + w * dx + 2.5, y + h + dy - 2.8, 1, '#fff');
      }
    },
    // The white paper crane on the sill. Its box (b_crane: 15.0, 1.0, 0.6 × 0.5) covers the bird and the
    // sill under it, so a click on the bird picks the crane, not the window behind it.
    br_crane(c, x, y, w, h) {
      const cx = x + w / 2, cy = y + h * 0.42, k = 0.9, ink = '#8a8f98';
      D.poly(c, [cx - 14 * k, cy + 4 * k, cx - 2 * k, cy - 14 * k, cx + 4 * k, cy + 2 * k], '#ffffff', ink, 1.2);
      D.poly(c, [cx - 4 * k, cy + 3 * k, cx + 12 * k, cy - 12 * k, cx + 10 * k, cy + 4 * k], '#eef1f5', ink, 1.2);
      D.poly(c, [cx - 14 * k, cy + 4 * k, cx + 10 * k, cy + 4 * k, cx - 2 * k, cy + 10 * k], '#dfe4ea', ink, 1.2);
      D.poly(c, [cx + 10 * k, cy + 4 * k, cx + 20 * k, cy - 8 * k, cx + 16 * k, cy + 5 * k], '#ffffff', ink, 1.2);
      D.poly(c, [cx + 20 * k, cy - 8 * k, cx + 25 * k, cy - 5 * k, cx + 20 * k, cy - 4.5 * k], '#eef1f5', ink, 1);
      D.poly(c, [cx - 14 * k, cy + 4 * k, cx - 24 * k, cy - 4 * k, cx - 12 * k, cy + 0 * k], '#eef1f5', ink, 1.2);
    },
  });
})();
