// Side story "The Bad Review" — the pictures of its clues (notebook, map), the furniture and the room looks it
// brings itself: the pavement and the shop fronts in front of the bakery, the floor and the wall inside it.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  const txt = (x, y, s, size, fill, extra) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" font-family="Arial" ${extra || ''}>${s}</text>`;
  // A tiny fly, drawn by an angry pen.
  const fly = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="2" fill="#333"/><ellipse cx="${x - 2.4}" cy="${y - 2.4}" rx="2.2" ry="1.3" fill="none" stroke="#333" stroke-width=".8"/><ellipse cx="${x + 2.4}" cy="${y - 2.4}" rx="2.2" ry="1.3" fill="none" stroke="#333" stroke-width=".8"/>`;
  // A cat's paw print (Muop sits on everything).
  const paw = (x, y, k, col) => `<ellipse cx="${x}" cy="${y}" rx="${4 * k}" ry="${3.4 * k}" fill="${col}"/>` + [[-4.5, -5], [-1.5, -6.6], [1.8, -6.6], [4.8, -5]].map(([dx, dy]) => `<circle cx="${x + dx * k}" cy="${y + dy * k}" r="${1.7 * k}" fill="${col}"/>`).join('');
  // The yellow card of the bad review, its top-left corner at (0, 0), w x h.
  const yellowCard = (w, h) => `<rect width="${w}" height="${h}" rx="2" fill="#ffd94a" stroke="#b08a10" stroke-width="1.2"/>`;

  Object.assign(TT.art.clues, {
    // The board by the bakery door: kind cards all round, the angry yellow card in the middle.
    rv_card: svg(`<rect width="160" height="120" fill="#8a5a36"/><rect x="8" y="8" width="144" height="104" rx="4" fill="#c99a62" stroke="#5a3a20" stroke-width="2"/>
      <rect x="14" y="14" width="34" height="26" rx="2" fill="#fff" transform="rotate(-5 31 27)"/>${txt(31, 30, 'Yummy!', 7, '#3f7d5a', 'font-weight="700" transform="rotate(-5 31 27)"')}
      <rect x="116" y="16" width="32" height="24" rx="2" fill="#cfe9f5" transform="rotate(6 132 28)"/>${txt(132, 31, '♥ ♥ ♥', 8, '#d9534f', 'transform="rotate(6 132 28)"')}
      <rect x="16" y="80" width="30" height="24" rx="2" fill="#f8d0dc" transform="rotate(4 31 92)"/>${txt(31, 95, 'Thanks!', 6.5, '#7a3a50', 'font-weight="700" transform="rotate(4 31 92)"')}
      <rect x="118" y="82" width="30" height="22" rx="2" fill="#fff" transform="rotate(-4 133 93)"/>${txt(133, 96, 'Good!', 7, '#3f7fd6', 'font-weight="700" transform="rotate(-4 133 93)"')}
      <g transform="translate(44 22) rotate(-7 36 38)">${yellowCard(72, 76)}
        ${txt(36, 13, 'DON’T BUY', 9, '#c0392b', 'font-weight="900"')}${txt(36, 23, 'BREAD HERE!', 9, '#c0392b', 'font-weight="900"')}
        ${[33, 40, 47, 54].map((y, i) => `<path d="M8 ${y} H${[64, 58, 62, 50][i]}" stroke="#7a5a10" stroke-width="1.6"/>`).join('')}
        ${fly(12, 61)}${fly(21, 64)}${fly(16, 67)}
        <ellipse cx="50" cy="62" rx="10" ry="5" fill="#8b5a2b"/><circle cx="61" cy="56" r="4.5" fill="#8b5a2b"/><path d="M62 52 l3 -4 l1 5 z" fill="#8b5a2b"/><path d="M43 66 v4 M48 66 v4 M53 66 v4 M57 66 v4" stroke="#8b5a2b" stroke-width="2"/><path d="M40 60 q-5 -4 -3 -8" stroke="#8b5a2b" stroke-width="2" fill="none"/>
        ${txt(36, 73.5, '— A customer', 5.5, '#7a5a10')}</g>
      <circle cx="80" cy="24" r="3.4" fill="#d9534f" stroke="#7a2020"/>`),

    // The rules on the wall of the bakery, in Grandma's neat hand.
    rv_sign: svg(`<rect width="160" height="120" fill="#f3e6cc"/><rect x="14" y="6" width="132" height="108" rx="5" fill="#7a4f2c"/><rect x="19" y="11" width="122" height="98" rx="3" fill="#fffaf0"/>
      ${txt(80, 24, 'HANH’S BAKERY', 10, '#7a4f2c', 'font-weight="900"')}
      ${txt(80, 35, 'Open: Tuesday – Sunday', 7, '#333')}${txt(80, 44, '6 a.m. – 6 p.m.', 7, '#333')}
      <rect x="32" y="48" width="96" height="13" rx="3" fill="#d9534f"/>${txt(80, 57.5, 'CLOSED ON MONDAYS', 7, '#fff', 'font-weight="700"')}
      <g transform="translate(26 66)"><circle cx="14" cy="16" r="13" fill="#e7f3fb" stroke="#3f7fd6" stroke-width="1.5"/><path d="M9 21 q5 -12 10 0" fill="#f2c9a0" stroke="#7a5a3a"/><path d="M8 9 v4 M14 7 v5 M20 9 v4" stroke="#3f7fd6" stroke-width="1.6" stroke-linecap="round"/>${txt(14, 38, 'wash', 7, '#3f7fd6', 'font-weight="700"')}</g>
      <g transform="translate(66 66)"><circle cx="14" cy="16" r="13" fill="#fff" stroke="#d9534f" stroke-width="2.5"/><path d="M6 20 q2 -8 9 -6 l4 -4 3 2 -2 4 q2 6 -2 8 h-10 z" fill="#8b5a2b"/><path d="M5 7 L23 25" stroke="#d9534f" stroke-width="3"/>${txt(14, 38, 'no pets', 7, '#d9534f', 'font-weight="700"')}</g>
      <g transform="translate(106 66)"><circle cx="14" cy="16" r="13" fill="#fff" stroke="#d9534f" stroke-width="2.5"/><ellipse cx="14" cy="18" rx="9" ry="5" fill="#e8b46a"/><path d="M9 10 q5 3 3 8" stroke="#f2c9a0" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M5 7 L23 25" stroke="#d9534f" stroke-width="3"/>${txt(14, 38, 'don’t touch', 6, '#d9534f', 'font-weight="700"')}</g>`),

    // Grandma's book of regular customers, open on the till.
    rv_book: svg(`<rect width="160" height="120" fill="#b98a5a"/><path d="M80 14 Q60 8 12 12 V108 Q60 104 80 110 Q100 104 148 108 V12 Q100 8 80 14 Z" fill="#fbf5e4" stroke="#7a5a3a" stroke-width="1.5"/>
      <path d="M80 14 V110" stroke="#c8b48f" stroke-width="2"/>
      ${txt(46, 26, 'REGULAR', 8, '#7a4f2c', 'font-weight="900"')}${txt(46, 35, 'CUSTOMERS', 8, '#7a4f2c', 'font-weight="900"')}
      ${[46, 64, 82].map((y, i) => `<text x="18" y="${y}" font-size="7.2" fill="#2f4a7a" font-family="Arial">${['Mr. Tam', 'Mrs. Kim', 'Ms. Mai'][i]}</text><text x="88" y="${y}" font-size="6.6" fill="#2f4a7a" font-family="Arial">${['2 loaves of bread', '30 cakes', '1 big cake'][i]}</text><text x="88" y="${y + 8}" font-size="5.6" fill="#8a7a60" font-family="Arial">${['every morning', 'every morning', 'on Saturdays'][i]}</text><path d="M16 ${y + 4} H76 M86 ${y + 11} H144" stroke="#e0d3b5" stroke-width="1"/>`).join('')}
      <text x="18" y="72" font-size="5.6" fill="#8a7a60" font-family="Arial">tea shop</text>
      <rect x="120" y="96" width="24" height="5" rx="1.5" fill="#2f5fb0" transform="rotate(-20 132 98)"/>`),

    // Sang's notebook, open where Muop sits: a draft of the bad review, a list of the old shops, yellow cards.
    rv_note: svg(`<rect width="160" height="120" fill="#b5a58a"/>
      <g transform="rotate(-3 80 60)"><rect x="10" y="12" width="140" height="92" rx="3" fill="#2b3a55"/><rect x="14" y="15" width="65" height="86" fill="#fbfbf4"/><rect x="81" y="15" width="65" height="86" fill="#fbfbf4"/>
      ${[24, 36, 48, 60, 72, 84, 96].map(y => `<path d="M16 ${y} H77 M83 ${y} H144" stroke="#cfdbe8" stroke-width=".8"/>`).join('')}
      <text x="18" y="27" font-size="6.6" fill="#333" font-family="Arial" font-weight="700">BAKERY:</text>
      <text x="18" y="38" font-size="6.4" fill="#333" font-family="Arial">bread: old</text><text x="18" y="50" font-size="6.4" fill="#333" font-family="Arial">dust</text><text x="18" y="62" font-size="6.4" fill="#333" font-family="Arial">flies</text>
      <text x="18" y="74" font-size="6.4" fill="#333" font-family="Arial">a big dog!</text>${fly(50, 59)}${fly(58, 61)}
      <text x="85" y="27" font-size="5.3" fill="#333" font-family="Arial" font-weight="700">BACH DANG STREET</text>
      <text x="85" y="38" font-size="6.4" fill="#333" font-family="Arial">1. the bakery</text><path d="M130 33 l3 4 l6 -8" stroke="#2f9e4f" stroke-width="1.8" fill="none"/>
      <text x="85" y="50" font-size="6.4" fill="#333" font-family="Arial">2. the tea shop</text><text x="85" y="62" font-size="6.4" fill="#333" font-family="Arial">3. the bookshop</text>
      <rect x="83" y="70" width="61" height="15" rx="2" fill="#fff1b8"/><text x="113.5" y="80" font-size="5.4" text-anchor="middle" fill="#a0391f" font-family="Arial" font-weight="700">100,000 VND / review</text></g>
      <g transform="translate(18 82) rotate(14)">${yellowCard(34, 24)}</g><g transform="translate(46 92) rotate(-8)">${yellowCard(34, 24)}</g>
      ${paw(132, 104, 1.4, 'rgba(232,151,58,.8)')}${paw(146, 92, 1.4, 'rgba(232,151,58,.65)')}`),
  });

  // ---- furniture of its own -----------------------------------------------------------------------
  const D = TT.art.draw;
  const loaf = (c, x, y, len, a) => {           // a golden baguette, (x, y) its middle
    c.save(); c.translate(x, y); c.rotate(a || 0);
    D.ell(c, 0, 0, len / 2, 5.5, '#d9a050', '#8a5a20', 1.2);
    for (let i = -1; i <= 1; i++) D.line(c, [i * len / 5 - 4, -2, i * len / 5 + 4, 2], '#f6d58f', 2);
    c.restore();
  };
  const bun = (c, x, y, r) => { D.circle(c, x, y, r, '#cf8f45', '#8a5a20', 1.2); D.ell(c, x - r * 0.3, y - r * 0.35, r * 0.45, r * 0.25, 'rgba(255,240,200,.6)'); };
  const cake = (c, x, y, col) => {              // a small round cake with cream and a cherry
    D.rr(c, x - 9, y - 6, 18, 10, 3, col, 'rgba(80,40,20,.5)', 1); D.rr(c, x - 9, y - 9, 18, 5, 2.5, '#fff8ee');
    D.circle(c, x, y - 11, 2.6, '#d33b3b');
  };
  const stool = (c, x, y, col) => {             // a small Vietnamese plastic stool, (x, y) the middle of its feet
    D.shadow(c, x, y + 2, 12, 4);
    D.poly(c, [x - 10, y, x - 7, y - 16, x + 7, y - 16, x + 10, y], col, 'rgba(0,0,0,.3)', 1.2);
    D.rr(c, x - 11, y - 20, 22, 6, 2, D.shade(col, 0.12), 'rgba(0,0,0,.3)', 1.2);
  };
  TT.art.addProps({
    // The wooden board of reviews by the bakery door, on the wall: kind cards round one angry yellow card.
    review_board(c, x, y, w, h) {
      D.rr(c, x - 3, y - 3, w + 6, h + 6, 4, '#6b4a2f'); D.rr(c, x, y, w, h, 3, '#c99a62');
      D.text(c, 'REVIEWS', x + w / 2, y + 7, 9, '#fff6e0', 'center', true);
      const cards = [[8, 14, 22, 16, '#ffffff', -0.1], [w - 30, 13, 22, 16, '#cfe9f5', 0.12], [10, h - 20, 20, 15, '#f8d0dc', 0.08], [w - 28, h - 20, 20, 15, '#ffffff', -0.08]];
      for (const [dx, dy, cw, ch, col, a] of cards) {
        c.save(); c.translate(x + dx + cw / 2, y + dy + ch / 2); c.rotate(a);
        D.rr(c, -cw / 2, -ch / 2, cw, ch, 1.5, col, 'rgba(0,0,0,.25)', 1);
        D.line(c, [-cw / 2 + 4, -2, cw / 2 - 4, -2], '#9a927f', 1.2); D.line(c, [-cw / 2 + 4, 3, cw / 2 - 7, 3], '#9a927f', 1.2);
        c.restore();
      }
      c.save(); c.translate(x + w / 2, y + h / 2 + 4); c.rotate(-0.12);
      D.rr(c, -17, -14, 34, 28, 2, '#ffd94a', '#b08a10', 1.2);
      for (let i = 0; i < 3; i++) D.line(c, [-12, -7 + i * 6, 12 - (i % 2) * 6, -7 + i * 6], '#c0392b', 1.8);
      c.restore();
      D.circle(c, x + w / 2, y + h / 2 - 9, 2.6, '#d9534f', '#7a2020', 1);
    },
    // A low tea table on the pavement with a teapot and glasses, and two blue plastic stools.
    review_teatable(c, x, y, w, h) {
      stool(c, x + 4, y + h - 4, '#3f7fd6');
      const top = y + 4, tw = w - 36, tx = x + 18;
      D.shadow(c, x + w / 2, y + h - 2, tw / 2 + 4, 6);
      for (const lx of [tx + 4, tx + tw - 10]) D.rr(c, lx, top + 10, 6, h - 16, 2, '#6b4a2f');
      D.rr(c, tx, top, tw, 16, 4, '#a8754a', '#5a3a20', 1.5);
      D.circle(c, tx + 16, top + 2, 7, '#f4efe2', '#7a6a50', 1.2); D.rr(c, tx + 13, top - 8, 6, 4, 1, '#f4efe2', '#7a6a50', 1); D.line(c, [tx + 22, top, tx + 28, top - 4], '#7a6a50', 2);
      for (const gx of [tx + 34, tx + 44]) { D.rr(c, gx, top - 4, 7, 9, 1.5, 'rgba(230,200,120,.85)', '#8a7a50', 1); }
      D.rr(c, tx + tw - 26, top - 3, 18, 8, 3, '#d9a050', '#8a5a20', 1);
      stool(c, x + w - 4, y + h - 6, '#e05050');
    },
    // A tall wooden shelf of baskets full of bread against the wall.
    review_breadshelf(c, x, y, w, h) {
      const z = 62, wood = '#a8754a', edge = '#5a3a20';
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, y - z, w, h + z, 5, D.grad(c, y - z, y + h, [D.shade(wood, 0.06), wood, D.shade(wood, -0.14)]), edge, 2);
      for (let r = 0; r < 3; r++) {
        const sy = y - z + 10 + r * 30;
        D.rr(c, x + 6, sy, w - 12, 26, 3, '#7a5030');
        D.rr(c, x + 6, sy + 22, w - 12, 5, 2, D.shade(wood, 0.1), edge, 1);
        for (let b = 0; b < 3; b++) {
          const bx = x + 12 + b * ((w - 24) / 3), bw = (w - 24) / 3 - 6;
          D.rr(c, bx, sy + 10, bw, 13, 4, '#d8b27a', '#8a6a3a', 1);
          if (r === 1) { bun(c, bx + bw * 0.3, sy + 9, 6); bun(c, bx + bw * 0.7, sy + 9, 6); }
          else { loaf(c, bx + bw / 2, sy + 8, bw - 4, -0.15); loaf(c, bx + bw / 2 + 2, sy + 12, bw - 6, 0.1); }
        }
      }
    },
    // The glass case of cakes: a wooden base, a glass top, three rows of cakes inside.
    review_cakecase(c, x, y, w, h) {
      const z = 40, wood = '#b5814f', edge = '#5a3a20';
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, y + h - 30, w, 30, 4, D.grad(c, y + h - 30, y + h, [wood, D.shade(wood, -0.2)]), edge, 1.5);
      D.rr(c, x + 3, y - z, w - 6, h + z - 28, 4, 'rgba(210,235,245,.55)', '#7a9aa8', 1.5);
      const cols = ['#f3b6c4', '#c98a5a', '#f5e0a0', '#a8d8b0'];
      for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) cake(c, x + 22 + i * ((w - 40) / 6), y - z + 24 + r * 26, cols[(i + r) % 4]);
      D.line(c, [x + 8, y - z + 30, x + w - 8, y - z + 30], 'rgba(120,150,160,.6)', 1.5);
      D.line(c, [x + 12, y - z + 4, x + 40, y - z + 34], 'rgba(255,255,255,.75)', 3);
      D.rr(c, x - 1, y - z - 4, w + 2, 6, 2, '#e8eef0', '#7a9aa8', 1);
    },
    // The rules on the wall, with three little pictures (wash, no pets, don't touch).
    review_rules(c, x, y, w, h) {
      D.rr(c, x - 3, y - 3, w + 6, h + 6, 4, '#6b4a2f'); D.rr(c, x, y, w, h, 3, '#fffaf0');
      D.text(c, 'SHOP RULES', x + w / 2, y + 8, 9, '#7a4f2c', 'center', true);
      D.rr(c, x + 8, y + 15, w - 16, 9, 2, '#d9534f'); D.text(c, 'CLOSED ON MONDAYS', x + w / 2, y + 20, 7, '#fff', 'center', true);
      const cy = y + h - 12;
      D.circle(c, x + w * 0.2, cy, 9, '#e7f3fb', '#3f7fd6', 1.5);
      for (let i = -1; i <= 1; i++) D.line(c, [x + w * 0.2 + i * 4, cy - 5, x + w * 0.2 + i * 4, cy - 1], '#3f7fd6', 1.5);
      D.circle(c, x + w * 0.5, cy, 9, '#fff', '#d9534f', 2); D.ell(c, x + w * 0.5, cy + 1, 5, 3.5, '#8b5a2b'); D.circle(c, x + w * 0.5 + 5, cy - 3, 2.5, '#8b5a2b'); D.line(c, [x + w * 0.5 - 6, cy - 6, x + w * 0.5 + 6, cy + 6], '#d9534f', 2);
      D.circle(c, x + w * 0.8, cy, 9, '#fff', '#d9534f', 2); D.ell(c, x + w * 0.8, cy + 2, 5, 3, '#e8b46a'); D.line(c, [x + w * 0.8 - 6, cy - 6, x + w * 0.8 + 6, cy + 6], '#d9534f', 2);
    },
    // The till: a wooden counter with an old cash register and the book of regular customers.
    review_till(c, x, y, w, h) {
      const z = 26, wood = '#9a6a40', edge = '#4a2f18';
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, y - z + h * 0.5, w, h * 0.5 + z, 5, D.grad(c, y + h - z, y + h, [D.shade(wood, -0.1), D.shade(wood, -0.28)]), edge, 1.5);
      D.rr(c, x, y - z, w, h, 5, D.grad(c, y - z, y - z + h, [D.shade(wood, 0.1), wood]), edge, 1.5);
      // the cash register
      const rx = x + 12, ry = y - z - 8;
      D.rr(c, rx, ry, 46, 30, 4, '#c9b27a', '#6b5a2a', 1.5); D.rr(c, rx + 6, ry - 14, 34, 16, 3, '#b8a06a', '#6b5a2a', 1.2); D.rr(c, rx + 10, ry - 11, 26, 9, 2, '#2f3a2a');
      D.text(c, '12,000', rx + 23, ry - 6, 7, '#9fe08a', 'center', true);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) D.rr(c, rx + 6 + j * 9, ry + 5 + i * 7, 7, 5, 1, '#f4efe2');
      // the book, open
      const bx = x + w - 66, by = y - z + 8;
      D.poly(c, [bx, by, bx + 25, by + 3, bx + 50, by, bx + 50, by + 30, bx + 25, by + 33, bx, by + 30], '#fbf5e4', '#7a5a3a', 1.2);
      D.line(c, [bx + 25, by + 3, bx + 25, by + 33], '#c8b48f', 1.2);
      for (let i = 0; i < 4; i++) { D.line(c, [bx + 4, by + 8 + i * 6, bx + 21, by + 9 + i * 6], '#2f5fb0', 1); D.line(c, [bx + 29, by + 9 + i * 6, bx + 46, by + 8 + i * 6], '#2f5fb0', 1); }
    },
    // A clean café table with a little vase, and two wooden stools.
    review_cafetable(c, x, y, w, h) {
      const wood = '#c8935a', edge = '#5a3a20', top = y - 18;
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 6, 8);
      for (const sx of [x + 6, x + w - 6]) { D.rr(c, sx - 2, y + h - 22, 4, 20, 1.5, '#6b4a2f'); D.ell(c, sx, y + h - 22, 12, 5, '#a8754a', edge, 1.2); }
      D.rr(c, x + w / 2 - 4, top + 10, 8, h + 8, 2, '#6b4a2f');
      D.ell(c, x + w / 2, top + 10, w / 2 - 22, h / 2 - 6, wood, edge, 1.5);
      D.ell(c, x + w / 2 - 14, top + 6, 16, 5, 'rgba(255,255,255,.35)');
      D.rr(c, x + w / 2 - 4, top - 6, 8, 14, 3, '#9fd0e0', '#4a7a8a', 1); D.circle(c, x + w / 2 - 3, top - 10, 4, '#f06fb0'); D.circle(c, x + w / 2 + 4, top - 12, 3.5, '#ffd84a');
    },
  }, { review_teatable: 16, review_breadshelf: 62, review_cakecase: 40, review_till: 40, review_cafetable: 22 });

  // ---- the looks of the two places ----------------------------------------------------------------
  TT.art.addStyles({
    floors: {
      // Red and grey pavement blocks, the kind laid along an old street.
      review_pavement(c, T) {
        c.fillStyle = '#a99c8a'; c.fillRect(T, T, 18 * T, 7 * T);
        const s = T / 2;
        for (let i = 2; i < 38; i++) for (let j = 2; j < 16; j++) {
          const x = i * s, y = j * s, red = (i + j) % 4 === 0 || (i * 3 + j) % 7 === 0;
          c.fillStyle = red ? '#b9654c' : ((i + j) % 2 ? '#bcb2a2' : '#b2a796');
          c.fillRect(x + 1.5, y + 1.5, s - 3, s - 3);
          c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x + 1.5, y + 1.5, s - 3, 3);
        }
      },
      // Cream octagons with small teal squares between them: the old bakery floor.
      review_tiles(c, T) {
        c.fillStyle = '#3f8a86'; c.fillRect(T, T, 18 * T, 7 * T);
        const k = T * 0.29;
        for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
          const x = i * T, y = j * T;
          D.poly(c, [x + k, y + 1, x + T - k, y + 1, x + T - 1, y + k, x + T - 1, y + T - k, x + T - k, y + T - 1, x + k, y + T - 1, x + 1, y + T - k, x + 1, y + k], (i + j) % 2 ? '#f1e4c6' : '#ecdcba');
          D.circle(c, x + T / 2, y + T / 2, 5, 'rgba(160,110,60,.18)');
        }
      },
    },
    walls: {
      // Warm cream wall with a band of wheat ears and a chalk price board.
      review_wall(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, ['#f8eed8', room.wall]); c.fillRect(0, 0, W, T);
        for (let x = T + 20; x < W - T; x += 44) {
          D.line(c, [x, 12, x, 26], '#c9a35a', 1.5);
          for (let k = 0; k < 3; k++) { D.ell(c, x - 3, 14 + k * 4, 3, 1.6, '#d9b56a'); D.ell(c, x + 3, 15 + k * 4, 3, 1.6, '#d9b56a'); }
        }
        // the chalk price board
        const bx = 11.4 * T, by = 6;
        D.rr(c, bx - 3, by - 3, 1.9 * T + 6, 44, 4, '#7a4f2c'); D.rr(c, bx, by, 1.9 * T, 38, 3, '#2f3a33');
        D.text(c, 'bread 12,000', bx + 0.95 * T, by + 12, 9, '#f4f4e8', 'center', true);
        D.text(c, 'cake 15,000', bx + 0.95 * T, by + 27, 9, '#f4f4e8', 'center', true);
        c.fillStyle = '#c9925a'; c.fillRect(T, T - 18, W - 2 * T, 18); c.fillStyle = '#a8754a'; c.fillRect(T, T - 18, W - 2 * T, 3);
      },
    },
    around: {
      // Along the top: the front of Grandma Hanh's bakery (red and white awning, sign, shop window full of
      // bread), then a small bookshop, then Mrs. Kim's tea shop (green awning, an old clock). On both sides: walls of the next houses. Below: the road.
      review_street(c, room, W, H, T) {
        // the bakery front
        const shopEnd = 11.8 * T, bookEnd = 14.2 * T;
        c.fillStyle = D.grad(c, 0, T, ['#f6e3b4', '#ecd29a']); c.fillRect(0, 0, shopEnd, T);
        for (let x = 0; x < shopEnd; x += 24) { c.fillStyle = (x / 24) % 2 ? '#fff6ee' : '#d9473f'; c.fillRect(x, 0, Math.min(24, shopEnd - x), 12); if (x + 24 <= shopEnd) { c.beginPath(); c.arc(x + 12, 12, 12, 0, Math.PI); c.fill(); } }
        D.rr(c, 1.3 * T, 26, 3.8 * T, 34, 3, '#fdf3dc', '#9b7a3e', 1.5);
        D.rr(c, 1.3 * T + 4, 30, 3.8 * T - 8, 26, 2, D.grad(c, 30, 56, ['#cfeaf6', '#a8d4ea']));
        for (let i = 0; i < 6; i++) loafFlat(c, 1.3 * T + 22 + i * 36, 48);
        D.rr(c, 1.6 * T, 14, 3.2 * T, 14, 3, '#7a3a20'); D.text(c, 'HANH’S BAKERY', 3.2 * T, 21, 10, '#ffe9b0', 'center', true);
        // the small bookshop between the bakery and the tea shop (as in Thu Ha's photo of the old shops)
        c.fillStyle = D.grad(c, 0, T, ['#e4e8f2', '#cfd6e6']); c.fillRect(shopEnd, 0, bookEnd - shopEnd, T);
        for (let x = shopEnd; x < bookEnd; x += 20) { c.fillStyle = ((x - shopEnd) / 20) % 2 ? '#f2f4fa' : '#3f5f9e'; c.fillRect(x, 0, Math.min(20, bookEnd - x), 10); }
        D.rr(c, shopEnd + 0.35 * T, 14, 1.7 * T, 13, 3, '#2f4a7a'); D.text(c, 'BOOKS', shopEnd + 1.2 * T, 20.5, 9, '#eef2ff', 'center', true);
        D.rr(c, shopEnd + 0.3 * T, 31, 1.8 * T, 28, 2, '#fbf7ec', '#5a6a8a', 1.2);
        for (let i = 0; i < 9; i++) D.rr(c, shopEnd + 0.3 * T + 5 + i * 8, 36 + (i % 3), 6, 19 - (i % 3), 1, ['#c0392b', '#2f7d5a', '#e0a030', '#3f5f9e'][i % 4]);
        D.line(c, [shopEnd, 0, shopEnd, T], '#8a7a5a', 3);
        // the tea shop front, its old clock on the wall
        c.fillStyle = D.grad(c, 0, T, ['#e3efe0', '#cfe2c8']); c.fillRect(bookEnd, 0, W - bookEnd, T);
        for (let x = bookEnd; x < W; x += 24) { c.fillStyle = ((x - bookEnd) / 24) % 2 ? '#f4f8f0' : '#3f8a5e'; c.fillRect(x, 0, 24, 12); c.beginPath(); c.arc(x + 12, 12, 12, 0, Math.PI); c.fill(); }
        D.rr(c, 15.0 * T, 14, 2.4 * T, 14, 3, '#2f5f40'); D.text(c, 'KIM’S TEA', 16.2 * T, 21, 10, '#eaf6e0', 'center', true);
        D.rr(c, 14.6 * T, 30, 1.1 * T, 30, 2, '#5a3a20'); D.rr(c, 17.6 * T, 30, 1.1 * T, 30, 2, '#5a3a20');
        for (let i = 0; i < 4; i++) { D.rr(c, 14.7 * T + 6, 34 + i * 6, 1.1 * T - 12, 2, 1, '#c9a35a'); D.rr(c, 17.7 * T + 6, 34 + i * 6, 1.1 * T - 12, 2, 1, '#c9a35a'); }
        D.circle(c, 16.2 * T, 44, 10, '#fffaf0', '#6b4a2f', 2); D.line(c, [16.2 * T, 44, 16.2 * T, 37], '#333', 1.6); D.line(c, [16.2 * T, 44, 16.2 * T + 5, 44], '#333', 1.6);
        D.line(c, [bookEnd, 0, bookEnd, T], '#8a7a5a', 3);
        // the next houses on both sides, the road at the bottom
        c.fillStyle = '#d7c39a'; c.fillRect(0, T, T, H - T); c.fillStyle = '#c9d3dc'; c.fillRect(W - T, T, T, H - T);
        for (let y = T + 12; y < H - T; y += 24) { D.line(c, [6, y, T - 6, y], 'rgba(120,90,50,.25)', 1.5); D.line(c, [W - T + 6, y, W - 6, y], 'rgba(90,100,120,.25)', 1.5); }
        c.fillStyle = '#55585e'; c.fillRect(0, H - T, W, T);
        c.fillStyle = '#9a9184'; c.fillRect(0, H - T, W, 8);
        for (let x = 20; x < W; x += 90) { c.fillStyle = '#f2f2ea'; c.fillRect(x, H - T / 2 + 2, 46, 5); }
        motorbike(c, 4.2 * T, H - 18, '#d64545'); motorbike(c, 16.4 * T, H - 22, '#3f7fd6');
      },
    },
  });
  // A loaf in the shop window (seen from the front).
  function loafFlat(c, x, y) { D.ell(c, x, y, 13, 5, '#d9a050', '#8a5a20', 1); D.line(c, [x - 6, y - 1, x - 2, y + 1], '#f6d58f', 1.5); D.line(c, [x + 2, y - 1, x + 6, y + 1], '#f6d58f', 1.5); }
  // A motorbike riding along the road, seen from the side; (x, y) the middle, on the road.
  function motorbike(c, x, y, col) {
    D.circle(c, x - 18, y + 4, 8, '#222', '#000', 1); D.circle(c, x + 18, y + 4, 8, '#222', '#000', 1);
    D.circle(c, x - 18, y + 4, 3, '#999'); D.circle(c, x + 18, y + 4, 3, '#999');
    D.poly(c, [x - 20, y - 2, x + 6, y - 8, x + 20, y - 2, x + 10, y + 4, x - 12, y + 4], col, D.shade(col, -0.35), 1.2);
    D.rr(c, x - 14, y - 12, 20, 5, 2, '#2b2b2b'); D.line(c, [x + 14, y - 4, x + 18, y - 16], '#555', 2.5);
  }
})();
