// The city map in 2.5D: the streets of the whole city of Hai Duong seen from above at an angle, north up, with
// the houses and places built from the pictures made in Blender (hinh-anh/thanh-pho). One square is 5 metres, so
// streets, houses, cars and people have their real sizes next to each other. The map scrolls: it follows the
// detective, and can be dragged with the mouse; the buttons − and + (or the mouse wheel) bring it nearer or farther.
// The detective walks anywhere on the streets: with the arrow keys (or W A S D), or to any point clicked on the map.
// Click a place and the detective walks there along the pavements; the place then shows its cases.
// The streets come from OpenStreetMap (js/world/ban-do.js); what stands where and the rules are in
// js/world/city.js; this file draws and moves.
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el, store = TT.store, city = TT.city, A = TT.art, map = city.map;
  const { rr, circle, ell, poly } = A.draw;
  const VW = 1280, VH = 720, TW = 32, TH = 16;               // the screen; half a square of ground on the screen
  const { W, H, ROAD, EDGE } = city;
  // How near the map is. It opens on 0.7; from very far (0.07 to 0.18) only the streets and the places are drawn.
  const ZOOMS = [0.07, 0.12, 0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2];
  const FAR = 0.2;
  let zoom = ZOOMS[6];
  const PERSON = 0.36;                                       // a person on the map: about a quarter of the height of a house
  const CH = 32, SB = 16;                                    // the ground and the pictures are kept in pieces of the map
  const iso = (x, y) => ({ x: (x - y) * TW, y: (x + y) * TH });
  const ICON = { home: '🏠', school: '🏫', library: '📚', bookshop: '📖', museum: '🏛', station: '🚆', shop: '🧸', grocery: '🛒', park: '🎡', townhall: '🏢', square: '⛲', restaurant: '🍜', bakery: '🥐',
    bank: '🏦', post: '📮', market: '🧺', lakepark: '🌳', cinema: '🎬', police: '🚓', culture: '🎭', hospital: '🏥', mall: '🛍', stadium: '🏟', temple: '🛕' };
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
    // a picture drawn by hand is kept twice as large: pw, ph are always its size on the map
    if (!flip) { c.drawImage(p, sx - a.ax, sy - a.ay, a.pw, a.ph); return; }
    c.save(); c.translate(sx, sy); c.scale(-1, 1); c.drawImage(p, -a.ax, -a.ay, a.pw, a.ph); c.restore();
  }

  // ---- the streets as lines: where a point is along a street, and which way it runs there ----------------------
  const streets = map.streets.map(s => {
    const pts = s.nd.map(n => ({ x: map.nodes[n][0], y: map.nodes[n][1] })), cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    return { n: s.n, k: s.k, pts, cum, L: cum[cum.length - 1] };
  });
  function along(s, pos) {
    let i = 1;
    while (i < s.pts.length - 1 && s.cum[i] < pos) i++;
    const a = s.pts[i - 1], b = s.pts[i], len = (s.cum[i] - s.cum[i - 1]) || 1, f = Math.max(0, Math.min(1, (pos - s.cum[i - 1]) / len));
    return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, ux: (b.x - a.x) / len, uy: (b.y - a.y) / len };
  }
  // which way somebody faces on the screen when they go along (ux, uy) on the map: one of eight
  const DIRS = ['right', 'down-right', 'down', 'down-left', 'left', 'up-left', 'up', 'up-right'];
  const screenDir = (sx, sy) => DIRS[(Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) + 8) % 8];
  const facing = (ux, uy) => screenDir((ux - uy) * TW, (ux + uy) * TH);

  // ---- the ground: grass, parks, water, the railway, the streets with their pavements. Drawn flat and tilted by the canvas. ----
  const FOREST = '#3f8f52', GRASS = '#8fd07c', PARK = '#7cc76c', PAVEMENT = '#ddd6c4', CURB = '#bdb5a0', ASPHALT = '#5f6672', LANE = '#8b919b', WATER = '#4fa9de', BANK = '#d9cfa8';
  const NOSHADE = /^(wheel|parkgate|marketgate|goal|lamp|coaster|jet|arch|bench|bed|bus|boat|statue)/;
  const round = (c, x, y, w, d, r) => { c.beginPath(); c.roundRect(x, y, w, d, r); };
  let G = null;           // the shapes of the ground, made once
  function shapes() {
    const line = list => { const p = new Path2D(); for (const pts of list) pts.forEach((q, i) => (i ? p.lineTo(q.x, q.y) : p.moveTo(q.x, q.y))); return p; };
    const area = list => { const p = new Path2D(); for (const pts of list) { pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); p.closePath(); } return p; };
    const g = { water: area(map.water.map(w => w.p)), parks: area(map.parks.map(w => w.p)), rail: line(map.rail.map(r => r.map(([x, y]) => ({ x, y })))), region: area([map.region]),
      all: {}, chunks: new Map() };
    for (const k in ROAD) g.all[k] = line(streets.filter(s => s.k === k).map(s => s.pts));        // the whole town, for the small map
    // the streets of every piece of the map: a piece of street goes into each piece it crosses
    const chunk = (i, j) => { const key = i + ',' + j; let c = g.chunks.get(key); if (!c) { c = { s: { big: new Path2D(), mid: new Path2D(), lane: new Path2D() }, zebra: new Path2D(), paths: new Path2D() }; g.chunks.set(key, c); } return c; };
    const each = (x0, y0, x1, y1, f) => { for (let i = Math.floor(x0 / CH); i <= Math.floor(x1 / CH); i++) for (let j = Math.floor(y0 / CH); j <= Math.floor(y1 / CH); j++) f(chunk(i, j)); };
    for (const s of streets) for (let i = 1; i < s.pts.length; i++) {
      const a = s.pts[i - 1], b = s.pts[i], e = EDGE[s.k];
      each(Math.min(a.x, b.x) - e, Math.min(a.y, b.y) - e, Math.max(a.x, b.x) + e, Math.max(a.y, b.y) + e, c => { c.s[s.k].moveTo(a.x, a.y); c.s[s.k].lineTo(b.x, b.y); });
    }
    for (const [[ax, ay], [bx, by]] of map.paths) each(Math.min(ax, bx) - 1, Math.min(ay, by) - 1, Math.max(ax, bx) + 1, Math.max(ay, by) + 1, c => { c.paths.moveTo(ax, ay); c.paths.lineTo(bx, by); });
    // zebra crossings on every arm of a crossing of two real streets
    city.nodes.forEach(n => {
      const arms = n.to.filter(l => l[2] !== 'lane');
      if (arms.length < 3) return;
      const wide = Math.max(...arms.map(l => EDGE[l[2]])), z = chunk(Math.floor(n.x / CH), Math.floor(n.y / CH)).zebra;
      for (const [m, len, k] of arms) {
        if (len < wide + 1.4) continue;
        const ux = (city.nodes[m].x - n.x) / len, uy = (city.nodes[m].y - n.y) / len, vx = -uy, vy = ux, cx = n.x + ux * (wide + 0.45), cy = n.y + uy * (wide + 0.45);
        for (let s = -ROAD[k] + 0.12; s < ROAD[k] - 0.15; s += 0.38) {
          const px = cx + vx * s, py = cy + vy * s;
          z.moveTo(px - ux * 0.3, py - uy * 0.3); z.lineTo(px + ux * 0.3, py + uy * 0.3); z.lineTo(px + ux * 0.3 + vx * 0.2, py + uy * 0.3 + vy * 0.2); z.lineTo(px - ux * 0.3 + vx * 0.2, py - uy * 0.3 + vy * 0.2); z.closePath();
        }
      }
    });
    return g;
  }
  // the pieces of the map that the screen shows
  function chunksIn(view) {
    const out = [];
    for (let i = Math.floor((view.x0 - 2) / CH); i <= Math.floor((view.x1 + 2) / CH); i++)
      for (let j = Math.floor((view.y0 - 2) / CH); j <= Math.floor((view.y1 + 2) / CH); j++) { const c = G.chunks.get(i + ',' + j); if (c) out.push(c); }
    return out;
  }
  function ground(c, ox, oy, z, t, seen, view) {
    G = G || shapes();
    c.setTransform(TW * z, TH * z, -TW * z, TH * z, ox, oy);
    c.lineJoin = 'round'; c.lineCap = 'round';
    // the city on green ground; round it a band of fields with trees, then the forest
    c.strokeStyle = '#7fbf6a'; c.lineWidth = 26; c.lineJoin = 'miter'; c.stroke(G.region); c.lineJoin = 'round';
    c.fillStyle = GRASS; c.fill(G.region);
    const parts = chunksIn(view);
    c.fillStyle = PARK; c.fill(G.parks);
    // the river and the lakes, their banks, and light on the water that drifts slowly
    c.strokeStyle = BANK; c.lineWidth = 0.7; c.stroke(G.water);
    c.fillStyle = WATER; c.fill(G.water);
    c.save(); c.clip(G.water);
    c.strokeStyle = '#6bbbe8'; c.lineWidth = 1.6; c.stroke(G.water);
    c.fillStyle = 'rgba(255,255,255,.22)';
    const drift = (t / 700) % 7;
    if (z >= 0.3) for (let y = Math.floor(view.y0), n = 0; y < view.y1; y += 0.9, n++) for (let x = Math.floor(view.x0 / 7) * 7 + (n * 2.7) % 7 + drift - 7; x < view.x1; x += 7) c.fillRect(x, y, 1.6 + (n % 3) * 0.5, 0.1);
    c.restore();
    // the railway: stones, sleepers and two rails
    c.strokeStyle = '#b8ab95'; c.lineWidth = 1.1; c.stroke(G.rail);
    c.strokeStyle = '#7a5b3e'; c.lineWidth = 0.75; c.setLineDash([0.14, 0.32]); c.stroke(G.rail); c.setLineDash([]);
    c.strokeStyle = '#8d939c'; c.lineWidth = 0.5; c.stroke(G.rail);
    c.strokeStyle = '#b8ab95'; c.lineWidth = 0.36; c.setLineDash([0.14, 0.32]); c.lineDashOffset = 0.23; c.stroke(G.rail); c.setLineDash([]); c.lineDashOffset = 0;
    // a path from the door of every place to its street
    const near = z >= FAR;                                 // small things are left out from very far
    if (near) { c.strokeStyle = '#e6dcc2'; c.lineWidth = 0.9; c.lineCap = 'butt'; for (const p of parts) c.stroke(p.paths); c.lineCap = 'round'; }
    // the streets: kerb, pavement, roadway, the line down the middle of the big ones
    const order = ['lane', 'mid', 'big'];
    if (near) for (const k of order) { c.strokeStyle = CURB; c.lineWidth = EDGE[k] * 2 + 0.14; for (const p of parts) c.stroke(p.s[k]); }
    for (const k of order) { c.strokeStyle = PAVEMENT; c.lineWidth = EDGE[k] * 2; for (const p of parts) c.stroke(p.s[k]); }
    for (const k of order) { c.strokeStyle = k === 'lane' ? LANE : ASPHALT; c.lineWidth = ROAD[k] * 2; for (const p of parts) c.stroke(p.s[k]); }
    if (near) { c.fillStyle = '#f1eee4'; for (const p of parts) c.fill(p.zebra); }
    if (z >= 0.5) { c.strokeStyle = '#f2e6b0'; c.lineWidth = 0.09; c.setLineDash([0.7, 0.6]); c.lineCap = 'butt'; for (const p of parts) c.stroke(p.s.big); c.setLineDash([]); }
    // the grounds of the places: squares, a school yard, a field, a car park
    for (const g of city.grounds) {
      if (g.x > view.x1 + 2 || g.x + g.w < view.x0 - 2 || g.y > view.y1 + 2 || g.y + g.d < view.y0 - 2) continue;
      c.fillStyle = { paved: '#ebe3cf', yard: '#efe2c4', tarmac: '#9aa1ab', field: '#67b85c' }[g.kind];
      round(c, g.x, g.y, g.w, g.d, 0.5); c.fill();
      if (g.kind === 'paved') {                             // big square tiles
        c.save(); c.clip(); c.strokeStyle = 'rgba(160,140,100,.25)'; c.lineWidth = 0.04; c.beginPath();
        for (let x = Math.ceil(g.x); x < g.x + g.w; x++) { c.moveTo(x, g.y); c.lineTo(x, g.y + g.d); }
        for (let y = Math.ceil(g.y); y < g.y + g.d; y++) { c.moveTo(g.x, y); c.lineTo(g.x + g.w, y); }
        c.stroke(); c.restore();
      }
      if (g.kind === 'field') {
        c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 0.08;
        c.strokeRect(g.x + 0.25, g.y + 0.25, g.w - 0.5, g.d - 0.5);
        c.beginPath(); c.moveTo(g.x + g.w / 2, g.y + 0.25); c.lineTo(g.x + g.w / 2, g.y + g.d - 0.25); c.stroke();
        c.beginPath(); c.arc(g.x + g.w / 2, g.y + g.d / 2, Math.min(g.w, g.d) * 0.16, 0, 7); c.stroke();
      }
      if (g.kind === 'tarmac') { c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 0.06; for (let x = g.x + 0.7; x < g.x + g.w - 0.3; x += 1.1) { c.beginPath(); c.moveTo(x, g.y + g.d - 1.5); c.lineTo(x, g.y + g.d - 0.2); c.stroke(); } }
    }
    // shadows: the sun stands to the left, so everything throws its shadow to the right
    c.fillStyle = 'rgba(24,46,40,.2)';
    c.beginPath();
    for (const s of seen) {
      const it = s.it, a = TT.cityArt[it.k];
      if (!a.h || NOSHADE.test(it.k) || s.far) continue;
      const f = it.flip ? [a.f[1], a.f[0], a.f[3], a.f[2]] : a.f, h = Math.min(a.h, it.k === 'stadium' ? 1.2 : /^mount/.test(it.k) ? 1.5 : 2.6) * 0.75;
      const dx = (it.flip ? -0.5 : 0.66) * h, dy = (it.flip ? 0.66 : -0.5) * h;
      if (it.w <= 1 && it.d <= 1) { c.moveTo(it.x + 0.5 + dx * 0.55 + 0.5, it.y + 0.5 + dy * 0.55); c.ellipse(it.x + 0.5 + dx * 0.55, it.y + 0.5 + dy * 0.55, 0.5, 0.4, 0, 0, 7); continue; }
      const ax = it.x + f[0], ay = it.y + f[1], bx = it.x + f[2], by = it.y + f[3];
      if (it.flip) { c.moveTo(ax, ay); c.lineTo(bx, ay); c.lineTo(bx, by); c.lineTo(bx + dx, by + dy); c.lineTo(ax + dx, by + dy); c.lineTo(ax + dx, ay + dy); }
      else { c.moveTo(ax, ay); c.lineTo(ax + dx, ay + dy); c.lineTo(bx + dx, ay + dy); c.lineTo(bx + dx, by + dy); c.lineTo(bx, by); c.lineTo(ax, by); }
      c.closePath();
    }
    c.fill();
    c.setTransform(1, 0, 0, 1, 0, 0);
  }

  // ---- what is in front of what -------------------------------------------------------------------------
  // Things are drawn from the back of the map to the front. A building counts from the middle of its plot;
  // somebody on the street beside a wide building is put before or behind it by where they really stand.
  let SOLID = new Map();      // the buildings with a plot of 2 x 2 squares or more, in buckets of SB squares
  function depth(px, py) {
    let k = px + py;
    for (let i = Math.floor(px / SB) - 1; i <= Math.floor(px / SB) + 1; i++) for (let j = Math.floor(py / SB) - 1; j <= Math.floor(py / SB) + 1; j++) {
      for (const b of SOLID.get(i + ',' + j) || []) {
        if (Math.abs(b.cx - px) > 9 || Math.abs(b.cy - py) > 9) continue;
        const it = b.it;
        if ((px >= it.x + it.w - 0.05 && py > it.y - 1) || (py >= it.y + it.d - 0.05 && px > it.x - 1)) { if (k <= b.key) k = b.key + 0.01; }
        else if (px <= it.x + 0.05 || py <= it.y + 0.05) { if (k >= b.key) k = b.key - 0.01; }
      }
    }
    return k;
  }
  // Everything that stands still, made ready once and kept in buckets of SB squares.
  function statics() {
    const all = city.items.map(it => ({ it })).concat(city.outside.map(it => ({ it, far: true })));
    const into = (m, s) => { const key = Math.floor(s.cx / SB) + ',' + Math.floor(s.cy / SB); if (!m.has(key)) m.set(key, []); m.get(key).push(s); };
    SOLID = new Map();
    for (const s of all) {
      const it = s.it; s.cx = it.x + it.w / 2; s.cy = it.y + it.d / 2; s.key = it.x + it.y + (it.w + it.d) / 2; s.at = iso(it.x, it.y);
      s.solid = !s.far && it.w >= 2 && it.d >= 2;
      if (s.solid) into(SOLID, s);
    }
    const buckets = new Map();
    for (const s of all) { if (!s.solid && !s.far) s.key = depth(s.cx, s.cy); into(buckets, s); }
    return { buckets };
  }
  // the still things in the part of the map that the screen shows (a little more: tall pictures reach up into it)
  function staticsIn(fixed, view) {
    const out = [];
    for (let i = Math.floor((view.x0 - 4) / SB); i <= Math.floor((view.x1 + 8) / SB); i++)
      for (let j = Math.floor((view.y0 - 4) / SB); j <= Math.floor((view.y1 + 8) / SB); j++) { const b = fixed.buckets.get(i + ',' + j); if (b) for (const s of b) out.push(s); }
    return out;
  }

  // ---- traffic ---------------------------------------------------------------------------------------
  // Vehicles drive up and down the real streets (not the alleys), keeping to the right. At the end of a street
  // they turn round out of sight: they fade there, as if they had turned into another street.
  const CARS = ['car_red', 'car_blue', 'car_white', 'car_green', 'taxi'], BIKES = ['bike_red', 'bike_blue'];
  function traffic() {
    const r = rng(7), list = [];
    for (const s of streets) {
      if (s.k === 'lane' || s.L < 6) continue;
      // not many: a vehicle every 300 m or so on a big street, every 700 m on a small one, each way
      const n = Math.min(3, Math.floor(s.L / (s.k === 'big' ? 60 : 140) + r()));
      for (const dir of [1, -1]) for (let i = 0; i < n; i++) {
        const u = r(), kind = u < 0.1 && s.k === 'big' ? 'bus' : u < 0.5 ? BIKES[Math.floor(r() * 2)] : CARS[Math.floor(r() * CARS.length)];
        list.push({ s, dir, pos: (i + r() * 0.7) * s.L / n, kind, len: kind === 'bus' ? 2.7 : kind[0] === 'b' ? 0.8 : 1.6, speed: (s.k === 'big' ? 2.6 : 1.9) * (kind[0] === 'b' ? 0.8 : 1) });
      }
    }
    for (const s of streets) s.cars = [];
    for (const v of list) v.s.cars.push(v);
    return list;
  }
  const shown = v => Math.max(0, Math.min(1, v.pos / 1.4, (v.s.L - v.pos) / 1.4));
  function where(v) {
    const p = along(v.s, v.pos), ux = p.ux * v.dir, uy = p.uy * v.dir, o = ROAD[v.s.k] / 2;
    return { x: p.x - uy * o, y: p.y + ux * o, ux, uy };
  }
  // Is something in front of this vehicle? The detective on the street, or the vehicle ahead.
  function mustWait(v, all, me) {
    const p = where(v), rx = me.x - p.x, ry = me.y - p.y, ahead = rx * p.ux + ry * p.uy;
    if (ahead > 0 && ahead < v.len / 2 + 1.6 && Math.abs(rx * p.uy - ry * p.ux) < ROAD[v.s.k]) return true;
    for (const o of v.s.cars) {
      if (o === v || o.dir !== v.dir) continue;
      const gap = (o.pos - v.pos) * v.dir;
      if (gap > 0 && gap < (o.len + v.len) / 2 + 0.7) return true;
    }
    return false;
  }
  function moveTraffic(all, dt, me) {
    for (const v of all) {
      if (mustWait(v, all, me)) continue;
      v.pos += v.dir * v.speed * dt;
      if (v.pos > v.s.L) { v.pos = v.s.L; v.dir = -1; } else if (v.pos < 0) { v.pos = 0; v.dir = 1; }
    }
  }

  // People walk up and down the pavements, some one way and some the other.
  function walkers() {
    const r = rng(23), list = [], cast = Object.values(TT.cast.looks);
    const pick = a => a[Math.floor(r() * a.length)];
    for (const s of streets) {
      if (s.L < 4) continue;
      const n = Math.floor(s.L / 90 + r() * 0.6);                // a few people here and there
      for (let k = 0; k < n; k++) {
        const look = r() < 0.22 ? pick(cast) : { skin: pick(['#f2c9a0', '#e3b184', '#eec39a', '#d9a877']), hair: pick(['#2a1c14', '#15110f', '#3a2418', '#8b8d93']), style: pick(['short', 'bob', 'long', 'pony', 'spiky', 'bun']),
          shirt: pick(['#e0624a', '#3f7fd6', '#f2c230', '#6cc070', '#8e5bb5', '#f08aa8', '#2f9e8f', '#f4f4f0']), pants: pick(['#3a4660', '#22252c', '#5a4634', '#4b5a8a']), adult: r() < 0.6 };
        list.push({ look, s, pos: r() * s.L, side: r() < 0.5 ? 1 : -1, dir: r() < 0.5 ? 1 : -1, v: 0.25 + r() * 0.15, walk: r() * 6 });
      }
    }
    return list;
  }
  function walkerAt(w) {
    const p = along(w.s, w.pos), o = city.SIDE[w.s.k] * w.side;
    return { x: p.x - p.uy * o, y: p.y + p.ux * o, dir: facing(p.ux * w.dir, p.uy * w.dir) };
  }
  function moveWalkers(list, dt) {
    for (const w of list) {
      w.pos += w.dir * w.v * dt; w.walk += dt * 5;
      if (w.pos > w.s.L) { w.pos = w.s.L; w.dir = -1; } else if (w.pos < 0) { w.pos = 0; w.dir = 1; }
    }
  }
  const person = (c, look, sx, sy, dir, walk, time, k) => { c.save(); c.translate(sx, sy); c.scale(k, k); A.char(c, look, 0, 0, dir, walk, time); c.restore(); };

  // The names of the streets, on small blue plates like the real ones: along every named street, one every 400 m or so.
  const signs = (() => {
    const out = [];
    for (const s of streets) {
      if (!s.n || s.L < 10) continue;
      const n = Math.max(1, Math.round(s.L / 80));
      for (let i = 0; i < n; i++) { const p = along(s, (i + 0.5) * s.L / n); out.push({ n: s.n.replace(/^(Đường|Phố) /, ''), k: s.k, x: p.x, y: p.y }); }
    }
    return out;
  })();

  // ---- the detective on the map ------------------------------------------------------------------------
  let live = null;      // the open map
  let hurry = 1;        // the test detective walks faster

  // The walk goes along the pavements (city.walk), from where the detective stands: a place, or any point of
  // a street. Half-way through a walk a new click starts the new walk from where the detective is.
  function goTo(id) {
    const m = live;
    if (!m || !city.places[id] || m.panel) return;
    m.follow = true;
    if (!m.queue.length && (m.at === id || (!m.at && m.door === id))) { m.target = id; return arrive(); }   // already at its door
    const from = m.queue.length || !m.at ? { x: m.me.x, y: m.me.y } : m.at;
    const way = city.walk(from, id);
    if (!way || !way.length) return;
    m.queue = way;
    m.target = id; m.dest = null; m.at = null;
    mark();
  }
  // A click on a street (or near one): the detective walks to that point.
  function goPoint(pt) {
    const m = live;
    if (!m || m.panel) return;
    const from = m.queue.length || !m.at ? { x: m.me.x, y: m.me.y } : m.at;
    const way = city.walk(from, pt);
    if (!way || !way.length) { say(m, 'Chỗ đó không có đường đi. Hãy bấm vào một con phố hoặc vỉa hè.'); return; }
    m.follow = true;
    m.queue = way; m.target = null; m.dest = way[way.length - 1]; m.at = null;
    mark();
  }
  // A short note in the tip line for a few seconds.
  function say(m, msg) { m.note = { msg, until: performance.now() + 2600 }; mark(); }

  function arrive() {
    const m = live;
    m.at = m.target || m.at || m.door; m.target = null; m.dest = null;
    if (!m.at) return;
    store.setAt(m.profile.id, m.at);
    TT.audio.sfx('door');
    mark();
    panel(m.at);
  }
  // The walk (or the keys) stopped on a street: remembered there.
  function stopped(m) {
    m.dest = null;
    m.door = city.doorAt(m.me.x, m.me.y);
    store.setPos(m.profile.id, { x: m.me.x, y: m.me.y });            // exactly: a rounded spot can fall just off the pavement
    mark();
  }

  // How fast the detective goes, in squares (5 m) a second: at a walk with the keys; a walk to somewhere far
  // away goes quicker and slows down at the end, so that a long way across the city does not take long.
  const WALK = 3;
  function step(m, dt) {
    const base = WALK * hurry * TT.shop.speed(m.profile);          // faster on what the detective rides
    let rest = 0;
    for (let i = 0, x = m.me.x, y = m.me.y; i < m.queue.length && rest < 160; i++) { rest += Math.hypot(m.queue[i].x - x, m.queue[i].y - y); x = m.queue[i].x; y = m.queue[i].y; }
    m.pace = base;
    let left = base * (1 + Math.min(rest, 150) / 25) * dt;
    while (left > 0 && m.queue.length) {
      const q = m.queue[0], dx = q.x - m.me.x, dy = q.y - m.me.y, d = Math.hypot(dx, dy);
      if (d <= left) {
        m.me.x = q.x; m.me.y = q.y; left -= d; m.queue.shift();
        if (!m.queue.length) { m.me.dir = 'down'; if (m.target) arrive(); else stopped(m); }
        continue;
      }
      m.me.x += dx / d * left; m.me.y += dy / d * left;
      m.me.dir = facing(dx, dy);
      m.me.walk += Math.min(left, base * dt * 2) * 3.2; left = 0;
    }
  }

  // The keys: the arrow keys or W A S D walk the detective on the screen's up, down, left and right (two at
  // once: on a slant). Enter, E or the space bar go into the place whose door the detective stands at.
  const held = {};
  const KEY = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
  const cityKeys = () => live && live.canvas.isConnected && !live.panel && !ui.keyBusy();
  document.addEventListener('keydown', e => {
    if (e.ttHandled || !cityKeys() || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const k = KEY[e.code];
    if (k) { held[k] = true; e.preventDefault(); return; }
    if ((e.key === 'Enter' || e.key === ' ' || e.code === 'KeyE') && !e.repeat && !live.queue.length && (live.door || live.at)) { e.preventDefault(); if (!live.at) live.target = live.door; arrive(); }
  });
  document.addEventListener('keyup', e => { const k = KEY[e.code]; if (k) held[k] = false; });
  window.addEventListener('blur', () => { for (const k in held) held[k] = false; });
  function keyWalk(m, dt) {
    const kx = (held.right ? 1 : 0) - (held.left ? 1 : 0), ky = (held.down ? 1 : 0) - (held.up ? 1 : 0);
    if (!kx && !ky) { if (m.byKeys) { m.byKeys = false; stopped(m); } return; }
    if (!cityKeys()) return;
    // a direction on the screen as a direction on the map, one square long
    let dx = (kx / TW + ky / TH) / 2, dy = (ky / TH - kx / TW) / 2;
    const L = Math.hypot(dx, dy), v = WALK * hurry * TT.shop.speed(m.profile) * dt;
    dx = dx / L * v; dy = dy / L * v;
    if (m.queue.length || m.target || m.dest) { m.queue = []; m.target = null; m.dest = null; }
    if (m.at) { m.at = null; mark(); }
    const n = city.slide(m.me.x, m.me.y, dx, dy);
    const moved = Math.hypot(n.x - m.me.x, n.y - m.me.y);
    m.me.x = n.x; m.me.y = n.y; m.me.dir = screenDir(kx, ky);
    if (moved > 0) m.me.walk += moved * 3.2 * 1.6;
    m.byKeys = true; m.follow = true;
    const door = city.doorAt(m.me.x, m.me.y);
    if (door !== m.door) { m.door = door; mark(); }
  }

  // ---- one picture of the map ---------------------------------------------------------------------------
  const STATE = { new: 'Vụ án mới', going: 'Đang điều tra', done: 'Đã phá án', locked: 'Chưa mở', none: '', own: '' };
  // A name board like a wooden sign.
  function label(c, x, y, name, state, col, here) {
    c.font = '800 14.5px ' + FONT;
    const w = Math.max(c.measureText(name).width, state ? state.length * 6.6 : 0) + 22, h = state ? 37 : 24;
    rr(c, x - w / 2, y - h + 2, w, h, 8, 'rgba(0,0,0,.25)');
    rr(c, x - w / 2, y - h, w, h, 8, here ? '#a8641a' : '#6b4423', here ? '#ffd24d' : '#3d2513', 2);
    text(c, name, x, y - h + 12.5, 14.5, '#fff6e0');
    if (state) text(c, state, x, y - 10, 12, col);
    return { w, h };
  }

  function draw(m, t) {
    const c = m.canvas.getContext('2d'), z = zoom;
    const ox = Math.round(VW / 2 - m.cam.x * z), oy = Math.round(VH / 2 - m.cam.y * z);
    const X = v => v * z + ox, Y = v => v * z + oy;                          // from the flat map to the screen
    const v0x = -ox / z, v0y = -oy / z, v1x = (VW - ox) / z, v1y = (VH - oy) / z;
    const seen = (x0, y0, x1, y1) => x1 > v0x && x0 < v1x && y1 > v0y && y0 < v1y;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.imageSmoothingQuality = 'low';                       // plain scaling: the map must stay smooth on a slow computer
    c.fillStyle = FOREST; c.fillRect(0, 0, VW, VH);
    const list = [], shown0 = [];
    m.hits = []; m.view = { ox, oy, z };
    // the part of the flat map that is on the screen
    const corners = [[v0x, v0y], [v1x, v0y], [v0x, v1y], [v1x, v1y]].map(([sx, sy]) => [(sx / TW + sy / TH) / 2, (sy / TH - sx / TW) / 2]);
    const view = { x0: Math.min(...corners.map(p => p[0])), x1: Math.max(...corners.map(p => p[0])), y0: Math.min(...corners.map(p => p[1])), y1: Math.max(...corners.map(p => p[1])) };
    const far = z < FAR;                                   // from very far: only the places, no houses, trees, cars or people
    for (const s of staticsIn(m.fixed, view)) {
      if (far && !s.it.of) continue;
      const k = s.it.k === 'wheel0' ? 'wheel' + (Math.floor(t / 170) % 4) : s.it.k, a = TT.cityArt[k];
      const x0 = s.it.flip ? s.at.x - (a.pw - a.ax) : s.at.x - a.ax, y0 = s.at.y - a.ay;
      if (!seen(x0 - 40, y0, x0 + a.pw + 90, y0 + a.ph + 30)) continue;      // a little wider: its shadow may show
      shown0.push(s);
      list.push({ key: s.key, draw: () => stamp(c, k, s.at.x, s.at.y, s.it.flip) });
      if (s.it.of) {                                       // a little inside the picture; from far away never less than 12 px
        const ins = Math.min(5, a.pw * z * 0.08), cx = X(x0 + a.pw / 2), cy = Y(y0 + a.ph / 2);
        const hw = Math.max(6, a.pw * z / 2 - ins), hh = Math.max(6, a.ph * z / 2 - ins);
        m.hits.push({ id: s.it.of, key: s.key, x0: cx - hw, y0: cy - hh, x1: cx + hw, y1: cy + hh });
      }
    }
    G = G || shapes();
    ground(c, ox, oy, z, t, shown0, view);
    c.setTransform(z, 0, 0, z, ox, oy);
    // the plot of the place under the mouse, and of the place the detective is walking to, lights up
    for (const id of [m.hover, m.target]) if (id) {
      const p = city.places[id], q = [iso(p.x, p.y), iso(p.x + p.w, p.y), iso(p.x + p.w, p.y + p.d), iso(p.x, p.y + p.d)];
      poly(c, q.flatMap(v => [v.x, v.y]), 'rgba(255,255,255,.45)', '#fff', 3 / z);
    }
    for (const v of far ? [] : m.cars) {
      const p = where(v), q = iso(p.x, p.y), al = shown(v);
      if (al <= 0 || !seen(q.x - 70, q.y - 80, q.x + 70, q.y + 40)) continue;
      const across = Math.abs(p.ux) >= Math.abs(p.uy), k = v.kind + ((across ? p.ux : p.uy) > 0 ? '_a' : '_b');
      list.push({ key: depth(p.x, p.y), draw: () => { c.globalAlpha = al; stamp(c, k, q.x, q.y, !across); c.globalAlpha = 1; } });
    }
    for (const w of far ? [] : m.people) {
      const p = walkerAt(w), q = iso(p.x, p.y);
      if (!seen(q.x - 30, q.y - 70, q.x + 30, q.y + 10)) continue;
      list.push({ key: depth(p.x, p.y), draw: () => person(c, w.look, q.x, q.y, p.dir, w.walk, t, PERSON * 0.95) });
    }
    // the detective: as big as the other people of the town; a ring round the feet and an arrow over the head
    // (the same size on the screen whatever the zoom) find them at once
    const me = iso(m.me.x, m.me.y), moving = m.queue.length || m.byKeys;
    list.push({ key: depth(m.me.x, m.me.y) + 0.005, draw: () => {
      ell(c, me.x, me.y, 15 / z, 7.5 / z, 'rgba(255,210,77,.35)', '#ffd24d', 2.5 / z);
      c.save(); c.translate(me.x, me.y); c.scale(PERSON, PERSON);
      (TT.wear.city || A.char)(c, m.look, 0, 0, m.me.dir, moving ? m.me.walk : 0, t);
      c.restore();
    } });
    list.sort((a, b) => a.key - b.key).forEach(o => o.draw());
    if (m.queue.length) { const q = m.queue[m.queue.length - 1], s = iso(q.x, q.y), k = 1 + Math.sin(t / 160) * 0.12; ell(c, s.x, s.y, 18 * k, 9 * k, null, 'rgba(255,255,255,.95)', 3 / z); }
    c.setTransform(1, 0, 0, 1, 0, 0);
    // a small arrow over the detective, so the eye finds them at once
    const mx = X(me.x), my = Y(me.y) - 46 * z - 18 + Math.sin(t / 250) * 3;
    poly(c, [mx - 9, my, mx + 9, my, mx, my + 13], '#ffd24d', '#7a4a00', 2);

    // the names of the streets on blue plates (far away: only the big streets); never two plates on top of each other
    {
      const taken = [];
      c.font = '700 12px ' + FONT;
      for (const sg of signs) {
        if (z < 0.5 && sg.k !== 'big') continue;
        if (sg.x < view.x0 - 2 || sg.x > view.x1 + 2 || sg.y < view.y0 - 2 || sg.y > view.y1 + 2) continue;
        const q = iso(sg.x, sg.y), x = X(q.x), y = Y(q.y);
        if (x < -80 || x > VW + 80 || y < 60 || y > VH - 66 || (x < MINI.x + MINI.w + 60 && y > MINI.y - 16)) continue;   // not under the bars
        const w = c.measureText(sg.n).width + 14, box = [x - w / 2 - 6, y - 14, x + w / 2 + 6, y + 12];
        if (taken.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) continue;
        if (taken.some(b => b.n === sg.n && Math.hypot(b.x - x, b.y - y) < 360)) continue;   // the same name not too often
        box.n = sg.n; box.x = x; box.y = y;
        taken.push(box);
        rr(c, x - w / 2, y - 11, w, 20, 4, 'rgba(29,86,166,.92)', '#fff', 1.5);
        text(c, sg.n, x, y - 0.5, 12, '#fff', false);
      }
    }
    // names over the places; a jumping mark where a new case waits
    m.chips = [];
    // the places that matter now first; a name that would cover another one already written is left out
    const rank = id => (m.at === id ? 0 : m.target === id ? 1 : m.states[id] === 'new' ? 2 : m.states[id] === 'going' ? 3 : 4);
    const names = [];
    for (const id of Object.keys(city.places).sort((a, b) => rank(a) - rank(b))) {
      const p = city.places[id], a = TT.cityArt[p.kind], back = iso(p.x, p.y), mid = iso(p.x + p.w / 2, p.y + p.d / 2);
      const x = X(mid.x), y = Math.min(Y(back.y - a.ay) + 14, Y(mid.y) - 40), st = m.states[id], here = m.at === id;
      const state = here ? 'Em đang ở đây' : STATE[st], col = here ? '#ffe9b0' : st === 'new' ? '#ffc94d' : st === 'going' ? '#9fe0b8' : '#cfd6e6';
      const on = x > 70 && x < VW - 70 && y > 96 && y < VH - 70;
      const tag = !on && (st === 'new' || st === 'going' || m.target === id);
      let free = true;
      if (!tag) {
        c.font = '800 15px ' + FONT;
        const w = c.measureText(p.nameVi).width + 24, box = [x - w / 2, y - (state ? 42 : 28), x + w / 2, y + 2];
        free = !names.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]);
        if (free || rank(id) < 4) names.push(box);
      }
      if (!tag && (free || rank(id) < 4) && x > -90 && x < VW + 90 && y > 0 && y < VH + 40) {
        const { w: lw, h } = label(c, x, y, p.nameVi, state, col, here);
        m.chips.push({ id, x0: x - lw / 2 - 4, y0: y - h - 4 - (st === 'new' || st === 'going' ? 40 : 0), x1: x + lw / 2 + 4, y1: y + 4 });   // a click on the board is a click on the place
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
    // the map data is OpenStreetMap's, and says so
    c.font = '600 11px ' + FONT;
    const credit = 'Bản đồ phố: © OpenStreetMap contributors', cw = c.measureText(credit).width + 12;
    rr(c, VW - cw - 8, 54, cw, 18, 5, 'rgba(19,26,43,.6)');
    text(c, credit, VW - 14, 63.5, 11, '#e9eef8', false, 'right');
  }
  // The whole town in a corner: where the detective is, where the cases are, what the screen shows.
  const MINI = { x: 12, y: VH - 12 - 116, w: 216, h: 116 };
  {                                                       // the whole town fills the little map
    const pts = map.region.map(([x, y]) => iso(x, y)), xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    MINI.k = Math.min((MINI.w - 16) / (x1 - x0), (MINI.h - 16) / (y1 - y0));
    MINI.ox = MINI.x + MINI.w / 2 - (x0 + x1) / 2 * MINI.k; MINI.oy = MINI.y + MINI.h / 2 - (y0 + y1) / 2 * MINI.k;
  }
  function miniBack() {
    G = G || shapes();
    const pic = document.createElement('canvas');
    pic.width = MINI.w; pic.height = MINI.h;
    const c = pic.getContext('2d'), k = MINI.k;
    rr(c, 0, 0, MINI.w, MINI.h, 10, '#2c6a40', '#f0a820', 2);
    c.save(); rr(c, 2, 2, MINI.w - 4, MINI.h - 4, 8, null); c.clip();
    c.setTransform(TW * k, TH * k, -TW * k, TH * k, MINI.ox - MINI.x, MINI.oy - MINI.y);
    c.fillStyle = '#7cc76c'; c.fill(G.region);
    c.fillStyle = '#5aa850'; c.fill(G.parks);
    c.fillStyle = '#4fa9de'; c.fill(G.water);
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = '#e8e2d2'; c.lineWidth = 2.4; c.stroke(G.all.mid); c.lineWidth = 1.6; c.stroke(G.all.lane);
    c.strokeStyle = '#fff3c4'; c.lineWidth = 5; c.stroke(G.all.big);
    c.strokeStyle = '#6b4a2e'; c.lineWidth = 1; c.stroke(G.rail);
    c.restore();
    return pic;
  }
  const miniAt = (x, y) => { const p = iso(x, y); return { x: MINI.ox + p.x * MINI.k, y: MINI.oy + p.y * MINI.k }; };
  function minimap(c, m) {
    c.drawImage(m.mini, MINI.x, MINI.y);
    for (const id in city.places) {
      const p = city.places[id], q = miniAt(p.x + p.w / 2, p.y + p.d / 2), st = m.states[id];
      circle(c, q.x, q.y, st === 'new' || st === 'going' ? 4.5 : 2.2, st === 'new' ? '#ff5a4d' : st === 'going' ? '#35c27a' : st === 'done' ? '#ffd24d' : '#fff', 'rgba(0,0,0,.5)', 1);
    }
    const me = miniAt(m.me.x, m.me.y);
    poly(c, [me.x, me.y, me.x - 5, me.y - 9, me.x + 5, me.y - 9], '#e23b2e', '#fff', 1.2); circle(c, me.x, me.y - 10, 5, '#e23b2e', '#fff', 1.2);
    const k = MINI.k, vw = VW / zoom * k, vh = VH / zoom * k;
    c.save(); c.beginPath(); c.rect(MINI.x + 2, MINI.y + 2, MINI.w - 4, MINI.h - 4); c.clip();
    c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.strokeRect(MINI.ox + m.cam.x * k - vw / 2, MINI.oy + m.cam.y * k - vh / 2, vw, vh);
    c.restore();
    // north is up, as on every map
    const nx = MINI.x + MINI.w - 18, ny = MINI.y + 20;
    poly(c, [nx, ny - 11, nx - 6, ny + 4, nx + 6, ny + 4], '#fff', '#2b2118', 1.5);
    text(c, 'B', nx, ny + 12, 11, '#fff');
  }
  function frame(t) {
    const m = live;
    if (!m || !m.canvas.isConnected) { live = null; return; }      // another page took the screen: the map stops by itself
    requestAnimationFrame(frame);
    const dt = Math.min((t - (m.last || t)) / 1000, 0.1);
    m.last = t;
    const moving = m.queue.length > 0 && !m.panel && !ui.keyBusy();   // the detective waits while a list or a card (Settings…) is open
    if (moving) step(m, dt);
    if (!m.panel && !ui.keyBusy()) keyWalk(m, dt);
    if (m.note && performance.now() > m.note.until) { m.note = null; mark(); }
    if ((moving || m.byKeys) && Math.floor(m.me.walk / Math.PI) !== m.foot) { m.foot = Math.floor(m.me.walk / Math.PI); if (!TT.wear.now.ride) TT.audio.step(); }
    moveTraffic(m.cars, dt, m.me);
    moveWalkers(m.people, dt);
    if (m.follow) { const g = iso(m.me.x, m.me.y), k = Math.min(1, dt * 5); m.cam.x += (g.x - m.cam.x) * k; m.cam.y += (g.y - 40 - m.cam.y) * k; }
    clamp(m);
    draw(m, t);
  }
  // The middle of the screen stays over the town.
  function clamp(m) {
    const pad = Math.min(360 / zoom, 900);
    m.cam.x = Math.max(-H * TW + pad, Math.min(W * TW - pad, m.cam.x));
    m.cam.y = Math.max(200 / zoom, Math.min((W + H) * TH - 200 / zoom, m.cam.y));
  }
  function setZoom(i) {
    const now = ZOOMS.indexOf(zoom), next = Math.max(0, Math.min(ZOOMS.length - 1, i));
    if (next === now) return;
    zoom = ZOOMS[next];
    store.setSetting('cityZoom3', next);
    if (live) { clamp(live); live.root.querySelector('#city-zoom-out').disabled = next === 0; live.root.querySelector('#city-zoom-in').disabled = next === ZOOMS.length - 1; }
  }
  function fullScreen() {
    try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => ui.toast && ui.toast('Trình duyệt không cho mở toàn màn hình. Hãy bấm phím F11.')); }
    catch (e) { /* an old browser: F11 still works */ }
  }

  // ---- the mouse ------------------------------------------------------------------------------------------
  function pointer(m) {
    const cv = m.canvas;
    const at = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * VW, y: (e.clientY - r.top) / r.height * VH }; };
    const inside = (b, p) => p.x >= b.x0 && p.x <= b.x1 && p.y >= b.y0 && p.y <= b.y1;
    const inMini = p => p.x >= MINI.x && p.x <= MINI.x + MINI.w && p.y >= MINI.y && p.y <= MINI.y + MINI.h;
    const placeAt = p => { const chip = m.chips.find(b => inside(b, p)); if (chip) return chip.id; let best = null;
      // the picture in front; from very far, where the pictures are tiny and overlap, the one nearest the click
      const near = b => -Math.hypot((b.x0 + b.x1) / 2 - p.x, (b.y0 + b.y1) / 2 - p.y), score = b => (zoom < FAR ? near(b) : b.key);
      for (const b of m.hits) if (inside(b, p) && (!best || score(b) > score(best))) best = b;
      return best ? best.id : null; };
    const look = p => { m.follow = false; m.cam.x = (p.x - MINI.ox) / MINI.k; m.cam.y = (p.y - MINI.oy) / MINI.k; clamp(m); };
    let down = null, dragged = false;
    cv.addEventListener('pointerdown', e => { down = at(e); dragged = false; down.mini = inMini(down); if (down.mini) look(down); cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => {
      const p = at(e);
      if (!down) { m.hover = inMini(p) ? null : placeAt(p); cv.style.cursor = m.hover || inMini(p) ? 'pointer' : 'grab'; return; }
      if (down.mini) return look(p);
      if (!dragged && Math.hypot(p.x - down.x, p.y - down.y) < 7) return;
      if (!dragged) { dragged = true; down = Object.assign(p, { mini: false }); m.follow = false; cv.style.cursor = 'grabbing'; return; }
      m.cam.x -= (p.x - down.x) / zoom; m.cam.y -= (p.y - down.y) / zoom; clamp(m);
      down = Object.assign(p, { mini: false });
    });
    const up = e => {
      const p = at(e), was = down;
      down = null; cv.style.cursor = 'grab';
      if (!was || dragged || was.mini || m.panel) return;
      const id = placeAt(p);
      if (id) return goTo(id);
      // anywhere else on the map: walk to that point (from the screen back to the flat map)
      const v = m.view, wx = (p.x - v.ox) / v.z, wy = (p.y - v.oy) / v.z;
      goPoint({ x: (wx / TW + wy / TH) / 2, y: (wy / TH - wx / TW) / 2 });
    };
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', () => { down = null; });
    cv.addEventListener('pointerleave', () => { m.hover = null; });
    cv.addEventListener('wheel', e => { e.preventDefault(); setZoom(ZOOMS.indexOf(zoom) + (e.deltaY < 0 ? 1 : -1)); }, { passive: false });
  }

  // ---- what the page shows around the map ---------------------------------------------------------------
  // The state of a place: the most urgent state among its cases.
  function placeState(profile, id) {
    if (id === 'home' || id === 'shop') return 'own';
    const states = city.casesAt(id).map(C => city.status(profile, C));
    return ['going', 'new', 'done', 'locked'].find(s => states.includes(s)) || 'none';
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
    if (m.note) return m.note.msg;
    if (m.target) return 'Đang đi tới ' + city.places[m.target].nameVi + '…';
    if (m.dest) return 'Đang đi…';
    if (!m.at && m.door) return '🚪 Bạn đang đứng trước ' + city.places[m.door].nameVi + '. Bấm Enter (hoặc bấm vào ngôi nhà) để vào.';
    const go = city.next(m.profile), going = go && city.status(m.profile, go) === 'going' ? go : null, fresh = going ? null : go;
    if (going) return '🔎 Bạn đang điều tra dở vụ “' + going.title + '” ở ' + city.places[going.place].nameVi + '. Bấm vào đó để điều tra tiếp.';
    const unread = TT.story.fresh(m.profile), home = unread ? ' 📌 Ở nhà có ' + unread + ' điều mới trên Bảng điều tra và báo.' : '';
    if (fresh && fresh.addon) return '❗ Bác Nga có vụ mới trong Tủ vụ án ở ' + city.places[fresh.place].nameVi + '! Bấm vào nơi đó, thám tử sẽ tự đi tới.' + home;
    if (fresh) return '❗ Có ' + (fresh.side ? 'chuyện nhỏ' : 'vụ án') + ' mới ở ' + city.places[fresh.place].nameVi + '! Bấm vào nơi đó, thám tử sẽ tự đi tới.' + home;
    return '🎉 Bạn đã phá hết các vụ án hiện có. Vụ án mới sẽ sớm xuất hiện trong thành phố!' + home;
  }

  const sizeVi = C => (C.side ? 'Không bắt buộc, được thêm sao' : C.size === 'big' ? 'Vụ lớn' : 'Vụ ngắn') + ' · khoảng ' + C.minutes + ' phút';
  function caseRow(m, C) {
    const s = city.status(m.profile, C), S = TT.state.repair(m.profile.cases[C.id], C);
    const need = C.needs || 0;
    const wait = city.before(m.profile, C).concat(TT.story.waits(m.profile, C));
    const state = s === 'locked' ? (wait.length ? '🔒 Hãy phá vụ “' + wait[0].title + '” (' + city.unitLabel(wait[0]) + ') trước, rồi vụ này (' + city.unitLabel(C) + ') sẽ mở. Các vụ án mở lần lượt theo bài học.' : '🔒 Hãy phá ' + need + ' vụ án ngắn trước, rồi vụ lớn này sẽ mở.')
      : s === 'done' ? '✔ Đã phá án · ⭐ ' + TT.state.caseStars(S) + ' · ' + TT.state.rank(S, C).title
      : s === 'going' ? '🔎 Đang điều tra: chương ' + S.chapter + '/' + C.chapters.length + ' · ⭐ ' + S.stars + ' · ' + TT.util.fmtTime(S.time)
      : '❗ Vụ án mới · chưa bắt đầu';
    const again = async () => {
      const best = m.profile.best[C.id] || 0;
      if (await ui.confirm('Chơi lại từ đầu?', 'Tiến độ hiện tại của vụ án này sẽ bị xoá. Sao trong ví không mất; khi chơi lại, bạn chỉ được thêm sao nếu vượt số sao cao nhất cũ (' + best + ' ⭐).', 'Chơi lại', 'Thôi')) { m.closePanel(); m.go.replay(C.id); }
    };
    return el('div', { class: 'case-row ' + s, 'data-case': C.id, 'data-status': s },
      el('div', { class: 'case-pic', html: A.clue(C.cover) }),
      el('div', { class: 'case-text' },
        el('div', { class: 'case-meta' }, city.label(C) + ' · ' + city.unitLabel(C) + ' · ' + sizeVi(C),
          C.addon && s === 'new' ? el('span', { class: 'tag-new', 'data-fresh': C.id }, 'MỚI') : null,
          city.warn(C) ? el('span', { class: 'tag-injury', 'data-injury': C.id, title: 'Trong vụ này có người bị thương nặng (không ai chết, không có cảnh máu). Bố mẹ có thể đọc trước hoặc chơi thử trước con.' }, city.warn(C)) : null,
          C.tuDieuTra ? el('span', { class: 'tag-tudieutra', 'data-tudieutra': C.id, title: 'Vụ đã viết lại theo cách chơi mới: con tự tìm, tự suy ra. Chơi theo mức độ điều tra bố mẹ chọn trong Cài đặt.' }, 'Kiểu mới: tự điều tra') : null),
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
      const notes = TT.story.board(m.profile).threads.reduce((n, t) => n + t.notes.filter(x => x.fresh).length, 0), news = TT.story.papers(m.profile).filter(x => x.fresh).length;
      const badge = n => (n ? el('span', { class: 'badge-new' }, n + ' mới') : null);
      for (const cid in m.profile.cases) { const C = TT.cases[cid], S = C && TT.state.repair(m.profile.cases[cid], C); if (S) for (const w in S.vocab) words.add(cid + ':' + w); }
      body = el('div', { class: 'place-note' },
        el('p', {}, 'Đây là nhà của thám tử ' + m.profile.name + '. Bạn đang là “' + city.rank(m.profile.earned).title + '”.'),
        el('div', { class: 'home-stats' }, el('div', {}, el('b', {}, '⭐ ' + m.profile.earned), 'sao thành tích'), el('div', {}, el('b', {}, '👛 ' + m.profile.wallet), 'sao trong ví'), el('div', {}, el('b', {}, solved), 'vụ án đã phá'), el('div', {}, el('b', {}, words.size), 'từ đã gặp')),
        el('div', { class: 'home-doors' },
          el('button', { class: 'btn', id: 'home-board', onclick: async () => { close(); await ui.story.board(m.profile); mark(); panel('home'); } }, '📌 Bảng điều tra', badge(notes)),
          el('button', { class: 'btn', id: 'home-news', onclick: async () => { close(); await ui.story.papers(m.profile); mark(); panel('home'); } }, '📰 ' + TT.season.paper, badge(news)),
          el('button', { class: 'btn', id: 'home-wardrobe', onclick: async () => { close(); await ui.shop.open(m.profile, { mode: 'wardrobe', host: m.root }); mark(); panel('home'); } }, '👕 Tủ đồ')),
        el('p', { class: 'muted' }, 'Bảng điều tra ghi lại những chuyện còn bỏ ngỏ qua từng vụ án. Trước khi chép bản game mới vào máy, hãy bấm “Xuất tệp lưu” ở màn hình chính để giữ tiến độ cho chắc.'),
        el('p', { class: 'muted' }, 'Sắp mở ở bản tới: bàn “Luyện từ” để kiếm thêm sao và kệ huy hiệu.'));
    } else if (id === 'shop') {
      body = el('div', { class: 'place-note' }, el('p', {}, 'Cửa hàng đã mở! Đổi sao trong ví lấy mũ, kính, khăn, áo choàng, áo màu và cả ván trượt, xe scooter, xe đạp để đi khắp thành phố nhanh hơn. Mỗi món là một từ tiếng Anh.'),
        el('p', {}, 'Ví của bạn đang có ', el('b', {}, '👛 ' + m.profile.wallet + ' sao'), '. Sao thành tích không bao giờ bị trừ.'),
        el('div', { class: 'home-doors' }, el('button', { class: 'btn primary', id: 'shop-enter', onclick: async () => { close(); await ui.shop.open(m.profile, { mode: 'shop', host: m.root }); mark(); panel('shop'); } }, '🛍 Vào cửa hàng')));
    } else if (!list.length) {
      body = el('div', { class: 'place-note' }, el('p', {}, 'Ở đây chưa có vụ án nào. Thành phố còn nhiều bí ẩn: vụ án mới sẽ sớm xuất hiện ở ' + p.nameVi + '!'));
    } else {
      // Mrs. Nga's case cabinet: the add-ons of this place under their own heading, after its other cases.
      const own = list.filter(C => !C.addon), addons = list.filter(C => C.addon), cab = city.cabinet(m.profile);
      body = el('div', { class: 'case-rows' }, own.map(C => caseRow(m, C)),
        addons.length ? el('div', { class: 'cabinet', id: 'cabinet' },
          el('div', { class: 'cabinet-head' }, el('h3', {}, '🗄 Tủ vụ án của bác Nga'),
            el('span', { class: 'cabinet-count' }, 'Đã phá ' + cab.done + '/' + cab.total)),
          el('p', { class: 'muted' }, 'Vụ bổ sung: không bắt buộc, chơi lúc nào cũng được, phá được thì có sao như vụ thường. Mỗi vụ ôn lại những bài con đã học.'),
          addons.map(C => caseRow(m, C))) : null);
    }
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
      el('div', { class: 'city-tip', id: 'city-tip' }),
      el('div', { class: 'city-help' }, '⌨ Phím mũi tên hoặc W A S D: đi lại · 🖱 Bấm vào đường: đi tới đó · Bấm vào nhà hoặc Enter: vào trong'),
      el('div', { class: 'city-zoom' },
        el('button', { class: 'btn', id: 'city-zoom-out', title: 'Thu nhỏ: nhìn được nhiều phố hơn', onclick: e => { e.currentTarget.blur(); setZoom(ZOOMS.indexOf(zoom) - 1); } }, '−'),
        el('button', { class: 'btn', id: 'city-zoom-in', title: 'Phóng to: nhìn gần hơn', onclick: e => { e.currentTarget.blur(); setZoom(ZOOMS.indexOf(zoom) + 1); } }, '+'),
        el('button', { class: 'btn', id: 'city-full', title: 'Toàn màn hình', onclick: e => { e.currentTarget.blur(); fullScreen(); } }, '⛶')));
    s.appendChild(root);
    for (const k in TT.cityArt) pic(k);
    const saved = store.setting('cityZoom3');
    if (Number.isInteger(saved) && ZOOMS[saved]) zoom = ZOOMS[saved];
    // a detective who stopped in the middle of a street starts there again
    const free = profile.pos && city.walkable(profile.pos.x, profile.pos.y) ? profile.pos : null;
    const start = free || city.places[at].stand, cam = iso(start.x, start.y);
    const first = !live;
    G = G || shapes();
    live = { profile, go, canvas, root, look, at: free ? null : at, target: null, dest: null, door: free ? city.doorAt(free.x, free.y) : null, queue: [], panel: null, hover: null, follow: true, states: {}, hits: [], chips: [],
      me: { x: start.x, y: start.y, dir: 'down', walk: 0 }, cam: { x: cam.x, y: cam.y - 40 }, foot: 0, cars: traffic(), people: walkers(), fixed: statics(), mini: miniBack(), last: 0,
      view: { ox: 0, oy: 0, z: zoom }, pace: 0, byKeys: false, note: null };
    pointer(live);
    mark();
    root.querySelector('#city-zoom-out').disabled = zoom === ZOOMS[0]; root.querySelector('#city-zoom-in').disabled = zoom === ZOOMS[ZOOMS.length - 1];
    if (first) requestAnimationFrame(frame);
  }

  ui.city = {
    open,
    // For the end-to-end test.
    test: {
      at: () => (live ? live.at : null), walking: () => !!(live && live.queue.length), pos: () => (live ? { x: live.me.x, y: live.me.y } : null),
      traffic: () => (live ? live.cars.map(v => v.pos) : []), zoom: () => zoom, state: id => (live ? live.states[id] : null), hurry: k => { hurry = k; },
      // where a place is on the stage right now (null when it is off the screen)
      screenOf(id) { const b = live && live.hits.filter(h => h.id === id).sort((p, q) => q.key - p.key)[0]; return b ? { x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2 } : null; },
      pictures: () => Object.keys(TT.cityArt).filter(k => pic(k)).length,
      pace: () => (live ? live.pace : 0), door: () => (live ? live.door : null),
      chips: () => (live ? live.chips.map(b => ({ ...b })) : []), setZoom: i => setZoom(i),
      // where a point of the map is on the stage right now
      screenAt(x, y) { const v = live.view, q = iso(x, y); return { x: q.x * v.z + v.ox, y: q.y * v.z + v.oy }; },
    },
  };
})();
