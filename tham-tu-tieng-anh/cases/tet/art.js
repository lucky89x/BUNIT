// Case "Footprints in the Rice Flour" — the pictures of its clues (notebook, map, newspaper, challenges), the
// furniture of the old Tet market and the looks of its four places: the market lane, the back of the banh chung
// stall under its tarp, the back alley with the water tap, and the flower market.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  const txt = (x, y, s, size, fill, extra) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" font-family="Arial" ${extra || ''}>${s}</text>`;

  // ---- small pieces of the clue pictures -------------------------------------------------------------
  // A folded paper crane with a word on its wing (white paper, blue ink, as every crane of the season).
  const crane = (x, y, k, word) => `<path d="M${x - 30 * k} ${y + 8 * k} L${x - 4 * k} ${y - 30 * k} L${x + 8 * k} ${y + 4 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 8 * k} ${y + 6 * k} L${x + 26 * k} ${y - 26 * k} L${x + 22 * k} ${y + 8 * k} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x + 22 * k} ${y + 8 * k} L${x - 4 * k} ${y + 22 * k} Z" fill="#dfe4ea" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x + 22 * k} ${y + 8 * k} L${x + 42 * k} ${y - 16 * k} L${x + 34 * k} ${y + 10 * k} Z M${x + 42 * k} ${y - 16 * k} L${x + 52 * k} ${y - 10 * k} L${x + 42 * k} ${y - 9 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x - 50 * k} ${y - 8 * k} L${x - 26 * k} ${y} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <text x="${x - 9 * k}" y="${y - 2 * k}" font-size="${10 * k}" text-anchor="middle" fill="#2f5fb0" font-weight="700" font-family="Arial" transform="rotate(-52 ${x - 9 * k} ${y - 2 * k})">${word}</text>`;
  // One print of a big trainer with zigzag lines, pointing right (toe at the right), centred on (x, y).
  const zigPrint = (x, y, k, col, rot) => {
    let z = '';
    for (let i = 0; i < 5; i++) { const px = x - 11 * k + i * 5 * k; z += `<path d="M${px} ${y - 4 * k} l${2.5 * k} ${2 * k} l${-2.5 * k} ${2 * k} l${2.5 * k} ${2 * k}" stroke="${col}" stroke-width="${1.3 * k}" fill="none"/>`; }
    return `<g transform="rotate(${rot || 0} ${x} ${y})"><path d="M${x - 15 * k} ${y} Q${x - 15 * k} ${y - 6 * k} ${x - 6 * k} ${y - 6 * k} L${x + 8 * k} ${y - 7 * k} Q${x + 16 * k} ${y - 6 * k} ${x + 16 * k} ${y} Q${x + 16 * k} ${y + 6 * k} ${x + 8 * k} ${y + 6 * k} L${x - 6 * k} ${y + 6 * k} Q${x - 15 * k} ${y + 6 * k} ${x - 15 * k} ${y} Z" fill="none" stroke="${col}" stroke-width="${1.4 * k}"/>${z}</g>`;
  };
  // A simple standing person seen from the front: (x, y) the feet. hair: colour of the hair, top: the shirt.
  const person = (x, y, k, skin, hair, top, legs, extra) => `<rect x="${x - 4 * k}" y="${y - 14 * k}" width="${3.4 * k}" height="${14 * k}" fill="${legs}"/><rect x="${x + 0.6 * k}" y="${y - 14 * k}" width="${3.4 * k}" height="${14 * k}" fill="${legs}"/>
    <rect x="${x - 6 * k}" y="${y - 30 * k}" width="${12 * k}" height="${17 * k}" rx="${3 * k}" fill="${top}"/>
    <circle cx="${x}" cy="${y - 36 * k}" r="${6 * k}" fill="${skin}"/><path d="M${x - 6.2 * k} ${y - 36 * k} Q${x} ${y - 46 * k} ${x + 6.2 * k} ${y - 36 * k} Z" fill="${hair}"/>${extra || ''}`;
  // A watch face with hour marks; hands at h hours and m minutes.
  const watchFace = (cx, cy, r, h, m) => {
    const at = (deg, len) => [cx + len * Math.sin(deg * Math.PI / 180), cy - len * Math.cos(deg * Math.PI / 180)];
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fbf6e6" stroke="#8a6a2a" stroke-width="3"/>`;
    for (let i = 0; i < 12; i++) {
      const [x0, y0] = at(i * 30, r * 0.78), [x1, y1] = at(i * 30, r * 0.92);
      s += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="#2a2420" stroke-width="${i % 3 ? 1.2 : 2.4}" stroke-linecap="round"/>`;
    }
    for (const [n, d] of [[12, 0], [3, 90], [6, 180], [9, 270]]) { const [tx, ty] = at(d, r * 0.62); s += txt(tx.toFixed(1), (ty + 3).toFixed(1), n, 8, '#2a2420', 'font-weight="700"'); }
    const [hx, hy] = at((h % 12) * 30 + m * 0.5, r * 0.45), [mx, my] = at(m * 6, r * 0.74);
    s += `<path d="M${cx} ${cy} L${hx.toFixed(1)} ${hy.toFixed(1)}" stroke="#1d1a17" stroke-width="3" stroke-linecap="round"/>
      <path d="M${cx} ${cy} L${mx.toFixed(1)} ${my.toFixed(1)}" stroke="#1d1a17" stroke-width="2" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="2.2" fill="#1d1a17"/>`;
    return s;
  };
  // A pair of big scissors with black handles, the blades pointing right; (x, y) the screw.
  const scissorsPic = (x, y, k) => `<path d="M${x} ${y} L${x + 52 * k} ${y - 9 * k} L${x + 50 * k} ${y - 4 * k} Z" fill="#c9ced6" stroke="#6f777f" stroke-width="1.2"/>
    <path d="M${x} ${y} L${x + 52 * k} ${y + 9 * k} L${x + 50 * k} ${y + 4 * k} Z" fill="#b9bfc8" stroke="#6f777f" stroke-width="1.2"/>
    <ellipse cx="${x - 16 * k}" cy="${y - 10 * k}" rx="${13 * k}" ry="${8 * k}" fill="none" stroke="#22252b" stroke-width="${5 * k}"/>
    <ellipse cx="${x - 16 * k}" cy="${y + 10 * k}" rx="${13 * k}" ry="${8 * k}" fill="none" stroke="#22252b" stroke-width="${5 * k}"/>
    <path d="M${x - 4 * k} ${y - 6 * k} L${x} ${y} L${x - 4 * k} ${y + 6 * k}" stroke="#22252b" stroke-width="${4 * k}" fill="none"/><circle cx="${x}" cy="${y}" r="${2.4 * k}" fill="#8a8f98" stroke="#444" stroke-width="1"/>`;
  // A banh chung seen from above: a green square with red strings.
  const banhChung = (x, y, s) => `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="2" fill="#3f8f48" stroke="#245a2c" stroke-width="1.2"/><path d="M${x - s / 2} ${y - s / 6} H${x + s / 2} M${x - s / 2} ${y + s / 6} H${x + s / 2} M${x - s / 6} ${y - s / 2} V${y + s / 2} M${x + s / 6} ${y - s / 2} V${y + s / 2}" stroke="#d8342a" stroke-width="1.3"/>`;

  Object.assign(TT.art.clues, {
    // Mrs. Nam's old watch on her wrist, the glass cracked, the hands at 9:40.
    tt_watch: svg(`<rect width="160" height="120" fill="#e9d9bf"/>
      <path d="M0 52 Q80 40 160 54 V92 Q80 80 0 94 Z" fill="#e6b48a" stroke="#b07e56" stroke-width="1.5"/>
      <rect x="54" y="6" width="52" height="108" rx="10" fill="#7a4a26" stroke="#4a2a12" stroke-width="2"/>
      ${[0, 1, 2, 3].map(i => `<path d="M60 ${16 + i * 6} H100 M60 ${86 + i * 6} H100" stroke="rgba(255,255,255,.12)" stroke-width="1"/>`).join('')}
      <circle cx="80" cy="60" r="34" fill="#c9a24a" stroke="#7a5a1c" stroke-width="2"/>${watchFace(80, 60, 29, 9, 40)}
      <path d="M62 38 L76 56 L72 64 L88 84" stroke="rgba(90,90,100,.75)" stroke-width="1.4" fill="none"/><path d="M76 56 L92 50" stroke="rgba(90,90,100,.6)" stroke-width="1.1" fill="none"/>
      <path d="M58 44 Q66 34 78 32" stroke="rgba(255,255,255,.7)" stroke-width="3" fill="none" stroke-linecap="round"/>`),
    // Two ends of rope side by side: an old broken one, frayed (pale, to compare), and the end on the shelf,
    // straight and clean; small scissors beside it.
    tt_rope: svg(`<rect width="160" height="120" fill="#a8774c"/>${[0, 1, 2, 3].map(i => `<path d="M0 ${18 + i * 28} H160" stroke="rgba(60,35,15,.35)" stroke-width="1.5"/>`).join('')}
      <g opacity=".45"><path d="M6 34 H70" stroke="#cdb27a" stroke-width="10" stroke-linecap="round"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M68 ${30 + i * 1.6} q8 ${-6 + i * 2.4} 14 ${-4 + i * 3}" stroke="#cdb27a" stroke-width="2" fill="none"/>`).join('')}
      ${txt(40, 54, 'old rope', 9, '#3a2410', 'font-weight="700"')}</g>
      <path d="M6 84 H96" stroke="#d9c08a" stroke-width="12"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${10 + i * 11} 78 l6 12" stroke="#a88a50" stroke-width="2"/>`).join('')}
      <rect x="95" y="77" width="4" height="14" fill="#efe2bf" stroke="#a88a50" stroke-width="1"/>
      <circle cx="104" cy="70" r="3" fill="#ffd84a"/><path d="M104 62 V66 M104 74 V78 M96 70 H100 M108 70 H112" stroke="#ffd84a" stroke-width="1.6"/>
      ${scissorsPic(128, 104, 0.45)}
      <circle cx="86" cy="84" r="24" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 4"/>`),
    // The rice flour seen from above: the foot of the shelf on the left, the back door on the right, one line of big
    // zigzag prints going to the door. The burst bag at the left edge. (Also the picture of the case on the map.)
    tt_flour: svg(`<rect width="160" height="120" fill="#5d4330"/>${[0, 1, 2, 3, 4].map(i => `<path d="M0 ${12 + i * 24} H160" stroke="rgba(0,0,0,.25)" stroke-width="2"/>`).join('')}
      <rect x="0" y="0" width="30" height="120" fill="#8a5a32" stroke="#4a2e16" stroke-width="2"/><rect x="2" y="10" width="26" height="22" fill="#c99a62" stroke="#6b4a2f" stroke-width="1"/><rect x="2" y="40" width="26" height="22" fill="#c99a62" stroke="#6b4a2f" stroke-width="1"/>
      ${txt(15, 76, 'SHELF', 6.5, '#fff', 'font-weight="700"')}
      <rect x="140" y="30" width="20" height="62" fill="#2f3a46" stroke="#1a2028" stroke-width="2"/>${txt(150, 64, 'DOOR', 6, '#fff', 'font-weight="700" transform="rotate(90 150 62)"')}
      <path d="M34 54 Q40 26 72 30 Q104 18 132 36 Q146 50 138 74 Q132 98 100 94 Q70 104 46 92 Q28 80 34 54 Z" fill="#f6f3ea"/>
      <path d="M38 40 l14 -8 l10 10 l-6 14 l-16 2 Z" fill="#e8dcc0" stroke="#9a8a62" stroke-width="1.2"/><path d="M50 42 l8 4" stroke="#9a8a62" stroke-width="1"/>
      ${zigPrint(56, 74, 0.85, '#8a8174', -6)}${zigPrint(76, 60, 0.85, '#8a8174', -4)}${zigPrint(96, 72, 0.85, '#8a8174', -4)}${zigPrint(118, 58, 0.85, '#8a8174', -2)}
      <path d="M58 108 H118" stroke="#ffd84a" stroke-width="2.5"/><path d="M112 103 L120 108 L112 113" stroke="#ffd84a" stroke-width="2.5" fill="none"/>`),
    // The fifth paper crane on the red tarp of the stall roof.
    tt_crane: svg(`<rect width="160" height="120" fill="#bfe3f5"/><path d="M0 70 L80 40 L160 70 V120 H0 Z" fill="#d8342a" stroke="#8f1d15" stroke-width="2"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 22} 120 L${40 + i * 10} 54" stroke="rgba(255,255,255,.18)" stroke-width="3"/>`).join('')}
      ${crane(84, 60, 1.25, 'ON')}`),
    // Thu Ha's photo at 9:40: the banh chung stall in the middle with nobody in front and no crane on its red roof;
    // Mrs. Xuan in purple at her stall on the right with a line of customers; on the left Mr. Tho with white hair
    // at his low table, and a tall boy in a blue jacket sitting with him.
    tt_photo: svg(`<rect x="4" y="4" width="152" height="112" rx="3" fill="#fff" stroke="#b9b2a0" stroke-width="2"/><rect x="10" y="10" width="140" height="88" fill="#efe4cc"/>
      <rect x="10" y="78" width="140" height="20" fill="#c0704f"/>
      <path d="M50 30 L60 18 H100 L110 30 Z" fill="#d8342a" stroke="#8f1d15" stroke-width="1.2"/><path d="M52 30 V64 M108 30 V64" stroke="#6b4a2f" stroke-width="2"/>
      <rect x="50" y="56" width="60" height="20" fill="#a8754a" stroke="#5a3a20" stroke-width="1.2"/>
      ${[0, 1, 2, 3, 4].map(i => banhChung(58 + i * 11, 52, 8)).join('')}${[0, 1, 2].map(i => banhChung(63 + i * 11, 44, 8)).join('')}
      <path d="M112 34 H148 V56 H112 Z" fill="#f2d27a" stroke="#8a6a1c" stroke-width="1"/><rect x="112" y="56" width="36" height="16" fill="#b8433a"/>
      ${person(120, 80, 0.75, '#efc39b', '#2a1e18', '#7a3e8f', '#2f2a35')}${person(134, 84, 0.7, '#e6b48a', '#2a1d16', '#3f9a7a', '#333')}${person(144, 86, 0.7, '#f1c9a0', '#4a2c1c', '#e8833a', '#333')}
      <rect x="14" y="66" width="34" height="10" fill="#a8754a" stroke="#5a3a20" stroke-width="1"/><rect x="18" y="62" width="14" height="6" fill="#d8342a"/>
      ${person(18, 80, 0.7, '#e0b088', '#ececee', '#24262e', '#24262e')}${person(40, 82, 0.8, '#e6b78c', '#1a1411', '#3b6fc4', '#2b2f38')}
      <text x="22" y="108" font-size="8" fill="#666" font-family="Arial">Tet market</text>${txt(132, 109, '9:40 a.m.', 9, '#d8342a', 'font-weight="700"')}`),
    // Mrs. Nam's big scissors with a green string on a handle, wet rice flour on the blades, next to the grey bucket.
    tt_scissors: svg(`<rect width="160" height="120" fill="#9aa0a6"/>${[0, 1, 2].map(i => `<path d="M0 ${30 + i * 36} H160" stroke="rgba(0,0,0,.12)" stroke-width="2"/>`).join('')}
      <ellipse cx="128" cy="40" rx="30" ry="12" fill="#6f777d" stroke="#3d434a" stroke-width="2"/><path d="M98 40 L104 96 Q128 104 152 96 L158 40" fill="#7f878d" stroke="#3d434a" stroke-width="2"/><ellipse cx="128" cy="40" rx="25" ry="8" fill="#e8ecee"/>
      <ellipse cx="62" cy="92" rx="50" ry="10" fill="rgba(240,240,232,.6)"/>
      ${scissorsPic(56, 74, 1)}
      <path d="M86 70 q4 2 8 0 M96 79 q4 -2 8 1 M78 66 q3 3 7 1" stroke="#f6f3ea" stroke-width="3" stroke-linecap="round"/>
      <path d="M30 58 q-10 -12 -2 -24 q8 -10 18 -4" stroke="#3f9a48" stroke-width="3" fill="none"/><path d="M46 30 q4 6 -2 12" stroke="#3f9a48" stroke-width="3" fill="none"/>`),
    // The soles of Luc's big white trainers: zigzag lines, water drops, white flour in the lines.
    tt_shoes: svg(`<rect width="160" height="120" fill="#d9c79f"/>
      ${[[50, -6], [112, 6]].map(([cx, rot]) => `<g transform="rotate(${rot} ${cx} 60)"><path d="M${cx - 22} 18 Q${cx - 26} 6 ${cx} 6 Q${cx + 26} 6 ${cx + 22} 22 L${cx + 20} 70 Q${cx + 22} 112 ${cx} 112 Q${cx - 20} 112 ${cx - 18} 74 Z" fill="#f4f4f0" stroke="#8a8f98" stroke-width="2.5"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${cx - 16} ${20 + i * 10} l6 -4 l6 4 l6 -4 l6 4 l6 -4" stroke="#9aa0a8" stroke-width="2" fill="none"/>`).join('')}
        ${[1, 3, 5, 7].map(i => `<path d="M${cx - 10} ${17 + i * 10} l4 2" stroke="#fffdf4" stroke-width="3" stroke-linecap="round"/><path d="M${cx + 4} ${17 + i * 10} l5 1" stroke="#fffdf4" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`).join('')}
      ${[[22, 30], [140, 24], [84, 100], [20, 96], [146, 92]].map(([x, y]) => `<path d="M${x} ${y - 6} Q${x + 5} ${y + 2} ${x} ${y + 4} Q${x - 5} ${y + 2} ${x} ${y - 6} Z" fill="#7fc1e6" stroke="#3f7fa6" stroke-width="1"/>`).join('')}
      <circle cx="56" cy="62" r="20" fill="none" stroke="#d8342a" stroke-width="2" stroke-dasharray="4 3"/>`),
    // The page of the detective's notebook with Luc's words; a black cap drawn next to them.
    tt_luc: svg(`<rect width="160" height="120" fill="#c99a62"/><rect x="14" y="8" width="132" height="104" rx="3" fill="#fffdf4" stroke="#9a927f" stroke-width="1.5"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M22 ${26 + i * 12} H138" stroke="#b8c4d6" stroke-width="1"/>`).join('')}<path d="M30 8 V112" stroke="#e8a0a0" stroke-width="1.2"/>
      ${txt(84, 22, 'LUC', 9, '#2f5fb0', 'font-weight="900"')}
      <text x="34" y="36" font-size="7.4" fill="#2f5fb0" font-family="Arial">Khang pays me money.</text><text x="34" y="48" font-size="7.4" fill="#2f5fb0" font-family="Arial">He says: make trouble</text>
      <text x="34" y="60" font-size="7.4" fill="#2f5fb0" font-family="Arial">for the shops that</text><text x="34" y="72" font-size="7.4" fill="#2f5fb0" font-family="Arial">don’t want to go.</text>
      <path d="M96 96 Q100 78 116 78 Q132 78 134 96 Z" fill="#262a33" stroke="#111" stroke-width="1.5"/><path d="M90 96 H140 Q138 102 118 100 Q96 102 90 96 Z" fill="#1a1d24"/><circle cx="116" cy="78" r="2" fill="#555"/>
      ${txt(66, 100, 'Khang?', 9, '#d8342a', 'font-weight="700"')}`),
    // Nam's photo of the robot team at the club, 9:50 (not a clue; for a doc or a challenge).
    tt_robot: svg(`<rect x="4" y="4" width="152" height="112" rx="3" fill="#fff" stroke="#b9b2a0" stroke-width="2"/><rect x="10" y="10" width="140" height="88" fill="#dfe9f2"/>
      <rect x="10" y="74" width="140" height="24" fill="#b9c6d2"/>${txt(80, 22, 'ROBOT CLUB', 9, '#2f5fb0', 'font-weight="900"')}
      ${person(30, 86, 0.8, '#eec39a', '#15110f', '#f4f4f0', '#2f3b52', '<rect x="25" y="55" width="10" height="3" fill="#333"/>')}${person(50, 88, 0.8, '#f1c9a0', '#2a1d16', '#e86aa0', '#333')}
      ${person(112, 88, 0.8, '#e2b38a', '#1a1411', '#3f8fc0', '#333')}${person(132, 86, 0.8, '#efc6a0', '#3a2a1a', '#f0b429', '#333')}
      <rect x="68" y="56" width="24" height="22" rx="4" fill="#9aa3ad" stroke="#4a525a" stroke-width="1.5"/><rect x="72" y="42" width="16" height="14" rx="3" fill="#c9ced6" stroke="#4a525a" stroke-width="1.5"/>
      <circle cx="77" cy="49" r="2" fill="#3fd0ff"/><circle cx="83" cy="49" r="2" fill="#3fd0ff"/><path d="M80 42 V36" stroke="#4a525a" stroke-width="1.5"/><circle cx="80" cy="35" r="2" fill="#d8342a"/>
      <path d="M68 62 L58 54 M92 62 L102 54" stroke="#4a525a" stroke-width="3" stroke-linecap="round"/><rect x="70" y="78" width="6" height="8" fill="#4a525a"/><rect x="84" y="78" width="6" height="8" fill="#4a525a"/>
      ${txt(132, 109, '9:50 a.m.', 9, '#d8342a', 'font-weight="700"')}`),
  });

  // ---- furniture and room looks (only inside the game: they need the drawing helpers) ------------------
  const A = TT.art, D = A.draw;
  if (!A.addProps || !D) return;
  const rngOf = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

  // A piece seen slightly from above: a top face lifted by z, the front face below it.
  const block = (c, x, y, w, h, z, col, r) => {
    const edge = D.shade(col, -0.36);
    D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
    D.rr(c, x, y - z + h * 0.5, w, h * 0.5 + z, r || 4, D.grad(c, y + h - z, y + h, [D.shade(col, -0.15), D.shade(col, -0.3)]), edge, 1.5);
    D.rr(c, x, y - z, w, h, r || 4, D.grad(c, y - z, y - z + h, [D.shade(col, 0.07), col, D.shade(col, -0.05)]), edge, 1.5);
    D.line(c, [x + 4, y - z + 2.5, x + w - 4, y - z + 2.5], 'rgba(255,255,255,.4)', 2);
  };
  // A banh chung seen a little from above: a green cube with red strings. (x, y) the middle of its top.
  const chung = (c, x, y, s) => {
    D.rr(c, x - s / 2, y, s, s * 0.45, 2, '#2f7a3a', '#1e4f26', 1);
    D.rr(c, x - s / 2, y - s / 2, s, s * 0.7, 2, '#46a052', '#1e4f26', 1);
    D.line(c, [x - s / 2, y - s / 6, x + s / 2, y - s / 6], '#d8342a', 1.4); D.line(c, [x - s / 6, y - s / 2, x - s / 6, y + s * 0.2], '#d8342a', 1.4);
    D.line(c, [x + s / 6, y - s / 2, x + s / 6, y + s * 0.2], '#d8342a', 1.4); D.line(c, [x - s / 6, y + s * 0.2, x - s / 6, y + s * 0.45], '#d8342a', 1.4); D.line(c, [x + s / 6, y + s * 0.2, x + s / 6, y + s * 0.45], '#d8342a', 1.4);
  };
  const leafD = (c, x, y, len, ang, col) => {   // a long dong leaf
    c.save(); c.translate(x, y); c.rotate(ang);
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, -len * 0.3, len, 0); c.quadraticCurveTo(len * 0.5, len * 0.3, 0, 0);
    c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(20,60,25,.6)'; c.lineWidth = 1; c.stroke();
    D.line(c, [2, 0, len - 3, 0], 'rgba(255,255,255,.3)', 1);
    c.restore();
  };
  const lantern = (c, x, y, k) => {
    D.line(c, [x, y - 10 * k, x, y - 4 * k], '#5a3a1c', 1.5);
    D.ell(c, x, y + 4 * k, 8 * k, 10 * k, '#d8342a', '#8f1d15', 1.2); D.rr(c, x - 5 * k, y - 6 * k, 10 * k, 3 * k, 1, '#f0b429'); D.rr(c, x - 5 * k, y + 13 * k, 10 * k, 3 * k, 1, '#f0b429');
    D.line(c, [x, y + 16 * k, x, y + 22 * k], '#f0b429', 1.5);
  };
  // A string of red lanterns hanging between (x0, y) and (x1, y).
  const lanternString = (c, x0, x1, y, sag, n) => {
    c.beginPath(); c.moveTo(x0, y); c.quadraticCurveTo((x0 + x1) / 2, y + sag * 2, x1, y); c.strokeStyle = '#5a3a1c'; c.lineWidth = 1.2; c.stroke();
    for (let i = 1; i <= n; i++) { const t = i / (n + 1); lantern(c, x0 + (x1 - x0) * t, y + sag * 4 * t * (1 - t) + 9, 0.75); }
  };
  // A little white paper crane standing; (x, y) its bottom.
  const tinyCrane = (c, x, y) => {
    D.poly(c, [x - 9, y, x - 2, y - 10, x + 2, y - 1], '#fff', '#8a8f98', 1);
    D.poly(c, [x - 3, y - 1, x + 7, y - 9, x + 6, y], '#eef1f5', '#8a8f98', 1);
    D.poly(c, [x + 6, y, x + 12, y - 7, x + 10, y + 1], '#fff', '#8a8f98', 1);
    D.poly(c, [x - 9, y, x - 14, y - 4, x - 8, y - 2], '#eef1f5', '#8a8f98', 1);
  };
  // A round crown of flowers on a branchy tree in a pot (peach: pink, apricot: yellow).
  const flowerTree = (c, x, y, w, h, cols, seed) => {
    const r = rngOf(seed), cx = x + w / 2, potTop = y + h - 30;
    D.shadow(c, cx, y + h - 2, w / 2, 8);
    D.poly(c, [cx - 26, potTop, cx + 26, potTop, cx + 20, y + h - 2, cx - 20, y + h - 2], '#2f6aa8', '#1c3f66', 1.5);
    D.rr(c, cx - 30, potTop - 6, 60, 8, 3, '#3f7fc0', '#1c3f66', 1.5);
    for (let i = 0; i < 3; i++) D.line(c, [cx - 16 + i * 16, potTop + 8, cx - 12 + i * 16, potTop + 18], 'rgba(255,255,255,.5)', 1.5);
    const top = y - 70;
    D.line(c, [cx, potTop - 4, cx - 4, y + 4, cx + 2, top + 40], '#5a3a22', 6);
    const tips = [];
    for (let i = 0; i < 7; i++) {
      const sx = cx + (r() - 0.5) * 8, sy = y + 6 - i * 10, ex = cx + (r() - 0.5) * w * 1.1, ey = top + r() * 50;
      D.line(c, [sx, sy, (sx + ex) / 2 + (r() - 0.5) * 16, (sy + ey) / 2, ex, ey], '#6b4428', 2.5); tips.push([ex, ey], [(sx + ex) / 2, (sy + ey) / 2]);
    }
    for (const [tx, ty] of tips) for (let k = 0; k < 4; k++) {
      const fx = tx + (r() - 0.5) * 22, fy = ty + (r() - 0.5) * 18;
      for (let a = 0; a < 5; a++) D.circle(c, fx + Math.cos(a * 1.257) * 3, fy + Math.sin(a * 1.257) * 3, 2.6, cols[(a + k) % cols.length]);
      D.circle(c, fx, fy, 1.4, cols[cols.length - 1] === '#f7d038' ? '#c27a10' : '#c2185b');
    }
    for (let k = 0; k < 10; k++) leafD(c, cx + (r() - 0.5) * w, top + 20 + r() * 50, 9, r() * 6, '#5aa04a');
    // a red envelope and a small card hanging on a branch
    D.rr(c, cx + w * 0.22, top + 44, 8, 12, 1, '#d8342a', '#8f1d15', 1); D.line(c, [cx + w * 0.22 + 4, top + 38, cx + w * 0.22 + 4, top + 44], '#d8a020', 1);
  };
  const kumquat = (c, x, y, w, h) => {
    const r = rngOf(Math.round(x * 7 + y * 3)), cx = x + w / 2, potTop = y + h - 22;
    D.shadow(c, cx, y + h - 2, w / 2, 6);
    D.poly(c, [cx - 18, potTop, cx + 18, potTop, cx + 14, y + h - 2, cx - 14, y + h - 2], '#b8643a', '#6a3418', 1.5);
    D.rr(c, cx - 21, potTop - 5, 42, 7, 3, '#c9784a', '#6a3418', 1.2);
    D.line(c, [cx, potTop - 3, cx, y - 6], '#5a3a22', 4);
    D.circle(c, cx, y - 22, w * 0.42, '#2f7d3d'); D.circle(c, cx - 6, y - 28, w * 0.3, '#3f9a4a'); D.circle(c, cx + 8, y - 18, w * 0.26, '#358a43');
    for (let i = 0; i < 18; i++) { const a = r() * 6.28, d = r() * w * 0.36; D.circle(c, cx + Math.cos(a) * d, y - 22 + Math.sin(a) * d * 0.9, 3.4, '#f2992e', '#b8641a', 0.8); }
    D.rr(c, cx + 6, y - 40, 7, 10, 1, '#d8342a', '#8f1d15', 1);
  };

  A.addProps({
    // Mrs. Nam's banh chung stall (a thing, tt_stall): a wooden table piled with banh chung, dong leaves and red
    // strings under a red tarp roof on four poles. On the left front pole: a nail with a green string, nothing on it.
    // The paper crane on top of the roof is a thing of its own (tet_crane, tt_cranething), so it can go once taken.
    tet_chungstall(c, x, y, w, h) {
      // kept low: the game view starts just above the room, so nothing may rise far over the footprint
      const roofY = y - 62;
      // the back poles
      for (const px of [x + 8, x + w - 14]) D.rr(c, px, roofY + 10, 6, 62 + h * 0.3, 2, '#6b4422', '#3a2412', 1);
      block(c, x, y + 4, w, h - 4, 26, '#a8754a', 4);
      // dong leaves spread on the table, then the cakes in two layers
      for (let i = 0; i < 9; i++) leafD(c, x + 12 + i * (w - 40) / 8, y - 12 + (i % 2) * 8, 34, -0.2 + (i % 3) * 0.2, i % 2 ? '#3f8f48' : '#4fa356');
      const s = 22;
      for (let i = 0; i < 9; i++) chung(c, x + 26 + i * s * 1.15, y + 2, s);
      for (let i = 0; i < 6; i++) chung(c, x + 50 + i * s * 1.15, y - 14, s);
      // rolls of red strings
      for (const [rx, ry] of [[x + w - 34, y + 4], [x + w - 22, y - 2]]) { D.ell(c, rx, ry, 9, 6, '#d8342a', '#8f1d15', 1.2); D.ell(c, rx, ry, 3, 2, '#7a1a12'); }
      // the front poles, the nail with the green string on the left one
      for (const px of [x + 2, x + w - 8]) D.rr(c, px, roofY + 14, 6, 72 + h * 0.4, 2, D.grad(c, roofY, y + h, ['#8a5a32', '#6b4422']), '#3a2412', 1);
      D.circle(c, x + 5, y - 22, 2.2, '#9aa3ad', '#555', 1);
      c.beginPath(); c.moveTo(x + 5, y - 22); c.quadraticCurveTo(x + 14, y - 10, x + 9, y + 2); c.strokeStyle = '#3f9a48'; c.lineWidth = 2; c.stroke();
      // the red tarp roof, with a scalloped front edge
      D.poly(c, [x - 10, roofY + 22, x + 18, roofY - 4, x + w - 18, roofY - 4, x + w + 10, roofY + 22], D.grad(c, roofY - 4, roofY + 22, ['#e8493c', '#c3322a']), '#7a1a12', 1.5);
      for (let px = x - 10; px < x + w + 10; px += 20) { c.beginPath(); c.arc(px + 10, roofY + 22, 10, 0, Math.PI); c.fillStyle = '#c3322a'; c.fill(); c.strokeStyle = '#7a1a12'; c.lineWidth = 1; c.stroke(); }
      for (let px = x + 30; px < x + w - 20; px += 34) D.line(c, [px, roofY - 2, px - 6, roofY + 20], 'rgba(255,255,255,.18)', 3);
      D.rr(c, x + w / 2 - 54, roofY + 2, 108, 16, 3, '#f7d038', '#8a6a1c', 1);
      D.text(c, 'BANH CHUNG', x + w / 2, roofY + 10, 11, '#8f1d15', 'center', true);
    },
    // The little white paper crane on the right corner of the red roof of the banh chung stall (a thing,
    // tt_cranething, high up, just right of the roof's corner so that a click on it is not taken by the stall).
    tet_crane(c, x, y, w, h) { tinyCrane(c, x + 8, y + 20); },
    // Grandma Hanh's little bakery stall: a checked cloth, trays of bread and sponge cakes, the sign HANH'S BAKERY.
    tet_bakerystall(c, x, y, w, h) {
      block(c, x, y, w, h, 26, '#f2ece0', 4);
      for (let i = 0; i < w; i += 14) for (let j = 0; j < 2; j++) { c.fillStyle = 'rgba(216,52,42,.35)'; c.fillRect(x + i, y - 26 + j * h / 2, 7, h / 2); }
      for (let i = 0; i < w; i += 14) { c.fillStyle = 'rgba(216,52,42,.3)'; c.fillRect(x + i, y - 26 + h, 7, 26); }
      // trays
      D.rr(c, x + 12, y - 20, 84, 30, 3, '#c9ced6', '#6f777f', 1.2);
      for (let i = 0; i < 4; i++) { D.ell(c, x + 24 + i * 20, y - 5, 9, 6, '#d99a4a', '#8a5a1c', 1); D.line(c, [x + 20 + i * 20, y - 7, x + 28 + i * 20, y - 3], '#f2c27a', 1.5); }
      D.rr(c, x + w - 104, y - 20, 84, 30, 3, '#c9ced6', '#6f777f', 1.2);
      for (let i = 0; i < 4; i++) { D.rr(c, x + w - 98 + i * 19, y - 14, 15, 14, 3, '#f5d77a', '#b08a2a', 1); D.rr(c, x + w - 98 + i * 19, y - 14, 15, 4, 2, '#c98a3a'); }
      // the sign on two poles
      for (const px of [x + 14, x + w - 20]) D.rr(c, px, y - 50, 6, 30, 2, '#8a5a32', '#4a2e16', 1);
      D.rr(c, x + w / 2 - 70, y - 62, 140, 24, 6, '#fffaf0', '#c3322a', 2.5);
      D.text(c, 'HANH’S BAKERY', x + w / 2, y - 50, 14, '#c3322a', 'center', true);
    },
    // Mrs. Xuan's stall of Tet sweets: red boxes with bows, trays of ginger and coconut sweets, a red lantern on a
    // bamboo pole standing at its left end.
    tet_mutstall(c, x, y, w, h) {
      D.line(c, [x - 6, y + h - 4, x - 6, y - 66], '#c9a24a', 5); for (let k = 0; k < 4; k++) D.line(c, [x - 9, y - 58 + k * 22, x - 3, y - 58 + k * 22], '#8a6a1c', 1.5);
      lantern(c, x + 4, y - 52, 1.0);
      block(c, x, y, w, h, 28, '#8a2a3a', 4);
      // trays of sweets: ginger (pale yellow strips), coconut (white, pink, green)
      D.rr(c, x + 10, y - 22, 70, 28, 3, '#e8d8a8', '#8a6a1c', 1.2);
      for (let i = 0; i < 10; i++) D.rr(c, x + 14 + (i % 5) * 13, y - 18 + Math.floor(i / 5) * 11, 10, 7, 2, '#f2dc8a', '#c9a24a', 0.8);
      D.rr(c, x + 86, y - 22, 66, 28, 3, '#e8d8a8', '#8a6a1c', 1.2);
      ['#fffdf4', '#f6b6c8', '#9ad08a'].forEach((col, k) => { for (let i = 0; i < 3; i++) D.rr(c, x + 90 + k * 21 + (i % 2) * 6, y - 18 + i * 7, 12, 5, 2, col, 'rgba(0,0,0,.2)', 0.6); });
      // red boxes with gold bows, stacked
      for (let i = 0; i < 3; i++) {
        const bx = x + w - 64 + i * 20, by = y - 30 - (i === 1 ? 18 : 0);
        D.rr(c, bx, by, 22, 22, 2, '#d8342a', '#7a1a12', 1.2); D.line(c, [bx + 11, by, bx + 11, by + 22], '#f0b429', 2.5); D.line(c, [bx, by + 11, bx + 22, by + 11], '#f0b429', 2.5);
        D.ell(c, bx + 7, by - 1, 5, 3, '#f0b429'); D.ell(c, bx + 15, by - 1, 5, 3, '#f0b429');
      }
      D.rr(c, x + w / 2 - 44, y - 64, 88, 20, 4, '#f7d038', '#8a6a1c', 1.5);
      D.text(c, 'TET SWEETS', x + w / 2, y - 54, 11, '#8f1d15', 'center', true);
      for (const px of [x + w / 2 - 40, x + w / 2 + 36]) D.line(c, [px, y - 44, px, y - 28], '#6b4422', 3);
    },
    // Mr. Tho's low table for calligraphy: red paper, an ink stone, a brush; written red papers hang on a string.
    tet_calligraphy(c, x, y, w, h) {
      for (const px of [x + 6, x + w - 8]) D.line(c, [px, y + h - 6, px, y - 66], '#6b4422', 3);
      D.line(c, [x + 6, y - 60, x + w - 8, y - 60], '#5a3a1c', 1.5);
      for (let i = 0; i < 5; i++) {
        const px = x + 18 + i * (w - 40) / 4;
        D.rr(c, px, y - 60, 20, 30, 1, '#d8342a', '#8f1d15', 1);
        const ink = (pts, wd) => { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let k = 2; k < pts.length; k += 4) c.quadraticCurveTo(pts[k], pts[k + 1], pts[k + 2], pts[k + 3]); c.strokeStyle = '#1d1a17'; c.lineWidth = wd; c.lineCap = 'round'; c.stroke(); };
        ink([px + 5, y - 53, px + 10, y - 55, px + 15, y - 52], 2.2);               // a brush line on top
        ink([px + 10, y - 51, px + 11, y - 44, px + 9, y - 36], 2.6);                // the long stroke down
        if (i % 2) { ink([px + 5, y - 46, px + 7, y - 43, px + 6, y - 40], 2); ink([px + 15, y - 47, px + 14, y - 43, px + 16, y - 39], 2); }
        else { ink([px + 4, y - 44, px + 10, y - 45, px + 16, y - 43], 2); D.circle(c, px + 15, y - 37, 1.6, '#1d1a17'); }
      }
      block(c, x, y + 8, w, h - 8, 14, '#6b4a2f', 3);
      D.rr(c, x + 16, y - 6, 66, 26, 1, '#e8473a', '#8f1d15', 1);
      c.beginPath(); c.moveTo(x + 28, y + 2); c.quadraticCurveTo(x + 40, y - 1, x + 52, y + 3); c.moveTo(x + 40, y + 2); c.quadraticCurveTo(x + 42, y + 9, x + 38, y + 16); c.moveTo(x + 58, y + 4); c.quadraticCurveTo(x + 62, y + 8, x + 60, y + 14);
      c.strokeStyle = '#1d1a17'; c.lineWidth = 3; c.lineCap = 'round'; c.stroke();
      D.rr(c, x + w - 64, y - 2, 24, 16, 3, '#2a2d33', '#111', 1); D.ell(c, x + w - 52, y + 4, 7, 4, '#0d0e10');
      D.line(c, [x + w - 32, y + 12, x + w - 12, y - 4], '#c9a24a', 3); D.line(c, [x + w - 34, y + 14, x + w - 30, y + 10], '#1d1a17', 4);
    },
    // The tall wooden shelf behind the stall (a thing, tt_shelf): three levels of cardboard boxes of banh chung, a
    // gap on the top level at the left; a rope tied to the right post, its cut end hanging down.
    tet_shelf(c, x, y, w, h) {
      const top = y - 80;   // kept low so the top level and the rope stay in view under the game bar
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x + 4, top, w - 8, h + 80 - 8, 3, 'rgba(60,35,15,.55)');
      for (const px of [x, x + w - 8]) D.rr(c, px, top - 4, 8, h + 84, 2, D.grad(c, top, y + h, ['#9a6a40', '#7a4e2c']), '#3a2412', 1.2);
      const levels = [top + 26, top + 54, top + 82];
      for (const ly of levels) D.rr(c, x + 2, ly, w - 4, 6, 2, '#a8754a', '#4a2e16', 1);
      const box = (bx, by, bw, bh) => { D.rr(c, bx, by - bh, bw, bh, 2, '#c99a62', '#6b4a2f', 1.2); D.line(c, [bx + 3, by - bh + 4, bx + bw - 3, by - bh + 4], 'rgba(255,255,255,.3)', 1.5); D.line(c, [bx + bw / 2, by - bh, bx + bw / 2, by - bh + 6], '#8a6a3a', 2); D.rr(c, bx + bw / 2 - 7, by - bh / 2 - 3, 14, 6, 1, '#3f8f48'); };
      // top level: a gap on the left, then two boxes
      box(x + 60, levels[0], 42, 20); box(x + 106, levels[0], 46, 21);
      for (let i = 0; i < 3; i++) box(x + 10 + i * 50, levels[1], 44, 22);
      for (let i = 0; i < 3; i++) box(x + 10 + i * 50, levels[2], 44, 22);
      // the rope: tied round the right post, the end hanging straight, cut clean
      D.line(c, [x + w - 8, top + 14, x + w - 1, top + 16], '#d9c08a', 4);
      D.ell(c, x + w - 4, top + 15, 6, 4, null, '#a88a50', 2);
      c.beginPath(); c.moveTo(x + w - 2, top + 18); c.quadraticCurveTo(x + w + 8, top + 36, x + w + 4, top + 56); c.strokeStyle = '#d9c08a'; c.lineWidth = 4; c.stroke();
      D.line(c, [x + w + 1, top + 56, x + w + 7, top + 56], '#efe2bf', 2);
    },
    // The spilled rice flour (flat; a thing, tt_flour, and in the film): white from the foot of the shelf to the
    // back door, the burst bag at the left edge, ONE line of big zigzag prints going right, to the back door.
    tet_flour(c, x, y, w, h) {
      const r = rngOf(31);
      c.beginPath(); c.moveTo(x + 10, y + h * 0.5);
      const pts = 18;
      for (let i = 0; i <= pts; i++) { const a = Math.PI + (i / pts) * Math.PI * 2, rx = w / 2 - 4 - r() * 10, ry = h / 2 - 2 - r() * 8; c.lineTo(x + w / 2 + Math.cos(a) * rx, y + h / 2 + Math.sin(a) * ry); }
      c.closePath(); c.fillStyle = 'rgba(250,248,240,.95)'; c.fill();
      for (let i = 0; i < 40; i++) D.circle(c, x + r() * w, y + r() * h, 1.5 + r() * 2, 'rgba(250,248,240,.8)');
      // the burst bag
      c.save(); c.translate(x + 22, y + 22); c.rotate(-0.5);
      D.rr(c, -16, -12, 34, 24, 4, '#e8dcc0', '#9a8a62', 1.2); D.line(c, [-10, -4, 8, -4], '#c94a3a', 3);
      c.restore();
      // one line of prints: toes to the right
      const print = (px, py, rot) => {
        c.save(); c.translate(px, py); c.rotate(rot);
        D.rr(c, -15, -6, 30, 12, 6, 'rgba(150,140,125,.28)', 'rgba(120,110,95,.75)', 1.4);
        for (let k = 0; k < 5; k++) D.line(c, [-10 + k * 5, -4, -7.5 + k * 5, -1, -10 + k * 5, 2, -7.5 + k * 5, 4], 'rgba(110,100,85,.8)', 1.2);
        c.restore();
      };
      for (let i = 0; i < 6; i++) print(x + 50 + i * (w - 80) / 5, y + h * 0.62 - i * 4 + (i % 2 ? -12 : 10), -0.08);
    },
    // A nail on the wooden post next to the back door: nothing hangs on it now (flat, on the wall; a thing, tt_nail).
    tet_nail(c, x, y, w, h) {
      D.rr(c, x + w / 2 - 9, y - 6, 18, h + 10, 2, '#7a4e2c', '#3a2412', 1.2);
      D.line(c, [x + w / 2 - 6, y, x + w / 2 - 6, y + h], 'rgba(255,255,255,.15)', 2);
      D.circle(c, x + w / 2, y + h * 0.35, 3, '#c9ced6', '#555', 1); D.line(c, [x + w / 2, y + h * 0.35, x + w / 2 + 5, y + h * 0.35 + 2], '#9aa3ad', 2);
    },
    // The table for wrapping banh chung: piles of dong leaves, a square wooden mould, strings, sticky rice in a basket.
    tet_wraptable(c, x, y, w, h) {
      block(c, x, y, w, h, 24, '#8a5a32', 4);
      for (let i = 0; i < 6; i++) leafD(c, x + 10, y - 16 + i * 3, 52, -0.05 + i * 0.03, i % 2 ? '#3f8f48' : '#4fa356');
      D.rr(c, x + 74, y - 22, 34, 30, 2, null, '#c99a62', 5); D.rr(c, x + 74, y - 22, 34, 30, 2, null, '#6b4a2f', 1);
      D.ell(c, x + w - 46, y - 6, 26, 14, '#b9864a', '#6b4a2f', 1.5); D.ell(c, x + w - 46, y - 8, 21, 10, '#f6f3ea');
      for (let i = 0; i < 20; i++) D.circle(c, x + w - 62 + (i * 7) % 32, y - 12 + (i * 5) % 9, 1.2, '#e8e2d0');
      D.ell(c, x + w - 98, y + 4, 12, 7, '#7a4e2c', '#3a2412', 1); D.ell(c, x + w - 98, y + 3, 9, 5, '#d9b84a');
      for (const [rx, ry] of [[x + w - 14, y - 16], [x + 120, y + 6]]) { D.ell(c, rx, ry, 7, 5, '#d8342a', '#8f1d15', 1); D.ell(c, rx, ry, 2.5, 1.5, '#7a1a12'); }
    },
    // Bundles of dong leaves tied with strings, lying on the floor.
    tet_leaves(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 4, w / 2, 7);
      for (let b = 0; b < 3; b++) {
        const bx = x + 6 + b * (w - 20) / 3, by = y + h * 0.3 + (b % 2) * 12;
        for (let i = 0; i < 7; i++) leafD(c, bx, by + i * 2.5, w * 0.42, 0.25 - i * 0.04, i % 2 ? '#3f8f48' : '#55a95c');
        D.line(c, [bx + w * 0.18, by - 4, bx + w * 0.16, by + 22], '#d9c08a', 2.5);
      }
    },
    // The public water tap on its post, a grey bucket under it, a milky white puddle (a thing, tt_tap).
    tet_tap(c, x, y, w, h) {
      D.ell(c, x + w / 2, y + h * 0.7, w * 0.62, h * 0.32, 'rgba(235,235,225,.85)', 'rgba(150,150,140,.6)', 1);
      D.rr(c, x + 10, y - 52, 16, h + 40, 3, D.grad(c, y - 52, y + h, ['#b9bab2', '#8e8f88']), '#5f605a', 1.5);
      D.rr(c, x + 18, y - 40, 34, 7, 3, '#9aa3ad', '#555', 1); D.rr(c, x + 48, y - 40, 7, 16, 2, '#9aa3ad', '#555', 1);
      D.rr(c, x + 44, y - 46, 15, 6, 2, '#d8342a', '#8f1d15', 1);
      const bx = x + w / 2 + 6, by = y + h * 0.42;
      D.poly(c, [bx - 20, by - 26, bx + 20, by - 26, bx + 15, by + 10, bx - 15, by + 10], '#7f878d', '#3d434a', 1.5);
      D.ell(c, bx, by - 26, 20, 6, '#6f777d', '#3d434a', 1.5); D.ell(c, bx, by - 26, 16, 4, '#e3e8ea');
      c.beginPath(); c.arc(bx, by - 26, 18, Math.PI, 0); c.strokeStyle = '#3d434a'; c.lineWidth = 1.5; c.stroke();
      for (let k = 0; k < 3; k++) D.circle(c, x + 51, y - 18 + k * 7, 1.6, 'rgba(120,190,230,.9)');
    },
    // A big aluminium pot for boiling banh chung, lid on, set on bricks with firewood under it (not lit).
    tet_pot(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 4, 8);
      for (let i = 0; i < 3; i++) D.rr(c, x + 8 + i * (w - 34) / 2, y + h - 22, 26, 18, 2, '#b8664a', '#6a3418', 1);
      for (let i = 0; i < 4; i++) D.rr(c, x + 22 + i * 24, y + h - 14 - (i % 2) * 4, 34, 7, 3, '#8a5a32', '#4a2e16', 1);
      const cx = x + w / 2, top = y - 60;
      D.rr(c, cx - 50, top + 10, 100, h + 40, 8, D.grad(c, top, y + h, ['#e3e6ea', '#a9afb6', '#8e949b']), '#5f666c', 1.5);
      D.ell(c, cx, top + 10, 50, 12, '#c9ced6', '#5f666c', 1.5); D.ell(c, cx, top + 6, 8, 4, '#3a3f46');
      for (const sx of [-58, 50]) D.rr(c, cx + sx, top + 22, 8, 12, 3, '#9aa3ad', '#5f666c', 1);
      D.line(c, [cx - 36, top + 30, cx - 36, top + h + 30], 'rgba(255,255,255,.45)', 4);
    },
    // Footprints across the back alley (flat; only a picture): white flour prints from the door on the left, fading,
    // to the tap; from the tap, a line of dark wet prints to the door on the right. The box starts at tile (1, 1.6).
    tet_trail(c, x, y, w, h) {
      const T = 64;
      const at = (tx, ty) => [x + (tx - 1) * T, y + (ty - 1.6) * T];
      const step = (px, py, rot, col, a) => { c.save(); c.translate(px, py); c.rotate(rot); D.rr(c, -11, -4.5, 22, 9, 4.5, col.replace('A', a)); c.restore(); };
      for (let i = 0; i < 8; i++) {                       // flour: from (1.2, 3.5) to (8.0, 2.6), fading
        const t = i / 7, [px, py] = at(1.5 + t * 6.3, 3.4 - t * 0.9 + (i % 2 ? -0.16 : 0.16));
        step(px, py, -0.13, 'rgba(250,248,240,A)', (0.85 - t * 0.6).toFixed(2));
      }
      for (let i = 0; i < 12; i++) {                      // wet: from the tap (9.6, 2.6) to the door (18.6, 4.5)
        const t = i / 11, [px, py] = at(9.8 + t * 8.6, 2.7 + t * 1.8 + (i % 2 ? -0.16 : 0.16));
        step(px, py, 0.2, 'rgba(60,62,66,A)', (0.55 - t * 0.25).toFixed(2));
      }
    },
    // Trees in pots at the flower market: pink peach flowers, yellow apricot flowers, kumquat trees.
    tet_peach(c, x, y, w, h) { flowerTree(c, x, y, w, h, ['#f6b6c8', '#f39ab5', '#fbd0dc', '#ee86a6'], Math.round(x + y)); },
    tet_apricot(c, x, y, w, h) { flowerTree(c, x, y, w, h, ['#ffe066', '#f9cf2a', '#fff0a0', '#f7d038'], Math.round(x * 3 + y)); },
    tet_kumquat(c, x, y, w, h) { kumquat(c, x, y, w, h); },
    // In the film: the cardboard box of banh chung, and the red cloth money bag with a gold PHUC and a strap.
    tet_box(c, x, y, w, h) {
      D.rr(c, x, y - h * 0.5, w, h * 1.3, 2, '#c99a62', '#6b4a2f', 1.5); D.rr(c, x, y - h * 0.5, w, h * 0.45, 2, '#d9ad74', '#6b4a2f', 1.2);
      D.line(c, [x + w / 2, y - h * 0.5, x + w / 2, y - h * 0.05], '#8a6a3a', 2); D.rr(c, x + w / 2 - 8, y + h * 0.2, 16, 9, 1, '#3f8f48');
    },
    tet_moneybag(c, x, y, w, h) {
      c.beginPath(); c.arc(x + w / 2, y - 2, w * 0.35, Math.PI, 0); c.strokeStyle = '#8f1d15'; c.lineWidth = 2; c.stroke();
      D.rr(c, x, y, w, h, 6, D.grad(c, y, y + h, ['#e8493c', '#b8261e']), '#7a1a12', 1.5);
      D.circle(c, x + w / 2, y + h * 0.55, w * 0.26, '#f0b429', '#8a6a1c', 1);
      D.text(c, 'PHÚC', x + w / 2, y + h * 0.56, 6, '#8f1d15', 'center', true);
    },
  }, { tet_chungstall: 64, tet_crane: 10, tet_bakerystall: 62, tet_mutstall: 66, tet_calligraphy: 66, tet_shelf: 84, tet_wraptable: 34, tet_leaves: 16, tet_tap: 56, tet_pot: 64, tet_peach: 80, tet_apricot: 80, tet_kumquat: 56, tet_box: 20, tet_moneybag: 8 });

  // ---- the looks of the four places -----------------------------------------------------------------
  A.addStyles({
    floors: {
      // Old red brick squares with dark grout, red paper scraps of firecrackers and a few dong leaves: the market lane.
      tet_bricks(c, T) {
        c.fillStyle = '#7a3a2a'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(41), S = 32;
        for (let j = 0; j * S < 7 * T; j++) for (let i = 0; i * S < 18 * T; i++) {
          c.fillStyle = D.shade('#b65a42', (r() - 0.5) * 0.14); c.fillRect(T + i * S + 1.5, T + j * S + 1.5, S - 3, S - 3);
          if (r() < 0.12) { c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(T + i * S + 4, T + j * S + 4, S - 10, S - 10); }
        }
        for (let i = 0; i < 70; i++) { const x = T + r() * 18 * T, y = T + r() * 7 * T; c.save(); c.translate(x, y); c.rotate(r() * 3); c.fillStyle = r() < 0.7 ? '#e8493c' : '#f0b429'; c.fillRect(-3, -1.5, 6, 3); c.restore(); }
        for (let i = 0; i < 9; i++) leafD(c, T + r() * 18 * T, T + 20 + r() * 6.5 * T, 22, r() * 6, 'rgba(70,140,70,.75)');
      },
      // Dark old planks with two straw mats: behind the banh chung stall.
      tet_planks(c, T) {
        const tones = ['#5d4330', '#664a34', '#57402e', '#6e5038'], r = rngOf(43);
        for (let y = T; y < 8 * T; y += 28) for (let x = T - r() * 90; x < 19 * T;) {
          const len = 90 + r() * 120, x0 = Math.max(T, x), x1 = Math.min(19 * T, x + len);
          c.fillStyle = tones[Math.floor(r() * 4)]; c.fillRect(x0, y, x1 - x0, 28);
          D.line(c, [x0, y, x1, y], 'rgba(0,0,0,.35)', 1.5); if (x1 < 19 * T) D.line(c, [x1, y, x1, y + 28], 'rgba(0,0,0,.35)', 1.5);
          if (r() < 0.4) D.circle(c, x0 + 10 + r() * (x1 - x0 - 20), y + 14, 2.5, 'rgba(0,0,0,.3)');
          x += len;
        }
        for (const [mx, my, mw, mh] of [[3.2, 4.2, 3.4, 1.6], [9.6, 6.2, 3.0, 1.4]]) {
          D.rr(c, mx * T, my * T, mw * T, mh * T, 4, '#d8c08a', '#9a7f4a', 2);
          for (let k = 6; k < mw * T; k += 8) D.line(c, [mx * T + k, my * T + 3, mx * T + k, my * T + mh * T - 3], 'rgba(150,110,50,.45)', 1.2);
          D.rr(c, mx * T + 4, my * T + 4, mw * T - 8, mh * T - 8, 3, null, '#b8433a', 1.5);
        }
      },
      // Grey cement with damp dark patches and a small drain along the bottom: the back alley.
      tet_cement(c, T) {
        c.fillStyle = D.grad(c, T, 8 * T, ['#a9aca8', '#9a9d99']); c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(47);
        for (let i = 0; i < 300; i++) D.circle(c, T + r() * 18 * T, T + r() * 7 * T, 0.8 + r() * 1.5, 'rgba(0,0,0,.08)');
        for (let i = 0; i < 9; i++) D.ell(c, T + r() * 18 * T, T + r() * 7 * T, 30 + r() * 50, 12 + r() * 16, 'rgba(70,75,80,.12)');
        for (let x = T; x < 19 * T; x += 128) D.line(c, [x, T, x + 4, 8 * T], 'rgba(0,0,0,.12)', 1.5);
        c.fillStyle = '#6f7470'; c.fillRect(T, 7.6 * T, 18 * T, 14); c.fillStyle = '#4a4f4c'; c.fillRect(T, 7.6 * T + 3, 18 * T, 8);
        for (let x = T + 20; x < 19 * T; x += 40) D.rr(c, x, 7.6 * T + 2, 26, 10, 2, null, '#8f9490', 1.5);
      },
      // A grey stone path with pink peach petals and yellow apricot petals blown on it: the flower market.
      tet_petals(c, T) {
        c.fillStyle = '#8f8c86'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(53);
        for (let j = 0; j < 14; j++) for (let x = T - (j % 2) * 24; x < 19 * T; x += 48) { c.fillStyle = D.shade('#b5b1a8', (r() - 0.5) * 0.1); c.fillRect(Math.max(T, x + 2), T + j * 32 + 2, 44, 28); }
        for (let i = 0; i < 160; i++) D.ell(c, T + r() * 18 * T, T + r() * 7 * T, 3, 2, ['#f6b6c8', '#f39ab5', '#fbd0dc'][i % 3]);
        for (let i = 0; i < 60; i++) D.ell(c, T + r() * 18 * T, T + r() * 7 * T, 3, 2, ['#ffe066', '#f9cf2a'][i % 2]);
        for (let i = 0; i < 12; i++) leafD(c, T + r() * 18 * T, T + r() * 7 * T, 14, r() * 6, 'rgba(90,150,70,.7)');
      },
    },
    walls: {
      // A tarp wall of blue and red stripes, with bundles of dong leaves and rolls of red strings hanging on it.
      tet_tarp(c, room, W, T) {
        for (let x = 0; x < W; x += 40) { c.fillStyle = (x / 40) % 2 ? '#c3322a' : '#3f6ea8'; c.fillRect(x, 0, 40, T); }
        for (let x = 0; x < W; x += 40) { D.line(c, [x + 4, 0, x + 4, T], 'rgba(255,255,255,.12)', 3); c.fillStyle = 'rgba(0,0,0,.1)'; c.fillRect(x + 30, 0, 10, T); }
        c.fillStyle = 'rgba(0,0,0,.15)'; for (let y = 10; y < T; y += 18) c.fillRect(0, y, W, 2);
        for (const tx of [2.6, 7.4, 16.2]) {
          const px = tx * T;
          D.line(c, [px, 4, px, 14], '#5a3a1c', 1.5);
          for (let i = 0; i < 5; i++) leafD(c, px - 2, 14 + i * 3, 30, 1.3 + i * 0.12, i % 2 ? '#3f8f48' : '#55a95c');
          D.line(c, [px - 6, 22, px + 8, 22], '#d9c08a', 2);
        }
        for (const tx of [4.8, 9.6]) { D.line(c, [tx * T, 4, tx * T, 18], '#5a3a1c', 1.5); D.ell(c, tx * T, 26, 10, 8, '#d8342a', '#7a1a12', 1.2); D.ell(c, tx * T, 26, 4, 3, '#7a1a12'); }
        c.fillStyle = '#4a2e16'; c.fillRect(T, T - 8, W - 2 * T, 8);
      },
    },
    around: {
      // The roofs of other stalls along the top (tin and striped tarps) with strings of red lanterns; on the sides
      // and at the bottom, more stalls with baskets of fruit, and a red banner HAPPY NEW YEAR over the bottom ones.
      tet_market(c, room, W, H, T) {
        const r = rngOf(59);
        c.fillStyle = '#7a8088'; c.fillRect(0, 0, W, T);
        for (let x = 0, k = 0; x < W; k++) {
          const ww = 110 + r() * 80;
          if (k % 3 === 1) { for (let s = 0; s < ww; s += 16) { c.fillStyle = (s / 16) % 2 ? '#3f6ea8' : '#e8e4da'; c.fillRect(x + s, 0, 16, T - 6); } }
          else if (k % 3 === 2) { for (let s = 0; s < ww; s += 16) { c.fillStyle = (s / 16) % 2 ? '#c3322a' : '#f2d27a'; c.fillRect(x + s, 0, 16, T - 6); } }
          else { c.fillStyle = '#9aa0a6'; c.fillRect(x, 0, ww, T - 6); for (let s = 4; s < ww; s += 8) D.line(c, [x + s, 0, x + s, T - 6], 'rgba(0,0,0,.18)', 2); }
          D.line(c, [x, 0, x, T - 6], 'rgba(0,0,0,.35)', 2);
          x += ww;
        }
        c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, T - 8, W, 8);
        lanternString(c, 0.4 * T, 6.6 * T, 6, 10, 4); lanternString(c, 14.4 * T, 19.6 * T, 6, 10, 4);
        // sides and bottom: other stalls seen from above
        const stall = (x, y, w, h, col) => {
          D.rr(c, x, y, w, h, 3, col, D.shade(col, -0.35), 1.5);
          for (let s = 6; s < w; s += 12) D.line(c, [x + s, y + 2, x + s, y + h - 2], 'rgba(255,255,255,.15)', 3);
        };
        c.fillStyle = '#5d6168'; c.fillRect(0, T, T, H - T); c.fillRect(W - T, T, T, H - T); c.fillRect(0, H - T, W, T);
        for (let y = T; y < H - T; y += 72) { stall(4, y + 4, T - 12, 64, ['#3f6ea8', '#c3322a', '#4f9a6b'][(y / 72) % 3 | 0]); if (y + 36 < 4 * T || y > 5 * T) stall(W - T + 8, y + 4, T - 12, 64, ['#e8833a', '#3f6ea8', '#8e5bb5'][(y / 72) % 3 | 0]); }
        for (let x = 0; x < W; x += 96) {
          stall(x + 4, H - T + 10, 88, T - 14, ['#c3322a', '#3f6ea8', '#f0b429', '#4f9a6b'][(x / 96) % 4]);
          for (let k = 0; k < 3; k++) { D.circle(c, x + 22 + k * 24, H - T + 30, 9, '#b9864a', '#6b4a2f', 1); for (let f = 0; f < 4; f++) D.circle(c, x + 18 + k * 24 + (f % 2) * 7, H - T + 26 + (f >> 1) * 7, 3, ['#f2992e', '#e8473a', '#f7d038', '#9ad08a'][(k + f) % 4]); }
        }
        c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(T - 6, T, 6, H - 2 * T); c.fillRect(W - T, T, 6, H - 2 * T); c.fillRect(T - 6, H - T, W - 2 * T + 12, 6);
        // the red banner HAPPY NEW YEAR over the stalls at the bottom
        D.rr(c, 7.4 * T, H - T + 14, 5.2 * T, 32, 4, '#d8342a', '#7a1a12', 2);
        D.text(c, 'HAPPY NEW YEAR', 10 * T, H - T + 31, 18, '#ffd84a', 'center', true);
      },
      // The backs of the stalls: tin walls, an old tarp, stacked plastic crates and a washing line with towels along
      // the top; grey concrete walls with a little moss round the alley.
      tet_backyard(c, room, W, H, T) {
        c.fillStyle = '#8e9aa6'; c.fillRect(0, 0, W, T);
        for (let x = 0; x < W; x += 10) D.line(c, [x, 0, x, T], x % 20 ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.16)', 3);
        for (const [tx, tw, col] of [[2.4, 2.6, '#3f6ea8'], [11.2, 2.2, '#6a8a5a'], [16.4, 2.4, '#b8433a']]) {
          D.poly(c, [tx * T, 4, (tx + tw) * T, 8, (tx + tw) * T - 10, T - 8, tx * T + 6, T - 4], col, D.shade(col, -0.3), 1.5);
          D.line(c, [tx * T + 20, 10, tx * T + 30, T - 10], 'rgba(255,255,255,.18)', 3);
        }
        for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) D.rr(c, 6.0 * T + i * 34, T - 26 - j * 22, 32, 20, 2, j ? '#3f7fc0' : '#d8342a', 'rgba(0,0,0,.35)', 1.2);
        D.line(c, [12.0 * T, 12, 15.6 * T, 14], '#5a3a1c', 1.2);
        for (const [k, col] of [[0, '#f2d27a'], [1, '#9ad0e8'], [2, '#f6b6c8']]) D.rr(c, 12.4 * T + k * 56, 13, 34, 24, 2, col, 'rgba(0,0,0,.25)', 1);
        c.fillStyle = '#9d9a90'; c.fillRect(0, T, T, H - T); c.fillRect(W - T, T, T, H - T); c.fillRect(0, H - T, W, T);
        const r = rngOf(61);
        for (let i = 0; i < 260; i++) { const side = i % 3, x = side === 0 ? r() * T : side === 1 ? W - r() * T : r() * W, y = side === 2 ? H - r() * T : T + r() * (H - T); D.circle(c, x, y, 0.8 + r() * 1.2, 'rgba(0,0,0,.12)'); }
        for (let i = 0; i < 26; i++) { const side = i % 3, x = side === 0 ? r() * T * 0.5 : side === 1 ? W - r() * T * 0.5 : r() * W, y = side === 2 ? H - T + 4 + r() * 10 : T + r() * (H - 2 * T); D.ell(c, x, y, 10 + r() * 10, 5, 'rgba(80,130,60,.4)'); }
        c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(T - 6, T, 6, H - 2 * T); c.fillRect(W - T, T, 6, H - 2 * T); c.fillRect(T - 6, H - T, W - 2 * T + 12, 6);
      },
      // Rows of peach, apricot and kumquat trees for sale along the top, red lanterns over them, a bicycle carrying a
      // peach branch; low pots of yellow chrysanthemums on the sides and at the bottom.
      tet_garden(c, room, W, H, T) {
        c.fillStyle = D.grad(c, 0, T, ['#cfe8f2', '#e9f0dc']); c.fillRect(0, 0, W, T);
        const r = rngOf(67);
        for (let x = 10; x < W; x += 26 + r() * 16) {
          const kind = Math.floor(r() * 3), cx = x, cy = 22 + r() * 18;
          D.line(c, [cx, T - 4, cx, cy], '#6b4428', 3);
          if (kind === 2) { D.circle(c, cx, cy, 14, '#2f7d3d'); for (let k = 0; k < 7; k++) D.circle(c, cx + (r() - 0.5) * 20, cy + (r() - 0.5) * 18, 2.6, '#f2992e'); }
          else for (let k = 0; k < 9; k++) D.circle(c, cx + (r() - 0.5) * 26, cy + (r() - 0.5) * 22, 3.6, kind ? ['#ffe066', '#f9cf2a'][k % 2] : ['#f6b6c8', '#ee86a6'][k % 2]);
        }
        lanternString(c, 0.2 * T, 9.2 * T, 4, 8, 5); lanternString(c, 10.8 * T, 19.8 * T, 4, 8, 5);
        // the bicycle with a peach branch on its back
        const bx = 15.2 * T, by = T - 12;
        D.circle(c, bx, by, 10, null, '#2a2d33', 2.5); D.circle(c, bx + 40, by, 10, null, '#2a2d33', 2.5);
        D.line(c, [bx, by, bx + 16, by - 14, bx + 34, by - 14, bx + 40, by], '#3f7fc0', 3); D.line(c, [bx + 16, by - 14, bx + 22, by], '#3f7fc0', 3);
        D.line(c, [bx - 2, by - 12, bx - 26, by - 44], '#6b4428', 2.5);
        for (let k = 0; k < 10; k++) D.circle(c, bx - 26 + (r() - 0.3) * 26, by - 44 + (r() - 0.5) * 22, 3.4, ['#f6b6c8', '#ee86a6'][k % 2]);
        c.fillStyle = '#7fae66'; c.fillRect(0, T, T, H - T); c.fillRect(W - T, T, T, H - T); c.fillRect(0, H - T, W, T);
        const pot = (x, y) => {
          D.poly(c, [x - 12, y - 4, x + 12, y - 4, x + 9, y + 12, x - 9, y + 12], '#b8643a', '#6a3418', 1);
          D.circle(c, x, y - 12, 12, '#3f8f48');
          for (let k = 0; k < 6; k++) D.circle(c, x + (r() - 0.5) * 16, y - 14 + (r() - 0.5) * 12, 4, ['#f7d038', '#f2b81a'][k % 2]);
        };
        for (let y = T + 30; y < H - T; y += 50) { if (y < 3.6 * T || y > 5.4 * T) pot(T / 2, y); pot(W - T / 2, y); }
        for (let x = 30; x < W; x += 44) pot(x, H - T / 2 + 4);
        c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(T - 6, T, 6, H - 2 * T); c.fillRect(W - T, T, 6, H - 2 * T); c.fillRect(T - 6, H - T, W - 2 * T + 12, 6);
      },
    },
  });
})();
