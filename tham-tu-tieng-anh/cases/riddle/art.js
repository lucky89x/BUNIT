// Side story "Phong's Riddles" — pictures of its clues, and the things only this story brings: the pavement and the
// school gate around it (room styles), a bicycle rack, a sugar-cane juice cart and a stone bench with paper stars.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  const starPath = (cx, cy, r, k) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * (k || 0.45) : r; return (i ? 'L' : 'M') + (cx + Math.cos(a) * d).toFixed(1) + ' ' + (cy + Math.sin(a) * d).toFixed(1); }).join(' ') + 'Z';

  Object.assign(TT.art.clues, {
    // Phong's riddle card: a lined card, five numbered lines, a question mark.
    rd_card: svg(`<rect width="160" height="120" fill="#e9dfc9"/>
      <g transform="rotate(-4 80 60)"><rect x="26" y="12" width="108" height="96" rx="5" fill="#fffdf4" stroke="#9a8a62" stroke-width="2"/>
      <text x="80" y="30" font-size="11" text-anchor="middle" fill="#c0392b" font-weight="700" font-family="Arial">5 RIDDLES</text>
      ${[0, 1, 2, 3, 4].map(i => `<text x="36" y="${47 + i * 13}" font-size="9" fill="#2f5fb0" font-weight="700" font-family="Arial">${i + 1}.</text><path d="M48 ${44 + i * 13} H${110 - (i % 2) * 14}" stroke="#7d8fb3" stroke-width="2" stroke-linecap="round"/>`).join('')}
      <text x="120" y="100" font-size="24" text-anchor="middle" fill="#f0b429" font-weight="700" font-family="Arial">?</text></g>`),
    // The badge Phong draws: a round paper badge, a crooked yellow star, big letters.
    rd_badge: svg(`<rect width="160" height="120" fill="#cfe0ef"/>
      <path d="M66 86 L56 116 L70 108 L78 118 L80 88 Z" fill="#d64545" stroke="#8f2520" stroke-width="1.5"/><path d="M94 86 L104 116 L90 108 L82 118 L80 88 Z" fill="#3f7fd6" stroke="#274f8c" stroke-width="1.5"/>
      <circle cx="80" cy="56" r="44" fill="#fffaf0" stroke="#e0b030" stroke-width="5"/><circle cx="80" cy="56" r="37" fill="none" stroke="#f3d27a" stroke-width="2" stroke-dasharray="4 3"/>
      <path d="${starPath(80, 50, 22)}" fill="#ffd84a" stroke="#b8860b" stroke-width="2" stroke-linejoin="round" transform="rotate(-8 80 50)"/>
      <text x="80" y="82" font-size="10.5" text-anchor="middle" fill="#2f5fb0" font-weight="700" font-family="Arial">GOOD</text>
      <text x="80" y="93" font-size="9.5" text-anchor="middle" fill="#2f5fb0" font-weight="700" font-family="Arial">DETECTIVE</text>
      <path d="M108 30 q4 -6 8 0 t8 0" stroke="#d64545" stroke-width="2" fill="none" stroke-linecap="round"/>`),
  });

  const A = TT.art;
  if (!A.addProps || !A.draw) return;                     // only the clue pictures are needed outside the game
  const D = A.draw, { shade, grad, rr, circle, ell, line, poly, text, shadow } = D;
  const rng = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

  A.addStyles({
    floors: {
      // The pavement outside the school: grey-pink square slabs, a few darker ones, a kerb line along the bottom.
      riddle_pavement(c, T) {
        c.fillStyle = '#cdbdb3'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rng(33), S = T / 2;
        for (let i = 2; i < 38; i++) for (let j = 2; j < 16; j++) {
          const tone = r() < 0.12 ? '#b9a69b' : r() < 0.5 ? '#d8c9bf' : '#d2c2b8';
          c.fillStyle = tone; c.fillRect(i * S + 1, j * S + 1, S - 2, S - 2);
          c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(i * S + 2, j * S + 2, S - 4, 2);
        }
        for (let i = 0; i < 40; i++) circle(c, T + r() * 18 * T, T + r() * 7 * T, 1 + r() * 1.5, 'rgba(90,70,60,.18)');
        // fallen red flowers of the flame trees
        for (let i = 0; i < 26; i++) { const x = T + r() * 18 * T, y = T + 20 + r() * (7 * T - 40); circle(c, x, y, 3.2, '#e2462f'); circle(c, x + 3, y + 2, 2.4, '#f06a3a'); }
      },
    },
    around: {
      // The school's yellow wall along the top, an open iron gate in the middle under a sign;
      // flame trees on both sides; the street along the bottom.
      riddle_gate(c, room, W, H, T) {
        // sky-ish strip and the wall
        c.fillStyle = grad(c, 0, T, ['#f3dc8a', '#e9c86a']); c.fillRect(0, 0, W, T);
        c.fillStyle = '#b59434'; c.fillRect(0, T - 8, W, 8);
        for (let x = 0; x < W; x += 40) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x + 4, 6, 30, T - 18); }
        // railings on the wall
        for (let x = 6; x < W; x += 12) line(c, [x, 2, x, 22], '#3b3f46', 3);
        line(c, [0, 4, W, 4], '#3b3f46', 3); line(c, [0, 22, W, 22], '#3b3f46', 3);
        // the gate: two pillars, an open gateway showing the school yard, the sign above
        const gx = 8.5 * T, gw = 3 * T;
        c.fillStyle = '#c0704f'; c.fillRect(gx, 0, gw, T);
        for (let row = 0; row * 12 < T; row++) for (let col = 0; col * 24 < gw; col++) { c.fillStyle = shade('#c0704f', ((row * 7 + col * 3) % 5) / 60 - 0.03); c.fillRect(gx + col * 24 + (row % 2 ? 12 : 0) + 1, row * 12 + 1, 22, 10); }
        c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(gx, T - 10, gw, 10);
        // the open iron gate leaves, pushed back against the wall
        for (const [x0, dir] of [[gx - 46, 1], [gx + gw + 4, -1]]) {
          rr(c, x0, 8, 42, T - 10, 2, null, '#2f343b', 3);
          for (let k = 1; k < 6; k++) line(c, [x0 + k * 7, 8, x0 + k * 7, T - 2], '#2f343b', 2.5);
          circle(c, x0 + (dir > 0 ? 36 : 6), T / 2, 3, '#d6a744');
        }
        for (const px of [gx - 12, gx + gw - 4]) { rr(c, px, -4, 16, T + 4, 2, '#e8dcc4', '#8b775c', 2); rr(c, px - 3, -6, 22, 8, 2, '#d1c3a6', '#8b775c', 1.5); }
        rr(c, gx + 6, 2, gw - 12, 22, 4, '#1f5fa8', '#123a68', 2);
        text(c, 'TRƯỜNG THCS XỨ ĐÔNG', gx + gw / 2, 13.5, 13, '#fff', 'center', true);
        // flame trees on the sides, and a strip of grass
        c.fillStyle = '#7fb36a'; c.fillRect(0, T, T, H - T); c.fillRect(W - T, T, T, H - 2 * T);
        const r = rng(9);
        for (let i = 0; i < 90; i++) {
          const side = i % 2, x = side ? W - r() * T * 0.9 : r() * T * 0.9, y = T + r() * (H - 2 * T);
          circle(c, x, y, 10 + r() * 8, ['#3f8f47', '#357c3c', '#4aa052'][i % 3]);
          if (i % 3 === 0) for (let k = 0; k < 3; k++) circle(c, x + (r() - 0.5) * 18, y + (r() - 0.5) * 14, 3.4, ['#e2462f', '#f06a3a', '#d63322'][k]);
        }
        // the kerb and the street along the bottom, with a dashed white line
        c.fillStyle = '#b9b3a8'; c.fillRect(0, H - T, W, 10); c.fillStyle = '#8c867b'; c.fillRect(0, H - T + 8, W, 3);
        c.fillStyle = '#5b5f66'; c.fillRect(0, H - T + 11, W, T - 11);
        for (let x = 10; x < W; x += 70) rr(c, x, H - T / 2 + 2, 38, 5, 2, '#e9e6dc');
      },
    },
  });

  A.addProps({
    // A rack of three parked bicycles, seen from the side and above.
    riddle_bikes(c, x, y, w, h) {
      shadow(c, x + w / 2, y + h - 2, w / 2 + 4, 8);
      rr(c, x, y + h - 12, w, 8, 3, '#8f969c', '#5f666c', 1.5);
      const cols = ['#d64545', '#3f7fd6', '#4f9a6b'];
      for (let i = 0; i < 3; i++) {
        const bx = x + 18 + i * (w - 36) / 2, by = y + h - 18, col = cols[i];
        circle(c, bx - 18, by, 12, null, '#2a2e37', 3.5); circle(c, bx + 18, by, 12, null, '#2a2e37', 3.5);
        circle(c, bx - 18, by, 2, '#555'); circle(c, bx + 18, by, 2, '#555');
        line(c, [bx - 18, by, bx - 4, by - 16, bx + 10, by - 16, bx + 18, by], col, 3.5); line(c, [bx - 4, by - 16, bx, by], col, 3.5); line(c, [bx + 10, by - 16, bx, by], col, 3.5);
        line(c, [bx - 4, by - 16, bx - 7, by - 24], '#2a2e37', 3); rr(c, bx - 13, by - 27, 12, 4, 2, '#2a2e37');
        line(c, [bx + 10, by - 16, bx + 12, by - 26, bx + 18, by - 28], '#2a2e37', 3);
        if (i === 1) rr(c, bx + 10, by - 24, 14, 9, 2, '#f0b429', '#9a7410', 1);   // a basket
      }
    },
    // A sugar-cane juice cart with glasses of juice on top.
    riddle_cart(c, x, y, w, h) {
      shadow(c, x + w / 2, y + h - 1, w / 2 + 4, 9);
      for (const wx of [x + 16, x + w - 16]) { circle(c, wx, y + h - 6, 9, '#2a2e37'); circle(c, wx, y + h - 6, 3, '#9aa0a3'); }
      rr(c, x + 4, y - 26, w - 8, h + 14, 5, grad(c, y - 26, y + h, ['#5fb0d8', '#3f8fbf']), '#25607f', 2);
      rr(c, x + 10, y - 20, w - 20, 16, 3, '#fffaf0', '#25607f', 1.2);
      text(c, 'NƯỚC MÍA', x + w / 2, y - 12, 11, '#2f7d3d', 'center', true);
      for (let i = 0; i < 4; i++) rr(c, x + 14 + i * 16, y - 44, 9, 18, 2, 'rgba(220,240,180,.85)', '#7a9a4a', 1);   // glasses of juice
    },
    // A stone bench (ghế đá) with a few white paper stars on it.
    riddle_starbench(c, x, y, w, h) {
      shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
      for (const lx of [x + 10, x + w - 26]) rr(c, lx, y - 2, 16, h + 2, 3, '#9a9590', '#6d6862', 1.5);
      rr(c, x, y - 16, w, h - 6, 5, grad(c, y - 16, y + h - 22, ['#d9d4cc', '#bdb7ae']), '#7d776f', 1.5);
      rr(c, x, y + h - 26, w, 8, 3, '#a9a39a', '#7d776f', 1.2);
      const r = rng(4);
      for (let i = 0; i < 5; i++) {
        const sx = x + w * 0.45 + i * 13 + r() * 4, sy = y - 8 + (i % 2) * 6;
        c.beginPath();
        for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5 + i, d = k % 2 ? 2.6 : 6; c.lineTo(sx + Math.cos(a) * d, sy + Math.sin(a) * d); }
        c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#9aa3ad'; c.lineWidth = 1; c.stroke();
      }
      rr(c, x + 14, y - 12, 18, 12, 1, '#fff', '#b9c0c8', 1);   // a square of paper, not folded yet
    },
  }, { riddle_bikes: 30, riddle_cart: 50, riddle_starbench: 14 });
})();
