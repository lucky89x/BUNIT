// Pictures made outside the game (for example with an image generator) and listed in hinh-anh/danh-sach.js.
// A listed picture replaces the drawn one; anything not listed, or not loaded yet, is still drawn in code.
//
// People:    one sheet, 3 columns (standing, left foot forward, right foot forward) and either
//            5 rows (front, front three-quarter, side, back three-quarter, back) or 3 rows (front, side, back).
//            The figure in the side rows faces right; the game mirrors it for the left.
// Portraits: one face, or five faces in a row: neutral, happy, worried, surprised, sad.
// Props:     one object on a clear background, seen from the same angle as the rooms.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const ROW5 = { down: 0, 'down-right': 1, right: 2, 'up-right': 3, up: 4 };
  const ROW3 = { down: 0, 'down-right': 1, right: 1, 'up-right': 1, up: 2 };
  const STEP = [1, 0, 2, 0];                                  // left foot, standing, right foot, standing
  const MOODS = ['neutral', 'happy', 'worried', 'surprised', 'sad'];

  // Which cell of a people sheet to show. walk is the stride phase in radians, 0 when standing still.
  function frame(dir, walk, rows) {
    const flip = /left/.test(dir), base = String(dir).replace('left', 'right');
    const row = ((rows === 3 ? ROW3 : ROW5)[base]) || 0;
    const col = walk ? STEP[Math.floor(walk / (Math.PI / 2)) % 4] : 0;
    return { row, col, flip };
  }
  const moodCell = (mood, cells) => (cells >= 5 ? Math.max(0, MOODS.indexOf(mood)) : 0);

  const pics = { people: {}, portraits: {}, props: {} };
  const entry = e => (typeof e === 'string' ? { file: e } : Object.assign({}, e));

  // Called by hinh-anh/danh-sach.js. Pictures start loading at once; each is used as soon as it has loaded.
  function list(m) {
    for (const kind of ['people', 'portraits', 'props']) {
      for (const id in (m && m[kind]) || {}) {
        const e = entry(m[kind][id]);
        pics[kind][id] = e;
        if (typeof Image === 'undefined') continue;
        const img = new Image();
        img.onload = () => { e.img = img; };
        img.onerror = () => { delete pics[kind][id]; };       // a missing file: keep drawing it in code
        img.src = e.file;
      }
    }
  }
  const ready = (kind, id) => { const e = id && pics[kind][id]; return e && e.img ? e : null; };

  // The id of a look: the person it belongs to, or 'boy' / 'girl' for the detective.
  const ids = new WeakMap();
  function idOf(look) {
    if (!look || typeof look !== 'object') return null;
    if (ids.has(look)) return ids.get(look);
    let found = null;
    for (const cid in TT.cases || {}) {
      const C = TT.cases[cid];
      for (const id in C.people || {}) if (C.people[id].look === look) found = id;
      for (const id in C.playerLooks || {}) if (C.playerLooks[id] === look) found = id;
    }
    ids.set(look, found);
    return found;
  }

  function drawPerson(c, e, x, y, dir, walk, time) {
    const img = e.img, rows = e.rows || 5, f = frame(dir, walk, rows);
    const fw = img.width / 3, fh = img.height / rows, k = (e.height || 104) / fh;
    // A little bounce in each step and a slow breath when standing, so the figure never looks frozen.
    const bob = walk ? -Math.abs(Math.sin(walk)) * 2.5 : 0;
    const breathe = walk ? 1 : 1 + Math.sin(time / 620 + x * 0.05) * 0.012;
    c.save();
    c.fillStyle = 'rgba(25,18,10,.24)';
    c.beginPath(); c.ellipse(x, y, 19, 6.5, 0, 0, Math.PI * 2); c.fill();
    c.translate(x, y + bob); c.scale(f.flip ? -k : k, k * breathe);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(img, f.col * fw, f.row * fh, fw, fh, -fw / 2, -fh, fw, fh);
    c.restore();
  }

  function drawProp(c, e, p, T) {
    const img = e.img, w = p.w * T, h = p.h * T, x = p.x * T - w / 2, y = p.y * T - h / 2;
    c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (e.fit === 'rect') c.drawImage(img, x, y, w, h);         // flat things fill their floor or wall space
    else {
      const dw = w * (e.scale || 1), dh = dw * img.height / img.width;
      c.drawImage(img, x + (w - dw) / 2, y + h - dh + (e.drop || 0), dw, dh);
      if (TT.art && TT.art.tall) TT.art.tall[p.k] = Math.max(0, dh - h);   // markers float above the picture
    }
    c.restore();
  }

  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  function portraitSvg(e, mood) {
    const img = e.img, n = e.cells || Math.max(1, Math.round(img.width / img.height)), cw = img.width / n;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + moodCell(mood, n) * cw + ' 0 ' + cw + ' ' + img.height +
      '" preserveAspectRatio="xMidYMid slice"><image href="' + esc(e.file) + '" width="' + img.width + '" height="' + img.height + '"/></svg>';
  }

  // Put the pictures in front of the drawn art.
  const A = TT.art;
  if (A && A.char) { const drawn = A.char; A.char = function (c, look, x, y, dir, walk, time) { const e = ready('people', idOf(look)); return e ? drawPerson(c, e, x, y, dir, walk, time) : drawn.apply(this, arguments); }; }
  if (A && A.prop) { const drawn = A.prop; A.prop = function (c, p, T) { const e = ready('props', p.k); return e ? drawProp(c, e, p, T) : drawn.apply(this, arguments); }; }
  if (A && A.portrait) { const drawn = A.portrait; A.portrait = function (look, mood) { const e = ready('portraits', idOf(look)); return e ? portraitSvg(e, mood) : drawn.apply(this, arguments); }; }

  TT.pics = { list, frame, moodCell, idOf, has: (kind, id) => !!ready(kind, id), forget: (kind, id) => { delete pics[kind][id]; } };
})();
