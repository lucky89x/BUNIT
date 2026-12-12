// Add-on case VT01 "The Fish on the Hook" — the pictures of its clues (notebook, cabinet card), the furniture and
// the room looks it brings itself: the grocery inside (cement floor, a wall of shelves), the pavement in front of
// it and the bank of the canal under the little bridge.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  const txt = (x, y, s, size, fill, extra) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" font-family="Arial" ${extra || ''}>${s}</text>`;
  // A small sandal print with a flower in it, (x, y) its middle.
  const printSvg = (x, y, k, col) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -24 C10 -24 12 -12 11 0 C10 14 8 24 0 24 C-8 24 -10 14 -11 0 C-12 -12 -10 -24 0 -24 Z" fill="${col}"/>
    <g fill="rgba(255,255,255,.75)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${Math.cos(a * Math.PI / 180) * 4}" cy="${-6 + Math.sin(a * Math.PI / 180) * 4}" rx="2.6" ry="2.6"/>`).join('')}</g><circle cx="0" cy="-6" r="2" fill="#f6d36b"/></g>`;
  const kitten = (x, y, col, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)"><ellipse cx="0" cy="0" rx="11" ry="7" fill="${col}" stroke="#5a3a20" stroke-width="1"/><circle cx="9" cy="-5" r="6" fill="${col}" stroke="#5a3a20" stroke-width="1"/>
    <path d="M5 -9 L6 -15 L9 -10 Z M10 -10 L13 -15 L14 -8 Z" fill="${col}" stroke="#5a3a20" stroke-width=".8"/><circle cx="11" cy="-6" r="1" fill="#222"/><path d="M-10 0 q-6 -4 -4 -9" stroke="${col}" stroke-width="3" fill="none"/></g>`;

  Object.assign(TT.art.clues, {
    // The empty hook on the shop wall, a short string on it, and the mark of 1.5 m beside it.
    vf_hook: svg(`<rect width="160" height="120" fill="#e8dcc0"/><rect y="96" width="160" height="24" fill="#a9a493"/>
      <rect x="112" y="6" width="40" height="90" fill="#7a5a3a" stroke="#4a3420" stroke-width="2"/><rect x="117" y="12" width="30" height="80" fill="#5a4028"/><circle cx="142" cy="54" r="2.5" fill="#d9b56a"/>
      <rect x="70" y="18" width="14" height="8" rx="2" fill="#6b6f78"/><path d="M77 26 V42 Q77 54 66 52 Q58 50 60 42" stroke="#6b6f78" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M71 40 q-2 8 2 14" stroke="#c9a35a" stroke-width="2" fill="none"/>
      <path d="M20 22 H34 M20 96 V22" stroke="#d6362b" stroke-width="2"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M20 ${96 - i * 14.8} H${i % 2 ? 26 : 30}" stroke="#d6362b" stroke-width="1.5"/>`).join('')}
      ${txt(40, 26, '1.5 m', 9, '#d6362b', 'font-weight="700" text-anchor="start"')}`),

    // The wet print on the stool, next to Grandma Lua's sandal.
    vf_print: svg(`<rect width="160" height="120" fill="#8a6a46"/><ellipse cx="80" cy="62" rx="68" ry="50" fill="#c8935a" stroke="#6b4a2f" stroke-width="3"/>
      <ellipse cx="80" cy="62" rx="56" ry="40" fill="none" stroke="rgba(110,70,30,.25)" stroke-width="2"/>
      ${printSvg(62, 62, 1, 'rgba(70,60,60,.55)')}
      <g transform="translate(108 64) rotate(8)"><path d="M0 -36 C15 -36 17 -18 16 0 C15 21 12 36 0 36 C-12 36 -15 21 -16 0 C-17 -18 -15 -36 0 -36 Z" fill="#6b4a8a" stroke="#3a2a4a" stroke-width="2"/><path d="M-14 -10 Q0 -20 14 -10" stroke="#9a7ab8" stroke-width="5" fill="none"/></g>`),

    // Drops of water on the cement floor, from the foot of the stool to the back door.
    vf_drops: svg(`<rect width="160" height="120" fill="#b7b7a8"/>${[[20, 30], [40, 24], [60, 30], [80, 22], [100, 28], [120, 20]].map(([x, y]) => `<path d="M${x} ${y} H${x + 18} M${x} ${y + 40} H${x + 18} M${x} ${y + 80} H${x + 18}" stroke="rgba(0,0,0,.06)" stroke-width="2"/>`).join('')}
      <rect x="4" y="70" width="26" height="40" fill="#8a5a36" stroke="#5a3a20" stroke-width="2"/><rect x="132" y="4" width="26" height="112" fill="#6b4a2f" stroke="#3a2a1a" stroke-width="2"/>
      ${[[38, 84], [52, 76], [64, 70], [78, 62], [90, 56], [104, 48], [116, 42], [126, 36]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${4 - (i % 2)}" ry="${3 - (i % 2) * 0.5}" fill="rgba(90,120,140,.55)"/>`).join('')}
      <path d="M60 30 q4 -6 8 0 q4 -6 8 0" stroke="#7a8a5a" stroke-width="2" fill="none"/><path d="M68 18 q4 -6 8 0" stroke="#7a8a5a" stroke-width="2" fill="none"/>`),

    // The old box under the bridge: four kittens, a fish head, a yellow hair tie on its edge.
    vf_nest: svg(`<rect width="160" height="120" fill="#6f8a5a"/><path d="M0 0 H160 V28 Q80 8 0 28 Z" fill="#9a9a90"/>
      <path d="M26 46 L134 46 L124 108 L36 108 Z" fill="#c9a26a" stroke="#7a5a30" stroke-width="2"/><path d="M26 46 L18 30 L60 30 L64 46 M134 46 L142 30 L100 30 L96 46" fill="#d8b47a" stroke="#7a5a30" stroke-width="2"/>
      <rect x="38" y="52" width="84" height="48" rx="6" fill="#e8e0f0"/>
      ${kitten(56, 70, '#9a9aa6')}${kitten(84, 66, '#8a8a96', true)}${kitten(70, 86, '#a8a8b2')}${kitten(100, 84, '#7a7a86', true)}
      <g transform="translate(112 62) rotate(-20)"><path d="M0 0 L12 -6 L12 6 Z" fill="#c9a050" stroke="#6b4a1a"/><ellipse cx="-6" cy="0" rx="8" ry="5" fill="#d8b060" stroke="#6b4a1a"/><circle cx="-9" cy="-1" r="1.4" fill="#222"/></g>
      <circle cx="44" cy="47" r="6" fill="none" stroke="#f2c21a" stroke-width="3.5"/>`),
  });

  // ---- furniture of its own -----------------------------------------------------------------------
  const D = TT.art.draw;
  TT.art.addProps({
    // A tall grocery shelf: jars of sweets, bottles of fish sauce, packets of noodles, bags of rice.
    vt_shelf(c, x, y, w, h) {
      const z = 60, wood = '#a8784a', edge = '#5a3a20';
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, y - z, w, h + z, 5, D.grad(c, y - z, y + h, [D.shade(wood, 0.06), wood, D.shade(wood, -0.14)]), edge, 2);
      const cols = ['#d9534f', '#f0b429', '#3f7fd6', '#4f9a6b', '#e86aa0', '#8e5bb5'];
      for (let r = 0; r < 3; r++) {
        const sy = y - z + 8 + r * 28;
        D.rr(c, x + 5, sy, w - 10, 24, 3, '#6b4a2c');
        D.rr(c, x + 5, sy + 20, w - 10, 5, 2, D.shade(wood, 0.1), edge, 1);
        for (let i = 0; i < 6; i++) {
          const bx = x + 9 + i * ((w - 18) / 6), bw = (w - 18) / 6 - 3, col = cols[(i + r * 2) % cols.length];
          if (r === 0) { D.rr(c, bx, sy + 6, bw, 14, 3, 'rgba(230,240,245,.8)', '#7a8a90', 1); D.circle(c, bx + bw / 2, sy + 14, 3, col); D.rr(c, bx + 1, sy + 3, bw - 2, 4, 1, col); }
          else if (r === 1) { D.rr(c, bx + bw / 2 - 3, sy + 2, 6, 18, 2, '#c96a2a', '#5a2a10', 1); D.rr(c, bx + bw / 2 - 2, sy - 1, 4, 4, 1, '#d9534f'); }
          else D.rr(c, bx, sy + 5, bw, 15, 2, col, 'rgba(0,0,0,.3)', 1);
        }
      }
    },
    // The counter: an old wooden counter with a scale and a big jar of sweets.
    vt_counter(c, x, y, w, h) {
      const z = 26, wood = '#9a6a40', edge = '#4a2f18';
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, y - z + h * 0.5, w, h * 0.5 + z, 5, D.grad(c, y + h - z, y + h, [D.shade(wood, -0.1), D.shade(wood, -0.28)]), edge, 1.5);
      D.rr(c, x, y - z, w, h, 5, D.grad(c, y - z, y - z + h, [D.shade(wood, 0.1), wood]), edge, 1.5);
      // the scale
      const sx = x + 26, sy = y - z + 10;
      D.rr(c, sx - 14, sy + 6, 28, 10, 2, '#c9cdd4', '#6b6f78', 1.2); D.circle(c, sx, sy, 9, '#f4f4ee', '#6b6f78', 1.5); D.line(c, [sx, sy, sx + 5, sy - 4], '#d6362b', 1.5);
      D.ell(c, sx, sy - 12, 14, 4, '#c9cdd4', '#6b6f78', 1.2);
      // the jar of sweets
      const jx = x + w - 34, jy = y - z - 6;
      D.rr(c, jx - 12, jy, 24, 26, 8, 'rgba(220,240,250,.75)', '#7a9aa8', 1.5);
      for (let i = 0; i < 7; i++) D.circle(c, jx - 7 + (i % 3) * 7, jy + 18 - Math.floor(i / 3) * 6, 3, ['#d9534f', '#f0b429', '#3f7fd6', '#4f9a6b'][i % 4]);
      D.rr(c, jx - 9, jy - 5, 18, 6, 2, '#d9534f', '#7a2020', 1);
      // a little calculator
      D.rr(c, x + w / 2 - 10, y - z + 6, 20, 14, 2, '#3a3f46'); D.rr(c, x + w / 2 - 7, y - z + 8, 14, 4, 1, '#9fe08a');
    },
    // Baskets of vegetables and fruit.
    vt_veg(c, x, y, w, h) {
      const n = Math.max(2, Math.round(w / 40)), bw = w / n;
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 2, 6);
      for (let i = 0; i < n; i++) {
        const bx = x + i * bw + 2, col = ['#4f9a3b', '#e8833a', '#d9534f', '#f0d040'][i % 4];
        D.ell(c, bx + bw / 2 - 2, y + h * 0.5, bw / 2 - 2, h * 0.32, '#c9a26a', '#7a5a30', 1.2);
        for (let k = 0; k < 5; k++) D.circle(c, bx + 8 + k * ((bw - 18) / 4), y + h * 0.42 - (k % 2) * 4, 5, col, D.shade(col, -0.3), 1);
        D.rr(c, bx + 2, y + h * 0.5, bw - 8, h * 0.4, 4, '#b8905a', '#7a5a30', 1.2);
      }
    },
    // The little wooden dog house next door, with a water bowl.
    vt_doghouse(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 4, 6);
      D.rr(c, x + 6, y - 22, w - 12, h + 18, 3, '#b5814f', '#5a3a20', 1.5);
      D.poly(c, [x, y - 20, x + w / 2, y - 46, x + w, y - 20], '#a0402f', '#5a2010', 1.5);
      D.rr(c, x + w / 2 - 12, y - 8, 24, h + 4, 10, '#2a1a10');
      D.ell(c, x + w - 4, y + h - 4, 9, 4, '#3f7fd6', '#1f3f7a', 1);
    },
    // A chalk drawing on the pavement: squares to hop on, and a flower.
    vt_hopscotch(c, x, y, w, h) {
      c.save(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.5;
      const s = h * 0.8, sx = x + 6, sy = y + h * 0.1;
      for (let i = 0; i < 4; i++) c.strokeRect(sx + i * s, sy, s, s);
      c.font = '700 14px Arial'; c.fillStyle = 'rgba(255,255,255,.85)'; c.textAlign = 'center';
      for (let i = 0; i < 4; i++) c.fillText(String(i + 1), sx + i * s + s / 2, sy + s / 2 + 5);
      c.restore();
      const fx = x + w - 22, fy = y + h / 2;
      for (let a = 0; a < 5; a++) D.circle(c, fx + Math.cos(a * 1.256) * 8, fy + Math.sin(a * 1.256) * 8, 6, 'rgba(255,170,200,.85)');
      D.circle(c, fx, fy, 5, 'rgba(255,230,120,.9)');
    },
    // Reeds by the water.
    vt_reeds(c, x, y, w, h) {
      for (let i = 0; i < 14; i++) {
        const bx = x + 4 + i * (w - 8) / 13, top = y - 30 - (i % 3) * 10;
        D.line(c, [bx, y + h - 4, bx + (i % 2 ? 4 : -4), top], i % 2 ? '#5a8a3a' : '#4a7a30', 2.5);
        if (i % 3 === 0) D.ell(c, bx + (i % 2 ? 4 : -4), top + 6, 2.5, 8, '#7a5a30');
      }
    },
    // A few grey stones by the bank.
    vt_rocks(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 2, w / 2, 5);
      D.ell(c, x + w * 0.35, y + h * 0.55, w * 0.32, h * 0.38, '#9a9a94', '#5a5a54', 1.2);
      D.ell(c, x + w * 0.68, y + h * 0.62, w * 0.25, h * 0.3, '#8a8a84', '#5a5a54', 1.2);
      D.ell(c, x + w * 0.3, y + h * 0.45, w * 0.12, h * 0.1, 'rgba(255,255,255,.3)');
    },
    // Things of the story (drawn as things, and in the film).
    // The iron hook on the wall with a short string on it.
    vt_hook(c, x, y, w, h) {
      const cx = x + w / 2;
      D.rr(c, cx - 8, y + 4, 16, 8, 2, '#6b6f78', '#3a3f46', 1);
      c.save(); c.strokeStyle = '#6b6f78'; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(cx, y + 12); c.lineTo(cx, y + 26); c.quadraticCurveTo(cx, y + 38, cx - 10, y + 36); c.quadraticCurveTo(cx - 16, y + 34, cx - 14, y + 28); c.stroke(); c.restore();
      D.line(c, [cx - 4, y + 32, cx - 6, y + 44], '#c9a35a', 2);
    },
    // A dried fish hanging by its tail (in the film).
    vt_fish(c, x, y, w, h) {
      const cx = x + w / 2;
      D.line(c, [cx, y, cx, y + 8], '#c9a35a', 2);
      D.poly(c, [cx - 7, y + 8, cx + 7, y + 8, cx, y + 16], '#b08040', '#6b4a1a', 1);
      D.ell(c, cx, y + 30, 9, 16, '#c9a050', '#6b4a1a', 1.2);
      D.circle(c, cx - 2, y + 40, 1.6, '#222');
      for (let i = 0; i < 3; i++) D.line(c, [cx - 6, y + 22 + i * 5, cx + 6, y + 22 + i * 5], 'rgba(110,70,20,.5)', 1);
    },
    // Drops of water on the floor.
    vt_drops(c, x, y, w, h) {
      for (let i = 0; i < 7; i++) D.ell(c, x + 6 + i * (w - 12) / 6, y + h / 2 + Math.sin(i * 1.7) * h * 0.25, 3.5 - (i % 2), 2.6 - (i % 2) * 0.6, 'rgba(80,110,130,.55)');
    },
    // The paper height chart on the wall, with red marks.
    vt_chart(c, x, y, w, h) {
      D.rr(c, x + w / 2 - 10, y - 4, 20, h + 8, 2, '#fffaf0', '#9a8a70', 1);
      for (let i = 0; i < 8; i++) D.line(c, [x + w / 2 - 10, y + i * (h / 7), x + w / 2 - (i % 2 ? 4 : 0), y + i * (h / 7)], '#d6362b', 1.2);
      D.line(c, [x + w / 2 - 6, y + h * 0.8, x + w / 2 + 6, y + h * 0.8], '#3f7fd6', 2);
      D.line(c, [x + w / 2 - 6, y + h * 0.45, x + w / 2 + 6, y + h * 0.45], '#e86aa0', 2);
    },
    // Small round muddy dog prints on the step.
    vt_paws(c, x, y, w, h) {
      const paw = (px, py) => { D.ell(c, px, py, 4, 3.4, 'rgba(110,80,50,.7)'); for (const [dx, dy] of [[-4, -4], [-1.3, -5.6], [1.6, -5.6], [4.3, -4]]) D.circle(c, px + dx, py + dy, 1.5, 'rgba(110,80,50,.7)'); };
      for (let i = 0; i < 4; i++) paw(x + 10 + i * (w - 20) / 3, y + h / 2 + (i % 2 ? -4 : 5));
    },
    // The old cardboard box under the bridge with the kittens in it.
    vt_kittens(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 4, 7);
      D.poly(c, [x + 4, y - 14, x + w - 4, y - 14, x + w - 8, y + h - 2, x + 8, y + h - 2], '#c9a26a', '#7a5a30', 1.5);
      D.poly(c, [x + 4, y - 14, x - 6, y - 26, x + w * 0.4, y - 26, x + w * 0.44, y - 14], '#d8b47a', '#7a5a30', 1.2);
      D.poly(c, [x + w - 4, y - 14, x + w + 6, y - 26, x + w * 0.6, y - 26, x + w * 0.56, y - 14], '#d8b47a', '#7a5a30', 1.2);
      D.rr(c, x + 10, y - 12, w - 20, 12, 4, '#e8e0f0');
      const cols = ['#9a9aa6', '#8a8a96', '#a8a8b2', '#7a7a86'];
      for (let i = 0; i < 4; i++) { const kx = x + 18 + i * (w - 36) / 3, ky = y - 12; D.circle(c, kx, ky, 6, cols[i], '#5a3a20', 1); D.poly(c, [kx - 5, ky - 3, kx - 4, ky - 10, kx - 1, ky - 5], cols[i]); D.poly(c, [kx + 5, ky - 3, kx + 4, ky - 10, kx + 1, ky - 5], cols[i]); }
      D.circle(c, x + 10, y - 14, 4, null, '#f2c21a', 2.5);
    },
  }, { vt_shelf: 60, vt_counter: 32, vt_doghouse: 46, vt_reeds: 40, vt_kittens: 26, vt_veg: 8 });

  // ---- the looks of the three places ----------------------------------------------------------------
  TT.art.addStyles({
    floors: {
      // Old grey-green cement tiles with a pattern, worn in the middle.
      vt_cement(c, T) {
        c.fillStyle = '#a9ad9a'; c.fillRect(T, T, 18 * T, 7 * T);
        for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
          const x = i * T, y = j * T;
          c.fillStyle = (i + j) % 2 ? '#b3b7a3' : '#a7ab97'; c.fillRect(x + 1, y + 1, T - 2, T - 2);
          D.circle(c, x + T / 2, y + T / 2, T * 0.22, null, 'rgba(90,100,80,.25)', 2);
          D.line(c, [x + T / 2, y + 6, x + T / 2, y + T - 6], 'rgba(90,100,80,.12)', 1.5); D.line(c, [x + 6, y + T / 2, x + T - 6, y + T / 2], 'rgba(90,100,80,.12)', 1.5);
        }
      },
      // Square grey pavement slabs, a crack here and there.
      vt_pavement(c, T) {
        c.fillStyle = '#9c9890'; c.fillRect(T, T, 18 * T, 7 * T);
        for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
          c.fillStyle = (i * 7 + j * 3) % 5 === 0 ? '#aaa69c' : '#b4b0a6'; c.fillRect(i * T + 2, j * T + 2, T - 4, T - 4);
          if ((i * 3 + j) % 11 === 0) D.line(c, [i * T + 10, j * T + 12, i * T + 26, j * T + 30, i * T + 40, j * T + 34], 'rgba(60,60,60,.3)', 1.2);
        }
      },
      // Grass and bare earth on the bank of the canal, with small stones.
      vt_bank(c, T) {
        c.fillStyle = '#7a9a5a'; c.fillRect(T, T, 18 * T, 7 * T);
        let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
        for (let i = 0; i < 260; i++) { const x = T + r() * 18 * T, y = T + r() * 7 * T; D.line(c, [x, y, x + (r() - 0.5) * 6, y - 6 - r() * 6], r() < 0.5 ? '#6a8a4a' : '#8aaa62', 1.5); }
        for (let i = 0; i < 14; i++) D.ell(c, T + r() * 18 * T, T + r() * 7 * T, 18 + r() * 30, 8 + r() * 10, 'rgba(140,110,70,.35)');
        for (let i = 0; i < 30; i++) D.ell(c, T + r() * 18 * T, T + r() * 7 * T, 3 + r() * 3, 2 + r() * 2, '#9a9a90');
      },
    },
    walls: {
      // The grocery wall: pale yellow plaster, a calendar, a string of garlic, a strip of shelves for small things.
      vt_shopwall(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, ['#f2e8cc', room.wall]); c.fillRect(0, 0, W, T);
        c.fillStyle = '#c9a26a'; c.fillRect(T, T - 16, W - 2 * T, 16); c.fillStyle = '#a07a48'; c.fillRect(T, T - 16, W - 2 * T, 3);
        // a red calendar
        const kx = 8.4 * T;
        D.rr(c, kx, 6, 34, 40, 2, '#fff', '#9a8a70', 1); D.rr(c, kx, 6, 34, 12, 2, '#d6362b'); D.text(c, '7', kx + 17, 34, 16, '#d6362b', 'center', true);
        // a string of garlic and a bunch of chillies
        D.line(c, [10.6 * T, 4, 10.6 * T, 40], '#c9a35a', 1.5);
        for (let i = 0; i < 4; i++) D.ell(c, 10.6 * T + (i % 2 ? 4 : -4), 14 + i * 8, 6, 5, '#f4efe2', '#9a8a70', 1);
        for (let i = 0; i < 5; i++) D.ell(c, 11.4 * T + i * 3, 22 + (i % 2) * 3, 2.5, 8, '#d6362b');
      },
    },
    around: {
      // Along the top: the front of Grandma Lua's grocery (a blue awning, the sign "LUA'S SHOP"), then the yellow
      // house next door with its gate. Houses on both sides; the road at the bottom.
      vt_street(c, room, W, H, T) {
        const shopEnd = 13.2 * T;
        c.fillStyle = D.grad(c, 0, T, ['#f2e8cc', '#e3d6b6']); c.fillRect(0, 0, shopEnd, T);
        for (let x = 0; x < shopEnd; x += 24) { c.fillStyle = (x / 24) % 2 ? '#f4f8fb' : '#3f7fd6'; c.fillRect(x, 0, Math.min(24, shopEnd - x), 12); if (x + 24 <= shopEnd) { c.beginPath(); c.arc(x + 12, 12, 12, 0, Math.PI); c.fill(); } }
        D.rr(c, 4.6 * T, 14, 3.6 * T, 14, 3, '#2f4a7a'); D.text(c, 'LUA’S SHOP', 6.4 * T, 21, 10, '#fff6d8', 'center', true);
        D.rr(c, 1.2 * T, 30, 2.6 * T, 28, 2, '#fbf7ec', '#6b5a3a', 1.2);
        for (let i = 0; i < 8; i++) D.rr(c, 1.2 * T + 5 + i * 19, 36 + (i % 3), 14, 18 - (i % 3), 2, ['#d9534f', '#f0b429', '#3f7fd6', '#4f9a6b'][i % 4]);
        D.rr(c, 10.6 * T, 30, 2.2 * T, 28, 2, '#fbf7ec', '#6b5a3a', 1.2);
        for (let i = 0; i < 6; i++) D.circle(c, 10.6 * T + 14 + i * 20, 46, 7, ['#4f9a3b', '#e8833a', '#d9534f'][i % 3]);
        // the house next door and its gate
        c.fillStyle = D.grad(c, 0, T, ['#f6dd8a', '#ecc566']); c.fillRect(shopEnd, 0, W - shopEnd, T);
        D.rr(c, 15.4 * T, 18, 2.6 * T, T - 18, 2, '#3f6a4a', '#1f3a2a', 1.5);
        for (let i = 0; i < 9; i++) D.line(c, [15.4 * T + 8 + i * 18, 22, 15.4 * T + 8 + i * 18, T - 2], '#2a4a32', 2.5);
        D.line(c, [shopEnd, 0, shopEnd, T], '#8a7a5a', 3);
        // houses on both sides, the road at the bottom
        c.fillStyle = '#d7c39a'; c.fillRect(0, T, T, H - T); c.fillStyle = '#e2c9a8'; c.fillRect(W - T, T, T, H - T);
        for (let y = T + 12; y < H - T; y += 24) { D.line(c, [6, y, T - 6, y], 'rgba(120,90,50,.25)', 1.5); D.line(c, [W - T + 6, y, W - 6, y], 'rgba(120,90,50,.25)', 1.5); }
        c.fillStyle = '#55585e'; c.fillRect(0, H - T, W, T);
        c.fillStyle = '#9a9184'; c.fillRect(0, H - T, W, 8);
        for (let x = 30; x < W; x += 90) { c.fillStyle = '#f2f2ea'; c.fillRect(x, H - T / 2 + 2, 46, 5); }
      },
      // The canal behind the shop: the concrete arch of a little bridge along the top, the back walls of the
      // houses on the left, the green water at the bottom.
      vt_canal(c, room, W, H, T) {
        c.fillStyle = '#8a8a82'; c.fillRect(0, 0, W, T);
        c.fillStyle = '#6b6b64'; c.fillRect(0, T - 10, W, 10);
        c.fillStyle = '#4a4a46'; c.beginPath(); c.moveTo(4 * T, T); c.quadraticCurveTo(W / 2, -T * 0.6, W - 4 * T, T); c.closePath(); c.fill();
        for (let x = 0; x < W; x += 40) D.line(c, [x, 6, x + 20, 6], 'rgba(255,255,255,.15)', 2);
        D.rr(c, 0, 0, W, 6, 0, '#a8a8a0');
        c.fillStyle = '#c9b48a'; c.fillRect(0, T, T, H - T);
        for (let y = T + 10; y < H - T; y += 20) D.line(c, [4, y, T - 4, y], 'rgba(90,70,40,.3)', 1.5);
        c.fillStyle = '#5a8a7a'; c.fillRect(W - T, T, T, H - T);
        c.fillStyle = D.grad(c, H - T, H, ['#5a8a7a', '#3f6a5e']); c.fillRect(0, H - T, W, T);
        for (let x = 20; x < W; x += 70) D.line(c, [x, H - T / 2, x + 30, H - T / 2], 'rgba(255,255,255,.25)', 2);
      },
    },
  });
})();
