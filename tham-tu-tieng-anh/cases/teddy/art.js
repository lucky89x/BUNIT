// Case "The Girl in the Red Cap" — the pictures of its clues (notebook, map, newspaper), the furniture and the
// looks of its four places: the game stalls, the carousel, the park gate and the Sao Mai costume shop.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const A = TT.art, D = A.draw;
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  const txt = (x, y, s, size, fill, extra) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" font-family="Arial" ${extra || ''}>${s}</text>`;

  // ---- small pieces of the clue pictures -------------------------------------------------------------
  // A small teddy bear sitting, seen from the front; (x, y) the middle of its bottom.
  const bear = (x, y, k, col) => {
    const d = '#6b4422';
    return `<ellipse cx="${x}" cy="${y - 9 * k}" rx="${9 * k}" ry="${9 * k}" fill="${col}" stroke="${d}" stroke-width="1"/>
      <ellipse cx="${x}" cy="${y - 7 * k}" rx="${5 * k}" ry="${5.5 * k}" fill="#f6dfc0"/>
      <circle cx="${x - 7 * k}" cy="${y - 27 * k}" r="${3.6 * k}" fill="${col}" stroke="${d}" stroke-width="1"/><circle cx="${x + 7 * k}" cy="${y - 27 * k}" r="${3.6 * k}" fill="${col}" stroke="${d}" stroke-width="1"/>
      <circle cx="${x}" cy="${y - 21 * k}" r="${8 * k}" fill="${col}" stroke="${d}" stroke-width="1"/>
      <ellipse cx="${x}" cy="${y - 18.5 * k}" rx="${3.6 * k}" ry="${2.8 * k}" fill="#f6dfc0"/><circle cx="${x}" cy="${y - 19.5 * k}" r="${1.1 * k}" fill="#2a1a10"/>
      <circle cx="${x - 3 * k}" cy="${y - 23 * k}" r="${1 * k}" fill="#2a1a10"/><circle cx="${x + 3 * k}" cy="${y - 23 * k}" r="${1 * k}" fill="#2a1a10"/>
      <ellipse cx="${x - 6 * k}" cy="${y - 1 * k}" rx="${3.5 * k}" ry="${2.4 * k}" fill="${col}" stroke="${d}" stroke-width="1"/><ellipse cx="${x + 6 * k}" cy="${y - 1 * k}" rx="${3.5 * k}" ry="${2.4 * k}" fill="${col}" stroke="${d}" stroke-width="1"/>`;
  };
  // A folded paper crane with a word on its wing (white paper, blue ink, as every crane of the season).
  const crane = (x, y, k, word) => `<path d="M${x - 30 * k} ${y + 8 * k} L${x - 4 * k} ${y - 30 * k} L${x + 8 * k} ${y + 4 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 8 * k} ${y + 6 * k} L${x + 26 * k} ${y - 26 * k} L${x + 22 * k} ${y + 8 * k} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x + 22 * k} ${y + 8 * k} L${x - 4 * k} ${y + 22 * k} Z" fill="#dfe4ea" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x + 22 * k} ${y + 8 * k} L${x + 42 * k} ${y - 16 * k} L${x + 34 * k} ${y + 10 * k} Z M${x + 42 * k} ${y - 16 * k} L${x + 52 * k} ${y - 10 * k} L${x + 42 * k} ${y - 9 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x - 50 * k} ${y - 8 * k} L${x - 26 * k} ${y} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <text x="${x - 9 * k}" y="${y - 2 * k}" font-size="${10 * k}" text-anchor="middle" fill="#2f5fb0" font-weight="700" font-family="Arial" transform="rotate(-52 ${x - 9 * k} ${y - 2 * k})">${word}</text>`;
  // A big blue trainer seen from the side, toe to the right; (x, y) the middle of its sole.
  const trainer = (x, y, k, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -k : k} ${k})">
    <path d="M-26 0 H28 Q34 0 33 -6 Q30 -12 18 -14 L6 -22 Q-4 -26 -10 -22 L-24 -22 Q-28 -14 -26 0 Z" fill="#2f6fd0" stroke="#173a73" stroke-width="1.6" stroke-linejoin="round"/>
    <rect x="-27" y="-3" width="61" height="5" rx="2.5" fill="#f4f4f0" stroke="#9aa" stroke-width="1"/>
    <path d="M-12 -6 L2 -20 M-5 -5 L9 -18 M2 -5 L15 -15" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M-8 -22 Q-2 -18 4 -21" stroke="#173a73" stroke-width="1.2" fill="none"/></g>`;
  // A runner seen from the side, running right: the "girl" in her disguise. (x, y): the feet.
  const runner = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">
    <path d="M-3 -22 L-14 -6 L-22 -8" stroke="#2b2f38" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M2 -22 L10 -10 L6 0" stroke="#2b2f38" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${trainer(-22, -6, 0.32, true)}${trainer(9, 0, 0.32)}
    <path d="M-8 -44 Q0 -48 8 -44 L7 -22 H-7 Z" fill="#f2c94c" stroke="#a8851c" stroke-width="1.2"/>
    <path d="M-4 -40 L-14 -30 M5 -40 L14 -48" stroke="#e0ae80" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M-5 -58 Q-14 -50 -12 -34 Q-8 -36 -4 -42 Z" fill="#14100d"/>
    <circle cx="0" cy="-53" r="7.5" fill="#e0ae80" stroke="#6b4a2f" stroke-width="1"/>
    <path d="M-8 -56 Q0 -66 8 -56 Z" fill="#d6332f" stroke="#7a1a18" stroke-width="1"/><path d="M6 -57 L15 -56 L7 -54 Z" fill="#d6332f"/></g>`;

  Object.assign(TT.art.clues, {
    // Three long, shiny, hard black hairs on the striped counter, next to the tower of cans.
    td_hair: svg(`<rect width="160" height="120" fill="#f4e7cf"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${i * 20}" y="70" width="10" height="50" fill="#d6332f"/>`).join('')}<rect x="0" y="58" width="160" height="14" fill="#c99a62" stroke="#6b4a2f" stroke-width="1.5"/>
      <rect x="0" y="10" width="160" height="48" fill="#e9d6b0"/>
      ${[[112, 34], [124, 34], [136, 34], [118, 14], [130, 14]].map(([cx, cy]) => `<rect x="${cx - 6}" y="${cy}" width="12" height="20" rx="2" fill="#c7cdd4" stroke="#6b7480" stroke-width="1"/><rect x="${cx - 6}" y="${cy + 6}" width="12" height="7" fill="#3f7fd6"/>`).join('')}
      <path d="M14 56 Q40 40 62 52 T104 46" stroke="#111" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M10 52 Q36 30 60 44 T98 38" stroke="#1a1a1a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M22 57 Q48 48 70 56 T108 54" stroke="#0d0d0d" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <path d="M30 44 Q40 40 48 43" stroke="rgba(255,255,255,.85)" stroke-width="1" fill="none"/><path d="M62 49 Q72 46 80 48" stroke="rgba(255,255,255,.85)" stroke-width="1" fill="none"/>
      <circle cx="40" cy="96" r="18" fill="rgba(255,255,255,.65)" stroke="#6b4a2f" stroke-width="3"/><path d="M53 109 L66 118" stroke="#6b4a2f" stroke-width="5" stroke-linecap="round"/>
      <path d="M28 96 Q38 86 52 94" stroke="#111" stroke-width="3" fill="none"/>`),
    // The white crane with THE in blue, on the prize shelf between the small bears.
    td_crane: svg(`<rect width="160" height="120" fill="#8a5a36"/><rect x="6" y="6" width="148" height="108" rx="3" fill="#b98452"/>
      <rect x="6" y="16" width="148" height="40" fill="#a06c40"/><rect x="6" y="56" width="148" height="8" fill="#d9a873" stroke="#6b4a2f" stroke-width="1"/>
      <rect x="6" y="66" width="148" height="40" fill="#a06c40"/><rect x="6" y="104" width="148" height="8" fill="#d9a873" stroke="#6b4a2f" stroke-width="1"/>
      ${bear(18, 56, 1, '#c98a4a')}${bear(40, 56, 1, '#f3b6c4')}${bear(122, 56, 1, '#e8c07a')}${bear(144, 56, 1, '#9ac7e8')}
      ${bear(22, 104, 1, '#9ac7e8')}${bear(48, 104, 1, '#c98a4a')}${bear(76, 104, 1, '#f3b6c4')}${bear(104, 104, 1, '#e8c07a')}${bear(132, 104, 1, '#c98a4a')}
      ${crane(82, 40, 0.75, 'THE')}`),
    // Nam's photo, 10:15: Chi in the yellow kiosk gives an ice cream to Lan, Phong holds one; her red cap hangs
    // on the hook. Behind the carousel a "girl" in a red cap and a yellow T-shirt runs, in big blue trainers.
    td_photo: svg(`<rect x="4" y="4" width="152" height="112" rx="3" fill="#fff" stroke="#b9b2a0" stroke-width="2"/>
      <rect x="10" y="10" width="140" height="92" fill="#bfe3f5"/><rect x="10" y="74" width="140" height="28" fill="#e6c26a"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${10 + i * 20}" y="74" width="10" height="28" fill="#5aa0d8" opacity=".55"/>`).join('')}
      <circle cx="22" cy="30" r="10" fill="#4aa052"/><circle cx="32" cy="24" r="9" fill="#3f8f47"/>
      ${runner(30, 99, 0.72)}
      <path d="M30 50 L58 36 L86 50 Z" fill="#d6332f" stroke="#7a1a18" stroke-width="1.2"/><path d="M44 43 L58 36 L58 50 Z M72 43 L58 36 L58 50 Z" fill="#fff" opacity=".9"/>
      <rect x="32" y="50" width="52" height="5" fill="#f2c94c" stroke="#a8851c" stroke-width="1"/>
      <path d="M40 55 V80 M58 55 V80 M76 55 V80" stroke="#c9a23a" stroke-width="2.2"/>
      <ellipse cx="49" cy="74" rx="7" ry="4.5" fill="#fff" stroke="#6b4a2f" stroke-width="1"/><circle cx="55" cy="69.5" r="3.2" fill="#fff" stroke="#6b4a2f" stroke-width="1"/>
      <ellipse cx="68" cy="70" rx="7" ry="4.5" fill="#f3b6c4" stroke="#6b4a2f" stroke-width="1"/><circle cx="74" cy="65.5" r="3.2" fill="#f3b6c4" stroke="#6b4a2f" stroke-width="1"/>
      <rect x="30" y="80" width="56" height="7" rx="2" fill="#9aa3ad"/>
      <rect x="104" y="30" width="44" height="52" fill="#f6d55c" stroke="#a8851c" stroke-width="1.5"/><rect x="100" y="24" width="52" height="10" rx="2" fill="#f2c94c" stroke="#a8851c" stroke-width="1.2"/>
      ${txt(126, 31.5, 'ICE CREAM', 6.5, '#a0391f', 'font-weight="700"')}<rect x="106" y="56" width="40" height="5" fill="#fff8e0" stroke="#a8851c" stroke-width="1"/>
      <path d="M146 40 h4 v6" stroke="#666" stroke-width="1.2" fill="none"/><path d="M144 46 Q150 40 156 46 Z" fill="#d6332f" stroke="#7a1a18" stroke-width="1"/>
      <path d="M118 38 Q112 48 114 58 L120 58 Z" fill="#14100d"/><circle cx="124" cy="42" r="6" fill="#f1c8a0" stroke="#6b4a2f" stroke-width="1"/><path d="M118 40 Q124 32 130 40 Q130 50 132 58 L128 58 Q126 46 124 38 Z" fill="#14100d"/>
      <path d="M116 56 Q124 50 132 56 V64 H116 Z" fill="#f2c94c" stroke="#a8851c" stroke-width="1"/>
      <path d="M112 58 L104 60" stroke="#f1c8a0" stroke-width="3.5" stroke-linecap="round"/><path d="M101 56 l3 8 l3 -8 Z" fill="#d9a050"/><circle cx="104" cy="55" r="3" fill="#fff0f5"/>
      <circle cx="96" cy="66" r="6" fill="#f4cfa8" stroke="#6b4a2f" stroke-width="1"/><path d="M90 64 Q96 56 102 64 Z" fill="#241a15"/><path d="M90 64 q-5 4 -3 10" stroke="#241a15" stroke-width="3" fill="none"/>
      <path d="M88 74 Q96 70 104 74 V92 H88 Z" fill="#f08aa8" stroke="#a04a68" stroke-width="1"/><path d="M90 92 V102 M101 92 V102" stroke="#4b5a8a" stroke-width="4"/>
      <circle cx="82" cy="64" r="6.5" fill="#e8b98c" stroke="#6b4a2f" stroke-width="1"/><path d="M75.5 62 Q82 54 88.5 62 Z" fill="#3b2a1c"/><rect x="75.5" y="59" width="13" height="2.6" fill="#fff"/>
      <path d="M74 73 Q82 69 90 73 V92 H74 Z" fill="#f0b429" stroke="#9a7410" stroke-width="1"/><path d="M76 92 V102 M88 92 V102" stroke="#1f3a5f" stroke-width="4"/>
      <path d="M88 78 L92 72" stroke="#e8b98c" stroke-width="3.5" stroke-linecap="round"/><path d="M90 70 l3 7 l3 -7 Z" fill="#d9a050"/><circle cx="93" cy="69" r="2.8" fill="#f3b6c4"/>
      <rect x="112" y="96" width="34" height="11" rx="2" fill="rgba(0,0,0,.55)"/>${txt(129, 104.5, '10:15', 8, '#ffd84a', 'font-weight="700" font-family="Courier New"')}
      ${txt(46, 112, 'Nam’s camera', 7, '#777')}`),
    // The green bin by the gate, a big yellow T-shirt pulled out of it: size L.
    td_tshirt: svg(`<rect width="160" height="120" fill="#b9c2bd"/>${[0, 1, 2, 3].map(i => `<path d="M0 ${30 * i + 10} H160" stroke="#a7b0aa" stroke-width="1.5"/>`).join('')}
      <path d="M22 42 H74 L68 112 H28 Z" fill="#3f9a5a" stroke="#1f5a32" stroke-width="2"/><rect x="18" y="34" width="60" height="10" rx="3" fill="#2f7d45" stroke="#1f5a32" stroke-width="2"/>
      <path d="M34 56 V100 M48 56 V100 M62 56 V100" stroke="#2f7d45" stroke-width="3"/>
      <g transform="rotate(-8 108 70)"><path d="M78 40 L96 30 Q108 38 120 30 L138 40 L146 60 L132 64 L130 108 H86 L84 64 L70 60 Z" fill="#f2c94c" stroke="#a8851c" stroke-width="2" stroke-linejoin="round"/>
      <path d="M96 30 Q108 42 120 30" fill="none" stroke="#a8851c" stroke-width="2"/>
      <rect x="102" y="40" width="12" height="10" rx="1.5" fill="#fff" stroke="#888" stroke-width="1"/>${txt(108, 48.5, 'L', 9, '#333', 'font-weight="900"')}</g>
`),
    // The receipt from the costume shop: a long black wig and a red cap, 9:30 a.m., no name.
    td_receipt: svg(`<rect width="160" height="120" fill="#3f9a5a"/><rect width="160" height="120" fill="rgba(0,0,0,.15)"/>
      <path d="M36 6 H124 V108 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 Z" fill="#fffdf6" stroke="#9a927f" stroke-width="1.2" transform="rotate(-4 80 60)"/>
      <g transform="rotate(-4 80 60)">${txt(80, 20, 'SAO MAI', 9, '#7d2a3a', 'font-weight="900"')}${txt(80, 29, 'COSTUMES', 7, '#7d2a3a', 'font-weight="700"')}
      ${txt(80, 40, 'Saturday — 9:30 a.m.', 6.4, '#333')}<path d="M42 45 H118" stroke="#bbb" stroke-dasharray="2 2"/>
      <text x="42" y="56" font-size="6" fill="#333" font-family="Arial">1 long black wig</text><text x="118" y="56" font-size="6" fill="#333" font-family="Arial" text-anchor="end">30,000</text>
      <text x="42" y="66" font-size="6" fill="#333" font-family="Arial">1 red cap</text><text x="118" y="66" font-size="6" fill="#333" font-family="Arial" text-anchor="end">10,000</text>
      <path d="M42 71 H118" stroke="#bbb" stroke-dasharray="2 2"/>${txt(80, 81, 'One day only.', 6, '#333')}${txt(80, 90, 'Back before 5:00 p.m.', 6, '#333')}${txt(80, 101, 'Thank you!', 6.4, '#7d2a3a', 'font-weight="700"')}</g>`),
    // Dat's feet on the stone floor by the gate: big blue trainers with white lines.
    td_trainers: svg(`<rect width="160" height="120" fill="#b8b4aa"/>
      ${[[0, 60, 70, 60], [70, 50, 90, 70], [0, 0, 90, 60], [90, 0, 70, 50]].map(([x, y, w, h]) => `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="4" fill="#c9c5bb"/>`).join('')}
      <path d="M2 58 q6 -6 12 0 M86 2 q4 6 0 12" stroke="#6faa52" stroke-width="2.5" fill="none"/>
      <rect x="40" y="0" width="22" height="62" fill="#2b2f38"/><rect x="92" y="0" width="22" height="56" fill="#2b2f38"/>
      ${trainer(52, 82, 1.15, true)}${trainer(104, 76, 1.15)}`),
  });

  // ---- furniture of its own -----------------------------------------------------------------------
  const smallBear = (c, x, y, s, col) => {        // a small teddy bear sitting; (x, y) the middle of its bottom
    const d = '#6b4422';
    D.ell(c, x, y - 7 * s, 7 * s, 7 * s, col, d, 1);
    D.ell(c, x, y - 5.5 * s, 3.8 * s, 4 * s, '#f6dfc0');
    D.circle(c, x - 5.5 * s, y - 21 * s, 2.8 * s, col, d, 1); D.circle(c, x + 5.5 * s, y - 21 * s, 2.8 * s, col, d, 1);
    D.circle(c, x, y - 16 * s, 6.3 * s, col, d, 1);
    D.ell(c, x, y - 14 * s, 2.8 * s, 2.2 * s, '#f6dfc0'); D.circle(c, x, y - 14.8 * s, 0.9 * s, '#2a1a10');
    D.circle(c, x - 2.4 * s, y - 17.6 * s, 0.9 * s, '#2a1a10'); D.circle(c, x + 2.4 * s, y - 17.6 * s, 0.9 * s, '#2a1a10');
  };
  const BEARS = ['#c98a4a', '#f3b6c4', '#e8c07a', '#9ac7e8', '#b9a3e3'];
  const pole = (c, x, y0, y1) => { D.rr(c, x - 3, y0, 6, y1 - y0, 2, '#d9d9d4', '#7a7f86', 1); };
  // A row of striped scallops (an awning or a carousel roof edge) from x0 to x1 at y.
  const scallops = (c, x0, x1, y, r, a, b) => {
    const n = Math.max(2, Math.round((x1 - x0) / (2 * r))), step = (x1 - x0) / n;
    for (let i = 0; i < n; i++) { c.beginPath(); c.arc(x0 + step * (i + 0.5), y, step / 2, 0, Math.PI); c.fillStyle = i % 2 ? a : b; c.fill(); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 1; c.stroke(); }
  };
  const cap = (c, x, y, s) => {                   // a red cap hanging on a hook, (x, y) the hook
    D.line(c, [x, y - 6, x, y, x + 4, y + 2], '#666', 1.5);
    c.beginPath(); c.arc(x, y + 9 * s, 8 * s, Math.PI, 0); c.closePath(); c.fillStyle = '#d6332f'; c.fill(); c.strokeStyle = '#7a1a18'; c.lineWidth = 1; c.stroke();
    D.poly(c, [x + 6 * s, y + 9 * s, x + 16 * s, y + 10 * s, x + 6 * s, y + 12 * s], '#b52622');
  };
  // A carousel horse seen from the side on a golden pole; (x, y) the middle of its belly.
  const horse = (c, x, y, col, dir) => {
    const k = dir || 1;
    D.ell(c, x, y, 13, 7, col, 'rgba(60,40,20,.6)', 1.2);
    D.poly(c, [x + 8 * k, y - 4, x + 15 * k, y - 16, x + 22 * k, y - 14, x + 16 * k, y - 2], col, 'rgba(60,40,20,.6)', 1.2);
    D.line(c, [x - 8 * k, y + 4, x - 12 * k, y + 14], col, 3); D.line(c, [x + 8 * k, y + 4, x + 12 * k, y + 12], col, 3);
    D.line(c, [x - 12 * k, y - 2, x - 20 * k, y + 6], '#e8c35a', 3);
    D.rr(c, x - 4, y - 9, 8, 4, 1.5, '#d6332f');
  };

  A.addProps({
    // Dung's throwing game: a red and white striped counter under a striped awning on two poles, the sign on
    // the awning, a tower of cans and a basket of balls on the counter. A thing (td_stall).
    teddy_stall(c, x, y, w, h) {
      const z = 30, top = y - 46;
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 6, 9);
      pole(c, x + 8, top + 8, y + h - 6); pole(c, x + w - 8, top + 8, y + h - 6);
      // the back wall of the stall, with the prizes' shadow
      D.rr(c, x + 10, top + 14, w - 20, h + 30, 3, '#f4e3c0', 'rgba(0,0,0,.2)', 1);
      // the counter: red and white stripes
      const cy = y + h - z - 20;
      for (let i = 0, n = 14; i < n; i++) { c.fillStyle = i % 2 ? '#fdf7ee' : '#d6332f'; c.fillRect(x + 4 + i * (w - 8) / n, cy + 12, (w - 8) / n + 0.5, z + 8); }
      D.rr(c, x + 4, cy + 12, w - 8, z + 8, 2, null, '#7a1a18', 1.5);
      D.rr(c, x, cy, w, 14, 3, '#c99a62', '#6b4a2f', 1.5); D.line(c, [x + 6, cy + 3, x + w - 6, cy + 3], 'rgba(255,255,255,.4)', 2);
      // the tower of cans and the basket of balls
      const can = (cx, cy0) => { D.rr(c, cx - 7, cy0 - 18, 14, 18, 2, '#c7cdd4', '#6b7480', 1); D.rr(c, cx - 7, cy0 - 12, 14, 6, 0, '#3f7fd6'); D.line(c, [cx - 4, cy0 - 16, cx - 4, cy0 - 2], 'rgba(255,255,255,.6)', 1.5); };
      const tx = x + w * 0.42;
      for (let i = 0; i < 4; i++) can(tx - 24 + i * 16, cy + 2);
      for (let i = 0; i < 3; i++) can(tx - 16 + i * 16, cy - 16);
      const bx = x + w * 0.76;
      D.ell(c, bx, cy - 4, 22, 8, '#b98452', '#6b4a2f', 1.2);
      for (const [dx, dy, col] of [[-12, -8, '#3f7fd6'], [0, -11, '#f2c230'], [12, -8, '#4aa052'], [-6, -14, '#d6332f'], [7, -15, '#3f7fd6']]) D.circle(c, bx + dx, cy - 4 + dy, 6, col, 'rgba(0,0,0,.3)', 1);
      D.rr(c, bx - 22, cy - 6, 44, 8, 3, '#a8754a', '#6b4a2f', 1.2);
      // the awning and the sign
      c.fillStyle = '#d6332f'; c.fillRect(x - 4, top, w + 8, 16);
      for (let i = 0; i < 14; i++) if (i % 2) { c.fillStyle = '#fdf7ee'; c.fillRect(x - 4 + i * (w + 8) / 14, top, (w + 8) / 14, 16); }
      scallops(c, x - 4, x + w + 4, top + 16, 10, '#fdf7ee', '#d6332f');
      D.rr(c, x + w / 2 - 70, top - 6, 140, 22, 5, '#ffd84a', '#8a5a10', 2);
      D.text(c, 'THROW AND WIN!', x + w / 2, top + 5, 12, '#a0201c', 'center', true);
    },
    // The prize shelf: three wooden shelves; small bears on the two lower ones; the top one is empty now.
    // The white crane sits between the bears on the middle shelf. A thing (td_shelf).
    teddy_prizes(c, x, y, w, h) {
      const z = 50, wood = '#a8754a', edge = '#5a3a20', top = y - z, H = h + z - 6;
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, top, w, H, 4, D.grad(c, top, top + H, [D.shade(wood, 0.05), wood, D.shade(wood, -0.15)]), edge, 2);
      const tier = (H - 12) / 3;
      for (let r = 0; r < 3; r++) {
        const sy = top + 6 + r * tier;
        D.rr(c, x + 6, sy, w - 12, tier - 6, 2, '#7a5030');
        D.rr(c, x + 4, sy + tier - 7, w - 8, 6, 2, D.shade(wood, 0.12), edge, 1);
        if (r === 0) continue;
        const n = 5;
        for (let i = 0; i < n; i++) {
          const bx = x + 16 + i * (w - 32) / (n - 1);
          if (r === 1 && i === 2) continue;      // the place of the crane (a thing of its own: teddy_crane)
          smallBear(c, bx, sy + tier - 7, 1.05, BEARS[(i + r * 2) % BEARS.length]);
        }
      }
    },
    // The white crane on the middle shelf, a thing of its own (td_paper) so that it can go once it is taken.
    // Its floor box is a thin strip at the foot of the shelf (x 13.9, y 1.95, 0.24 × 0.4, the shelf being at
    // 13.8, 1.5, 2.2 × 1.2): the paper bird is drawn 0.1 tile to the left and 40 px up, in the gap between the
    // small bears of the middle shelf.
    teddy_crane(c, x, y, w, h) {
      const cx = x + w / 2 - 6.4, cy = y - 40;
      D.poly(c, [cx - 12, cy + 3, cx - 2, cy - 11, cx + 3, cy + 2], '#fff', '#8a8f98', 1);
      D.poly(c, [cx - 3, cy + 2, cx + 10, cy - 10, cx + 9, cy + 3], '#eef1f5', '#8a8f98', 1);
      D.poly(c, [cx - 12, cy + 3, cx + 9, cy + 3, cx - 2, cy + 8], '#dfe4ea', '#8a8f98', 1);
      D.poly(c, [cx + 9, cy + 3, cx + 16, cy - 6, cx + 13, cy + 4], '#fff', '#8a8f98', 1);
    },
    // The big prize bear (only in the film): brown, with a red bow. Drawn standing in its box.
    teddy_bigbear(c, x, y, w, h) {
      const cx = x + w / 2, by = y + h, s = w / 44;
      const col = '#b97a3c', d = '#5a3a1c';
      D.ell(c, cx, by - 13 * s, 15 * s, 14 * s, col, d, 1.5);
      D.ell(c, cx, by - 11 * s, 9 * s, 9 * s, '#f1d6b0');
      D.ell(c, cx - 11 * s, by - 3 * s, 7 * s, 5 * s, col, d, 1.2); D.ell(c, cx + 11 * s, by - 3 * s, 7 * s, 5 * s, col, d, 1.2);
      D.ell(c, cx - 15 * s, by - 18 * s, 5 * s, 8 * s, col, d, 1.2); D.ell(c, cx + 15 * s, by - 18 * s, 5 * s, 8 * s, col, d, 1.2);
      D.circle(c, cx - 10 * s, by - 44 * s, 5.5 * s, col, d, 1.2); D.circle(c, cx + 10 * s, by - 44 * s, 5.5 * s, col, d, 1.2);
      D.circle(c, cx, by - 35 * s, 12 * s, col, d, 1.5);
      D.ell(c, cx, by - 31 * s, 5.5 * s, 4.2 * s, '#f1d6b0'); D.circle(c, cx, by - 32.5 * s, 1.8 * s, '#2a1a10');
      D.circle(c, cx - 4.5 * s, by - 37 * s, 1.6 * s, '#2a1a10'); D.circle(c, cx + 4.5 * s, by - 37 * s, 1.6 * s, '#2a1a10');
      D.poly(c, [cx, by - 24 * s, cx - 9 * s, by - 28 * s, cx - 9 * s, by - 20 * s], '#d6332f', '#7a1a18', 1);
      D.poly(c, [cx, by - 24 * s, cx + 9 * s, by - 28 * s, cx + 9 * s, by - 20 * s], '#d6332f', '#7a1a18', 1);
      D.circle(c, cx, by - 24 * s, 2.5 * s, '#b52622');
    },
    // Mrs. Thoa's balloon cart: a little cart on two wheels, a bunch of balloons floating high above it.
    teddy_balloons(c, x, y, w, h) {
      const cx = x + w / 2;
      D.shadow(c, cx, y + h - 2, w / 2 + 4, 7);
      const tops = [[-24, -84, '#d6332f'], [-4, -90, '#f2c230'], [16, -84, '#3f7fd6'], [-16, -68, '#4aa052'], [8, -70, '#f06fb0'], [28, -64, '#f2c230'], [-30, -56, '#3f7fd6'], [0, -54, '#d6332f']];
      for (const [dx, dy] of tops) { c.beginPath(); c.moveTo(cx, y - 8); c.quadraticCurveTo(cx + dx * 0.3, y - 50, cx + dx, y + dy + 14); c.strokeStyle = 'rgba(80,80,80,.6)'; c.lineWidth = 1; c.stroke(); }
      for (const [dx, dy, col] of tops) { D.ell(c, cx + dx, y + dy, 11, 13, col, 'rgba(0,0,0,.25)', 1); D.ell(c, cx + dx - 4, y + dy - 5, 3, 4, 'rgba(255,255,255,.55)'); D.poly(c, [cx + dx - 2, y + dy + 13, cx + dx + 2, y + dy + 13, cx + dx, y + dy + 16], col); }
      D.rr(c, x + 4, y + h - 34, w - 8, 22, 4, '#3f9a8f', '#1f5a52', 1.5);
      D.rr(c, x + 2, y + h - 38, w - 4, 6, 2, '#5bb8aa', '#1f5a52', 1);
      D.circle(c, x + 12, y + h - 8, 7, '#333', '#111', 1); D.circle(c, x + w - 12, y + h - 8, 7, '#333', '#111', 1);
      D.circle(c, x + 12, y + h - 8, 2.5, '#bbb'); D.circle(c, x + w - 12, y + h - 8, 2.5, '#bbb');
      D.line(c, [x + w - 6, y + h - 30, x + w + 8, y + h - 44], '#7a5536', 3);
    },
    // The carousel: a round platform of wooden horses under a striped tent roof on a golden pole.
    teddy_carousel(c, x, y, w, h) {
      const cx = x + w / 2, cy = y + h * 0.62, rx = w / 2, ry = h * 0.36;
      D.shadow(c, cx, cy + ry * 0.6, rx + 8, ry * 0.7);
      // the platform
      D.ell(c, cx, cy + 10, rx, ry, '#8a5a36', '#4a2f18', 1.5);
      D.ell(c, cx, cy, rx, ry, '#e6c26a', '#8a6a1c', 1.5);
      D.ell(c, cx, cy, rx * 0.8, ry * 0.78, '#f2d98a');
      // the poles and horses, back row first
      const roofY = y - 70;
      const spots = [];
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.3; spots.push({ x: cx + Math.cos(a) * rx * 0.68, y: cy + Math.sin(a) * ry * 0.66, a }); }
      spots.sort((p, q) => p.y - q.y);
      D.rr(c, cx - 7, roofY + 20, 14, cy - roofY - 20, 3, D.grad(c, roofY, cy, ['#f2d98a', '#c9a23a']), '#8a6a1c', 1);
      const cols = ['#fdf7ee', '#f3b6c4', '#9ac7e8', '#fdf7ee', '#e8c07a', '#b9a3e3', '#fdf7ee', '#a8d8b0'];
      spots.forEach((p, i) => {
        D.line(c, [p.x, roofY + 30 + (p.y - cy) * 0.3, p.x, p.y], '#e8c35a', 3);
        horse(c, p.x, p.y - 22 - (i % 2) * 6, cols[i], Math.cos(p.a) > 0 ? -1 : 1);
      });
      // the roof
      D.ell(c, cx, roofY + 30, rx + 6, 16, '#b52622', '#7a1a18', 1.5);
      const n = 12;
      for (let i = 0; i < n; i++) {
        const a0 = Math.PI + i * Math.PI / n, a1 = a0 + Math.PI / n;
        D.poly(c, [cx, roofY - 26, cx + Math.cos(a0) * (rx + 6), roofY + 30 + Math.sin(a0) * 2, cx + Math.cos(a1) * (rx + 6), roofY + 30 + Math.sin(a1) * 2], i % 2 ? '#fdf7ee' : '#d6332f', 'rgba(0,0,0,.2)', 1);
      }
      scallops(c, cx - rx - 6, cx + rx + 6, roofY + 30, 10, '#f2c230', '#d6332f');
      D.circle(c, cx, roofY - 28, 5, '#f2c230', '#8a6a1c', 1);
      D.line(c, [cx, roofY - 32, cx, roofY - 46], '#7a7f86', 2); D.poly(c, [cx, roofY - 46, cx + 16, roofY - 41, cx, roofY - 36], '#3f7fd6');
    },
    // The yellow ice-cream kiosk: a counter and a roof, the sign ICE CREAM, pictures of ice creams, a red cap
    // hanging on a hook at its right side.
    teddy_kiosk(c, x, y, w, h) {
      const z = 34, top = y - 54;
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 6, 9);
      D.rr(c, x + 6, top + 20, w - 12, h + 56, 4, '#fbe7a0', '#a8851c', 1.5);
      // the freezer behind the glass
      D.rr(c, x + 18, top + 32, w - 36, 26, 3, '#dff1f8', '#7a9aa8', 1);
      for (let i = 0; i < 6; i++) D.rr(c, x + 24 + i * (w - 48) / 6, top + 38, (w - 48) / 6 - 4, 14, 2, ['#f3b6c4', '#fff4d6', '#a8d8b0', '#c98a5a', '#9ac7e8', '#f6d55c'][i]);
      // the counter
      D.rr(c, x, y + h - z - 12, w, z + 12, 4, D.grad(c, y + h - z - 12, y + h, ['#f6d55c', '#e3b93a']), '#a8851c', 1.5);
      D.rr(c, x - 2, y + h - z - 16, w + 4, 8, 3, '#fff8e0', '#a8851c', 1);
      for (let i = 0; i < 3; i++) {
        const ix = x + 22 + i * (w - 44) / 2, iy = y + h - 22;
        D.poly(c, [ix - 6, iy - 6, ix + 6, iy - 6, ix, iy + 8], '#d9a050', '#8a5a20', 1); D.circle(c, ix, iy - 9, 6, ['#f3b6c4', '#a8d8b0', '#c98a5a'][i]);
      }
      // the roof and the sign
      D.rr(c, x - 6, top, w + 12, 22, 5, '#f2c94c', '#a8851c', 1.5);
      scallops(c, x - 6, x + w + 6, top + 22, 9, '#fff8e0', '#f2c94c');
      D.rr(c, x + w / 2 - 50, top + 1, 100, 19, 5, '#fff', '#d6332f', 2);
      D.text(c, 'ICE CREAM', x + w / 2, top + 10.5, 12, '#d6332f', 'center', true);
      cap(c, x + w + 6, top + 36, 1);
    },
    // A green bin with a lid, by the bush.
    teddy_bin(c, x, y, w, h) {
      const cx = x + w / 2;
      D.shadow(c, cx, y + h - 2, w / 2 + 3, 6);
      D.poly(c, [x + 4, y - 22, x + w - 4, y - 22, x + w - 8, y + h - 3, x + 8, y + h - 3], D.grad(c, y - 22, y + h, ['#4fae66', '#2f7d45']), '#1f5a32', 1.5);
      for (const dx of [-8, 0, 8]) D.line(c, [cx + dx, y - 14, cx + dx * 0.9, y + h - 10], 'rgba(20,70,35,.45)', 2);
      D.rr(c, x, y - 30, w, 10, 3, '#3f9a5a', '#1f5a32', 1.5);
      D.rr(c, cx - 8, y - 34, 16, 5, 2, '#2f7d45');
    },
    // The ticket booth: a small blue house with a window and the sign TICKETS.
    teddy_ticket(c, x, y, w, h) {
      const top = y - 54;
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 5, 8);
      D.rr(c, x + 4, top + 16, w - 8, h + 54, 3, D.grad(c, top, y + h, ['#7fb2e0', '#4f86c0']), '#2c5a8a', 1.5);
      D.rr(c, x + 14, top + 30, w - 28, 30, 3, '#dff1f8', '#2c5a8a', 1.5); D.line(c, [x + w / 2, top + 30, x + w / 2, top + 60], '#2c5a8a', 1.5);
      D.rr(c, x + 10, top + 60, w - 20, 7, 2, '#fff', '#2c5a8a', 1);
      D.poly(c, [x - 6, top + 18, x + w / 2, top - 8, x + w + 6, top + 18], '#d6332f', '#7a1a18', 1.5);
      D.rr(c, x + w / 2 - 36, top + 2, 72, 14, 3, '#fff8e0', '#7a1a18', 1); D.text(c, 'TICKETS', x + w / 2, top + 9, 9, '#7a1a18', 'center', true);
    },
    // The main arch of the park, FUN PARK, over the way out at the bottom.
    teddy_arch(c, x, y, w, h) {
      const top = y - 92;
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 6, 8);
      for (const px of [x + 6, x + w - 22]) { D.rr(c, px, top + 14, 16, y + h - top - 16, 3, D.grad(c, top, y + h, ['#f2c230', '#d69a20']), '#8a5a10', 1.5); for (let k = 0; k < 6; k++) D.circle(c, px + 8, top + 30 + k * 18, 3, k % 2 ? '#d6332f' : '#3f7fd6'); }
      c.beginPath(); c.moveTo(x, top + 22); c.quadraticCurveTo(x + w / 2, top - 20, x + w, top + 22); c.lineTo(x + w, top + 40); c.quadraticCurveTo(x + w / 2, top, x, top + 40); c.closePath();
      c.fillStyle = '#d6332f'; c.fill(); c.strokeStyle = '#7a1a18'; c.lineWidth = 2; c.stroke();
      D.text(c, 'FUN PARK', x + w / 2, top + 14, 15, '#ffe9a0', 'center', true);
      for (let i = 0; i < 9; i++) { const t = (i + 0.5) / 9, u = 1 - t, px = u * u * x + 2 * u * t * (x + w / 2) + t * t * (x + w), py = u * u * (top + 40) + 2 * u * t * top + t * t * (top + 40); D.circle(c, px, py - 3, 3, ['#ffd84a', '#fff', '#9ac7e8'][i % 3]); }
    },
    // A rack of costumes on hangers: princess dresses, superhero capes. p.alt: other colours.
    teddy_rack(c, x, y, w, h, p) {
      const top = y - 58;
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 5, 8);
      for (const px of [x + 6, x + w - 6]) { D.line(c, [px, top, px, y + h - 8], '#7a7f86', 4); D.line(c, [px - 12, y + h - 6, px + 12, y + h - 6], '#5a5f66', 4); }
      D.line(c, [x + 4, top + 2, x + w - 4, top + 2], '#9aa0a8', 4);
      const cols = p && p.alt ? ['#3f7fd6', '#d6332f', '#2f9e8f', '#f2c230', '#8e5bb5', '#e86aa0'] : ['#f3b6c4', '#b9a3e3', '#d6332f', '#9ac7e8', '#f2c230', '#4aa052'];
      const n = 6, step = (w - 24) / n;
      for (let i = 0; i < n; i++) {
        const hx = x + 12 + step * (i + 0.5), col = cols[i];
        D.line(c, [hx, top + 2, hx, top + 8], '#555', 1.5); D.line(c, [hx - 10, top + 14, hx, top + 8, hx + 10, top + 14], '#555', 1.5);
        if (i % 2) D.poly(c, [hx - 9, top + 12, hx + 9, top + 12, hx + 16, top + 66, hx - 16, top + 66], col, D.shade(col, -0.3), 1);
        else { D.rr(c, hx - 10, top + 12, 20, 30, 4, col, D.shade(col, -0.3), 1); D.poly(c, [hx - 10, top + 40, hx + 10, top + 40, hx + 14, top + 60, hx - 14, top + 60], D.shade(col, -0.12), D.shade(col, -0.3), 1); D.star(c, hx, top + 26, 6, '#ffd84a'); }
      }
    },
    // A big cloth bag behind the counter, tied at the top (nobody can see what is in it).
    teddy_bag(c, x, y, w, h) {
      const cx = x + w / 2;
      D.shadow(c, cx, y + h - 2, w / 2 + 2, 6);
      c.beginPath(); c.moveTo(cx - 10, y - 30); c.quadraticCurveTo(x - 4, y - 10, x + 2, y + h - 6); c.lineTo(x + w - 2, y + h - 6); c.quadraticCurveTo(x + w + 4, y - 10, cx + 10, y - 30); c.closePath();
      c.fillStyle = D.grad(c, y - 30, y + h, ['#8fa67a', '#6b8258']); c.fill(); c.strokeStyle = '#3f4f32'; c.lineWidth = 1.5; c.stroke();
      D.line(c, [cx - 12, y - 30, cx + 12, y - 30], '#c9a35a', 3); D.poly(c, [cx - 8, y - 32, cx, y - 42, cx + 8, y - 32], '#7f9668', '#3f4f32', 1);
      D.line(c, [cx - 14, y - 4, cx - 8, y + 10], 'rgba(255,255,255,.2)', 3);
    },
    // A shelf of mannequin heads in wigs: blond, red curls, silver, short brown, and one head with no wig and a
    // card under it (LONG BLACK WIG — NOT HERE TODAY). A thing (td_wigs).
    teddy_wigs(c, x, y, w, h) {
      const z = 26, wood = '#7a4f2c';
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, y - z + h * 0.4, w, h * 0.6 + z, 4, D.grad(c, y, y + h, [D.shade(wood, -0.05), D.shade(wood, -0.25)]), '#3f2614', 1.5);
      D.rr(c, x, y - z, w, h * 0.5, 4, D.shade(wood, 0.1), '#3f2614', 1.5);
      const n = 5, step = (w - 12) / n, base = y - z + h * 0.32, K = 1.4;
      const wigs = [['#f2d27a', 'long'], ['#c8452c', 'curly'], ['#d6d6dc', 'bob'], ['#6b4a2f', 'short'], null];
      wigs.forEach((wg, i) => {
        const hx = x + 6 + step * (i + 0.5);
        c.save(); c.translate(hx, base); c.scale(K, K);
        const hy = -22;
        D.rr(c, -4, -10, 8, 10, 2, '#e8dccb', '#9a8f7a', 1);
        if (wg && wg[1] === 'long') D.rr(c, -12, hy - 10, 24, 30, 9, wg[0], 'rgba(0,0,0,.3)', 1);
        D.ell(c, 0, hy, 9, 11, '#f1e6d6', '#9a8f7a', 1);
        if (wg && wg[1] === 'curly') for (let k = 0; k < 7; k++) D.circle(c, Math.cos(Math.PI + k * Math.PI / 6) * 9, hy - 2 + Math.sin(Math.PI + k * Math.PI / 6) * 10, 5, wg[0], 'rgba(0,0,0,.25)', 1);
        else if (wg && wg[1] === 'bob') { D.rr(c, -11, hy - 12, 22, 20, 8, wg[0], 'rgba(0,0,0,.25)', 1); D.ell(c, 0, hy + 3, 7, 7, '#f1e6d6'); }
        else if (wg) { c.beginPath(); c.arc(0, hy - 2, 10, Math.PI, 0); c.fillStyle = wg[0]; c.fill(); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 1; c.stroke(); if (wg[1] === 'long') D.ell(c, 0, hy + 2, 7, 8, '#f1e6d6'); }
        c.restore();
        if (!wg) { D.rr(c, hx - 18, base + 4, 36, 15, 2, '#fff8e0', '#9a8f7a', 1); D.line(c, [hx - 13, base + 9, hx + 13, base + 9], '#333', 1.2); D.line(c, [hx - 13, base + 14, hx + 9, base + 14], '#d6332f', 1.2); }
      });
    },
    // A big mirror in a gold frame on the wall. Flat.
    teddy_mirror(c, x, y, w, h) {
      D.rr(c, x, y - 10, w, h + 6, 8, '#d6a744', '#8a6a1c', 2);
      D.rr(c, x + 6, y - 4, w - 12, h - 6, 5, D.grad(c, y - 4, y + h - 10, ['#e6f2f8', '#b9d6e2']));
      D.line(c, [x + 16, y, x + 34, y + h - 16], 'rgba(255,255,255,.8)', 4); D.line(c, [x + 30, y, x + 42, y + h - 22], 'rgba(255,255,255,.6)', 2);
    },
  }, { teddy_stall: 52, teddy_prizes: 50, teddy_crane: 52, teddy_balloons: 96, teddy_carousel: 100, teddy_kiosk: 56, teddy_bin: 34, teddy_ticket: 62, teddy_arch: 100, teddy_rack: 58, teddy_bag: 40, teddy_wigs: 52 });

  // ---- the looks of the four places -----------------------------------------------------------------
  const rng = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const tree = (c, x, y, r, seed) => {            // a round tree top seen from above-front
    const k = rng(seed);
    D.circle(c, x, y, r, '#2f7d3d');
    for (let i = 0; i < 6; i++) { const a = i + k(); D.circle(c, x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.55, r * 0.5, i % 2 ? '#3a8f48' : '#33853f'); }
    D.circle(c, x - r * 0.15, y - r * 0.2, r * 0.6, '#46a355');
    D.circle(c, x - r * 0.3, y - r * 0.35, r * 0.25, 'rgba(170,230,140,.45)');
  };
  // A string of little coloured flags from (x0, y0) to (x1, y1), hanging down in the middle.
  const bunting = (c, x0, y0, x1, y1, sag, n) => {
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); c.strokeStyle = '#555'; c.lineWidth = 1.2; c.stroke();
    const cols = ['#d6332f', '#f2c230', '#3f7fd6', '#4aa052', '#f06fb0'];
    for (let i = 1; i < n; i++) {
      const t = i / n, px = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * (x0 + x1) / 2 + t * t * x1, py = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * ((y0 + y1) / 2 + sag * 2) + t * t * y1;
      D.poly(c, [px - 6, py, px + 6, py, px, py + 12], cols[i % cols.length], 'rgba(0,0,0,.2)', 0.8);
    }
  };
  const hedge = (c, x, y, w, h, seed) => {
    const k = rng(seed);
    c.fillStyle = '#357c3c'; c.fillRect(x, y, w, h);
    for (let i = 0; i < w * h / 260; i++) { const px = x + k() * w, py = y + k() * h, r = 8 + k() * 7; D.circle(c, px, py, r, ['#3f8f47', '#357c3c', '#4aa052'][i % 3]); D.circle(c, px - r * 0.3, py - r * 0.3, r * 0.4, 'rgba(160,225,130,.25)'); }
  };

  A.addStyles({
    floors: {
      // Red brick paving along the game stalls, a strip of grass along the edges.
      teddy_paving(c, T) {
        c.fillStyle = '#9b4a34'; c.fillRect(T, T, 18 * T, 7 * T);
        const bw = 40, bh = 20;
        for (let j = 0; j * bh < 7 * T; j++) for (let i = -1; i * bw < 18 * T; i++) {
          const x = T + i * bw + (j % 2 ? bw / 2 : 0), y = T + j * bh;
          const x0 = Math.max(T, x + 1.5), x1 = Math.min(19 * T, x + bw - 1.5);
          if (x1 <= x0) continue;
          c.fillStyle = ['#c2654a', '#b85c42', '#cb7055', '#b35640'][(i * 7 + j * 3 + 40) % 4];
          c.fillRect(x0, y + 1.5, x1 - x0, bh - 3);
          c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(x0, y + 1.5, x1 - x0, 2.5);
        }
        c.fillStyle = '#7fbf5f'; c.fillRect(T, 8 * T - 10, 18 * T, 10); c.fillRect(T, T, 8, 7 * T); c.fillRect(19 * T - 8, T, 8, 7 * T);
      },
      // The soft rubber floor of the carousel area: big squares of red, blue, yellow and green.
      teddy_rubber(c, T) {
        const cols = ['#e3908a', '#8db4e0', '#f0d688', '#93c996'];
        for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
          c.fillStyle = cols[(i + j * 2) % 4]; c.fillRect(i * T, j * T, T, T);
          c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(i * T + 3, j * T + 3, T - 6, 4);
          for (let k = 0; k < 4; k++) D.circle(c, i * T + 16 + (k % 2) * 32, j * T + 16 + (k >> 1) * 32, 3, 'rgba(0,0,0,.08)');
        }
        c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 2; c.beginPath();
        for (let i = 1; i <= 19; i++) { c.moveTo(i * T, T); c.lineTo(i * T, 8 * T); }
        for (let j = 1; j <= 8; j++) { c.moveTo(T, j * T); c.lineTo(19 * T, j * T); }
        c.stroke();
      },
      // Big grey stones at the gate, with grass growing in the cracks.
      teddy_stone(c, T) {
        c.fillStyle = '#8f9a8a'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rng(41);
        for (let j = 0; j < 7; j++) for (let x = T, i = 0; x < 19 * T; i++) {
          const w = 70 + r() * 60, x1 = Math.min(19 * T, x + w), y = T + j * T;
          D.rr(c, x + 3, y + 3, x1 - x - 6, T - 6, 8, ['#bdbab2', '#b3b0a7', '#c6c3ba', '#aeaba2'][Math.floor(r() * 4)]);
          D.ell(c, x + (x1 - x) * 0.4, y + 18, (x1 - x) * 0.25, 5, 'rgba(255,255,255,.12)');
          if (r() < 0.5) for (let k = 0; k < 3; k++) D.line(c, [x1 - 1 + k * 2 - 2, y + 30 + k * 4, x1 + k * 2 - 4, y + 20 + k * 4], '#6faa52', 2);
          x = x1;
        }
      },
      // Old boards painted pale purple, in the costume shop.
      teddy_boards(c, T) {
        const r = rng(13), tones = ['#c9b8d8', '#c2b0d2', '#cfbfdd', '#bba9cc'];
        c.fillStyle = tones[0]; c.fillRect(T, T, 18 * T, 7 * T);
        for (let y = T; y < 8 * T; y += 28) {
          for (let x = T - r() * 100; x < 19 * T;) {
            const len = 120 + r() * 120, x0 = Math.max(T, x), x1 = Math.min(19 * T, x + len);
            c.fillStyle = tones[Math.floor(r() * tones.length)]; c.fillRect(x0, y, x1 - x0, 28);
            c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(x0, y + 1, x1 - x0, 2);
            if (x1 < 19 * T) D.line(c, [x1, y + 1, x1, y + 27], 'rgba(70,50,90,.3)', 1.5);
            x += len;
          }
          D.line(c, [T, y, 19 * T, y], 'rgba(70,50,90,.28)', 1.5);
        }
      },
    },
    walls: {
      // Red velvet curtains with gold edges, like a little theatre.
      teddy_curtain(c, room, W, T) {
        c.fillStyle = '#5a1a26'; c.fillRect(0, 0, W, T);
        for (let x = 0; x < W; x += 20) {
          c.fillStyle = D.grad(c, 0, T, ['#9a3446', '#7d2a3a']); c.fillRect(x, 0, 14, T);
          c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x + 3, 0, 3, T);
        }
        c.fillStyle = '#d6a744'; c.fillRect(0, 0, W, 8);
        for (let x = 0; x < W; x += 24) { c.beginPath(); c.arc(x + 12, 8, 12, 0, Math.PI); c.fillStyle = '#b52a3c'; c.fill(); c.strokeStyle = '#d6a744'; c.lineWidth = 2; c.stroke(); }
        c.fillStyle = '#d6a744'; c.fillRect(T, T - 8, W - 2 * T, 8);
        for (let x = T + 4; x < W - T; x += 10) D.line(c, [x, T - 8, x, T - 2], '#f2d27a', 2);
      },
    },
    around: {
      // A fun park all round: along the top a green fence with tall trees and strings of little flags; hedges
      // and trees on the sides and at the bottom.
      teddy_park(c, room, W, H, T) {
        c.fillStyle = D.grad(c, 0, T, ['#a9dcf2', '#d4eef8']); c.fillRect(0, 0, W, T);
        const r = rng(room.floor.length * 7 + 3);
        for (let x = 20; x < W; x += 90 + r() * 40) tree(c, x, 22 + r() * 10, 24 + r() * 8, Math.floor(x));
        c.fillStyle = '#4f9a5a'; c.fillRect(0, T - 22, W, 22);
        for (let x = 0; x < W; x += 12) D.line(c, [x, T - 22, x, T - 2], '#3f7d45', 2);
        D.line(c, [0, T - 20, W, T - 20], '#2f6b3a', 3); D.line(c, [0, T - 6, W, T - 6], '#2f6b3a', 3);
        for (let x = 0; x < W; x += 260) bunting(c, x, 6, x + 260, 6, 8, 12);
        hedge(c, 0, T, T, H - T, 11); hedge(c, W - T, T, T, H - T, 12); hedge(c, 0, H - T, W, T, 13);
        for (const [x, y] of [[T / 2, 2.5 * T], [W - T / 2, 6 * T], [4 * T, H - T / 2], [15 * T, H - T / 2]]) tree(c, x, y, 26, Math.floor(x + y));
      },
      // Outside the park gate: the park's iron railings and its trees along the top and the sides, the pavement
      // and the street with motorbikes at the bottom.
      teddy_street(c, room, W, H, T) {
        c.fillStyle = '#7fbf5f'; c.fillRect(0, 0, W, T); c.fillRect(0, T, T, H - T); c.fillRect(W - T, T, T, H - T);
        const r = rng(77);
        for (let x = 10; x < W; x += 70 + r() * 30) tree(c, x, 20 + r() * 8, 22 + r() * 6, Math.floor(x) + 1);
        for (let y = T + 30; y < H - T; y += 80) { tree(c, T / 2, y, 22, y); tree(c, W - T / 2, y + 30, 22, y + 5); }
        // the iron railings
        const rail = (x0, y0, x1, y1) => { D.line(c, [x0, y0, x1, y1], '#2f343c', 3); };
        rail(0, T - 6, W, T - 6); rail(0, T - 26, W, T - 26);
        for (let x = 6; x < W; x += 14) { D.line(c, [x, T - 30, x, T - 2], '#2f343c', 2.5); D.poly(c, [x - 3, T - 30, x + 3, T - 30, x, T - 36], '#2f343c'); }
        rail(T - 6, T, T - 6, H - T); rail(W - T + 6, T, W - T + 6, H - T);
        for (let y = T + 6; y < H - T; y += 14) { D.line(c, [T - 14, y, T + 2, y], '#2f343c', 2); D.line(c, [W - T - 2, y, W - T + 14, y], '#2f343c', 2); }
        // the pavement and the street
        c.fillStyle = '#c9c2b2'; c.fillRect(0, H - T, W, 22);
        for (let x = 0; x < W; x += 30) D.line(c, [x, H - T, x, H - T + 22], 'rgba(0,0,0,.12)', 1.5);
        c.fillStyle = '#55585e'; c.fillRect(0, H - T + 22, W, T - 22);
        for (let x = 20; x < W; x += 100) { c.fillStyle = '#f2f2ea'; c.fillRect(x, H - 18, 50, 4); }
        const bike = (x, y, col) => {
          D.circle(c, x - 16, y + 4, 7, '#222'); D.circle(c, x + 16, y + 4, 7, '#222');
          D.poly(c, [x - 18, y - 2, x + 6, y - 7, x + 18, y - 2, x + 9, y + 4, x - 11, y + 4], col, D.shade(col, -0.35), 1.2);
          D.rr(c, x - 12, y - 11, 18, 5, 2, '#2b2b2b'); D.line(c, [x + 13, y - 4, x + 17, y - 14], '#555', 2.5);
        };
        bike(8 * T, H - 22, '#3f7fd6'); bike(14.5 * T, H - 20, '#d64545');
      },
    },
  });
})();
