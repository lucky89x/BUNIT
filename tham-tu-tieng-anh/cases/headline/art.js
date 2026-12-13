// Side story "Thu Ha's Headlines" — the pictures of its clues (notebook, map), the furniture and the room
// looks it brings itself: the carpet and the wall of the city library's reading room.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  // A cat's paw print (Muop walks on everything).
  const paw = (x, y, k, col) => `<ellipse cx="${x}" cy="${y}" rx="${4 * k}" ry="${3.4 * k}" fill="${col}"/><circle cx="${x - 4.5 * k}" cy="${y - 5 * k}" r="${1.7 * k}" fill="${col}"/><circle cx="${x - 1.5 * k}" cy="${y - 6.6 * k}" r="${1.7 * k}" fill="${col}"/><circle cx="${x + 1.8 * k}" cy="${y - 6.6 * k}" r="${1.7 * k}" fill="${col}"/><circle cx="${x + 4.8 * k}" cy="${y - 5 * k}" r="${1.7 * k}" fill="${col}"/>`;
  // One old shop of the street: a front with a sign, a door and a window; (x, y) its top-left corner.
  const shop = (x, y, w, h, wall, roof, sign) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${wall}" stroke="#6b4a2f" stroke-width="1.2"/>
    <path d="M${x - 3} ${y} L${x + w / 2} ${y - 12} L${x + w + 3} ${y} Z" fill="${roof}" stroke="#6b4a2f" stroke-width="1.2" stroke-linejoin="round"/>
    <rect x="${x + 4}" y="${y + 18}" width="${w - 8}" height="9" rx="1.5" fill="#fbf3dc" stroke="#6b4a2f" stroke-width="0.8"/>
    <text x="${x + w / 2}" y="${y + 25}" font-size="6.4" text-anchor="middle" fill="#5a3a1a" font-weight="700" font-family="Arial">${sign}</text>
    <rect x="${x + 5}" y="${y + 31}" width="${w * 0.36}" height="${h - 31}" fill="#7a4f2c" stroke="#4a2f18" stroke-width="0.8"/>
    <rect x="${x + w * 0.5}" y="${y + 32}" width="${w * 0.38}" height="13" fill="#bfe3f4" stroke="#6b4a2f" stroke-width="0.8"/>`;
  const tree = (x, y, k) => `<rect x="${x - 2 * k}" y="${y - 2}" width="${4 * k}" height="${16 * k}" fill="#7a4f2c"/>
    <circle cx="${x}" cy="${y - 6 * k}" r="${11 * k}" fill="#4f9a55"/><circle cx="${x - 7 * k}" cy="${y}" r="${7 * k}" fill="#438a49"/><circle cx="${x + 7 * k}" cy="${y - 1 * k}" r="${7.5 * k}" fill="#5aa760"/>`;
  // A crane drawn with a blue pen: only lines, a little shaky.
  const inkCrane = (x, y, k) => `<g fill="none" stroke="#2f5fb0" stroke-width="${1.3}" stroke-linejoin="round" stroke-linecap="round">
    <path d="M${x - 12 * k} ${y + 2 * k} L${x - 2 * k} ${y - 12 * k} L${x + 3 * k} ${y + 1 * k} Z"/><path d="M${x - 3 * k} ${y + 2 * k} L${x + 10 * k} ${y - 10 * k} L${x + 9 * k} ${y + 3 * k}"/>
    <path d="M${x - 12 * k} ${y + 2 * k} L${x + 9 * k} ${y + 3 * k} L${x - 2 * k} ${y + 8 * k} Z"/><path d="M${x + 9 * k} ${y + 3 * k} L${x + 17 * k} ${y - 6 * k} L${x + 20 * k} ${y - 4 * k}"/>
    <path d="M${x - 12 * k} ${y + 2 * k} L${x - 19 * k} ${y - 4 * k}"/></g>`;
  // The photo of the old shops: the tea shop, the bookshop between it and the bakery, two trees in front.
  const photo = (crane) => `<rect x="6" y="5" width="148" height="110" rx="3" fill="#fff" stroke="#b9b2a0" stroke-width="2"/>
    <rect x="13" y="12" width="134" height="84" fill="#cfe9f7"/><rect x="13" y="80" width="134" height="16" fill="#cbbfa6"/>
    ${shop(18, 34, 38, 48, '#f3d58a', '#b8433a', 'TEA')}
    <circle cx="37" cy="45" r="5" fill="#fff" stroke="#4a2f18" stroke-width="1.2"/><path d="M37 45 V41.5 M37 45 H39.5" stroke="#4a2f18" stroke-width="1"/>
    ${shop(61, 30, 38, 52, '#d9e6c6', '#3f7d5a', 'BOOKS')}
    ${shop(104, 34, 38, 48, '#f6c9b3', '#9c4a32', 'BAKERY')}
    ${tree(30, 84, 0.9)}${tree(128, 84, 0.9)}
    ${crane ? inkCrane(133, 104, 0.72) : ''}
    <text x="62" y="108" font-size="8" text-anchor="middle" fill="#666" font-family="Arial">Bach Dang Street</text>`;

  Object.assign(TT.art.clues, {
    // The first page: a jumbled headline, red pen marks, and Muop's footprint.
    hl_draft: svg(`<rect width="160" height="120" fill="#c9a77c"/>
      <g transform="rotate(-3 80 60)"><rect x="22" y="8" width="116" height="106" rx="2" fill="#fffdf4" stroke="#9a927f" stroke-width="1.5"/>
      <text x="80" y="22" font-size="7.4" text-anchor="middle" fill="#222" font-weight="700" font-family="Georgia, serif">BACH DANG STREET NEWS</text>
      <path d="M30 26 H130" stroke="#333" stroke-width="1"/>
      <text x="80" y="38" font-size="7" text-anchor="middle" fill="#333" font-weight="700" font-family="Arial">shops street six There</text>
      <text x="80" y="47" font-size="7" text-anchor="middle" fill="#333" font-weight="700" font-family="Arial">old our are in</text>
      <path d="M40 50 Q80 56 122 49" stroke="#d9534f" stroke-width="1.6" fill="none"/><text x="128" y="42" font-size="12" fill="#d9534f" font-weight="700" font-family="Arial">?</text>
      ${[60, 66, 72, 78, 84, 90, 96].map((y, i) => `<path d="M32 ${y} H${i % 3 === 2 ? 96 : 128}" stroke="#b9b2a0" stroke-width="2"/>`).join('')}
      ${paw(108, 92, 1.5, 'rgba(232,151,58,.75)')}${paw(122, 104, 1.5, 'rgba(232,151,58,.6)')}</g>`),
    hl_photo: svg(photo(true)),
  });

  // ---- furniture of its own: Thu Ha's desk, and a stand of newspapers -------------------------------
  const D = TT.art.draw;
  TT.art.addProps({
    // A long wooden table covered with Thu Ha's things: laptop, papers, a blue pen, her camera and her bag.
    headline_desk(c, x, y, w, h) {
      const z = 20, top = y - z, wood = '#a8754a', edge = D.shade(wood, -0.36);
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      for (const lx of [x + 5, x + w - 14]) D.rr(c, lx, y + h - z - 4, 9, z + 4, 2, D.shade(wood, -0.3), edge, 1.5);
      D.rr(c, x + 1, y + h - z - 2, w - 2, 11, 3, D.shade(wood, -0.2), edge, 1.5);
      D.rr(c, x, top, w, h, 6, D.grad(c, top, top + h, [D.shade(wood, 0.08), wood, D.shade(wood, -0.05)]), edge, 1.5);
      D.line(c, [x + 6, top + 2.5, x + w - 6, top + 2.5], 'rgba(255,255,255,.4)', 2);
      // papers, a little everywhere
      for (const [dx, dy, a] of [[18, 16, -0.2], [40, 30, 0.15], [w - 70, 34, -0.1], [w * 0.42, 10, 0.25]]) {
        c.save(); c.translate(x + dx, top + dy); c.rotate(a);
        D.rr(c, -14, -10, 28, 20, 1.5, '#fffdf2', '#9a927f', 1); for (let i = 0; i < 3; i++) D.line(c, [-10, -5 + i * 5, 10, -5 + i * 5], '#b9b2a0', 1.2);
        c.restore();
      }
      // the laptop, open, with a jumbled headline on its screen and an orange cat hair or two
      const lx = x + w * 0.5 - 22, ly = top + 22;
      D.rr(c, lx - 4, ly, 52, 16, 3, '#c9ccd2', '#5d636e', 1.2);
      D.rr(c, lx, ly - 30, 44, 30, 3, '#3a3f4a', '#22252c', 1.2); D.rr(c, lx + 3, ly - 27, 38, 23, 2, '#e9f3fa');
      for (let i = 0; i < 3; i++) D.line(c, [lx + 7, ly - 22 + i * 6, lx + 7 + [28, 20, 24][i], ly - 22 + i * 6], ['#d9534f', '#555', '#555'][i], 2);
      D.line(c, [lx + 6, ly + 6, lx + 16, ly + 9], '#e8973a', 1.2); D.line(c, [lx + 30, ly + 4, lx + 38, ly + 8], '#e8973a', 1.2);
      // the blue pen
      c.save(); c.translate(x + w - 64, top + 18); c.rotate(0.5);
      D.rr(c, 0, 0, 24, 4.5, 1.5, '#2f5fb0', '#1c3a70', 1); D.poly(c, [24, 0, 29, 2.2, 24, 4.5], '#e8e2d0', '#1c3a70', 1); c.restore();
      // the camera
      D.rr(c, x + w - 46, top + 6, 26, 17, 4, '#2b2e36', '#0e1014', 1.2); D.circle(c, x + w - 33, top + 15, 5.5, '#555b66', '#0e1014', 1); D.circle(c, x + w - 33, top + 15, 2.5, '#9fd0f0');
      // the bag
      D.rr(c, x + 8, top - 10, 30, 22, 5, '#c0603a', '#7a3a20', 1.5); c.beginPath(); c.arc(x + 23, top - 10, 9, Math.PI, 0); c.strokeStyle = '#7a3a20'; c.lineWidth = 2.5; c.stroke();
      D.rr(c, x + 18, top - 2, 10, 5, 1.5, '#f1cf73');
    },
    // A wooden stand with folded newspapers hanging over its rods.
    headline_rack(c, x, y, w, h) {
      const wood = '#8a5a36', edge = '#4a2f18';
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 4, 7);
      for (const px of [x + 4, x + w - 10]) D.rr(c, px, y - 34, 6, h + 34, 2, wood, edge, 1.2);
      D.rr(c, x + 2, y + h - 10, w - 4, 7, 2, D.shade(wood, -0.15), edge, 1);
      const cols = ['#f4f1e6', '#efe6cf', '#f7f4ea'];
      for (let row = 0; row < 2; row++) {
        const ry = y - 30 + row * 26;
        D.line(c, [x + 4, ry, x + w - 4, ry], edge, 3);
        for (let i = 0; i < 3; i++) {
          const px = x + 12 + i * ((w - 24) / 3), pw = (w - 24) / 3 - 4;
          D.rr(c, px, ry - 2, pw, 22, 1.5, cols[(i + row) % 3], '#9a927f', 1);
          D.rr(c, px + 3, ry + 2, pw - 6, 4, 1, '#333'); D.line(c, [px + 3, ry + 10, px + pw - 3, ry + 10], '#b9b2a0', 1.2); D.line(c, [px + 3, ry + 14, px + pw - 6, ry + 14], '#b9b2a0', 1.2);
        }
      }
    },
  }, { headline_desk: 20, headline_rack: 34 });

  // ---- the looks of the reading room: a soft green carpet, and a wall of old front pages and a clock ----
  TT.art.addStyles({
    floors: {
      headline_carpet(c, T) {
        c.fillStyle = '#7f9c84'; c.fillRect(T, T, 18 * T, 7 * T);
        for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
          const x = i * T, y = j * T, across = (i + j) % 2;
          c.fillStyle = across ? '#839f88' : '#7a977f'; c.fillRect(x + 1, y + 1, T - 2, T - 2);
          for (let k = 8; k < T - 4; k += 8) D.line(c, across ? [x + 4, y + k, x + T - 4, y + k] : [x + k, y + 4, x + k, y + T - 4], 'rgba(40,70,50,.12)', 1.5);
        }
        c.strokeStyle = 'rgba(40,60,45,.25)'; c.lineWidth = 1; c.beginPath();
        for (let i = 1; i <= 19; i++) { c.moveTo(i * T, T); c.lineTo(i * T, 8 * T); }
        for (let j = 1; j <= 8; j++) { c.moveTo(T, j * T); c.lineTo(19 * T, j * T); }
        c.stroke();
      },
    },
    walls: {
      headline_papers(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, ['#e6eedf', room.wall]); c.fillRect(0, 0, W, T);
        // framed old front pages of the street newspaper
        for (const fx of [4.3, 5.9, 13.9, 15.6, 18.4]) {
          const x = fx * T - 18;
          D.rr(c, x, 7, 36, 30, 2, '#6b4a2f'); D.rr(c, x + 3, 10, 30, 24, 1, '#f7f2e2');
          D.rr(c, x + 6, 13, 24, 4, 1, '#333'); D.rr(c, x + 6, 20, 11, 10, 1, '#b9c9d6');
          for (let i = 0; i < 3; i++) D.line(c, [x + 19, 21 + i * 4, x + 30, 21 + i * 4], '#b9b2a0', 1.2);
        }
        // the round clock over the counter
        D.circle(c, 1.4 * T, 22, 13, '#fffdf5', '#4a2f18', 2.5); D.line(c, [1.4 * T, 22, 1.4 * T, 13], '#333', 2); D.line(c, [1.4 * T, 22, 1.4 * T + 7, 22], '#333', 2);
        // a wooden rail and low panels
        c.fillStyle = '#9b6b43'; c.fillRect(T, T - 20, W - 2 * T, 20); c.fillStyle = '#b5814f'; c.fillRect(T, T - 20, W - 2 * T, 4);
        for (let x = T + 10; x < W - T; x += 40) D.line(c, [x, T - 15, x, T - 2], 'rgba(60,35,15,.35)', 1.5);
      },
    },
  });
})();
