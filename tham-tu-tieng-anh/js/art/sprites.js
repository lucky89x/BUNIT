// Everything drawn on the game canvas: floors, walls, doors, furniture, walking people.
// All art is code; there are no image files. To use pictures later, replace the bodies of prop() and char().
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};

(function () {
  const A = TT.art;
  const FONT = '"Segoe UI", Tahoma, "Helvetica Neue", Arial, sans-serif';

  // ---- small drawing helpers ----------------------------------------------------------------------
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const f = v => Math.max(0, Math.min(255, Math.round(v + amt * 255)));
    return 'rgb(' + f(n >> 16) + ',' + f((n >> 8) & 255) + ',' + f(n & 255) + ')';
  }
  function rr(c, x, y, w, h, r, fill, stroke) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
  }
  function circle(c, x, y, r, fill, stroke) {
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = 2; c.stroke(); }
  }
  function ell(c, x, y, rx, ry, fill) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fillStyle = fill; c.fill(); }
  function line(c, pts, stroke, w) {
    c.beginPath(); c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.strokeStyle = stroke; c.lineWidth = w || 2; c.lineCap = 'round'; c.stroke();
  }
  function text(c, s, x, y, size, fill, align, bold) {
    c.font = (bold ? '700 ' : '600 ') + size + 'px ' + FONT;
    c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillStyle = fill; c.fillText(s, x, y);
  }
  // Repeatable pseudo-random numbers so floors look the same every frame.
  function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

  // A piece of furniture seen slightly from above: a top surface lifted by z over its footprint, and a front face.
  function block(c, x, y, w, h, z, top, front, r) {
    ell(c, x + w / 2, y + h - 2, w / 2 + 2, 7, 'rgba(0,0,0,.18)');
    rr(c, x, y - z + h * 0.45, w, h * 0.55 + z, r || 5, front);
    rr(c, x, y - z, w, h, r || 5, top, 'rgba(0,0,0,.28)');
  }

  // ---- room: floor and walls ----------------------------------------------------------------------
  const FLOORS = {
    wood(c, T) {
      c.fillStyle = '#cfa26b'; c.fillRect(T, T, 18 * T, 7 * T);
      const r = rng(7);
      for (let y = T; y < 8 * T; y += 32) {
        line(c, [T, y, 19 * T, y], 'rgba(90,55,20,.25)', 2);
        for (let x = T + r() * 160; x < 19 * T; x += 120 + r() * 120) line(c, [x, y, x, y + 32], 'rgba(90,55,20,.2)', 2);
      }
    },
    tile(c, T) {
      for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
        c.fillStyle = (i + j) % 2 ? '#ece7dc' : '#e2dccf'; c.fillRect(i * T, j * T, T, T);
      }
    },
    carpet(c, T) {
      c.fillStyle = '#a8474a'; c.fillRect(T, T, 18 * T, 7 * T);
      for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) circle(c, i * T + 32, j * T + 32, 3, 'rgba(255,220,160,.35)');
    },
    grass(c, T) {
      c.fillStyle = '#86c46d'; c.fillRect(T, T, 18 * T, 7 * T);
      const r = rng(3);
      for (let i = 0; i < 260; i++) {
        const x = T + r() * 18 * T, y = T + r() * 7 * T;
        line(c, [x, y, x + 3, y - 7], 'rgba(40,110,40,.45)', 2);
      }
    },
    court(c, T) {
      c.fillStyle = '#dcae6a'; c.fillRect(T, T, 18 * T, 7 * T);
      for (let y = T; y < 8 * T; y += 24) line(c, [T, y, 19 * T, y], 'rgba(120,70,20,.15)', 1);
      c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 4;
      c.strokeRect(T + 40, T + 40, 18 * T - 80, 7 * T - 80);
      line(c, [10 * T, T + 40, 10 * T, 8 * T - 40], 'rgba(255,255,255,.85)', 4);
      circle(c, 10 * T, 4.5 * T, 70, null, 'rgba(255,255,255,.85)');
    },
    concrete(c, T) {
      c.fillStyle = '#cfcdc6'; c.fillRect(T, T, 18 * T, 7 * T);
      const r = rng(11);
      for (let i = 0; i < 300; i++) circle(c, T + r() * 18 * T, T + r() * 7 * T, 1.5, 'rgba(0,0,0,.08)');
    },
  };

  A.room = function (c, room, T) {
    const W = 20 * T, H = 9 * T;
    FLOORS[room.floor](c, T);
    if (room.outdoor) {
      // The school building along the top, hedges on the other three sides.
      c.fillStyle = '#e7d6b6'; c.fillRect(0, 0, W, T);
      c.fillStyle = '#b5553f'; c.fillRect(0, 0, W, 12);
      c.fillStyle = '#c9b792'; c.fillRect(0, T - 10, W, 10);
      for (let x = 40; x < W - 60; x += 150) if (!room.doors.some(d => d.y === 0 && Math.abs(d.x * T + 32 - (x + 40)) < 110)) {
        rr(c, x, 18, 80, 30, 4, '#9fd0ea', '#7a6a55'); line(c, [x + 40, 18, x + 40, 48], '#7a6a55', 2);
      }
      c.fillStyle = '#3f8a45';
      c.fillRect(0, T, T, H - T); c.fillRect(W - T, T, T, H - T); c.fillRect(0, H - T, W, T);
      const r = rng(5);
      for (let i = 0; i < 150; i++) {
        const side = i % 3, x = side === 0 ? r() * T : side === 1 ? W - T + r() * T : r() * W, y = side === 2 ? H - T + r() * T : T + r() * (H - T);
        circle(c, x, y, 9 + r() * 7, i % 2 ? '#4f9f52' : '#35783b');
      }
    } else {
      const dark = shade(room.wall, -0.32);
      c.fillStyle = room.wall; c.fillRect(0, 0, W, T);
      c.fillStyle = dark;
      c.fillRect(0, 0, W, 9); c.fillRect(0, T, T, H - T); c.fillRect(W - T, T, T, H - T); c.fillRect(0, H - T, W, T);
      c.fillStyle = shade(room.wall, -0.14); c.fillRect(T, T - 9, W - 2 * T, 9);
      c.fillStyle = shade(room.wall, -0.2);
      c.fillRect(T - 7, T, 7, H - 2 * T); c.fillRect(W - T, T, 7, H - 2 * T); c.fillRect(T - 7, H - T, W - 2 * T + 14, 7);
      // soft shadow under the top wall
      const g = c.createLinearGradient(0, T, 0, T + 26);
      g.addColorStop(0, 'rgba(0,0,0,.2)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.fillRect(T, T, W - 2 * T, 26);
    }
    for (const d of room.doors) {
      const x = d.x * T, y = d.y * T;
      if (d.y === 0) {
        rr(c, x + 2, 6, T - 4, T - 6, 6, '#6b4a2f');
        rr(c, x + 8, 12, T - 16, T - 12, 4, '#2a2019');
        rr(c, x + 8, 12, 16, T - 12, 3, '#8a623f');
        circle(c, x + 19, 40, 3, '#e7c36a');
      } else if (d.y === 8) {
        c.fillStyle = room.outdoor ? '#cfc5ae' : '#c9b48f'; c.fillRect(x + 2, y, T - 4, T);
        c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x + 2, y + T - 14, T - 4, 14);
      } else {
        c.fillStyle = room.outdoor ? '#cfc5ae' : '#c9b48f'; c.fillRect(x, y + 2, T, T - 4);
        c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(d.x === 0 ? x : x + T - 14, y + 2, 14, T - 4);
      }
    }
  };

  // Door signs and bobbing arrows, drawn over everything else.
  A.doors = function (c, room, T, time) {
    const bob = Math.sin(time / 260) * 4;
    for (const d of room.doors) {
      const cx = d.x * T + T / 2, cy = d.y * T + T / 2;
      let sx = cx, sy, ax = cx, ay = cy, rot = 0;
      if (d.y === 0) { sy = 16; ay = T + 14 + bob; rot = 0; }
      else if (d.y === 8) { sy = cy - 6; ay = cy - 34 - bob; rot = Math.PI; }
      else if (d.x === 0) { sx = cx + 26; sy = cy - 46; ax = cx + 44 + bob; rot = -Math.PI / 2; }
      else { sx = cx - 26; sy = cy - 46; ax = cx - 44 - bob; rot = Math.PI / 2; }
      c.font = '700 15px ' + FONT;
      const w = c.measureText(d.name).width + 18;
      sx = Math.max(w / 2 + 4, Math.min(20 * T - w / 2 - 4, sx));
      rr(c, sx - w / 2, sy - 12, w, 24, 6, '#fffaf0', '#5b4630');
      text(c, d.name, sx, sy + 1, 15, '#3a2a1a', 'center', true);
      c.save(); c.translate(ax, ay); c.rotate(rot);
      c.beginPath(); c.moveTo(0, -9); c.lineTo(9, 5); c.lineTo(-9, 5); c.closePath();
      c.fillStyle = 'rgba(255,214,90,.95)'; c.fill(); c.strokeStyle = '#7a5a10'; c.lineWidth = 2; c.stroke();
      c.restore();
    }
  };

  // ---- furniture and objects ----------------------------------------------------------------------
  const WOOD = '#d7b07c', WOOD_D = '#a8804f', DARK = '#8a623f', DARK_D = '#62432a';
  const BOOKS = ['#d9534f', '#3f7fd6', '#4f9a6b', '#f0b429', '#8e5bb5', '#e8833a'];

  const PROPS = {
    desk(c, x, y, w, h) { block(c, x, y, w, h, 14, WOOD, WOOD_D); rr(c, x + 12, y - 6, 26, 18, 2, '#f7f3e8', '#8a8a8a'); },
    tdesk(c, x, y, w, h) {
      block(c, x, y, w, h, 20, DARK, DARK_D);
      rr(c, x + 14, y - 12, 34, 24, 2, '#f7f3e8', '#8a8a8a'); rr(c, x + w - 54, y - 14, 40, 10, 2, '#d9534f'); rr(c, x + w - 50, y - 6, 40, 10, 2, '#3f7fd6');
    },
    table(c, x, y, w, h) {
      block(c, x, y, w, h, 20, DARK, DARK_D);
      rr(c, x + 16, y - 10, 46, 30, 3, '#3f6f9a', '#234'); rr(c, x + w - 70, y - 4, 50, 32, 3, '#7a4a2a', '#432');
      rr(c, x + w - 64, y + 2, 38, 20, 2, '#f1e7cf');
    },
    arttable(c, x, y, w, h) {
      block(c, x, y, w, h, 18, '#e9e2d2', '#b9ae98');
      rr(c, x + 12, y - 8, 54, 36, 2, '#fff', '#999'); circle(c, x + 30, y + 8, 7, '#d9534f'); circle(c, x + 46, y + 2, 6, '#3f7fd6');
      // the tube of glue, with a smear of gold
      c.save(); c.translate(x + w - 58, y + 12); c.rotate(-0.4);
      rr(c, 0, 0, 40, 14, 4, '#f4f4f4', '#777'); rr(c, 40, 3, 8, 8, 2, '#d33'); rr(c, 8, 2, 14, 10, 2, '#e6b422'); c.restore();
      line(c, [x + 90, y - 2, x + 118, y + 20], '#6b4a2f', 4); circle(c, x + 119, y + 21, 4, '#e6b422');
    },
    counter(c, x, y, w, h) {
      block(c, x, y, w, h, 24, '#b98b5e', '#8a623f');
      rr(c, x + w - 70, y - 44, 50, 34, 3, '#2a2f3a', '#111'); rr(c, x + w - 64, y - 39, 38, 22, 2, '#7fb7e6'); rr(c, x + w - 52, y - 10, 14, 8, 1, '#444');
      rr(c, x + 14, y - 14, 30, 22, 2, '#4f9a6b'); rr(c, x + 20, y - 20, 30, 22, 2, '#d9534f');
    },
    gdesk(c, x, y, w, h) {
      block(c, x, y, w, h, 22, '#9a9fa8', '#70757e');
      rr(c, x + w - 84, y - 52, 64, 42, 3, '#23262d', '#000'); rr(c, x + w - 78, y - 47, 52, 30, 2, '#10131a');
      text(c, 'NO SIGNAL', x + w - 52, y - 32, 9, '#e55', 'center', true);
      rr(c, x + 18, y - 12, 56, 36, 3, '#2f5d3a', '#1c3a24'); rr(c, x + 24, y - 6, 44, 24, 2, '#f4efdf');
      line(c, [x + 30, y + 2, x + 62, y + 2], '#999', 1); line(c, [x + 30, y + 8, x + 62, y + 8], '#999', 1); line(c, [x + 30, y + 14, x + 52, y + 14], '#999', 1);
    },
    shelf(c, x, y, w, h) {
      const z = 46;
      ell(c, x + w / 2, y + h - 2, w / 2 + 2, 7, 'rgba(0,0,0,.18)');
      rr(c, x, y - z, w, h + z, 4, '#7a5536', '#4a3220');
      rr(c, x, y - z, w, 14, 4, '#946a45');
      for (let row = 0; row < 3; row++) {
        const ry = y - z + 18 + row * ((h + z - 22) / 3), rh = (h + z - 22) / 3 - 6;
        rr(c, x + 6, ry, w - 12, rh, 2, '#3b2a1c');
        for (let i = 0, bx = x + 9; bx < x + w - 16; i++, bx += 9 + (i * 5) % 6) rr(c, bx, ry + 3 + (i % 3), 8 + (i * 5) % 6 - 2, rh - 3 - (i % 3), 1, BOOKS[(i + row * 2) % BOOKS.length]);
      }
    },
    cshelf(c, x, y, w, h) {
      ell(c, x + w / 2, y + h - 2, w / 2 + 2, 7, 'rgba(0,0,0,.18)');
      rr(c, x, y - 30, w, h + 30, 4, '#8a623f', '#4a3220'); rr(c, x, y - 30, w, h * 0.75, 4, '#b98b5e', '#4a3220');
      rr(c, x + 10, y - 20, 44, 22, 3, '#3f7fd6'); rr(c, x + 14, y + 6, 36, 20, 2, '#f7f3e8', '#999');
      // the class camera
      rr(c, x + 12, y + 36, 40, 26, 4, '#2b2e36', '#111'); circle(c, x + 32, y + 50, 9, '#555', '#111'); circle(c, x + 32, y + 50, 4, '#9fd0ea'); rr(c, x + 16, y + 32, 12, 6, 2, '#2b2e36');
    },
    cabinet(c, x, y, w, h) {
      const z = 62;
      ell(c, x + w / 2, y + h - 2, w / 2 + 4, 8, 'rgba(0,0,0,.2)');
      rr(c, x, y - z, w, h + z, 6, '#6b4a2f', '#3b2717');
      rr(c, x + 8, y - z + 8, w - 16, h + z - 34, 4, '#cfe9f5', '#3b2717');
      // open glass door on the right, empty stand in the middle
      c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath();
      c.moveTo(x + w - 8, y - z + 8); c.lineTo(x + w + 30, y - z + 20); c.lineTo(x + w + 30, y + h - 8); c.lineTo(x + w - 8, y + h - 26); c.closePath(); c.fill();
      c.strokeStyle = '#3b2717'; c.lineWidth = 2; c.stroke();
      rr(c, x + w / 2 - 34, y + h - 50, 68, 16, 3, '#8a623f', '#3b2717'); rr(c, x + w / 2 - 22, y + h - 60, 44, 12, 3, '#a87b52', '#3b2717');
      line(c, [x + 26, y - z + 20, x + 46, y - z + 44], 'rgba(255,255,255,.8)', 3);
      rr(c, x + w / 2 - 40, y + h - 20, 80, 14, 3, '#e7c36a', '#7a5a10'); text(c, 'CHAMPIONS', x + w / 2, y + h - 13, 10, '#5b4310', 'center', true);
    },
    cups(c, x, y, w, h) {
      ell(c, x + w / 2, y + h - 2, w / 2 + 2, 7, 'rgba(0,0,0,.18)');
      rr(c, x, y - 34, w, h + 34, 4, '#7a5536', '#4a3220');
      for (let cy = y - 18; cy < y + h - 20; cy += 44) {
        rr(c, x + 5, cy, w - 10, 34, 2, '#cfe9f5');
        rr(c, x + w / 2 - 9, cy + 6, 18, 14, 4, '#c0c5cc', '#777'); rr(c, x + w / 2 - 4, cy + 20, 8, 8, 1, '#999'); rr(c, x + w / 2 - 10, cy + 27, 20, 5, 1, '#666');
      }
    },
    lockers(c, x, y, w, h) {
      const z = 52, n = Math.round(w / 40);
      ell(c, x + w / 2, y + h - 2, w / 2 + 2, 7, 'rgba(0,0,0,.18)');
      rr(c, x, y - z, w, h + z, 4, '#5c7fa6', '#2c4460');
      for (let i = 0; i < n; i++) {
        const lx = x + 4 + i * ((w - 8) / n), lw = (w - 8) / n - 4;
        rr(c, lx, y - z + 8, lw, h + z - 14, 3, i % 2 ? '#7fa3c8' : '#6c93bb', '#2c4460');
        line(c, [lx + 8, y - z + 20, lx + lw - 8, y - z + 20], '#2c4460', 2); line(c, [lx + 8, y - z + 26, lx + lw - 8, y - z + 26], '#2c4460', 2);
        circle(c, lx + lw - 8, y + 6, 3, '#e7c36a');
      }
    },
    paints(c, x, y, w, h) {
      block(c, x, y, w, h, 36, '#c9a276', '#8a623f');
      const cols = ['#d9534f', '#3f7fd6', '#ffffff', '#4f9a6b', '#e6b422'];
      cols.forEach((col, i) => { const px = x + 16 + i * ((w - 32) / (cols.length - 1)); rr(c, px - 11, y - 34, 22, 26, 4, '#eee', '#777'); rr(c, px - 11, y - 34, 22, 9, 4, col, '#777'); });
      for (let i = 0; i < 4; i++) line(c, [x + 20 + i * 12, y + 4, x + 26 + i * 12, y + 26], '#6b4a2f', 3);
    },
    box(c, x, y, w, h) {
      block(c, x, y, w, h, 26, '#c79a5f', '#a3773f', 3);
      line(c, [x + w / 2, y - 26, x + w / 2, y - 26 + h], '#e8d9b8', 8);
      rr(c, x + 14, y + h * 0.45 - 4, w - 28, 20, 2, '#f7f3e8', '#777'); text(c, 'OLD CLOTHES', x + w / 2, y + h * 0.45 + 7, 10, '#333', 'center', true);
    },
    plant(c, x, y, w, h) {
      ell(c, x + w / 2, y + h - 3, w / 2, 6, 'rgba(0,0,0,.18)');
      rr(c, x + w / 2 - 14, y + h - 30, 28, 26, 5, '#b5653f', '#7a3f22');
      for (const [dx, dy, r] of [[0, -44, 18], [-14, -30, 14], [14, -32, 15], [0, -24, 13]]) circle(c, x + w / 2 + dx, y + h + dy, r, '#3f9a55', '#2a6a3a');
    },
    bench(c, x, y, w, h) {
      block(c, x, y, w, h, 12, '#c9955c', '#8a623f', 3);
      for (let i = 1; i < 3; i++) line(c, [x + 4, y - 12 + i * h / 3, x + w - 4, y - 12 + i * h / 3], 'rgba(0,0,0,.2)', 2);
    },
    chair(c, x, y, w, h) { block(c, x, y, w, h, 14, '#5c7fa6', '#3b5878', 4); rr(c, x + 2, y - 36, w - 4, 20, 4, '#5c7fa6', '#2c4460'); },
    stool(c, x, y, w, h) { ell(c, x + w / 2, y + h, w / 2, 5, 'rgba(0,0,0,.18)'); rr(c, x + 4, y - 4, w - 8, h + 2, 4, '#8a623f'); ell(c, x + w / 2, y - 6, w / 2, h / 2.4, '#d7b07c'); },
    bed(c, x, y, w, h) {
      block(c, x, y, w, h, 16, '#f1ede2', '#8a8f9a', 5);
      rr(c, x + 60, y - 16, w - 62, h, 5, '#4a6fa5'); rr(c, x + 8, y - 8, 42, h - 18, 8, '#fff', '#bbb');
    },
    kettle(c, x, y, w, h) {
      block(c, x, y, w, h, 24, WOOD, WOOD_D);
      rr(c, x + w / 2 - 12, y - 42, 24, 22, 6, '#d9534f', '#8a2a27'); line(c, [x + w / 2 + 12, y - 34, x + w / 2 + 20, y - 40], '#8a2a27', 4);
      rr(c, x + 8, y - 16, 14, 12, 3, '#fff', '#999');
    },
    easel(c, x, y, w, h) {
      ell(c, x + w / 2, y + h, w / 2, 6, 'rgba(0,0,0,.18)');
      line(c, [x + 8, y + h, x + w / 2, y - 60], '#8a623f', 5); line(c, [x + w - 8, y + h, x + w / 2, y - 60], '#8a623f', 5);
      rr(c, x + 4, y - 50, w - 8, 60, 2, '#fffdf6', '#8a623f');
      circle(c, x + w / 2 - 8, y - 28, 9, '#f0b429'); circle(c, x + w / 2 + 10, y - 16, 8, '#3f7fd6'); circle(c, x + w / 2 - 2, y - 6, 7, '#d9534f');
    },
    sink(c, x, y, w, h) { block(c, x, y, w, h, 22, '#f1f1ee', '#b9b9b4'); rr(c, x + 8, y - 12, w - 16, h - 24, 8, '#cfe2ea', '#8aa'); line(c, [x + w / 2, y - 22, x + w / 2, y - 8], '#888', 4); },
    tree(c, x, y, w, h) {
      ell(c, x + w / 2, y + h - 2, w / 2 + 6, 9, 'rgba(0,0,0,.2)');
      rr(c, x + w / 2 - 9, y - 20, 18, h + 16, 4, '#7a5536', '#4a3220');
      for (const [dx, dy, r] of [[0, -70, 40], [-30, -44, 30], [30, -46, 31], [0, -34, 30]]) circle(c, x + w / 2 + dx, y + dy + 10, r, '#3f9a55');
      for (const [dx, dy, r] of [[-12, -78, 14], [18, -56, 11]]) circle(c, x + w / 2 + dx, y + dy + 10, r, '#5bb56e');
    },
    bush(c, x, y, w, h) { for (let i = 0; i < 4; i++) circle(c, x + 14 + i * (w - 28) / 3, y + h / 2 - 4, 20, i % 2 ? '#4f9f52' : '#3f8a45'); },
    goal(c, x, y, w, h) {
      rr(c, x, y - 46, w, h + 44, 3, 'rgba(255,255,255,.25)', '#fff');
      for (let gx = x + 14; gx < x + w; gx += 14) line(c, [gx, y - 46, gx, y + h - 2], 'rgba(255,255,255,.7)', 1);
      for (let gy = y - 34; gy < y + h; gy += 12) line(c, [x, gy, x + w, gy], 'rgba(255,255,255,.7)', 1);
      line(c, [x, y - 46, x + w, y - 46], '#fff', 5); line(c, [x, y - 46, x, y + h], '#fff', 5); line(c, [x + w, y - 46, x + w, y + h], '#fff', 5);
    },
    flag(c, x, y, w, h) {
      ell(c, x + w / 2, y + h, 12, 5, 'rgba(0,0,0,.2)');
      line(c, [x + w / 2, y + h, x + w / 2, y - 96], '#9aa0a8', 5);
      rr(c, x + w / 2 + 2, y - 96, 56, 36, 2, '#d8342f');
      c.fillStyle = '#ffd84a'; c.beginPath();
      for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 4 : 10; c.lineTo(x + w / 2 + 30 + Math.cos(a) * r, y - 78 + Math.sin(a) * r); }
      c.closePath(); c.fill();
    },
    hoop(c, x, y, w, h) {
      ell(c, x + w / 2, y + h, 16, 6, 'rgba(0,0,0,.2)');
      line(c, [x + 16, y + h, x + 16, y - 70], '#70757e', 6);
      rr(c, x + 10, y - 104, 12, 64, 2, '#fff', '#444'); c.strokeStyle = '#e8833a'; c.lineWidth = 4; c.beginPath(); c.ellipse(x + 40, y - 62, 18, 6, 0, 0, Math.PI * 2); c.stroke();
    },
    rack(c, x, y, w, h) {
      block(c, x, y, w, h, 30, '#9a9fa8', '#70757e');
      for (let i = 0; i < 4; i++) {
        const bx = x + 20 + i * ((w - 40) / 3);
        circle(c, bx, y - 22, 14, i % 2 ? '#fff' : '#e8833a', '#444');
        if (i % 2) { circle(c, bx, y - 22, 4, '#333'); } else line(c, [bx - 13, y - 22, bx + 13, y - 22], '#333', 2);
      }
    },
    // --- flat things: walked over, or hung on the top wall ---
    rug(c, x, y, w, h) { rr(c, x, y, w, h, 14, 'rgba(60,90,150,.35)'); rr(c, x + 8, y + 8, w - 16, h - 16, 10, null, 'rgba(255,255,255,.45)'); },
    rope(c, x, y, w, h) {
      for (const px of [x, x + w]) { rr(c, px - 4, y - 22, 8, 30, 3, '#e7c36a', '#7a5a10'); circle(c, px, y - 24, 6, '#e7c36a', '#7a5a10'); }
      c.strokeStyle = '#b5353a'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y - 16); c.quadraticCurveTo(x + w / 2, y + 6, x + w, y - 16); c.stroke();
    },
    banner(c, x, y, w, h) {
      rr(c, x, y, w, h, 4, '#fbf7ea', '#b9ae98');
      text(c, 'SPORTS DAY', x + w / 2 - 20, y + h / 2, 30, '#d9534f', 'center', true);
      rr(c, x + w - 62, y + 18, 26, 26, 6, '#e6b422', '#9a7410'); rr(c, x + w - 54, y + 44, 10, 14, 1, '#e6b422'); rr(c, x + w - 64, y + 56, 30, 8, 2, '#e6b422', '#9a7410');
      circle(c, x + 30, y + 22, 9, '#3f7fd6'); circle(c, x + 44, y + h - 22, 7, '#4f9a6b');
    },
    path(c, x, y, w, h) { rr(c, x, y, w, h, 10, '#d9cfb8'); },
    puddle(c, x, y, w, h) { ell(c, x + w / 2, y + h / 2, w / 2, h / 2, '#8a6a45'); ell(c, x + w / 2 - 8, y + h / 2 - 4, w / 3, h / 4, '#9c7a52'); },
    ball(c, x, y, w, h) { ell(c, x + w / 2, y + h, 12, 4, 'rgba(0,0,0,.2)'); circle(c, x + w / 2, y + h / 2, 12, '#fff', '#333'); circle(c, x + w / 2, y + h / 2, 4, '#333'); },
    mat(c, x, y, w, h) { rr(c, x, y, w, h, 8, '#3f7fd6', '#2c5aa0'); line(c, [x + w / 2, y + 4, x + w / 2, y + h - 4], '#2c5aa0', 2); },
    window(c, x, y, w, h) {
      rr(c, x, y, w, h, 4, '#a9d8f0', '#6b4a2f'); line(c, [x + w / 2, y, x + w / 2, y + h], '#6b4a2f', 3);
      line(c, [x + 10, y + h - 8, x + 24, y + 8], 'rgba(255,255,255,.8)', 3);
    },
    board(c, x, y, w, h) {
      rr(c, x, y, w, h, 4, '#2f5d3a', '#8a623f');
      text(c, 'Unit 8: Sports and Games', x + w / 2, y + h / 2 - 8, 17, '#f4f4e8', 'center', true);
      text(c, 'Thursday', x + w / 2, y + h / 2 + 12, 13, '#cfe0cf');
    },
    noticeboard(c, x, y, w, h) {
      rr(c, x, y, w, h, 4, '#c9955c', '#6b4a2f');
      rr(c, x + 8, y + 6, 34, h - 12, 2, '#fff'); rr(c, x + 48, y + 8, 30, h - 18, 2, '#ffe9a8'); rr(c, x + 84, y + 6, 40, h - 12, 2, '#cfe9f5');
      rr(c, x + w - 30, y + 10, 22, h - 22, 2, '#f8c4d0');
      for (const px of [x + 25, x + 63, x + 104, x + w - 19]) circle(c, px, y + 9, 3, '#d9534f');
    },
    paper(c, x, y, w, h) { rr(c, x + 4, y, w - 8, h, 2, '#fffdf2', '#999'); for (let i = 0; i < 4; i++) line(c, [x + 10, y + 10 + i * 8, x + w - 10, y + 10 + i * 8], '#888', 1.5); circle(c, x + w / 2, y + 4, 3, '#d9534f'); },
    photos(c, x, y, w, h) {
      for (let i = 0; i < 3; i++) {
        const px = x + i * (w / 3) + 4, pw = w / 3 - 8;
        rr(c, px, y, pw, h, 3, '#f7f3e8', '#6b4a2f'); rr(c, px + 4, y + 4, pw - 8, h - 14, 1, ['#e8a05a', '#7fbf6a', '#c9a0dc'][i]);
        for (let k = 0; k < 3; k++) circle(c, px + 12 + k * ((pw - 24) / 2), y + h - 20, 5, '#f2c9a0');
      }
    },
    keyboard(c, x, y, w, h) {
      rr(c, x, y, w, h, 4, '#8a623f', '#4a3220');
      for (let i = 0; i < 6; i++) { const kx = x + 14 + i * ((w - 28) / 5); circle(c, kx, y + 10, 3, '#ddd'); line(c, [kx, y + 12, kx, y + 30], i === 3 ? '#e7c36a' : '#c0c5cc', 4); circle(c, kx, y + 17, 5, null, i === 3 ? '#e7c36a' : '#c0c5cc'); }
    },
    // --- small things lying on the floor ---
    chip(c, x, y, w, h) {
      c.fillStyle = '#f2c230'; c.beginPath(); c.moveTo(x + 8, y + h - 8); c.lineTo(x + 18, y + 8); c.lineTo(x + 30, y + 14); c.lineTo(x + 24, y + h - 6); c.closePath(); c.fill();
      c.strokeStyle = '#8a6a10'; c.lineWidth = 2; c.stroke();
    },
    print(c, x, y, w, h) {
      c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(-0.5);
      rr(c, -8, -17, 16, 22, 8, 'rgba(92,62,32,.75)'); rr(c, -6, 8, 12, 10, 5, 'rgba(92,62,32,.75)');
      c.restore();
    },
  };

  A.prop = function (c, p, T) {
    const w = p.w * T, h = p.h * T, fn = PROPS[p.k];
    if (fn) fn(c, p.x * T - w / 2, p.y * T - h / 2, w, h);
    else rr(c, p.x * T - w / 2, p.y * T - h / 2, w, h, 4, '#f0f', '#000'); // an unknown kind shows up loudly
  };

  // ---- people -------------------------------------------------------------------------------------
  // (x, y) is the point between the feet. walk > 0 animates the legs.
  A.char = function (c, look, x, y, dir, walk, time) {
    const s = look.adult ? 1.14 : look.tall ? 1.04 : 0.94;
    const swing = walk ? Math.sin(walk) * 5 : 0, bob = walk ? Math.abs(Math.sin(walk)) * 2 : Math.sin(time / 600 + x) * 0.8;
    const side = dir === 'left' || dir === 'right', back = dir === 'up';
    const outline = 'rgba(40,25,15,.75)';
    c.save(); c.translate(x, y); c.scale(dir === 'left' ? -s : s, s);
    ell(c, 0, 0, 20, 7, 'rgba(0,0,0,.22)');
    // legs and shoes
    rr(c, -12, -18 + Math.max(0, swing) * 0.4, 10, 18 - Math.max(0, swing) * 0.4, 3, look.pants);
    rr(c, 2, -18 + Math.max(0, -swing) * 0.4, 10, 18 - Math.max(0, -swing) * 0.4, 3, look.pants);
    rr(c, -13 + (side ? swing * 0.6 : 0), -5, 12, 6, 3, '#2a2a2e'); rr(c, 1 - (side ? swing * 0.6 : 0), -5, 12, 6, 3, '#2a2a2e');
    c.translate(0, -bob);
    if (look.backpack && (back || side)) rr(c, back ? -13 : -22, -44, back ? 26 : 12, 28, 6, look.backpack, outline);
    // body and arms
    rr(c, -17, -46, 34, 31, 9, look.shirt, outline);
    if (!back) {
      if (look.apron) rr(c, -11, -42, 22, 26, 4, look.apron, 'rgba(0,0,0,.25)');
      if (look.backpack && !side) { rr(c, -15, -45, 5, 22, 2, look.backpack); rr(c, 10, -45, 5, 22, 2, look.backpack); }
      if (look.detective) { circle(c, 8, -30, 5, null, '#f5e7b0'); line(c, [11, -26, 15, -21], '#f5e7b0', 3); }
    }
    rr(c, -22, -43 + swing * 0.5, 8, 22, 4, look.shirt, outline); rr(c, 14, -43 - swing * 0.5, 8, 22, 4, look.shirt, outline);
    circle(c, -18, -21 + swing * 0.5, 4.5, look.skin); circle(c, 18, -21 - swing * 0.5, 4.5, look.skin);
    // head
    const hy = -62;
    if (look.style === 'long' || look.style === 'pony' || look.style === 'bob') {
      if (look.style === 'pony' && !back) rr(c, side ? -30 : 16, hy - 4, 12, 30, 6, look.hair);
      else if (look.style !== 'pony') rr(c, -21, hy - 6, 42, look.style === 'long' ? 38 : 26, 12, look.hair);
    }
    circle(c, 0, hy, 20, look.skin, outline);
    if (back) {
      circle(c, 0, hy, 20, look.hair, outline);
      if (look.style === 'pony') rr(c, -6, hy + 2, 12, 30, 6, look.hair, outline);
    } else {
      // hair on top
      c.fillStyle = look.hair; c.beginPath();
      c.arc(0, hy, 20.5, Math.PI * 1.02, Math.PI * 1.98); c.quadraticCurveTo(side ? 4 : 0, hy - (side ? 4 : 9), -20, hy - 2); c.closePath(); c.fill();
      if (look.style === 'spiky') { c.beginPath(); for (let i = -2; i <= 2; i++) { c.moveTo(i * 8 - 5, hy - 16); c.lineTo(i * 8, hy - 29); c.lineTo(i * 8 + 5, hy - 16); } c.fill(); }
      // face
      if (side) { ell(c, 9, hy + 1, 2.4, 3.4, '#2a1c14'); line(c, [12, hy + 10, 17, hy + 10], '#8a4a3a', 2); }
      else {
        ell(c, -7, hy + 2, 2.6, 3.6, '#2a1c14'); ell(c, 7, hy + 2, 2.6, 3.6, '#2a1c14');
        if (look.moustache) rr(c, -8, hy + 8, 16, 4, 2, look.hair);
        else { c.strokeStyle = '#8a4a3a'; c.lineWidth = 2; c.beginPath(); c.arc(0, hy + 8, 5, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
        circle(c, -12, hy + 8, 3, 'rgba(240,120,110,.35)'); circle(c, 12, hy + 8, 3, 'rgba(240,120,110,.35)');
      }
      if (look.glasses) {
        if (side) { rr(c, 3, hy - 4, 12, 10, 3, 'rgba(255,255,255,.35)', '#222'); }
        else { rr(c, -14, hy - 4, 12, 10, 3, 'rgba(255,255,255,.35)', '#222'); rr(c, 2, hy - 4, 12, 10, 3, 'rgba(255,255,255,.35)', '#222'); line(c, [-2, hy, 2, hy], '#222', 2); }
      }
    }
    if (look.style === 'bun') circle(c, 0, hy - 22, 9, look.hair, outline);
    if (look.headband) rr(c, -20, hy - 10, 40, 5, 2, look.headband);
    if (look.hat) {
      c.fillStyle = look.hat; c.beginPath(); c.arc(0, hy - 6, 21, Math.PI, Math.PI * 2); c.closePath(); c.fill(); c.strokeStyle = outline; c.lineWidth = 2; c.stroke();
      if (!back) rr(c, side ? 4 : -16, hy - 9, side ? 24 : 32, 6, 3, shade(look.hat, -0.12), outline);
    }
    c.restore();
  };

  // ---- markers over the scene ---------------------------------------------------------------------
  A.mark = function (c, x, y, time) {
    const b = Math.sin(time / 220) * 4;
    circle(c, x, y + b, 13, '#ffd84a', '#7a5a10'); text(c, '!', x, y + b + 1, 19, '#5b4310', 'center', true);
  };
  A.sparkle = function (c, x, y, time) {
    const k = (Math.sin(time / 180) + 1) / 2;
    c.save(); c.translate(x + 10, y - 14); c.scale(0.6 + k * 0.6, 0.6 + k * 0.6);
    c.fillStyle = 'rgba(255,240,150,' + (0.5 + k * 0.5) + ')'; c.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 4 : 14; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    c.closePath(); c.fill(); c.restore();
  };
  A.prompt = function (c, x, y, label) {
    c.font = '700 17px ' + FONT;
    const w = c.measureText(label).width + 58;
    const px = Math.max(8, Math.min(1280 - w - 8, x - w / 2));
    rr(c, px, y - 17, w, 34, 17, 'rgba(30,24,20,.9)', '#ffd84a');
    rr(c, px + 7, y - 11, 24, 22, 5, '#ffd84a'); text(c, 'E', px + 19, y + 1, 15, '#3a2a10', 'center', true);
    text(c, label, px + 40, y + 1, 17, '#fff', 'left', true);
  };

  // How far each kind of furniture rises above its footprint, so markers sit above it.
  A.tall = { cabinet: 62, shelf: 46, cshelf: 30, lockers: 52, paints: 36, gdesk: 52, box: 26, rack: 36 };
  A.shade = shade;
})();
