// The city map: where the detective is between cases. Click a place and the detective walks there along
// the streets; the place then shows its cases. Cars, motorbikes and people keep the city alive.
// The places, the streets and the rules are in js/world/city.js; this file draws them.
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el, store = TT.store, city = TT.city, A = TT.art;
  const { shade, grad, rr, circle, ell, line, poly, star } = A.draw;
  const W = 1280, H = 720, ROAD = 22, WALK = 28;            // half the width of a street; how far the pavement is from its middle
  const SIZE = { home: [140, 100], school: [190, 112], museum: [170, 106], airport: [184, 100], shop: [140, 96], park: [190, 112], restaurant: [156, 100], cinema: [170, 104], market: [170, 96] };
  const ICON = { home: '🏠', school: '🏫', museum: '🏛', airport: '✈', shop: '🛍', park: '🎡', restaurant: '🍜', cinema: '🎬', market: '🧺' };
  const FONT = 'system-ui, "Segoe UI", Arial, sans-serif';
  const text = (c, s, x, y, size, fill, bold) => { c.font = (bold === false ? '600 ' : '800 ') + size + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = fill; c.fillText(s, x, y); };
  function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

  // ---- the buildings -------------------------------------------------------------------------------
  const win = (c, x, y, w, h, col) => { rr(c, x, y, w, h, 2, col || '#bfe3f5', '#5b6f86', 1.5); line(c, [x + w / 2, y + 1, x + w / 2, y + h - 1], 'rgba(255,255,255,.7)', 1.5); };
  const door = (c, x, y, w, h, col) => { rr(c, x - w / 2, y - h, w, h, 3, col || '#8a5a34', '#4a3220', 1.5); circle(c, x + w / 2 - 5, y - h / 2, 1.8, '#f2d27a'); };
  const sign = (c, s, x, y, w, col, ink) => { rr(c, x - w / 2, y - 9, w, 18, 4, col, 'rgba(0,0,0,.35)', 1.2); text(c, s, x, y + 0.5, 11, ink || '#fff'); };
  const awning = (c, x, y, w, h, a, b) => {
    const n = Math.round(w / 14);
    for (let i = 0; i < n; i++) poly(c, [x + i * w / n, y, x + (i + 1) * w / n, y, x + (i + 1) * w / n + 2, y + h, x + i * w / n - 2, y + h], i % 2 ? a : b);
    line(c, [x - 2, y + h, x + w + 2, y + h], 'rgba(0,0,0,.3)', 1.5);
  };
  const BUILD = {
    home(c, x, y, w, h) {
      const b = y + h / 2, t = b - h * 0.56;
      rr(c, x + w * 0.2, t - h * 0.42, 14, 30, 2, '#b5553c', '#6e2f20', 1.5);
      rr(c, x - w / 2 + 8, t, w - 16, h * 0.56, 4, grad(c, t, b, ['#fbeccb', '#edd6a4']), '#8a6a3c', 2);
      poly(c, [x - w / 2 - 2, t + 4, x, t - h * 0.44, x + w / 2 + 2, t + 4], grad(c, t - h * 0.44, t, ['#e0624a', '#b9432f']), '#7a2a1c', 2);
      door(c, x, b, 22, 34); win(c, x - w * 0.3, t + 14, 24, 20); win(c, x + w * 0.3 - 24, t + 14, 24, 20);
      circle(c, x, t - h * 0.18, 8, '#bfe3f5', '#7a2a1c', 2);
    },
    school(c, x, y, w, h) {
      const b = y + h / 2, t = b - h * 0.55;
      rr(c, x - w / 2, t, w, h * 0.55, 4, grad(c, t, b, ['#ffe7ad', '#f3cf83']), '#8f6a2a', 2);
      rr(c, x - w / 2 - 3, t - 8, w + 6, 12, 3, '#d9743a', '#8a3f17', 1.5);
      rr(c, x - 34, t - 34, 68, h * 0.55 + 34, 4, grad(c, t - 34, b, ['#fff0c4', '#f3cf83']), '#8f6a2a', 2);
      poly(c, [x - 40, t - 32, x, t - 54, x + 40, t - 32], '#d9743a', '#8a3f17', 2);
      circle(c, x, t - 14, 11, '#fff', '#8f6a2a', 2); line(c, [x, t - 14, x, t - 21], '#333', 2); line(c, [x, t - 14, x + 5, t - 12], '#333', 2);
      sign(c, 'SCHOOL', x, t + 10, 58, '#2f5d9a');
      door(c, x - 9, b, 18, 30, '#7a4a2a'); door(c, x + 9, b, 18, 30, '#7a4a2a');
      for (const dx of [-80, -56, 40, 64]) { win(c, x + dx, t + 10, 18, 18); win(c, x + dx, t + 36, 18, 16); }
      line(c, [x + w / 2 - 14, b, x + w / 2 - 14, t - 50], '#6b7280', 3);
      rr(c, x + w / 2 - 13, t - 50, 30, 20, 1, '#da251d'); star(c, x + w / 2 + 2, t - 40, 6, '#ffde00');
    },
    museum(c, x, y, w, h) {
      const b = y + h / 2, t = b - h * 0.6;
      rr(c, x - w / 2 + 6, t, w - 12, h * 0.6 - 8, 2, '#efe9da', '#8d8674', 2);
      poly(c, [x - w / 2 - 2, t + 2, x, t - h * 0.34, x + w / 2 + 2, t + 2], grad(c, t - h * 0.34, t, ['#f7f2e4', '#ddd5c0']), '#8d8674', 2);
      circle(c, x, t - h * 0.12, 8, '#d9b65a', '#8a6a1c', 1.5);
      for (let i = 0; i < 6; i++) { const cx = x - w / 2 + 20 + i * (w - 40) / 5; if (i === 2 || i === 3) continue; rr(c, cx - 5, t + 6, 10, h * 0.6 - 16, 3, '#fbf8ef', '#a39c88', 1.5); }
      sign(c, 'MUSEUM', x, t + 14, 62, '#7a5a2a');
      door(c, x, b - 8, 26, 34, '#5a4630');
      rr(c, x - w / 2 - 2, b - 8, w + 4, 5, 1, '#d8d1bd', '#8d8674', 1); rr(c, x - w / 2 - 8, b - 4, w + 16, 5, 1, '#cfc7b1', '#8d8674', 1);
    },
    airport(c, x, y, w, h) {
      const b = y + h / 2, t = b - h * 0.42;
      rr(c, x - w / 2 + 12, t - h * 0.5, 16, h * 0.5 + 4, 2, '#dfe6ee', '#6b7b8f', 2);
      rr(c, x - w / 2 + 2, t - h * 0.5 - 16, 36, 20, 5, '#9fd0ea', '#3c5f7a', 2); line(c, [x - w / 2 + 20, t - h * 0.5 - 16, x - w / 2 + 20, t - h * 0.5 - 28], '#d9534f', 2.5);
      rr(c, x - w / 2 + 36, t, w - 44, h * 0.42, 8, grad(c, t, b, ['#e8f1f8', '#c5d6e4']), '#6b7b8f', 2);
      for (let i = 0; i < 5; i++) rr(c, x - w / 2 + 46 + i * 24, t + 9, 18, 16, 2, '#8fc6e6', '#3c5f7a', 1.2);
      sign(c, 'AIRPORT', x + 18, t - 10, 66, '#2a6a9a');
      door(c, x + 18, b, 24, 16, '#4a6f8f');
      // a small plane
      c.save(); c.translate(x + w / 2 - 36, t - h * 0.3); c.rotate(-0.14);
      ell(c, 0, 0, 34, 8, '#fff', '#6b7b8f', 1.5); poly(c, [-6, -2, 6, -24, 14, -24, 10, -2], '#e0624a', '#7a2a1c', 1.2); poly(c, [-6, 2, 4, 20, 12, 20, 10, 2], '#e0624a', '#7a2a1c', 1.2);
      poly(c, [-30, -2, -36, -14, -28, -14, -22, -2], '#e0624a', '#7a2a1c', 1.2);
      for (let i = 0; i < 4; i++) circle(c, 6 + i * 6, -1, 1.6, '#3c5f7a'); c.restore();
    },
    shop(c, x, y, w, h) {
      const b = y + h / 2, t = b - h * 0.62;
      rr(c, x - w / 2 + 6, t, w - 12, h * 0.62, 4, grad(c, t, b, ['#ffe0ea', '#f4bfd0']), '#9a5a72', 2);
      rr(c, x - w / 2 + 2, t - 22, w - 4, 24, 5, '#c94f7c', '#7a2a48', 2); text(c, 'SHOP', x, t - 10, 14, '#fff');
      awning(c, x - w / 2 + 2, t + 2, w - 4, 14, '#fff', '#e9779c');
      rr(c, x - w / 2 + 16, t + 24, w * 0.46, 28, 2, '#cfeefb', '#5b6f86', 1.5);
      circle(c, x - w / 2 + 30, t + 42, 6, '#f2c230'); rr(c, x - w / 2 + 42, t + 34, 12, 14, 2, '#6cc070'); star(c, x - w / 2 + 66, t + 40, 7, '#e0624a');
      door(c, x + w * 0.27, b, 24, 36, '#9a5a72');
    },
    park(c, x, y, w, h) {
      const b = y + h / 2;
      // the stand of the big wheel (the wheel itself turns: see wheel())
      line(c, [x - 36, b - 4, x - 10, b - 62, x + 16, b - 4], '#7b8794', 5);
      // a striped tent
      const tx = x + 56;
      poly(c, [tx - 34, b - 34, tx, b - 70, tx + 34, b - 34], '#e0624a', '#7a2a1c', 2); poly(c, [tx - 12, b - 34, tx, b - 70, tx + 12, b - 34], '#fff6e0');
      rr(c, tx - 30, b - 34, 60, 32, 2, '#fff6e0', '#7a2a1c', 2); for (const dx of [-30, -6, 18]) rr(c, tx + dx, b - 34, 12, 32, 0, '#f08a6a');
      door(c, tx, b - 2, 16, 22, '#7a2a1c'); line(c, [tx, b - 70, tx, b - 84], '#6b7280', 2); poly(c, [tx, b - 84, tx + 14, b - 79, tx, b - 74], '#f2c230');
      // the gate
      rr(c, x - w / 2 + 4, b - 26, 8, 26, 2, '#3f8f6a', '#1f5a3e', 1.5); rr(c, x - w / 2 + 62, b - 26, 8, 26, 2, '#3f8f6a', '#1f5a3e', 1.5);
      rr(c, x - w / 2, b - 40, 74, 16, 6, '#3f8f6a', '#1f5a3e', 1.5); text(c, 'FUN PARK', x - w / 2 + 37, b - 31.5, 10.5, '#fff');
      for (const [bx, col] of [[x - w / 2 + 6, '#e0624a'], [x + w / 2 - 6, '#3f7fd6']]) { line(c, [bx, b - 40, bx, b - 58], '#888', 1); ell(c, bx, b - 66, 7, 9, col, 'rgba(0,0,0,.3)', 1); }
    },
    restaurant(c, x, y, w, h) {
      const b = y + h / 2, t = b - h * 0.62;
      rr(c, x - w / 2 + 6, t, w - 12, h * 0.62, 4, grad(c, t, b, ['#fff1d6', '#f2d8a8']), '#8f6a2a', 2);
      rr(c, x - w / 2 + 2, t - 22, w - 4, 24, 5, '#3f8f5a', '#1f5a34', 2); text(c, 'RESTAURANT', x, t - 10, 12.5, '#fff');
      awning(c, x - w / 2 + 2, t + 2, w - 4, 14, '#fff', '#6cc08a');
      win(c, x - w / 2 + 16, t + 24, 30, 26); win(c, x + w / 2 - 46, t + 24, 30, 26);
      door(c, x, b, 24, 36, '#7a4a2a');
      for (const dx of [-w / 2 + 2, w / 2 - 22]) { rr(c, x + dx, b - 12, 20, 4, 2, '#fff', '#8f6a2a', 1.2); line(c, [x + dx + 10, b - 8, x + dx + 10, b], '#8f6a2a', 2.5); circle(c, x + dx + 10, b - 15, 3, '#e0624a'); }
    },
    cinema(c, x, y, w, h) {
      const b = y + h / 2, t = b - h * 0.66;
      rr(c, x - w / 2 + 6, t, w - 12, h * 0.66, 4, grad(c, t, b, ['#7a3350', '#5a2038']), '#2f0f1e', 2);
      rr(c, x - w / 2, t - 24, w, 30, 6, '#f6e7c8', '#2f0f1e', 2); text(c, 'CINEMA', x, t - 9, 17, '#b9273f');
      for (let i = 0; i < 9; i++) { circle(c, x - w / 2 + 10 + i * (w - 20) / 8, t - 20, 2.4, '#ffd24d'); circle(c, x - w / 2 + 10 + i * (w - 20) / 8, t + 2, 2.4, '#ffd24d'); }
      for (const [dx, col] of [[-w / 2 + 16, '#3f7fd6'], [w / 2 - 42, '#e7a43a']]) { rr(c, x + dx, t + 16, 26, 34, 2, col, '#f6e7c8', 2); star(c, x + dx + 13, t + 30, 7, '#fff'); }
      door(c, x - 10, b, 20, 34, '#2f0f1e'); door(c, x + 10, b, 20, 34, '#2f0f1e');
    },
    market(c, x, y, w, h) {
      const b = y + h / 2, t = y - h / 2;
      rr(c, x - w / 2 + 20, t, w - 40, 20, 5, '#e7a43a', '#8a5a14', 2); text(c, 'MARKET', x, t + 10.5, 13, '#fff');
      line(c, [x - w / 2 + 28, t + 20, x - w / 2 + 28, t + 34], '#8a5a14', 3); line(c, [x + w / 2 - 28, t + 20, x + w / 2 - 28, t + 34], '#8a5a14', 3);
      const stalls = [['#e0624a', '#f2c230'], ['#3f8f6a', '#e0624a'], ['#3f7fd6', '#7cc46a']];
      stalls.forEach(([roof, fruit], i) => {
        const sx = x - w / 2 + 6 + i * (w - 12) / 3, sw = (w - 12) / 3 - 6;
        line(c, [sx + 3, b, sx + 3, t + 38], '#7a5a34', 3); line(c, [sx + sw - 3, b, sx + sw - 3, t + 38], '#7a5a34', 3);
        awning(c, sx, t + 34, sw, 16, '#fff', roof);
        rr(c, sx, b - 22, sw, 22, 2, '#c99a62', '#7a5a34', 1.5);
        for (let k = 0; k < 4; k++) circle(c, sx + 8 + k * (sw - 16) / 3, b - 24, 5, k % 2 ? fruit : shade(fruit, -0.15), 'rgba(0,0,0,.25)', 1);
      });
    },
  };

  // ---- the ground, the streets and everything that never moves: drawn once ---------------------------
  function background() {
    const pic = document.createElement('canvas');
    pic.width = W; pic.height = H;
    const c = pic.getContext('2d'), r = rng(11);
    c.fillStyle = grad(c, 0, H, ['#9ad27e', '#84c26c']); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 520; i++) { const x = r() * W, y = r() * H; line(c, [x, y, x + 2, y - 4], r() > 0.5 ? 'rgba(60,130,60,.35)' : 'rgba(210,240,170,.5)', 1.5); }
    // a lake and a little wood in the south
    ell(c, 830, 610, 112, 46, '#7ec3e6', '#4f93b8', 3); ell(c, 808, 600, 60, 18, 'rgba(255,255,255,.25)');
    for (const [dx, dy] of [[-40, 6], [34, 14]]) { ell(c, 830 + dx, 610 + dy, 9, 5, '#fff', '#b9b2a0', 1); circle(c, 838 + dx, 604 + dy, 4, '#fff', '#b9b2a0', 1); poly(c, [842 + dx, 604 + dy, 848 + dx, 605 + dy, 842 + dx, 607 + dy], '#f0a820'); }
    // pavements, then the streets on top
    const pave = '#ddd6c4', kerb = '#b9b19c';
    for (const y of city.ROAD_Y) { c.fillStyle = pave; c.fillRect(0, y - ROAD - 12, W, (ROAD + 12) * 2); c.fillStyle = kerb; c.fillRect(0, y - ROAD - 12, W, 2); c.fillRect(0, y + ROAD + 10, W, 2); }
    for (const x of city.ROAD_X) { c.fillStyle = pave; c.fillRect(x - ROAD - 12, 0, (ROAD + 12) * 2, H); c.fillStyle = kerb; c.fillRect(x - ROAD - 12, 0, 2, H); c.fillRect(x + ROAD + 10, 0, 2, H); }
    c.fillStyle = '#5f6672';
    for (const y of city.ROAD_Y) c.fillRect(0, y - ROAD, W, ROAD * 2);
    for (const x of city.ROAD_X) c.fillRect(x - ROAD, 0, ROAD * 2, H);
    c.setLineDash([16, 14]); c.lineDashOffset = 0;
    for (const y of city.ROAD_Y) line(c, [0, y, W, y], '#f2e6b0', 2.5);
    for (const x of city.ROAD_X) line(c, [x, 0, x, H], '#f2e6b0', 2.5);
    c.setLineDash([]);
    c.fillStyle = '#5f6672';
    for (const y of city.ROAD_Y) for (const x of city.ROAD_X) c.fillRect(x - ROAD, y - ROAD, ROAD * 2, ROAD * 2);
    // zebra crossings where the detective crosses: west of every corner on the first street, north of every corner on the streets down
    const stripesH = (x, y) => { for (let k = 0; k < 6; k++) rr(c, x - 9, y - ROAD + 3 + k * 7, 18, 4, 1, '#f4f1e8'); };   // across a street that runs left to right
    const stripesV = (x, y) => { for (let k = 0; k < 6; k++) rr(c, x - ROAD + 3 + k * 7, y - 9, 4, 18, 1, '#f4f1e8'); };   // across a street that runs up and down
    for (const x of city.ROAD_X) { stripesH(x - WALK, city.ROAD_Y[0]); for (const y of city.ROAD_Y) stripesV(x, y - WALK); }
    for (const id in city.places) if (city.places[id].side > 0) stripesH(city.places[id].door.x, city.places[id].door.y);
    // trees and bushes
    const tree = (x, y, s) => { ell(c, x, y + 4, 16 * s, 5 * s, 'rgba(25,18,10,.2)'); rr(c, x - 3 * s, y - 14 * s, 6 * s, 18 * s, 2, '#7a5536'); circle(c, x, y - 26 * s, 17 * s, '#3f9550', '#2a6e3a', 1.5); circle(c, x - 8 * s, y - 20 * s, 11 * s, '#4aa55c'); circle(c, x + 7 * s, y - 30 * s, 10 * s, '#58b56a'); };
    for (const [x, y, s] of [[214, 180, 0.9], [574, 190, 0.85], [708, 186, 0.9], [960, 60, 0.8], [226, 420, 0.9], [580, 430, 0.85], [700, 330, 0.8], [962, 430, 0.9], [1052, 300, 0.75],
      [60, 600, 1], [130, 660, 0.9], [200, 590, 0.8], [560, 640, 0.9], [596, 580, 0.75], [706, 690, 0.8], [960, 680, 0.9], [1080, 600, 1], [1150, 660, 0.85], [1220, 590, 0.95], [1100, 700, 0.7]]) tree(x, y, s);
    for (const [x, y] of [[40, 300], [205, 310], [330, 300], [700, 440], [1245, 420], [520, 560], [1060, 540]]) { circle(c, x, y, 9, '#4aa55c', '#2a6e3a', 1); circle(c, x + 10, y + 3, 7, '#58b56a'); circle(c, x + 3, y - 3, 2.2, '#f08aa8'); circle(c, x + 12, y, 2, '#fff6a0'); }
    // every building, on a little paved yard with a path to the street
    for (const id in city.places) {
      const p = city.places[id], [w, h] = SIZE[p.kind], base = p.y + h / 2;
      const y0 = p.side < 0 ? base - 6 : p.door.y + ROAD + 12, y1 = p.side < 0 ? p.door.y - ROAD - 12 : p.y - h / 2 + 30;
      rr(c, p.x - 15, Math.min(y0, y1), 30, Math.abs(y1 - y0), 0, '#e6dcc2');
      ell(c, p.x, base - 2, w / 2 + 8, 12, 'rgba(25,18,10,.16)');
      BUILD[p.kind](c, p.x, p.y, w, h);
    }
    return pic;
  }

  // ---- things that move ----------------------------------------------------------------------------
  const CAR_COLS = ['#e0624a', '#3f7fd6', '#f2c230', '#6cc070', '#ffffff', '#8e5bb5', '#f08aa8'];
  function traffic() {
    const r = rng(7), list = [];
    const add = (road, idx, dir, pos, kind) => list.push({ road, idx, dir, pos, kind, len: kind === 'bus' ? 58 : kind === 'bike' ? 22 : 36, col: kind === 'bus' ? '#f0a820' : CAR_COLS[Math.floor(r() * CAR_COLS.length)], wait: 0 });
    city.ROAD_Y.forEach((_, j) => { for (const dir of [1, -1]) for (let k = 0; k < 3; k++) add('h', j, dir, k * 480 + r() * 160 + (dir > 0 ? 0 : 200), k === 0 && dir > 0 ? (j ? 'bus' : 'car') : r() < 0.45 ? 'bike' : 'car'); });
    city.ROAD_X.forEach((_, i) => { for (const dir of [1, -1]) add('v', i, dir, r() * 700, r() < 0.5 ? 'bike' : 'car'); });
    return list;
  }
  function drawVehicle(c, v) {
    const along = v.pos, cross = (v.road === 'h' ? city.ROAD_Y[v.idx] + v.dir * 10 : city.ROAD_X[v.idx] - v.dir * 10);   // keeps to the right
    const x = v.road === 'h' ? along : cross, y = v.road === 'h' ? cross : along;
    c.save(); c.translate(x, y); c.rotate(v.road === 'h' ? (v.dir > 0 ? 0 : Math.PI) : (v.dir > 0 ? Math.PI / 2 : -Math.PI / 2));
    const L = v.len;
    if (v.kind === 'bike') {
      rr(c, -L / 2, -2.5, L, 5, 2.5, '#3a3f4a'); rr(c, -4, -4, 10, 8, 3, v.col, 'rgba(0,0,0,.4)', 1); circle(c, 1, 0, 4.2, '#ffd9a8', 'rgba(0,0,0,.4)', 1); circle(c, 1, 0, 3.6, shade(v.col, -0.25));
    } else {
      rr(c, -L / 2 + 1, -8, L, 16, 5, 'rgba(0,0,0,.18)');
      rr(c, -L / 2, -9, L, 16, 5, v.col, 'rgba(0,0,0,.45)', 1.2);
      if (v.kind === 'bus') { for (let k = 0; k < 4; k++) rr(c, -L / 2 + 7 + k * 12, -6.5, 9, 11, 2, '#cfeefb'); rr(c, L / 2 - 8, -6.5, 5, 11, 2, '#9fd0ea'); }
      else { rr(c, -L / 2 + 8, -6.5, L - 20, 11, 3, shade(v.col, -0.14)); rr(c, L / 2 - 14, -6, 5, 10, 2, '#cfeefb'); rr(c, -L / 2 + 6, -6, 4, 10, 2, '#9fc4d6'); }
      circle(c, L / 2 - 2, -5.5, 1.6, '#fff6c0'); circle(c, L / 2 - 2, 3.5, 1.6, '#fff6c0');
    }
    c.restore();
  }
  // Is something in front of this vehicle? The detective on the street, the vehicle ahead, or, for the
  // streets that run up and down, traffic passing on the street they are about to cross.
  function mustWait(v, all, me) {
    const mid = v.road === 'h' ? city.ROAD_Y[v.idx] : city.ROAD_X[v.idx];
    const meAlong = v.road === 'h' ? me.x : me.y, meCross = v.road === 'h' ? me.y : me.x;
    const d = (meAlong - v.pos) * v.dir;
    if (Math.abs(meCross - mid) < ROAD + 2 && d > 0 && d < v.len / 2 + 44) return true;
    for (const o of all) {
      if (o === v || o.road !== v.road || o.idx !== v.idx || o.dir !== v.dir) continue;
      const gap = (o.pos - v.pos) * v.dir;
      if (gap > 0 && gap < (o.len + v.len) / 2 + 14) return true;
    }
    if (v.road === 'v') for (let j = 0; j < city.ROAD_Y.length; j++) {
      const toLine = (city.ROAD_Y[j] - v.pos) * v.dir;
      if (toLine < ROAD + 6 + v.len / 2 || toLine > ROAD + 40 + v.len / 2) continue;
      for (const o of all) if (o.road === 'h' && o.idx === j) { const s = (city.ROAD_X[v.idx] - o.pos) * o.dir; if (s > -60 && s < 170) return true; }
    }
    return false;
  }
  function moveTraffic(all, dt, me) {
    for (const v of all) {
      if (mustWait(v, all, me)) continue;
      v.pos += v.dir * (v.road === 'h' ? 92 : 70) * (v.kind === 'bike' ? 1.12 : 1) * dt;
      const end = (v.road === 'h' ? W : H) + 90;
      if (v.pos > end) v.pos = -90; else if (v.pos < -90) v.pos = end;
    }
  }

  // People on the pavements: each keeps to one stretch between two corners and turns round at its ends.
  function walkers() {
    const r = rng(23), list = [], cast = Object.values(TT.cast.looks);
    const skins = ['#f2c9a0', '#e3b184', '#eec39a', '#d9a877'], shirts = ['#e0624a', '#3f7fd6', '#f2c230', '#6cc070', '#8e5bb5', '#f08aa8', '#2f9e8f', '#f4f4f0'], hairs = ['#2a1c14', '#15110f', '#3a2418', '#8b8d93'], styles = ['short', 'bob', 'long', 'pony', 'spiky', 'bun'];
    const pick = a => a[Math.floor(r() * a.length)];
    const stretches = [[40, 236], [304, 606], [674, 976], [1044, 1240]];
    city.ROAD_Y.forEach(y => { for (const side of [-1, 1]) stretches.forEach(([a, b], k) => {
      if (r() < 0.3) return;
      const known = r() < 0.3;
      const look = known ? pick(cast) : { skin: pick(skins), hair: pick(hairs), style: pick(styles), shirt: pick(shirts), pants: pick(['#3a4660', '#22252c', '#5a4634', '#4b5a8a']), adult: r() < 0.6 };
      list.push({ look, a: a + 8, b: b - 8, x: a + 8 + r() * (b - a - 16), y: y + side * (WALK + 3) + 6, dir: r() < 0.5 ? 1 : -1, v: 20 + r() * 18, walk: r() * 6, rest: 0 });
    }); });
    return list;
  }
  function moveWalkers(list, dt) {
    for (const w of list) {
      if (w.rest > 0) { w.rest -= dt; continue; }
      w.x += w.dir * w.v * dt; w.walk += dt * 7;
      if (w.x > w.b) { w.x = w.b; w.dir = -1; w.rest = 1.5; } else if (w.x < w.a) { w.x = w.a; w.dir = 1; w.rest = 1.5; }
    }
  }
  const small = (c, look, x, y, dir, walk, time, k) => { c.save(); c.translate(x, y); c.scale(k, k); A.char(c, look, 0, 0, dir, walk, time); c.restore(); };

  // The big wheel of the fun park turns slowly.
  function wheel(c, t) {
    const p = city.places.park, cx = p.x - 10, cy = p.y + SIZE.park[1] / 2 - 62, R = 40, a0 = t / 4200;
    circle(c, cx, cy, R, null, '#e0624a', 4); circle(c, cx, cy, R - 9, null, '#f2c230', 2);
    for (let k = 0; k < 8; k++) {
      const a = a0 + k * Math.PI / 4, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
      line(c, [cx, cy, x, y], '#7b8794', 1.5);
      rr(c, x - 6, y, 12, 10, 3, CAR_COLS[k % CAR_COLS.length], 'rgba(0,0,0,.4)', 1);
    }
    circle(c, cx, cy, 5, '#fff', '#7b8794', 2);
  }

  // ---- the detective on the map --------------------------------------------------------------------
  // Streets are walked on the north pavement, and on the west pavement of the streets that run up and down.
  const onStreet = n => ({ x: city.ROAD_X.includes(n.x) ? n.x - WALK : n.x, y: n.y - WALK, node: n });
  // At a place the detective stands on the pavement in front of it, a little to the right of its name.
  // A place south of its street is reached over the zebra crossing at its door.
  const stand = id => { const p = city.places[id]; return { x: p.door.x + SIZE[p.kind][0] / 2 - 8, y: p.side < 0 ? p.door.y - WALK : p.door.y + WALK + 4 }; };
  const across = p => ({ x: p.door.x, y: p.door.y + WALK + 4 });
  const enter = id => { const p = city.places[id]; return p.side < 0 ? [stand(id)] : [across(p), stand(id)]; };
  const leave = (id, me) => { const p = city.places[id]; return p.side < 0 || (me && Math.abs(me.x - p.door.x) < 1) ? [onStreet(p.door)] : [across(p), onStreet(p.door)]; };

  let live = null;      // the open map: {profile, go, canvas, me, queue, at, target, cars, people, bg}

  function goTo(id) {
    const m = live;
    if (!m || !city.places[id] || m.panel) return;
    if (!m.queue.length && m.at === id) return arrive();
    // Half-way through a walk the detective carries on to the corner ahead and turns there.
    const i = m.queue.findIndex(q => q.node);
    const head = !m.queue.length ? leave(m.at) : i >= 0 ? m.queue.slice(0, i + 1) : leave(m.target, m.me);
    const way = city.route(head[head.length - 1].node, id);
    if (!way) return;
    m.queue = head.concat(way.map(onStreet), enter(id));
    m.target = id; m.at = null;
    mark();
  }

  function arrive() {
    const m = live;
    m.at = m.target || m.at; m.target = null;
    store.setAt(m.profile.id, m.at);
    TT.audio.sfx('door');
    mark();
    panel(m.at);
  }

  function step(m, dt) {
    let left = 250 * dt;
    while (left > 0 && m.queue.length) {
      const q = m.queue[0], dx = q.x - m.me.x, dy = q.y - m.me.y, d = Math.hypot(dx, dy);
      if (d <= left) { m.me.x = q.x; m.me.y = q.y; left -= d; m.queue.shift(); if (!m.queue.length) { m.me.dir = 'down'; arrive(); } continue; }
      m.me.x += dx / d * left; m.me.y += dy / d * left;
      m.me.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
      m.me.walk += left / 9; left = 0;
    }
  }

  function frame(t) {
    const m = live;
    if (!m || !m.canvas.isConnected) { live = null; return; }      // another page took the screen: the map stops by itself
    requestAnimationFrame(frame);
    const dt = Math.min((t - (m.last || t)) / 1000, 0.1);
    m.last = t;
    const moving = m.queue.length > 0;
    if (moving) step(m, dt);
    if (moving && Math.floor(m.me.walk / Math.PI) !== m.foot) { m.foot = Math.floor(m.me.walk / Math.PI); TT.audio.step(); }
    moveTraffic(m.cars, dt, m.me); moveWalkers(m.people, dt);
    const c = m.canvas.getContext('2d');
    c.drawImage(m.bg, 0, 0);
    wheel(c, t);
    for (const id in m.tags) tag(c, city.places[id], m.tags[id]);
    for (const v of m.cars) drawVehicle(c, v);
    // people further down the map are drawn later, so they stand in front
    const all = m.people.map(w => ({ y: w.y, draw: () => small(c, w.look, w.x, w.y, w.dir > 0 ? 'right' : 'left', w.rest > 0 ? 0 : w.walk, t, 0.44) }));
    all.push({ y: m.me.y + 2, draw: () => {
      ell(c, m.me.x, m.me.y + 2, 17, 6, null, '#ffd24d', 3);
      small(c, m.look, m.me.x, m.me.y + 2, m.me.dir, m.queue.length ? m.me.walk : 0, t, 0.62);
    } });
    all.sort((a, b) => a.y - b.y).forEach(o => o.draw());
    if (m.queue.length) { const q = m.queue[m.queue.length - 1], k = 1 + Math.sin(t / 160) * 0.12; ell(c, q.x, q.y + 2, 15 * k, 6 * k, null, 'rgba(255,255,255,.9)', 2.5); }
  }

  // ---- what the page shows around the map ------------------------------------------------------------
  const STATE = { new: ['❗', 'Vụ án mới'], going: ['🔎', 'Đang điều tra'], done: ['✔', 'Đã phá án'], locked: ['🔒', 'Chưa mở'], soon: ['', 'Sắp mở'], own: ['', ''] };
  // The state of a place: the most urgent state among its cases.
  function placeState(profile, id) {
    const p = city.places[id];
    if (p.kind === 'home' || p.kind === 'shop') return 'own';
    const states = city.casesAt(id).map(C => city.status(profile, C));
    return ['going', 'new', 'locked', 'done'].find(s => states.includes(s)) || 'soon';
  }

  // The name of a place under its building. It is part of the picture, so people walking past stand in front of it.
  function tag(c, p, tg) {
    const h = SIZE[p.kind][1], y = p.y + h / 2 + (tg.state ? 12 : 8), tw = tg.w;
    rr(c, p.x - tw / 2, y - (tg.state ? 19 : 12), tw, tg.state ? 38 : 24, 9, tg.here ? 'rgba(122,74,0,.92)' : 'rgba(19,26,43,.86)');
    text(c, p.nameVi, p.x, y - (tg.state ? 8 : 0), 15, '#fff');
    if (tg.state) text(c, tg.state, p.x, y + 9, 12.5, tg.col, tg.bold);
  }

  function mark() {
    const m = live, c = m.canvas.getContext('2d');
    m.tags = {};
    for (const b of m.root.querySelectorAll('[data-place]')) {
      const id = b.dataset.place, s = placeState(m.profile, id), p = city.places[id];
      b.dataset.state = s;
      b.classList.toggle('going-to', m.target === id);
      b.querySelector('.place-badge').textContent = STATE[s][0];
      const state = m.at === id ? 'Em đang ở đây' : STATE[s][1];
      c.font = '800 15px ' + FONT;
      m.tags[id] = { state, here: m.at === id, bold: s === 'new' || s === 'going', col: m.at === id ? '#ffe9b0' : s === 'new' ? '#ffc94d' : s === 'going' ? '#9fe0b8' : '#cfd6e6', w: Math.max(c.measureText(p.nameVi).width, state.length * 7) + 22 };
    }
    const r = city.rank(m.profile.earned);
    m.root.querySelector('#city-rank').textContent = r.title;
    m.root.querySelector('#city-earned').textContent = '⭐ ' + m.profile.earned;
    m.root.querySelector('#city-wallet').textContent = '👛 ' + m.profile.wallet;
    m.root.querySelector('#city-next').textContent = r.next ? 'Còn ' + r.next + ' ⭐ nữa lên cấp “' + r.nextTitle + '”' : 'Cấp bậc cao nhất!';
    m.root.querySelector('#city-tip').textContent = tip(m);
  }

  function tip(m) {
    if (m.target) return 'Đang đi tới ' + city.places[m.target].nameVi + '…';
    const all = city.cases(), by = s => all.find(C => city.status(m.profile, C) === s);
    const going = by('going'), fresh = by('new');
    if (going) return '🔎 Bạn đang điều tra dở vụ “' + going.title + '” ở ' + city.places[going.place].nameVi + '. Bấm vào đó để điều tra tiếp.';
    if (fresh) return '❗ Có vụ án mới ở ' + city.places[fresh.place].nameVi + '! Bấm vào nơi đó, thám tử sẽ tự đi tới.';
    return '🎉 Bạn đã phá hết các vụ án hiện có. Vụ án mới sẽ sớm xuất hiện trong thành phố!';
  }

  const sizeVi = C => (C.size === 'big' ? 'Vụ lớn' : 'Vụ ngắn') + ' · khoảng ' + C.minutes + ' phút';
  function caseRow(m, C) {
    const s = city.status(m.profile, C), S = TT.state.repair(m.profile.cases[C.id], C);
    const need = C.needs || 0;
    const state = s === 'locked' ? '🔒 Hãy phá ' + need + ' vụ án ngắn trước, rồi vụ lớn này sẽ mở.'
      : s === 'done' ? '✔ Đã phá án · ⭐ ' + S.stars + ' · ' + TT.state.rank(S, C).title
      : s === 'going' ? '🔎 Đang điều tra: chương ' + S.chapter + '/' + C.chapters.length + ' · ⭐ ' + S.stars + ' · ' + TT.util.fmtTime(S.time)
      : '❗ Vụ án mới · chưa bắt đầu';
    const again = async () => {
      const best = m.profile.best[C.id] || 0;
      if (await ui.confirm('Chơi lại từ đầu?', 'Tiến độ hiện tại của vụ án này sẽ bị xoá. Sao trong ví không mất; khi chơi lại, bạn chỉ được thêm sao nếu vượt số sao cao nhất cũ (' + best + ' ⭐).', 'Chơi lại', 'Thôi')) { m.closePanel(); m.go.replay(C.id); }
    };
    return el('div', { class: 'case-row ' + s, 'data-case': C.id, 'data-status': s },
      el('div', { class: 'case-pic', html: A.clue(C.cover) }),
      el('div', { class: 'case-text' },
        el('div', { class: 'case-meta' }, 'Vụ ' + C.order + ' · Unit ' + C.unit + ' · ' + sizeVi(C)),
        el('h3', {}, C.title, el('span', { class: 'case-vi' }, ' — ' + C.titleVi)),
        el('p', {}, C.blurb), el('p', { class: 'case-focus' }, 'Luyện: ' + C.focus),
        el('div', { class: 'case-line' }, state)),
      el('div', { class: 'case-btns' },
        s === 'locked' ? null : el('button', { class: 'btn primary', 'data-open': C.id, onclick: () => { m.closePanel(); m.go.open(C.id); } }, s === 'new' ? 'Nhận vụ án ▸' : s === 'going' ? 'Điều tra tiếp ▸' : 'Xem kết quả ▸'),
        s === 'going' || s === 'done' ? el('button', { class: 'btn small ghost', 'data-replay': C.id, onclick: again }, '↺ Chơi lại từ đầu') : null));
  }

  function panel(id) {
    const m = live, p = city.places[id], list = city.casesAt(id);
    // Closing also gives the keyboard back: a case opened from here must hear its own keys.
    const close = m.closePanel = () => { off(); m.panel.remove(); m.panel = null; };
    let body;
    if (p.kind === 'home') {
      const words = new Set(), solved = Object.keys(m.profile.solved).length;
      for (const cid in m.profile.cases) { const C = TT.cases[cid], S = C && TT.state.repair(m.profile.cases[cid], C); if (S) for (const w in S.vocab) words.add(cid + ':' + w); }
      body = el('div', { class: 'place-note' },
        el('p', {}, 'Đây là nhà của thám tử ' + m.profile.name + '. Bạn đang là “' + city.rank(m.profile.earned).title + '”.'),
        el('div', { class: 'home-stats' }, el('div', {}, el('b', {}, '⭐ ' + m.profile.earned), 'sao thành tích'), el('div', {}, el('b', {}, '👛 ' + m.profile.wallet), 'sao trong ví'), el('div', {}, el('b', {}, solved), 'vụ án đã phá'), el('div', {}, el('b', {}, words.size), 'từ đã gặp')),
        el('p', { class: 'muted' }, 'Sắp mở ở bản tới: bàn “Luyện từ” để kiếm thêm sao, kệ huy hiệu và tủ đồ.'));
    } else if (p.kind === 'shop') {
      body = el('div', { class: 'place-note' }, el('p', {}, 'Cửa hàng sắp khai trương! Ở đây bạn sẽ đổi sao trong ví lấy thú cưng, huy hiệu, khung chân dung, đồ trang trí phòng…'),
        el('p', {}, 'Ví của bạn đang có ', el('b', {}, '👛 ' + m.profile.wallet + ' sao'), '. Hãy để dành nhé!'));
    } else if (!list.length) {
      body = el('div', { class: 'place-note' }, el('p', {}, 'Ở đây chưa có vụ án nào. Thành phố còn nhiều bí ẩn: vụ án mới sẽ sớm xuất hiện ở ' + p.nameVi + '!'));
    } else body = el('div', { class: 'case-rows' }, list.map(C => caseRow(m, C)));
    m.panel = el('div', { class: 'place-panel', 'data-panel': id },
      el('div', { class: 'place-card' },
        el('div', { class: 'place-head' }, el('span', { class: 'place-icon' }, ICON[p.kind]), el('div', {}, el('h2', {}, p.nameVi), el('div', { class: 'place-en' }, p.name)),
          el('button', { class: 'btn', 'data-close': '1', onclick: close }, '✕ Ra phố')),
        body));
    m.root.appendChild(m.panel);
    const off = ui.onKey(e => { if (e.key === 'Escape') close(); });
  }

  // go: {open(caseId), replay(caseId), back(), settings()}
  function open(profile, go) {
    const s = document.getElementById('screen');
    s.innerHTML = ''; s.className = 'on city';
    const canvas = el('canvas', { id: 'city-map', width: W, height: H });
    const at = city.places[profile.at] ? profile.at : 'home';
    const look = TT.cast.detectives[profile.avatar === 'girl' ? 'girl' : 'boy'];
    const places = Object.keys(city.places).map(id => {
      const p = city.places[id], [w, h] = SIZE[p.kind];
      return el('button', { class: 'place', 'data-place': id, title: p.nameVi + ' (' + p.name + ')', style: `left:${p.x - w / 2 - 6}px;top:${p.y - h / 2 - 22}px;width:${w + 12}px;height:${h + 54}px`, onclick: e => { e.currentTarget.blur(); goTo(id); } },
        el('span', { class: 'place-badge' }));
    });
    const root = el('div', { class: 'city-in' }, canvas, places,
      el('div', { class: 'city-top' },
        el('div', { class: 'face', html: A.portrait(look, 'happy') }),
        el('div', { class: 'city-who' }, el('b', {}, 'Thám tử ' + profile.name), el('span', { id: 'city-rank' })),
        el('span', { class: 'city-num', id: 'city-earned', title: 'Sao thành tích: tổng số sao đã kiếm được, không bao giờ giảm' }),
        el('span', { class: 'city-num', id: 'city-wallet', title: 'Sao trong ví: dùng cho kính lúp gợi ý và mua đồ' }),
        el('span', { class: 'city-next', id: 'city-next' }),
        el('span', { class: 'city-space' }),
        el('button', { class: 'btn small', id: 'city-settings', onclick: async e => { e.currentTarget.blur(); await go.settings(); } }, '⚙ Cài đặt'),
        el('button', { class: 'btn small', id: 'city-back', onclick: go.back }, '◂ Đổi hồ sơ')),
      el('div', { class: 'city-tip', id: 'city-tip' }));
    s.appendChild(root);
    const start = stand(at);
    const first = !live;
    live = { profile, go, canvas, root, look, at, target: null, queue: [], panel: null, me: { x: start.x, y: start.y, dir: 'down', walk: 0 }, foot: 0, cars: traffic(), people: walkers(), bg: background(), last: 0 };
    mark();
    if (first) requestAnimationFrame(frame);
  }

  ui.city = {
    open,
    // For the end-to-end test.
    test: { at: () => (live ? live.at : null), walking: () => !!(live && live.queue.length), pos: () => (live ? { x: live.me.x, y: live.me.y } : null), traffic: () => (live ? live.cars.map(v => v.pos) : []) },
  };
})();
