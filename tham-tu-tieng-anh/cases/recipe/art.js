// Case "The Dark Stairs" — the pictures of its clues (notebook, map of the city, newspaper), the street map used in
// the direction challenges, the furniture of the restaurant and the looks of its four places: the dining room, the
// kitchen, the storeroom down the stone stairs and the back lane behind the shops.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const A = TT.art, D = A.draw;
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  const txt = (x, y, s, size, fill, extra) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" font-family="Arial" ${extra || ''}>${s}</text>`;
  function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

  // ---- small pieces of the clue pictures -------------------------------------------------------------
  // A folded paper crane with a word on its wing (white paper, blue ink, as every crane of the season).
  const crane = (x, y, k, word) => `<path d="M${x - 30 * k} ${y + 8 * k} L${x - 4 * k} ${y - 30 * k} L${x + 8 * k} ${y + 4 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 8 * k} ${y + 6 * k} L${x + 26 * k} ${y - 26 * k} L${x + 22 * k} ${y + 8 * k} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x + 22 * k} ${y + 8 * k} L${x - 4 * k} ${y + 22 * k} Z" fill="#dfe4ea" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x + 22 * k} ${y + 8 * k} L${x + 42 * k} ${y - 16 * k} L${x + 34 * k} ${y + 10 * k} Z M${x + 42 * k} ${y - 16 * k} L${x + 52 * k} ${y - 10 * k} L${x + 42 * k} ${y - 9 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x - 50 * k} ${y - 8 * k} L${x - 26 * k} ${y} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <text x="${x - 9 * k}" y="${y - 2 * k}" font-size="${10 * k}" text-anchor="middle" fill="#2f5fb0" font-weight="700" font-family="Arial" transform="rotate(-52 ${x - 9 * k} ${y - 2 * k})">${word}</text>`;
  // Stone steps going down to the right, seen from the side: (x, y) the top of the first step.
  const steps = (x, y, n, sw, sh, col) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * sw}" y="${y + i * sh}" width="${200}" height="${sh + 1}" fill="${col[i % 2]}"/><path d="M${x + i * sw} ${y + i * sh} H${x + i * sw + 200}" stroke="rgba(255,255,255,.25)" stroke-width="1.5"/>`).join('');
  // A small red book with worn corners.
  const redbook = (x, y, w, h, a) => `<g transform="rotate(${a || 0} ${x + w / 2} ${y + h / 2})"><rect x="${x + 3}" y="${y + 3}" width="${w}" height="${h}" rx="2" fill="rgba(0,0,0,.25)"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#b3302b" stroke="#6e1b17" stroke-width="1.5"/><rect x="${x}" y="${y}" width="${w * 0.14}" height="${h}" fill="#8e2420"/>
    <rect x="${x + w * 0.3}" y="${y + h * 0.3}" width="${w * 0.55}" height="${h * 0.2}" rx="1" fill="#e9c66a" opacity=".85"/>
    <path d="M${x + w - 6} ${y} L${x + w} ${y + 6} M${x + w - 5} ${y + h} L${x + w} ${y + h - 5}" stroke="#e8b8a0" stroke-width="2"/></g>`;
  // Leaves of old vegetables, a little brown.
  const leaves = (x, y, n, seed) => { const r = rng(seed); return Array.from({ length: n }, () => { const lx = x + (r() - 0.5) * 70, ly = y + (r() - 0.5) * 16, a = (r() - 0.5) * 80; return `<ellipse cx="${lx}" cy="${ly}" rx="11" ry="5" fill="${['#7ea44f', '#93a95a', '#a89a55'][Math.floor(r() * 3)]}" stroke="#5d6b32" stroke-width="1" transform="rotate(${a} ${lx} ${ly})"/>`; }).join(''); };

  Object.assign(TT.art.clues, {
    // The cover: the dark stone stairs, the bulb hanging a little crooked with its screw showing, a torch's beam.
    rc_bulb: svg(`<rect width="160" height="120" fill="#2a2320"/>
      ${Array.from({ length: 6 }, (_, j) => Array.from({ length: 8 }, (_, i) => `<rect x="${i * 22 - (j % 2) * 11}" y="${j * 12}" width="21" height="11" fill="${['#4a3328', '#553a2d', '#43302a'][(i + j) % 3]}"/>`).join('')).join('')}
      ${steps(-6, 70, 6, 26, 9, ['#5b544e', '#4c4641'])}
      <path d="M0 120 L0 74 L160 74" fill="none"/>
      <path d="M44 0 L150 120 L86 120 Z" fill="rgba(255,236,160,.16)"/>
      <rect x="96" y="12" width="26" height="10" rx="3" fill="#7d7a74" stroke="#2f2c28" stroke-width="1.5"/>
      <g transform="rotate(14 109 22)"><rect x="103" y="22" width="12" height="10" fill="#b9b3a6" stroke="#4d4a44" stroke-width="1.2"/>
        <path d="M103 25 H115 M103 28 H115 M103 31 H115" stroke="#6c675e" stroke-width="1.2"/>
        <path d="M100 34 Q109 30 118 34 Q126 46 118 56 Q109 64 100 56 Q92 46 100 34 Z" fill="rgba(235,240,245,.55)" stroke="#9aa0a8" stroke-width="1.5"/>
        <path d="M105 40 Q109 50 113 40" stroke="#6c675e" stroke-width="1.2" fill="none"/></g>
      <path d="M122 40 l8 -3 M124 48 l9 1" stroke="#e9d27a" stroke-width="1.5" stroke-linecap="round"/>
      ${txt(46, 112, '?', 22, 'rgba(255,236,160,.5)', 'font-weight="700"')}`),
    // The top step from the side: the striped red rug half over the edge; a pale mark by the door where it should be.
    rc_rug: svg(`<rect width="160" height="120" fill="#3a302b"/><rect x="0" y="0" width="160" height="34" fill="#5a4235"/>
      <rect x="10" y="4" width="34" height="30" fill="#2b211c" stroke="#7a5a44" stroke-width="2"/>${txt(27, 22, 'DOOR', 7, '#b99a7a', 'font-weight="700"')}
      <rect x="0" y="34" width="160" height="38" fill="#7b736a"/><rect x="0" y="72" width="160" height="10" fill="#5b544e"/>
      ${steps(98, 82, 3, 26, 14, ['#6b645d', '#58524c'])}<rect x="0" y="82" width="98" height="38" fill="#1f1a17"/>
      <rect x="18" y="40" width="46" height="18" rx="2" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.5" stroke-dasharray="4 3"/>
      <path d="M58 44 H112 V72 H58 Z" fill="#c23a35" stroke="#7a1d1a" stroke-width="1.5"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${64 + i * 10} 44 V72" stroke="#f2d27a" stroke-width="2.5"/>`).join('')}
      <path d="M112 72 Q120 76 118 96 L88 96 Q90 80 58 72 Z" fill="#a8302c" stroke="#7a1d1a" stroke-width="1.5" transform="translate(0 0)"/>
      <path d="M112 72 H58 L64 96 H118 Q120 82 112 72 Z" fill="#9c2c28" stroke="#7a1d1a" stroke-width="1.5"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${64 + i * 10} 72 L${69 + i * 11} 96" stroke="#d9b862" stroke-width="2.5"/>`).join('')}
      <path d="M40 60 Q44 50 52 50" stroke="#fff" stroke-width="2" fill="none" marker-end=""/><path d="M50 46 L54 50 L48 53" stroke="#fff" stroke-width="2" fill="none"/>`),
    // A big padlock with small silver scratches round the keyhole; a thin bent wire in the corner.
    rc_lock: svg(`<rect width="160" height="120" fill="#c9b79c"/>${[0, 1, 2, 3].map(i => `<path d="M0 ${i * 30 + 15} H160" stroke="rgba(90,60,30,.15)" stroke-width="2"/>`).join('')}
      <rect x="20" y="52" width="120" height="16" rx="3" fill="#6b6f76" stroke="#3a3d42" stroke-width="2"/>
      <path d="M62 60 V30 Q62 12 80 12 Q98 12 98 30 V60" fill="none" stroke="#9aa0a8" stroke-width="9"/><path d="M62 60 V30 Q62 12 80 12 Q98 12 98 30 V60" fill="none" stroke="#c7ccd2" stroke-width="3"/>
      <rect x="50" y="52" width="60" height="54" rx="8" fill="#d0a13a" stroke="#7a5a10" stroke-width="2.5"/><rect x="54" y="56" width="10" height="46" rx="4" fill="rgba(255,255,255,.3)"/>
      <circle cx="80" cy="74" r="6" fill="#2a2216"/><rect x="77.5" y="76" width="5" height="14" rx="2" fill="#2a2216"/>
      ${[[68, 66, 74, 70], [88, 64, 94, 69], [86, 82, 93, 86], [69, 86, 75, 82], [80, 62, 84, 66]].map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}" stroke="#fff6d8" stroke-width="1.6" stroke-linecap="round"/>`).join('')}
      <path d="M118 112 Q126 96 140 100 Q150 104 146 94" stroke="#7d848c" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>`),
    // The delivery list pinned on the kitchen wall: Saturday is empty.
    rc_days: svg(`<rect width="160" height="120" fill="#e3ece9"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 16} 0 V120" stroke="#d2dcd9" stroke-width="1"/>`).join('')}
      <rect x="22" y="8" width="118" height="106" rx="2" fill="#fffdf4" stroke="#9a927f" stroke-width="1.5" transform="rotate(-2 80 60)"/>
      <g transform="rotate(-2 80 60)">${txt(81, 22, 'DELIVERIES', 9, '#3a2a1a', 'font-weight="700"')}
        <path d="M30 28 H132" stroke="#9a927f" stroke-width="1"/>
        ${[['Day', 'What', 'Who'], ['Mon', 'vegetables', 'Mr. Ba'], ['Tue', 'fish', 'Mrs. Lien'], ['Thu', 'vegetables', 'Mr. Ba'], ['Fri', 'rice noodles', 'Mr. Son'], ['Sat', '—', '—']].map((r, i) => `
          <text x="32" y="${40 + i * 13}" font-size="7.5" fill="${i ? (i === 5 ? '#c0392b' : '#333') : '#000'}" font-family="Arial" ${i ? '' : 'font-weight="700"'}>${r[0]}</text>
          <text x="56" y="${40 + i * 13}" font-size="7.5" fill="#333" font-family="Arial" ${i ? '' : 'font-weight="700"'}>${r[1]}</text>
          <text x="104" y="${40 + i * 13}" font-size="7.5" fill="#333" font-family="Arial" ${i ? '' : 'font-weight="700"'}>${r[2]}</text>
          <path d="M30 ${43 + i * 13} H132" stroke="#e0d8c4" stroke-width="1"/>`).join('')}
        <ellipse cx="80" cy="102" rx="34" ry="9" fill="none" stroke="#c0392b" stroke-width="1.8"/></g>
      <circle cx="80" cy="10" r="3.5" fill="#d9534f" stroke="#8f2f2c" stroke-width="1"/>`),
    // The paper of directions in blue-black handwriting; its lower corner turned up shows the green strip printed
    // on the back: GREEN FIELD VEGETABLES.
    rc_note: svg(`<rect width="160" height="120" fill="#6b645d"/>
      <path d="M12 8 H148 V92 L128 112 H12 Z" fill="#fffdf2" stroke="#9a927f" stroke-width="1.5"/>
      <path d="M80 8 V112" stroke="#e4dcc6" stroke-width="1.2"/>
      ${['Go out. Turn left.', 'Go along Bach Dang St.', 'Turn left: Nguyen Du St.', 'On your left, between', 'post office and café.', 'Behind it: green box. 2 pm'].map((l, i) => `<text x="18" y="${20 + i * 11}" font-size="7.6" fill="#1f2f5a" font-family="Comic Sans MS, Arial" font-style="italic">${l}</text>`).join('')}
      <path d="M148 92 L128 112 L120 84 Z" fill="#3e8f4e" stroke="#25602f" stroke-width="1.5"/>
      <rect x="4" y="88" width="104" height="26" rx="3" fill="#3e8f4e" stroke="#25602f" stroke-width="1.5" transform="rotate(-3 56 101)"/>
      <g transform="rotate(-3 56 101)">${txt(56, 99, 'GREEN FIELD', 10, '#fff', 'font-weight="700"')}${txt(56, 110, 'VEGETABLES', 10, '#fff', 'font-weight="700"')}</g>
      <path d="M128 112 Q134 100 148 92" stroke="#25602f" stroke-width="1.5" fill="none"/>`),
    // The crane with OLD on a stone step of the storeroom stairs.
    rc_crane: svg(`<rect width="160" height="120" fill="#3a302b"/>${steps(-10, 58, 4, 40, 18, ['#7b736a', '#6b645d'])}
      ${crane(84, 56, 1.2, 'OLD')}`),
    // The green box open: old vegetable leaves and the worn red recipe book.
    rc_book: svg(`<rect width="160" height="120" fill="#a9a196"/>${Array.from({ length: 5 }, (_, j) => Array.from({ length: 7 }, (_, i) => `<rect x="${i * 26 - (j % 2) * 13}" y="${j * 24}" width="24" height="22" rx="3" fill="${['#b6ada1', '#a39a8e', '#bdb4a8'][(i * 3 + j) % 3]}"/>`).join('')).join('')}
      <path d="M22 44 H138 L130 108 H30 Z" fill="#3f9a52" stroke="#24602f" stroke-width="2"/>
      <path d="M22 44 H138 L132 54 H28 Z" fill="#2f7c40"/>
      <path d="M24 44 L40 8 H150 L138 44 Z" fill="#4fae62" stroke="#24602f" stroke-width="2"/>
      ${leaves(80, 56, 10, 7)}${redbook(56, 50, 48, 32, -8)}${leaves(70, 82, 4, 11)}`),
    // The business card: QUACH PHAT COMPANY with a tall building, Khang, Assistant; a dirty footprint at its edge.
    rc_card: svg(`<rect width="160" height="120" fill="#8f8a80"/>
      <rect x="18" y="22" width="128" height="80" rx="5" fill="rgba(0,0,0,.3)" transform="rotate(-4 82 62)"/>
      <g transform="rotate(-4 80 60)"><rect x="14" y="18" width="128" height="80" rx="5" fill="#fbfaf6" stroke="#9a9488" stroke-width="1.5"/>
        <rect x="22" y="26" width="14" height="22" fill="#2f3440"/><rect x="36" y="34" width="8" height="14" fill="#4b5262"/>
        ${[0, 1, 2, 3].map(i => `<rect x="25" y="${29 + i * 4.6}" width="3" height="2.4" fill="#e9c66a"/><rect x="30" y="${29 + i * 4.6}" width="3" height="2.4" fill="#e9c66a"/>`).join('')}
        <text x="50" y="42" font-size="10.5" fill="#1d2230" font-family="Arial" font-weight="700">QUACH PHAT</text>
        <text x="50" y="52" font-size="8" fill="#1d2230" font-family="Arial" font-weight="700" letter-spacing="1">COMPANY</text>
        <path d="M22 60 H134" stroke="#c9a23a" stroke-width="1.5"/>
        <text x="78" y="78" font-size="14" fill="#222" font-family="Arial" text-anchor="middle" font-weight="700">Khang</text>
        <text x="78" y="90" font-size="9" fill="#555" font-family="Arial" text-anchor="middle">Assistant</text></g>
      <g opacity=".45" transform="rotate(30 140 98)"><ellipse cx="140" cy="94" rx="9" ry="13" fill="#4a3a2a"/><ellipse cx="140" cy="114" rx="7" ry="6" fill="#4a3a2a"/></g>`),
  });

  // ---- the street map of the neighbourhood (a picture, not a clue: the challenges show it with art: 'rc_map').
  // North at the top. Bach Dang Street across; Tran Hung Dao Street (left of the middle, the whole way down)
  // and Nguyen Du Street (right, going up) cross it. The old row of Bach Dang Street, west of Tran Hung Dao
  // Street: the detective's small yellow house, Hanh's Bakery right next to it, Mr. Thanh's small bookshop,
  // Kim's tea shop. Tu's Kitchen (red star) is further along, on the corner of Tran Hung Dao Street; Mrs. Oanh's
  // noodle shop is opposite it, the toy shop below it on Tran Hung Dao Street.
  // From the door of Tu's Kitchen, facing the street: turn left (east), along Bach Dang Street, left into Nguyen Du
  // Street (north): on the left, between the post office and the café, is the bookshop (not Mr. Thanh's one:
  // another bookshop, in Nguyen Du Street). "On your right" in Nguyen Du Street would be the flower shop, between
  // the bank and the pharmacy. Turning right at the door and left into Tran Hung Dao Street leads to the toy shop.
  // The back lane goes from the back of Tu's Kitchen to the back of that bookshop, in the same block.
  // A challenge picture is small, so the map asks for a bigger frame while it is shown (the <style> applies only
  // while this picture is on the screen).
  const shop = (x0, y0, x1, y1, col, label, extra, fs) => {
    const words = label.split('|'), f = fs || 8.6;
    return `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="2" fill="${col}" stroke="#6b5a48" stroke-width="1.2"/>
      ${words.map((w, i) => `<text x="${(x0 + x1) / 2}" y="${(y0 + y1) / 2 + f * 0.4 + (i - (words.length - 1) / 2) * (f + 1.4)}" font-size="${f}" text-anchor="middle" fill="#2a2016" font-family="Arial" font-weight="700">${w}</text>`).join('')}${extra || ''}`;
  };
  const tree = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5fae5a"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.45}" fill="#8fd17f"/>`;
  // The detective's house: small, yellow, a red roof and a green door.
  const house = (x0, x1) => `<path d="M${x0 - 1} 120 L${(x0 + x1) / 2} 104 L${x1 + 1} 120 Z" fill="#d9573f" stroke="#6b5a48" stroke-width="1.2" stroke-linejoin="round"/>
    <rect x="${x0}" y="119" width="${x1 - x0}" height="29" rx="1.5" fill="#f2d27a" stroke="#6b5a48" stroke-width="1.2"/>
    <rect x="${(x0 + x1) / 2 - 4}" y="134" width="8" height="14" fill="#3f8a4a" stroke="#2a5a30" stroke-width=".8"/>
    <rect x="${x0 + 3}" y="124" width="7" height="6" fill="#cfe8f8" stroke="#6b5a48" stroke-width=".6"/><rect x="${x1 - 10}" y="124" width="7" height="6" fill="#cfe8f8" stroke="#6b5a48" stroke-width=".6"/>`;
  TT.art.clues.rc_map = `<svg xmlns="http://www.w3.org/2000/svg" class="rc-map" viewBox="0 0 320 240"><style>.ch-art:has(> svg.rc-map){width:470px;height:352px;float:left;margin:0 22px 8px 0}</style>
    <rect width="320" height="240" fill="#e6dcc0"/>
    ${[[52, 22, 10], [88, 30, 10], [122, 18, 9], [70, 70, 9], [110, 66, 10], [140, 88, 7], [186, 24, 9], [194, 56, 8], [300, 226, 8], [304, 196, 7], [22, 214, 9], [44, 230, 7]].map(t => tree(...t)).join('')}
    <rect x="0" y="150" width="320" height="26" fill="#8b8f96"/><rect x="150" y="0" width="22" height="240" fill="#8b8f96"/><rect x="256" y="0" width="22" height="176" fill="#8b8f96"/>
    <path d="M0 163 H320" stroke="#fff" stroke-width="1.5" stroke-dasharray="7 6"/><path d="M161 0 V240" stroke="#fff" stroke-width="1.5" stroke-dasharray="7 6"/><path d="M267 0 V163" stroke="#fff" stroke-width="1.5" stroke-dasharray="7 6"/>
    <rect x="150" y="150" width="22" height="26" fill="#8b8f96"/><rect x="256" y="150" width="22" height="26" fill="#8b8f96"/>
    <text x="75" y="173" font-size="8" fill="#fff" font-family="Arial" font-weight="700" text-anchor="middle" letter-spacing="1">BACH DANG STREET</text>
    <text x="214" y="173" font-size="8" fill="#fff" font-family="Arial" font-weight="700" text-anchor="middle" letter-spacing="1">BACH DANG ST.</text>
    <text x="0" y="0" font-size="7.5" fill="#fff" font-family="Arial" font-weight="700" text-anchor="middle" transform="translate(158.5 64) rotate(-90)" letter-spacing=".5">TRAN HUNG DAO ST.</text>
    <text x="0" y="0" font-size="7.5" fill="#fff" font-family="Arial" font-weight="700" text-anchor="middle" transform="translate(264.5 112) rotate(-90)" letter-spacing=".5">NGUYEN DU ST.</text>
    <path d="M196 100 V80 H212" stroke="#c99a5a" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M196 100 V80 H212" stroke="#f3dcae" stroke-width="2.2" fill="none" stroke-dasharray="3 3"/>
    <text x="176" y="74" font-size="6.5" fill="#7a5226" font-family="Arial" font-style="italic">back lane</text>
    ${house(6, 34)}
    ${shop(36, 104, 82, 148, '#f6c9a8', 'HANH’S|BAKERY', '', 7.8)}
    ${shop(84, 104, 118, 148, '#c9b8e0', 'THANH’S|BOOKS', '', 6.2)}
    ${shop(120, 104, 148, 148, '#a8d8b0', 'KIM’S|TEA', '', 7)}
    ${shop(176, 100, 226, 148, '#f4e0a0', 'TU’S|KITCHEN', `<rect x="195" y="144" width="12" height="4" fill="#7a4a2a"/><path d="M185 103 l2.6 5.4 5.9 .8 -4.3 4.1 1 5.9 -5.2 -2.8 -5.2 2.8 1 -5.9 -4.3 -4.1 5.9 -.8 Z" fill="#d6332f" stroke="#7a1a18" stroke-width="1" transform="translate(182 103) scale(.72) translate(-185 -101)"/>`, 8.2)}
    ${shop(228, 104, 256, 150, '#d9c2a6', 'CAFÉ', '', 7.6)}
    ${shop(212, 56, 256, 100, '#b9d6f0', 'BOOK|SHOP')}
    ${shop(212, 8, 256, 52, '#f2d36b', 'POST|OFFICE', '', 8)}
    ${shop(278, 8, 318, 52, '#cfd8dc', 'BANK', '', 8)}
    ${shop(278, 56, 318, 100, '#f7c6d9', 'FLOWER|SHOP', '', 7.4)}
    ${shop(278, 104, 318, 150, '#c8e6c9', 'PHARMACY', '', 6.2)}
    ${shop(176, 178, 226, 212, '#f0b8a8', 'OANH’S|NOODLES', '', 7.2)}
    ${shop(176, 215, 226, 238, '#ffe0a3', 'TOY SHOP', '', 7.2)}
    ${shop(230, 178, 290, 226, '#e3f0f7', 'CLINIC')}
    ${shop(70, 178, 146, 222, '#d7e7b5', 'SUPERMARKET', '', 8)}
    <circle cx="20" cy="58" r="11" fill="#fffaf0" stroke="#6b5a48" stroke-width="1.2"/><path d="M20 49 L24 60 L20 57 L16 60 Z" fill="#d6332f"/>
    <text x="20" y="67" font-size="7" text-anchor="middle" fill="#2a2016" font-family="Arial" font-weight="700">N</text>
  </svg>`;

  // ---- furniture and things of the restaurant (drawn on the canvas, in pixels) ---------------------
  // A dining table seen a little from above, with legs at the front. z: how high its top is.
  const table3d = (c, x, y, w, h, z, col) => {
    const edge = D.shade(col, -0.36);
    D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
    for (const lx of [x + 6, x + w - 14]) D.rr(c, lx, y + h - z - 4, 8, z + 4, 2, D.shade(col, -0.3), edge, 1.5);
    D.rr(c, x, y - z, w, h, 6, D.grad(c, y - z, y - z + h, [D.shade(col, 0.07), col, D.shade(col, -0.05)]), edge, 1.5);
    D.rr(c, x + 1, y + h - z - 2, w - 2, 9, 3, D.shade(col, -0.2), edge, 1.5);
  };
  // A bowl of noodle soup, seen from above, with chopsticks.
  const bowl = (c, x, y, r) => {
    D.ell(c, x, y + 2, r + 1, r * 0.62 + 1, 'rgba(0,0,0,.18)');
    D.ell(c, x, y, r, r * 0.62, '#f7f4ec', '#9aa3b0', 1.3); D.ell(c, x, y, r * 0.76, r * 0.46, '#e9cf96');
    for (let i = 0; i < 3; i++) D.line(c, [x - r * 0.5 + i * 3, y - 2 + i, x + r * 0.4, y + i * 2 - 3], '#fff7de', 1.3);
    D.circle(c, x - r * 0.3, y - 1, 2.2, '#5aa04a'); D.circle(c, x + r * 0.25, y + 2, 2, '#5aa04a'); D.circle(c, x + r * 0.05, y - 3, 1.8, '#e8833a');
    D.line(c, [x + r * 0.2, y - r * 0.9, x + r * 1.4, y + r * 0.3], '#a8754a', 2); D.line(c, [x + r * 0.4, y - r * 0.95, x + r * 1.55, y + r * 0.15], '#a8754a', 2);
  };
  const steam = (c, x, y, k) => { for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - 8 + i * 8, y); c.bezierCurveTo(x - 14 + i * 8, y - 10 * k, x - 2 + i * 8, y - 18 * k, x - 8 + i * 8, y - 28 * k); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.lineCap = 'round'; c.stroke(); } };
  // A wooden crate of slats; full: green vegetables showing over the top.
  const crate = (c, x, y, w, h, full) => {
    const z = 22, col = '#c49a62', edge = '#7a5532';
    D.rr(c, x, y - z + h * 0.45, w, h * 0.55 + z, 3, D.grad(c, y - z, y + h, ['#c9a06a', '#a8804f']), edge, 1.5);
    for (let i = 1; i < 3; i++) D.line(c, [x + 3, y - z + h * 0.45 + i * (h * 0.55 + z) / 3, x + w - 3, y - z + h * 0.45 + i * (h * 0.55 + z) / 3], edge, 1.5);
    D.rr(c, x, y - z, w, h * 0.55, 3, full ? '#5e8f3e' : '#6b4a2c', edge, 1.5);
    if (full) for (let i = 0; i < Math.floor(w / 9); i++) D.ell(c, x + 6 + i * 9, y - z + 4 + (i % 2) * 5, 7, 5, ['#6fb04e', '#8cc65e', '#4f9a3c'][i % 3], '#356b25', 1);
    else D.line(c, [x + 4, y - z + 4, x + w - 4, y - z + 4], D.shade(col, 0.15), 2);
  };

  A.addProps({
    // A restaurant table with a red and white cloth and bowls of noodle soup.
    recipe_dtable(c, x, y, w, h) {
      table3d(c, x, y, w, h, 20, '#a8754a');
      D.rr(c, x + 4, y - 20 + 3, w - 8, h - 8, 4, '#f6efe0', '#c9b79c', 1);
      for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(200,50,45,.55)'; c.fillRect(x + 8 + i * (w - 16) / 4, y - 17, (w - 16) / 8, h - 8); }
      bowl(c, x + w * 0.3, y - 20 + h * 0.45, 11); bowl(c, x + w * 0.68, y - 20 + h * 0.5, 11);
      D.rr(c, x + w / 2 - 5, y - 20 + 6, 10, 12, 2, '#d9534f', '#8f2f2c', 1); D.rr(c, x + w / 2 - 3, y - 20 + 2, 6, 5, 1, '#3a2a1a');
    },
    // The big stove: dark steel, two pots with steam, knobs at the front.
    recipe_stove(c, x, y, w, h) {
      const z = 28;
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, y - z + h * 0.5, w, h * 0.5 + z, 5, D.grad(c, y - z, y + h, ['#5b6068', '#3d4148']), '#23262b', 1.5);
      D.rr(c, x, y - z, w, h, 5, D.grad(c, y - z, y - z + h, ['#7d838c', '#5f656e']), '#23262b', 1.5);
      for (let i = 0; i < 5; i++) D.circle(c, x + 16 + i * (w - 32) / 4, y + h - 14, 4.5, '#c9ccd2', '#23262b', 1);
      D.rr(c, x + 10, y + h - z + 6, w - 20, 8, 2, '#2b2e33');
      for (const [px, col] of [[0.3, '#b9bec6'], [0.7, '#c9a24a']]) {
        const cx = x + w * px, cy = y - z + h * 0.45;
        D.ell(c, cx, cy + 4, 28, 10, '#1f2226'); D.circle(c, cx, cy + 4, 18, null, '#e2573c', 2);
        D.rr(c, cx - 24, cy - 26, 48, 30, 6, D.grad(c, cy - 26, cy + 4, [D.shade(col, 0.1), D.shade(col, -0.15)]), D.shade(col, -0.4), 1.5);
        D.ell(c, cx, cy - 26, 24, 7, D.shade(col, 0.15), D.shade(col, -0.4), 1.5); D.ell(c, cx, cy - 26, 19, 5, '#e9cf96');
        D.line(c, [cx - 30, cy - 18, cx - 24, cy - 18], D.shade(col, -0.4), 4); D.line(c, [cx + 24, cy - 18, cx + 30, cy - 18], D.shade(col, -0.4), 4);
        steam(c, cx, cy - 34, 1.1);
      }
    },
    // A wooden vegetable crate (kitchen: full; in the lane: a pile of empty ones).
    recipe_crate(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 4, 7);
      if (w > 80) { crate(c, x + 4, y, w * 0.5, h, false); crate(c, x + w * 0.46, y + 4, w * 0.54 - 2, h - 4, false); crate(c, x + w * 0.2, y - 26, w * 0.55, h - 6, false); }
      else crate(c, x, y, w, h, true);
    },
    // Empty crates behind the bookshop, with the green plastic box with a lid on top.
    recipe_greenbox(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      crate(c, x + 2, y + 2, w * 0.52, h - 2, false); crate(c, x + w * 0.48, y + 4, w * 0.5, h - 4, false);
      const bx = x + w * 0.12, bw = w * 0.76, by = y - 30;
      D.rr(c, bx, by - 6, bw, 30, 4, D.grad(c, by - 6, by + 24, ['#4fae62', '#2f7c40']), '#1f5a2c', 1.5);
      for (let i = 1; i < 4; i++) D.line(c, [bx + i * bw / 4, by + 2, bx + i * bw / 4, by + 20], 'rgba(0,0,0,.18)', 2);
      D.rr(c, bx - 3, by - 14, bw + 6, 11, 3, '#5cbf70', '#1f5a2c', 1.5); D.rr(c, bx + bw / 2 - 9, by - 18, 18, 5, 2, '#2f7c40');
    },
    // A grey wheelie bin with a green lid.
    recipe_bin(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 3, 6);
      D.poly(c, [x + 6, y - 30, x + w - 6, y - 30, x + w - 9, y + h - 4, x + 9, y + h - 4], D.grad(c, y - 30, y + h, ['#7c858d', '#5b636a']), '#33393e', 1.5);
      D.rr(c, x + 2, y - 38, w - 4, 10, 3, '#3f8a5e', '#25553a', 1.5);
      D.line(c, [x + 14, y - 18, x + 14, y + h - 12], 'rgba(255,255,255,.18)', 3);
      D.circle(c, x + 12, y + h - 3, 5, '#222'); D.circle(c, x + w - 12, y + h - 3, 5, '#222');
    },
    // The back door of the bookshop in the wall of the lane, with its sign.
    recipe_backdoor(c, x, y, w, h) {
      D.rr(c, x + 12, y + 18, w - 24, h - 18, 3, '#4a6f8a', '#24394a', 2);
      D.line(c, [x + w / 2, y + 21, x + w / 2, y + h - 1], '#24394a', 1.5); D.circle(c, x + w / 2 + 7, y + h * 0.66, 2.5, '#e9c66a');
      D.rr(c, x - 4, y, w + 8, 16, 3, '#fffaf0', '#5b4630', 1.5); D.text(c, 'BOOKSHOP', x + w / 2, y + 8.5, 11, '#2a5a8a', 'center', true);
    },
    // A signpost at the end of the lane: the arrow to Nguyen Du Street.
    recipe_streetsign(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 2, 10, 4);
      D.rr(c, x + w / 2 - 3, y - 50, 6, h + 48, 2, '#5b636a', '#33393e', 1);
      D.poly(c, [x - 30, y - 62, x + w + 4, y - 62, x + w + 18, y - 52, x + w + 4, y - 42, x - 30, y - 42], '#2f6fb0', '#173a73', 1.5);
      D.text(c, 'NGUYEN DU ST. →', x + w / 2 - 6, y - 52, 9, '#fff', 'center', true);
    },
    // The framed street map on the wall of the dining room: roads, small shops and the red star.
    recipe_wallmap(c, x, y, w, h) {
      D.rr(c, x - 4, y - 4, w + 8, h + 8, 3, '#7a4a2a', '#3e2414', 1.5); D.rr(c, x, y, w, h, 2, '#efe4c6');
      // the same streets and shops as the big map (rc_map): Tran Hung Dao Street left of the middle, Nguyen Du right
      c.fillStyle = '#9a9ea5'; c.fillRect(x, y + h * 0.66, w, 6); c.fillRect(x + w * 0.47, y, 5, h); c.fillRect(x + w * 0.8, y, 5, h * 0.7);
      for (const [px, col] of [[0.06, '#f2d27a'], [0.17, '#f6c9a8'], [0.28, '#c9b8e0'], [0.39, '#a8d8b0']]) D.rr(c, x + w * px - 5, y + h * 0.44 - 6, 10, 11, 1, col, '#6b5a48', 0.8);
      for (const [px, py, col] of [[0.6, 0.42, '#f4e0a0'], [0.72, 0.44, '#d9c2a6'], [0.72, 0.18, '#b9d6f0'], [0.93, 0.2, '#f7c6d9'], [0.6, 0.86, '#f0b8a8']]) D.rr(c, x + w * px - 6, y + h * py - 6, 12, 11, 1, col, '#6b5a48', 0.8);
      D.star(c, x + w * 0.6, y + h * 0.36, 5, '#d6332f');
      D.circle(c, x + w / 2, y - 6, 2, '#5a3a1a');
    },
    // Sacks of rice and bags of rice noodles.
    recipe_sacks(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      const sack = (sx, sy, sw, sh, col, label) => {
        D.rr(c, sx, sy - sh, sw, sh + 8, 10, D.grad(c, sy - sh, sy + 8, [D.shade(col, 0.06), D.shade(col, -0.12)]), D.shade(col, -0.4), 1.5);
        D.rr(c, sx + sw / 2 - 8, sy - sh - 6, 16, 9, 4, D.shade(col, -0.08), D.shade(col, -0.4), 1.2);
        D.text(c, label, sx + sw / 2, sy - sh / 2 + 2, 9, '#7a3a1a', 'center', true);
      };
      sack(x + 2, y + h - 10, w * 0.44, 46, '#e8dcc0', 'RICE'); sack(x + w * 0.48, y + h - 8, w * 0.48, 40, '#efe6d0', 'RICE');
      const top = y + h - 50;
      for (let i = 0; i < 2; i++) { D.rr(c, x + 8 + i * w * 0.46, top - 12 - i * 3, w * 0.38, 14, 4, 'rgba(255,255,255,.92)', '#9aa3b0', 1.2); D.line(c, [x + 13 + i * w * 0.46, top - 5 - i * 3, x + w * 0.38 + 3 + i * w * 0.46, top - 5 - i * 3], '#f1e7c8', 4); }
    },
    // A small cupboard in the corner with the empty wooden box on it, its lid open.
    recipe_bookbox(c, x, y, w, h) {
      const z = 34, col = '#8a5a36', edge = '#4a2f18';
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, y - z + h * 0.5, w, h * 0.5 + z, 4, D.grad(c, y - z, y + h, ['#93613b', '#6e4628']), edge, 1.5);
      D.rr(c, x, y - z, w, h * 0.6, 4, '#a0703f', edge, 1.5);
      D.line(c, [x + w / 2, y - z + h * 0.6 + 4, x + w / 2, y + h - 4], edge, 1.5); D.circle(c, x + w / 2 - 6, y + h * 0.3, 2.5, '#e9c66a'); D.circle(c, x + w / 2 + 6, y + h * 0.3, 2.5, '#e9c66a');
      const bx = x + w * 0.16, bw = w * 0.68, by = y - z - 2;
      D.poly(c, [bx, by - 22, bx + bw, by - 22, bx + bw + 6, by - 44, bx + 6, by - 44], '#b98452', edge, 1.5);
      D.rr(c, bx, by - 22, bw, 26, 3, '#c9935c', edge, 1.5); D.rr(c, bx + 5, by - 18, bw - 10, 14, 2, '#5a3a20');
      D.rr(c, bx + bw / 2 - 12, by - 16, 24, 10, 1, 'rgba(255,240,210,.35)');
    },
    // The stone stairs from the storeroom door down to the floor: a landing at the top, six steps, a handrail on
    // the left. Flat: one walks on them.
    recipe_stairs(c, x, y, w, h) {
      const land = 0.23 * h, n = 6, sh = (h - land) / n;
      D.rr(c, x - 4, y, w + 8, h + 6, 3, '#2b2420');
      D.rr(c, x, y, w, land, 2, D.grad(c, y, y + land, ['#8d857b', '#7b736a']), '#3e3732', 1.5);
      for (let i = 0; i < n; i++) {
        const sy = y + land + i * sh, k = i / n;
        D.rr(c, x, sy, w, sh * 0.62, 2, D.shade('#8a8278', -0.05 - k * 0.12), '#3e3732', 1.2);
        D.rr(c, x, sy + sh * 0.62, w, sh * 0.38, 1, D.shade('#5e5750', -k * 0.1), '#3e3732', 1);
        D.line(c, [x + 4, sy + 2, x + w - 4, sy + 2], 'rgba(255,255,255,.18)', 1.5);
      }
      for (let i = 0; i < 4; i++) D.line(c, [x + 10 + i * 30, y + land + 10 + i * 20, x + 18 + i * 30, y + land + 14 + i * 20], 'rgba(0,0,0,.18)', 1.5);
      D.line(c, [x + 6, y + 4, x + 6, y + h - 2], '#6b4a2c', 4);
      for (let i = 0; i <= n; i += 2) D.line(c, [x + 6, y + land + i * sh - 2, x + 6, y + land + i * sh - 26], '#4a2f18', 3);
      D.line(c, [x + 6, y + land - 26, x + 6, y + h - 26], '#8a5a36', 5);
    },
    // The light bulb on the wall above the stairs: a holder and a bulb hanging a little crooked, not lit.
    recipe_bulb(c, x, y, w, h) {
      const cx = x + w / 2;
      D.rr(c, cx - 14, y + 2, 28, 9, 3, '#7d7a74', '#2f2c28', 1.5);
      D.line(c, [cx, y + 11, cx + 2, y + 20], '#2f2c28', 2.5);
      c.save(); c.translate(cx + 2, y + 20); c.rotate(0.25);
      D.rr(c, -5, 0, 10, 8, 1, '#b9b3a6', '#4d4a44', 1);
      D.line(c, [-5, 3, 5, 3], '#6c675e', 1); D.line(c, [-5, 6, 5, 6], '#6c675e', 1);
      D.ell(c, 0, 18, 10, 12, 'rgba(225,232,240,.75)', '#8a9098', 1.5);
      D.line(c, [-3, 14, 0, 20, 3, 14], '#6c675e', 1.2);
      c.restore();
    },
    // The small rug on the top step: half of it hangs over the edge.
    recipe_steprug(c, x, y, w, h) {
      const top = h * 0.62;
      D.rr(c, x, y, w, top, 3, '#c23a35', '#7a1d1a', 1.5);
      D.poly(c, [x, y + top, x + w, y + top, x + w + 3, y + h, x + 3, y + h], '#9c2c28', '#7a1d1a', 1.5);
      for (let i = 1; i < 6; i++) { D.line(c, [x + i * w / 6, y + 2, x + i * w / 6, y + top - 2], '#f2d27a', 2); D.line(c, [x + i * w / 6, y + top, x + i * w / 6 + 3, y + h - 1], '#d9b862', 2); }
    },
    // The padlock on the storeroom door: a hasp and a brass lock.
    recipe_padlock(c, x, y, w, h) {
      const cx = x + w / 2;
      D.rr(c, x + 2, y + h * 0.28, w - 4, 9, 2, '#6b6f76', '#3a3d42', 1.5);
      c.beginPath(); c.arc(cx, y + h * 0.42, 8, Math.PI, 0); c.strokeStyle = '#a3a9b3'; c.lineWidth = 4; c.stroke();
      D.rr(c, cx - 11, y + h * 0.42, 22, 18, 4, '#d0a13a', '#7a5a10', 1.5);
      D.circle(c, cx, y + h * 0.42 + 8, 2.6, '#2a2216');
      D.line(c, [cx - 7, y + h * 0.42 + 4, cx - 3, y + h * 0.42 + 6], '#fff6d8', 1.2); D.line(c, [cx + 3, y + h * 0.42 + 12, cx + 7, y + h * 0.42 + 13], '#fff6d8', 1.2);
    },
    // A small white paper crane, lying on a step.
    recipe_crane(c, x, y, w, h) {
      const cx = x + w / 2, cy = y + h * 0.6;
      D.ell(c, cx, cy + 6, 14, 3, 'rgba(0,0,0,.25)');
      D.poly(c, [cx - 14, cy + 3, cx - 3, cy - 11, cx + 2, cy + 2], '#fff', '#8a8f98', 1);
      D.poly(c, [cx - 3, cy + 2, cx + 10, cy - 10, cx + 9, cy + 3], '#eef1f5', '#8a8f98', 1);
      D.poly(c, [cx - 14, cy + 3, cx + 9, cy + 3, cx - 2, cy + 8], '#dfe4ea', '#8a8f98', 1);
      D.poly(c, [cx + 9, cy + 3, cx + 17, cy - 7, cx + 13, cy + 4], '#fff', '#8a8f98', 1);
      D.poly(c, [cx - 14, cy + 3, cx - 20, cy - 4, cx - 11, cy], '#eef1f5', '#8a8f98', 1);
    },
    // The rug lying flat (in the film, before it is moved).
    recipe_flatrug(c, x, y, w, h) {
      D.rr(c, x, y, w, h, 3, '#c23a35', '#7a1d1a', 1.5);
      for (let i = 1; i < 6; i++) D.line(c, [x + i * w / 6, y + 2, x + i * w / 6, y + h - 2], '#f2d27a', 2);
    },
    // A shelf of the storeroom: jars of pickles, bottles of fish sauce, pots and bowls.
    recipe_pantry(c, x, y, w, h) {
      const z = 46, top = y - z, H = h + z, edge = '#4a2f18';
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, top, w, H, 4, D.grad(c, top, y + h, ['#93613b', '#6e4628']), edge, 2);
      const rows = 3, rh = (H - 12) / rows;
      for (let r = 0; r < rows; r++) {
        const sy = top + 6 + r * rh;
        D.rr(c, x + 5, sy, w - 10, rh - 6, 2, '#4a3220');
        D.rr(c, x + 3, sy + rh - 7, w - 6, 5, 2, '#a0703f', edge, 1);
        const base = sy + rh - 7;
        for (let i = 0, px = x + 10; px < x + w - 20; i++) {
          const k = (i + r * 2) % 4;
          if (k === 0) { D.rr(c, px, base - 18, 14, 18, 4, 'rgba(230,240,230,.7)', '#7a8a7a', 1); D.rr(c, px + 1, base - 10, 12, 9, 3, ['#9acd5a', '#e8833a', '#d9534f'][r % 3]); D.rr(c, px - 1, base - 21, 16, 4, 1, '#c9a23a'); px += 20; }
          else if (k === 1) { D.rr(c, px + 3, base - 22, 8, 22, 2, '#7a3a1a', '#3a1a0a', 1); D.rr(c, px + 5, base - 27, 4, 6, 1, '#3a1a0a'); D.rr(c, px + 3, base - 14, 8, 6, 1, '#f1e7c8'); px += 14; }
          else if (k === 2) { D.ell(c, px + 10, base - 4, 12, 5, '#b9bec6', '#6b7480', 1); D.rr(c, px - 1, base - 16, 22, 12, 4, '#a3a9b3', '#6b7480', 1); px += 26; }
          else { for (let b = 0; b < 3; b++) D.ell(c, px + 9, base - 3 - b * 4, 9, 3.5, '#f7f4ec', '#9aa3b0', 1); px += 22; }
        }
      }
    },
    // The restaurant counter: a wooden front, a cash box, a teapot and cups, a jar of chopsticks.
    recipe_counter(c, x, y, w, h) {
      const z = 28, col = '#b07a48', edge = '#5a3a1e';
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, y - z + h * 0.5, w, h * 0.5 + z, 5, D.grad(c, y - z, y + h, ['#a8703f', '#7f5230']), edge, 1.5);
      for (let i = 0; i < 4; i++) D.rr(c, x + 8 + i * (w - 16) / 4, y + h - z + 6, (w - 16) / 4 - 6, z - 2, 3, null, 'rgba(50,28,10,.35)', 1.5);
      D.rr(c, x - 3, y - z, w + 6, h, 5, D.grad(c, y - z, y - z + h, ['#d9a86c', '#c08a52']), edge, 1.5);
      D.rr(c, x + 14, y - z - 12, 44, 30, 4, '#3a3f4a', '#1c2026', 1.5); D.rr(c, x + 20, y - z - 8, 32, 10, 2, '#9fd0a0'); for (let i = 0; i < 3; i++) D.rr(c, x + 20 + i * 11, y - z + 6, 8, 6, 1, '#d9dde3');
      const tx = x + w * 0.52, ty = y - z + 10;
      D.ell(c, tx, ty, 14, 11, '#f2efe6', '#7a8a9a', 1.5); D.rr(c, tx - 4, ty - 15, 8, 5, 2, '#7a8a9a'); D.line(c, [tx + 13, ty - 2, tx + 22, ty - 8], '#7a8a9a', 3);
      for (const dx of [26, 40]) { D.ell(c, tx + dx, ty + 6, 6, 4, '#f2efe6', '#7a8a9a', 1); }
      D.rr(c, x + w - 34, y - z - 14, 16, 24, 3, '#d9534f', '#8f2f2c', 1.2); for (let i = 0; i < 5; i++) D.line(c, [x + w - 31 + i * 2.6, y - z - 14, x + w - 31 + i * 2.6, y - z - 28], '#c9a06a', 2);
    },
    // The red recipe book (in the film).
    recipe_redbook(c, x, y, w, h) {
      D.rr(c, x + 2, y + 2, w, h, 2, 'rgba(0,0,0,.25)');
      D.rr(c, x, y, w, h, 2, '#b3302b', '#6e1b17', 1.2); D.rr(c, x, y, w * 0.15, h, 1, '#8e2420');
      D.rr(c, x + w * 0.35, y + h * 0.3, w * 0.5, h * 0.25, 1, '#e9c66a');
    },
  }, { recipe_dtable: 20, recipe_stove: 64, recipe_crate: 30, recipe_greenbox: 52, recipe_bin: 38, recipe_streetsign: 62, recipe_sacks: 46, recipe_bookbox: 78, recipe_pantry: 46, recipe_counter: 40 });

  // ---- the looks of the four places --------------------------------------------------------------------
  A.addStyles({
    floors: {
      // Terracotta hexagon tiles with cream joints: the dining room.
      recipe_redtile(c, T) {
        c.fillStyle = '#efe0c2'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = 18, hw = r * Math.sqrt(3);
        c.save(); c.beginPath(); c.rect(T, T, 18 * T, 7 * T); c.clip();
        for (let j = 0, y = T - r; y < 8 * T + r; j++, y += r * 1.5) for (let x = T - hw + (j % 2) * hw / 2; x < 19 * T + hw; x += hw) {
          const pts = []; for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; pts.push(x + Math.cos(a) * (r - 1.6), y + Math.sin(a) * (r - 1.6)); }
          D.poly(c, pts, ['#c8683f', '#be5f38', '#cf7045', '#b95b36'][(Math.round(x / hw) * 3 + j * 7 + 40) % 4]);
          D.ell(c, x - 4, y - 5, 7, 3, 'rgba(255,255,255,.1)');
        }
        c.restore();
      },
      // Grey anti-slip squares with raised dots: the kitchen.
      recipe_steel(c, T) {
        for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
          c.fillStyle = (i + j) % 2 ? '#b8bcbf' : '#adb1b4'; c.fillRect(i * T, j * T, T, T);
          for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { D.circle(c, i * T + 8 + a * 16, j * T + 8 + b * 16, 2.6, 'rgba(255,255,255,.35)'); D.circle(c, i * T + 8.8 + a * 16, j * T + 8.8 + b * 16, 2.2, 'rgba(60,65,70,.22)'); }
        }
        c.strokeStyle = 'rgba(70,75,80,.45)'; c.lineWidth = 2; c.beginPath();
        for (let i = 1; i <= 19; i++) { c.moveTo(i * T, T); c.lineTo(i * T, 8 * T); }
        for (let j = 1; j <= 8; j++) { c.moveTo(T, j * T); c.lineTo(19 * T, j * T); }
        c.stroke();
      },
      // Dark uneven slate in the cellar.
      recipe_cellar(c, T) {
        c.fillStyle = '#3b3431'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rng(23);
        for (let j = 0; j < 9; j++) for (let x = T, y = T + j * 0.78 * T; x < 19 * T;) {
          const w = 50 + r() * 60, x1 = Math.min(19 * T, x + w);
          D.rr(c, x + 2, y + 2, x1 - x - 4, 0.78 * T - 4, 6, ['#5a524d', '#534b46', '#615953', '#4d4641'][Math.floor(r() * 4)]);
          D.ell(c, x + (x1 - x) * 0.35, y + 12, (x1 - x) * 0.22, 4, 'rgba(255,255,255,.06)');
          x = x1;
        }
        c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(T, T, 18 * T, 7 * T);
      },
      // Old grey bricks with moss between them: the back lane.
      recipe_cobble(c, T) {
        c.fillStyle = '#6f7a5a'; c.fillRect(T, T, 18 * T, 7 * T);
        const bw = 34, bh = 17, r = rng(57);
        for (let j = 0; j * bh < 7 * T; j++) for (let i = -1; i * bw < 18 * T; i++) {
          const x = T + i * bw + (j % 2 ? bw / 2 : 0), y = T + j * bh, x0 = Math.max(T, x + 1.5), x1 = Math.min(19 * T, x + bw - 1.5);
          if (x1 <= x0) continue;
          c.fillStyle = ['#a39d93', '#9a948a', '#aca69b', '#8f8a80'][Math.floor(r() * 4)]; c.fillRect(x0, y + 1.5, x1 - x0, bh - 3);
          if (r() < 0.12) D.circle(c, x0 + 4, y + bh - 2, 3, 'rgba(90,140,60,.6)');
        }
      },
    },
    walls: {
      // Brown wooden panels below, warm cream above, little red lanterns: the dining room.
      recipe_wood(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, ['#f8e9c9', '#f1dcb3']); c.fillRect(0, 0, W, T);
        c.fillStyle = '#7b4f2c'; c.fillRect(T, T - 26, W - 2 * T, 26);
        for (let x = T; x < W - T; x += 40) { D.rr(c, x + 3, T - 23, 34, 18, 2, '#8d5d35', 'rgba(40,22,10,.4)', 1); }
        c.fillStyle = '#5c3a1e'; c.fillRect(T, T - 28, W - 2 * T, 4);
        for (const x of [6 * T, 10.9 * T, 16.4 * T]) {
          D.line(c, [x, 0, x, 8], '#5c3a1e', 1.5);
          D.ell(c, x, 16, 8, 9, '#d6332f', '#8e1f1c', 1.2); D.rr(c, x - 5, 6, 10, 3, 1, '#e9c66a'); D.rr(c, x - 5, 24, 10, 3, 1, '#e9c66a');
          D.line(c, [x, 27, x, 32], '#e9c66a', 1.5);
        }
      },
      // Bare dark red bricks with a few small cobwebs: the storeroom.
      recipe_brick(c, room, W, T) {
        c.fillStyle = '#3e2a22'; c.fillRect(0, 0, W, T);
        for (let y = 0, j = 0; y < T; y += 12, j++) for (let x = (j % 2) * -12; x < W; x += 24) { c.fillStyle = ['#6e3a2c', '#7a4232', '#643428'][(Math.abs(x) / 24 + j) % 3 | 0]; c.fillRect(x + 1, y + 1, 22, 10); }
        const web = (x, y, s) => { for (let a = 0; a < 4; a++) D.line(c, [x, y, x + Math.cos(a * 0.45) * s, y + Math.sin(a * 0.45) * s], 'rgba(230,230,230,.45)', 1); for (let k = 1; k < 3; k++) { c.beginPath(); c.arc(x, y, s * k / 3, 0, 1.4); c.strokeStyle = 'rgba(230,230,230,.4)'; c.lineWidth = 1; c.stroke(); } };
        web(T, 2, 26); web(W * 0.62, 2, 18);
        c.fillStyle = '#2a1d17'; c.fillRect(T, T - 8, W - 2 * T, 8);
      },
    },
  });
})();
