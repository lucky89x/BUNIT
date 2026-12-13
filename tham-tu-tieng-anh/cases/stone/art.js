// Case "The Stone in the Glass Case" — the pictures of its clues (notebook, map, newspaper, challenges), the
// furniture of the museum and the looks of its four rooms: the hall, the Ha Long Bay Room, the dark Phong Nha
// Cave Room with its mirror wall, and the Sand Dunes and Waterfall Room.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const A = TT.art, D = A.draw;
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  const txt = (x, y, s, size, fill, extra) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" font-family="Arial" ${extra || ''}>${s}</text>`;

  // ---- small pieces of the clue pictures -------------------------------------------------------------
  // A folded paper crane with a word on its wing (white paper, blue ink, as every crane of the season).
  const crane = (x, y, k, word) => `<path d="M${x - 30 * k} ${y + 8 * k} L${x - 4 * k} ${y - 30 * k} L${x + 8 * k} ${y + 4 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 8 * k} ${y + 6 * k} L${x + 26 * k} ${y - 26 * k} L${x + 22 * k} ${y + 8 * k} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x + 22 * k} ${y + 8 * k} L${x - 4 * k} ${y + 22 * k} Z" fill="#dfe4ea" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x + 22 * k} ${y + 8 * k} L${x + 42 * k} ${y - 16 * k} L${x + 34 * k} ${y + 10 * k} Z M${x + 42 * k} ${y - 16 * k} L${x + 52 * k} ${y - 10 * k} L${x + 42 * k} ${y - 9 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x - 50 * k} ${y - 8 * k} L${x - 26 * k} ${y} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <text x="${x - 9 * k}" y="${y - 2 * k}" font-size="${9 * k}" text-anchor="middle" fill="#2f5fb0" font-weight="700" font-family="Arial" transform="rotate(-52 ${x - 9 * k} ${y - 2 * k})">${word}</text>`;
  // The green stone; line: the white line like a little boat that only the real stone has.
  const gem = (x, y, k, line) => `<ellipse cx="${x}" cy="${y}" rx="${16 * k}" ry="${11 * k}" fill="#2f9a5e" stroke="#1b5e38" stroke-width="1.5"/>
    <ellipse cx="${x - 5 * k}" cy="${y - 4 * k}" rx="${6 * k}" ry="${3 * k}" fill="rgba(255,255,255,.35)"/>
    ${line ? `<path d="M${x - 9 * k} ${y + 1 * k} Q${x} ${y + 6 * k} ${x + 9 * k} ${y + 1 * k} M${x - 1 * k} ${y + 2 * k} V${y - 6 * k} L${x + 5 * k} ${y + 1 * k}" stroke="#fff" stroke-width="${1.8 * k}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ''}`;
  const shell = (x, y, k, col) => `<path d="M${x - 6 * k} ${y} Q${x} ${y - 10 * k} ${x + 6 * k} ${y} Z" fill="${col}" stroke="#a07a5a" stroke-width="1"/>
    <path d="M${x} ${y} L${x - 3 * k} ${y - 6 * k} M${x} ${y} L${x} ${y - 7 * k} M${x} ${y} L${x + 3 * k} ${y - 6 * k}" stroke="#a07a5a" stroke-width="0.8"/>`;
  // The glass case on its wooden stand, seen from the front; inside: red cloth, a stone, six shells, sand.
  const glassCase = (stone) => `<rect x="34" y="78" width="92" height="42" fill="#8a5a36" stroke="#5a3a20" stroke-width="2"/><rect x="30" y="72" width="100" height="10" rx="2" fill="#a8754a" stroke="#5a3a20" stroke-width="1.5"/>
    <rect x="38" y="18" width="84" height="56" fill="rgba(200,235,245,.55)" stroke="#5f7f8c" stroke-width="2"/>
    <rect x="42" y="58" width="76" height="14" fill="#b0303a" stroke="#7a1a22" stroke-width="1"/>
    <ellipse cx="102" cy="60" rx="12" ry="3.5" fill="#f4ecd8"/>
    ${shell(50, 62, 1, '#f6d8c8')}${shell(60, 64, 0.9, '#f3e3cf')}${shell(110, 66, 0.9, '#f6d8c8')}${shell(118, 63, 0.8, '#f3e3cf')}${shell(46, 69, 0.8, '#f3e3cf')}${shell(114, 70, 0.8, '#f6d8c8')}
    ${stone}
    <path d="M44 22 L60 22 L46 46 Z" fill="rgba(255,255,255,.45)"/><path d="M112 24 L118 24 L106 44 L102 44 Z" fill="rgba(255,255,255,.35)"/>
    <rect x="36" y="12" width="88" height="8" rx="2" fill="#a8754a" stroke="#5a3a20" stroke-width="1.5"/>`;
  // The clock without numbers: twelve marks, the one at 12 the biggest; hands at h hours and m minutes.
  const clockFace = (cx, cy, r, h, m) => {
    const at = (deg, len) => [cx + len * Math.sin(deg * Math.PI / 180), cy - len * Math.cos(deg * Math.PI / 180)];
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f6efdc" stroke="#5a3a20" stroke-width="2"/>`;
    for (let i = 0; i < 12; i++) {
      const [x0, y0] = at(i * 30, r * (i === 0 ? 0.62 : 0.78)), [x1, y1] = at(i * 30, r * 0.92);
      s += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="#2a2420" stroke-width="${i === 0 ? 2.6 : 1.1}" stroke-linecap="round"/>`;
    }
    const [hx, hy] = at((h % 12) * 30 + m * 0.5, r * 0.5), [mx, my] = at(m * 6, r * 0.8);
    s += `<path d="M${cx} ${cy} L${hx.toFixed(1)} ${hy.toFixed(1)}" stroke="#1d1a17" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M${cx} ${cy} L${mx.toFixed(1)} ${my.toFixed(1)}" stroke="#1d1a17" stroke-width="1.5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="1.6" fill="#1d1a17"/>`;
    return s;
  };
  // Binh's photo as things really are, in the Cave Room at 11:45: the standing clock (a quarter to twelve), the
  // PHONG NHA CAVE sign, and Binh with his name badge, holding up his phone. Inside the box (16, 16)–(144, 104).
  // Seen in the mirror wall (st_selfie), the whole picture is turned left to right: the letters are backwards
  // and the clock without numbers looks like 12:15.
  const realScene = `<rect x="16" y="16" width="128" height="88" fill="#3d3a4a"/>
    <path d="M16 16 H144 V26 L136 40 L130 26 L120 34 L112 24 L100 44 L92 26 L80 36 L70 24 L60 38 L50 26 L40 34 L30 24 L22 36 L16 26 Z" fill="#2c2937"/>
    <ellipse cx="60" cy="70" rx="40" ry="26" fill="rgba(110,90,190,.25)"/><ellipse cx="120" cy="60" rx="22" ry="30" fill="rgba(70,140,200,.18)"/>
    <rect x="16" y="94" width="128" height="10" fill="#4a4550"/>
    <rect x="26" y="26" width="26" height="74" rx="2" fill="#7a4a2a" stroke="#3e2412" stroke-width="1.5"/><path d="M24 28 L39 18 L54 28 Z" fill="#6a3e22" stroke="#3e2412" stroke-width="1.2"/>
    ${clockFace(39, 42, 11, 11, 45)}
    <rect x="31" y="58" width="16" height="32" rx="2" fill="#4a2c16"/><path d="M39 60 V80" stroke="#d6b04a" stroke-width="1.2"/><circle cx="39" cy="82" r="4" fill="#d6b04a"/>
    <path d="M58 84 V100 M80 84 V100" stroke="#6b4a2f" stroke-width="2.5"/><rect x="54" y="74" width="30" height="16" rx="2" fill="#efe6cc" stroke="#6b4a2f" stroke-width="1.2"/>
    ${txt(69, 81, 'PHONG NHA', 5, '#3a2a1a', 'font-weight="700"')}${txt(69, 88.5, 'CAVE', 7, '#3a2a1a', 'font-weight="900"')}
    <path d="M86 104 Q88 64 104 62 Q120 64 122 104 Z" fill="#f2efe6" stroke="#8a8478" stroke-width="1.2"/>
    <path d="M98 63 L104 72 L110 63" fill="none" stroke="#8a8478" stroke-width="1"/>
    <rect x="108" y="76" width="13" height="7" rx="1" fill="#fff" stroke="#2f8f8a" stroke-width="1.2"/>${txt(114.5, 81.6, 'BINH', 4.6, '#1f5f5a', 'font-weight="900"')}
    <path d="M90 74 Q84 60 88 48" stroke="#ecbf95" stroke-width="6" fill="none" stroke-linecap="round"/>
    <rect x="82" y="36" width="11" height="17" rx="2" fill="#262a33" stroke="#0e1014" stroke-width="1"/>
    <circle cx="104" cy="48" r="11" fill="#ecbf95" stroke="#7a5a3a" stroke-width="1"/><path d="M93 46 Q94 34 104 34 Q115 34 115 46 Q110 40 104 41 Q98 40 93 46 Z" fill="#221a14"/>
    <circle cx="100" cy="49" r="3" fill="none" stroke="#222" stroke-width="1.1"/><circle cx="108.5" cy="49" r="3" fill="none" stroke="#222" stroke-width="1.1"/><path d="M103 49 H105.5" stroke="#222" stroke-width="1"/>
    <path d="M101 54 Q104 56 107 54" stroke="#7a3a2a" stroke-width="1" fill="none"/>`;
  const phone = inner => `<rect width="160" height="120" fill="#e9e4da"/><rect x="6" y="8" width="148" height="104" rx="12" fill="#1c1f26" stroke="#000" stroke-width="1.5"/>
    ${inner}<circle cx="149" cy="60" r="2.4" fill="#3a3f4a"/>`;
  // The top of the model of Ha Long Bay: 21 islands in three rows of seven (20 grey, 1 green at the water's edge).
  const islandSpots = () => {
    const out = [];
    for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) out.push([26 + i * 18 + (r % 2 ? 9 : 0) + ((i * 7 + r * 3) % 5) - 2, 30 + r * 24 + ((i * 3 + r) % 4) * 2]);
    return out;
  };
  const island = (x, y, k, col) => `<path d="M${x - 7 * k} ${y + 4 * k} Q${x - 8 * k} ${y - 6 * k} ${x - 2 * k} ${y - 8 * k} Q${x + 6 * k} ${y - 9 * k} ${x + 7 * k} ${y - 1 * k} Q${x + 8 * k} ${y + 5 * k} ${x} ${y + 5 * k} Z" fill="${col}" stroke="rgba(30,40,40,.55)" stroke-width="1"/>
    <path d="M${x - 3 * k} ${y - 5 * k} Q${x} ${y - 7 * k} ${x + 3 * k} ${y - 5 * k}" stroke="rgba(255,255,255,.35)" stroke-width="1.2" fill="none"/>`;
  const greys = ['#8f9a90', '#7f8a82', '#97a39a', '#86918a'];

  const spots = islandSpots();
  Object.assign(TT.art.clues, {
    // The stone in the glass case: green, but no white line; its sticker MUSEUM SHOP turned up next to it.
    st_fake: svg(`<rect width="160" height="120" fill="#bfe0e0"/>${glassCase(gem(80, 52, 0.95, false))}
      <g transform="rotate(-12 96 40)"><rect x="82" y="32" width="34" height="11" rx="2" fill="#fffbe8" stroke="#b08a3a" stroke-width="1"/>${txt(99, 39.5, 'MUSEUM SHOP', 4.6, '#7a4a10', 'font-weight="900"')}</g>
      <path d="M92 44 L86 50" stroke="#b08a3a" stroke-width="0.8" stroke-dasharray="1.5 1.5"/>`),
    // The white crane with SHOPS in blue, on the wave tiles next to the foot of the wooden stand.
    st_crane: svg(`<rect width="160" height="120" fill="#7cc8c4"/>${[0, 1, 2, 3, 4].map(i => `<path d="M0 ${16 + i * 24} q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="rgba(255,255,255,.55)" stroke-width="1.6" fill="none"/>`).join('')}
      <rect x="104" y="0" width="56" height="120" fill="#8a5a36" stroke="#5a3a20" stroke-width="2"/><rect x="100" y="96" width="60" height="24" fill="#6e4426"/><path d="M104 0 V96" stroke="#a8754a" stroke-width="3"/>
      ${crane(58, 70, 1.1, 'SHOPS')}`),
    // Nam's photo, 12:10: the real stone with its white line in the case, Mr. Hung (cap, moustache) next to it.
    st_namphoto: svg(`<rect x="4" y="4" width="152" height="112" rx="3" fill="#fff" stroke="#b9b2a0" stroke-width="2"/>
      <g transform="translate(10 10) scale(0.75)"><rect width="160" height="120" fill="#bfe0e0"/>${glassCase(gem(80, 54, 0.95, true))}</g>
      <path d="M118 102 V62 Q130 54 142 62 V102 Z" fill="#5b7290" stroke="#34465c" stroke-width="1.2"/>
      <circle cx="130" cy="48" r="9" fill="#d4a072" stroke="#7a5a3a" stroke-width="1"/><path d="M120 44 Q130 34 140 44 Z" fill="#3b4f6b"/><rect x="118" y="42" width="24" height="3.5" rx="1.5" fill="#2c3b52"/>
      <path d="M125 52 Q130 55 135 52" stroke="#2a2420" stroke-width="2" fill="none"/><circle cx="127" cy="47" r="1" fill="#222"/><circle cx="133" cy="47" r="1" fill="#222"/>
      <rect x="112" y="90" width="38" height="12" rx="2" fill="rgba(0,0,0,.55)"/>${txt(131, 99, '12:10', 8.5, '#ffd84a', 'font-weight="700" font-family="Courier New"')}
      ${txt(46, 112, 'Nam’s camera', 7, '#777')}`),
    // Ms. Hien's shop book open on the desk, the note STAFF clipped next to the line of 10:50.
    st_book: svg(`<rect width="160" height="120" fill="#2f8f8a"/><path d="M10 20 Q45 12 80 20 Q115 12 150 20 V108 Q115 100 80 108 Q45 100 10 108 Z" fill="#fffdf4" stroke="#8a7a5a" stroke-width="1.5"/><path d="M80 20 V108" stroke="#c9bf9f" stroke-width="2"/>
      ${txt(45, 30, 'FRIDAY', 7, '#2f5f5a', 'font-weight="900"')}${txt(115, 30, 'MUSEUM SHOP', 6.5, '#2f5f5a', 'font-weight="900"')}
      ${[['8:00', 'copy stones', '10'], ['10:30', 'tickets', '62'], ['10:50', 'copy stone', '1'], ['12:12', 'postcards', '14'], ['12:25', 'ticket', '1']].map(([t, w, n], i) => `<text x="16" y="${44 + i * 13}" font-size="6" fill="#333" font-family="Arial">${t}</text><text x="34" y="${44 + i * 13}" font-size="6" fill="#333" font-family="Arial">${w}</text><text x="74" y="${44 + i * 13}" font-size="6" fill="#333" font-family="Arial" text-anchor="end">${n}</text>`).join('')}
      <path d="M14 ${46 + 2 * 13 - 8} H76" stroke="#e8c33a" stroke-width="7" opacity=".35"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M88 ${42 + i * 13} H142" stroke="#c9c2ad" stroke-width="1"/>`).join('')}
      <g transform="rotate(8 118 72)"><rect x="98" y="58" width="40" height="26" fill="#fff7a8" stroke="#b9a640" stroke-width="1"/>${txt(118, 75, 'STAFF', 10, '#2f5fb0', 'font-weight="900"')}<rect x="114" y="54" width="8" height="10" rx="1" fill="#9aa3ad" stroke="#5f666c" stroke-width="1"/></g>`),
    // Binh's photo on Ms. Mai's phone: taken in the mirror wall, so everything is turned left to right.
    st_selfie: svg(phone(`<g transform="translate(160 0) scale(-1 1)">${realScene}</g>`)),
    // Binh's name badge on the wave tiles, under the legs of the guard's wooden chair; its pin is broken.
    st_badge: svg(`<rect width="160" height="120" fill="#7cc8c4"/>${[0, 1, 2, 3, 4].map(i => `<path d="M0 ${12 + i * 26} q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="rgba(255,255,255,.55)" stroke-width="1.6" fill="none"/>`).join('')}
      <rect x="14" y="0" width="12" height="70" fill="#8a5a36" stroke="#5a3a20" stroke-width="1.5"/><rect x="134" y="0" width="12" height="70" fill="#8a5a36" stroke="#5a3a20" stroke-width="1.5"/><rect x="6" y="0" width="148" height="16" fill="#a8754a" stroke="#5a3a20" stroke-width="1.5"/>
      <ellipse cx="80" cy="86" rx="46" ry="8" fill="rgba(0,0,0,.18)"/>
      <g transform="rotate(-6 80 72)"><rect x="40" y="56" width="80" height="30" rx="4" fill="#fff" stroke="#2f8f8a" stroke-width="3"/><rect x="40" y="56" width="80" height="8" rx="3" fill="#2f8f8a"/>
      ${txt(80, 76, 'BINH', 12, '#1f5f5a', 'font-weight="900"')}${txt(80, 83.5, 'GUIDE', 6, '#1f5f5a', 'font-weight="700"')}</g>
      <path d="M120 92 L128 96" stroke="#9aa3ad" stroke-width="2.5" stroke-linecap="round"/><path d="M131 98 L138 99" stroke="#9aa3ad" stroke-width="2.5" stroke-linecap="round"/>`),
    // What Phong sees in the mirror wall: Binh's photo turned back, so it reads right: BINH, PHONG NHA CAVE, and
    // the clock says a quarter to twelve. A silver mirror frame and a small yellow lamp in the corner.
    st_backwards: svg(`<rect width="160" height="120" fill="#2c2937"/><rect x="4" y="4" width="152" height="112" rx="6" fill="#c9ced6" stroke="#7d848f" stroke-width="2"/>
      <rect x="10" y="10" width="140" height="100" rx="3" fill="#9aa3ad"/>${realScene}
      <path d="M20 20 L44 20 L20 52 Z" fill="rgba(255,255,255,.18)"/>
      <circle cx="146" cy="14" r="7" fill="#ffd84a" stroke="#a8851c" stroke-width="1.2"/><circle cx="146" cy="14" r="11" fill="rgba(255,216,74,.25)"/>`),
    // The real stone with its white line, between the small grey islands of the model.
    st_real: svg(`<rect width="160" height="120" fill="#3f8fc0"/>${[0, 1, 2, 3].map(i => `<path d="M0 ${20 + i * 28} q12 -5 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke="rgba(255,255,255,.35)" stroke-width="1.4" fill="none"/>`).join('')}
      ${island(28, 30, 2.2, greys[0])}${island(130, 26, 2, greys[1])}${island(36, 96, 2, greys[2])}${island(128, 96, 2.3, greys[3])}${island(84, 26, 1.4, greys[1])}
      ${gem(82, 66, 1.6, true)}`),
    // The model seen from above, for counting: exactly 21 islands (20 grey, one green at the water's edge).
    st_islands: svg(`<rect width="160" height="120" fill="#a8754a"/><rect x="6" y="6" width="148" height="108" rx="4" fill="#3f8fc0" stroke="#5a3a20" stroke-width="2"/>
      ${spots.map(([x, y], i) => island(x, y, 1, i === 13 ? '#3d9a62' : greys[i % 4])).join('')}
      <rect x="10" y="98" width="46" height="12" rx="2" fill="#fffdf4" stroke="#6b4a2f" stroke-width="1"/>${txt(33, 106.5, '20 islands', 7, '#3a2a1a', 'font-weight="700"')}`),
  });

  // ---- furniture of its own -----------------------------------------------------------------------
  // A piece seen slightly from above: a top face lifted by z, the front face below it.
  const block = (c, x, y, w, h, z, col, r) => {
    const edge = D.shade(col, -0.36);
    D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
    D.rr(c, x, y - z + h * 0.5, w, h * 0.5 + z, r || 4, D.grad(c, y + h - z, y + h, [D.shade(col, -0.15), D.shade(col, -0.3)]), edge, 1.5);
    D.rr(c, x, y - z, w, h, r || 4, D.grad(c, y - z, y - z + h, [D.shade(col, 0.07), col, D.shade(col, -0.05)]), edge, 1.5);
    D.line(c, [x + 4, y - z + 2.5, x + w - 4, y - z + 2.5], 'rgba(255,255,255,.4)', 2);
  };
  const smallGem = (c, x, y, s, line) => {
    D.ell(c, x, y, 7 * s, 5 * s, '#2f9a5e', '#1b5e38', 1.2); D.ell(c, x - 2 * s, y - 2 * s, 2.6 * s, 1.4 * s, 'rgba(255,255,255,.45)');
    if (line) D.line(c, [x - 4 * s, y + 1 * s, x, y + 2.5 * s, x + 4 * s, y + 1 * s], '#fff', 1.2);
  };
  const islandC = (c, x, y, s, col) => {
    D.ell(c, x, y + 3 * s, 8 * s, 3 * s, 'rgba(255,255,255,.35)');
    D.poly(c, [x - 7 * s, y + 3 * s, x - 6 * s, y - 6 * s, x - 1 * s, y - 11 * s, x + 5 * s, y - 8 * s, x + 7 * s, y + 3 * s], col, 'rgba(30,40,40,.5)', 1);
    D.line(c, [x - 3 * s, y - 7 * s, x, y - 9 * s], 'rgba(255,255,255,.35)', 1.2);
  };
  const tinyCrane = (c, x, y) => {             // the paper crane at the foot of the glass case; (x, y) its bottom
    D.poly(c, [x - 9, y, x - 2, y - 10, x + 2, y - 1], '#fff', '#8a8f98', 1);
    D.poly(c, [x - 3, y - 1, x + 7, y - 9, x + 6, y], '#eef1f5', '#8a8f98', 1);
    D.poly(c, [x + 6, y, x + 12, y - 7, x + 10, y + 1], '#fff', '#8a8f98', 1);
    D.poly(c, [x - 9, y, x - 14, y - 4, x - 8, y - 2], '#eef1f5', '#8a8f98', 1);
  };
  const rngOf = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  // The top of the model: 20 grey islands in three rows; stone: the real stone, a green "island" near the edge.
  const islandModel = (c, x, y, w, h, stone) => {
    const z = 22;
    D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 9);
    D.rr(c, x, y - z + h * 0.5, w, h * 0.5 + z, 4, D.grad(c, y + h - z, y + h, ['#8a5a36', '#6b4422']), '#4a2e16', 1.5);
    D.rr(c, x, y - z, w, h, 4, '#7a4e2c', '#4a2e16', 1.5);
    D.rr(c, x + 7, y - z + 6, w - 14, h - 12, 3, D.grad(c, y - z, y - z + h, ['#5aa8d4', '#3f8fc0']));
    for (let i = 0; i < 4; i++) D.line(c, [x + 14 + i * 60, y - z + 16 + (i % 2) * 40, x + 40 + i * 60, y - z + 16 + (i % 2) * 40], 'rgba(255,255,255,.35)', 1.5);
    const r = rngOf(29), list = [];
    for (let i = 0; i < 20; i++) list.push([x + 18 + (i % 7) * ((w - 36) / 6) + (r() - 0.5) * 14, y - z + 22 + Math.floor(i / 7) * 26 + (r() - 0.5) * 8]);
    list.sort((a, b) => a[1] - b[1]).forEach(([ix, iy], i) => islandC(c, ix, iy, 1, ['#8f9a90', '#7f8a82', '#97a39a', '#86918a'][i % 4]));
    if (stone) islandC(c, x + 231, y - z + 38, 0.95, '#5f9a76');
    D.rr(c, x + 10, y + h - z + 6, 44, 12, 2, '#fffdf4', '#6b4a2f', 1);
    D.text(c, '20 islands', x + 32, y + h - z + 12, 8, '#3a2a1a', 'center', true);
  };

  A.addProps({
    // The big board of museum rules on the wall of the hall (a thing, st_rules).
    stone_rules(c, x, y, w, h) {
      D.rr(c, x, y - 4, w, h + 4, 4, '#2f5a46', '#1c3a2c', 2);
      D.rr(c, x + 5, y + 1, w - 10, h - 6, 2, '#fbf6e6');
      D.text(c, 'MUSEUM RULES', x + w / 2, y + 9, 11, '#7a2a22', 'center', true);
      for (let i = 0; i < 4; i++) {
        const ly = y + 20 + i * 7, col = i === 0 ? '#3f9a5a' : '#c94a3a';
        D.circle(c, x + 14, ly, 2.6, col);
        D.line(c, [x + 21, ly, x + w - 16 - (i * 13) % 30, ly], '#8a8478', 2);
      }
    },
    // The map of the museum: four rooms round the hall (flat, on the wall).
    stone_map(c, x, y, w, h) {
      D.rr(c, x, y - 4, w, h + 4, 4, '#8a6a3a', '#5a4020', 2);
      D.rr(c, x + 5, y + 1, w - 10, h - 6, 2, '#fffdf4');
      D.text(c, 'MAP', x + w / 2, y + 8, 9, '#3a2a1a', 'center', true);
      const cx = x + w / 2, cy = y + 28;
      D.rr(c, cx - 14, cy - 8, 28, 16, 2, '#e8dcc0', '#6b4a2f', 1);
      D.rr(c, cx - 40, cy - 8, 24, 16, 2, '#6a6478', '#3a3442', 1);
      D.rr(c, cx + 16, cy - 8, 24, 16, 2, '#7cc8c4', '#2f6f6a', 1);
      D.rr(c, cx - 12, cy - 22, 24, 12, 2, '#e9b764', '#8a5a20', 1);
      D.circle(c, cx, cy + 4, 2.5, '#d64545');
    },
    // Ms. Hien's desk for tickets and the shop: a tray of nine green copy stones, postcards, the open book, the sign.
    stone_desk(c, x, y, w, h) {
      block(c, x, y, w, h, 40, '#2f8f8a', 4);
      D.rr(c, x - 2, y - 44, w + 4, 10, 3, '#c99a62', '#6b4a2f', 1.5);
      D.rr(c, x + 10, y - 22, w - 20, 16, 2, 'rgba(255,255,255,.12)');
      // the sign on two poles
      D.line(c, [x + w / 2 - 50, y - 44, x + w / 2 - 50, y - 92], '#5a4020', 3); D.line(c, [x + w / 2 + 50, y - 44, x + w / 2 + 50, y - 92], '#5a4020', 3);
      D.rr(c, x + w / 2 - 66, y - 110, 132, 22, 5, '#fffdf4', '#1f5f5a', 2);
      D.text(c, 'TICKETS · SHOP', x + w / 2, y - 99, 12, '#1f5f5a', 'center', true);
      // the tray of copy stones
      D.rr(c, x + 10, y - 56, 54, 16, 3, '#e8dcc0', '#8a7a5a', 1);
      for (let i = 0; i < 9; i++) smallGem(c, x + 17 + (i % 5) * 10 + (i >= 5 ? 5 : 0), y - 51 + (i >= 5 ? 6 : 0), 0.7);
      // the postcard rack
      D.rr(c, x + w - 60, y - 74, 40, 32, 2, '#c99a62', '#6b4a2f', 1);
      ['#3f8fc0', '#e9b764', '#4aa052', '#6a6478', '#7cc8c4', '#d6332f'].forEach((col, i) => D.rr(c, x + w - 56 + (i % 3) * 12, y - 70 + Math.floor(i / 3) * 14, 10, 12, 1, col, '#fff', 1));
      // the open book
      D.poly(c, [x + 76, y - 54, x + 98, y - 58, x + 120, y - 54, x + 120, y - 42, x + 98, y - 46, x + 76, y - 42], '#fffdf4', '#8a7a5a', 1);
      D.line(c, [x + 98, y - 58, x + 98, y - 46], '#c9bf9f', 1.2);
      for (let i = 0; i < 3; i++) { D.line(c, [x + 80, y - 52 + i * 3, x + 94, y - 53 + i * 3], '#999', 0.8); D.line(c, [x + 102, y - 53 + i * 3, x + 116, y - 52 + i * 3], '#999', 0.8); }
    },
    // The glass front door, the only way in and out, and its mat: WAY OUT (flat, against the bottom wall).
    stone_frontdoor(c, x, y, w, h) {
      D.rr(c, x + 14, y + 2, w - 28, h - 4, 4, '#5a4636', '#3a2a1e', 1.5);
      D.text(c, 'WAY OUT', x + w / 2 - 12, y + h / 2, 12, '#f2e6c8', 'center', true);
      D.poly(c, [x + w / 2 + 36, y + 8, x + w / 2 + 46, y + 8, x + w / 2 + 46, y + h - 16, x + w / 2 + 52, y + h - 16, x + w / 2 + 41, y + h - 6, x + w / 2 + 30, y + h - 16, x + w / 2 + 36, y + h - 16], '#f2c94c');
      D.rr(c, x, y + h - 2, w, 12, 2, 'rgba(190,230,245,.8)', '#6a7f8c', 2);
      D.line(c, [x + w / 2, y + h - 2, x + w / 2, y + h + 10], '#6a7f8c', 2);
    },
    // The glass case on its wooden stand: red cloth, the green stone, six shells, white sand, a card on top.
    // A thing (st_case). The paper crane at its left foot is a thing of its own (stone_crane, st_cranething), so it
    // can go once it is in the notebook.
    stone_case(c, x, y, w, h) {
      const cx = x + w / 2;
      D.shadow(c, cx, y + h - 2, w / 2 + 4, 9);
      // the stand
      D.rr(c, x + 10, y - 24, w - 20, h + 18, 3, D.grad(c, y - 24, y + h, ['#9a6a40', '#7a4e2c']), '#4a2e16', 1.5);
      D.rr(c, x + 6, y - 36, w - 12, 14, 3, '#b07e50', '#4a2e16', 1.5);
      D.line(c, [x + 18, y - 14, x + 18, y + h - 10], 'rgba(255,255,255,.15)', 3);
      // the glass box
      D.rr(c, x + 12, y - 88, w - 24, 54, 2, 'rgba(205,238,248,.45)', '#5f7f8c', 2);
      D.rr(c, x + 15, y - 48, w - 30, 12, 1, '#b0303a', '#7a1a22', 1);
      D.ell(c, cx + 22, y - 44, 9, 3, '#f4ecd8');
      for (const [sx, sy] of [[-30, -41], [-22, -39], [-34, -37], [26, -38], [32, -41], [18, -37]]) {
        c.beginPath(); c.arc(cx + sx, y + sy, 3.2, Math.PI, 0); c.closePath(); c.fillStyle = '#f6d8c8'; c.fill(); c.strokeStyle = '#a07a5a'; c.lineWidth = 0.8; c.stroke();
      }
      smallGem(c, cx, y - 49, 1.15, false);
      D.poly(c, [x + 16, y - 84, x + 28, y - 84, x + 18, y - 64], 'rgba(255,255,255,.5)');
      D.rr(c, x + 10, y - 94, w - 20, 8, 2, '#b07e50', '#4a2e16', 1.5);
      D.rr(c, cx - 12, y - 102, 24, 9, 1, '#fffdf4', '#8a7a5a', 1);
    },
    // The little white paper crane on the floor, at the left foot of the glass case (a thing, st_cranething).
    stone_crane(c, x, y, w, h) {
      D.ell(c, x + w / 2 + 1, y + h - 3, 11, 3, 'rgba(0,0,0,.15)');
      tinyCrane(c, x + w / 2, y + h - 3);
    },
    // The guard's wooden chair, right of the glass case (a thing, st_chair).
    stone_chair(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 3, 6);
      for (const lx of [x + 4, x + w - 9]) D.rr(c, lx, y + h - 20, 5, 20, 2, '#6b4422');
      D.rr(c, x + 1, y - 2, w - 2, h - 12, 4, D.grad(c, y - 2, y + h, ['#b07e50', '#8a5a36']), '#4a2e16', 1.5);
      D.rr(c, x + 3, y - 36, w - 6, 8, 3, '#a06c40', '#4a2e16', 1.2);
      for (const lx of [x + 6, x + w - 11]) D.rr(c, lx, y - 30, 5, 30, 2, '#8a5a36', '#4a2e16', 1);
      D.line(c, [x + 8, y - 34, x + w - 8, y - 34], 'rgba(255,255,255,.3)', 1.5);
    },
    // The model of Ha Long Bay on a low table: blue water, 20 small grey islands and, after 12:15, one a little
    // green (the real stone hides there): 21 in all, as in the clue picture st_islands; a small card: 20 islands.
    // A thing (st_model).
    stone_model(c, x, y, w, h) { islandModel(c, x, y, w, h, true); },
    // A model junk with brown sails on a small stand, in a corner of the Ha Long Bay Room.
    stone_junk(c, x, y, w, h) {
      block(c, x + 8, y + 6, w - 16, h - 12, 24, '#7a4e2c', 3);
      const cx = x + w / 2, by = y - 22;
      D.poly(c, [cx - 34, by - 6, cx + 34, by - 6, cx + 26, by + 6, cx - 28, by + 6], '#6b3a1a', '#3e2010', 1.5);
      for (const [dx, hh, ww] of [[-18, 34, 18], [4, 46, 22], [24, 28, 14]]) {
        D.line(c, [cx + dx, by - 6, cx + dx, by - 8 - hh], '#3e2010', 2);
        D.poly(c, [cx + dx + 1, by - 10 - hh, cx + dx + ww, by - 6 - hh, cx + dx + ww - 2, by - 12, cx + dx + 1, by - 10], '#b8652e', '#6b3a1a', 1.2);
        for (let k = 1; k < 4; k++) D.line(c, [cx + dx + 1, by - 10 - hh + k * hh / 4, cx + dx + ww - 1, by - 8 - hh + k * hh / 4], 'rgba(60,30,10,.5)', 1);
      }
    },
    // The big mirror wall of the Cave Room (flat, on the wall): it shows the dark cave again, and in the middle
    // the face of the standing clock that stands turned to it. A small plate: MIRROR WALL. A thing (st_mirror).
    stone_mirror(c, x, y, w, h) {
      D.rr(c, x, y - 6, w, h + 8, 4, D.grad(c, y - 6, y + h, ['#e4e8ee', '#9aa3ad']), '#5f666c', 2);
      D.rr(c, x + 6, y, w - 12, h - 4, 2, D.grad(c, y, y + h, ['#5a5f78', '#3d4258']));
      for (let i = 0; i < 9; i++) { const sx = x + 20 + i * (w - 40) / 8; D.poly(c, [sx - 8, y, sx + 8, y, sx, y + 10 + (i % 3) * 4], 'rgba(30,30,44,.6)'); }
      const cx = x + w / 2, cy = y + h / 2 + 2;
      D.rr(c, cx - 12, cy - 14, 24, 40, 3, 'rgba(120,74,42,.85)');
      D.circle(c, cx, cy - 2, 9, '#efe6cc', '#3e2412', 1.2);
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; D.line(c, [cx + Math.sin(a) * (i ? 6 : 4.5), cy - 2 - Math.cos(a) * (i ? 6 : 4.5), cx + Math.sin(a) * 8, cy - 2 - Math.cos(a) * 8], '#2a2420', i ? 0.8 : 1.8); }
      // the face seen in the mirror at about 12:45, when the detective comes here: the long hand looks like it is at
      // the 3, the short hand a little left of the 12 (a mirror turns left and right)
      D.line(c, [cx, cy - 2, cx + 6, cy - 2], '#1d1a17', 1.2); D.line(c, [cx, cy - 2, cx - 2, cy - 6.6], '#1d1a17', 1.8);
      D.poly(c, [x + 30, y + 2, x + 60, y + 2, x + 30, y + 40], 'rgba(255,255,255,.14)');
      D.poly(c, [x + w - 90, y + 2, x + w - 70, y + 2, x + w - 110, y + h - 6, x + w - 130, y + h - 6], 'rgba(255,255,255,.1)');
      D.rr(c, x + w - 84, y + h - 16, 70, 13, 2, '#e4e8ee', '#5f666c', 1);
      D.text(c, 'MIRROR WALL', x + w - 49, y + h - 9.5, 8, '#2a2f38', 'center', true);
    },
    // The tall wooden standing clock, its face turned to the mirror wall: from here one sees its back (st_clock).
    stone_clock(c, x, y, w, h) {
      const cx = x + w / 2, top = y - 104, bw = 34;
      D.shadow(c, cx, y + h - 6, bw / 2 + 8, 7);
      D.rr(c, cx - bw / 2 - 3, y + h - 22, bw + 6, 14, 2, '#5a3418', '#2e1a0a', 1.5);
      D.rr(c, cx - bw / 2, top + 14, bw, y + h - 20 - top - 14, 2, D.grad(c, top, y + h, ['#8a5430', '#6a3e22']), '#2e1a0a', 1.5);
      D.poly(c, [cx - bw / 2 - 4, top + 16, cx, top, cx + bw / 2 + 4, top + 16], '#6a3e22', '#2e1a0a', 1.5);
      D.rr(c, cx - bw / 2 + 4, top + 22, bw - 8, 34, 2, null, 'rgba(30,15,5,.45)', 1.2);
      for (let i = 1; i < 3; i++) D.line(c, [cx - bw / 2 + 4 + i * (bw - 8) / 3, top + 62, cx - bw / 2 + 4 + i * (bw - 8) / 3, y + h - 26], 'rgba(30,15,5,.25)', 1.2);
      D.line(c, [cx - bw / 2 + 3, top + 16, cx - bw / 2 + 3, y + h - 24], 'rgba(255,220,170,.18)', 2);
      D.circle(c, cx, top + 39, 3, '#c9a23a', '#6a4a10', 1);
    },
    // A standing sign PHONG NHA CAVE, left of the clock.
    stone_cavesign(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 3, w / 2, 6);
      for (const px of [x + 12, x + w - 16]) D.rr(c, px, y - 22, 4, h + 18, 1, '#5a3a20');
      D.rr(c, x + 2, y - 36, w - 4, 26, 3, '#efe6cc', '#5a3a20', 1.5);
      D.text(c, 'PHONG NHA', x + w / 2, y - 29, 9, '#3a2a1a', 'center', true);
      D.text(c, 'CAVE', x + w / 2, y - 18, 11, '#3a2a1a', 'center', true);
    },
    // Rocks rising from the cave floor (stalagmites), grey-brown, wet and shiny on one side.
    stone_rocks(c, x, y, w, h, p) {
      D.shadow(c, x + w / 2, y + h - 3, w / 2 + 4, 8);
      const set = p && p.alt ? [[0.3, 46, 14], [0.62, 64, 18], [0.85, 30, 11]] : [[0.22, 38, 13], [0.48, 72, 20], [0.75, 52, 16], [0.92, 24, 9]];
      for (const [fx, hh, ww] of set) {
        const bx = x + w * fx, by = y + h - 6;
        D.poly(c, [bx - ww, by, bx - ww * 0.55, by - hh * 0.55, bx - ww * 0.15, by - hh, bx + ww * 0.25, by - hh * 0.8, bx + ww * 0.6, by - hh * 0.4, bx + ww, by], D.grad(c, by - hh, by, ['#8a8090', '#5a5262']), '#2e2a36', 1.5);
        D.line(c, [bx - ww * 0.3, by - hh * 0.75, bx - ww * 0.55, by - hh * 0.25], 'rgba(170,200,255,.35)', 2);
      }
    },
    // A low glass box of red sand from Mui Ne, shaped into small dunes; a card in front (a thing, st_sandbox).
    stone_sandbox(c, x, y, w, h) {
      const z = 30;
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 9);
      D.rr(c, x, y - z + h * 0.5, w, h * 0.5 + z, 3, D.grad(c, y + h - z, y + h, ['#8a5a36', '#6b4422']), '#4a2e16', 1.5);
      D.rr(c, x, y - z, w, h, 3, '#7a4e2c', '#4a2e16', 1.5);
      D.rr(c, x + 6, y - z + 5, w - 12, h - 10, 2, '#d9733e');
      for (let i = 0; i < 4; i++) {
        const dx = x + 20 + i * (w - 40) / 3, dy = y - z + 30 + (i % 2) * 22;
        c.beginPath(); c.moveTo(dx - 34, dy + 12); c.quadraticCurveTo(dx - 6, dy - 22, dx + 34, dy + 12); c.closePath();
        c.fillStyle = i % 2 ? '#e88a4e' : '#c9622e'; c.fill();
        D.line(c, [dx - 20, dy + 2, dx, dy - 8, dx + 18, dy + 4], 'rgba(255,230,190,.45)', 1.5);
      }
      D.rr(c, x + 6, y - z + 5, w - 12, h - 10, 2, 'rgba(220,240,250,.18)', 'rgba(255,255,255,.6)', 1.5);
      D.poly(c, [x + 14, y - z + 8, x + 40, y - z + 8, x + 18, y - z + h - 10], 'rgba(255,255,255,.22)');
      D.rr(c, x + w / 2 - 62, y + h - z + 4, 124, 16, 2, '#fffdf4', '#6b4a2f', 1);
      D.text(c, 'RED SAND FROM MUI NE', x + w / 2, y + h - z + 12, 9, '#7a2a10', 'center', true);
    },
    // The model of Ban Gioc Waterfall: green hills, grey rocks and white water falling in steps.
    stone_waterfall(c, x, y, w, h) {
      block(c, x, y, w, h, 20, '#6f7a70', 4);
      const top = y - 20;
      D.poly(c, [x + 6, top + 10, x + 30, top - 40, x + 70, top - 56, x + 110, top - 46, x + 150, top - 60, x + w - 6, top - 30, x + w - 6, top + 14, x + 6, top + 14], '#4aa052', '#2f7d3d', 1.5);
      D.poly(c, [x + 20, top + 10, x + 50, top - 20, x + 90, top - 26, x + 130, top - 22, x + w - 20, top - 8, x + w - 16, top + 14, x + 20, top + 14], '#7f8a82', '#4a524c', 1.2);
      for (const [fx, fw] of [[0.3, 22], [0.52, 28], [0.74, 20]]) {
        const fxp = x + w * fx;
        D.rr(c, fxp - fw / 2, top - 30, fw, 44, 4, D.grad(c, top - 30, top + 14, ['#eaf6ff', '#a9d6f0']));
        for (let k = 0; k < 3; k++) D.line(c, [fxp - fw / 2 + 4 + k * (fw - 8) / 2, top - 26, fxp - fw / 2 + 4 + k * (fw - 8) / 2, top + 10], 'rgba(90,150,200,.45)', 1.2);
      }
      D.ell(c, x + w / 2, top + 20, w / 2 - 20, 10, '#7fbfe0', 'rgba(255,255,255,.6)', 1.5);
      for (let i = 0; i < 6; i++) D.circle(c, x + 30 + i * (w - 60) / 5, top + 16 + (i % 2) * 6, 3, 'rgba(255,255,255,.75)');
    },
    // In the film: the green stone, and Binh's small name badge that drops by the chair.
    stone_gem(c, x, y, w, h) { smallGem(c, x + w / 2, y + h / 2, w / 22, false); },
    stone_badge(c, x, y, w, h) { D.rr(c, x, y, w, h, 2, '#fff', '#2f8f8a', 2); D.rr(c, x, y, w, 4, 2, '#2f8f8a'); },
    // In the film: a little water of the model, over the spot where the real stone is put down at 12:15.
    stone_patch(c, x, y, w, h) { D.rr(c, x, y, w, h, 6, '#51a0cc'); },
  }, { stone_desk: 110, stone_case: 102, stone_crane: 12, stone_chair: 36, stone_model: 22, stone_junk: 76, stone_clock: 104, stone_cavesign: 36, stone_rocks: 70, stone_sandbox: 30, stone_waterfall: 76, stone_gem: 8, stone_badge: 4, stone_patch: 2 });

  // ---- the looks of the four rooms ------------------------------------------------------------------
  A.addStyles({
    floors: {
      // Big cream marble squares with soft grey veins, a dark green band round the edge: the hall.
      stone_marble(c, T) {
        c.fillStyle = '#2f5a46'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(53), S = T * 1.5;
        for (let j = 0; j * S < 7 * T - 20; j++) for (let i = 0; i * S < 18 * T - 20; i++) {
          const x = T + 12 + i * S, y = T + 12 + j * S, ww = Math.min(S, 19 * T - 12 - x) - 3, hh = Math.min(S, 8 * T - 12 - y) - 3;
          if (ww <= 4 || hh <= 4) continue;
          c.fillStyle = (i + j) % 2 ? '#efe6d2' : '#e6dcc4'; c.fillRect(x, y, ww, hh);
          for (let k = 0; k < 2; k++) { const vx = x + r() * ww, vy = y + r() * hh; D.line(c, [vx, vy, vx + 20 + r() * 30, vy + 8 + r() * 14], 'rgba(120,115,100,.22)', 1.2); }
          c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x + 2, y + 2, ww - 4, 3);
        }
      },
      // Turquoise tiles with thin white waves: the Ha Long Bay Room.
      stone_waves(c, T) {
        for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
          c.fillStyle = (i + j) % 2 ? '#7cc8c4' : '#73bfbb'; c.fillRect(i * T, j * T, T, T);
        }
        for (let j = 1; j < 8; j++) for (let k = 0; k < 2; k++) {
          const y = j * T + 20 + k * 26;
          c.beginPath(); c.moveTo(T, y);
          for (let x = T; x < 19 * T; x += 20) c.quadraticCurveTo(x + 5, y - 5, x + 10, y), c.quadraticCurveTo(x + 15, y + 5, x + 20, y);
          c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1.5; c.stroke();
        }
        c.strokeStyle = 'rgba(30,90,90,.25)'; c.lineWidth = 1.5; c.beginPath();
        for (let i = 1; i <= 19; i++) { c.moveTo(i * T, T); c.lineTo(i * T, 8 * T); }
        for (let j = 1; j <= 8; j++) { c.moveTo(T, j * T); c.lineTo(19 * T, j * T); }
        c.stroke();
      },
      // Dark grey-brown rock with a few small pools of water shining blue: the Cave Room.
      stone_rock(c, T) {
        c.fillStyle = '#4a4550'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(67);
        for (let i = 0; i < 70; i++) D.ell(c, T + r() * 18 * T, T + r() * 7 * T, 20 + r() * 40, 10 + r() * 16, ['#544e5a', '#433e48', '#5b5462'][i % 3]);
        for (let i = 0; i < 120; i++) D.circle(c, T + r() * 18 * T, T + r() * 7 * T, 1 + r() * 2, 'rgba(0,0,0,.18)');
        for (const [px, py, rx] of [[5.6, 4.6, 30], [13.4, 3.2, 24], [15.6, 6.8, 34], [8.2, 2.0, 20]]) {
          D.ell(c, px * T, py * T, rx, rx * 0.4, '#2f4a6a'); D.ell(c, px * T - rx * 0.3, py * T - 2, rx * 0.4, rx * 0.12, 'rgba(140,200,255,.55)');
        }
      },
      // Orange-yellow sand with ripples like the dunes of Mui Ne: the Sand Dunes Room.
      stone_sand(c, T) {
        c.fillStyle = D.grad(c, T, 8 * T, ['#efc37a', '#e6b062']); c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(71);
        for (let j = 0; j < 22; j++) {
          const y = T + 14 + j * 20, off = r() * 60;
          c.beginPath(); c.moveTo(T, y);
          for (let x = T; x < 19 * T; x += 60) c.quadraticCurveTo(x + 30, y - 8 + ((x + off) % 3), x + 60, y);
          c.strokeStyle = j % 2 ? 'rgba(170,110,40,.22)' : 'rgba(255,240,200,.35)'; c.lineWidth = 2; c.stroke();
        }
      },
    },
    walls: {
      // Pale grey-green with framed pictures of the wonders (the bay, the cave, the dunes, the waterfall)
      // and a brass rail: the hall.
      stone_gallery(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, [D.shade(room.wall, 0.04), room.wall]); c.fillRect(0, 0, W, T);
        const pic = (px, kind) => {
          D.rr(c, px - 30, 10, 60, 36, 2, '#c9a24a', '#7a5a1c', 2);
          const x = px - 26, y = 14, w = 52, h = 28;
          if (kind === 0) { c.fillStyle = '#7fc0e0'; c.fillRect(x, y, w, h); for (const [ox, hh] of [[8, 18], [20, 24], [34, 16], [44, 20]]) D.poly(c, [x + ox - 5, y + h, x + ox - 3, y + h - hh, x + ox + 3, y + h - hh, x + ox + 5, y + h], '#6f8a76'); }
          if (kind === 1) { c.fillStyle = '#2c2937'; c.fillRect(x, y, w, h); D.ell(c, x + w / 2, y + h, 18, 20, '#5a4f78'); for (let i = 0; i < 5; i++) D.poly(c, [x + 6 + i * 10, y, x + 12 + i * 10, y, x + 9 + i * 10, y + 8], '#4a4558'); }
          if (kind === 2) { c.fillStyle = '#bfe3f5'; c.fillRect(x, y, w, h); c.beginPath(); c.moveTo(x, y + h); c.quadraticCurveTo(x + 18, y + 6, x + 34, y + h); c.quadraticCurveTo(x + 44, y + 12, x + w, y + h); c.fillStyle = '#e88a4e'; c.fill(); }
          if (kind === 3) { c.fillStyle = '#4aa052'; c.fillRect(x, y, w, h); D.rr(c, x + 14, y + 4, 8, 24, 2, '#eaf6ff'); D.rr(c, x + 28, y + 2, 10, 26, 2, '#eaf6ff'); }
        };
        [[2.6, 0], [8.2, 1], [11.6, 2], [18.2, 3]].forEach(([tx, k]) => { if (!room.doors.some(d => d.y === 0 && Math.abs(d.x + 0.5 - tx) < 1.2)) pic(tx * T, k); });
        c.fillStyle = '#c9a24a'; c.fillRect(T, T - 14, W - 2 * T, 4);
        c.fillStyle = D.shade(room.wall, -0.12); c.fillRect(T, T - 10, W - 2 * T, 10);
      },
      // A painted sea: blue sky, green water, grey limestone islands rising from it, brown sails far away.
      stone_sea(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, ['#cfeaf2', '#9fd3dc']); c.fillRect(0, 0, W, T);
        c.fillStyle = D.grad(c, T * 0.55, T, ['#4fa3a8', '#3a8a90']); c.fillRect(0, T * 0.55, W, T * 0.45);
        const r = rngOf(83);
        for (let x = 20; x < W; x += 50 + r() * 50) {
          const hh = 18 + r() * 22, ww = 10 + r() * 12, by = T * 0.62;
          c.beginPath(); c.moveTo(x - ww, by); c.quadraticCurveTo(x - ww - 2, by - hh, x, by - hh - 4); c.quadraticCurveTo(x + ww + 2, by - hh, x + ww, by); c.closePath();
          c.fillStyle = ['#7f9a86', '#6f8a78', '#8aa592'][Math.floor(r() * 3)]; c.fill();
          D.line(c, [x - ww * 0.4, by - hh * 0.8, x - ww * 0.6, by - hh * 0.2], 'rgba(255,255,255,.25)', 2);
        }
        for (const sx of [W * 0.22, W * 0.58, W * 0.81]) { D.poly(c, [sx, T * 0.66, sx + 10, T * 0.66, sx + 2, T * 0.42], '#9a5a2e'); D.poly(c, [sx - 6, T * 0.68, sx + 14, T * 0.68, sx + 10, T * 0.73, sx - 3, T * 0.73], '#5a3418'); }
        c.fillStyle = '#2f6f6a'; c.fillRect(T, T - 10, W - 2 * T, 10); c.fillStyle = '#4f9a94'; c.fillRect(T, T - 12, W - 2 * T, 3);
      },
      // Dark cave rock with stalactites hanging down and soft blue and purple lights: the Cave Room.
      stone_cave(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, ['#2c2937', '#3d3a4a']); c.fillRect(0, 0, W, T);
        const r = rngOf(97);
        for (let i = 0; i < 6; i++) D.ell(c, r() * W, T * 0.6, 60 + r() * 50, 20, i % 2 ? 'rgba(110,90,200,.18)' : 'rgba(70,150,210,.16)');
        for (let x = 0; x < W; x += 14 + r() * 18) { const len = 10 + r() * 30; D.poly(c, [x - 6, 0, x + 6, 0, x + 1, len], ['#4a4558', '#3a3548', '#544e62'][Math.floor(r() * 3)]); }
        c.fillStyle = '#29262f'; c.fillRect(T, T - 8, W - 2 * T, 8);
      },
      // A painted waterfall: white water falling between green hills, under a pale sky: the Sand Dunes Room.
      stone_falls(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, ['#e6f2f6', '#d9e8d0']); c.fillRect(0, 0, W, T);
        const r = rngOf(59);
        for (let x = -40; x < W; x += 120) { c.beginPath(); c.moveTo(x, T); c.quadraticCurveTo(x + 60, 8 + r() * 14, x + 140, T); c.fillStyle = ['#5aab5c', '#4a9a50', '#66b866'][Math.floor(r() * 3)]; c.fill(); }
        for (const fx of [W * 0.3, W * 0.36, W * 0.66, W * 0.71]) {
          D.rr(c, fx, 18, 16, T - 26, 3, D.grad(c, 18, T, ['#ffffff', '#cfe8f6']));
          for (let k = 0; k < 3; k++) D.line(c, [fx + 4 + k * 4, 22, fx + 4 + k * 4, T - 12], 'rgba(120,170,210,.45)', 1);
        }
        c.fillStyle = '#5a7a4a'; c.fillRect(T, T - 9, W - 2 * T, 9); c.fillStyle = '#8aa872'; c.fillRect(T, T - 11, W - 2 * T, 3);
      },
    },
  });
})();
