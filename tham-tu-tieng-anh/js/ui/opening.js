// The opening film of a case on the screen: the room of the crime, the people walking, captions in
// English (with Vietnamese under them), sounds, and the culprit as a black figure. What happens when is
// js/core/opening.js. After the case is solved the same film can be watched again "for the truth": then
// the culprit is drawn as who it really is.
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el, O = TT.opening, A = TT.art, st = TT.state;
  const T = 64, W = 20 * T, H = 9 * T;
  // Every black figure has the same shape, whoever it really is, so its shape gives nothing away.
  const FIGURE = { sex: 'm', skin: '#000', hair: '#000', style: 'short', shirt: '#000', pants: '#000' };
  let speed = 1, live = null;

  function background(C, room, things) {
    const bg = document.createElement('canvas');
    bg.width = W; bg.height = H;
    const b = bg.getContext('2d');
    A.room(b, room, T);
    for (const p of room.props || []) if (p.flat) A.prop(b, p, T);
    for (const t of things) if (t.flat) A.prop(b, { k: t.prop, x: t.x, y: t.y, w: t.w, h: t.h }, T);
    return bg;
  }

  // A black figure: the person drawn on a small canvas, then painted over in black.
  const shadowPic = document.createElement('canvas');
  shadowPic.width = 200; shadowPic.height = 230;
  function figure(c, a, time) {
    const s = shadowPic.getContext('2d');
    s.save(); s.clearRect(0, 0, 200, 230); s.globalCompositeOperation = 'source-over';
    A.char(s, FIGURE, 100, 215, a.dir, a.moving ? a.walk : 0, time);
    s.globalCompositeOperation = 'source-in'; s.fillStyle = '#0d0b14'; s.fillRect(0, 0, 200, 230); s.restore();
    c.save();
    A.draw.ell(c, a.x * T, a.y * T, 19, 6.5, 'rgba(0,0,0,.35)');
    c.shadowColor = 'rgba(190,170,255,.55)'; c.shadowBlur = 10;
    c.drawImage(shadowPic, a.x * T - 100, a.y * T - 215);
    c.restore();
    // A question mark floats over its head.
    const bob = Math.sin(time / 300) * 3;
    c.save(); c.font = '900 30px system-ui, sans-serif'; c.textAlign = 'center';
    c.lineWidth = 5; c.strokeStyle = '#0d0b14'; c.strokeText('?', a.x * T, a.y * T - 128 + bob);
    c.fillStyle = '#f4d35e'; c.fillText('?', a.x * T, a.y * T - 128 + bob); c.restore();
  }
  // Only a long blurry shadow on the floor, thrown by the morning sun from the window: something big?
  function bigShadow(c, a, time) {
    const sw = a.moving ? Math.sin(a.walk * 1.4) * 0.06 : Math.sin(time / 500) * 0.02;
    c.save();
    c.filter = 'blur(9px)';
    c.translate(a.x * T, a.y * T); c.rotate(0.25 + sw);
    c.fillStyle = 'rgba(12,8,24,.62)';
    c.beginPath(); c.ellipse(0, 95, 46, 120, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(0, 225, 40, 34, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.moveTo(-34, 240); c.lineTo(-30, 292); c.lineTo(-8, 252); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(34, 240); c.lineTo(30, 292); c.lineTo(8, 252); c.closePath(); c.fill();
    c.restore();
  }

  function play(C, opts) {
    const op = C && C.opening;
    if (!op) return Promise.resolve();
    const reveal = !!(opts && opts.reveal);
    return new Promise(resolve => {
      const room = C.rooms[op.room], fresh = st.newCase(C);
      const things = Object.keys(C.things).map(id => Object.assign({ id }, C.things[id]))
        .filter(t => t.room === op.room && !t.npc && !t.spot && t.prop && st.check(fresh, t.when));
      const bg = background(C, room, things);
      const tl = O.timeline(op);
      const canvas = el('canvas', { width: W, height: H, class: 'op-film' });
      const ctx = canvas.getContext('2d');
      const en = el('div', { class: 'op-en' }), vi = el('div', { class: 'op-vi' + (ui.helping() ? '' : ' hidden') });
      // Only English, like the talks: the Vietnamese shows when asked for, or always if the settings say so.
      const translate = el('button', { class: 'btn small ghost', id: 'opening-translate', onclick: () => vi.classList.toggle('hidden') }, 'Dịch');
      const go = el('button', { class: 'btn primary big hidden', id: 'opening-go', onclick: () => finish() }, (opts && opts.go) || 'Bắt đầu điều tra ▸');
      const root = el('div', { class: 'opening' + (reveal ? ' truth' : ''), id: 'opening', 'data-case': C.id },
        el('div', { class: 'op-top' },
          el('span', { class: 'op-tag' }, reveal ? '🎬 SỰ THẬT' : '🎬 CẢNH MỞ ĐẦU'),
          el('span', { class: 'op-name' }, C.title + ' · ' + C.titleVi),
          el('button', { class: 'btn small ghost', id: 'opening-skip', onclick: () => finish() }, 'Bỏ qua ▸')),
        el('div', { class: 'op-stage' }, canvas,
          el('div', { class: 'op-when' }, el('b', {}, op.when[0]), el('span', {}, op.when[1])),
          reveal ? el('div', { class: 'op-note' }, 'Xem lại, lần này thấy rõ thủ phạm thật.') : null),
        el('div', { class: 'op-cap' }, el('div', { class: 'op-words' }, en, vi), translate, go));
      document.getElementById('stage').appendChild(root);
      const talk = TT.store && TT.store.setting('autoSpeak') !== false;
      let raf = 0, last = -1, said = null, ended = false, t = 0, before = null;
      live = { C, reveal, t: 0, frame: null };

      function draw(now) {
        t += before == null ? 0 : Math.min(0.1, (now - before) / 1000) * speed;
        before = now;
        const f = O.frame(op, Math.min(t, tl.length));
        live.t = t; live.frame = f;
        for (const name of O.cues(op, last, t)) TT.audio.sfx(name);
        last = t;
        // the caption
        const cap = f.caption;
        if ((cap && cap[0]) !== said) {
          said = cap && cap[0];
          en.textContent = cap ? cap[0] : ''; vi.textContent = cap ? cap[1] : '';
          if (cap && talk) TT.audio.speak(cap[0]);
        }
        // the picture
        ctx.save();
        if (f.shake) ctx.translate((Math.random() - 0.5) * f.shake * 2, (Math.random() - 0.5) * f.shake * 2);
        ctx.drawImage(bg, 0, 0);
        const items = [];
        for (const p of room.props || []) if (!p.flat) items.push({ y: p.y + p.h / 2, draw: () => A.prop(ctx, p, T) });
        for (const th of things) if (!th.flat) items.push({ y: th.y + th.h / 2, draw: () => A.prop(ctx, { k: th.prop, x: th.x, y: th.y, w: th.w, h: th.h }, T) });
        for (const a of f.actors) {
          if (a.hidden) continue;
          const culprit = a.id === 'culprit';
          if (culprit && !reveal && op.cast.culprit.shadow === 'big') { items.push({ y: 0.2, draw: () => bigShadow(ctx, a, now) }); continue; }
          if (culprit && !reveal) { items.push({ y: a.y, draw: () => figure(ctx, a, now) }); continue; }
          const look = (C.people[culprit ? C.culprit : a.id] || {}).look;
          if (look) items.push({ y: a.y, draw: () => A.char(ctx, look, a.x * T, a.y * T, a.dir, a.moving ? a.walk : 0, now) });
        }
        for (const it of f.items) {
          if (it.hidden) continue;
          items.push({ y: it.heldBy ? it.y + 0.01 : it.lift ? it.y + 0.75 : it.y, draw: () => {
            ctx.save(); ctx.translate(it.x * T, (it.y - it.lift) * T); if (it.wobble) ctx.rotate(it.wobble);
            A.prop(ctx, { k: it.prop, x: 0, y: 0, w: it.w, h: it.h }, T); ctx.restore();
          } });
        }
        items.sort((a, b) => a.y - b.y);
        for (const i of items) i.draw();
        ctx.restore();
        // the light: evening, a flash, and a dark edge like an old film
        if (f.dark) { ctx.fillStyle = 'rgba(14,16,48,' + f.dark + ')'; ctx.fillRect(0, 0, W, H); }
        const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62);
        v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)');
        ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
        if (f.flash) { ctx.fillStyle = 'rgba(255,255,255,' + f.flash + ')'; ctx.fillRect(0, 0, W, H); }
        if (t >= tl.length && !ended) { ended = true; go.classList.remove('hidden'); go.focus(); }
        raf = requestAnimationFrame(draw);
      }
      raf = requestAnimationFrame(draw);

      const off = ui.onKey(e => { if (e.key === 'Escape' || (ended && (e.key === 'Enter' || e.key === ' '))) finish(); });
      function finish() {
        if (!root.isConnected) return;
        cancelAnimationFrame(raf); off(); TT.audio.hush();
        root.remove(); live = null;
        resolve();
      }
    });
  }

  ui.opening = {
    play,
    // For the end-to-end test: what the film shows now, and a faster film.
    test: { now: () => live && { t: live.t, reveal: live.reveal, frame: live.frame }, speed: k => { speed = k; } },
  };
})();
