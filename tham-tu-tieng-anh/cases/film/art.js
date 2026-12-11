// Case "The Match That Never Was" — the pictures of its clues (notebook, map, newspaper, challenges), the
// furniture of Sao Mai Cinema and the looks of its four rooms: the red lobby with its old posters, the dark hall
// with the big screen, the projection room upstairs and the wet back lane.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const A = TT.art, D = A.draw;
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  const txt = (x, y, s, size, fill, extra) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" font-family="Arial" ${extra || ''}>${s}</text>`;
  const ltxt = (x, y, s, size, fill, extra) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-family="Arial" ${extra || ''}>${s}</text>`;

  // ---- small pieces of the clue pictures -------------------------------------------------------------
  // A folded paper crane (white paper, blue ink, as every crane of the season); its words on the big wing.
  const crane = (x, y, k, lines) => `<path d="M${x - 30 * k} ${y + 8 * k} L${x - 4 * k} ${y - 30 * k} L${x + 8 * k} ${y + 4 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 8 * k} ${y + 6 * k} L${x + 26 * k} ${y - 26 * k} L${x + 22 * k} ${y + 8 * k} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x + 22 * k} ${y + 8 * k} L${x - 4 * k} ${y + 22 * k} Z" fill="#dfe4ea" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x + 22 * k} ${y + 8 * k} L${x + 42 * k} ${y - 16 * k} L${x + 34 * k} ${y + 10 * k} Z M${x + 42 * k} ${y - 16 * k} L${x + 52 * k} ${y - 10 * k} L${x + 42 * k} ${y - 9 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x - 50 * k} ${y - 8 * k} L${x - 26 * k} ${y} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    ${lines.map((w, i) => `<text x="${x - 11 * k + i * 6 * k}" y="${y - 2 * k + i * 5 * k}" font-size="${5.6 * k}" text-anchor="middle" fill="#2f5fb0" font-weight="700" font-family="Arial" transform="rotate(-55 ${x - 11 * k + i * 6 * k} ${y - 2 * k + i * 5 * k})">${w}</text>`).join('')}`;
  // A torn edge going down from (x, y0) to (x, y1): the same teeth every time, so two pieces fit.
  const TEETH = [0, 5, -3, 6, -4, 3, -5, 4, -2, 6, -4, 5, -3, 4, -5, 2];
  const torn = (x, y0, y1, dir) => {
    const n = TEETH.length, step = (y1 - y0) / (n - 1);
    return TEETH.map((t, i) => `${x + t * (dir || 1)} ${(y0 + i * step).toFixed(1)}`).join(' L');
  };
  // Lines of print, as grey bars.
  const print = (x, y, w, n, gap, col) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${w - (i * 13) % 22}" height="2.2" rx="1" fill="${col || '#9a958a'}"/>`).join('');
  // A small rain cloud.
  const cloud = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="12" ry="7" fill="#b8c2cc"/><ellipse cx="-9" cy="3" rx="8" ry="5" fill="#b8c2cc"/><ellipse cx="9" cy="3" rx="8" ry="5" fill="#aab4be"/>
    <path d="M-8 10 L-10 16 M0 10 L-2 16 M8 10 L6 16" stroke="#3f8fc0" stroke-width="2" stroke-linecap="round"/></g>`;
  // A swimmer: a head and two arms over blue waves.
  const swimmer = (x, y) => `<path d="M${x - 9} ${y + 3} q3 -3 6 0 t6 0 t6 0" stroke="#3f8fc0" stroke-width="1.6" fill="none"/><circle cx="${x - 1}" cy="${y - 2}" r="2.4" fill="#e8a46a"/><path d="M${x + 1} ${y - 1} L${x + 7} ${y - 6}" stroke="#e8a46a" stroke-width="1.8" stroke-linecap="round"/>`;

  Object.assign(TT.art.clues, {
    // The real TV schedule: the football is struck out and stamped OFF — RAIN; swimming below it; LIVE in red.
    fm_schedule: svg(`<rect width="160" height="120" fill="#cfd8de"/>
      <rect x="14" y="6" width="132" height="110" rx="2" fill="#fffdf6" stroke="#9a958a" stroke-width="1.5"/>
      ${txt(76, 17, 'FRIDAY EVENING ON TV', 7.5, '#2a2a2a', 'font-weight="700"')}${cloud(130, 15, 0.7)}
      <path d="M20 22 H140" stroke="#2a2a2a" stroke-width="1"/>
      ${[['7:00', 'Kids TV', 'Robot Max'], ['7:30', 'Channel 1', 'Happy Kitchen'], ['8:00', 'Xu Dong TV', 'Xu Dong Tonight'], ['8:00', 'Sport TV', 'Football'], ['8:00', 'Sport TV', 'Swimming'], ['8:30', 'Sport TV', 'Sport news']].map((r, i) => {
        const y = 33 + i * 14;
        return ltxt(20, y, r[0], 6.5, '#2a2a2a', 'font-weight="700"') + ltxt(40, y, r[1], 6.5, '#555') + ltxt(82, y, r[2], 6.8, '#1f3f6a', 'font-weight="700"') + `<path d="M20 ${y + 4} H140" stroke="#e2ddd0" stroke-width="0.8"/>`;
      }).join('')}
      <circle cx="137" cy="59" r="3" fill="#d63a2f"/>${ltxt(115, 61.5, 'LIVE', 5.5, '#d63a2f', 'font-weight="700"')}
      <path d="M80 72.5 H128" stroke="#d63a2f" stroke-width="1.8"/>
      ${swimmer(132, 86)}
      <g transform="rotate(-14 104 76)"><rect x="78" y="66" width="56" height="17" rx="2" fill="none" stroke="#d63a2f" stroke-width="2"/>${txt(106, 78.5, 'OFF — RAIN', 9, '#d63a2f', 'font-weight="700"')}</g>`),
    // The wet TV page from under the projector table: torn on the left, blue-grey stains, one line circled in pen.
    fm_page: svg(`<rect width="160" height="120" fill="#6f7a6e"/>
      <path d="M${torn(24, 8, 112)} L146 112 L146 8 Z" fill="#efe9d6" stroke="#8a8270" stroke-width="1.2" stroke-linejoin="round"/>
      <ellipse cx="62" cy="80" rx="26" ry="16" fill="rgba(110,130,150,.28)"/><ellipse cx="118" cy="34" rx="18" ry="12" fill="rgba(110,130,150,.22)"/><ellipse cx="100" cy="98" rx="20" ry="8" fill="rgba(110,130,150,.2)"/>
      ${txt(88, 19, 'XU DONG NEWS · THURSDAY · 7', 7, '#3a3a3a', 'font-weight="700"')}<path d="M34 23 H142" stroke="#3a3a3a" stroke-width="1"/>
      ${txt(88, 32, 'ON TV ON FRIDAY EVENING', 6.5, '#555', 'font-weight="700"')}
      ${ltxt(36, 46, '7:00 Kids TV: Robot Max', 6.2, '#555')}${ltxt(36, 57, '7:30 Channel 1: Happy Kitchen', 6.2, '#555')}${ltxt(36, 68, '8:00 Xu Dong TV: Xu Dong Tonight', 6.2, '#555')}
      ${ltxt(40, 82, '8:00 Sport TV: Football LIVE', 6.8, '#2a2a2a', 'font-weight="700"')}${ltxt(48, 91, 'Watch Tien, number 9!', 6.2, '#2a2a2a')}
      <ellipse cx="88" cy="84" rx="56" ry="12" fill="none" stroke="#2f5fb0" stroke-width="2" transform="rotate(-3 88 84)"/>
      ${ltxt(36, 104, '8:30 Channel 1: The weather', 6.2, '#555')}`),
    // Khang's folded newspaper: pages 6 and 8 show, and between them the torn stub of page 7.
    fm_paper: svg(`<rect width="160" height="120" fill="#7a3a3f"/>
      <rect x="18" y="14" width="64" height="92" fill="#f1ecdc" stroke="#8a8270" stroke-width="1.2"/>
      <rect x="84" y="14" width="60" height="92" fill="#ece6d4" stroke="#8a8270" stroke-width="1.2"/>
      ${txt(50, 25, 'XU DONG NEWS', 7, '#2a2a2a', 'font-weight="700"')}${txt(50, 33, 'THURSDAY · 6', 6, '#555', 'font-weight="700"')}${print(24, 40, 52, 10, 6)}
      ${txt(114, 25, 'XU DONG NEWS', 7, '#2a2a2a', 'font-weight="700"')}${txt(114, 33, 'THURSDAY · 8', 6, '#555', 'font-weight="700"')}${print(90, 40, 48, 10, 6)}
      <path d="M80 14 L90 14 L${torn(90, 14, 106)} L80 106 Z" fill="#f6f1e2" stroke="#8a8270" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="86" cy="60" r="16" fill="none" stroke="#f2c94c" stroke-width="2.5" stroke-dasharray="4 3"/>
      ${txt(86, 116, 'no page 7', 7, '#fff', 'font-weight="700"')}`),
    // The two torn edges pressed together: the same teeth, a perfect fit. THURSDAY on both pieces.
    fm_fit: svg(`<rect width="160" height="120" fill="#e8e2d2"/>
      <path d="M8 10 L80 10 L${torn(80, 10, 110)} L8 110 Z" fill="#f6f1e2" stroke="#8a8270" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M${torn(80, 10, 110)} L152 110 L152 10 Z" fill="#e9e4d0" stroke="#8a8270" stroke-width="1.2" stroke-linejoin="round"/>
      <ellipse cx="118" cy="70" rx="24" ry="14" fill="rgba(110,130,150,.3)"/>
      ${txt(44, 24, 'XU DONG NEWS', 7, '#2a2a2a', 'font-weight="700"')}${txt(44, 33, 'THURSDAY', 7, '#c0392b', 'font-weight="700"')}${print(16, 42, 54, 8, 7)}
      ${txt(118, 24, 'XU DONG NEWS', 7, '#2a2a2a', 'font-weight="700"')}${txt(118, 33, 'THURSDAY · 7', 7, '#c0392b', 'font-weight="700"')}${print(92, 42, 52, 8, 7)}
      ${[30, 60, 90].map(y => `<path d="M60 ${y} H72 M68 ${y - 4} L73 ${y} L68 ${y + 4}" stroke="#2f9a5e" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M100 ${y} H88 M92 ${y - 4} L87 ${y} L92 ${y + 4}" stroke="#2f9a5e" stroke-width="2" fill="none" stroke-linecap="round"/>`).join('')}
      ${txt(44, 116, 'Khang’s newspaper', 6.5, '#555', 'font-weight="700"')}${txt(118, 116, 'the wet page', 6.5, '#555', 'font-weight="700"')}`),
    // The cut cable close up: a clean, straight cut and bright copper; small: what mice do, crossed out.
    fm_cable: svg(`<rect width="160" height="120" fill="#7d8a86"/>
      ${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${12 + i * 20} H160" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>`).join('')}
      <path d="M-4 70 Q30 62 58 64" stroke="#1d1f22" stroke-width="14" fill="none"/><path d="M98 64 Q130 66 164 56" stroke="#1d1f22" stroke-width="14" fill="none"/>
      <rect x="56" y="57" width="4" height="14" fill="#1d1f22"/><rect x="96" y="57" width="4" height="14" fill="#1d1f22"/>
      <path d="M58 61 H98 M58 64 H98 M58 67 H98" stroke="#d98a3a" stroke-width="2.4"/><path d="M60 60 H96" stroke="#ffd59a" stroke-width="1"/>
      <path d="M6 64 Q30 58 54 60" stroke="rgba(255,255,255,.25)" stroke-width="2" fill="none"/>
      <path d="M58 48 V52 M98 48 V52" stroke="#fff" stroke-width="1.5"/>${txt(78, 46, 'straight, clean', 8, '#fff', 'font-weight="700"')}
      <rect x="104" y="80" width="50" height="34" rx="3" fill="#fffdf6" stroke="#555" stroke-width="1"/>
      <path d="M110 98 L118 96 L120 100 L124 94 L127 101 L131 95 L134 100 L138 96 L148 98" stroke="#1d1f22" stroke-width="6" fill="none" stroke-linejoin="round"/>
      ${txt(129, 89, 'mice', 7, '#555', 'font-weight="700"')}<path d="M108 84 L150 110 M150 84 L108 110" stroke="#d63a2f" stroke-width="2.5" stroke-linecap="round"/>`),
    // The lock of the green iron back door: new bright scratches round the keyhole, a thin wire, not straight.
    fm_wire: svg(`<rect width="160" height="120" fill="#3f7a5a"/>${Array.from({ length: 5 }, (_, i) => `<path d="M${i * 36 + 10} 0 V120" stroke="rgba(0,0,0,.15)" stroke-width="3"/>`).join('')}
      <rect x="48" y="20" width="64" height="84" rx="8" fill="#c9a23a" stroke="#6b5414" stroke-width="2.5"/><rect x="54" y="26" width="52" height="72" rx="6" fill="none" stroke="#e8c96a" stroke-width="1.5"/>
      <circle cx="80" cy="54" r="9" fill="#2a2216"/><path d="M76 58 L74 76 H86 L84 58 Z" fill="#2a2216"/>
      ${[[64, 44, 70, 40], [90, 46, 98, 42], [66, 66, 72, 71], [88, 66, 95, 72], [70, 48, 66, 52], [92, 58, 98, 55], [62, 56, 68, 58]].map(([a, b, c2, d]) => `<path d="M${a} ${b} L${c2} ${d}" stroke="#fff6cc" stroke-width="1.4" stroke-linecap="round"/>`).join('')}
      <path d="M80 66 L82 82 Q84 92 96 92 Q108 92 110 102 Q112 110 124 108" stroke="#c7ccd2" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M80 66 L82 82 Q84 92 96 92" stroke="#fff" stroke-width="0.8" fill="none"/>`),
    // The crane on the red velvet seat at the end of the front row.
    fm_crane: svg(`<rect width="160" height="120" fill="#2a2440"/><rect x="14" y="10" width="132" height="54" rx="12" fill="#a8242e" stroke="#5a1016" stroke-width="2"/>
      <rect x="24" y="16" width="112" height="42" rx="9" fill="#bf3440"/>${[0, 1, 2, 3].map(i => `<path d="M${40 + i * 27} 18 V56" stroke="rgba(0,0,0,.15)" stroke-width="2"/>`).join('')}
      <rect x="10" y="62" width="140" height="44" rx="8" fill="#b02c37" stroke="#5a1016" stroke-width="2"/><path d="M18 68 H142" stroke="rgba(255,255,255,.2)" stroke-width="2"/>
      ${crane(82, 74, 1.25, ['BACH DANG', 'STREET'])}`),
    // Grandma Hanh's handwritten note for Ms. Tram.
    fm_receipt: svg(`<rect width="160" height="120" fill="#e6d3b3"/>
      <g transform="rotate(-3 80 60)"><rect x="26" y="6" width="108" height="110" rx="2" fill="#fffef6" stroke="#b9b2a0" stroke-width="1.5"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M30 ${30 + i * 10} H130" stroke="#cfe0ef" stroke-width="1"/>`).join('')}<path d="M40 8 V114" stroke="#f0b4b4" stroke-width="1"/>
      <path d="M48 20 Q54 12 60 20 Z" fill="#e8b04a" stroke="#8a5a20" stroke-width="1"/><rect x="47" y="20" width="14" height="5" rx="1" fill="#f6d8a0" stroke="#8a5a20" stroke-width="0.8"/>
      ${ltxt(66, 24, 'HANH’S BAKERY', 8, '#7a3a20', 'font-weight="700"')}
      ${ltxt(44, 38, 'Friday evening', 7, '#2a4a8a', 'font-style="italic"')}${ltxt(44, 48, 'Ms. Tram comes at 7:45 p.m.', 6.5, '#2a4a8a', 'font-style="italic"')}
      ${ltxt(44, 58, '60 small cakes: 300,000 VND', 6.5, '#2a4a8a', 'font-style="italic"')}${ltxt(44, 68, 'Money: OK at 8:35 p.m.', 6.5, '#2a4a8a', 'font-style="italic"')}
      ${ltxt(44, 84, 'Thank you!', 7, '#2a4a8a', 'font-style="italic"')}${ltxt(92, 100, 'Hanh', 10, '#2a4a8a', 'font-style="italic" font-weight="700"')}
      <path d="M90 103 Q104 96 118 104" stroke="#2a4a8a" stroke-width="1" fill="none"/></g>`),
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
  const rngOf = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  // A small white crane drawn on the canvas; (x, y) its bottom.
  const tinyCrane = (c, x, y) => {
    D.poly(c, [x - 9, y, x - 2, y - 10, x + 2, y - 1], '#fff', '#8a8f98', 1);
    D.poly(c, [x - 3, y - 1, x + 7, y - 9, x + 6, y], '#eef1f5', '#8a8f98', 1);
    D.poly(c, [x + 6, y, x + 12, y - 7, x + 10, y + 1], '#fff', '#8a8f98', 1);
    D.poly(c, [x - 9, y, x - 14, y - 4, x - 8, y - 2], '#eef1f5', '#8a8f98', 1);
  };
  // One red velvet seat seen from behind (the screen is at the top): its back, the edge of its cushion.
  const seatBack = (c, x, y, w, h) => {
    D.rr(c, x + 3, y + h * 0.35, w - 6, h * 0.5, 4, '#7a1a22');
    D.rr(c, x + 2, y - 24, w - 4, h * 0.35 + 30, 7, D.grad(c, y - 24, y + h * 0.4, ['#c43a46', '#9a2630']), '#5a1016', 1.5);
    D.line(c, [x + 8, y - 20, x + w - 8, y - 20], 'rgba(255,255,255,.25)', 2);
    D.rr(c, x + 6, y - 14, w - 12, 18, 4, 'rgba(0,0,0,.12)');
  };
  const DOOR_GLASS = 'rgba(190,225,240,.85)';

  A.addProps({
    // The small TV high on the lobby wall: a cartoon robot, KIDS TV in the corner (a thing, fm_tv).
    film_tv(c, x, y, w, h) {
      D.rr(c, x + w / 2 - 6, y - 8, 12, 10, 2, '#3a3a3a');
      D.rr(c, x, y - 4, w, h, 5, '#1d1f22', '#000', 1.5);
      D.rr(c, x + 5, y + 1, w - 10, h - 12, 2, D.grad(c, y, y + h, ['#7fd0f0', '#bfe8a0']));
      const cx = x + w / 2, cy = y + h / 2 - 4;
      D.rr(c, cx - 8, cy - 10, 16, 13, 3, '#c9ccd2', '#555', 1); D.circle(c, cx - 3, cy - 4, 2, '#e04a3c'); D.circle(c, cx + 3, cy - 4, 2, '#e04a3c');
      D.line(c, [cx, cy - 10, cx, cy - 15], '#555', 1.5); D.circle(c, cx, cy - 16, 2, '#f2c94c');
      D.rr(c, cx - 7, cy + 4, 14, 10, 2, '#9aa0aa', '#555', 1);
      D.rr(c, x + 6, y + h - 22, 30, 9, 2, 'rgba(0,0,0,.55)'); D.text(c, 'KIDS TV', x + 21, y + h - 17.5, 7, '#fff', 'center', true);
      D.circle(c, x + w - 9, y + h - 9, 2, '#6f6');
    },
    // A hook with Ms. Tram's long yellow raincoat, still dripping (a thing, fm_coat).
    film_coat(c, x, y, w, h) {
      const cx = x + w / 2;
      D.rr(c, cx - 10, y - 6, 20, 5, 2, '#8a6a3a', '#4a3416', 1);
      D.line(c, [cx, y - 2, cx, y + 4], '#c9a23a', 2);
      D.poly(c, [cx - 8, y + 4, cx + 8, y + 4, cx + 18, y + h + 8, cx - 18, y + h + 8], '#f2c230', '#9a7410', 1.5);
      D.poly(c, [cx - 8, y + 4, cx - 14, y + 18, cx - 6, y + 22], '#e0ae1e', '#9a7410', 1);
      D.poly(c, [cx + 8, y + 4, cx + 14, y + 18, cx + 6, y + 22], '#e0ae1e', '#9a7410', 1);
      D.line(c, [cx, y + 10, cx, y + h + 6], '#c9960e', 1.5);
      for (let i = 0; i < 4; i++) D.circle(c, cx - 4 + i * 4, y + 22 + i * 9, 1.4, '#fff7c8');
      for (const [dx, dy] of [[-12, 14], [2, 18], [13, 12]]) D.ell(c, cx + dx, y + h + dy, 1.6, 2.6, '#9fd3f0');
    },
    // The snack bar: a red popcorn machine, a tray of small cakes, cups, the SNACKS sign; at its right end the
    // small hook with the key of the projection room. Ms. Tram stands behind it.
    film_snack(c, x, y, w, h) {
      block(c, x, y, w, h, 40, '#b8473a', 4);
      D.rr(c, x - 2, y - 44, w + 4, 9, 3, '#e8d4a8', '#6b4a2f', 1.5);
      for (let i = 0; i < 6; i++) D.rr(c, x + 14 + i * (w - 28) / 6, y - 26, (w - 28) / 6 - 6, 18, 3, i % 2 ? '#c95a4c' : '#a83a2e');
      // the popcorn machine, left end
      D.rr(c, x + 8, y - 98, 50, 56, 4, '#d63a2f', '#7a1a12', 1.5);
      D.rr(c, x + 13, y - 92, 40, 36, 2, 'rgba(255,240,200,.85)', '#7a1a12', 1);
      const r = rngOf(11);
      for (let i = 0; i < 30; i++) D.circle(c, x + 16 + r() * 34, y - 64 + r() * 8 - (i % 3) * 3, 3, i % 4 ? '#fff6da' : '#f2d27a');
      D.rr(c, x + 6, y - 104, 54, 8, 3, '#b02a20', '#7a1a12', 1);
      D.text(c, 'POPCORN', x + 33, y - 47, 7, '#fff', 'center', true);
      // the small cakes and cups, a little left of the middle, under Ms. Tram's hands
      D.rr(c, x + 70, y - 52, 46, 10, 3, '#e8dcc0', '#8a7a5a', 1);
      for (let i = 0; i < 6; i++) D.circle(c, x + 76 + i * 7, y - 50, 3.2, i % 2 ? '#e8b04a' : '#d98a3a');
      for (let i = 0; i < 3; i++) { D.rr(c, x + w - 70 + i * 11, y - 56, 8, 12, 2, '#fff', '#888', 1); D.rr(c, x + w - 70 + i * 11, y - 56, 8, 3, 1, '#d63a2f'); }
      // the sign on its pole, right
      D.line(c, [x + w - 28, y - 44, x + w - 28, y - 104], '#4a3416', 3);
      D.rr(c, x + w - 66, y - 122, 76, 20, 5, '#fffaf0', '#7a1a12', 2);
      D.text(c, 'SNACKS', x + w - 28, y - 112, 11, '#b02a20', 'center', true);
      // the key hook at the right end
      D.rr(c, x + w - 6, y - 74, 10, 14, 2, '#8a6a3a', '#4a3416', 1);
      D.line(c, [x + w - 1, y - 62, x + w - 1, y - 56], '#c9a23a', 2);
      D.circle(c, x + w - 1, y - 52, 4, null, '#e2b93a', 2); D.rr(c, x + w - 2.5, y - 49, 3, 10, 1, '#e2b93a');
    },
    // The poster of the film on a wooden stand: an old street with a red and white bakery awning (fm_poster).
    film_poster(c, x, y, w, h) {
      const cx = x + w / 2;
      D.shadow(c, cx, y + h - 2, w / 2, 6);
      D.line(c, [cx - 26, y + h - 4, cx - 16, y - 70], '#6b4a2f', 3); D.line(c, [cx + 26, y + h - 4, cx + 16, y - 70], '#6b4a2f', 3); D.line(c, [cx, y + h - 6, cx, y - 30], '#5a3a20', 3);
      D.rr(c, cx - 36, y - 104, 72, 86, 3, '#1f2a44', '#c9a24a', 2.5);
      D.text(c, 'OUR OLD', cx, y - 94, 9, '#f2d27a', 'center', true); D.text(c, 'STREETS', cx, y - 84, 9, '#f2d27a', 'center', true);
      D.rr(c, cx - 30, y - 77, 60, 42, 2, '#cfe3f0');
      D.rr(c, cx - 30, y - 60, 22, 25, 1, '#e6c48a', '#8a6a3a', 1); D.rr(c, cx - 6, y - 64, 20, 29, 1, '#f0d6a0', '#8a6a3a', 1); D.rr(c, cx + 16, y - 58, 14, 23, 1, '#d8b47a', '#8a6a3a', 1);
      for (let i = 0; i < 5; i++) D.rr(c, cx - 7 + i * 4, y - 66, 4, 6, 1, i % 2 ? '#fff' : '#d63a2f');
      D.rr(c, cx - 30, y - 38, 60, 3, 0, '#8a8a8a');
      D.text(c, 'a film by Quan', cx, y - 26, 7, '#fff', 'center', false);
    },
    // The wooden ticket desk with its glass window and the TICKETS sign.
    film_ticket(c, x, y, w, h) {
      block(c, x, y, w, h, 46, '#8a5a36', 4);
      D.rr(c, x + 10, y - 98, w - 20, 54, 4, '#6b4422', '#3a2412', 1.5);
      D.rr(c, x + 18, y - 90, w - 36, 38, 3, DOOR_GLASS, '#3a2412', 1.5);
      D.poly(c, [x + 24, y - 88, x + 40, y - 88, x + 28, y - 56], 'rgba(255,255,255,.5)');
      D.rr(c, x + w / 2 - 44, y - 116, 88, 20, 5, '#f2d27a', '#6b4422', 2);
      D.text(c, 'TICKETS', x + w / 2, y - 106, 11, '#5a2a12', 'center', true);
      for (let i = 0; i < 3; i++) D.rr(c, x + 24 + i * 16, y - 52, 12, 6, 1, i === 1 ? '#f2c94c' : '#d6e0f0', '#6b6b6b', 0.8);
    },
    // The glass double front door, SAO MAI CINEMA over it (flat, against the bottom wall).
    film_frontdoor(c, x, y, w, h) {
      D.rr(c, x + 10, y + 2, w - 20, h - 2, 3, '#7a2a20', '#3a1410', 1.5);
      D.text(c, 'SAO MAI CINEMA', x + w / 2, y + h / 2 + 1, 11, '#f2d27a', 'center', true);
      D.rr(c, x, y + h - 2, w / 2 - 1, 14, 2, DOOR_GLASS, '#6a5040', 2); D.rr(c, x + w / 2 + 1, y + h - 2, w / 2 - 1, 14, 2, DOOR_GLASS, '#6a5040', 2);
      D.line(c, [x + w / 2 - 8, y + h + 2, x + w / 2 - 8, y + h + 9], '#c9a23a', 2.5); D.line(c, [x + w / 2 + 8, y + h + 2, x + w / 2 + 8, y + h + 9], '#c9a23a', 2.5);
    },
    // A row of red velvet seats seen from behind.
    film_seats(c, x, y, w, h) {
      const n = Math.max(1, Math.round(w / 40)), sw = w / n;
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 4, 7);
      D.rr(c, x, y + h * 0.55, w, h * 0.45, 3, '#4a2028', '#2a1014', 1);
      for (let i = 0; i < n; i++) seatBack(c, x + i * sw, y, sw, h);
      for (let i = 0; i <= n; i++) D.rr(c, x + i * sw - 3, y - 2, 6, h * 0.6, 2, '#3a2a2a');
    },
    // One seat at the end of the front row (in the room's furniture). The paper crane on top of its back is a thing
    // of its own (film_crane, fm_seat), so it can go once it is in the notebook.
    film_seat(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 3, 7);
      D.rr(c, x, y + h * 0.55, w, h * 0.45, 3, '#4a2028', '#2a1014', 1);
      seatBack(c, x + 2, y, w - 4, h);
      D.rr(c, x - 1, y - 2, 6, h * 0.6, 2, '#3a2a2a'); D.rr(c, x + w - 5, y - 2, 6, h * 0.6, 2, '#3a2a2a');
    },
    // The small white paper crane on top of the back of that seat. Its footprint is the seat's (a hair deeper, so it
    // is drawn after the seat): a click anywhere on the seat finds the crane.
    film_crane(c, x, y, w, h) { tinyCrane(c, x + w / 2, y - 24); },
    // The small square window of the projection room, a beam of light going through it (flat, on the wall).
    film_window(c, x, y, w, h) {
      D.rr(c, x, y - 6, w, h, 3, '#2a2c30', '#111', 2);
      D.rr(c, x + 6, y, w - 12, h - 12, 2, D.grad(c, y, y + h, ['#3a3f5a', '#22263a']));
      D.poly(c, [x + w / 2 - 6, y + h - 12, x + w / 2 + 6, y + h - 12, x + w / 2 + 14, y, x + w / 2 - 14, y], 'rgba(255,250,210,.35)');
    },
    // The big old projector on its iron table: two round film reels, the lens pointing to the window (fm_projector).
    film_projector(c, x, y, w, h) {
      const cx = x + w / 2;
      D.shadow(c, cx, y + h - 2, w / 2 + 4, 9);
      for (const lx of [x + 10, x + w - 18]) D.rr(c, lx, y + 4, 8, h - 6, 2, '#4a4f55', '#26292d', 1);
      D.rr(c, x + 4, y - 4, w - 8, 12, 2, '#5a6066', '#26292d', 1.5);
      D.line(c, [x + 14, y + h - 12, x + w - 14, y + h - 12], '#3a3f45', 3);
      // the body
      D.rr(c, cx - 46, y - 52, 92, 50, 6, D.grad(c, y - 52, y, ['#6f7a6e', '#4f5a50']), '#2a302a', 1.5);
      D.rr(c, cx - 40, y - 46, 30, 18, 2, '#3a3f3a'); for (let i = 0; i < 4; i++) D.line(c, [cx - 37, y - 42 + i * 4, cx - 13, y - 42 + i * 4], '#5a625a', 1.5);
      D.circle(c, cx + 20, y - 30, 5, '#d63a2f', '#5a1010', 1); D.circle(c, cx + 34, y - 30, 4, '#3a3f3a');
      // the lens, pointing up to the window
      D.rr(c, cx - 9, y - 72, 18, 22, 3, '#3a3f45', '#1a1c20', 1.5); D.ell(c, cx, y - 72, 9, 4, '#9fc6e0', '#1a1c20', 1.5);
      // the two reels on their arms
      for (const [rx, ry] of [[cx - 30, y - 82], [cx + 30, y - 76]]) {
        D.line(c, [rx, ry, rx * 0.5 + cx * 0.5, y - 50], '#3a3f45', 3);
        D.circle(c, rx, ry, 22, '#9aa0a8', '#3a3f45', 2); D.circle(c, rx, ry, 15, '#2a2c30');
        for (let a = 0; a < 3; a++) D.circle(c, rx + Math.cos(a * 2.09) * 9, ry + Math.sin(a * 2.09) * 9, 4, '#9aa0a8');
        D.circle(c, rx, ry, 3, '#c9ccd2');
      }
    },
    // The black cable on the floor from the projector to the socket; in the middle a bright bit of copper.
    film_cable(c, x, y, w, h) {
      const my = y + h / 2;
      c.beginPath(); c.moveTo(x - 30, my - 6); c.quadraticCurveTo(x + w * 0.2, my + 8, x + w * 0.42, my);
      c.strokeStyle = '#1d1f22'; c.lineWidth = 6; c.lineCap = 'round'; c.stroke();
      c.beginPath(); c.moveTo(x + w * 0.56, my); c.quadraticCurveTo(x + w * 0.8, my - 8, x + w + 8, my - 2);
      c.stroke();
      D.line(c, [x + w * 0.42, my - 1.5, x + w * 0.56, my - 1.5], '#e0903a', 2); D.line(c, [x + w * 0.42, my + 1.5, x + w * 0.56, my + 1.5], '#e0903a', 2);
      D.circle(c, x + w * 0.49, my - 1, 3, 'rgba(255,220,150,.7)');
      D.rr(c, x + w + 6, my - 9, 14, 16, 3, '#e8e4dc', '#6b6b6b', 1.5); D.circle(c, x + w + 11, my - 2, 1.5, '#333'); D.circle(c, x + w + 15, my - 2, 1.5, '#333');
    },
    // A crumpled newspaper page, grey-yellow, with water stains (flat, under the projector table).
    film_page(c, x, y, w, h) {
      D.poly(c, [x + 2, y + 4, x + w * 0.5, y, x + w - 2, y + 3, x + w, y + h - 3, x + w * 0.45, y + h, x + 1, y + h - 2], '#e6dfc4', '#8a8270', 1.2);
      D.line(c, [x + 6, y + 8, x + w - 10, y + 7], '#9a958a', 1.5); D.line(c, [x + 6, y + 13, x + w - 14, y + 13], '#9a958a', 1.5); D.line(c, [x + 6, y + 18, x + w - 8, y + 19], '#9a958a', 1.5);
      D.ell(c, x + w * 0.62, y + h * 0.55, w * 0.22, h * 0.3, 'rgba(110,130,150,.35)');
      D.line(c, [x + w * 0.3, y + 1, x + w * 0.4, y + h - 1], 'rgba(0,0,0,.15)', 1);
    },
    // The clipboard on the wall: PROJECTOR CHECK, one line filled in, one empty (a thing, fm_check).
    film_checklist(c, x, y, w, h) {
      D.rr(c, x + 4, y - 6, w - 8, h + 2, 3, '#b8874f', '#5a3a1a', 1.5);
      D.rr(c, x + 8, y - 1, w - 16, h - 8, 1, '#fffdf4');
      D.rr(c, x + w / 2 - 9, y - 9, 18, 7, 2, '#9aa0a8', '#555', 1);
      D.text(c, 'PROJECTOR', x + w / 2, y + 5, 6.5, '#2a2a2a', 'center', true); D.text(c, 'CHECK', x + w / 2, y + 12, 6.5, '#2a2a2a', 'center', true);
      for (let i = 0; i < 3; i++) D.line(c, [x + 12, y + 20 + i * 7, x + w - 12, y + 20 + i * 7], '#cfcabb', 1);
      D.text(c, 'OK OK', x + w / 2 + 2, y + 23, 6, '#2a6a3a', 'center', true);
    },
    // The grey fuse box, its lever down at OFF (flat, on the wall).
    film_switch(c, x, y, w, h) {
      D.rr(c, x + 6, y - 6, w - 12, h, 3, '#8f969c', '#4f565c', 1.5);
      D.rr(c, x + 12, y, w - 24, h - 14, 2, '#6f767c');
      D.rr(c, x + w / 2 - 3, y + 8, 6, 18, 2, '#d63a2f', '#5a1010', 1);
      D.text(c, 'OFF', x + w / 2, y + h - 10, 7, '#fff', 'center', true);
      D.poly(c, [x + 14, y + 2, x + 22, y + 2, x + 18, y + 10], '#f2c94c');
    },
    // A wooden shelf full of round tins of film.
    film_reels(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 4, 8);
      D.rr(c, x, y - 60, w, h + 60, 4, D.grad(c, y - 60, y + h, ['#8a5a36', '#6b4422']), '#3a2412', 2);
      for (let s = 0; s < 3; s++) {
        const sy = y - 54 + s * 30;
        D.rr(c, x + 4, sy + 24, w - 8, 5, 1, '#4a2e16');
        for (let i = 0; i < 6; i++) { const rx = x + 16 + i * (w - 24) / 6; D.ell(c, rx, sy + 14, 11, 11, '#a7adb5', '#4f565c', 1.5); D.ell(c, rx, sy + 14, 4, 4, '#6f767c'); }
      }
    },
    // The brass lock of the back door: bright scratches and a bent wire (flat, on the wall of the lane).
    film_lock(c, x, y, w, h) {
      D.rr(c, x + 4, y - 6, w - 8, h + 2, 4, '#c9a23a', '#6b5414', 2);
      D.circle(c, x + w / 2, y + h / 2 - 6, 4, '#2a2216'); D.rr(c, x + w / 2 - 2, y + h / 2 - 4, 4, 9, 1, '#2a2216');
      for (const [a, b, c2, d] of [[8, 4, 14, 1], [w - 14, 6, w - 8, 2], [9, h - 12, 14, h - 8], [w - 13, h - 14, w - 8, h - 10]]) D.line(c, [x + a, y + b, x + c2, y + d], '#fff6cc', 1.2);
      D.line(c, [x + w / 2, y + h / 2 + 2, x + w / 2 + 3, y + h / 2 + 10, x + w / 2 + 12, y + h / 2 + 11, x + w / 2 + 14, y + h / 2 + 18], '#d8dde2', 1.8);
    },
    // Mrs. Tuyet's tea stall: a blue tarp roof on four poles, a low table, the teapot and cups, a small TV with
    // SPORT TV in the corner of its screen (a thing, fm_stall).
    film_teastall(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 8, 12);
      for (const px of [x + 6, x + w - 10]) { D.rr(c, px, y - 96, 5, 96 + h - 10, 2, '#7a7f86', '#4a4f55', 1); }
      // the low table
      block(c, x + 20, y + 8, w - 40, h - 20, 22, '#9a6a3a', 3);
      // teapot and cups
      const tx = x + 50, ty = y - 14;
      D.ell(c, tx, ty, 12, 9, '#e8e4dc', '#6b6b6b', 1.2); D.rr(c, tx - 4, ty - 13, 8, 5, 2, '#c9c4b8', '#6b6b6b', 1);
      D.line(c, [tx + 11, ty - 2, tx + 19, ty - 7], '#c9c4b8', 3); D.line(c, [tx - 11, ty - 4, tx - 15, ty + 2], '#9a958a', 2);
      for (let i = 0; i < 4; i++) { D.rr(c, x + 72 + i * 14, ty - 3, 9, 8, 2, '#f6f1e2', '#8a8270', 1); D.ell(c, x + 76.5 + i * 14, ty - 3, 4.5, 1.5, '#b07a2a'); }
      // the small TV
      const vx = x + w - 92, vy = y - 44;
      D.rr(c, vx, vy, 52, 36, 3, '#1d1f22', '#000', 1.2);
      D.rr(c, vx + 4, vy + 4, 44, 24, 2, D.grad(c, vy, vy + 30, ['#4aa0d0', '#2f7fb0']));
      for (let i = 0; i < 3; i++) D.line(c, [vx + 8, vy + 14 + i * 5, vx + 18 + i * 8, vy + 14 + i * 5], 'rgba(255,255,255,.6)', 1.5);
      D.rr(c, vx + 6, vy + 20, 26, 7, 1, 'rgba(0,0,0,.6)'); D.text(c, 'SPORT TV', vx + 19, vy + 23.5, 5.5, '#fff', 'center', true);
      D.rr(c, vx + 20, vy + 36, 12, 6, 1, '#3a3a3a');
      // the tarp roof
      D.poly(c, [x - 8, y - 92, x + w + 8, y - 92, x + w + 18, y - 70, x - 18, y - 70], '#2f7fc0', '#1f4f80', 2);
      for (let i = 0; i < 6; i++) D.line(c, [x + i * w / 5, y - 92, x - 12 + i * (w + 24) / 5, y - 70], 'rgba(255,255,255,.25)', 2);
      for (let i = 0; i < 12; i++) D.circle(c, x - 14 + i * (w + 28) / 11, y - 69, 3, '#2f7fc0');
    },
    // A green wheelie bin with its lid closed.
    film_bin(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 2, 7);
      D.poly(c, [x + 6, y - 40, x + w - 6, y - 40, x + w - 10, y + h - 4, x + 10, y + h - 4], '#3f8a4a', '#1f4f2a', 1.5);
      D.rr(c, x + 2, y - 48, w - 4, 10, 3, '#4a9a55', '#1f4f2a', 1.5);
      for (let i = 0; i < 3; i++) D.line(c, [x + 18 + i * 12, y - 30, x + 18 + i * 12, y + h - 12], 'rgba(0,0,0,.15)', 2);
      D.circle(c, x + 12, y + h - 4, 5, '#222'); D.circle(c, x + w - 12, y + h - 4, 5, '#222');
    },
  }, { film_snack: 104, film_ticket: 98, film_poster: 104, film_seats: 26, film_seat: 34, film_crane: 34, film_projector: 104, film_reels: 60, film_teastall: 96, film_bin: 48, film_tv: 8, film_coat: 8, film_checklist: 8, film_lock: 8 });

  // ---- the looks of the four rooms ------------------------------------------------------------------
  A.addStyles({
    floors: {
      // An old wine-red cinema carpet with pale gold diamonds, worn lighter in the middle: the lobby.
      film_carpet(c, T) {
        c.fillStyle = D.grad(c, T, 8 * T, ['#7a2430', '#6a1e29']); c.fillRect(T, T, 18 * T, 7 * T);
        const g = c.createRadialGradient(10 * T, 4.8 * T, 20, 10 * T, 4.8 * T, 5 * T);
        g.addColorStop(0, 'rgba(255,200,170,.18)'); g.addColorStop(1, 'rgba(255,200,170,0)');
        c.fillStyle = g; c.fillRect(T, T, 18 * T, 7 * T);
        for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
          const x = i * T + 32, y = j * T + 32;
          D.poly(c, [x, y - 14, x + 14, y, x, y + 14, x - 14, y], null, 'rgba(240,200,120,.28)', 1.5);
          D.poly(c, [x, y - 4, x + 4, y, x, y + 4, x - 4, y], 'rgba(240,200,120,.35)');
        }
        c.strokeStyle = 'rgba(240,200,120,.4)'; c.lineWidth = 4; c.strokeRect(T + 10, T + 10, 18 * T - 20, 7 * T - 20);
      },
      // Dark navy-purple carpet, the middle aisle lighter with small step lights along it: the hall.
      film_aisle(c, T) {
        c.fillStyle = '#2b2a4a'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(31);
        for (let i = 0; i < 400; i++) D.circle(c, T + r() * 18 * T, T + r() * 7 * T, 1 + r(), 'rgba(255,255,255,.04)');
        for (const [a, b] of [[8.5, 11], [1, 3.5], [16.5, 19]]) {
          c.fillStyle = '#3c3a62'; c.fillRect(a * T, T, (b - a) * T, 7 * T);
          for (let y = T + 40; y < 8 * T; y += 64) { D.circle(c, a * T + 6, y, 3, 'rgba(255,220,120,.85)'); D.circle(c, b * T - 6, y, 3, 'rgba(255,220,120,.85)'); }
        }
        c.fillStyle = 'rgba(255,255,255,.04)'; for (let y = T; y < 8 * T; y += 32) c.fillRect(8.5 * T, y, 2.5 * T, 2);
      },
      // Grey-green painted boards, faded, the paint coming off here and there: the projection room.
      film_boards(c, T) {
        c.fillStyle = '#7d8a80'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(43);
        for (let y = T; y < 8 * T; y += 28) {
          c.fillStyle = r() < 0.5 ? '#84918a' : '#76837a'; c.fillRect(T, y + 1, 18 * T, 26);
          D.line(c, [T, y, 19 * T, y], 'rgba(30,40,35,.35)', 1.5);
          for (let x = T + r() * 200; x < 19 * T; x += 180 + r() * 140) D.line(c, [x, y, x, y + 28], 'rgba(30,40,35,.3)', 1.5);
        }
        for (let i = 0; i < 26; i++) D.ell(c, T + r() * 18 * T, T + r() * 7 * T, 8 + r() * 18, 3 + r() * 5, 'rgba(160,120,80,.35)');
      },
      // Dark grey paving stones, wet and shining, small puddles: the back lane after the rain.
      film_wetstone(c, T) {
        c.fillStyle = '#4a4f54'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(57), S = 40;
        for (let j = 0; j * S < 7 * T; j++) for (let i = -1; i * S < 18 * T; i++) {
          const x = T + i * S + (j % 2) * S / 2, y = T + j * S;
          D.rr(c, x + 2, y + 2, S - 4, S - 4, 4, ['#565c62', '#50565c', '#5c6268'][Math.floor(r() * 3)]);
          if (r() < 0.3) D.line(c, [x + 8, y + 8, x + 18, y + 6], 'rgba(255,255,255,.18)', 2);
        }
        for (let i = 0; i < 10; i++) { const px = T + r() * 18 * T, py = T + 20 + r() * (7 * T - 40); D.ell(c, px, py, 24 + r() * 20, 7 + r() * 5, 'rgba(110,140,170,.35)'); D.ell(c, px - 6, py - 2, 10, 2, 'rgba(255,255,255,.35)'); }
      },
    },
    walls: {
      // Deep red wall with old framed film posters and brass lamps: the lobby.
      film_posters(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, [D.shade(room.wall, 0.05), room.wall]); c.fillRect(0, 0, W, T);
        const cols = [['#2f5f8a', '#f2d27a'], ['#3a6a3a', '#fff'], ['#8a5a20', '#ffe9b0'], ['#4a3a6a', '#f2c94c']];
        const free = tx => !room.doors.some(d => d.y === 0 && Math.abs(d.x + 0.5 - tx) < 1.4);
        [[4.6, 0], [9.0, 1], [12.0, 2], [17.0, 3]].forEach(([tx, k]) => {
          if (!free(tx)) return;
          const px = tx * T;
          D.rr(c, px - 18, 6, 36, 46, 2, '#c9a24a', '#7a5a1c', 2);
          D.rr(c, px - 14, 10, 28, 38, 1, cols[k][0]);
          D.circle(c, px, 24, 7, cols[k][1]); D.rr(c, px - 10, 36, 20, 3, 1, cols[k][1]); D.rr(c, px - 7, 41, 14, 2, 1, cols[k][1]);
        });
        for (const tx of [1.6, 8.2, 15.4]) if (free(tx)) { const lx = tx * T; D.rr(c, lx - 3, 16, 6, 14, 2, '#b8893a'); D.poly(c, [lx - 9, 14, lx + 9, 14, lx + 5, 4, lx - 5, 4], '#f6e2a8', '#b8893a', 1); D.ell(c, lx, 30, 16, 8, 'rgba(255,230,150,.12)'); }
        c.fillStyle = '#c9a24a'; c.fillRect(T, T - 14, W - 2 * T, 3);
        c.fillStyle = D.shade(room.wall, -0.14); c.fillRect(T, T - 11, W - 2 * T, 11);
      },
      // The big white screen across the top wall, red velvet curtains at both sides: the hall.
      film_screen(c, room, W, T) {
        c.fillStyle = '#1e1a30'; c.fillRect(0, 0, W, T);
        D.rr(c, 3 * T, 6, W - 6 * T, T - 14, 2, D.grad(c, 6, T - 8, ['#f4f4f0', '#dcdcd6']), '#555', 2);
        for (const side of [0, 1]) {
          const x0 = side ? W - 3.3 * T : 1.0 * T, w = 2.3 * T;
          c.fillStyle = D.grad(c, 0, T, ['#a8242e', '#7a1820']); c.fillRect(x0, 0, w, T);
          for (let x = x0 + 10; x < x0 + w; x += 18) D.line(c, [x, 0, x + (side ? -4 : 4), T], 'rgba(0,0,0,.22)', 3);
        }
        c.fillStyle = '#c9a24a'; c.fillRect(T, 0, W - 2 * T, 5);
        c.fillStyle = '#15121f'; c.fillRect(T, T - 8, W - 2 * T, 8);
      },
      // Charcoal grey, an old poster of a film reel, a cable running along the foot of the wall: the projection room.
      film_booth(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, [D.shade(room.wall, 0.04), room.wall]); c.fillRect(0, 0, W, T);
        const r = rngOf(73);
        for (let i = 0; i < 200; i++) D.circle(c, r() * W, r() * T, 0.8 + r(), 'rgba(0,0,0,.08)');
        const px = 5.6 * T;
        D.rr(c, px - 20, 8, 40, 44, 2, '#e8dcc0', '#6b6b6b', 1.5);
        D.circle(c, px, 26, 12, '#3a3f45'); for (let a = 0; a < 5; a++) D.circle(c, px + Math.cos(a * 1.257) * 6, 26 + Math.sin(a * 1.257) * 6, 2.5, '#e8dcc0');
        D.text(c, 'FILM', px, 46, 8, '#3a3f45', 'center', true);
        D.rr(c, T, T - 16, W - 2 * T, 4, 2, '#1d1f22');
        c.fillStyle = D.shade(room.wall, -0.12); c.fillRect(T, T - 10, W - 2 * T, 10);
      },
    },
    around: {
      // The back of the cinema along the top: old yellow wall, flaking, a small tin roof over the green iron back
      // door; the neighbours' walls left and right and at the bottom, electric wires high above.
      film_lane(c, room, W, H, T) {
        c.fillStyle = D.grad(c, 0, T, ['#d9c27a', '#c9ae62']); c.fillRect(0, 0, W, T);
        const r = rngOf(91);
        for (let i = 0; i < 18; i++) D.ell(c, r() * W, 8 + r() * (T - 20), 8 + r() * 16, 4 + r() * 6, 'rgba(150,140,120,.45)');
        for (const d of room.doors) if (d.y === 0) {
          const dx = d.x * T;
          D.rr(c, dx - 10, 2, T + 20, T - 4, 2, '#2f6a4a', '#1a3a28', 2);
          for (let k = 0; k < 4; k++) D.line(c, [dx - 6, 10 + k * 12, dx + T + 6, 10 + k * 12], 'rgba(0,0,0,.18)', 2);
          D.poly(c, [dx - 22, 6, dx + T + 22, 6, dx + T + 16, -2, dx - 16, -2], '#9aa0a8', '#5a6066', 1.5);
        }
        D.rr(c, 3 * T, 14, 40, 26, 2, '#4a4f55', '#2a2c30', 1.5); for (let k = 0; k < 4; k++) D.line(c, [3 * T + 4, 18 + k * 6, 3 * T + 36, 18 + k * 6], '#6f767c', 1.5);
        // the neighbours' walls: grey-blue and pale green plaster
        c.fillStyle = '#8a9aa0'; c.fillRect(0, T, T, H - T);
        c.fillStyle = '#a3b39a'; c.fillRect(W - T, T, T, H - T);
        c.fillStyle = '#9a8f80'; c.fillRect(0, H - T, W, T);
        for (let i = 0; i < 40; i++) { const side = i % 3, x = side === 0 ? r() * T : side === 1 ? W - r() * T : r() * W, y = side === 2 ? H - T + r() * T : T + r() * (H - T); D.ell(c, x, y, 6 + r() * 10, 3 + r() * 5, 'rgba(0,0,0,.08)'); }
        c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(T - 6, T, 6, H - 2 * T + 6); c.fillRect(W - T, T, 6, H - 2 * T + 6); c.fillRect(T - 6, H - T, W - 2 * T + 12, 6);
        for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(0, 20 + k * 9); c.quadraticCurveTo(W / 2, 46 + k * 11, W, 14 + k * 8); c.strokeStyle = '#1d1f22'; c.lineWidth = 1.5; c.stroke(); }
        // a window with green shutters on the right neighbour's wall, a potted plant on the left one
        D.rr(c, W - T + 10, 3.4 * T, T - 20, 60, 2, '#3f8a5e', '#2c5f40', 1.5);
        D.rr(c, 10, 5.6 * T, T - 20, 18, 3, '#b8603a'); D.circle(c, T / 2, 5.6 * T - 4, 14, '#4aa052');
      },
    },
  });
})();
