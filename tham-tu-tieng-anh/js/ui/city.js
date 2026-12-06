// The city map in 2.5D: a big town seen from above at an angle, built from the pictures made in Blender
// (hinh-anh/thanh-pho). The map scrolls: it follows the detective, and can be dragged with the mouse.
// Click a place and the detective walks there along the pavements; the place then shows its cases.
// What stands where, the streets and the rules are in js/world/city.js; this file draws and moves.
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el, store = TT.store, city = TT.city, A = TT.art;
  const { rr, circle, ell, poly } = A.draw;
  const VW = 1280, VH = 720, TW = 32, TH = 16;               // the screen; half a square of ground on the screen
  const { W, H, RX, RY, ROAD, EDGE, BLOCK } = city;
  const SIDE = ROAD + city.PAVE / 2;                          // from the middle of a street to the middle of its pavement
  const iso = (x, y) => ({ x: (x - y) * TW, y: (x + y) * TH });
  const ICON = { home: '🏠', school: '🏫', library: '📚', museum: '🏛', airport: '✈', shop: '🧸', grocery: '🛒', park: '🎡', square: '⛲', restaurant: '🍜', market: '🧺', cinema: '🎬', police: '🚓', hospital: '🏥', supermarket: '🛍' };
  const FONT = 'system-ui, "Segoe UI", Arial, sans-serif';
  const text = (c, s, x, y, size, fill, bold, align) => { c.font = (bold === false ? '600 ' : '800 ') + size + 'px ' + FONT; c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillStyle = fill; c.fillText(s, x, y); };
  function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

  // ---- the pictures ---------------------------------------------------------------------------------
  const pics = {};
  function pic(k) {
    let p = pics[k];
    if (!p) { p = pics[k] = new Image(); p.src = 'hinh-anh/thanh-pho/' + k + '.png'; }
    return p.complete && p.naturalWidth ? p : null;
  }
  // (sx, sy): where the back corner of the plot is on the screen. A mirrored picture swaps left and right.
  function stamp(c, k, sx, sy, flip) {
    const p = pic(k), a = TT.cityArt[k];
    if (!p) return;
    if (!flip) { c.drawImage(p, Math.round(sx - a.ax), Math.round(sy - a.ay)); return; }
    c.save(); c.translate(Math.round(sx), Math.round(sy)); c.scale(-1, 1); c.drawImage(p, -a.ax, -a.ay); c.restore();
  }

  // ---- the ground: grass, squares, the lake, pavements and streets. Drawn flat and tilted by the canvas. ----
  function ground(c, ox, oy) {
    c.setTransform(TW, TH, -TW, TH, ox, oy);
    c.fillStyle = '#86c873'; c.fillRect(-40, -40, W + 80, H + 80);
    c.fillStyle = '#97d683';
    for (let i = 0; i + 1 < RX.length; i++) for (let j = 0; j + 1 < RY.length; j++) c.fillRect(RX[i] + EDGE, RY[j] + EDGE, BLOCK, BLOCK);
    for (const g of city.grounds) {
      if (g.kind === 'lake') {
        c.fillStyle = '#e3dccb'; c.beginPath(); c.ellipse(g.x + g.w / 2, g.y + g.d / 2, g.w / 2 + 0.3, g.d / 2 + 0.3, 0, 0, 7); c.fill();
        c.fillStyle = '#6fbde6'; c.beginPath(); c.ellipse(g.x + g.w / 2, g.y + g.d / 2, g.w / 2, g.d / 2, 0, 0, 7); c.fill();
        c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(g.x + g.w * 0.4, g.y + g.d * 0.38, g.w * 0.22, g.d * 0.12, 0, 0, 7); c.fill();
        continue;
      }
      c.fillStyle = { paved: '#e6dfcd', yard: '#ecdfc2', tarmac: '#9aa1ab', field: '#67b85c' }[g.kind];
      c.fillRect(g.x, g.y, g.w, g.d);
      if (g.kind === 'field') {
        c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 0.08;
        c.strokeRect(g.x + 0.25, g.y + 0.25, g.w - 0.5, g.d - 0.5);
        c.beginPath(); c.moveTo(g.x + g.w / 2, g.y + 0.25); c.lineTo(g.x + g.w / 2, g.y + g.d - 0.25); c.stroke();
        c.beginPath(); c.arc(g.x + g.w / 2, g.y + g.d / 2, Math.min(g.w, g.d) * 0.16, 0, 7); c.stroke();
      }
      if (g.kind === 'tarmac') { c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 0.06; for (let x = g.x + 0.7; x < g.x + g.w - 0.3; x += 1.1) { c.beginPath(); c.moveTo(x, g.y + g.d - 1.5); c.lineTo(x, g.y + g.d - 0.2); c.stroke(); } }
    }
    // a path from every front door to the pavement
    c.fillStyle = '#e6dcc2';
    for (const it of city.items) if (it.w >= 3 && it.d >= 3 && !it.flip) { const y1 = RY.find(y => y > it.y) - EDGE; if (y1 - (it.y + it.d) < 1.5) c.fillRect(it.x + it.w / 2 - 0.45, it.y + it.d - 0.6, 0.9, y1 - (it.y + it.d) + 0.6); }
    // pavements, then the streets on top
    c.fillStyle = '#d9d2c0';
    for (const y of RY) c.fillRect(-40, y - EDGE, W + 80, EDGE * 2);
    for (const x of RX) c.fillRect(x - EDGE, -40, EDGE * 2, H + 80);
    c.fillStyle = '#5f6672';
    for (const y of RY) c.fillRect(-40, y - ROAD, W + 80, ROAD * 2);
    for (const x of RX) c.fillRect(x - ROAD, -40, ROAD * 2, H + 80);
    c.strokeStyle = '#f2e6b0'; c.lineWidth = 0.09; c.setLineDash([0.7, 0.6]);
    c.beginPath();
    for (const y of RY) { c.moveTo(-40, y); c.lineTo(W + 40, y); }
    for (const x of RX) { c.moveTo(x, -40); c.lineTo(x, H + 40); }
    c.stroke(); c.setLineDash([]);
    c.fillStyle = '#5f6672';
    for (const y of RY) for (const x of RX) c.fillRect(x - ROAD, y - ROAD, ROAD * 2, ROAD * 2);
    // zebra crossings on the two sides of every corner where people cross
    c.fillStyle = '#f1eee4';
    for (const y of RY) for (const x of RX) for (let k = 0; k < 5; k++) {
      c.fillRect(x - SIDE - 0.3, y - ROAD + 0.12 + k * 0.38, 0.6, 0.2);
      c.fillRect(x - ROAD + 0.12 + k * 0.38, y - SIDE - 0.3, 0.2, 0.6);
    }
    c.setTransform(1, 0, 0, 1, 0, 0);
  }

  // ---- what is in front of what -------------------------------------------------------------------------
  // Things are drawn from the back of the map to the front. A building counts from the middle of its plot;
  // somebody on the street beside a wide building is put before or behind it by where they really stand.
  function depth(px, py, bigs) {
    let k = px + py;
    for (const b of bigs) {
      if (Math.abs(b.cx - px) > 9 || Math.abs(b.cy - py) > 9) continue;
      const it = b.it;
      if ((px >= it.x + it.w - 0.05 && py > it.y - 1) || (py >= it.y + it.d - 0.05 && px > it.x - 1)) { if (k <= b.key) k = b.key + 0.01; }
      else if (px <= it.x + 0.05 || py <= it.y + 0.05) { if (k >= b.key) k = b.key - 0.01; }
    }
    return k;
  }
  function statics() {
    const all = city.items.map(it => ({ it, cx: it.x + it.w / 2, cy: it.y + it.d / 2, key: it.x + it.y + (it.w + it.d) / 2, at: iso(it.x, it.y) }));
    const bigs = all.filter(s => s.it.w >= 2 && s.it.d >= 2);
    for (const s of all) if (!bigs.includes(s)) s.key = depth(s.cx, s.cy, bigs);
    return { all: all.sort((a, b) => a.key - b.key), bigs };
  }

  // ---- traffic ---------------------------------------------------------------------------------------
  // Vehicles keep to the right. road 'h': a street along x (pos is x); road 'v': a street along y (pos is y).
  const CARS = ['car_red', 'car_blue', 'car_white', 'car_green', 'taxi'], BIKES = ['bike_red', 'bike_blue'];
  function traffic() {
    const r = rng(7), list = [];
    const add = (road, idx, dir, pos) => {
      const u = r(), kind = u < 0.1 && road === 'h' ? 'bus' : u < 0.45 ? BIKES[Math.floor(r() * 2)] : CARS[Math.floor(r() * CARS.length)];
      list.push({ road, idx, dir, pos, kind, len: kind === 'bus' ? 2.7 : kind[0] === 'b' ? 0.8 : 1.6 });
    };
    RY.forEach((_, j) => { for (const dir of [1, -1]) for (let k = 0; k < 4; k++) add('h', j, dir, k * 18 + r() * 9); });
    RX.forEach((_, i) => { for (const dir of [1, -1]) for (let k = 0; k < 3; k++) add('v', i, dir, k * 19 + r() * 9); });
    return list;
  }
  const where = v => (v.road === 'h' ? { x: v.pos, y: RY[v.idx] + v.dir * 0.5 } : { x: RX[v.idx] - v.dir * 0.5, y: v.pos });
  // Is something in front of this vehicle? The detective on the street, the vehicle ahead, or, for the
  // streets that run along y, traffic passing on the street they are about to cross.
  function mustWait(v, all, me) {
    const mid = v.road === 'h' ? RY[v.idx] : RX[v.idx];
    const along = v.road === 'h' ? me.x : me.y, across = v.road === 'h' ? me.y : me.x;
    const d = (along - v.pos) * v.dir;
    if (Math.abs(across - mid) < ROAD + 0.05 && d > 0 && d < v.len / 2 + 1.6) return true;
    for (const o of all) {
      if (o === v || o.road !== v.road || o.idx !== v.idx || o.dir !== v.dir) continue;
      const gap = (o.pos - v.pos) * v.dir;
      if (gap > 0 && gap < (o.len + v.len) / 2 + 0.7) return true;
    }
    if (v.road === 'v') for (let j = 0; j < RY.length; j++) {
      const toLine = (RY[j] - v.pos) * v.dir;
      if (toLine < ROAD + 0.3 + v.len / 2 || toLine > ROAD + 1.7 + v.len / 2) continue;
      for (const o of all) if (o.road === 'h' && o.idx === j) { const s = (RX[v.idx] - o.pos) * o.dir; if (s > -2.6 && s < 8) return true; }
    }
    return false;
  }
  function moveTraffic(all, dt, me) {
    for (const v of all) {
      if (mustWait(v, all, me)) continue;
      v.pos += v.dir * (v.road === 'h' ? 4.6 : 3.6) * dt;
      const end = (v.road === 'h' ? W : H) + 5;
      if (v.pos > end) v.pos = -5; else if (v.pos < -5) v.pos = end;
    }
  }

  // People walk round their block on the pavement, some one way and some the other.
  function walkers() {
    const r = rng(23), list = [], cast = Object.values(TT.cast.looks);
    const pick = a => a[Math.floor(r() * a.length)];
    for (let i = 0; i + 1 < RX.length; i++) for (let j = 0; j + 1 < RY.length; j++) {
      const n = 1 + Math.floor(r() * 3);
      for (let k = 0; k < n; k++) {
        const look = r() < 0.22 ? pick(cast) : { skin: pick(['#f2c9a0', '#e3b184', '#eec39a', '#d9a877']), hair: pick(['#2a1c14', '#15110f', '#3a2418', '#8b8d93']), style: pick(['short', 'bob', 'long', 'pony', 'spiky', 'bun']),
          shirt: pick(['#e0624a', '#3f7fd6', '#f2c230', '#6cc070', '#8e5bb5', '#f08aa8', '#2f9e8f', '#f4f4f0']), pants: pick(['#3a4660', '#22252c', '#5a4634', '#4b5a8a']), adult: r() < 0.6 };
        list.push({ look, x0: RX[i] + SIDE, y0: RY[j] + SIDE, side: 12 - 2 * SIDE, t: r() * 4, dir: r() < 0.5 ? 1 : -1, v: 1.1 + r() * 0.9, walk: r() * 6 });
      }
    }
    return list;
  }
  // t runs 0..4 round the block: along the north side, down the east side, back along the south, up the west.
  function walkerAt(w) {
    const t = ((w.t % 4) + 4) % 4, f = (t % 1) * w.side, s = Math.floor(t), fwd = w.dir > 0;
    if (s === 0) return { x: w.x0 + f, y: w.y0, dir: fwd ? 'down-right' : 'up-left' };
    if (s === 1) return { x: w.x0 + w.side, y: w.y0 + f, dir: fwd ? 'down-left' : 'up-right' };
    if (s === 2) return { x: w.x0 + w.side - f, y: w.y0 + w.side, dir: fwd ? 'up-left' : 'down-right' };
    return { x: w.x0, y: w.y0 + w.side - f, dir: fwd ? 'up-right' : 'down-left' };
  }
  const person = (c, look, sx, sy, dir, walk, time, k) => { c.save(); c.translate(sx, sy); c.scale(k, k); A.char(c, look, 0, 0, dir, walk, time); c.restore(); };

  // ---- the detective on the map ------------------------------------------------------------------------
  // Streets are walked on the north pavement, and on the west pavement of the streets that run along y.
  const onStreet = n => ({ x: RX.includes(n.x) ? n.x - SIDE : n.x, y: n.y - SIDE, node: n });
  // At a place the detective stands on the pavement in front of it, where the path to its door begins.
  const stand = id => { const p = city.places[id]; return { x: p.door.x, y: p.door.y - SIDE }; };

  let live = null;      // the open map
  let hurry = 1;        // the test detective walks faster

  function goTo(id) {
    const m = live;
    if (!m || !city.places[id] || m.panel) return;
    m.follow = true;
    if (!m.queue.length && m.at === id) return arrive();
    // Half-way through a walk the detective carries on to the corner ahead and turns there.
    const i = m.queue.findIndex(q => q.node);
    const head = !m.queue.length ? [onStreet(city.places[m.at].door)] : i >= 0 ? m.queue.slice(0, i + 1) : [onStreet(city.places[m.target].door)];
    const way = city.route(head[head.length - 1].node, id);
    if (!way) return;
    m.queue = head.concat(way.map(onStreet));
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
    let left = 8 * hurry * dt;
    while (left > 0 && m.queue.length) {
      const q = m.queue[0], dx = q.x - m.me.x, dy = q.y - m.me.y, d = Math.hypot(dx, dy);
      if (d <= left) { m.me.x = q.x; m.me.y = q.y; left -= d; m.queue.shift(); if (!m.queue.length) { m.me.dir = 'down'; arrive(); } continue; }
      m.me.x += dx / d * left; m.me.y += dy / d * left;
      m.me.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'down-right' : 'up-left') : (dy > 0 ? 'down-left' : 'up-right');
      m.me.walk += left * 3.2; left = 0;
    }
  }

  // ---- one picture of the map ---------------------------------------------------------------------------
  const STATE = { new: 'Vụ án mới', going: 'Đang điều tra', done: 'Đã phá án', locked: 'Chưa mở', none: '', own: '' };
  function label(c, x, y, name, state, col, here) {
    c.font = '800 15px ' + FONT;
    const w = Math.max(c.measureText(name).width, state ? state.length * 7 : 0) + 22, h = state ? 38 : 24;
    rr(c, x - w / 2, y - h, w, h, 9, here ? 'rgba(122,74,0,.93)' : 'rgba(19,26,43,.88)');
    text(c, name, x, y - h + 12.5, 15, '#fff');
    if (state) text(c, state, x, y - 10, 12.5, col);
    return h;
  }

  function draw(m, t) {
    const c = m.canvas.getContext('2d');
    const ox = Math.round(VW / 2 - m.cam.x), oy = Math.round(VH / 2 - m.cam.y);
    ground(c, ox, oy);
    // the plot of the place under the mouse, and of the place the detective is walking to, lights up
    for (const id of [m.hover, m.target]) if (id) {
      const p = city.places[id], q = [iso(p.x, p.y), iso(p.x + p.w, p.y), iso(p.x + p.w, p.y + p.d), iso(p.x, p.y + p.d)];
      poly(c, q.flatMap(v => [v.x + ox, v.y + oy]), 'rgba(255,255,255,.45)', '#fff', 3);
    }
    const list = [];
    const seen = (x0, y0, x1, y1) => x1 > 0 && x0 < VW && y1 > 0 && y0 < VH;
    m.hits = [];
    for (const s of m.fixed.all) {
      const k = s.it.k === 'wheel0' ? 'wheel' + (Math.floor(t / 170) % 4) : s.it.k, a = TT.cityArt[k];
      const sx = s.at.x + ox, sy = s.at.y + oy, x0 = s.it.flip ? sx - (a.pw - a.ax) : sx - a.ax, y0 = sy - a.ay;
      if (!seen(x0, y0, x0 + a.pw, y0 + a.ph)) continue;
      list.push({ key: s.key, draw: () => stamp(c, k, sx, sy, s.it.flip) });
      if (s.it.of) m.hits.push({ id: s.it.of, key: s.key, x0: x0 + 6, y0: y0 + 6, x1: x0 + a.pw - 6, y1: y0 + a.ph - 2 });
    }
    for (const v of m.cars) {
      const p = where(v), q = iso(p.x, p.y), sx = q.x + ox, sy = q.y + oy;
      if (!seen(sx - 70, sy - 80, sx + 70, sy + 40)) continue;
      const k = v.kind + (v.dir > 0 ? '_a' : '_b');
      list.push({ key: depth(p.x, p.y, m.fixed.bigs), draw: () => stamp(c, k, sx, sy, v.road === 'v') });
    }
    for (const w of m.people) {
      const p = walkerAt(w), q = iso(p.x, p.y), sx = q.x + ox, sy = q.y + oy;
      if (!seen(sx - 30, sy - 70, sx + 30, sy + 10)) continue;
      list.push({ key: depth(p.x, p.y, m.fixed.bigs), draw: () => person(c, w.look, sx, sy, p.dir, w.walk, t, 0.5) });
    }
    const me = iso(m.me.x, m.me.y), mx = me.x + ox, my = me.y + oy;
    list.push({ key: depth(m.me.x, m.me.y, m.fixed.bigs) + 0.005, draw: () => {
      ell(c, mx, my, 20, 10, 'rgba(255,210,77,.35)', '#ffd24d', 3);
      person(c, m.look, mx, my, m.me.dir, m.queue.length ? m.me.walk : 0, t, 0.7);
    } });
    list.sort((a, b) => a.key - b.key).forEach(o => o.draw());
    if (m.queue.length) { const q = m.queue[m.queue.length - 1], s = iso(q.x, q.y), k = 1 + Math.sin(t / 160) * 0.12; ell(c, s.x + ox, s.y + oy, 18 * k, 9 * k, null, 'rgba(255,255,255,.95)', 3); }
    // a small arrow over the detective, so the eye finds them at once
    poly(c, [mx - 8, my - 78 + Math.sin(t / 250) * 3, mx + 8, my - 78 + Math.sin(t / 250) * 3, mx, my - 66 + Math.sin(t / 250) * 3], '#ffd24d', '#7a4a00', 2);

    // names over the places; a jumping mark where a new case waits
    m.chips = [];
    for (const id in city.places) {
      const p = city.places[id], a = TT.cityArt[p.kind], back = iso(p.x, p.y), mid = iso(p.x + p.w / 2, p.y + p.d / 2);
      const x = mid.x + ox, y = back.y + oy - a.ay - 6, st = m.states[id], here = m.at === id;
      const state = here ? 'Em đang ở đây' : STATE[st], col = here ? '#ffe9b0' : st === 'new' ? '#ffc94d' : st === 'going' ? '#9fe0b8' : '#cfd6e6';
      const on = x > 70 && x < VW - 70 && y > 96 && y < VH - 70;
      const tag = !on && (st === 'new' || st === 'going' || m.target === id);
      if (!tag && seen(x - 90, y - 40, x + 90, y)) {
        const h = label(c, x, y, p.nameVi, state, col, here);
        if (st === 'new' || st === 'going') {
          const by = y - h - 20 - (st === 'new' ? Math.abs(Math.sin(t / 280)) * 9 : 0);
          circle(c, x, by, 16, '#fff', st === 'new' ? '#d9342b' : '#23804f', 3.5);
          text(c, st === 'new' ? '!' : '…', x, by + 1, 22, st === 'new' ? '#d9342b' : '#23804f');
        }
      }
      // off the screen: a tag on the edge points the way to a place that matters now
      if (tag) {
        const cx = Math.max(96, Math.min(VW - 96, x)), cy = Math.max(74, Math.min(VH - 70, y)), txt = (st === 'new' ? '❗ ' : st === 'going' ? '🔎 ' : '➜ ') + p.nameVi;
        c.font = '800 15px ' + FONT;
        const w = c.measureText(txt).width + 26, ang = Math.atan2(y - cy, x - cx);
        rr(c, cx - w / 2, cy - 15, w, 30, 15, '#fff', st === 'new' ? '#d9342b' : '#23804f', 3);
        text(c, txt, cx, cy + 1, 15, '#2b2118');
        const ax = cx + Math.cos(ang) * (w / 2 + 14), ay = cy + Math.sin(ang) * 26;
        poly(c, [ax + Math.cos(ang) * 10, ay + Math.sin(ang) * 10, ax + Math.cos(ang + 2.4) * 9, ay + Math.sin(ang + 2.4) * 9, ax + Math.cos(ang - 2.4) * 9, ay + Math.sin(ang - 2.4) * 9], '#fff', '#2b2118', 2);
        m.chips.push({ id, x0: cx - w / 2, y0: cy - 15, x1: cx + w / 2, y1: cy + 15 });
      }
    }
    minimap(c, m);
  }

  // The whole town in a corner: where the detective is, where the cases are, what the screen shows.
  const MINI = { x: 12, y: VH - 12 - 112, w: 216, h: 112, k: 0.054 };
  function miniBack() {
    const pic = document.createElement('canvas');
    pic.width = MINI.w; pic.height = MINI.h;
    const c = pic.getContext('2d'), k = MINI.k;
    rr(c, 0, 0, MINI.w, MINI.h, 10, 'rgba(19,26,43,.9)', '#f0a820', 2);
    c.setTransform(TW * k, TH * k, -TW * k, TH * k, 6 + H * TW * k, 5);
    c.fillStyle = '#5f6672'; c.fillRect(RX[0] - 1, RY[0] - 1, RX[RX.length - 1] - RX[0] + 2, RY[RY.length - 1] - RY[0] + 2);
    for (let i = 0; i + 1 < RX.length; i++) for (let j = 0; j + 1 < RY.length; j++) {
      const g = city.grounds.find(q => q.x >= RX[i] && q.x < RX[i + 1] && q.y >= RY[j] && q.y < RY[j + 1]);
      c.fillStyle = !g ? '#97d683' : g.kind === 'lake' ? '#6fbde6' : g.kind === 'field' ? '#67b85c' : '#e6dfcd';
      c.fillRect(RX[i] + 1.2, RY[j] + 1.2, 9.6, 9.6);
    }
    return pic;
  }
  const miniAt = (x, y) => { const p = iso(x, y); return { x: MINI.x + 6 + H * TW * MINI.k + p.x * MINI.k, y: MINI.y + 5 + p.y * MINI.k }; };
  function minimap(c, m) {
    c.drawImage(m.mini, MINI.x, MINI.y);
    for (const id in city.places) {
      const p = city.places[id], q = miniAt(p.x + p.w / 2, p.y + p.d / 2), st = m.states[id];
      circle(c, q.x, q.y, st === 'new' || st === 'going' ? 4.5 : 2.5, st === 'new' ? '#ff5a4d' : st === 'going' ? '#35c27a' : st === 'done' ? '#ffd24d' : '#fff', 'rgba(0,0,0,.5)', 1);
    }
    const me = miniAt(m.me.x, m.me.y);
    circle(c, me.x, me.y, 4, '#ffd24d', '#000', 1.5);
    const k = MINI.k, vx = MINI.x + 6 + H * TW * k + (m.cam.x - VW / 2) * k, vy = MINI.y + 5 + (m.cam.y - VH / 2) * k;
    c.save(); c.beginPath(); c.rect(MINI.x, MINI.y, MINI.w, MINI.h); c.clip();
    c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.strokeRect(vx, vy, VW * k, VH * k);
    c.restore();
  }

  function frame(t) {
    const m = live;
    if (!m || !m.canvas.isConnected) { live = null; return; }      // another page took the screen: the map stops by itself
    requestAnimationFrame(frame);
    const dt = Math.min((t - (m.last || t)) / 1000, 0.1);
    m.last = t;
    const moving = m.queue.length > 0 && !m.panel;      // the detective waits while the list of places is open
    if (moving) step(m, dt);
    if (moving && Math.floor(m.me.walk / Math.PI) !== m.foot) { m.foot = Math.floor(m.me.walk / Math.PI); TT.audio.step(); }
    moveTraffic(m.cars, dt, m.me);
    for (const w of m.people) { w.t += w.dir * w.v * dt / w.side; w.walk += dt * 7; }
    if (m.follow) { const g = iso(m.me.x, m.me.y), k = Math.min(1, dt * 5); m.cam.x += (g.x - m.cam.x) * k; m.cam.y += (g.y - 40 - m.cam.y) * k; }
    clamp(m);
    draw(m, t);
  }
  function clamp(m) {
    m.cam.x = Math.max(-H * TW + 380, Math.min(W * TW - 380, m.cam.x));
    m.cam.y = Math.max(250, Math.min((W + H) * TH - 250, m.cam.y));
  }

  // ---- the mouse ------------------------------------------------------------------------------------------
  function pointer(m) {
    const cv = m.canvas;
    const at = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * VW, y: (e.clientY - r.top) / r.height * VH }; };
    const inside = (b, p) => p.x >= b.x0 && p.x <= b.x1 && p.y >= b.y0 && p.y <= b.y1;
    const inMini = p => p.x >= MINI.x && p.x <= MINI.x + MINI.w && p.y >= MINI.y && p.y <= MINI.y + MINI.h;
    const placeAt = p => { const chip = m.chips.find(b => inside(b, p)); if (chip) return chip.id; let best = null; for (const b of m.hits) if (inside(b, p) && (!best || b.key > best.key)) best = b; return best ? best.id : null; };
    const look = p => { m.follow = false; m.cam.x = (p.x - MINI.x - 6 - H * TW * MINI.k) / MINI.k; m.cam.y = (p.y - MINI.y - 5) / MINI.k; clamp(m); };
    let down = null, dragged = false;
    cv.addEventListener('pointerdown', e => { down = at(e); dragged = false; down.mini = inMini(down); if (down.mini) look(down); cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => {
      const p = at(e);
      if (!down) { m.hover = inMini(p) ? null : placeAt(p); cv.style.cursor = m.hover || inMini(p) ? 'pointer' : 'grab'; return; }
      if (down.mini) return look(p);
      if (!dragged && Math.hypot(p.x - down.x, p.y - down.y) < 7) return;
      if (!dragged) { dragged = true; down = Object.assign(p, { mini: false }); m.follow = false; cv.style.cursor = 'grabbing'; return; }
      m.cam.x -= p.x - down.x; m.cam.y -= p.y - down.y; clamp(m);
      down = Object.assign(p, { mini: false });
    });
    const up = e => {
      const p = at(e), was = down;
      down = null; cv.style.cursor = 'grab';
      if (!was || dragged || was.mini || m.panel) return;
      const id = placeAt(p);
      if (id) goTo(id);
    };
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', () => { down = null; });
    cv.addEventListener('pointerleave', () => { m.hover = null; });
  }

  // ---- what the page shows around the map ---------------------------------------------------------------
  // The state of a place: the most urgent state among its cases.
  function placeState(profile, id) {
    if (id === 'home' || id === 'shop') return 'own';
    const states = city.casesAt(id).map(C => city.status(profile, C));
    return ['going', 'new', 'locked', 'done'].find(s => states.includes(s)) || 'none';
  }

  function mark() {
    const m = live;
    m.states = {};
    for (const id in city.places) m.states[id] = placeState(m.profile, id);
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
    if (id === 'home') {
      const words = new Set(), solved = Object.keys(m.profile.solved).length;
      for (const cid in m.profile.cases) { const C = TT.cases[cid], S = C && TT.state.repair(m.profile.cases[cid], C); if (S) for (const w in S.vocab) words.add(cid + ':' + w); }
      body = el('div', { class: 'place-note' },
        el('p', {}, 'Đây là nhà của thám tử ' + m.profile.name + '. Bạn đang là “' + city.rank(m.profile.earned).title + '”.'),
        el('div', { class: 'home-stats' }, el('div', {}, el('b', {}, '⭐ ' + m.profile.earned), 'sao thành tích'), el('div', {}, el('b', {}, '👛 ' + m.profile.wallet), 'sao trong ví'), el('div', {}, el('b', {}, solved), 'vụ án đã phá'), el('div', {}, el('b', {}, words.size), 'từ đã gặp')),
        el('p', { class: 'muted' }, 'Sắp mở ở bản tới: bàn “Luyện từ” để kiếm thêm sao, kệ huy hiệu và tủ đồ.'));
    } else if (id === 'shop') {
      body = el('div', { class: 'place-note' }, el('p', {}, 'Cửa hàng sắp khai trương! Ở đây bạn sẽ đổi sao trong ví lấy thú cưng, huy hiệu, khung chân dung, đồ trang trí phòng…'),
        el('p', {}, 'Ví của bạn đang có ', el('b', {}, '👛 ' + m.profile.wallet + ' sao'), '. Hãy để dành nhé!'));
    } else if (!list.length) {
      body = el('div', { class: 'place-note' }, el('p', {}, 'Ở đây chưa có vụ án nào. Thành phố còn nhiều bí ẩn: vụ án mới sẽ sớm xuất hiện ở ' + p.nameVi + '!'));
    } else body = el('div', { class: 'case-rows' }, list.map(C => caseRow(m, C)));
    m.panel = el('div', { class: 'place-panel', 'data-panel': id },
      el('div', { class: 'place-card' },
        el('div', { class: 'place-head' }, el('span', { class: 'place-icon' }, ICON[id] || '📍'), el('div', {}, el('h2', {}, p.nameVi), el('div', { class: 'place-en' }, el('b', {}, p.name), ' ', el('span', { class: 'ipa' }, p.ipa), ' ', ui.speakBtn(p.name, '🔊 Nghe'))),
          el('button', { class: 'btn', 'data-close': '1', onclick: close }, '✕ Ra phố')),
        body));
    m.root.appendChild(m.panel);
    const off = ui.onKey(e => { if (e.key === 'Escape') close(); });
  }

  // Every place of the town in a list, for a detective who does not know the way yet.
  function placeList() {
    const m = live;
    if (m.panel) return;
    const close = m.closePanel = () => { off(); m.panel.remove(); m.panel = null; };
    const rows = Object.keys(city.places).map(id => {
      const p = city.places[id], st = m.states[id];
      return el('button', { class: 'go-row ' + st, 'data-go': id, onclick: () => { close(); goTo(id); } },
        el('span', { class: 'go-icon' }, ICON[id] || '📍'), el('span', { class: 'go-name' }, el('b', {}, p.nameVi), el('i', {}, p.name)),
        el('span', { class: 'go-state' }, m.at === id ? 'Em đang ở đây' : st === 'new' ? '❗ Vụ án mới' : st === 'going' ? '🔎 Đang điều tra' : st === 'done' ? '✔ Đã phá án' : st === 'locked' ? '🔒 Chưa mở' : ''));
    });
    m.panel = el('div', { class: 'place-panel', 'data-panel': 'list' },
      el('div', { class: 'place-card' },
        el('div', { class: 'place-head' }, el('span', { class: 'place-icon' }, '🗺'), el('div', {}, el('h2', {}, 'Các địa điểm trong thành phố'), el('div', { class: 'place-en' }, 'Bấm vào một nơi, thám tử sẽ tự đi tới đó')),
          el('button', { class: 'btn', 'data-close': '1', onclick: close }, '✕ Đóng')),
        el('div', { class: 'go-rows' }, rows)));
    m.root.appendChild(m.panel);
    const off = ui.onKey(e => { if (e.key === 'Escape') close(); });
  }

  // go: {open(caseId), replay(caseId), back(), settings()}
  function open(profile, go) {
    const s = document.getElementById('screen');
    s.innerHTML = ''; s.className = 'on city';
    const canvas = el('canvas', { id: 'city-map', width: VW, height: VH });
    const at = city.places[profile.at] ? profile.at : 'home';
    const look = TT.cast.detectives[profile.avatar === 'girl' ? 'girl' : 'boy'];
    const root = el('div', { class: 'city-in' }, canvas,
      el('div', { class: 'city-top' },
        el('div', { class: 'face', html: A.portrait(look, 'happy') }),
        el('div', { class: 'city-who' }, el('b', {}, 'Thám tử ' + profile.name), el('span', { id: 'city-rank' })),
        el('span', { class: 'city-num', id: 'city-earned', title: 'Sao thành tích: tổng số sao đã kiếm được, không bao giờ giảm' }),
        el('span', { class: 'city-num', id: 'city-wallet', title: 'Sao trong ví: dùng cho kính lúp gợi ý và mua đồ' }),
        el('span', { class: 'city-next', id: 'city-next' }),
        el('span', { class: 'city-space' }),
        el('button', { class: 'btn small', id: 'city-list', onclick: e => { e.currentTarget.blur(); placeList(); } }, '🗺 Địa điểm'),
        el('button', { class: 'btn small', id: 'city-me', title: 'Đưa bản đồ về chỗ thám tử', onclick: e => { e.currentTarget.blur(); live.follow = true; } }, '📍 Thám tử'),
        el('button', { class: 'btn small', id: 'city-settings', onclick: async e => { e.currentTarget.blur(); await go.settings(); } }, '⚙ Cài đặt'),
        el('button', { class: 'btn small', id: 'city-back', onclick: go.back }, '◂ Đổi hồ sơ')),
      el('div', { class: 'city-tip', id: 'city-tip' }));
    s.appendChild(root);
    for (const k in TT.cityArt) pic(k);
    const start = stand(at), cam = iso(start.x, start.y);
    const first = !live;
    live = { profile, go, canvas, root, look, at, target: null, queue: [], panel: null, hover: null, follow: true, states: {}, hits: [], chips: [],
      me: { x: start.x, y: start.y, dir: 'down', walk: 0 }, cam: { x: cam.x, y: cam.y - 40 }, foot: 0, cars: traffic(), people: walkers(), fixed: statics(), mini: miniBack(), last: 0 };
    pointer(live);
    mark();
    if (first) requestAnimationFrame(frame);
  }

  ui.city = {
    open,
    // For the end-to-end test.
    test: {
      at: () => (live ? live.at : null), walking: () => !!(live && live.queue.length), pos: () => (live ? { x: live.me.x, y: live.me.y } : null),
      traffic: () => (live ? live.cars.map(v => v.pos) : []), state: id => (live ? live.states[id] : null), hurry: k => { hurry = k; },
      // where a place is on the stage right now (null when it is off the screen)
      screenOf(id) { const b = live && live.hits.filter(h => h.id === id).sort((p, q) => q.key - p.key)[0]; return b ? { x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2 } : null; },
      pictures: () => Object.keys(TT.cityArt).filter(k => pic(k)).length,
    },
  };
})();
