// The detective dressed from the shop (js/core/shop.js): the T-shirt colour tints the shirt of the
// detective's own picture, and the Blender pictures (hinh-anh/phu-kien) are laid behind or over it. On the
// city map the detective rides what was bought: standing on a skateboard or a scooter, sitting on a
// bicycle with pedalling legs. The marks of each picture cell (top and middle of the head, bottom of the
// shirt) come from tools/tach-ao.py; the pictures of the things and where they are fixed from
// tools/blender/phu-kien.py.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};

(function () {
  const ORDER = ['back', 'neck', 'face', 'hat'];             // things over the detective: back to front
  const STAND = { skateboard: 13, scooter: 12 };             // how high the deck lifts the rider (cell pixels)
  const LEG = 25;                                            // thigh and shin, cell pixels
  const PANTS = { boy: '#3c4157', girl: '#655668' };
  const SHOE = '#2a2226';

  const art = id => (TT.wearArt || {})[id];
  const frame = (dir, walk) => (TT.pics ? TT.pics.frame(dir, walk, 5) : { row: 0, col: 0, flip: false });

  // What to draw, in order, for a detective facing dir at stride walk, wearing worn ({slot: item}).
  // opts.ride: on the city map, riding what is worn in the 'ride' place.
  // Steps: {k:'item', id, row, flip} {k:'body', row, col, flip, lift?, sit?} {k:'tint', color}
  //        {k:'ride', id, part:'under'|'over', row, flip} {k:'legs', id, row, flip}
  function plan(dir, walk, worn, opts) {
    worn = worn || {};
    const ride = opts && opts.ride && worn.ride && art(worn.ride.id) ? worn.ride.id : null;
    const f = frame(dir, ride ? 0 : walk);
    const out = [];
    const layer = (slot, row) => { const it = worn[slot], a = it && art(it.id); return a && a.layers ? a.layers[row] : null; };
    if (ride) out.push({ k: 'ride', id: ride, part: 'under', row: f.row, flip: f.flip });
    if (layer('back', f.row) === 'under') out.push({ k: 'item', id: worn.back.id, row: f.row, flip: f.flip });
    const sit = ride === 'bicycle';
    if (sit) out.push({ k: 'legs', id: ride, row: f.row, flip: f.flip });
    const body = { k: 'body', row: f.row, col: ride ? 0 : f.col, flip: f.flip };
    if (ride && !sit) body.lift = STAND[ride] || 10;
    if (sit) body.sit = true;
    out.push(body);
    if (worn.shirt && worn.shirt.color) out.push({ k: 'tint', color: worn.shirt.color, row: f.row, col: body.col, flip: f.flip });
    for (const slot of ORDER) if (layer(slot, f.row) === 'over') out.push({ k: 'item', id: worn[slot].id, row: f.row, flip: f.flip });
    if (ride && art(ride).over[f.row]) out.push({ k: 'ride', id: ride, part: 'over', row: f.row, flip: f.flip });
    return out;
  }

  // The two pedals of a crank (its centre c, and where 'ahead', 'up' and 'side' go on the picture) at a
  // turn of `phase`: the first foot at phase, the second half a turn later, each on its own side.
  function pedals(cr, phase) {
    return [0, Math.PI].map((d, i) => {
      const a = phase + d, s = i ? -1 : 1;
      return [cr.c[0] + cr.ahead[0] * Math.cos(a) + cr.up[0] * Math.sin(a) + cr.side[0] * s,
        cr.c[1] + cr.ahead[1] * Math.cos(a) + cr.up[1] * Math.sin(a) + cr.side[1] * s];
    });
  }
  // Where the knee is for a leg from hip to foot, thigh and shin both L long, bending towards `fwd`.
  function knee(hip, foot, L, fwd) {
    const dx = foot[0] - hip[0], dy = foot[1] - hip[1];
    const len = Math.hypot(dx, dy) || 1e-9, d = Math.min(len, 2 * L - 1e-9);
    const ux = dx / len, uy = dy / len;
    const along = d / 2, out = Math.sqrt(Math.max(0, L * L - along * along));
    let nx = -uy, ny = ux;                                  // across the line hip-foot
    if (nx * fwd[0] + ny * fwd[1] < 0) { nx = -nx; ny = -ny; }
    return [hip[0] + ux * along + nx * out, hip[1] + uy * along + ny * out];
  }

  // ---- drawing (in the browser) ---------------------------------------------------------------------------
  const pics = {};
  function pic(file) {
    if (typeof Image === 'undefined') return null;
    let p = pics[file];
    if (!p) { p = pics[file] = { img: new Image(), ok: false, bad: false }; p.img.onload = () => { p.ok = true; }; p.img.onerror = () => { p.bad = true; }; p.img.src = file; }
    return p.ok ? p.img : null;
  }
  const who = look => (TT.pics && TT.pics.idOf(look)) || (look && look.sex === 'f' ? 'girl' : 'boy');
  const marks = (id, row, col) => {
    const m = (TT.wearMarks || {})[id] || (TT.wearMarks || {}).boy;
    return m ? { w: m.w, h: m.h, cell: m.cells[row * 3 + col] } : { w: 116, h: 216, cell: [5, 58, 152] };
  };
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
    const id = who(look), steps = plan(dir, walk, worn, opts);
    const e = TT.pics && TT.pics.entry ? TT.pics.entry('people', id) : null;
    const fw = e ? e.img.width / 3 : 116, fh = e ? e.img.height / 5 : 216, k = ((e && e.height) || 104) / fh;
    const moving = !!walk;
    const bob = moving ? -Math.abs(Math.sin(walk)) * (opts && opts.ride ? 1 : 2.5) : 0;
    const shirt = (steps.find(s => s.k === 'tint') || {}).color;
    c.save();
    c.fillStyle = 'rgba(25,18,10,.24)';
    c.beginPath(); c.ellipse(x, y, opts && opts.ride ? 30 : 19, 6.5, 0, 0, Math.PI * 2); c.fill();
    c.translate(x, y);
    const body = steps.find(s => s.k === 'body');
    const flip = body.flip ? -1 : 1;
    c.scale(flip * k, k);
    // cell pixels from here: (0, 0) is between the feet, the cell's bottom middle is (0, 0)
    const M = marks(id, body.row, body.col), [top, cx, hip] = M.cell;
    const rideArt = steps.find(s => s.k === 'ride') && art(steps.find(s => s.k === 'ride').id);
    let seat = null;
    if (body.sit && rideArt) seat = [rideArt.seat[body.row][0] - rideArt.ox, rideArt.seat[body.row][1] - rideArt.oy];
    // where the body goes: standing, up on a deck, or with the hips on the saddle
    const bx = seat ? seat[0] - (cx - fw / 2) : 0;
    const by = seat ? seat[1] - (hip - fh) : -(body.lift || 0) + bob;
    const sheet = (a, row, col) => { const img = pic(a.file); if (img) c.drawImage(img, col * a.w, row * a.h, a.w, a.h, -a.ox, -a.oy, a.w, a.h); };
    for (const s of steps) {
      if (s.k === 'ride') { const a = art(s.id); c.save(); c.translate(0, bob * 0.3); sheet(a, s.row, s.part === 'over' ? 1 : 0); c.restore(); }
      else if (s.k === 'item') { const a = art(s.id); c.save(); c.translate(bx + cx - fw / 2, by + top - fh); sheet(a, s.row, 0); c.restore(); }
      else if (s.k === 'legs') drawLegs(c, rideArt, s.row, seat, walk, id);
      else if (s.k === 'body') {
        c.save(); c.translate(bx, by);
        if (e) {
          const h = s.sit ? hip + 3 : fh;
          c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
          c.drawImage(e.img, s.col * fw, s.row * fh, fw, h, -fw / 2, -fh, fw, h);
        } else if (fallback) {
          c.scale(flip / k, 1 / k);
          fallback(c, shirt ? Object.assign({}, look, { shirt }) : look, 0, 0, dir, moving && !(opts && opts.ride) ? walk : 0, time);
        }
        c.restore();
      } else if (s.k === 'tint' && e) {
        const mask = pic('hinh-anh/nhan-vat/' + id + '-ao.png');
        if (mask) {
          const h = body.sit ? hip + 3 : fh;
          c.save(); c.translate(bx, by);
          c.drawImage(tinted(mask, s.color, s.col * fw, s.row * fh, fw, h), 0, 0, fw, h, -fw / 2, -fh, fw, h);
          c.restore();
        }
      }
    }
    c.restore();
  }

  function drawLegs(c, a, row, seat, walk, id) {
    if (!a || !seat) return;
    const cr = a.crank[row];
    const loc = p => [p[0] - a.ox, p[1] - a.oy];
    const feet = pedals(cr, walk || 0).map(loc);
    const fwd = [cr.ahead[0], cr.ahead[1] - 4];
    // the far leg first: the second foot is on the far side
    for (const i of [1, 0]) {
      const s = i ? -1 : 1;
      const hip = [seat[0] + cr.side[0] * s * 0.6, seat[1] + 4 + cr.side[1] * s * 0.6];
      const kn = knee(hip, feet[i], LEG, fwd);
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.strokeStyle = 'rgba(40,24,16,.9)'; c.lineWidth = 13;
      c.beginPath(); c.moveTo(hip[0], hip[1]); c.lineTo(kn[0], kn[1]); c.lineTo(feet[i][0], feet[i][1]); c.stroke();
      c.strokeStyle = PANTS[id] || PANTS.boy; c.lineWidth = 10;
      c.beginPath(); c.moveTo(hip[0], hip[1]); c.lineTo(kn[0], kn[1]); c.lineTo(feet[i][0], feet[i][1]); c.stroke();
      c.fillStyle = SHOE; c.beginPath(); c.ellipse(feet[i][0] + 2, feet[i][1], 7, 4.5, 0, 0, Math.PI * 2); c.fill();
    }
  }

  // The dressed detective everywhere the detective is drawn: worn things come from TT.wear.now.
  // set(profile): what this detective wears from now on; the pictures start loading at once.
  function set(p) {
    W.now = TT.shop ? TT.shop.worn(p) : {};
    for (const slot in W.now) { const a = art(W.now[slot].id); if (a) pic(a.file); }
    if (W.now.shirt && p) pic('hinh-anh/nhan-vat/' + (p.avatar === 'girl' ? 'girl' : 'boy') + '-ao.png');
  }
  const W = TT.wear = { plan, pedals, knee, draw, set, now: {}, picture: file => pic(file), missing: file => !!(pics[file] && pics[file].bad) };
  const A = TT.art;
  if (A.char) {
    const before = A.char;
    A.char = function (c, look, x, y, dir, walk, time) {
      const worn = look && look.detective ? W.now : null;
      if (!worn || !Object.keys(worn).some(s => s !== 'ride')) return before.apply(this, arguments);
      return draw(c, look, x, y, dir, walk, time, worn, {}, before);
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
