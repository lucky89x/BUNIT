// Everything drawn on the game canvas except people: floors, walls, doors, furniture, plants, markers.
// All art is code; there are no image files. People are in people.js.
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
  // A top-to-bottom gradient through the given colours.
  function grad(c, y0, y1, cols) {
    const g = c.createLinearGradient(0, y0, 0, y1);
    cols.forEach((col, i) => g.addColorStop(i / (cols.length - 1), col));
    return g;
  }
  function rr(c, x, y, w, h, r, fill, stroke, lw) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
  }
  function circle(c, x, y, r, fill, stroke, lw) {
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
  }
  function ell(c, x, y, rx, ry, fill, stroke, lw) {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); }
  }
  function line(c, pts, stroke, w) {
    c.beginPath(); c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.strokeStyle = stroke; c.lineWidth = w || 2; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
  }
  function poly(c, pts, fill, stroke, lw) {
    c.beginPath(); c.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.lineJoin = 'round'; c.stroke(); }
  }
  function star(c, x, y, r, fill) {
    c.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * 0.42 : r; c.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k); }
    c.closePath(); c.fillStyle = fill; c.fill();
  }
  function text(c, s, x, y, size, fill, align, bold) {
    c.font = (bold ? '700 ' : '600 ') + size + 'px ' + FONT;
    c.textAlign = align || 'center'; c.textBaseline = 'middle'; c.fillStyle = fill; c.fillText(s, x, y);
  }
  // Repeatable pseudo-random numbers so floors look the same every time.
  function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  const shadow = (c, x, y, rx, ry) => ell(c, x, y, rx, ry || 8, 'rgba(25,18,10,.2)');

  // A piece of furniture seen slightly from above: the top surface is the footprint lifted by z, with the
  // front face showing below it. opts.legs leaves the front open like a table.
  function block(c, x, y, w, h, z, col, opts) {
    const o = opts || {}, r = o.r === undefined ? 6 : o.r, edge = shade(col, -0.36);
    shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
    if (o.legs) {
      c.fillStyle = 'rgba(25,18,10,.16)'; c.fillRect(x + 8, y + h - z * 0.45, w - 16, z * 0.45);
      for (const lx of [x + 4, x + w - 13]) rr(c, lx, y + h - z - 4, 9, z + 4, 2, shade(col, -0.3), edge, 1.5);
      rr(c, x + 1, y + h - z - 2, w - 2, Math.min(11, z * 0.6), 3, shade(col, -0.2), edge, 1.5);
    } else {
      rr(c, x, y - z + h * 0.5, w, h * 0.5 + z, r, grad(c, y + h - z, y + h, [shade(col, -0.15), shade(col, -0.3)]), edge, 1.5);
    }
    rr(c, x, y - z, w, h, r, grad(c, y - z, y - z + h, [shade(col, 0.07), col, shade(col, -0.05)]), edge, 1.5);
    line(c, [x + r, y - z + 2.5, x + w - r, y - z + 2.5], 'rgba(255,255,255,.4)', 2);
    if (o.grain) for (let i = 1; i < 4; i++) line(c, [x + 8, y - z + i * h / 4, x + w - 8, y - z + i * h / 4 + (i % 2 ? 1 : -1)], 'rgba(60,35,10,.1)', 1.5);
  }
  // An upright piece (bookcase, lockers): one tall face rising z above the footprint.
  function upright(c, x, y, w, h, z, col, r) {
    const edge = shade(col, -0.36);
    shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
    rr(c, x, y - z, w, h + z, r || 5, grad(c, y - z, y + h, [shade(col, 0.06), col, shade(col, -0.14)]), edge, 2);
    rr(c, x, y - z, w, 10, r || 5, shade(col, 0.14), edge, 1.5);
    line(c, [x + 5, y - z + 2.5, x + w - 5, y - z + 2.5], 'rgba(255,255,255,.4)', 2);
  }

  // ---- room: floor and walls ----------------------------------------------------------------------
  const FLOORS = {
    wood(c, T) {
      const tones = ['#d9ad74', '#d2a469', '#deb47d', '#cc9d62'], r = rng(7);
      c.fillStyle = tones[0]; c.fillRect(T, T, 18 * T, 7 * T);
      for (let y = T; y < 8 * T; y += 32) {
        for (let x = T - r() * 120; x < 19 * T;) {
          const len = 110 + r() * 110, x0 = Math.max(T, x), x1 = Math.min(19 * T, x + len);
          c.fillStyle = tones[Math.floor(r() * tones.length)]; c.fillRect(x0, y, x1 - x0, 32);
          c.fillStyle = 'rgba(255,255,255,.1)'; c.fillRect(x0, y + 1, x1 - x0, 2);
          if (r() < 0.5) line(c, [x0 + 14, y + 12 + r() * 10, Math.min(x1 - 6, x0 + 60), y + 14 + r() * 8], 'rgba(95,55,20,.12)', 1.5);
          if (x1 < 19 * T) line(c, [x1, y + 1, x1, y + 31], 'rgba(85,50,18,.3)', 1.5);
          x += len;
        }
        line(c, [T, y, 19 * T, y], 'rgba(85,50,18,.28)', 1.5);
      }
    },
    tile(c, T) {
      for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
        c.fillStyle = (i + j) % 2 ? '#f0ece3' : '#e3ded2'; c.fillRect(i * T, j * T, T, T);
        c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(i * T + 2, j * T + 2, T - 4, 3);
      }
      c.strokeStyle = 'rgba(120,110,95,.22)'; c.lineWidth = 1.5; c.beginPath();
      for (let i = 1; i <= 19; i++) { c.moveTo(i * T, T); c.lineTo(i * T, 8 * T); }
      for (let j = 1; j <= 8; j++) { c.moveTo(T, j * T); c.lineTo(19 * T, j * T); }
      c.stroke();
    },
    carpet(c, T) {
      c.fillStyle = grad(c, T, 8 * T, ['#b24d50', '#a34346']); c.fillRect(T, T, 18 * T, 7 * T);
      for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
        const x = i * T + 32, y = j * T + 32;
        poly(c, [x, y - 9, x + 9, y, x, y + 9, x - 9, y], null, 'rgba(255,220,160,.22)', 1.5);
        circle(c, x, y, 2.2, 'rgba(255,225,170,.5)');
      }
      c.strokeStyle = 'rgba(255,215,150,.35)'; c.lineWidth = 3; c.strokeRect(T + 12, T + 12, 18 * T - 24, 7 * T - 24);
    },
    grass(c, T) {
      c.fillStyle = grad(c, T, 8 * T, ['#8fcf74', '#7fc267']); c.fillRect(T, T, 18 * T, 7 * T);
      const r = rng(3);
      for (let i = 0; i < 26; i++) ell(c, T + 40 + r() * (18 * T - 80), T + 30 + r() * (7 * T - 60), 40 + r() * 50, 14 + r() * 14, i % 2 ? 'rgba(60,140,60,.13)' : 'rgba(190,235,140,.16)');
      for (let i = 0; i < 300; i++) {
        const x = T + 6 + r() * (18 * T - 12), y = T + 10 + r() * (7 * T - 14);
        line(c, [x - 3, y, x - 4, y - 6], 'rgba(45,120,45,.5)', 1.6); line(c, [x, y, x, y - 8], 'rgba(45,120,45,.5)', 1.6); line(c, [x + 3, y, x + 4, y - 6], 'rgba(45,120,45,.5)', 1.6);
      }
      for (let i = 0; i < 46; i++) {
        const x = T + 10 + r() * (18 * T - 20), y = T + 10 + r() * (7 * T - 20), col = ['#fff', '#ffe36e', '#f7b6cf'][i % 3];
        for (let k = 0; k < 5; k++) circle(c, x + Math.cos(k * 1.257) * 3, y + Math.sin(k * 1.257) * 3, 1.9, col);
        circle(c, x, y, 1.6, '#f0a820');
      }
    },
    court(c, T) {
      c.fillStyle = '#e0b472'; c.fillRect(T, T, 18 * T, 7 * T);
      const r = rng(9);
      for (let y = T; y < 8 * T; y += 16) {
        c.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.06)' : 'rgba(120,70,20,.06)'; c.fillRect(T, y, 18 * T, 16);
        line(c, [T, y, 19 * T, y], 'rgba(120,70,20,.16)', 1);
      }
      const white = 'rgba(255,255,255,.9)';
      c.strokeStyle = white; c.lineWidth = 4; c.strokeRect(T + 40, T + 40, 18 * T - 80, 7 * T - 80);
      line(c, [10 * T, T + 40, 10 * T, 8 * T - 40], white, 4);
      circle(c, 10 * T, 4.5 * T, 70, 'rgba(210,80,60,.14)', white, 4);
      for (const sx of [T + 40, 19 * T - 40]) { c.beginPath(); c.arc(sx, 4.5 * T, 120, sx < 10 * T ? -Math.PI / 2 : Math.PI / 2, sx < 10 * T ? Math.PI / 2 : Math.PI * 1.5); c.strokeStyle = white; c.lineWidth = 4; c.stroke(); }
    },
    concrete(c, T) {
      c.fillStyle = '#d3d1ca'; c.fillRect(T, T, 18 * T, 7 * T);
      const r = rng(11);
      for (let i = 0; i < 420; i++) circle(c, T + r() * 18 * T, T + r() * 7 * T, 0.8 + r() * 1.2, i % 3 ? 'rgba(0,0,0,.07)' : 'rgba(255,255,255,.3)');
      c.strokeStyle = 'rgba(90,88,80,.22)'; c.lineWidth = 2; c.beginPath();
      for (let i = 4; i < 19; i += 3) { c.moveTo(i * T, T); c.lineTo(i * T, 8 * T); }
      c.moveTo(T, 4.5 * T); c.lineTo(19 * T, 4.5 * T); c.stroke();
    },

    // ---- more floors, so that every place has its own (tests/rooms.test.js) ----
    ceramic(c, T) {                       // big glazed tiles, the floor of a Vietnamese classroom
      const r = rng(21);
      for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
        const k = r() * 0.05 - 0.025;
        c.fillStyle = shade('#efe2c4', k); c.fillRect(i * T, j * T, T, T);
        c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(i * T + 4, j * T + 4, T - 8, 6);
        if (r() < 0.25) ell(c, i * T + 20 + r() * 24, j * T + 22 + r() * 20, 10, 5, 'rgba(180,150,100,.08)');
      }
      c.strokeStyle = 'rgba(150,125,90,.35)'; c.lineWidth = 2; c.beginPath();
      for (let i = 1; i <= 19; i++) { c.moveTo(i * T, T); c.lineTo(i * T, 8 * T); }
      for (let j = 1; j <= 8; j++) { c.moveTo(T, j * T); c.lineTo(19 * T, j * T); }
      c.stroke();
    },
    terrazzo(c, T) {                      // polished stone chips with brass lines: a school corridor
      c.fillStyle = '#d9d2c2'; c.fillRect(T, T, 18 * T, 7 * T);
      const r = rng(31), chips = ['#8f8a80', '#b4ab98', '#f6f1e6', '#a86d4e', '#6f8f86', '#c9b27f'];
      for (let i = 0; i < 2600; i++) { c.fillStyle = chips[i % chips.length]; const x = T + r() * 18 * T, y = T + r() * 7 * T, k = 1 + r() * 2.6; c.fillRect(x, y, k, k * (0.6 + r() * 0.7)); }
      c.strokeStyle = 'rgba(176,138,60,.75)'; c.lineWidth = 2.5; c.beginPath();
      for (let i = 1; i <= 19; i += 3) { c.moveTo(i * T, T); c.lineTo(i * T, 8 * T); }
      for (let j = 1; j <= 8; j += 2) { c.moveTo(T, j * T + 0.5 * T); c.lineTo(19 * T, j * T + 0.5 * T); }
      c.stroke();
      c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(T, T, 18 * T, 7 * T);
    },
    parquet(c, T) {                       // herringbone wood blocks: the library
      c.fillStyle = '#a9713f'; c.fillRect(T, T, 18 * T, 7 * T);
      const r = rng(41), tones = ['#b77c46', '#a66d3b', '#c08650', '#9c6535'], L = 48, B = 16;
      c.save(); c.beginPath(); c.rect(T, T, 18 * T, 7 * T); c.clip();
      for (let row = -2; row < 12; row++) for (let col = -2; col < 30; col++) {
        const x0 = T + col * L, y0 = T + row * L;
        for (let k = 0; k < 3; k++) {
          c.fillStyle = tones[Math.floor(r() * 4)]; c.fillRect(x0 + k * B, y0, B - 1, L - 1);
          c.fillStyle = tones[Math.floor(r() * 4)]; c.fillRect(x0 + L, y0 + k * B + B * 1.5, L - 1, B - 1);
        }
      }
      c.restore();
      c.fillStyle = 'rgba(255,230,190,.08)'; c.fillRect(T, T, 18 * T, 7 * T);
    },
    planks(c, T) {                        // wide dark planks: Grandma's old bedroom
      const tones = ['#8a5a36', '#7f5230', '#93623c', '#79502f'], r = rng(51);
      for (let y = T; y < 8 * T; y += 48) {
        for (let x = T - r() * 200; x < 19 * T;) {
          const len = 200 + r() * 160, x0 = Math.max(T, x), x1 = Math.min(19 * T, x + len);
          c.fillStyle = tones[Math.floor(r() * 4)]; c.fillRect(x0, y, x1 - x0, 48);
          for (let k = 0; k < 3; k++) line(c, [x0 + 10, y + 10 + k * 12 + r() * 4, x1 - 10, y + 12 + k * 12 + r() * 4], 'rgba(50,28,12,.13)', 1.2);
          if (x1 < 19 * T) line(c, [x1, y + 1, x1, y + 47], 'rgba(40,22,10,.5)', 2);
          circle(c, x0 + 8, y + 10, 1.6, 'rgba(40,22,10,.5)'); circle(c, x0 + 8, y + 38, 1.6, 'rgba(40,22,10,.5)');
          x += len;
        }
        line(c, [T, y, 19 * T, y], 'rgba(40,22,10,.45)', 2);
      }
    },
    gachbong(c, T) {                      // patterned cement tiles of an old Vietnamese house
      for (let i = 1; i < 19; i++) for (let j = 1; j < 8; j++) {
        const x = i * T, y = j * T, m = T / 2;
        c.fillStyle = '#f1e6cc'; c.fillRect(x, y, T, T);
        for (const [cx, cy] of [[x, y], [x + T, y], [x, y + T], [x + T, y + T]]) {
          c.beginPath(); c.arc(cx, cy, 13, 0, Math.PI * 2); c.fillStyle = '#d59a7e'; c.fill();
          c.beginPath(); c.arc(cx, cy, 7, 0, Math.PI * 2); c.fillStyle = '#f1e6cc'; c.fill();
        }
        c.save(); c.beginPath(); c.rect(x, y, T, T); c.clip();
        for (let a = 0; a < 4; a++) {
          const ang = a * Math.PI / 2;
          c.save(); c.translate(x + m, y + m); c.rotate(ang);
          c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(9, -9, 0, -21); c.quadraticCurveTo(-9, -9, 0, 0); c.fillStyle = '#6aa39c'; c.fill();
          c.restore();
        }
        circle(c, x + m, y + m, 4, '#e3b45e');
        c.restore();
        c.strokeStyle = 'rgba(120,90,60,.35)'; c.lineWidth = 1.5; c.strokeRect(x, y, T, T);
      }
    },
    checker(c, T) {                       // small terracotta and cream tiles: the kitchen
      const S = T / 2;
      for (let i = 2; i < 38; i++) for (let j = 2; j < 16; j++) {
        c.fillStyle = (i + j) % 2 ? '#dba383' : '#f5ece0'; c.fillRect(i * S, j * S, S, S);
      }
      c.strokeStyle = 'rgba(110,70,40,.25)'; c.lineWidth = 1; c.beginPath();
      for (let i = 2; i <= 38; i++) { c.moveTo(i * S, T); c.lineTo(i * S, 8 * T); }
      for (let j = 2; j <= 16; j++) { c.moveTo(T, j * S); c.lineTo(19 * T, j * S); }
      c.stroke();
      c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(T, T, 18 * T, 7 * T);
    },
    paint(c, T) {                         // a grey floor spotted with paint: the art room
      FLOORS.concrete(c, T);
      const r = rng(61), cols = ['#e2574c', '#3d8fd1', '#f2c230', '#5bb36a', '#a05cc9', '#f08a3c'];
      for (let i = 0; i < 70; i++) {
        const x = T + 20 + r() * (18 * T - 40), y = T + 20 + r() * (7 * T - 40), k = 3 + r() * 9, col = cols[i % cols.length];
        ell(c, x, y, k, k * 0.7, col);
        for (let d = 0; d < 4; d++) circle(c, x + (r() - 0.5) * k * 4, y + (r() - 0.5) * k * 3, 1 + r() * 2, col);
      }
    },
    yard(c, T) {                          // a school yard of red bricks, with grass in the cracks
      c.fillStyle = '#b8664a'; c.fillRect(T, T, 18 * T, 7 * T);
      const r = rng(71), BW = 32, BH = 16;
      for (let row = 0; row * BH < 7 * T; row++) for (let col = -1; col * BW < 18 * T; col++) {
        const x = T + col * BW + (row % 2 ? BW / 2 : 0), y = T + row * BH;
        c.fillStyle = shade('#c0704f', (r() - 0.5) * 0.12); c.fillRect(x + 1, y + 1, BW - 2, BH - 2);
      }
      for (let i = 0; i < 160; i++) { const x = T + r() * 18 * T, y = T + r() * 7 * T; line(c, [x, y, x - 2, y - 5], 'rgba(70,140,60,.55)', 1.5); line(c, [x + 2, y, x + 3, y - 5], 'rgba(70,140,60,.55)', 1.5); }
      // painted lines of a hopscotch game
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3;
      for (let k = 0; k < 4; k++) c.strokeRect(11.1 * T, 5.6 * T + k * 0.5 * T, 0.6 * T, 0.5 * T);
      c.strokeRect(10.8 * T, 5.1 * T, 1.2 * T, 0.5 * T);
    },
  };

  function doorway(c, room, d, T) {
    const x = d.x * T, y = d.y * T;
    if (d.y === 0) {
      rr(c, x - 3, 2, T + 6, T - 2, 7, '#5d3f27');
      rr(c, x + 3, 8, T - 6, T - 8, 5, grad(c, 8, T, ['#a9794d', '#8f6239']), '#4a3220', 1.5);
      rr(c, x + 10, 14, T - 20, 18, 3, null, 'rgba(60,35,15,.45)', 1.5); rr(c, x + 10, 37, T - 20, 20, 3, null, 'rgba(60,35,15,.45)', 1.5);
      circle(c, x + T - 13, 36, 3.6, '#f1cf73', '#8a6a1c', 1.2);
      rr(c, x - 2, T - 4, T + 4, 8, 3, '#8d7a62');
    } else {
      const floor = room.outdoor ? '#d8ceb6' : '#cbb794', vertical = d.y === 8;
      c.fillStyle = floor;
      if (vertical) c.fillRect(x + 2, y, T - 4, T); else c.fillRect(x, y + 2, T, T - 4);
      c.fillStyle = 'rgba(0,0,0,.2)';
      if (vertical) c.fillRect(x + 2, y + T - 12, T - 4, 12); else c.fillRect(d.x === 0 ? x : x + T - 12, y + 2, 12, T - 4);
      c.fillStyle = '#7d6a52';
      if (vertical) { c.fillRect(x - 2, y, 5, T); c.fillRect(x + T - 3, y, 5, T); } else { c.fillRect(x, y - 2, T, 5); c.fillRect(x, y + T - 3, T, 5); }
    }
  }

  // ---- the top wall of an indoor room: each style is one look (room.wallStyle) ----------------------
  const WALLS = {
    plain(c, room, W, T) {
      c.fillStyle = grad(c, 0, T, [shade(room.wall, 0.04), room.wall]); c.fillRect(0, 0, W, T);
      c.fillStyle = shade(room.wall, -0.1); c.fillRect(T, T - 20, W - 2 * T, 20);
      c.fillStyle = shade(room.wall, -0.24); c.fillRect(T, T - 22, W - 2 * T, 3); c.fillRect(T, T - 6, W - 2 * T, 6);
    },
    school(c, room, W, T) {               // cream above, green paint below: a Vietnamese classroom
      c.fillStyle = grad(c, 0, T, ['#f7eed6', '#efe2c2']); c.fillRect(0, 0, W, T);
      c.fillStyle = '#5c9c78'; c.fillRect(T, T - 26, W - 2 * T, 26);
      c.fillStyle = '#477f60'; c.fillRect(T, T - 28, W - 2 * T, 3); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(T, T - 25, W - 2 * T, 4);
    },
    stripes(c, room, W, T) {              // striped wallpaper above a wooden rail
      c.fillStyle = room.wall; c.fillRect(0, 0, W, T);
      for (let x = 0; x < W; x += 24) { c.fillStyle = shade(room.wall, -0.06); c.fillRect(x, 0, 10, T); c.fillStyle = shade(room.wall, 0.05); c.fillRect(x + 12, 0, 2, T); }
      c.fillStyle = '#8a5a36'; c.fillRect(T, T - 18, W - 2 * T, 18); c.fillStyle = '#a7744a'; c.fillRect(T, T - 18, W - 2 * T, 4);
    },
    floral(c, room, W, T) {               // small flowers on soft wallpaper
      c.fillStyle = room.wall; c.fillRect(0, 0, W, T);
      for (let x = 10, k = 0; x < W; x += 30, k++) for (let y = 10 + (k % 2) * 14; y < T - 14; y += 28) {
        for (let a = 0; a < 5; a++) circle(c, x + Math.cos(a * 1.257) * 3.4, y + Math.sin(a * 1.257) * 3.4, 2.3, '#d98aa0');
        circle(c, x, y, 1.8, '#f2c75c'); line(c, [x + 4, y + 4, x + 8, y + 8], '#8fb08a', 1.4);
      }
      c.fillStyle = '#f4ede0'; c.fillRect(T, T - 14, W - 2 * T, 14); c.fillStyle = '#c8b79c'; c.fillRect(T, T - 15, W - 2 * T, 2);
    },
    tiles(c, room, W, T) {                // white kitchen tiles with a blue band
      c.fillStyle = '#f4f6f4'; c.fillRect(0, 0, W, T);
      for (let x = 0; x < W; x += 16) for (let y = 0; y < T; y += 16) { c.fillStyle = (x / 16 + y / 16) % 7 ? '#f7f9f7' : '#eaf0ee'; c.fillRect(x + 1, y + 1, 14, 14); }
      for (let x = 0; x < W; x += 16) { c.fillStyle = (x / 16) % 2 ? '#3f7fb5' : '#e9f0f7'; c.fillRect(x + 1, 33, 14, 14); }
      c.strokeStyle = 'rgba(160,170,170,.5)'; c.lineWidth = 1; c.beginPath();
      for (let x = 0; x <= W; x += 16) { c.moveTo(x, 0); c.lineTo(x, T); }
      for (let y = 0; y <= T; y += 16) { c.moveTo(0, y); c.lineTo(W, y); }
      c.stroke();
    },
    wood(c, room, W, T) {                 // tall wooden panels: the library
      c.fillStyle = '#7b4f2c'; c.fillRect(0, 0, W, T);
      for (let x = 0; x < W; x += 40) { rr(c, x + 4, 8, 32, T - 16, 3, '#8d5d35', 'rgba(40,22,10,.5)', 1.5); c.fillStyle = 'rgba(255,220,170,.12)'; c.fillRect(x + 7, 11, 4, T - 22); }
      c.fillStyle = '#5c3a1e'; c.fillRect(0, 0, W, 6); c.fillRect(T, T - 6, W - 2 * T, 6);
    },
    damask(c, room, W, T) {               // deep red with gold: the room of the school's trophies
      c.fillStyle = '#8e2f2d'; c.fillRect(0, 0, W, T);
      for (let x = 0, k = 0; x < W; x += 28, k++) for (let y = 8 + (k % 2) * 14; y < T - 12; y += 28) poly(c, [x + 14, y - 8, x + 21, y, x + 14, y + 8, x + 7, y], 'rgba(230,180,80,.35)', 'rgba(240,200,110,.45)', 1);
      c.fillStyle = '#d6a744'; c.fillRect(T, T - 14, W - 2 * T, 4); c.fillStyle = '#6e2221'; c.fillRect(T, T - 10, W - 2 * T, 10);
    },
    cork(c, room, W, T) {                 // a long pin board full of children's drawings
      c.fillStyle = '#f2e6d2'; c.fillRect(0, 0, W, T);
      c.fillStyle = '#c99d68'; c.fillRect(T, 8, W - 2 * T, T - 20);
      const r = rng(81), cols = ['#fff', '#fdf3b0', '#d9f0ff', '#ffe1e8', '#e5ffd9'];
      for (let x = T + 8; x < W - T - 40; x += 46 + r() * 20) {
        const w = 26 + r() * 10, h = 26 + r() * 6, y = 12 + r() * 6;
        c.save(); c.translate(x + w / 2, y + h / 2); c.rotate((r() - 0.5) * 0.2);
        rr(c, -w / 2, -h / 2, w, h, 1, cols[Math.floor(r() * 5)], 'rgba(0,0,0,.2)', 1);
        circle(c, -w / 4, -2, 4, ['#e2574c', '#3d8fd1', '#f2c230'][Math.floor(r() * 3)]); line(c, [-w / 2 + 4, h / 2 - 6, w / 2 - 4, h / 2 - 8], '#5bb36a', 2);
        circle(c, 0, -h / 2 + 2, 2, '#d33');
        c.restore();
      }
      c.fillStyle = '#9b6f40'; c.fillRect(T, T - 12, W - 2 * T, 6);
    },
    pad(c, room, W, T) {                  // soft blue pads along the wall of the gym
      c.fillStyle = '#e4e8ee'; c.fillRect(0, 0, W, T);
      for (let x = T; x < W - T; x += 48) rr(c, x + 2, T - 34, 44, 30, 6, grad(c, T - 34, T - 4, ['#3d74c4', '#2c5aa0']), '#1f3f73', 1.5);
      c.fillStyle = '#f2c230'; c.fillRect(T, 14, W - 2 * T, 5);
    },
    concrete(c, room, W, T) {             // grey wall with a water pipe: the guard's small room
      c.fillStyle = grad(c, 0, T, ['#d2d0c8', '#bdbab0']); c.fillRect(0, 0, W, T);
      const r = rng(91);
      for (let i = 0; i < 260; i++) circle(c, r() * W, r() * T, 0.8 + r(), 'rgba(0,0,0,.07)');
      rr(c, 0, 18, W, 7, 3, '#8f969c', '#5f666c', 1); for (let x = 120; x < W; x += 260) rr(c, x, 15, 10, 13, 2, '#6f777d');
      c.fillStyle = '#9d9a90'; c.fillRect(T, T - 8, W - 2 * T, 8);
    },
  };

  // ---- around an outdoor place (room.around) ----------------------------------------------------------
  function hedges(c, W, H, T, seed) {
    c.fillStyle = '#3c8443';
    c.fillRect(0, T, T, H - T); c.fillRect(W - T, T, T, H - T); c.fillRect(0, H - T, W, T);
    const r = rng(seed);
    for (let i = 0; i < 190; i++) {
      const side = i % 3, x = side === 0 ? r() * T : side === 1 ? W - T + r() * T : r() * W, y = side === 2 ? H - T + r() * T : T + r() * (H - T), k = 10 + r() * 8;
      circle(c, x, y, k, ['#3f8f47', '#357c3c', '#4aa052'][i % 3]);
      circle(c, x - k * 0.3, y - k * 0.3, k * 0.45, 'rgba(160,225,130,.28)');
    }
  }
  const AROUND = {
    school(c, room, W, H, T) {            // the school building along the top; a railing fence and trees round the yard
      c.fillStyle = grad(c, 0, T, ['#f1e2c4', '#e3d1ae']); c.fillRect(0, 0, W, T);
      c.fillStyle = '#b85a43'; c.fillRect(0, 0, W, 13);
      for (let x = 0; x < W; x += 22) { c.fillStyle = (x / 22) % 2 ? '#c66a52' : '#ab4f3a'; c.fillRect(x, 0, 21, 10); }
      c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(0, 13, W, 3);
      c.fillStyle = '#c4b18b'; c.fillRect(0, T - 9, W, 9);
      for (let x = 40; x < W - 60; x += 150) if (!room.doors.some(d => d.y === 0 && Math.abs(d.x * T + 32 - (x + 40)) < 110)) {
        rr(c, x - 3, 19, 86, 34, 4, '#fff7e6', '#8b775c', 1.5);
        rr(c, x, 22, 80, 28, 3, grad(c, 22, 50, ['#b9e2f6', '#8fc6e6']));
        line(c, [x + 40, 22, x + 40, 50], '#fff7e6', 3); line(c, [x + 8, 44, x + 20, 28], 'rgba(255,255,255,.7)', 3);
      }
      // trees behind a yellow wall with dark railings
      const r = rng(5);
      c.fillStyle = '#3f7d45'; c.fillRect(0, T, T, H - T); c.fillRect(W - T, T, T, H - T); c.fillRect(0, H - T, W, T);
      for (let i = 0; i < 120; i++) { const side = i % 3, x = side === 0 ? r() * T * 0.6 : side === 1 ? W - r() * T * 0.6 : r() * W, y = side === 2 ? H - r() * T * 0.5 : T + r() * (H - T); circle(c, x, y, 12 + r() * 8, ['#3f8f47', '#357c3c', '#4aa052'][i % 3]); }
      const wall = '#efd27a', dark = '#b59434';
      c.fillStyle = wall; c.fillRect(T - 16, T, 16, H - 2 * T + 16); c.fillRect(W - T, T, 16, H - 2 * T + 16); c.fillRect(T - 16, H - T, W - 2 * T + 32, 16);
      c.fillStyle = dark; c.fillRect(T - 16, T, 3, H - 2 * T + 16); c.fillRect(W - T + 13, T, 3, H - 2 * T + 16); c.fillRect(T - 16, H - T + 13, W - 2 * T + 32, 3);
      for (let y = T + 6; y < H - T; y += 14) { line(c, [T - 26, y, T - 26, y + 10], '#3b3f46', 3); line(c, [W - T + 26, y, W - T + 26, y + 10], '#3b3f46', 3); }
      for (let x = T; x < W - T; x += 14) line(c, [x, H - T + 26, x, H - T + 36], '#3b3f46', 3);
      line(c, [T - 26, T, T - 26, H - T + 30, W - T + 26, H - T + 30, W - T + 26, T], '#3b3f46', 2.5);
    },
    house(c, room, W, H, T) {             // the back of a tube house: yellow plaster, green shutters; a brick wall with flowers
      c.fillStyle = grad(c, 0, T, ['#f6d985', '#ecc566']); c.fillRect(0, 0, W, T);
      c.fillStyle = '#9c4a32'; c.fillRect(0, 0, W, 8);
      for (let x = 0; x < W; x += 18) { c.fillStyle = (x / 18) % 2 ? '#b65a3c' : '#a24e34'; c.beginPath(); c.arc(x + 9, 8, 9, 0, Math.PI); c.fill(); }
      for (const wx of room.windows || []) {
        const x = wx * T;
        rr(c, x - 34, 16, 68, 40, 3, '#fdf3dc', '#9b7a3e', 1.5);
        rr(c, x - 30, 19, 28, 34, 2, '#3f8a5e', '#2c5f40', 1); rr(c, x + 2, 19, 28, 34, 2, '#3f8a5e', '#2c5f40', 1);
        for (let y = 23; y < 51; y += 5) { line(c, [x - 27, y, x - 5, y], 'rgba(255,255,255,.28)', 1.5); line(c, [x + 5, y, x + 27, y], 'rgba(255,255,255,.28)', 1.5); }
      }
      rr(c, W - 2.2 * T, 14, 54, 30, 4, '#f4f5f2', '#9aa0a3', 1.5); for (let y = 20; y < 40; y += 5) line(c, [W - 2.2 * T + 6, y, W - 2.2 * T + 48, y], '#c5cacc', 1.4);   // a fan of the air conditioner
      rr(c, 2.0 * T, 0, 8, T, 3, '#9aa0a3');                                                                                                           // a drainpipe
      // brick walls round the garden, pink bougainvillea over them
      c.fillStyle = '#a4553d'; c.fillRect(0, T, T, H - T); c.fillRect(W - T, T, T, H - T); c.fillRect(0, H - T, W, T);
      for (let y = T; y < H; y += 12) for (let x = (y / 12) % 2 ? -12 : 0; x < W; x += 24) {
        if (y < H - T && x > T && x < W - T - 24) continue;
        c.fillStyle = shade('#b3604a', ((x * 7 + y * 13) % 10) / 100 - 0.05); c.fillRect(x + 1, y + 1, 22, 10);
      }
      c.fillStyle = '#d8c7a6'; c.fillRect(T - 6, T, 6, H - 2 * T + 6); c.fillRect(W - T, T, 6, H - 2 * T + 6); c.fillRect(T - 6, H - T, W - 2 * T + 12, 6);
      const r = rng(17);
      for (let i = 0; i < 70; i++) {
        const side = i % 3, x = side === 0 ? T * (0.2 + r() * 0.8) : side === 1 ? W - T * (0.2 + r() * 0.8) : T + r() * (W - 2 * T), y = side === 2 ? H - T * (0.3 + r() * 0.6) : T + 10 + r() * (H - 2 * T);
        circle(c, x, y, 9 + r() * 6, ['#3f8f47', '#4aa052'][i % 2]);
        for (let k = 0; k < 4; k++) circle(c, x + (r() - 0.5) * 16, y + (r() - 0.5) * 14, 3.2, ['#e44d9a', '#f06fb0', '#d63384'][k % 3]);
      }
    },
  };

  A.room = function (c, room, T) {
    const W = 20 * T, H = 9 * T;
    FLOORS[room.floor](c, T);
    if (room.outdoor) {
      (AROUND[room.around] || AROUND.school)(c, room, W, H, T);
      c.fillStyle = 'rgba(0,0,0,.14)'; c.fillRect(T, T, W - 2 * T, 6);
    } else {
      (WALLS[room.wallStyle] || WALLS.plain)(c, room, W, T);
      const dark = shade(room.wall, -0.34);
      c.fillStyle = dark;
      c.fillRect(0, 0, W, 9); c.fillRect(0, T, T, H - T); c.fillRect(W - T, T, T, H - T); c.fillRect(0, H - T, W, T);
      c.fillStyle = shade(room.wall, -0.44); c.fillRect(0, 0, W, 3);
      c.fillStyle = shade(room.wall, -0.2);
      c.fillRect(T - 7, T, 7, H - 2 * T); c.fillRect(W - T, T, 7, H - 2 * T); c.fillRect(T - 7, H - T, W - 2 * T + 14, 7);
      c.fillStyle = grad(c, T, T + 28, ['rgba(0,0,0,.22)', 'rgba(0,0,0,0)']); c.fillRect(T, T, W - 2 * T, 28);
    }
    for (const d of room.doors) doorway(c, room, d, T);
  };
  // What a room may name: tests/rooms.test.js checks every room against these.
  A.styles = { get floors() { return Object.keys(FLOORS); }, get walls() { return Object.keys(WALLS); }, get around() { return Object.keys(AROUND); } };
  // A case may bring room styles of its own (in its art.js): { floors: { name(c, T) }, walls: { name(c, room, W, T) },
  // around: { name(c, room, W, H, T) } }. A name that exists already is refused, so no case changes another's rooms.
  const addTo = (into, more, what) => {
    for (const k in more || {}) if (k in into) throw new Error(what + ' ' + k + ' exists already');
    Object.assign(into, more || {});
  };
  A.addStyles = function (s) { addTo(FLOORS, s.floors, 'floor'); addTo(WALLS, s.walls, 'wall'); addTo(AROUND, s.around, 'around'); };

  // Door signs and bobbing arrows, drawn over everything else. marked(door): from level 1 of "Tự điều tra",
  // a door to a room not visited yet gets a yellow "!" at the end of its sign.
  A.doors = function (c, room, T, time, marked) {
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
      rr(c, sx - w / 2, sy - 12, w, 24, 7, '#fffaf0', '#5b4630');
      text(c, d.name, sx, sy + 1, 15, '#3a2a1a', 'center', true);
      if (marked && marked(d)) {
        const mx = sx + w / 2 + 14 > 20 * T - 14 ? sx - w / 2 - 14 : sx + w / 2 + 14;
        A.mark(c, mx, sy, time);
      }
      c.save(); c.translate(ax, ay); c.rotate(rot);
      poly(c, [0, -9, 9, 5, -9, 5], 'rgba(255,214,90,.95)', '#7a5a10', 2);
      c.restore();
    }
  };

  // ---- furniture and objects ----------------------------------------------------------------------
  const WOOD = '#dcb681', DARK = '#93683f', METAL = '#a3a9b3';
  const BOOKS = ['#d9534f', '#3f7fd6', '#4f9a6b', '#f0b429', '#8e5bb5', '#e8833a', '#2f9e8f'];

  function books(c, x, y, w, h, seed) {
    const r = rng(seed);
    rr(c, x, y, w, h, 2, '#3a281a');
    for (let bx = x + 3; bx < x + w - 6;) {
      const bw = 6 + Math.floor(r() * 6), bh = h - 4 - Math.floor(r() * (h * 0.3)), col = BOOKS[Math.floor(r() * BOOKS.length)];
      if (bx + bw > x + w - 3) break;
      if (r() < 0.12) { bx += 5; continue; }
      rr(c, bx, y + h - bh - 1, bw, bh, 1, col); c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(bx + 1, y + h - bh + 3, bw - 2, 2);
      bx += bw + 1;
    }
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x, y, w, 3);
  }
  function notebook(c, x, y, w, h) {
    rr(c, x, y, w, h, 2, '#fffdf5', '#9a927f', 1.2); line(c, [x + w / 2, y + 1, x + w / 2, y + h - 1], '#b9b2a0', 1.2);
    for (let i = 1; i < 4; i++) { line(c, [x + 3, y + i * h / 4, x + w / 2 - 3, y + i * h / 4], '#b8c4d6', 1); line(c, [x + w / 2 + 3, y + i * h / 4, x + w - 3, y + i * h / 4], '#b8c4d6', 1); }
  }
  function leaf(c, x, y, len, ang, col) {
    c.save(); c.translate(x, y); c.rotate(ang);
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * 0.5, -len * 0.42, len, 0); c.quadraticCurveTo(len * 0.5, len * 0.42, 0, 0);
    c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(20,70,30,.55)'; c.lineWidth = 1.2; c.stroke();
    line(c, [2, 0, len - 3, 0], 'rgba(255,255,255,.28)', 1.2);
    c.restore();
  }
  // A round clump of leaves: dark base, lighter top, a few highlights.
  function foliage(c, x, y, r, seed) {
    const k = rng(seed);
    circle(c, x, y, r, '#2f7d3d');
    for (let i = 0; i < 7; i++) { const a = i * 0.9 + k(), d = r * 0.62; circle(c, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.9, r * 0.5, i % 2 ? '#3a8f48' : '#33853f'); }
    circle(c, x - r * 0.12, y - r * 0.18, r * 0.72, '#46a355');
    for (let i = 0; i < 5; i++) circle(c, x - r * 0.35 + k() * r * 0.6, y - r * 0.5 + k() * r * 0.45, r * (0.14 + k() * 0.12), 'rgba(170,230,140,.5)');
    for (let i = 0; i < 6; i++) { const a = k() * 6.28, d = k() * r * 0.75; c.beginPath(); c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, r * 0.22, 0.2, 1.7); c.strokeStyle = 'rgba(20,80,35,.3)'; c.lineWidth = 1.5; c.stroke(); }
  }
  function silverCup(c, x, y, s, col) {
    const d = shade(col, -0.3);
    rr(c, x - 7 * s, y + 9 * s, 14 * s, 4 * s, 1, d); rr(c, x - 2.5 * s, y + 3 * s, 5 * s, 7 * s, 1, col, d, 1);
    c.beginPath(); c.moveTo(x - 8 * s, y - 9 * s); c.lineTo(x + 8 * s, y - 9 * s); c.quadraticCurveTo(x + 7 * s, y + 4 * s, x, y + 4 * s); c.quadraticCurveTo(x - 7 * s, y + 4 * s, x - 8 * s, y - 9 * s);
    c.fillStyle = col; c.fill(); c.strokeStyle = d; c.lineWidth = 1.2; c.stroke();
    c.beginPath(); c.arc(x - 9 * s, y - 4 * s, 4 * s, 1.2, 4.6); c.stroke(); c.beginPath(); c.arc(x + 9 * s, y - 4 * s, 4 * s, -1.5, 1.9); c.stroke();
    line(c, [x - 4 * s, y - 6 * s, x - 3 * s, y], 'rgba(255,255,255,.75)', 1.6 * s);
  }
  function monitor(c, x, y, w, h, screen) {
    rr(c, x + w / 2 - 5, y + h - 2, 10, 9, 1, '#3a3f4a'); rr(c, x + w / 2 - 14, y + h + 5, 28, 5, 2, '#2a2e37');
    rr(c, x, y, w, h, 4, '#262a33', '#0e1014', 1.5); rr(c, x + 4, y + 4, w - 8, h - 9, 2, screen);
    line(c, [x + 8, y + h - 10, x + 18, y + 8], 'rgba(255,255,255,.18)', 3);
  }

  const PROPS = {
    desk(c, x, y, w, h) {
      block(c, x, y, w, h, 15, WOOD, { legs: true, grain: true });
      notebook(c, x + 14, y - 8, 34, 22);
      c.save(); c.translate(x + w - 34, y + 4); c.rotate(-0.5);
      rr(c, 0, 0, 24, 5, 1, '#f3c13a', '#9a7410', 1); poly(c, [24, 0, 30, 2.5, 24, 5], '#f1d7b0', '#9a7410', 1); rr(c, -4, 0, 5, 5, 1, '#f08aa8'); c.restore();
    },
    tdesk(c, x, y, w, h) {
      block(c, x, y, w, h, 22, DARK, { grain: true });
      for (const dx of [10, w / 2 + 4]) { rr(c, x + dx, y + h - 17, w / 2 - 14, 12, 3, null, 'rgba(40,22,8,.45)', 1.5); circle(c, x + dx + (w / 2 - 14) / 2, y + h - 11, 2.4, '#f1cf73'); }
      notebook(c, x + 16, y - 14, 40, 26);
      rr(c, x + w - 62, y - 6, 44, 9, 2, '#3f7fd6', '#274f8c', 1); rr(c, x + w - 58, y - 14, 40, 9, 2, '#d9534f', '#8f2f2c', 1); rr(c, x + w - 60, y - 22, 36, 9, 2, '#4f9a6b', '#2f6444', 1);
      circle(c, x + w / 2 + 6, y + 6, 7, '#e2473f', '#8f2520', 1.2); line(c, [x + w / 2 + 6, y - 1, x + w / 2 + 8, y - 5], '#5a3a1a', 2); leaf(c, x + w / 2 + 8, y - 4, 8, -0.3, '#4f9a6b');
    },
    table(c, x, y, w, h) {
      block(c, x, y, w, h, 20, DARK, { legs: true, grain: true });
      rr(c, x + 18, y - 12, 50, 34, 3, '#3f6f9a', '#234', 1.5); rr(c, x + 22, y - 8, 42, 26, 2, null, 'rgba(255,255,255,.35)', 1.2); rr(c, x + 30, y - 2, 26, 10, 2, '#f1e7cf');
      rr(c, x + w - 74, y - 6, 54, 34, 3, '#7a4a2a', '#432', 1.5); rr(c, x + w - 68, y, 42, 22, 2, '#f1e7cf'); circle(c, x + w - 56, y + 9, 5, '#f2c9a0'); circle(c, x + w - 42, y + 9, 5, '#e8b98c');
    },
    arttable(c, x, y, w, h) {
      block(c, x, y, w, h, 18, '#eee8da', { legs: true });
      for (const [dx, dy, r, col] of [[w * 0.48, 14, 9, 'rgba(217,83,79,.55)'], [w * 0.56, 30, 6, 'rgba(63,127,214,.5)'], [w * 0.4, 34, 5, 'rgba(79,154,107,.55)']]) circle(c, x + dx, y - 18 + dy, r, col);
      rr(c, x + 12, y - 10, 58, 40, 2, '#fff', '#a39c8c', 1.2);
      c.strokeStyle = '#d9534f'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 20, y + 16); c.quadraticCurveTo(x + 34, y - 6, x + 46, y + 10); c.quadraticCurveTo(x + 54, y + 22, x + 62, y + 2); c.stroke();
      // the tube of glue, with a smear of gold
      c.save(); c.translate(x + w - 62, y + 12); c.rotate(-0.4);
      rr(c, 0, 0, 42, 15, 4, '#f6f6f2', '#777', 1.5); rr(c, 42, 3.5, 9, 8, 2, '#d33'); rr(c, 9, 2.5, 16, 10, 2, '#e6b422'); c.restore();
      ell(c, x + w - 30, y + 22, 9, 4, 'rgba(230,180,34,.75)');
      line(c, [x + 94, y - 4, x + 122, y + 20], '#7a5536', 4); line(c, [x + 120, y + 18, x + 126, y + 23], '#e6b422', 5);
    },
    counter(c, x, y, w, h) {
      block(c, x, y, w, h, 26, '#bb8d5f');
      for (let i = 0; i < 3; i++) rr(c, x + 8 + i * ((w - 16) / 3), y + h - 20, (w - 16) / 3 - 6, 15, 3, null, 'rgba(50,28,10,.4)', 1.5);
      monitor(c, x + w - 76, y - 50, 54, 36, grad(c, y - 50, y - 14, ['#9fd0f0', '#6fa9d8']));
      rr(c, x + w - 72, y + 2, 40, 9, 2, '#3a3f4a');
      rr(c, x + 14, y - 8, 36, 10, 2, '#4f9a6b', '#2f6444', 1); rr(c, x + 18, y - 17, 34, 10, 2, '#d9534f', '#8f2f2c', 1); rr(c, x + 16, y - 26, 30, 10, 2, '#f0b429', '#9a7410', 1);
      rr(c, x + 70, y - 6, 26, 18, 2, '#fffdf5', '#9a927f', 1.2);
    },
    gdesk(c, x, y, w, h) {
      block(c, x, y, w, h, 22, METAL);
      monitor(c, x + w - 88, y - 56, 66, 44, '#10131a');
      text(c, 'CAMERA 2', x + w - 55, y - 40, 8, '#7d8a9a', 'center', true); text(c, 'NO SIGNAL', x + w - 55, y - 29, 9, '#f06a6a', 'center', true);
      rr(c, x + 18, y - 14, 60, 38, 3, '#2f6a44', '#1c3a24', 1.5); rr(c, x + 24, y - 8, 48, 26, 2, '#f7f2e2');
      for (let i = 0; i < 3; i++) line(c, [x + 30, y + i * 7, x + (i === 2 ? 56 : 66), y + i * 7], '#9aa', 1.2);
      rr(c, x + 88, y - 2, 20, 16, 3, '#fff', '#99a', 1.2); ell(c, x + 98, y, 8, 3, '#7a4a2a');
    },
    shelf(c, x, y, w, h) {
      const z = 46, rows = 3, rh = (h + z - 20) / rows;
      upright(c, x, y, w, h, z, '#80593a');
      for (let i = 0; i < rows; i++) books(c, x + 6, y - z + 14 + i * rh, w - 12, rh - 5, 31 + i * 17 + Math.round(x));
    },
    cshelf(c, x, y, w, h) {
      upright(c, x, y, w, h, 30, '#a9794d');
      const rh = (h + 30 - 18) / 3;
      for (let i = 0; i < 3; i++) rr(c, x + 6, y - 18 + i * rh, w - 12, rh - 5, 2, '#4a3220');
      rr(c, x + 10, y - 12, 18, rh - 12, 2, '#3f7fd6'); rr(c, x + 30, y - 9, 10, rh - 15, 2, '#f0b429'); rr(c, x + 42, y - 13, 9, rh - 11, 2, '#d9534f');
      rr(c, x + 12, y - 12 + rh + 6, 38, rh - 20, 3, '#fffdf5', '#9a927f', 1.2);
      // the class camera
      const cy = y - 18 + 2 * rh + (rh - 5) / 2 + 2;
      rr(c, x + 11, cy - 13, 42, 26, 5, '#2b2e36', '#0e1014', 1.5); rr(c, x + 16, cy - 18, 13, 7, 2, '#2b2e36'); rr(c, x + 43, cy - 10, 6, 4, 1, '#f0b429');
      circle(c, x + 32, cy, 10, '#555b66', '#0e1014', 1.5); circle(c, x + 32, cy, 6, '#1d2733'); circle(c, x + 32, cy, 3.5, '#8fd0f0'); circle(c, x + 30, cy - 2, 1.4, '#fff');
    },
    cabinet(c, x, y, w, h) {
      const z = 62;
      upright(c, x, y, w, h, z, '#70502f', 7);
      rr(c, x + 8, y - z + 10, w - 16, h + z - 36, 4, grad(c, y - z, y + h, ['#e3f4fb', '#c3e2f0']), '#3b2717', 1.5);
      line(c, [x + 8, y - z + (h + z) * 0.42, x + w - 8, y - z + (h + z) * 0.42], 'rgba(255,255,255,.75)', 2);
      // the open glass door, and the empty stand where the trophy should be
      poly(c, [x + w - 8, y - z + 10, x + w + 30, y - z + 22, x + w + 30, y + h - 8, x + w - 8, y + h - 26], 'rgba(220,242,252,.5)', '#3b2717', 2);
      line(c, [x + w + 2, y - z + 30, x + w + 18, y - z + 52], 'rgba(255,255,255,.85)', 3);
      rr(c, x + w / 2 - 36, y + h - 50, 72, 17, 3, '#8a623f', '#3b2717', 1.5); rr(c, x + w / 2 - 24, y + h - 61, 48, 13, 3, '#a87b52', '#3b2717', 1.5);
      ell(c, x + w / 2, y + h - 60, 16, 3.5, 'rgba(60,35,15,.35)');
      line(c, [x + 26, y - z + 22, x + 46, y - z + 46], 'rgba(255,255,255,.85)', 3); line(c, [x + 38, y - z + 22, x + 50, y - z + 36], 'rgba(255,255,255,.6)', 2);
      rr(c, x + w / 2 - 42, y + h - 21, 84, 15, 3, grad(c, y + h - 21, y + h - 6, ['#f6da8a', '#dcae45']), '#7a5a10', 1.5); text(c, 'CHAMPIONS', x + w / 2, y + h - 13, 10, '#5b4310', 'center', true);
    },
    cups(c, x, y, w, h) {
      const z = 34, n = Math.max(2, Math.round((h + z - 10) / 46)), rh = (h + z - 14) / n;
      upright(c, x, y, w, h, z, '#80593a');
      for (let i = 0; i < n; i++) {
        const ry = y - z + 12 + i * rh;
        rr(c, x + 5, ry, w - 10, rh - 5, 2, grad(c, ry, ry + rh, ['#e3f4fb', '#c8e4f0']), '#4a3220', 1);
        silverCup(c, x + w / 2, ry + (rh - 5) / 2 - 1, Math.min(1.15, (rh - 8) / 30), i % 3 === 1 ? '#d9a55a' : '#c9cfd8');
      }
    },
    lockers(c, x, y, w, h) {
      const z = 52, n = Math.round(w / 40);
      upright(c, x, y, w, h, z, '#5b7fa8');
      for (let i = 0; i < n; i++) {
        const lx = x + 4 + i * ((w - 8) / n), lw = (w - 8) / n - 4, ly = y - z + 12;
        rr(c, lx, ly, lw, h + z - 18, 3, grad(c, ly, y + h, [i % 2 ? '#88abd0' : '#7a9fc6', i % 2 ? '#7195bd' : '#658bb3']), '#2c4460', 1.5);
        for (let k = 0; k < 3; k++) line(c, [lx + 7, ly + 9 + k * 5, lx + lw - 7, ly + 9 + k * 5], '#2c4460', 2);
        rr(c, lx + lw / 2 - 8, ly + 28, 16, 9, 2, '#f7f3e8', '#2c4460', 1);
        rr(c, lx + lw - 10, ly + 50, 5, 12, 2, '#e7c36a', '#8a6a1c', 1);
        line(c, [lx + 3, ly + 3, lx + 3, y + h - 12], 'rgba(255,255,255,.25)', 2);
      }
    },
    paints(c, x, y, w, h) {
      block(c, x, y, w, h, 36, '#c9a276');
      rr(c, x + 6, y + h - 28, w - 12, 9, 2, 'rgba(50,28,10,.3)');
      const cols = ['#d9534f', '#3f7fd6', '#ffffff', '#4f9a6b', '#e6b422'];
      cols.forEach((col, i) => {
        const px = x + 18 + i * ((w - 36) / (cols.length - 1));
        rr(c, px - 11, y - 30, 22, 24, 4, '#f1f1ee', '#777', 1.5); ell(c, px, y - 30, 11, 4, col, '#777', 1.2); ell(c, px - 3, y - 31, 4, 1.5, 'rgba(255,255,255,.5)');
        line(c, [px - 6, y - 20, px - 6, y - 12], col === '#ffffff' ? '#ddd' : col, 4);
      });
      rr(c, x + 14, y + 2, 26, 22, 4, '#8fb7cf', '#55788c', 1.5);
      for (let i = 0; i < 4; i++) { line(c, [x + 20 + i * 5, y + 6, x + 16 + i * 7, y - 16], '#8a623f', 2.5); line(c, [x + 16 + i * 7, y - 16, x + 15 + i * 7.3, y - 22], BOOKS[i], 4); }
    },
    box(c, x, y, w, h) {
      block(c, x, y, w, h, 28, '#cda066', { r: 3 });
      poly(c, [x + 4, y - 28, x + w / 2 - 3, y - 28, x + w / 2 - 10, y - 12, x + 2, y - 14], '#dcb480', '#8a643a', 1.5);
      poly(c, [x + w - 4, y - 28, x + w / 2 + 3, y - 28, x + w / 2 + 10, y - 12, x + w - 2, y - 14], '#d4aa72', '#8a643a', 1.5);
      rr(c, x + w / 2 - 20, y - 22, 26, 14, 5, '#b4638f'); rr(c, x + w / 2 - 2, y - 24, 22, 14, 5, '#5b8fd0');
      line(c, [x + w / 2, y + h * 0.5 - 26, x + w / 2, y + h], 'rgba(240,225,190,.9)', 9);
      rr(c, x + 12, y + h - 26, w - 24, 19, 2, '#fbf7ea', '#777', 1.2); text(c, 'OLD CLOTHES', x + w / 2, y + h - 16, 10, '#333', 'center', true);
    },
    plant(c, x, y, w, h) {
      const cx = x + w / 2, by = y + h;
      shadow(c, cx, by - 3, w / 2 + 2, 6);
      for (const [a, len, col] of [[-2.5, 30, '#3a8f48'], [-0.65, 30, '#3a8f48'], [-2.05, 36, '#46a355'], [-1.1, 36, '#46a355'], [-1.57, 42, '#56b565'], [-2.85, 22, '#2f7d3d'], [-0.3, 22, '#2f7d3d']]) leaf(c, cx, by - 30, len, a, col);
      poly(c, [cx - 15, by - 32, cx + 15, by - 32, cx + 11, by - 5, cx - 11, by - 5], grad(c, by - 32, by - 5, ['#c97a4e', '#a8593a']), '#7a3f22', 1.5);
      rr(c, cx - 17, by - 35, 34, 8, 3, '#d68a5c', '#7a3f22', 1.5); line(c, [cx - 11, by - 26, cx - 9, by - 10], 'rgba(255,255,255,.25)', 3);
    },
    bench(c, x, y, w, h) {
      block(c, x, y, w, h, 13, '#cc9860', { legs: true, r: 3 });
      for (let i = 1; i < 3; i++) line(c, [x + 4, y - 13 + i * h / 3, x + w - 4, y - 13 + i * h / 3], 'rgba(70,40,12,.35)', 2);
      for (const bx of [x + 10, x + w - 10]) for (const byy of [y - 8, y + h - 20]) circle(c, bx, byy, 2, '#8a8f98');
    },
    chair(c, x, y, w, h) {
      shadow(c, x + w / 2, y + h - 1, w / 2 + 3, 6);
      for (const lx of [x + 3, x + w - 8]) rr(c, lx, y + h - 16, 5, 16, 2, '#4a5568');
      rr(c, x, y - 6, w, h - 6, 5, grad(c, y - 6, y + h, ['#6c93bb', '#587da6']), '#2c4460', 1.5);
      rr(c, x + 2, y - 40, w - 4, 26, 6, grad(c, y - 40, y - 14, ['#7fa3c8', '#6289b2']), '#2c4460', 1.5);
      line(c, [x + 7, y - 34, x + w - 7, y - 34], 'rgba(255,255,255,.35)', 2);
    },
    stool(c, x, y, w, h) {
      shadow(c, x + w / 2, y + h, w / 2 + 2, 5);
      for (const lx of [x + 5, x + w / 2 - 2, x + w - 9]) rr(c, lx, y + 2, 4, h - 2, 2, '#7a5536');
      ell(c, x + w / 2, y + 1, w / 2, h / 2.6, '#a8804f'); ell(c, x + w / 2, y - 3, w / 2, h / 2.6, '#dcb681', '#8a623f', 1.5);
      ell(c, x + w / 2 - 4, y - 5, w / 4, h / 7, 'rgba(255,255,255,.3)');
    },
    bed(c, x, y, w, h) {
      block(c, x, y, w, h, 18, '#f3efe4', { r: 6 });
      rr(c, x + 58, y - 18, w - 59, h, 6, grad(c, y - 18, y + h - 18, ['#5b84bd', '#4669a0']), '#2f4a7a', 1.5);
      for (let i = 0; i < 3; i++) line(c, [x + 76 + i * 36, y - 14, x + 76 + i * 36, y + h - 22], 'rgba(255,255,255,.18)', 6);
      rr(c, x + 58, y - 18, 14, h, 4, '#f7f4ec', '#b9b4a6', 1);
      rr(c, x + 8, y - 10, 42, h - 18, 10, '#fff', '#c5c0b2', 1.5); line(c, [x + 14, y - 2, x + 40, y - 2], 'rgba(0,0,0,.06)', 3);
    },
    kettle(c, x, y, w, h) {
      block(c, x, y, w, h, 24, WOOD, { grain: true });
      const cx = x + w / 2 + 4;
      rr(c, cx - 13, y - 42, 26, 24, 7, grad(c, y - 42, y - 18, ['#e86a62', '#c94a44']), '#8a2a27', 1.5); rr(c, cx - 8, y - 46, 16, 6, 3, '#8a2a27');
      c.beginPath(); c.arc(cx + 14, y - 30, 8, -1.2, 1.2); c.strokeStyle = '#8a2a27'; c.lineWidth = 3.5; c.stroke();
      poly(c, [cx - 12, y - 36, cx - 21, y - 40, cx - 12, y - 30], '#c94a44', '#8a2a27', 1.2); line(c, [cx - 6, y - 38, cx - 6, y - 24], 'rgba(255,255,255,.4)', 3);
      rr(c, x + 6, y - 14, 14, 13, 3, '#fff', '#99a', 1.2); ell(c, x + 13, y - 13, 5.5, 2, '#b98b5e');
    },
    easel(c, x, y, w, h) {
      shadow(c, x + w / 2, y + h, w / 2, 6);
      line(c, [x + 8, y + h, x + w / 2 - 4, y - 66], '#8a623f', 5); line(c, [x + w - 8, y + h, x + w / 2 + 4, y - 66], '#8a623f', 5); line(c, [x + w / 2, y + h - 10, x + w / 2, y - 66], '#7a5536', 4);
      rr(c, x + 2, y - 54, w - 4, 62, 2, '#fffdf6', '#8a623f', 2);
      c.fillStyle = '#bfe3f5'; c.fillRect(x + 5, y - 51, w - 10, 30); c.fillStyle = '#8fcf74'; c.fillRect(x + 5, y - 21, w - 10, 26);
      circle(c, x + w - 18, y - 40, 7, '#ffd84a'); poly(c, [x + 8, y - 21, x + 24, y - 40, x + 40, y - 21], '#7fa6a0');
      rr(c, x + 2, y + 8, w - 4, 5, 2, '#a8804f', '#6b4a2f', 1);
    },
    sink(c, x, y, w, h) {
      block(c, x, y, w, h, 22, '#f1f1ee');
      rr(c, x + 7, y - 14, w - 14, h - 22, 9, grad(c, y - 14, y + h - 36, ['#b9d6e2', '#d9ecf2']), '#8aa', 1.5);
      circle(c, x + w / 2, y + h / 2 - 22, 3, '#789');
      rr(c, x + w / 2 - 3, y - 26, 6, 14, 3, '#9aa3ad', '#667', 1); rr(c, x + w / 2 - 3, y - 28, 14, 6, 3, '#9aa3ad', '#667', 1);
      circle(c, x + 10, y - 20, 4, '#e2473f'); circle(c, x + w - 10, y - 20, 4, '#3f7fd6');
    },
    tree(c, x, y, w, h) {
      const cx = x + w / 2, by = y + h;
      shadow(c, cx, by - 2, w / 2 + 12, 10);
      c.beginPath(); c.moveTo(cx - 9, by - 46); c.quadraticCurveTo(cx - 10, by - 14, cx - 17, by - 3); c.lineTo(cx + 17, by - 3); c.quadraticCurveTo(cx + 10, by - 14, cx + 9, by - 46); c.closePath();
      c.fillStyle = grad(c, by - 46, by, ['#8a623f', '#6e4a2d']); c.fill(); c.strokeStyle = '#4a3220'; c.lineWidth = 1.5; c.stroke();
      line(c, [cx - 3, by - 40, cx - 5, by - 10], 'rgba(40,22,8,.3)', 2); line(c, [cx + 4, by - 34, cx + 6, by - 14], 'rgba(255,255,255,.14)', 2);
      foliage(c, cx - 30, by - 70, 30, 3); foliage(c, cx + 31, by - 72, 31, 8); foliage(c, cx, by - 98, 38, 5); foliage(c, cx, by - 62, 30, 12);
      for (const [dx, dy] of [[-34, -64], [22, -88], [36, -62], [-8, -108], [4, -56]]) circle(c, cx + dx, by + dy, 4, '#f26b5e', '#a8362c', 1);
    },
    bush(c, x, y, w, h) {
      shadow(c, x + w / 2, y + h - 2, w / 2, 6);
      for (let i = 0; i < 4; i++) foliage(c, x + 16 + i * (w - 32) / 3, y + h / 2 - 6 - (i % 2) * 5, 21, 20 + i * 7);
      for (const [dx, dy] of [[14, -8], [40, 4], [66, -12], [88, 0]]) { for (let k = 0; k < 5; k++) circle(c, x + dx + Math.cos(k * 1.257) * 3.4, y + h / 2 + dy + Math.sin(k * 1.257) * 3.4, 2.4, '#fff5f8'); circle(c, x + dx, y + h / 2 + dy, 2, '#ffd84a'); }
    },
    goal(c, x, y, w, h) {
      shadow(c, x + w / 2, y + h, w / 2, 6);
      poly(c, [x, y - 50, x + w, y - 50, x + w, y + h, x, y + h], 'rgba(255,255,255,.16)');
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 1; c.beginPath();
      for (let gx = x + 12; gx < x + w; gx += 12) { c.moveTo(gx, y - 50); c.lineTo(gx, y + h - 2); }
      for (let gy = y - 38; gy < y + h; gy += 12) { c.moveTo(x, gy); c.lineTo(x + w, gy); }
      c.stroke();
      for (const px of [x, x + w]) { line(c, [px, y - 50, px, y + h], '#8f959e', 8); line(c, [px, y - 50, px, y + h], '#fff', 5); }
      line(c, [x, y - 50, x + w, y - 50], '#8f959e', 8); line(c, [x, y - 50, x + w, y - 50], '#fff', 5);
    },
    flag(c, x, y, w, h) {
      const cx = x + w / 2;
      shadow(c, cx, y + h, 14, 5); rr(c, cx - 11, y + h - 9, 22, 9, 3, '#b9b4a6', '#7d786b', 1.2);
      line(c, [cx, y + h - 6, cx, y - 104], '#7f868f', 6); line(c, [cx - 1, y + h - 6, cx - 1, y - 104], '#c5cbd3', 2.5); circle(c, cx, y - 106, 5, '#f1cf73', '#8a6a1c', 1.2);
      c.beginPath(); c.moveTo(cx + 3, y - 100); c.quadraticCurveTo(cx + 22, y - 106, cx + 34, y - 99); c.quadraticCurveTo(cx + 48, y - 92, cx + 62, y - 98);
      c.lineTo(cx + 62, y - 60); c.quadraticCurveTo(cx + 48, y - 54, cx + 34, y - 61); c.quadraticCurveTo(cx + 22, y - 68, cx + 3, y - 62); c.closePath();
      c.fillStyle = grad(c, y - 104, y - 56, ['#e3413a', '#c92f2a']); c.fill(); c.strokeStyle = '#8f1f1b'; c.lineWidth = 1.2; c.stroke();
      star(c, cx + 32, y - 80, 11, '#ffd84a');
    },
    hoop(c, x, y, w, h) {
      shadow(c, x + 18, y + h, 18, 6); rr(c, x + 6, y + h - 10, 24, 10, 3, '#4a5058');
      line(c, [x + 18, y + h - 6, x + 18, y - 76], '#5d646e', 7); line(c, [x + 16.5, y + h - 6, x + 16.5, y - 76], '#9aa2ad', 2.5);
      rr(c, x + 6, y - 114, 62, 44, 3, '#fdfdfb', '#4a5058', 2); rr(c, x + 24, y - 96, 26, 20, 1, null, '#e2473f', 2.5);
      c.strokeStyle = '#e8733a'; c.lineWidth = 4; c.beginPath(); c.ellipse(x + 37, y - 68, 17, 5.5, 0, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.2; c.beginPath();
      for (let i = -2; i <= 2; i++) { c.moveTo(x + 37 + i * 8, y - 66); c.lineTo(x + 37 + i * 4.5, y - 44); }
      c.moveTo(x + 23, y - 58); c.lineTo(x + 51, y - 58); c.moveTo(x + 26, y - 50); c.lineTo(x + 48, y - 50); c.stroke();
    },
    rack(c, x, y, w, h) {
      block(c, x, y, w, h, 30, METAL, { legs: true });
      rr(c, x + 4, y - 26, w - 8, h - 8, 4, 'rgba(40,45,55,.25)');
      for (let i = 0; i < 4; i++) {
        const bx = x + 20 + i * ((w - 40) / 3), by = y - 20 + (i % 2) * 4;
        if (i % 2) {
          circle(c, bx, by, 14, '#fff', '#333', 1.5); poly(c, [bx, by - 5, bx + 5, by - 1, bx + 3, by + 5, bx - 3, by + 5, bx - 5, by - 1], '#333');
          for (const a of [-1.57, -0.3, 0.95, 2.2, 3.45]) line(c, [bx + Math.cos(a) * 6, by + Math.sin(a) * 6, bx + Math.cos(a) * 13, by + Math.sin(a) * 13], '#333', 1.5);
        } else {
          circle(c, bx, by, 14, '#e8833a', '#8a4514', 1.5); line(c, [bx - 14, by, bx + 14, by], '#5a2c0c', 1.5); line(c, [bx, by - 14, bx, by + 14], '#5a2c0c', 1.5);
          c.beginPath(); c.arc(bx - 15, by, 11, -0.9, 0.9); c.strokeStyle = '#5a2c0c'; c.lineWidth = 1.5; c.stroke(); c.beginPath(); c.arc(bx + 15, by, 11, 2.25, 4.03); c.stroke();
        }
        circle(c, bx - 5, by - 6, 3, 'rgba(255,255,255,.45)');
      }
    },
    // --- flat things: walked over, or hung on the top wall ---
    rug(c, x, y, w, h) {
      rr(c, x, y, w, h, 14, 'rgba(62,92,150,.4)'); rr(c, x + 7, y + 7, w - 14, h - 14, 10, null, 'rgba(255,255,255,.5)', 2); rr(c, x + 14, y + 14, w - 28, h - 28, 7, null, 'rgba(255,255,255,.22)', 1.5);
      for (let fx = x + 10; fx < x + w - 6; fx += 9) { line(c, [fx, y - 1, fx, y - 6], 'rgba(62,92,150,.5)', 2); line(c, [fx, y + h + 1, fx, y + h + 6], 'rgba(62,92,150,.5)', 2); }
    },
    rope(c, x, y, w, h) {
      for (const px of [x, x + w]) { ell(c, px, y + 8, 9, 3.5, 'rgba(25,18,10,.25)'); rr(c, px - 4, y - 24, 8, 32, 3, grad(c, y - 24, y + 8, ['#f6da8a', '#c99b34']), '#7a5a10', 1.5); circle(c, px, y - 26, 6.5, '#f1cf73', '#7a5a10', 1.5); circle(c, px - 2, y - 28, 2, 'rgba(255,255,255,.7)'); }
      c.strokeStyle = '#7d1f24'; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y - 17); c.quadraticCurveTo(x + w / 2, y + 6, x + w, y - 17); c.stroke();
      c.strokeStyle = '#c23a40'; c.lineWidth = 4.5; c.beginPath(); c.moveTo(x, y - 18); c.quadraticCurveTo(x + w / 2, y + 5, x + w, y - 18); c.stroke();
    },
    banner(c, x, y, w, h) {
      rr(c, x, y, w, h, 5, '#fbf7ea', '#b9ae98', 2);
      for (let i = 0; i < 9; i++) poly(c, [x + 10 + i * (w - 20) / 9, y + 4, x + 10 + (i + 1) * (w - 20) / 9, y + 4, x + 10 + (i + 0.5) * (w - 20) / 9, y + 18], BOOKS[i % BOOKS.length]);
      text(c, 'SPORTS DAY', x + w / 2 - 24, y + h / 2 + 8, 30, '#d9534f', 'center', true);
      silverCup(c, x + w - 48, y + h / 2 + 6, 1.7, '#e6b422');
      circle(c, x + 30, y + h - 22, 9, '#fff', '#333', 1.5); circle(c, x + 30, y + h - 22, 3.5, '#333');
    },
    path(c, x, y, w, h) {
      rr(c, x, y, w, h, 10, '#ddd3bc'); const r = rng(Math.round(x + y));
      for (let i = 0; i < w * h / 500; i++) ell(c, x + 8 + r() * (w - 16), y + 6 + r() * (h - 12), 3 + r() * 5, 2 + r() * 3, i % 2 ? 'rgba(150,135,105,.28)' : 'rgba(255,255,255,.35)');
    },
    puddle(c, x, y, w, h) {
      ell(c, x + w / 2, y + h / 2, w / 2, h / 2, '#8a6a45'); ell(c, x + w / 2 - 4, y + h / 2 - 2, w / 2.5, h / 3, '#9c7a52'); ell(c, x + w / 2 - 14, y + h / 2 - 6, w / 6, h / 9, 'rgba(255,255,255,.25)');
      for (const [dx, dy] of [[w * 0.8, h * 0.9], [w * 0.1, h * 0.2], [w * 0.92, h * 0.3]]) ell(c, x + dx, y + dy, 6, 3.5, '#8a6a45');
    },
    ball(c, x, y, w, h) {
      const cx = x + w / 2, cy = y + h / 2;
      ell(c, cx, y + h + 1, 12, 4, 'rgba(25,18,10,.22)'); circle(c, cx, cy, 12, '#fff', '#333', 1.5); poly(c, [cx, cy - 4.5, cx + 4.3, cy - 1.4, cx + 2.6, cy + 3.6, cx - 2.6, cy + 3.6, cx - 4.3, cy - 1.4], '#333');
      for (const a of [-1.57, -0.3, 0.95, 2.2, 3.45]) line(c, [cx + Math.cos(a) * 5, cy + Math.sin(a) * 5, cx + Math.cos(a) * 11, cy + Math.sin(a) * 11], '#333', 1.4);
    },
    mat(c, x, y, w, h) {
      rr(c, x + 2, y + 4, w, h, 9, 'rgba(25,18,10,.18)'); rr(c, x, y, w, h, 9, grad(c, y, y + h, ['#4c8be0', '#3a74c6']), '#2c5aa0', 2);
      for (let i = 1; i < 4; i++) line(c, [x + i * w / 4, y + 5, x + i * w / 4, y + h - 5], 'rgba(30,70,140,.45)', 2);
      line(c, [x + 8, y + 5, x + w - 8, y + 5], 'rgba(255,255,255,.3)', 2);
    },
    window(c, x, y, w, h) {
      rr(c, x - 3, y - 3, w + 6, h + 6, 4, '#fbf6ea', '#6b4a2f', 1.5);
      rr(c, x, y, w, h, 3, grad(c, y, y + h, ['#bfe6fa', '#8fc9ea']));
      ell(c, x + w * 0.72, y + h * 0.55, w * 0.14, h * 0.18, 'rgba(255,255,255,.7)'); ell(c, x + w * 0.62, y + h * 0.62, w * 0.1, h * 0.14, 'rgba(255,255,255,.7)');
      line(c, [x + w / 2, y, x + w / 2, y + h], '#fbf6ea', 4); line(c, [x + w / 2, y, x + w / 2, y + h], '#6b4a2f', 1);
      line(c, [x + 10, y + h - 8, x + 24, y + 8], 'rgba(255,255,255,.75)', 3);
      rr(c, x - 6, y + h + 2, w + 12, 5, 2, '#e8dcc4', '#6b4a2f', 1);
    },
    board(c, x, y, w, h, p) {
      const words = (p && p.text) || ['', ''];
      rr(c, x - 4, y - 4, w + 8, h + 8, 5, '#a9794d', '#5d3f27', 1.5); rr(c, x, y, w, h, 3, grad(c, y, y + h, ['#356b44', '#2b5837']));
      text(c, words[0], x + w / 2, y + h / 2 - 8, 17, '#f4f4e8', 'center', true);
      text(c, words[1] || '', x + w / 2, y + h / 2 + 12, 13, '#cfe0cf');
      rr(c, x + w - 46, y + h - 1, 22, 5, 2, '#f4f4f0'); rr(c, x + w - 20, y + h - 1, 12, 5, 2, '#f08aa8');
    },
    noticeboard(c, x, y, w, h) {
      rr(c, x - 3, y - 3, w + 6, h + 6, 5, '#8a623f', '#4a3220', 1.5); rr(c, x, y, w, h, 3, '#d3a56c');
      const r = rng(4); for (let i = 0; i < 60; i++) circle(c, x + r() * w, y + r() * h, 1, 'rgba(110,70,30,.22)');
      rr(c, x + 8, y + 6, 34, h - 12, 2, '#fff'); rr(c, x + 48, y + 8, 30, h - 18, 2, '#ffe9a8'); rr(c, x + 84, y + 6, 40, h - 12, 2, '#cfe9f5'); rr(c, x + w - 30, y + 10, 22, h - 22, 2, '#f8c4d0');
      for (let i = 0; i < 3; i++) { line(c, [x + 12, y + 16 + i * 7, x + 38, y + 16 + i * 7], '#b9b2a0', 1.2); line(c, [x + 88, y + 16 + i * 7, x + 120, y + 16 + i * 7], '#8fb3c6', 1.2); }
      for (const px of [x + 25, x + 63, x + 104, x + w - 19]) circle(c, px, y + 10, 3, '#d9534f', '#8f2f2c', 1);
    },
    paper(c, x, y, w, h) {
      rr(c, x + 6, y + 3, w - 8, h, 2, 'rgba(0,0,0,.15)'); rr(c, x + 4, y, w - 8, h, 2, '#fffdf2', '#9a927f', 1.2);
      rr(c, x + 9, y + 8, w - 18, 5, 1, '#3f7fd6'); for (let i = 0; i < 3; i++) line(c, [x + 10, y + 20 + i * 7, x + w - 10, y + 20 + i * 7], '#888', 1.5);
      circle(c, x + w / 2, y + 4, 3, '#d9534f', '#8f2f2c', 1);
    },
    photos(c, x, y, w, h) {
      for (let i = 0; i < 3; i++) {
        const px = x + i * (w / 3) + 4, pw = w / 3 - 8;
        rr(c, px, y, pw, h, 3, '#f7f3e8', '#6b4a2f', 1.5); rr(c, px + 4, y + 4, pw - 8, h - 14, 1, ['#e8a05a', '#7fbf6a', '#c9a0dc'][i]);
        for (let k = 0; k < 3; k++) { const hx = px + 12 + k * ((pw - 24) / 2); rr(c, hx - 5, y + h - 20, 10, 9, 3, ['#d64545', '#f0b429', '#3f7fd6'][(i + k) % 3]); circle(c, hx, y + h - 24, 4.5, '#f2c9a0'); }
      }
    },
    keyboard(c, x, y, w, h) {
      rr(c, x - 3, y - 3, w + 6, h + 6, 5, '#6b4a2f', '#3b2717', 1.5); rr(c, x, y, w, h, 3, '#a9794d');
      for (let i = 0; i < 6; i++) {
        const kx = x + 14 + i * ((w - 28) / 5), col = i === 3 ? '#e7c36a' : '#c5cbd3', d = i === 3 ? '#8a6a1c' : '#7f868f';
        circle(c, kx, y + 9, 2.5, '#3b2717'); circle(c, kx, y + 16, 5, null, col, 3); line(c, [kx, y + 21, kx, y + 34], col, 3.5); line(c, [kx, y + 28, kx + 4, y + 28], col, 3); line(c, [kx, y + 33, kx + 4, y + 33], col, 3);
        circle(c, kx, y + 16, 6.5, null, d, 1);
      }
    },
    schoolbag(c, x, y, w, h) {
      shadow(c, x + w / 2, y + h - 1, w / 2 + 4, 6);
      const top = y - 26, col = '#d64545';
      line(c, [x + w * 0.32, top + 2, x + w * 0.5, top - 10, x + w * 0.68, top + 2], '#5a2020', 5);
      rr(c, x + 2, top, w - 4, h + 22, 10, grad(c, top, y + h, ['#e25a55', '#b93a37']), '#7a2422', 1.5);
      rr(c, x + 2, top, w - 4, 18, 9, shade(col, -0.12), '#7a2422', 1.5);
      rr(c, x + 9, top + 26, w - 18, h - 6, 5, shade(col, -0.2), '#7a2422', 1.2);
      rr(c, x + w / 2 - 4, top + 14, 8, 8, 2, '#e7c36a', '#8a6a1c', 1);
      line(c, [x + 8, top + 8, x + w * 0.45, top + 8], 'rgba(255,255,255,.3)', 3);
    },
    // --- small things lying on the floor ---
    chip(c, x, y, w, h) {
      ell(c, x + 20, y + h - 5, 12, 3, 'rgba(25,18,10,.25)');
      poly(c, [x + 8, y + h - 8, x + 18, y + 8, x + 30, y + 14, x + 24, y + h - 6], grad(c, y + 8, y + h, ['#ffe07a', '#e2a81e']), '#8a6a10', 1.5);
      line(c, [x + 18, y + 11, x + 14, y + h - 12], 'rgba(255,255,255,.7)', 2);
    },
    print(c, x, y, w, h) {
      c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(-0.5);
      rr(c, -9, -19, 18, 25, 9, 'rgba(92,62,32,.78)'); rr(c, -7, 9, 14, 11, 6, 'rgba(92,62,32,.78)');
      star(c, -3, -10, 3.4, '#e9d8b4'); star(c, 3, -3, 3.4, '#e9d8b4'); star(c, 0, 14, 3, '#e9d8b4');
      c.restore();
      circle(c, x + 4, y + h - 6, 2.5, 'rgba(92,62,32,.6)'); circle(c, x + w - 5, y + 8, 2, 'rgba(92,62,32,.6)');
    },
  };

  // ---- a family house (case "The Bracelet in the Locked Room") --------------------------------------
  // An orange tabby cat, curled up asleep. (cx, cy) is the middle of its body on the floor.
  function sleepingCat(c, cx, cy, k) {
    const fur = '#e8973a', dark = '#b9661f', ink = '#6b3a12';
    ell(c, cx, cy + 9 * k, 26 * k, 6 * k, 'rgba(25,18,10,.22)');
    c.beginPath(); c.arc(cx + 2 * k, cy - 2 * k, 21 * k, 0.2, Math.PI * 0.95); c.strokeStyle = ink; c.lineWidth = 9 * k; c.lineCap = 'round'; c.stroke();
    c.beginPath(); c.arc(cx + 2 * k, cy - 2 * k, 21 * k, 0.2, Math.PI * 0.95); c.strokeStyle = fur; c.lineWidth = 6 * k; c.stroke();
    ell(c, cx, cy - 3 * k, 22 * k, 13 * k, fur, ink, 1.5);
    for (const dx of [-8, 0, 8]) line(c, [cx + dx * k, cy - 14 * k, cx + (dx + 3) * k, cy - 6 * k], dark, 2.5 * k);
    poly(c, [cx - 25 * k, cy - 8 * k, cx - 23 * k, cy - 19 * k, cx - 16 * k, cy - 12 * k], fur, ink, 1.5);
    poly(c, [cx - 13 * k, cy - 12 * k, cx - 8 * k, cy - 19 * k, cx - 5 * k, cy - 8 * k], fur, ink, 1.5);
    circle(c, cx - 15 * k, cy - 3 * k, 11 * k, fur, ink, 1.5);
    line(c, [cx - 20 * k, cy - 4 * k, cx - 17 * k, cy - 2.5 * k], ink, 1.5); line(c, [cx - 13 * k, cy - 2.5 * k, cx - 10 * k, cy - 4 * k], ink, 1.5);
    poly(c, [cx - 16.5 * k, cy + 1 * k, cx - 13.5 * k, cy + 1 * k, cx - 15 * k, cy + 3 * k], '#d9534f');
    ell(c, cx - 4 * k, cy + 6 * k, 6 * k, 3.5 * k, '#fff7ea', ink, 1.2); ell(c, cx - 15 * k, cy + 7 * k, 5 * k, 3 * k, '#fff7ea', ink, 1.2);
  }
  // A folded paper crane. (x, y) is the middle of its body.
  function paperCrane(c, x, y, k) {
    const ink = '#8a8f98';
    poly(c, [x - 14 * k, y + 4 * k, x - 2 * k, y - 14 * k, x + 4 * k, y + 2 * k], '#ffffff', ink, 1.2);
    poly(c, [x - 4 * k, y + 3 * k, x + 12 * k, y - 12 * k, x + 10 * k, y + 4 * k], '#eef1f5', ink, 1.2);
    poly(c, [x - 14 * k, y + 4 * k, x + 10 * k, y + 4 * k, x - 2 * k, y + 10 * k], '#dfe4ea', ink, 1.2);
    poly(c, [x + 10 * k, y + 4 * k, x + 20 * k, y - 8 * k, x + 16 * k, y + 5 * k], '#ffffff', ink, 1.2);
    poly(c, [x + 20 * k, y - 8 * k, x + 25 * k, y - 5 * k, x + 20 * k, y - 4.5 * k], '#eef1f5', ink, 1);
    poly(c, [x - 14 * k, y + 4 * k, x - 24 * k, y - 4 * k, x - 12 * k, y + 0 * k], '#eef1f5', ink, 1.2);
  }
  // A window with iron bars, open a little. crane: a paper crane sits on the sill.
  function barredWindow(c, x, y, w, h, crane) {
    rr(c, x - 3, y - 3, w + 6, h + 6, 4, '#fbf6ea', '#6b4a2f', 1.5);
    rr(c, x, y, w, h, 3, grad(c, y, y + h, ['#bfe6fa', '#8fc9ea']));
    ell(c, x + w * 0.3, y + h * 0.5, w * 0.12, h * 0.16, 'rgba(255,255,255,.7)');
    poly(c, [x + w * 0.56, y, x + w, y, x + w, y + h, x + w * 0.56, y + h], 'rgba(255,255,255,.35)', '#6b4a2f', 1.2);
    for (let i = 1; i <= 6; i++) { const bx = x + i * w / 7; line(c, [bx, y + 1, bx, y + h - 1], '#3d434d', 3.2); line(c, [bx - 1, y + 2, bx - 1, y + h - 2], 'rgba(255,255,255,.25)', 1); }
    line(c, [x, y + h / 2, x + w, y + h / 2], '#3d434d', 2.5);
    rr(c, x - 6, y + h + 2, w + 12, 6, 2, '#e8dcc4', '#6b4a2f', 1);
    if (crane) { paperCrane(c, x + w * 0.3, y + h - 3, 0.9); for (const [dx, dy] of [[0.62, 5], [0.72, 6], [0.82, 5]]) { circle(c, x + w * dx, y + h + dy, 2.2, '#fff'); circle(c, x + w * dx - 2.5, y + h + dy - 2.8, 1, '#fff'); circle(c, x + w * dx + 2.5, y + h + dy - 2.8, 1, '#fff'); } }
  }
  Object.assign(PROPS, {
    sofa(c, x, y, w, h) {
      const col = '#c96f5a', edge = shade(col, -0.36);
      shadow(c, x + w / 2, y + h - 1, w / 2 + 6, 9);
      rr(c, x + 4, y - 44, w - 8, 58, 14, grad(c, y - 44, y + 14, [shade(col, 0.1), shade(col, -0.08)]), edge, 1.5);
      rr(c, x + 10, y - 2, w - 20, h - 6, 8, grad(c, y - 2, y + h - 8, [shade(col, 0.16), col]), edge, 1.5);
      line(c, [x + w / 2, y, x + w / 2, y + h - 10], 'rgba(60,20,10,.25)', 2);
      rr(c, x, y - 18, 20, h + 10, 9, shade(col, -0.06), edge, 1.5); rr(c, x + w - 20, y - 18, 20, h + 10, 9, shade(col, -0.06), edge, 1.5);
      rr(c, x + 10, y + h - 12, w - 20, 12, 4, shade(col, -0.2), edge, 1.5);
      rr(c, x + 30, y - 22, 40, 30, 8, '#f3d27a', '#9a7a20', 1.5); rr(c, x + w - 70, y - 22, 40, 30, 8, '#7fb6a8', '#3f7366', 1.5);
      line(c, [x + 20, y - 38, x + w - 20, y - 38], 'rgba(255,255,255,.3)', 2.5);
    },
    lamp(c, x, y, w, h) {
      const cx = x + w / 2, by = y + h;
      shadow(c, cx, by - 2, w / 2 + 2, 5);
      ell(c, cx, by - 6, 13, 5, '#6b4a2f', '#3b2717', 1.5); rr(c, cx - 2.5, by - 78, 5, 72, 2, '#8a623f', '#3b2717', 1);
      c.save(); c.globalAlpha = 0.28; circle(c, cx, by - 88, 34, '#ffe9a0'); c.restore();
      poly(c, [cx - 12, by - 104, cx + 12, by - 104, cx + 21, by - 74, cx - 21, by - 74], grad(c, by - 104, by - 74, ['#fff3c4', '#f3d27a']), '#9a7a20', 1.5);
    },
    drawers(c, x, y, w, h) {
      const z = 34;
      upright(c, x, y, w, h, z, '#b98452', 6);
      const rh = (h + z - 16) / 3;
      for (let i = 0; i < 3; i++) { rr(c, x + 7, y - z + 13 + i * rh, w - 14, rh - 5, 3, shade('#b98452', 0.08), 'rgba(50,28,10,.5)', 1.5); circle(c, x + w * 0.3, y - z + 13 + i * rh + (rh - 5) / 2, 3, '#f1cf73', '#8a6a1c', 1); circle(c, x + w * 0.7, y - z + 13 + i * rh + (rh - 5) / 2, 3, '#f1cf73', '#8a6a1c', 1); }
      rr(c, x + 12, y - z - 9, 42, 8, 2, '#3f7fd6', '#274f8c', 1); rr(c, x + 16, y - z - 17, 36, 8, 2, '#d9534f', '#8f2f2c', 1); rr(c, x + 14, y - z - 25, 32, 8, 2, '#4f9a6b', '#2f6444', 1);
    },
    wardrobe(c, x, y, w, h) {
      const z = 92, col = '#8a5f3c';
      upright(c, x, y, w, h, z, col, 7);
      for (const dx of [8, w / 2 + 3]) { rr(c, x + dx, y - z + 16, w / 2 - 11, h + z - 34, 4, grad(c, y - z, y + h, [shade(col, 0.14), shade(col, 0.02)]), 'rgba(40,20,8,.55)', 1.5); rr(c, x + dx + 8, y - z + 26, w / 2 - 27, (h + z) * 0.36, 3, null, 'rgba(40,20,8,.3)', 1.5); }
      rr(c, x + w / 2 - 9, y - z + (h + z) * 0.5, 5, 18, 2, '#f1cf73', '#8a6a1c', 1); rr(c, x + w / 2 + 4, y - z + (h + z) * 0.5, 5, 18, 2, '#f1cf73', '#8a6a1c', 1);
      rr(c, x + 4, y + h - 12, w - 8, 10, 3, shade(col, -0.2), 'rgba(40,20,8,.55)', 1.2);
    },
    cupboard(c, x, y, w, h) {
      const z = 70, col = '#e9dcc0';
      upright(c, x, y, w, h, z, col, 6);
      // glass doors on top with cups behind them, wooden doors below
      rr(c, x + 8, y - z + 14, w - 16, (h + z) * 0.44, 4, grad(c, y - z, y, ['#e3f4fb', '#c3e2f0']), '#7a6a4a', 1.5);
      line(c, [x + w / 2, y - z + 14, x + w / 2, y - z + 14 + (h + z) * 0.44], '#7a6a4a', 1.5);
      const sy = y - z + 14 + (h + z) * 0.44 - 5;
      for (let i = 0; i < 5; i++) { const cxx = x + 22 + i * ((w - 44) / 4); rr(c, cxx - 7, sy - 15, 14, 14, 3, ['#f08aa8', '#fff', '#8fc9ea', '#fff', '#f3d27a'][i], '#778', 1); c.beginPath(); c.arc(cxx + 8, sy - 8, 4, -1.3, 1.3); c.strokeStyle = '#778'; c.lineWidth = 1.5; c.stroke(); }
      line(c, [x + 18, y - z + 22, x + 34, y - z + 44], 'rgba(255,255,255,.8)', 3);
      for (const dx of [8, w / 2 + 3]) { rr(c, x + dx, y - z + 22 + (h + z) * 0.44, w / 2 - 11, (h + z) * 0.42, 3, shade(col, -0.04), '#7a6a4a', 1.5); circle(c, x + dx + (dx === 8 ? w / 2 - 20 : 9), y - z + 22 + (h + z) * 0.65, 3, '#8a623f'); }
    },
    fridge(c, x, y, w, h) {
      const z = 84, col = '#eef2f4';
      upright(c, x, y, w, h, z, col, 8);
      line(c, [x + 3, y - z + (h + z) * 0.36, x + w - 3, y - z + (h + z) * 0.36], '#9aa6ad', 2);
      rr(c, x + w - 14, y - z + 16, 5, (h + z) * 0.22, 2, '#9aa6ad'); rr(c, x + w - 14, y - z + (h + z) * 0.42, 5, (h + z) * 0.3, 2, '#9aa6ad');
      rr(c, x + 10, y - z + 20, 16, 13, 2, '#ffe9a8', '#b99a40', 1); rr(c, x + 14, y - z + (h + z) * 0.46, 15, 15, 2, '#f8c4d0', '#b97a8a', 1);
      line(c, [x + 8, y - z + 12, x + 8, y + h - 12], 'rgba(255,255,255,.7)', 3);
    },
    kcounter(c, x, y, w, h) {
      block(c, x, y, w, h, 26, '#e9dcc0');
      rr(c, x, y - 26, w, h * 0.5 + 4, 5, '#8a8f98', '#555b66', 1.5);
      for (let i = 0; i < 3; i++) rr(c, x + 8 + i * ((w - 16) / 3), y + h - 20, (w - 16) / 3 - 6, 15, 3, null, 'rgba(60,45,20,.4)', 1.5);
      for (const dx of [26, 62]) { circle(c, x + dx, y - 12, 11, '#3a3f4a', '#1c2026', 1.5); circle(c, x + dx, y - 12, 6, null, '#8a8f98', 1.5); }
      rr(c, x + 44, y - 26, 34, 14, 5, '#d9534f', '#8f2f2c', 1.5); line(c, [x + 78, y - 20, x + 92, y - 22], '#3a2a1a', 4);
      for (let i = 0; i < 4; i++) ell(c, x + w - 44, y - 6 - i * 4, 22, 6, '#fff', '#99a', 1.2);
    },
    ktable(c, x, y, w, h) {
      block(c, x, y, w, h, 20, '#c9a070', { legs: true, grain: true });
      ell(c, x + w / 2, y - 6, 34, 13, '#b98452', '#6b4a2f', 1.5); ell(c, x + w / 2, y - 9, 30, 10, '#8a623f');
      for (const [dx, a] of [[-14, -0.3], [4, 0.2], [18, -0.1]]) { c.save(); c.translate(x + w / 2 + dx, y - 14); c.rotate(a); rr(c, -13, -6, 26, 12, 6, '#e8b56a', '#a8752a', 1.2); line(c, [-6, -3, -3, 3], '#a8752a', 1.2); line(c, [1, -3, 4, 3], '#a8752a', 1.2); c.restore(); }
    },
    vasetable(c, x, y, w, h) {
      block(c, x, y, w, h, 22, '#b98452', { legs: true, grain: true });
      const cx = x + w * 0.6, by = y - 8;
      for (const [a, len, col] of [[-1.95, 44, '#d9534f'], [-1.57, 52, '#f3c13a'], [-1.2, 44, '#e86aa0'], [-2.3, 34, '#f3c13a'], [-0.85, 34, '#d9534f']]) {
        const ex = cx + Math.cos(a) * len, ey = by - 34 + Math.sin(a) * len;
        line(c, [cx, by - 34, ex, ey], '#3a8f48', 2.5); circle(c, ex, ey, 7, col, 'rgba(60,20,10,.5)', 1); circle(c, ex, ey, 2.5, '#fff3c4');
      }
      poly(c, [cx - 10, by - 36, cx + 10, by - 36, cx + 15, by - 14, cx + 11, by, cx - 11, by, cx - 15, by - 14], grad(c, by - 36, by, ['#8fc9ea', '#4f8fc0']), '#2f5f8a', 1.5);
      rr(c, cx - 12, by - 40, 24, 6, 3, '#a9d6f0', '#2f5f8a', 1.5); line(c, [cx - 8, by - 28, cx - 10, by - 8], 'rgba(255,255,255,.55)', 3);
      rr(c, x + 12, y - 12, 26, 18, 2, '#fffdf5', '#9a927f', 1.2); line(c, [x + 16, y - 6, x + 34, y - 6], '#b9b2a0', 1.2); line(c, [x + 16, y - 1, x + 30, y - 1], '#b9b2a0', 1.2);
    },
    barwindow(c, x, y, w, h) { barredWindow(c, x, y, w, h, false); },
    cranewindow(c, x, y, w, h) { barredWindow(c, x, y, w, h, true); },
    cat(c, x, y, w, h) { sleepingCat(c, x + w / 2 + 2, y + h / 2 - 4, 1.05); },
    bowl(c, x, y, w, h) {
      const cx = x + w / 2, cy = y + h / 2;
      ell(c, cx, cy + 9, 19, 5, 'rgba(25,18,10,.2)');
      poly(c, [cx - 19, cy - 2, cx + 19, cy - 2, cx + 13, cy + 10, cx - 13, cy + 10], '#5b84bd', '#2f4a7a', 1.5);
      ell(c, cx, cy - 2, 19, 6, '#8fb0dc', '#2f4a7a', 1.5); ell(c, cx, cy - 1, 14, 3.5, '#dfe9f5');
      poly(c, [cx - 5, cy + 3, cx + 3, cy + 1, cx + 3, cy + 7], '#fff'); poly(c, [cx + 3, cy + 4, cx + 8, cy + 1, cx + 8, cy + 7], '#fff');
    },
    flour(c, x, y, w, h) {
      const bx = x + 8, by = y + h - 4;
      ell(c, x + w * 0.62, by - 6, w * 0.42, 13, 'rgba(255,255,255,.92)'); ell(c, x + w * 0.8, by - 14, 14, 7, 'rgba(255,255,255,.85)');
      c.save(); c.translate(bx + 16, by - 16); c.rotate(-0.5);
      rr(c, -15, -24, 30, 44, 5, grad(c, -24, 20, ['#f6efdc', '#e2d6b8']), '#8a7a52', 1.5); rr(c, -15, -24, 30, 9, 4, '#d9c9a0', '#8a7a52', 1.2);
      rr(c, -10, -8, 20, 14, 2, '#d9534f'); text(c, 'FLOUR', 0, -1, 6.5, '#fff', 'center', true);
      c.restore();
    },
  });

  // Small things carried in the opening films (js/ui/opening.js).
  Object.assign(PROPS, {
    redcase(c, x, y, w, h) {
      const cx = x + w / 2, cy = y + h / 2;
      ell(c, cx, cy + 7, w * 0.5, 4, 'rgba(25,18,10,.22)');
      rr(c, cx - 17, cy - 7, 34, 14, 6, grad(c, cy - 7, cy + 7, ['#e8504a', '#b92f2c']), '#6e1916', 1.5);
      line(c, [cx - 13, cy - 1, cx + 13, cy - 1], 'rgba(255,255,255,.35)', 1.4);
    },
    goldcup(c, x, y, w, h) { silverCup(c, x + w / 2, y + h / 2 - 4, 1.35, '#e6b422'); },
    goldcupbroken(c, x, y, w, h) {
      const cx = x + w / 2, cy = y + h / 2;
      c.save(); c.translate(cx, cy); c.rotate(1.35); silverCup(c, 0, -2, 1.35, '#e6b422'); c.restore();
      c.save(); c.translate(cx + 20, cy + 8); c.rotate(-0.5); c.beginPath(); c.arc(0, 0, 5, 0.3, 3.4); c.strokeStyle = '#a77d12'; c.lineWidth = 2.4; c.stroke(); c.restore();
      for (const [dx, dy] of [[-16, 9], [14, -6], [24, 2]]) poly(c, [cx + dx, cy + dy, cx + dx + 4, cy + dy - 2, cx + dx + 2, cy + dy + 3], '#f2cf5a');
    },
    ring(c, x, y, w, h) {
      const cx = x + w / 2, cy = y + h / 2;
      c.beginPath(); c.ellipse(cx, cy, 10, 5.5, 0, 0, Math.PI * 2); c.strokeStyle = '#2f9b7c'; c.lineWidth = 4; c.stroke();
      c.beginPath(); c.ellipse(cx, cy - 1, 9, 4.5, 0, 3.6, 5.4); c.strokeStyle = 'rgba(220,255,240,.8)'; c.lineWidth = 1.5; c.stroke();
    },
  });

  PROPS.phototable = PROPS.table;                           // the trophy room's table, with team photos in a picture

  // Furniture is drawn once into its own small picture and reused every frame.
  const PAD = { l: 56, r: 76, t: 150, b: 16 };
  const cache = {};
  // The picture of a piece of furniture depends on its kind, its size and every option it is given (text,
  // alt: other colours, ...), but not on where it stands.
  const NOT_IN_KEY = { k: 1, x: 1, y: 1, w: 1, h: 1, rise: 1 };
  const keyOf = (p, w, h) => {
    let key = p.k + '|' + w + '|' + h;
    for (const f of Object.keys(p).sort()) if (!NOT_IN_KEY[f] && p[f] !== undefined) key += '|' + f + '=' + JSON.stringify(p[f]);
    return key;
  };
  A.prop = function (c, p, T) {
    const w = p.w * T, h = p.h * T, fn = PROPS[p.k], x = p.x * T - w / 2, y = p.y * T - h / 2;
    if (!fn) { rr(c, x, y, w, h, 4, '#f0f', '#000'); return; }   // an unknown kind shows up loudly
    if (typeof document === 'undefined') { fn(c, x, y, w, h, p); return; }
    const k = A.sharp || 1;                                  // the film (phim/san-khau.js) looks closer than the game: finer pictures
    const key = keyOf(p, w, h) + (k === 1 ? '' : '|x' + k);
    let pic = cache[key];
    if (!pic) {
      pic = cache[key] = document.createElement('canvas');
      pic.width = Math.ceil((w + PAD.l + PAD.r) * k); pic.height = Math.ceil((h + PAD.t + PAD.b) * k);
      const pc = pic.getContext('2d');
      if (k !== 1) pc.scale(k, k);
      fn(pc, PAD.l, PAD.t, w, h, p);
    }
    if (k === 1) c.drawImage(pic, Math.round(x - PAD.l), Math.round(y - PAD.t));
    else c.drawImage(pic, x - PAD.l, y - PAD.t, pic.width / k, pic.height / k);
  };

  // ---- markers over the scene ---------------------------------------------------------------------
  A.mark = function (c, x, y, time) {
    const b = Math.sin(time / 220) * 4;
    y = Math.max(y, 20);                                     // never bob off the top of the picture
    ell(c, x, y + b + 15, 8, 2.5, 'rgba(0,0,0,.15)');
    circle(c, x, y + b, 13, '#ffd84a', '#7a5a10'); circle(c, x - 4, y + b - 5, 3.5, 'rgba(255,255,255,.6)');
    text(c, '!', x, y + b + 1, 19, '#5b4310', 'center', true);
  };
  // A small white speech bubble with three dots: a person already met has something new to say.
  A.talk = function (c, x, y, time) {
    const b = Math.sin(time / 300) * 2;
    y = Math.max(y, 20);
    c.save();
    c.beginPath(); c.moveTo(x - 4, y + b + 9); c.lineTo(x - 9, y + b + 17); c.lineTo(x + 3, y + b + 9); c.closePath();
    c.fillStyle = '#fffdf5'; c.fill(); c.strokeStyle = '#5b4630'; c.lineWidth = 1.5; c.stroke();
    c.restore();
    rr(c, x - 17, y + b - 11, 34, 22, 10, '#fffdf5', '#5b4630', 1.5);
    for (let i = -1; i <= 1; i++) circle(c, x + i * 8, y + b, 2.6, '#5b4630');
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
  A.tall = { wardrobe: 92, fridge: 84, cupboard: 70, drawers: 34, sofa: 44, lamp: 96, vasetable: 80, kcounter: 26, ktable: 20, cabinet: 62, shelf: 46, cshelf: 30, lockers: 52, paints: 36, gdesk: 56, box: 28, rack: 36, table: 20, phototable: 20, arttable: 18 };
  // A case may bring furniture of its own (in its art.js): { name(c, x, y, w, h, p) } drawn in the box
  // (x, y, w, h) in pixels, and how far each rises above its floor space. Names that exist are refused.
  A.addProps = function (more, tall) {
    for (const k in tall || {}) if (k in A.tall) throw new Error('height of ' + k + ' exists already');
    addTo(PROPS, more, 'prop'); addTo(A.tall, tall, 'height of');
  };
  A.hasProp = k => Object.prototype.hasOwnProperty.call(PROPS, k) && typeof PROPS[k] === 'function';
  A.shade = shade;
  A.draw = { shade, grad, rr, circle, ell, line, poly, star, text, shadow };
})();
