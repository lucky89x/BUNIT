// Side story "Muop at the Lake" — pictures of its clues, and the things only this story brings: the lake park's grass
// and the lake around it (room styles), the water that comes into the park with its stone edge, the little boat, the
// fish seller's basins, the balloon stand, the red bridge, peach trees, a kumquat tree, a flower bed and the crane.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  const paw = (x, y, k, col) => `<ellipse cx="${x}" cy="${y}" rx="${4 * k}" ry="${3.4 * k}" fill="${col}"/><circle cx="${x - 4.5 * k}" cy="${y - 5 * k}" r="${1.7 * k}" fill="${col}"/><circle cx="${x - 1.5 * k}" cy="${y - 6.6 * k}" r="${1.7 * k}" fill="${col}"/><circle cx="${x + 1.8 * k}" cy="${y - 6.6 * k}" r="${1.7 * k}" fill="${col}"/><circle cx="${x + 4.8 * k}" cy="${y - 5 * k}" r="${1.7 * k}" fill="${col}"/>`;
  // A folded paper crane, white, with nothing written on it.
  const crane = (x, y, k) => `<path d="M${x - 30 * k} ${y + 8 * k} L${x - 4 * k} ${y - 30 * k} L${x + 8 * k} ${y + 4 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 8 * k} ${y + 6 * k} L${x + 26 * k} ${y - 26 * k} L${x + 22 * k} ${y + 8 * k} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x + 22 * k} ${y + 8 * k} L${x - 4 * k} ${y + 22 * k} Z" fill="#dfe4ea" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x + 22 * k} ${y + 8 * k} L${x + 42 * k} ${y - 16 * k} L${x + 34 * k} ${y + 10 * k} Z M${x + 42 * k} ${y - 16 * k} L${x + 52 * k} ${y - 10 * k} L${x + 42 * k} ${y - 9 * k} Z" fill="#fff" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M${x - 30 * k} ${y + 8 * k} L${x - 50 * k} ${y - 8 * k} L${x - 26 * k} ${y} Z" fill="#eef1f5" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>`;
  const fishIcon = (x, y, k, col) => `<ellipse cx="${x}" cy="${y}" rx="${9 * k}" ry="${4.5 * k}" fill="${col}"/><path d="M${x + 8 * k} ${y} L${x + 15 * k} ${y - 5 * k} L${x + 15 * k} ${y + 5 * k} Z" fill="${col}"/><circle cx="${x - 5 * k}" cy="${y - 1 * k}" r="${1.1 * k}" fill="#222"/>`;
  // A small red humpback bridge seen from the side, with a dark arch under it.
  const bridge = (x, y, w, h) => `<path d="M${x} ${y + h} Q${x + w / 2} ${y - h * 0.35} ${x + w} ${y + h} L${x + w - 10} ${y + h} Q${x + w / 2} ${y + h * 0.05} ${x + 10} ${y + h} Z" fill="#c8402f" stroke="#7a2116" stroke-width="2"/>
    <path d="M${x + 12} ${y + h} Q${x + w / 2} ${y + h * 0.12} ${x + w - 12} ${y + h} Z" fill="#2d3e48" opacity=".75"/>
    ${[0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map(t => { const px = x + w * t, py = y + h - (1 - Math.pow(2 * t - 1, 2)) * h * 0.67; return `<path d="M${px} ${py} V${py - 12}" stroke="#7a2116" stroke-width="2.5"/>`; }).join('')}
    <path d="M${x + w * 0.1} ${y + h - h * 0.24 - 12} Q${x + w / 2} ${y - h * 0.35 - 6} ${x + w * 0.9} ${y + h - h * 0.24 - 12}" stroke="#e05a40" stroke-width="3" fill="none"/>`;

  Object.assign(TT.art.clues, {
    // Wet cat footprints from the fish basin to the red bridge by the lake.
    lc_prints: svg(`<rect width="160" height="120" fill="#9fd07f"/><rect width="160" height="34" fill="#6fb4d8"/>
      <path d="M0 14 q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#a9dcf2" stroke-width="2" fill="none"/>
      <rect y="32" width="160" height="5" fill="#b9b2a0"/>${bridge(96, 4, 56, 32)}
      ${[[18, 104], [10, 96], [30, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#f6b6c8"/>`).join('')}
      <ellipse cx="30" cy="96" rx="25" ry="12" fill="#2f6fbf" stroke="#1d4a85" stroke-width="2"/><ellipse cx="30" cy="93" rx="21" ry="8" fill="#8fd0ee"/>
      ${fishIcon(24, 93, 0.8, '#e8973a')}${fishIcon(38, 94, 0.7, '#9aa3ad')}
      ${paw(60, 92, 1, '#4f6a3a')}${paw(72, 80, 1, '#4f6a3a')}${paw(86, 72, 1, '#55703f')}${paw(98, 60, 1, '#5b7645')}${paw(110, 50, 1, '#617c4b')}
      <path d="M52 100 q4 -6 8 0" stroke="#5aa0d0" stroke-width="2" fill="none"/>`),
    // Under the bridge: a wooden post with tufts of orange fur, and the smell of fish.
    lc_fur: svg(`<rect width="160" height="120" fill="#4b6470"/><path d="M0 0 H160 V40 Q80 -6 0 40 Z" fill="#c8402f" stroke="#7a2116" stroke-width="3"/>
      <rect y="92" width="160" height="28" fill="#3d7fa8"/><path d="M0 100 q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#7fc0e2" stroke-width="2" fill="none"/>
      <rect x="66" y="30" width="22" height="78" rx="3" fill="#8a623f" stroke="#4a3220" stroke-width="2"/><path d="M70 40 V100 M80 36 V104" stroke="rgba(40,22,8,.35)" stroke-width="2"/>
      ${[[64, 58], [90, 64], [66, 74], [88, 50]].map(([x, y]) => `<path d="M${x} ${y} q-8 -3 -12 2 M${x} ${y + 2} q-9 2 -12 7 M${x} ${y + 4} q-6 5 -6 10" stroke="#e8973a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`).join('')}
      <path d="M112 62 q6 -6 0 -12 t0 -12 M124 66 q6 -6 0 -12 t0 -12 M136 62 q6 -6 0 -12 t0 -12" stroke="#f1e6c8" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      ${fishIcon(126, 76, 1.1, '#cfd6dc')}`),
    // The white crane with no word, on the grass by the little boat.
    lc_crane: svg(`<rect width="160" height="120" fill="#9fd07f"/><rect width="160" height="30" fill="#6fb4d8"/>
      <path d="M20 22 Q80 34 140 22 L132 8 Q80 16 28 8 Z" fill="#9a6a3c" stroke="#5a3a1c" stroke-width="2"/><path d="M28 8 Q80 16 132 8" stroke="#c9945c" stroke-width="3" fill="none"/>
      <rect y="28" width="160" height="5" fill="#b9b2a0"/>
      ${[[18, 104], [140, 100], [128, 110], [30, 112]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#f6b6c8"/>`).join('')}
      <ellipse cx="80" cy="96" rx="44" ry="7" fill="rgba(40,60,30,.25)"/>${crane(80, 74, 1.2)}`),
  });

  const A = TT.art;
  if (!A.addProps || !A.draw) return;                     // only the clue pictures are needed outside the game
  const D = A.draw, { shade, grad, rr, circle, ell, line, poly, text, shadow } = D;
  const rng = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const ripples = (c, x0, y0, w, h, seed, col) => {
    const r = rng(seed);
    for (let i = 0; i < w * h / 1400; i++) {
      const x = x0 + 10 + r() * (w - 30), y = y0 + 6 + r() * (h - 12);
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6, y - 3, x + 12, y); c.quadraticCurveTo(x + 18, y + 3, x + 24, y);
      c.strokeStyle = col || 'rgba(255,255,255,.45)'; c.lineWidth = 2; c.stroke();
    }
  };
  const blossom = (c, x, y, r, seed) => {        // a round crown of pink peach flowers
    const g = rng(seed);
    for (let i = 0; i < 26; i++) { const a = g() * Math.PI * 2, d = g() * r; circle(c, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8, 7 + g() * 5, ['#f6b6c8', '#f39ab5', '#fbd0dc', '#ee86a6'][i % 4]); }
    for (let i = 0; i < 14; i++) { const a = g() * Math.PI * 2, d = g() * r; circle(c, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8, 1.8, '#c2185b'); }
  };
  const lantern = (c, x, y, k) => {
    line(c, [x, y - 10 * k, x, y - 4 * k], '#5a3a1c', 1.5);
    ell(c, x, y + 4 * k, 8 * k, 10 * k, '#d8342a', '#8f1d15', 1.2); rr(c, x - 5 * k, y - 6 * k, 10 * k, 3 * k, 1, '#f0b429'); rr(c, x - 5 * k, y + 13 * k, 10 * k, 3 * k, 1, '#f0b429');
    line(c, [x, y + 16 * k, x, y + 22 * k], '#f0b429', 1.5);
  };

  A.addStyles({
    floors: {
      // Soft green grass with fallen pink peach petals and small yellow flowers.
      lostcat_grass(c, T) {
        c.fillStyle = '#93c973'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rng(61);
        for (let i = 0; i < 26; i++) { c.fillStyle = i % 2 ? 'rgba(120,180,90,.45)' : 'rgba(175,215,130,.4)'; c.beginPath(); c.ellipse(T + r() * 18 * T, T + r() * 7 * T, 40 + r() * 60, 18 + r() * 24, 0, 0, Math.PI * 2); c.fill(); }
        for (let i = 0; i < 520; i++) { const x = T + r() * 18 * T, y = T + r() * 7 * T; line(c, [x, y, x + (r() - 0.5) * 4, y - 5 - r() * 4], i % 3 ? '#7db35e' : '#a9d98a', 1.4); }
        for (let i = 0; i < 70; i++) { const x = T + r() * 18 * T, y = T + r() * 7 * T; ell(c, x, y, 3, 2, ['#f6b6c8', '#f39ab5', '#fbd0dc'][i % 3]); }
        for (let i = 0; i < 26; i++) { const x = T + r() * 18 * T, y = T + r() * 7 * T; circle(c, x, y, 2.6, '#f7d038'); circle(c, x, y, 1, '#c98a10'); }
      },
    },
    around: {
      // The lake along the top, with a stone edge, red flags and a string of lanterns; peach trees on both sides;
      // a low green fence, a red-tiled pavement and the street at the bottom.
      lostcat_lake(c, room, W, H, T) {
        c.fillStyle = grad(c, 0, T, ['#5aa6d1', '#79bde0']); c.fillRect(0, 0, W, T);
        ripples(c, 0, 0, W, T, 3);
        // the stone edge of the lake along the park (the water comes in on the right, from x 11)
        rr(c, T - 6, T - 10, 10 * T + 6, 12, 2, '#c9c1ae', '#8f8774', 1.5);
        for (let x = T; x < 11 * T; x += 26) line(c, [x, T - 9, x, T + 1], 'rgba(110,100,80,.4)', 1.2);
        // red flags on poles along the edge, and lanterns hanging between them
        for (const fx of [1.3, 3.7, 9.6]) {
          const x = fx * T;
          line(c, [x, T - 6, x, 6], '#6b6f76', 2.5);
          poly(c, [x + 1, 7, x + 24, 12, x + 1, 19], '#d8342a', '#8f1d15', 1); D.star(c, x + 9, 13, 3.4, '#ffd84a');
        }
        c.beginPath(); c.moveTo(1.3 * T, 12); c.quadraticCurveTo(2.5 * T, 30, 3.7 * T, 12); c.strokeStyle = '#5a3a1c'; c.lineWidth = 1.2; c.stroke();
        for (const t of [0.3, 0.5, 0.7]) lantern(c, (1.3 + 2.4 * t) * T, 12 + 18 * 4 * t * (1 - t) + 10, 0.8);
        // sides: grass and peach trees in bloom
        c.fillStyle = '#7fb866'; c.fillRect(0, T, T, H - T); c.fillRect(W - T, T, T, H - T);
        const r = rng(29);
        for (let i = 0; i < 16; i++) {
          const side = i % 2, x = side ? W - T * 0.5 + (r() - 0.5) * 20 : T * 0.5 + (r() - 0.5) * 20, y = T + 30 + (i >> 1) * 56 + r() * 20;
          line(c, [x, y + 20, x + (r() - 0.5) * 8, y - 6], '#6e4a2d', 4);
          blossom(c, x, y - 10, 22, 7 + i);
        }
        // bottom: a low fence, then a red-tiled pavement and the street
        c.fillStyle = '#c96f4f'; c.fillRect(0, H - T, W, T);
        for (let x = 0; x < W; x += 24) for (let y = H - T + 12; y < H - 18; y += 12) { c.fillStyle = shade('#c96f4f', ((x * 3 + y * 7) % 9) / 90 - 0.05); c.fillRect(x + 1 + ((y / 12) % 2 ? 12 : 0), y + 1, 22, 10); }
        c.fillStyle = '#5b5f66'; c.fillRect(0, H - 18, W, 18);
        for (let x = 12; x < W; x += 70) rr(c, x, H - 10, 34, 4, 2, '#e9e6dc');
        line(c, [T - 4, H - T + 6, W - T + 4, H - T + 6], '#2f6b45', 3);
        for (let x = T; x <= W - T; x += 16) { line(c, [x, H - T + 6, x, H - T - 8], '#2f6b45', 2.5); c.beginPath(); c.arc(x + 8, H - T - 8, 8, Math.PI, 0); c.strokeStyle = '#2f6b45'; c.lineWidth = 2; c.stroke(); }
      },
    },
  });

  A.addProps({
    // The part of the lake that comes into the park: deep blue water with ripples. Flat: drawn under everything.
    lostcat_water(c, x, y, w, h) {
      c.fillStyle = grad(c, y, y + h, ['#79bde0', '#4f9cc8']); c.fillRect(x, y, w, h);
      ripples(c, x, y, w, h, 11);
      for (let i = 0; i < 3; i++) { ell(c, x + 60 + i * 150, y + 30 + (i % 2) * 50, 14, 8, '#4f9a5a'); ell(c, x + 60 + i * 150, y + 30 + (i % 2) * 50, 4, 3, '#79bde0'); }   // a few water leaves
    },
    // The stone edge and low railing round that water. It covers the whole water, so nobody walks into the lake,
    // but draws only the edge along its left side and its bottom.
    lostcat_shore(c, x, y, w, h) {
      rr(c, x - 4, y - 2, 12, h + 4, 2, '#c9c1ae', '#8f8774', 1.5);
      rr(c, x - 4, y + h - 10, w + 6, 12, 2, '#c9c1ae', '#8f8774', 1.5);
      for (let px = x + 4; px < x + w; px += 26) line(c, [px, y + h - 9, px, y + h + 1], 'rgba(110,100,80,.4)', 1.2);
      // a low railing: posts and a rail along the bottom, and along the left side
      for (let px = x + 16; px < x + w - 4; px += 36) { if (px > x + 196 && px < x + 236) continue; rr(c, px - 2.5, y + h - 26, 5, 20, 2, '#2f6b45'); }
      line(c, [x + 14, y + h - 22, x + 198, y + h - 22], '#2f6b45', 3); line(c, [x + 232, y + h - 22, x + w - 4, y + h - 22], '#2f6b45', 3);
      for (let py = y + 14; py < y + h - 14; py += 34) rr(c, x + 1, py - 18, 5, 20, 2, '#2f6b45');
      line(c, [x + 3.5, y + 4, x + 3.5, y + h - 22], '#2f6b45', 3);
      // the post the boat is tied to, in the gap of the railing
      rr(c, x + 209, y + h - 30, 10, 26, 3, '#8a623f', '#4a3220', 1.5);
    },
    // A little wooden rowing boat on the water, tied to the shore with a rope.
    lostcat_boat(c, x, y, w, h) {
      ell(c, x + w / 2, y + h + 4, w / 2 + 6, 9, 'rgba(20,50,80,.25)');
      c.beginPath(); c.moveTo(x, y + h * 0.35); c.quadraticCurveTo(x + w / 2, y + h + 14, x + w, y + h * 0.35); c.quadraticCurveTo(x + w / 2, y - 8, x, y + h * 0.35); c.closePath();
      c.fillStyle = grad(c, y - 8, y + h + 14, ['#b47a45', '#7a4a22']); c.fill(); c.strokeStyle = '#4a2a10'; c.lineWidth = 2; c.stroke();
      c.beginPath(); c.moveTo(x + 10, y + h * 0.35); c.quadraticCurveTo(x + w / 2, y + h + 4, x + w - 10, y + h * 0.35); c.quadraticCurveTo(x + w / 2, y + 2, x + 10, y + h * 0.35); c.closePath();
      c.fillStyle = '#d8a86e'; c.fill();
      for (const t of [0.3, 0.7]) rr(c, x + w * t - 6, y + 2, 12, h - 2, 2, '#9a6a3c', '#5a3a1c', 1);
      line(c, [x + w / 2 - 30, y + h * 0.35, x + w / 2 + 30, y + h * 0.35], 'rgba(90,50,20,.35)', 1.5);
      // a rope down to the post on the shore
      c.beginPath(); c.moveTo(x + 8, y + h * 0.5); c.quadraticCurveTo(x - 10, y + h + 2, x - 3, y + h + 12); c.strokeStyle = '#d9c38a'; c.lineWidth = 2; c.stroke();
    },
    // Mrs. Sau's fish: three plastic basins of water with fish, a stool, and a little sign.
    lostcat_basins(c, x, y, w, h) {
      shadow(c, x + w / 2, y + h - 2, w / 2 + 6, 10);
      const cols = ['#2f6fbf', '#d8342a', '#2f9e6f'];
      for (let i = 0; i < 3; i++) {
        const cx = x + 26 + i * (w - 52) / 2, cy = y + h - 22 + (i % 2) * 6;
        ell(c, cx, cy + 6, 25, 11, shade(cols[i], -0.2), shade(cols[i], -0.4), 1.5);
        ell(c, cx, cy, 25, 11, cols[i], shade(cols[i], -0.4), 1.5); ell(c, cx, cy, 20, 8, '#8fd0ee');
        for (const [dx, dy, col] of [[-8, -1, '#e8973a'], [6, 2, '#9aa3ad'], [2, -3, '#c9cfd4']]) { ell(c, cx + dx, cy + dy, 6, 2.6, col); poly(c, [cx + dx + 5, cy + dy, cx + dx + 9, cy + dy - 3, cx + dx + 9, cy + dy + 3], col); }
      }
      rr(c, x + w - 30, y - 30, 30, 18, 2, '#f6efdc', '#8a7a52', 1.2); text(c, 'CÁ', x + w - 15, y - 21, 10, '#c0392b', 'center', true);
      line(c, [x + w - 15, y - 12, x + w - 15, y + 8], '#8a7a52', 2);
    },
    // Mr. Vui's balloons: a pole with a big bunch of balloons on strings.
    lostcat_balloons(c, x, y, w, h) {
      const cx = x + w / 2, by = y + h;
      shadow(c, cx, by - 2, w / 2 + 6, 7);
      rr(c, cx - 12, by - 10, 24, 8, 3, '#6b6f76', '#3b3f46', 1.2); line(c, [cx, by - 8, cx, y - 44], '#6b6f76', 3);
      const balls = [[-26, -96, '#d8342a'], [0, -112, '#f2c94c'], [24, -98, '#e86aa0'], [-14, -78, '#3f7fd6'], [14, -80, '#d8342a'], [-34, -66, '#f2c94c'], [32, -70, '#4fae5a'], [0, -88, '#f39c3a']];
      for (const [dx, dy] of balls) line(c, [cx, y - 44, cx + dx, y + dy + 14], 'rgba(60,60,60,.6)', 1);
      for (const [dx, dy, col] of balls) { ell(c, cx + dx, y + dy, 13, 15, col, shade(col, -0.3), 1.2); ell(c, cx + dx - 4, y + dy - 5, 3.5, 5, 'rgba(255,255,255,.45)'); poly(c, [cx + dx - 3, y + dy + 15, cx + dx + 3, y + dy + 15, cx + dx, y + dy + 11], shade(col, -0.2)); }
    },
    // A peach tree in bloom (hoa đào), the tree of Tết in the north.
    lostcat_peach(c, x, y, w, h) {
      const cx = x + w / 2, by = y + h;
      shadow(c, cx, by - 4, w / 2 + 8, 9);
      line(c, [cx, by - 4, cx - 4, by - 44, cx - 20, by - 70], '#6e4a2d', 7); line(c, [cx - 4, by - 44, cx + 16, by - 74], '#6e4a2d', 6); line(c, [cx - 2, by - 30, cx + 26, by - 46], '#6e4a2d', 4);
      blossom(c, cx - 22, by - 78, 26, 3); blossom(c, cx + 18, by - 84, 28, 5); blossom(c, cx + 28, by - 52, 18, 8); blossom(c, cx - 2, by - 100, 22, 9);
      lantern(c, cx - 30, by - 52, 0.9);
    },
    // A kumquat tree (cây quất) in a blue pot with a red ribbon.
    lostcat_kumquat(c, x, y, w, h) {
      const cx = x + w / 2, by = y + h;
      shadow(c, cx, by - 2, w / 2 + 2, 6);
      const g = rng(13);
      for (let i = 0; i < 22; i++) circle(c, cx + (g() - 0.5) * 44, by - 52 + (g() - 0.5) * 36, 8 + g() * 4, ['#2f7d3d', '#3a8f48', '#46a355'][i % 3]);
      for (let i = 0; i < 16; i++) circle(c, cx + (g() - 0.5) * 40, by - 52 + (g() - 0.5) * 32, 3.4, '#f39c1a', '#b8650a', 0.8);
      poly(c, [cx - 18, by - 30, cx + 18, by - 30, cx + 13, by - 3, cx - 13, by - 3], grad(c, by - 30, by, ['#4f8fd0', '#2f5f9a']), '#1d3f6b', 1.5);
      rr(c, cx - 20, by - 33, 40, 6, 2, '#6aa6e0', '#1d3f6b', 1.2); rr(c, cx - 18, by - 22, 36, 5, 1, '#d8342a');
    },
    // A flower bed of yellow chrysanthemums and red flowers with a stone edge.
    lostcat_flowers(c, x, y, w, h) {
      rr(c, x, y, w, h, 8, '#8a6a45', '#c9c1ae', 4);
      const g = rng(21);
      for (let i = 0; i < 46; i++) { const fx = x + 10 + g() * (w - 20), fy = y + 6 + g() * (h - 14); circle(c, fx, fy - 4, 6, '#3a8f48'); circle(c, fx, fy - 8, 5, i % 3 ? '#f7c531' : '#e0402f'); circle(c, fx, fy - 8, 1.8, '#a8650a'); }
    },
    // The small red bridge, seen from the side: a hump of red wood over the water, a dark arch under it, stone feet.
    lostcat_bridge(c, x, y, w, h) {
      const by = y + h, top = y - 6;
      ell(c, x + w / 2, by + 2, w / 2, 6, 'rgba(20,50,80,.25)');
      c.beginPath(); c.moveTo(x + 14, by); c.quadraticCurveTo(x + w / 2, by - h * 1.1, x + w - 14, by); c.closePath(); c.fillStyle = 'rgba(25,40,50,.75)'; c.fill();   // the dark arch
      rr(c, x, by - 14, 18, 16, 2, '#b8b0a0', '#7a7466', 1.5); rr(c, x + w - 18, by - 14, 18, 16, 2, '#b8b0a0', '#7a7466', 1.5);
      c.beginPath(); c.moveTo(x + 4, by - 12); c.quadraticCurveTo(x + w / 2, top - 22, x + w - 4, by - 12);
      c.lineTo(x + w - 14, by - 4); c.quadraticCurveTo(x + w / 2, top + 4, x + 14, by - 4); c.closePath();
      c.fillStyle = grad(c, top - 10, by, ['#e0583f', '#b8382a']); c.fill(); c.strokeStyle = '#7a2116'; c.lineWidth = 2; c.stroke();
      const at = t => { const u = 1 - t; return { x: u * u * (x + 4) + 2 * u * t * (x + w / 2) + t * t * (x + w - 4), y: u * u * (by - 12) + 2 * u * t * (top - 22) + t * t * (by - 12) }; };
      for (let i = 1; i < 10; i++) { const p = at(i / 10); line(c, [p.x, p.y, p.x, p.y - 14], '#7a2116', 2.5); }
      c.beginPath(); for (let i = 0; i <= 20; i++) { const p = at(i / 20); if (i) c.lineTo(p.x, p.y - 14); else c.moveTo(p.x, p.y - 14); } c.strokeStyle = '#e8644a'; c.lineWidth = 3.5; c.stroke();
    },
    // The white paper crane Vy leaves on the grass (no word on it).
    lostcat_crane(c, x, y, w, h) {
      const cx = x + w / 2, cy = y + h / 2 + 2, k = 0.42;
      ell(c, cx, cy + 9, 16, 4, 'rgba(25,40,20,.25)');
      poly(c, [cx - 30 * k, cy + 8 * k, cx - 4 * k, cy - 30 * k, cx + 8 * k, cy + 4 * k], '#fff', '#8a8f98', 1);
      poly(c, [cx - 8 * k, cy + 6 * k, cx + 26 * k, cy - 26 * k, cx + 22 * k, cy + 8 * k], '#eef1f5', '#8a8f98', 1);
      poly(c, [cx - 30 * k, cy + 8 * k, cx + 22 * k, cy + 8 * k, cx - 4 * k, cy + 22 * k], '#dfe4ea', '#8a8f98', 1);
      poly(c, [cx + 22 * k, cy + 8 * k, cx + 42 * k, cy - 16 * k, cx + 34 * k, cy + 10 * k], '#fff', '#8a8f98', 1);
      poly(c, [cx - 30 * k, cy + 8 * k, cx - 50 * k, cy - 8 * k, cx - 26 * k, cy], '#eef1f5', '#8a8f98', 1);
    },
  }, { lostcat_basins: 30, lostcat_balloons: 120, lostcat_peach: 110, lostcat_kumquat: 70, lostcat_boat: 10 });
})();
