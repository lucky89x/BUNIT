// The detective dressed from the shop (js/core/shop.js). An outfit is a whole picture sheet of the
// detective wearing it, and on the city map a ride is a sheet of the detective riding it (both drawn with
// ChatGPT and fitted by tools/bo-do.py, listed in TT.outfitSheets). The T-shirt colour tints the shirt of
// whichever sheet is drawn, through that sheet's shirt picture (the "-ao.png" next to it).
// A fitted sheet: 3 columns x 5 rows of cells w x h; (ox, oy) in a cell is the point between the feet (or
// under the wheels); k turns sheet pixels into game pixels.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};

(function () {
  // Which sheet, which ride and which colour, for the detective `who` wearing `worn` ({slot: item}).
  // opts.ride: on the city map, riding what is worn in the 'ride' place (if there is a picture of it).
  function choose(who, worn, opts) {
    worn = worn || {};
    const sheet = id => (TT.shop ? TT.shop.sheet(who, id) : null);
    const out = { entry: null, ride: null, color: (worn.shirt && worn.shirt.color) || null };
    if (opts && opts.ride && worn.ride && sheet(worn.ride.id)) { out.entry = sheet(worn.ride.id); out.ride = worn.ride.id; }
    else if (worn.outfit && sheet(worn.outfit.id)) out.entry = sheet(worn.outfit.id);
    return out;
  }

  // Which cell: walking uses the sheet's steps; riding goes round its three moments as the wheels turn.
  function cell(dir, walk, riding) {
    const f = TT.pics ? TT.pics.frame(dir, walk, 5) : { row: 0, col: 0, flip: false };
    if (riding) f.col = walk ? Math.floor(walk / (Math.PI * 2 / 3)) % 3 : 0;
    return f;
  }

  // ---- drawing (in the browser) ---------------------------------------------------------------------------
  const pics = {};
  function pic(file) {
    if (!file || typeof Image === 'undefined') return null;
    let p = pics[file];
    if (!p) { p = pics[file] = { img: new Image(), ok: false, bad: false }; p.img.onload = () => { p.ok = true; }; p.img.onerror = () => { p.bad = true; }; p.img.src = file; }
    return p.ok ? p.img : null;
  }
  const whoOf = look => (TT.pics && TT.pics.idOf(look)) || (look && look.sex === 'f' ? 'girl' : 'boy');
  // The detective's own picture as a fitted sheet.
  function own(who) {
    const e = TT.pics && TT.pics.entry ? TT.pics.entry('people', who) : null;
    if (!e) return null;
    const w = e.img.width / 3, h = e.img.height / 5;
    return { img: e.img, w, h, ox: w / 2, oy: h, k: (e.height || 104) / h, mask: 'hinh-anh/nhan-vat/' + who + '-ao.png' };
  }
  // A T-shirt colour over the shirt of the picture: the shirt alone (in grey), times the colour.
  const tintCanvases = {};                                  // one per size: the map and the shop draw different sizes
  function tinted(mask, color, sx, sy, sw, sh) {
    const key = Math.ceil(sw) + 'x' + Math.ceil(sh);
    const t = tintCanvases[key] || (tintCanvases[key] = document.createElement('canvas'));
    if (t.width !== Math.ceil(sw) || t.height !== Math.ceil(sh)) { t.width = Math.ceil(sw); t.height = Math.ceil(sh); }
    const g = t.getContext('2d');
    g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, t.width, t.height);
    g.drawImage(mask, sx, sy, sw, sh, 0, 0, sw, sh);
    g.globalCompositeOperation = 'multiply'; g.fillStyle = color; g.fillRect(0, 0, sw, sh);
    g.globalCompositeOperation = 'destination-in'; g.drawImage(mask, sx, sy, sw, sh, 0, 0, sw, sh);
    g.globalCompositeOperation = 'source-over';
    return t;
  }

  // Draws the detective (look) at (x, y), between the feet, dressed in `worn`; opts.ride on the city map.
  // `fallback` draws the figure in code when there is no picture: then the shirt colour goes into the look.
  function draw(c, look, x, y, dir, walk, time, worn, opts, fallback) {
    const who = whoOf(look), ch = choose(who, worn, opts);
    let s = null;
    if (ch.entry) { const img = pic(ch.entry.file); if (img) s = Object.assign({ img }, ch.entry); }
    const riding = !!(s && ch.ride);
    if (!s) s = own(who);
    if (!s) return fallback && fallback(c, ch.color ? Object.assign({}, look, { shirt: ch.color }) : look, x, y, dir, walk, time);
    const f = cell(dir, walk, riding);
    const bob = walk ? -Math.abs(Math.sin(walk)) * (riding ? 0.8 : 2.5) : 0;
    const breathe = walk ? 1 : 1 + Math.sin(time / 620 + x * 0.05) * 0.012;
    c.save();
    c.fillStyle = 'rgba(25,18,10,.24)';
    c.beginPath(); c.ellipse(x, y, riding ? 30 : 19, 6.5, 0, 0, Math.PI * 2); c.fill();
    c.translate(x, y + bob); c.scale(f.flip ? -s.k : s.k, s.k * breathe);
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    const sx = f.col * s.w, sy = f.row * s.h;
    c.drawImage(s.img, sx, sy, s.w, s.h, -s.ox, -s.oy, s.w, s.h);
    const mask = ch.color && pic(s.mask);
    if (mask) c.drawImage(tinted(mask, ch.color, sx, sy, s.w, s.h), 0, 0, s.w, s.h, -s.ox, -s.oy, s.w, s.h);
    c.restore();
  }

  // What this detective wears from now on (in the rooms and on the map); its pictures start loading at once.
  function set(p) {
    W.now = TT.shop ? TT.shop.worn(p) : {};
    const who = TT.shop ? TT.shop.whoOf(p) : 'boy';
    for (const slot in W.now) { const e = TT.shop.sheet(who, W.now[slot].id); if (e) { pic(e.file); if (W.now.shirt) pic(e.mask); } }
    if (W.now.shirt) pic('hinh-anh/nhan-vat/' + who + '-ao.png');
  }
  const W = TT.wear = { choose, cell, draw, set, now: {}, picture: file => pic(file), missing: file => !!(pics[file] && pics[file].bad) };
  const A = TT.art;
  if (A.char) {
    const before = A.char;
    A.char = function (c, look, x, y, dir, walk, time) {
      if (!(look && look.detective) || !(W.now.outfit || W.now.shirt)) return before.apply(this, arguments);
      return draw(c, look, x, y, dir, walk, time, W.now, {}, before);
    };
    // The shop's turning picture: wearing `worn` (maybe a thing tried on), riding if `ride`.
    W.preview = (c, look, x, y, dir, walk, time, worn, ride) => draw(c, look, x, y, dir, walk, time, worn, { ride }, before);
    // On the city map: riding what was bought.
    W.city = (c, look, x, y, dir, walk, time) => {
      if (!Object.keys(W.now).length) return before(c, look, x, y, dir, walk, time);
      return draw(c, look, x, y, dir, walk, time, W.now, { ride: true }, before);
    };
  }
})();
