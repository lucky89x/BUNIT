// Side story "Mr. Long's Old Notebook" — the pictures of its clues (notebook, map), the furniture and the room
// looks it brings itself: the grey terrazzo floor and the pale green wall with the emblem of the police station.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  // A young man in a black cap seen from the front, his face in the shadow of the cap; (x, y) the top of the cap.
  const capMan = (x, y, k, body, face) => `<g>
    <path d="M${x - 16 * k} ${y + 58 * k} Q${x - 18 * k} ${y + 26 * k} ${x} ${y + 24 * k} Q${x + 18 * k} ${y + 26 * k} ${x + 16 * k} ${y + 58 * k} Z" fill="${body}"/>
    <circle cx="${x}" cy="${y + 14 * k}" r="${9 * k}" fill="${face}"/>
    <path d="M${x - 10 * k} ${y + 10 * k} Q${x} ${y - 2 * k} ${x + 10 * k} ${y + 10 * k} Z" fill="#111"/>
    <path d="M${x - 12 * k} ${y + 10 * k} H${x + 15 * k}" stroke="#111" stroke-width="${3.4 * k}" stroke-linecap="round"/>
    <rect x="${x - 9 * k}" y="${y + 11 * k}" width="${18 * k}" height="${5 * k}" fill="rgba(0,0,0,.55)"/></g>`;

  Object.assign(TT.art.clues, {
    // The small brown notebook, closed, with an elastic band and a pencil.
    ob_book: svg(`<rect width="160" height="120" fill="#7b9a7f"/>
      <g transform="rotate(-6 80 60)">
      <rect x="44" y="14" width="76" height="94" rx="5" fill="#000" opacity=".18"/>
      <rect x="40" y="10" width="76" height="94" rx="5" fill="#8a5a36" stroke="#4a2f18" stroke-width="2"/>
      <rect x="112" y="13" width="5" height="88" fill="#f3e6c4" stroke="#b9a57a" stroke-width="1"/>
      <path d="M46 10 V104" stroke="#6b4426" stroke-width="3"/>
      <rect x="54" y="30" width="44" height="22" rx="2" fill="#f1e3bf" stroke="#6b4426" stroke-width="1.2"/>
      <text x="76" y="40" font-size="6.6" text-anchor="middle" fill="#4a2f18" font-weight="700" font-family="Georgia, serif">MY CASES</text>
      <text x="76" y="48" font-size="5.6" text-anchor="middle" fill="#4a2f18" font-family="Georgia, serif">Long</text>
      <path d="M100 10 V104" stroke="#2b2b2b" stroke-width="3"/>
      <path d="M54 92 Q60 86 66 92" stroke="#c8a77a" stroke-width="1.4" fill="none"/>
      </g>
      <g transform="rotate(28 128 88)"><rect x="104" y="85" width="44" height="6" rx="1.5" fill="#f0b429" stroke="#9a7410" stroke-width="1"/>
      <path d="M148 85 L156 88 L148 91 Z" fill="#f1d7b0" stroke="#9a7410" stroke-width="1"/><rect x="100" y="85" width="5" height="6" fill="#f08aa8"/></g>`),
    // The old page, put together again from five strips: times on the left, a little drawing of a cap.
    ob_page: svg(`<rect width="160" height="120" fill="#a8754a"/>
      ${[0, 1, 2, 3, 4].map(i => `<g transform="rotate(${[-1.5, 1, -0.8, 1.4, -1][i]} 80 ${18 + i * 20})">
        <rect x="18" y="${9 + i * 20}" width="124" height="18" fill="#f3e3b8" stroke="#b39a68" stroke-width="1"/>
        <text x="24" y="${21 + i * 20}" font-size="7" fill="#7a3a20" font-weight="700" font-family="Arial">${['20:00', '23:00', '23:10', '23:15', '6:00'][i]}</text>
        <path d="M50 ${16 + i * 20} H${[120, 130, 112, 124, 128][i]} M50 ${21 + i * 20} H${[96, 104, 90, 100, 84][i]}" stroke="#5a6a9a" stroke-width="1.4"/></g>`).join('')}
      <g transform="translate(118 46)"><path d="M0 8 Q8 -4 16 8 Z" fill="#222"/><path d="M-2 8 H21" stroke="#222" stroke-width="2.4" stroke-linecap="round"/></g>
      <path d="M100 68 q6 -6 12 0 q6 6 12 0" stroke="#555" stroke-width="1.6" fill="none"/>`),
    // The dark old photo from the file: the bike shop at night, the man in the black cap, a thin wire in his hand.
    ob_photo: svg(`<rect width="160" height="120" fill="#5c5348"/>
      <rect x="12" y="8" width="136" height="104" fill="#f4efe2" stroke="#9a927f" stroke-width="1.5"/>
      <rect x="18" y="14" width="124" height="82" fill="#3b3d42"/>
      <rect x="26" y="26" width="76" height="66" fill="#4c4f55" stroke="#2a2b2f" stroke-width="1.5"/>
      <rect x="32" y="18" width="64" height="12" fill="#5d6067"/>
      <text x="64" y="27" font-size="8" text-anchor="middle" fill="#aeb1b6" font-weight="700" font-family="Arial">BIKES</text>
      <rect x="34" y="40" width="36" height="52" fill="#2d2f33"/>
      <circle cx="62" cy="66" r="4" fill="#77797d"/>
      <g opacity=".8"><circle cx="84" cy="84" r="7" fill="none" stroke="#8b8e93" stroke-width="2"/><circle cx="100" cy="84" r="7" fill="none" stroke="#8b8e93" stroke-width="2"/><path d="M84 84 L92 76 L100 84 M92 76 V72" stroke="#8b8e93" stroke-width="1.6" fill="none"/></g>
      ${capMan(118, 34, 1, '#2a2b2e', '#8a8378')}
      <path d="M128 70 L140 60 L139 74" stroke="#d8d8d8" stroke-width="1.4" fill="none" stroke-linecap="round"/>
      <rect x="18" y="14" width="124" height="82" fill="url(#ob_vig)" opacity=".35"/>
      <defs><radialGradient id="ob_vig"><stop offset="0.4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></radialGradient></defs>
      <text x="80" y="106" font-size="7.4" text-anchor="middle" fill="#666" font-family="Arial">23:10</text>`),
  });

  // ---- Mrs. Nga's uniform ----------------------------------------------------------------------------
  // The shared figure drawing (js/art/people.js, portraits.js) has no uniform, so on top of Mrs. Nga's figure
  // and portrait (and only hers: the look of this story, TT.cast.looks.nga) we add what makes the olive
  // uniform of the police: a red band round the cap, red collar tabs, shoulder boards, breast pockets and a
  // belt, and her bun of hair under the cap at the back. Pictures listed in hinh-anh/ still come first.
  const A = TT.art, NGA = TT.cast && TT.cast.looks && TT.cast.looks.nga;
  if (NGA && A.char && A.draw) {
    const { rr, circle, line, poly, shade } = A.draw;
    const FACE = { down: [0, 1], up: [0, -1], left: [-1, 0], right: [1, 0], 'down-left': [-1, 1], 'down-right': [1, 1], 'up-left': [-1, -1], 'up-right': [1, -1] };
    const RED = '#c8322b', GOLD = '#e3b23c', INK = 'rgba(52,32,20,.85)';
    const drawn = A.char;
    // drawn without the shared bun on top of the head (it would peek out above the cap): her bun is low, at the back
    const PLAIN = Object.assign({}, NGA, { style: 'short' });
    A.char = function (c, look, x, y, dir, walk, time) {
      if (look !== NGA) return drawn.apply(this, arguments);
      const out = drawn.call(this, c, PLAIN, x, y, dir, walk, time);
      // the same frame as people.js: scale, turn, breathing
      const [fx, fy] = FACE[dir] || FACE.down, s = 1.14, back = fy < 0, t = fy === 0 ? 1 : fx ? 0.55 : 0;
      const bob = walk ? Math.abs(Math.cos(walk)) * 2 : Math.sin(time / 620 + x * 0.05) * 0.8;
      const tw = 32 - 9 * t, cx = t * 5.5, hx = t * 1.6 + (back ? -t * 1.2 : 0), hy = -61, R = 19.2;
      const shirtD = shade(look.shirt, -0.16);
      c.save(); c.translate(x, y); c.scale(fx < 0 ? -s : s, s); c.translate(t * 1, -bob);
      // the belt: across the front or the back; turned, only the part the near arm leaves free; not from the side
      if (t === 0) rr(c, -tw / 2 + 4, -22.5, tw - 8, 3.8, 1.5, '#3b2a1c');
      else if (t < 1 && !back) rr(c, cx - 1, -22.5, tw / 2 - cx - 3, 3.8, 1.5, '#3b2a1c');
      if (!back && t < 1) rr(c, cx - 2.6, -23.2, 5.2, 5.2, 1, GOLD, '#8a6a10', 0.8);
      if (t === 0) {
        // shoulder boards, seen from the front or the back (under the collar tabs)
        for (const k of [-1, 1]) { rr(c, k > 0 ? tw / 2 - 11 : -tw / 2 + 1, -47.5, 10, 4.4, 1.6, shirtD, INK, 0.8); line(c, [k * (tw / 2 - 9), -45.3, k * (tw / 2 - 3), -45.3], GOLD, 1.2); }
      }
      if (!back) {
        // red collar tabs on each side of the neck, breast pockets with flaps
        if (t < 1) poly(c, [cx - 10, -45.5, cx - 4.5, -45.5, cx - 6.5, -41], RED, INK, 0.8);
        poly(c, [cx + 4.5 - t * 5, -45.5, cx + 10 - t * 7, -45.5, cx + 6.5 - t * 5, -41], RED, INK, 0.8);
        const pocket = px => { rr(c, px, -39.5, 7, 7, 1.5, shade(look.shirt, -0.06), INK, 0.8); line(c, [px, -37.3, px + 7, -37.3], shirtD, 1.2); };
        if (t < 1) pocket(cx - 12.5 + t * 3);
        pocket(cx + 5.5 - t * 8);
      }
      // her bun, low at the back of the head, under the cap
      if (back) circle(c, hx - t * 2, hy + 12, 7, look.hair, INK, 1.3);
      else if (t) circle(c, hx - R + 0.5, hy + 8, 6, look.hair, INK, 1.3);
      // the red band of the cap, over the cap's own band
      rr(c, hx - R - 1 - (back ? 0 : t * 1.5), hy - 11, R * 2 + 2, 4.6, 2, RED);
      if (!back) circle(c, hx + t * 11, hy - 16.5, 3.4, '#f1cf73', '#8a6a1c', 1.2);
      c.restore();
      return out;
    };
  }
  if (NGA && A.portrait) {
    const drawnP = A.portrait;
    A.portrait = function (look, mood) {
      const out = drawnP.apply(this, arguments);
      if (look !== NGA || typeof out !== 'string') return out;
      const o = '#3a2518', d = A.shade(look.shirt, -0.2);
      // a red cap band, put in just before the gold badge so the badge stays on top of it
      const band = '<path d="M46 62 Q100 50 154 62 L154 76 Q100 62 46 76 Z" fill="#c8322b" stroke="' + o + '" stroke-width="3" stroke-linejoin="round"/>';
      const badge = out.indexOf('<circle cx="100" cy="46"');
      let withBand = badge > 0 ? out.slice(0, badge) + band + out.slice(badge) : out;
      // no bun on the crown above the cap: her bun is low at the back, where a face seen from the front hides it
      withBand = withBand.replace(/<circle cx="100" cy="27" r="21"[^>]*\/>/, '').replace(/<path d="M88 18 Q100 10 112 18"[^>]*\/>/, '');
      const extra =
        // red collar tabs, shoulder boards with a gold stripe
        '<path d="M60 152 L80 150 L74 168 Z M140 152 L120 150 L126 168 Z" fill="#c8322b" stroke="' + o + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M34 176 Q40 160 60 154 L64 164 Q46 170 40 182 Z M166 176 Q160 160 140 154 L136 164 Q154 170 160 182 Z" fill="' + d + '" stroke="' + o + '" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M40 170 Q48 162 60 158 M160 170 Q152 162 140 158" stroke="#e3b23c" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
      return withBand.replace(/<\/svg>$/, extra + '</svg>');
    };
  }

  // ---- furniture of its own: Mrs. Nga's desk, the grey file cabinet, the low tea table ------------------
  const D = TT.art.draw;
  TT.art.addProps({
    // An office desk of the police station: piles of folders, a telephone, a tea glass and a name plate.
    oldbook_desk(c, x, y, w, h) {
      const z = 22, top = y - z, col = '#8d6a48', edge = D.shade(col, -0.36);
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, top + h * 0.5, w, h * 0.5 + z, 6, D.grad(c, y + h - z, y + h, [D.shade(col, -0.12), D.shade(col, -0.3)]), edge, 1.5);
      for (const dx of [10, w - 52]) { D.rr(c, x + dx, y + h - 18, 42, 13, 3, null, 'rgba(40,22,8,.45)', 1.5); D.circle(c, x + dx + 21, y + h - 11.5, 2.4, '#d9d2c0'); }
      D.rr(c, x, top, w, h, 6, D.grad(c, top, top + h, [D.shade(col, 0.1), col, D.shade(col, -0.04)]), edge, 1.5);
      D.line(c, [x + 6, top + 2.5, x + w - 6, top + 2.5], 'rgba(255,255,255,.4)', 2);
      // two piles of folders
      for (const [px, n] of [[x + 12, 5], [x + 50, 3]]) for (let i = 0; i < n; i++) {
        D.rr(c, px + (i % 2) * 2, top + 18 - i * 6, 32, 9, 1.5, ['#3f7fb5', '#e8c35a', '#d9d2c0', '#5c9c78', '#c9734a'][i], 'rgba(40,30,20,.6)', 1);
      }
      // the telephone
      const tx = x + w * 0.56, ty = top + 14;
      D.rr(c, tx, ty, 28, 18, 4, '#2b2e36', '#0e1014', 1.2); D.rr(c, tx - 2, ty - 7, 32, 8, 4, '#3a3f4a', '#0e1014', 1.2);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) D.circle(c, tx + 7 + i * 7, ty + 7 + j * 6, 1.6, '#cfd3da');
      // the name plate
      D.rr(c, x + w - 62, top + h - 14, 40, 11, 2, '#f1cf73', '#7a5a10', 1);
      D.line(c, [x + w - 56, top + h - 8.5, x + w - 28, top + h - 8.5], '#7a5a10', 1.5);
      // a glass of tea
      D.rr(c, x + w - 24, top + 4, 11, 15, 2, 'rgba(255,255,255,.55)', '#8a8a8a', 1); D.rr(c, x + w - 23, top + 9, 9, 9, 1.5, '#b8742e');
    },
    // A tall grey metal cabinet for files: two columns of four drawers with little white cards; the lowest
    // drawer on the left a little open, with old folders inside.
    oldbook_files(c, x, y, w, h) {
      const z = 64, col = '#8f969e', edge = D.shade(col, -0.4);
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      D.rr(c, x, y - z, w, h + z, 4, D.grad(c, y - z, y + h, [D.shade(col, 0.12), col, D.shade(col, -0.16)]), edge, 2);
      D.rr(c, x, y - z, w, 9, 4, D.shade(col, 0.22), edge, 1.5);
      const cols = 2, rows = 4, cw = (w - 12) / cols, rh = (h + z - 16) / rows;
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const dx = x + 6 + i * cw, dy = y - z + 12 + j * rh;
        D.rr(c, dx + 1, dy + 1, cw - 2, rh - 3, 2, D.shade(col, 0.05), edge, 1.2);
        D.rr(c, dx + cw / 2 - 8, dy + 4, 16, 7, 1, '#fbf8ee', '#777', 0.8);
        D.rr(c, dx + cw / 2 - 7, dy + rh - 12, 14, 4, 2, '#cfd4da', edge, 1);
      }
      // the lowest drawer, open: old folders stand up in it
      const ox = x + 6, oy = y - z + 12 + 3 * rh;
      D.rr(c, ox - 2, oy + rh - 10, cw + 4, 12, 2, D.shade(col, -0.1), edge, 1.2);
      for (let k = 0; k < 4; k++) D.rr(c, ox + 4 + k * (cw - 10) / 4, oy + rh - 18, (cw - 10) / 4 - 2, 10, 1, ['#e3c98f', '#d8b97a', '#e9d6a6', '#cdb07a'][k], '#8a6a3a', 0.8);
    },
    // The low tea table: a teapot, five small cups, the brown notebook and five strips of an old torn page.
    oldbook_table(c, x, y, w, h) {
      const z = 14, top = y - z, col = '#7a4f2c', edge = D.shade(col, -0.36);
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      for (const lx of [x + 5, x + w - 13]) D.rr(c, lx, y + h - z - 4, 8, z + 4, 2, D.shade(col, -0.3), edge, 1.5);
      D.rr(c, x, top, w, h, 6, D.grad(c, top, top + h, [D.shade(col, 0.12), col, D.shade(col, -0.05)]), edge, 1.5);
      D.line(c, [x + 6, top + 2.5, x + w - 6, top + 2.5], 'rgba(255,255,255,.35)', 2);
      // teapot and cups on a little tray
      const px = x + 26, py = top + 26;
      D.ell(c, px + 10, py + 8, 30, 12, '#c9a46a');
      D.ell(c, px, py, 13, 11, '#f4f1e8'); D.circle(c, px, py - 10, 3, '#3f7fb5');
      D.line(c, [px + 12, py - 2, px + 21, py - 8], '#f4f1e8', 4); D.line(c, [px - 12, py - 4, px - 17, py + 2], '#cfc8b8', 3);
      D.line(c, [px - 8, py - 2, px + 8, py - 2], '#3f7fb5', 2);
      for (let i = 0; i < 5; i++) { const cx = px + 18 + (i % 3) * 10, cy = py + 2 + Math.floor(i / 3) * 9; D.ell(c, cx, cy, 4.5, 3.5, '#f4f1e8'); D.ell(c, cx, cy - 1, 3, 1.8, '#b8742e'); }
      // the notebook, open
      const nx = x + w * 0.52, ny = top + 10;
      D.rr(c, nx, ny, 46, 30, 2, '#8a5a36', '#4a2f18', 1.2); D.rr(c, nx + 2, ny + 2, 20, 26, 1, '#f1e3bf'); D.rr(c, nx + 24, ny + 2, 20, 26, 1, '#f1e3bf');
      for (let i = 0; i < 4; i++) { D.line(c, [nx + 5, ny + 8 + i * 5, nx + 19, ny + 8 + i * 5], '#9a8a6a', 1); D.line(c, [nx + 27, ny + 8 + i * 5, nx + 41, ny + 8 + i * 5], '#9a8a6a', 1); }
      // five torn strips of paper
      for (let i = 0; i < 5; i++) {
        c.save(); c.translate(x + w - 34 + (i % 2) * 8, top + 8 + i * 7); c.rotate([-0.3, 0.2, -0.1, 0.35, -0.25][i]);
        D.rr(c, -12, -2.5, 24, 5, 0.5, '#f3e3b8', '#b39a68', 0.8); c.restore();
      }
    },
  }, { oldbook_desk: 22, oldbook_files: 64, oldbook_table: 14 });

  // ---- the looks of the police station office: grey terrazzo, and a pale green wall with the emblem ----
  // Repeatable pseudo-random numbers, so the terrazzo looks the same every time.
  const rng = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  TT.art.addStyles({
    floors: {
      oldbook_terrazzo(c, T) {
        c.fillStyle = '#bdbab2'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rng(11);
        for (let i = 1; i < 19; i += 2) for (let j = 1; j < 8; j += 2) {
          c.fillStyle = (i + j) % 4 ? '#c3c0b8' : '#b7b4ab'; c.fillRect(i * T + 1, j * T + 1, 2 * T - 2, 2 * T - 2);
        }
        for (let k = 0; k < 900; k++) {
          const x = T + r() * 18 * T, y = T + r() * 7 * T, s = 1 + r() * 2.2;
          c.fillStyle = ['rgba(90,85,78,.45)', 'rgba(255,255,255,.55)', 'rgba(150,110,80,.35)', 'rgba(70,90,80,.3)'][k % 4];
          c.fillRect(x, y, s, s * 0.8);
        }
        c.strokeStyle = 'rgba(80,75,68,.35)'; c.lineWidth = 1.5; c.beginPath();
        for (let i = 1; i <= 19; i += 2) { c.moveTo(i * T, T); c.lineTo(i * T, 8 * T); }
        for (let j = 1; j <= 8; j += 2) { c.moveTo(T, j * T); c.lineTo(19 * T, j * T); }
        c.stroke();
      },
    },
    walls: {
      oldbook_emblem(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, ['#e4efe6', room.wall]); c.fillRect(0, 0, W, T);
        // a darker green band below, like many offices
        c.fillStyle = '#7f9f86'; c.fillRect(T, T - 22, W - 2 * T, 22);
        c.fillStyle = '#668a6e'; c.fillRect(T, T - 24, W - 2 * T, 3);
        // the emblem: a red disc with a gold star and a gold ring, over Mrs. Nga's desk
        const ex = 8.6 * T, ey = 22;
        D.circle(c, ex, ey, 17, '#e3b23c', '#8a6a10', 1.5); D.circle(c, ex, ey, 13, '#c8322b');
        D.star(c, ex, ey, 9, '#f6d34a');
        // the sign, between the window and the emblem
        const sx = 5.7 * T;
        D.rr(c, sx - 59, 12, 118, 20, 3, '#c8322b', '#7d1b16', 1.2);
        D.text(c, 'CÔNG AN PHƯỜNG', sx, 22.5, 11, '#f6d34a', 'center', true);
        // a round clock between the emblem and the file cabinet
        const cx = 10.5 * T;
        D.circle(c, cx, 24, 12, '#fffdf5', '#3a3f4a', 2.5); D.line(c, [cx, 24, cx, 16], '#333', 2); D.line(c, [cx, 24, cx + 6, 27], '#333', 2);
      },
    },
  });
})();
