// The film stage: draws second t of an episode into a 1920 x 1080 picture. The room, furniture and people are
// drawn by the game's own art (js/art); on top come the speech bubble, the subtitle and the cards.
// Nothing here reads a clock or throws a dice: the same t always gives the same picture, so the episode can
// be filmed frame by frame (tools/phim/quay.js). What happens when is phim/may-quay.js.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const A = TT.art, F = TT.filmCore;
  const W = 1920, H = 1080, T = 64, SHARP = 3;          // the camera goes close: everything is painted 3 times finer than in the game
  const FIGURE = { sex: 'm', skin: '#000', hair: '#000', style: 'short', shirt: '#000', pants: '#000' };
  const NAME_COLOURS = { me: '#1f8a7c', mai: '#8e5bb5', lan: '#d9518a', nam: '#3f7fd6', minh: '#d9534f', phong: '#c98a10', long: '#4a6fa5', hoa: '#2e8b57' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const ease = p => (p <= 0 ? 0 : p >= 1 ? 1 : p * p * (3 - 2 * p));
  const pop = age => { const p = clamp(age / 0.32, 0, 1); return 1 + 0.12 * Math.sin(p * Math.PI) * (1 - p) - (1 - ease(p)) * 0.12; };

  // a quick arrival that goes a little too far and comes back (0 … 1 … a bit over … 1)
  const spring = u => { u = clamp(u, 0, 1); const c = 1.70158; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
  const phaseOf = id => { let h = 7; for (const ch of String(id)) h = (h * 31 + ch.charCodeAt(0)) % 997; return h / 997 * Math.PI * 2; };
  // the same dice every time: number n of a throw, 0 … 1
  const dice = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  A.sharp = SHARP;
  let film, C, hero, built, ctx, el = {}, backs = new Map(), painted = -1;
  let shownSpeech = null, shownCard = null, shadowPic = null, fx = null;

  const lookOf = (scene, id) => {
    const own = scene.src.cast && scene.src.cast[id] && scene.src.cast[id].look;
    if (own) return own;                  // somebody in other clothes for this scene (a disguise)
    if (id === 'me') return hero;
    if (id === 'culprit') return scene.src.reveal ? C.people[C.culprit].look : null;
    return (C.people[id] && C.people[id].look) || (TT.cast.looks && TT.cast.looks[id]) || null;
  };
  const nameOf = id => (id === 'me' ? film.heroName || 'Detective' : (C.people[id] && C.people[id].name) || id);
  const picId = id => (id === 'me' ? film.hero || 'girl' : id);

  // ---- the room behind the people -----------------------------------------------------------------
  function thingsOf(scene) {
    const hide = scene.src.hide || [];
    return Object.keys(C.things).map(id => Object.assign({ id }, C.things[id]))
      .filter(t => t.room === scene.room && !t.npc && !t.spot && t.prop && !hide.includes(t.id));
  }
  function back(scene) {
    if (painted !== TT.pics.version()) { backs.clear(); painted = TT.pics.version(); }
    let b = backs.get(scene.index);
    if (b) return b;
    const room = C.rooms[scene.room], things = thingsOf(scene);
    const pic = document.createElement('canvas');
    pic.width = 20 * T * SHARP; pic.height = 9 * T * SHARP;
    const c = pic.getContext('2d');
    c.scale(SHARP, SHARP);
    A.room(c, room, T);
    for (const p of room.props || []) if (p.flat) A.prop(c, p, T);
    for (const t of things) if (t.flat) A.prop(c, { k: t.prop, x: t.x, y: t.y, w: t.w, h: t.h }, T);
    b = { pic, room, things };
    backs.set(scene.index, b);
    return b;
  }

  // The game's people have three pictures for a walk: a step with the left foot, standing, a step with the right.
  // The game shows the standing one half of the time, which in a film looks like sliding. Here the legs are
  // apart for four fifths of each step and together only in passing. walk: the film's walk cycle (a step each
  // half turn); returns the cycle as the game's drawing expects it.
  function legs(walk) {
    const half = Math.PI, u = (walk % half) / half, step = Math.floor(walk / half);
    return Math.max(1e-6, step * half + (u < 0.8 ? u / 0.8 : 1 + (u - 0.8) / 0.2) * half / 2);
  }

  // A walker is not a picture pushed along: the body leans into the walk, the more the faster, and the weight
  // goes from one foot to the other. Turns the drawing a little about the feet; returns what undoes it.
  function gait(c, a) {
    if (!a.moving) return () => {};
    const pace = a.pace == null ? 1 : a.pace, side = /right/.test(a.dir) ? 1 : /left/.test(a.dir) ? -1 : 0;
    const lean = side * (0.045 + 0.05 * (a.hurry || 0)) * pace, sway = Math.sin(a.walk) * (side ? 0.018 : 0.034) * pace;
    c.save(); c.translate(a.x * T, a.y * T); c.rotate(lean + sway); c.translate(-a.x * T, -a.y * T);
    return () => c.restore();
  }

  // People are alive, not pictures put down: they breathe, hop into what they say (higher when glad or
  // startled, sinking when worried), jump at a surprise, gather before a walk and sink a little on stopping.
  // Squash and stretch about the feet; returns what undoes it.
  const hopOf = (age, len, high) => (age < 0 || age > len ? 0 : high * 4 * (age / len) * (1 - age / len));
  function act(c, a, S, ms) {
    let sx = 1, sy = 1, lift = 0, dx = 0;
    if (!a.moving) sy += 0.011 * Math.sin(ms / 640 + phaseOf(a.id));
    if (a.settle != null) { const k = Math.sin(a.settle * Math.PI) * (1 - a.settle * 0.6); sy -= 0.06 * k; sx += 0.045 * k; }
    if (a.ready != null) { sy -= 0.045 * a.ready; sx += 0.03 * a.ready; }
    const sp = S.speech;
    if (sp && sp.kind === 'say' && sp.who === a.id && !a.moving) {
      const mood = sp.mood || A.moodOf(sp.en), age = sp.age, low = mood === 'sad' || mood === 'worried';
      lift += hopOf(age, 0.3, mood === 'surprised' ? 15 : mood === 'happy' ? 11 : low ? 0 : 6) + (mood === 'happy' ? hopOf(age - 0.34, 0.26, 7) : 0);
      if (low) { sy -= 0.035 * ease(age / 0.35); dx += Math.sin(age * 31) * 1.5 * Math.max(0, 1 - age / 0.55); }
      if (sp.p < 1) { const k = Math.abs(Math.sin(age * 7.4)); sy += 0.028 * k; sx -= 0.012 * k; }
    }
    for (const e of S.emotes) {
      if (e.who !== a.id || a.moving) continue;
      lift += hopOf(e.age, 0.34, e.sign === '!' ? 16 : 8);
      const land = (e.age - 0.34) / 0.16;
      if (land > 0 && land < 1) { sy -= 0.07 * Math.sin(land * Math.PI); sx += 0.05 * Math.sin(land * Math.PI); }
    }
    if (lift) { sy += 0.05 * lift / 16; sx -= 0.03 * lift / 16; }
    c.save(); c.translate(a.x * T + dx, a.y * T - lift); c.scale(sx, sy); c.translate(-a.x * T, -a.y * T);
    return () => c.restore();
  }

  // The somebody of an opening film: a black figure with a question mark, the same shape whoever it is.
  function figure(c, a, ms) {
    shadowPic = shadowPic || Object.assign(document.createElement('canvas'), { width: 400, height: 460 });
    const s = shadowPic.getContext('2d');
    s.save(); s.setTransform(2, 0, 0, 2, 0, 0); s.clearRect(0, 0, 200, 230); s.globalCompositeOperation = 'source-over';
    A.char(s, FIGURE, 100, 215, a.dir, a.moving ? legs(a.walk) : 0, ms);
    s.globalCompositeOperation = 'source-in'; s.fillStyle = '#0d0b14'; s.fillRect(0, 0, 200, 230); s.restore();
    c.save();
    A.draw.ell(c, a.x * T, a.y * T, 19, 6.5, 'rgba(0,0,0,.35)');
    c.shadowColor = 'rgba(190,170,255,.55)'; c.shadowBlur = 10;
    c.drawImage(shadowPic, a.x * T - 100, a.y * T - 215, 200, 230);
    c.restore();
    const bob = Math.sin(ms / 300) * 3;
    c.save(); c.font = '900 30px Inter, system-ui, sans-serif'; c.textAlign = 'center';
    c.lineWidth = 5; c.strokeStyle = '#0d0b14'; c.strokeText('?', a.x * T, a.y * T - 112 + bob);
    c.fillStyle = '#f4d35e'; c.fillText('?', a.x * T, a.y * T - 112 + bob); c.restore();
  }

  // A culprit that is no person: only a long shadow on the floor in the morning light, under the same sign.
  function shade(c, a, ms) {
    c.save(); c.translate(a.x * T + 30, a.y * T + 62); c.rotate(-0.42); c.filter = 'blur(9px)';
    A.draw.ell(c, 0, 0, 30, 96, 'rgba(13,11,20,.62)'); A.draw.ell(c, -3, -86, 22, 24, 'rgba(13,11,20,.62)');
    c.restore();
    const bob = Math.sin(ms / 300) * 3;
    c.save(); c.font = '900 30px Inter, system-ui, sans-serif'; c.textAlign = 'center';
    c.lineWidth = 5; c.strokeStyle = '#0d0b14'; c.strokeText('?', a.x * T, a.y * T - 30 + bob);
    c.fillStyle = '#f4d35e'; c.fillText('?', a.x * T, a.y * T - 30 + bob); c.restore();
  }

  // A sign that pops up over a head.
  function emote(c, a, e) {
    const k = pop(e.age) * (e.dur - e.age < 0.2 ? Math.max(0, (e.dur - e.age) / 0.2) : 1);
    c.save(); c.translate(a.x * T + 26, a.y * T - 122); c.scale(k, k);
    c.fillStyle = '#fffdf5'; c.strokeStyle = '#2b2118'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(0, 0, 17, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12, 12); c.lineTo(-20, 24); c.lineTo(-3, 16); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#fffdf5'; c.beginPath(); c.arc(0, 0, 15.5, 0, Math.PI * 2); c.fill();
    c.font = '900 24px Inter, system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = e.sign === '!' || e.sign === '♥' ? '#d9534f' : e.sign === '?' ? '#2767b0' : '#2b2118';
    c.fillText(e.sign, 0, 1.5);
    c.restore();
  }

  // Where the camera puts tile (0, 0) and how big a game pixel is on the picture.
  function view(cam, hasRoom) {
    const s = W / (cam.w * T);
    let ox = W / 2 - cam.x * T * s, oy = H / 2 - cam.y * T * s;
    if (hasRoom) {
      const rw = 20 * T * s, rh = 9 * T * s;
      ox = rw >= W ? clamp(ox, W - rw, 0) : (W - rw) / 2;
      oy = rh >= H ? clamp(oy, H - rh, 0) : (H - rh) / 2;
    }
    return { s, ox, oy };
  }

  function paintRoom(S, v) {
    const { scene, frame, lt } = S, ms = lt * 1000;
    const b = back(scene), room = b.room;
    ctx.save();
    if (frame.shake) ctx.translate(Math.sin(lt * 91) * frame.shake * v.s, Math.cos(lt * 113) * frame.shake * v.s);
    ctx.setTransform(v.s, 0, 0, v.s, v.ox, v.oy);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(b.pic, 0, 0, 20 * T, 9 * T);
    const items = [];
    for (const p of room.props || []) if (!p.flat) items.push({ y: p.y + p.h / 2, draw: () => A.prop(ctx, p, T) });
    for (const th of b.things) if (!th.flat) items.push({ y: th.y + th.h / 2, draw: () => A.prop(ctx, { k: th.prop, x: th.x, y: th.y, w: th.w, h: th.h }, T) });
    for (const a of frame.actors) {
      if (a.hidden) continue;
      const look = lookOf(scene, a.id);
      if (a.id === 'culprit' && !look && scene.src.cast.culprit.shadow === 'big') { items.push({ y: a.y, draw: () => shade(ctx, a, ms) }); continue; }
      if (a.id === 'culprit' && !look) { items.push({ y: a.y, draw: () => { const undo = act(ctx, a, S, ms), back = gait(ctx, a); figure(ctx, a, ms); back(); undo(); } }); continue; }
      if (!look) continue;
      items.push({ y: a.y, draw: () => { const undo = act(ctx, a, S, ms), back = gait(ctx, a); A.char(ctx, look, a.x * T, a.y * T, a.dir, a.moving ? legs(a.walk) : 0, ms); back(); undo(); } });
    }
    for (const it of frame.items) {
      if (it.hidden) continue;
      items.push({ y: it.heldBy ? it.y + 0.01 : it.lift ? it.y + 0.75 : it.y, draw: () => {
        ctx.save(); ctx.translate(it.x * T, (it.y - it.lift) * T); if (it.wobble) ctx.rotate(it.wobble);
        A.prop(ctx, { k: it.prop, x: 0, y: 0, w: it.w, h: it.h }, T); ctx.restore();
      } });
    }
    items.sort((p, q) => p.y - q.y);
    for (const i of items) i.draw();
    for (const e of S.emotes) { const a = frame.actors.find(x => x.id === e.who); if (a && !a.hidden) emote(ctx, a, e); }
    ctx.restore();
    // the light: evening, the soft dark edge of a film, a camera flash
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (frame.dark) { ctx.fillStyle = 'rgba(14,16,48,' + frame.dark + ')'; ctx.fillRect(0, 0, W, H); }
    const strong = scene.src.look === 'film' || scene.src.look === 'memory';
    const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, W * 0.68);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,' + (strong ? 0.6 : 0.2) + ')');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (scene.src.look === 'memory') { ctx.fillStyle = 'rgba(150,105,40,.2)'; ctx.fillRect(0, 0, W, H); }
    if (frame.flash) { ctx.fillStyle = 'rgba(255,255,255,' + frame.flash + ')'; ctx.fillRect(0, 0, W, H); }
  }

  // ---- words over the picture ---------------------------------------------------------------------
  // A face for the bubble: one of the five moods of the person's portrait sheet, or the drawn portrait.
  // The sheet is painted into a canvas at once, so the face is there in the very frame the bubble appears.
  const face = (id, mood, px) => '<div class="bb-face" data-who="' + esc(id) + '" data-mood="' + esc(mood) + '" data-px="' + (px || 340) + '"></div>';
  function faces(root, scene) {
    root.querySelectorAll('.bb-face[data-who]').forEach(box => {
      const id = box.dataset.who, mood = box.dataset.mood, e = TT.pics.entry('portraits', picId(id));
      if (!e) { const look = lookOf(scene, id); box.innerHTML = look ? A.portrait(look, mood) : ''; return; }
      const img = e.img, n = e.cells || Math.max(1, Math.round(img.width / img.height)), cw = img.width / n;
      const cv = document.createElement('canvas');
      const R = +box.dataset.px || 340;
      cv.width = R; cv.height = R;
      const c = cv.getContext('2d'), k = Math.max(R / cw, R / img.height);
      c.imageSmoothingQuality = 'high';
      c.drawImage(img, TT.pics.moodCell(mood, n) * cw, 0, cw, img.height, (R - cw * k) / 2, (R - img.height * k) / 2, cw * k, img.height * k);
      box.appendChild(cv);
    });
  }
  const spans = text => String(text).split(/\s+/).filter(Boolean).map(w => '<span>' + esc(w) + '</span>').join(' ');

  function words(S, v) {
    const sp = S.speech && !S.speech.quiet ? S.speech : null;
    // While a card covers the picture nobody can be seen speaking: the words go to the foot, with the name.
    const covered = !!(sp && sp.kind === 'say' && S.card && S.card.card && /clue|doc|quiz|stamp|pic/.test(S.card.card.kind));
    const id = sp ? sp.kind + '|' + sp.start + '|' + S.scene.index + '|' + covered : null;
    if (id !== shownSpeech) {
      shownSpeech = id;
      el.bubble.innerHTML = ''; el.sub.innerHTML = '';
      // In a film that speaks Vietnamese the picture carries the English, and nothing is written twice.
      const inVi = film.speak === 'vi';
      if (sp && sp.kind === 'say' && !covered) {
        const mood = sp.mood || A.moodOf(sp.en);
        el.bubble.innerHTML = '<div class="bb" style="--who:' + (NAME_COLOURS[sp.who] || '#5b6477') + '">' + face(sp.who, mood) +
          '<div class="bb-body"><div class="bb-name">' + esc(nameOf(sp.who)) + '</div><div class="bb-en">' + spans(sp.en) + '</div></div><i class="bb-tail"></i></div>';
        faces(el.bubble, S.scene);
        if (!inVi) el.sub.innerHTML = '<div class="sub">' + esc(sp.vi) + '</div>';
      } else if (sp && sp.kind === 'nar') {
        if (!inVi) el.sub.innerHTML = '<div class="sub nar">' + esc(sp.vi) + '</div>';
        else if (sp.en) el.sub.innerHTML = '<div class="sub nar"><div class="nar-en">' + spans(sp.en) + '</div></div>';
      } else if (sp) {
        el.sub.innerHTML = '<div class="sub line">' + (covered ? '<div class="line-who" style="background:' + (NAME_COLOURS[sp.who] || '#5b6477') + '">' + esc(nameOf(sp.who)) + '</div>' : '') +
          '<div class="line-en">' + spans(sp.en) + '</div>' + (!inVi && sp.vi ? '<div class="line-vi">' + esc(sp.vi) + '</div>' : '') + '</div>';
      }
    }
    if (!sp) return;
    const inP = clamp(sp.age / 0.16, 0, 1);
    el.sub.style.opacity = inP;
    // the words light up as they are spoken
    const box = sp.kind === 'say' && !covered ? el.bubble : el.sub;
    const list = box.querySelectorAll('.bb-en span, .line-en span, .nar-en span'), lit = Math.ceil(clamp(sp.p * 1.04 + 0.03, 0, 1) * list.length);
    list.forEach((w, i) => w.classList.toggle('lit', i < lit));
    if (sp.kind !== 'say' || covered) return;
    const bb = el.bubble.firstChild, a = S.frame.actors.find(x => x.id === sp.who);
    if (!a) return;
    const hx = v.ox + a.x * T * v.s, top = v.oy + (a.y * T - 126) * v.s, feet = v.oy + a.y * T * v.s;
    const bw = bb.offsetWidth, bh = bb.offsetHeight;
    const left = clamp(hx - bw / 2, 96, W - 40 - bw);
    // Over the head; under the feet when asked, or when there is no room above and the bubble would hide the face.
    const under = sp.below || top - bh - 26 < -40;
    const y = under ? Math.min(feet + 34, H - 200 - bh) : Math.max(62, top - bh - 26);     // the face stands 44 px above its bubble
    bb.classList.toggle('up', under);
    bb.style.left = left + 'px'; bb.style.top = y + 'px';
    bb.style.opacity = inP; bb.style.transform = 'scale(' + pop(sp.age) + ')';
    bb.style.transformOrigin = clamp(hx - left, 40, bw - 40) + 'px ' + (under ? '0' : '100%');
    bb.querySelector('.bb-tail').style.left = clamp(hx - left, 150, bw - 54) + 'px';
    // the face on the bubble: it lands with a bounce and moves with the voice
    const fc = bb.querySelector('.bb-face'), talk = sp.p < 1 ? Math.abs(Math.sin(sp.age * 7.4)) : 0, land = 0.55 + 0.45 * spring((sp.age - 0.04) / 0.4);
    fc.style.transform = 'rotate(' + (-5 + 2.2 * Math.sin(sp.age * 2.6)).toFixed(2) + 'deg) scale(' + (land * (1 - 0.02 * talk)).toFixed(4) + ',' + (land * (1 + 0.045 * talk)).toFixed(4) + ')';
  }

  // ---- cards --------------------------------------------------------------------------------------
  // Words that come one by one: each in a box of its own (hot: the words that get the bright colour).
  const bare = w => String(w).toLowerCase().replace(/[^a-z0-9]/g, '');
  const split = (text, hot) => String(text).split(/\s+/).filter(Boolean)
    .map(w => '<span class="wd' + ((hot || []).some(h => bare(h) === bare(w)) ? ' hot' : '') + '">' + esc(w) + '</span>').join(' ');
  const BURST = '<div class="burst"></div>', DOTS = '<div class="dots"></div>';
  // who teaches the English corner, in the corner of the picture
  const teacher = c => (c.who ? '<div class="co-who">' + face(c.who, c.mood || 'happy', 520) + '</div>' : '');
  const CARDS = {
    // the question of the episode, thrown on the picture in its first seconds
    hook: c => '<div class="cd-hook">' + split(c.text, c.hot) + '</div>',
    title: c => '<div class="cd-title cd-sun' + (c.title.length > 24 ? ' long' : '') + '">' + BURST + '<div class="tt-over drop">' + esc(c.over) + '</div>' +
      '<div class="tt-name">' + split(c.title, c.hot) + '</div><div class="tt-sub popin">' + esc(c.sub) + '</div><div class="tt-ep popin">' + esc(c.ep) + '</div>' +
      '<div class="tt-row">' + (c.who ? '<div class="tt-who popin" data-tilt="-4">' + face(c.who, c.mood || 'happy', 620) + '</div>' : '') +
      (c.pic ? '<div class="tt-pic popin" data-tilt="5">' + A.clue(c.pic) + '<b>?</b></div>' : '') +
      (c.other ? '<div class="tt-other popin" data-tilt="4">' + face(c.other[0], c.other[1] || 'neutral', 480) + '</div>' : '') + '</div></div>',
    clue: c => {
      const k = C.clues[c.id];
      const vi = film.speak !== 'vi';
      return '<div class="cd-dim"></div><div class="cd-rays"></div><div class="cd-paper cd-clue"><div class="cl-pic">' + A.clue(c.id) + '</div><div class="cl-words">' +
        '<div class="cl-tag">' + (vi ? 'MANH MỐI · CLUE' : 'CLUE') + '</div><div class="cl-en">' + esc(k.en) + '</div>' + (vi ? '<div class="cl-vi">' + esc(k.vi) + '</div>' : '') +
        '<div class="cl-desc">' + esc(k.desc) + '</div>' + (vi ? '<div class="cl-descvi">' + esc(k.descVi) + '</div>' : '') + '</div></div>';
    },
    doc: c => {
      const d = C.docs[c.id];
      // a letter or a notice: its lines, one under the other
      if (d.lines) return '<div class="cd-dim"></div><div class="cd-paper cd-doc cd-letter"><div class="dc-title">' + esc(d.title) + '</div>' +
        d.lines.map((l, i) => '<p class="' + ((c.mark || []).includes(i) ? 'mark' : '') + '">' + esc(l) + '</p>').join('') + '</div>';
      // wide: a broad sheet for a table with long cells; only: the rows shown (their numbers; mark still counts all rows)
      return '<div class="cd-dim"></div><div class="cd-paper cd-doc' + (c.wide ? ' cd-wide' : '') + '"><div class="dc-title">' + esc(d.title) + '</div><table><tr>' +
        d.head.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr>' +
        d.rows.map((r, i) => (c.only && !c.only.includes(i) ? '' : '<tr class="' + ((c.mark || []).includes(i) ? 'mark' : '') + '">' + r.map(x => '<td>' + esc(x) + '</td>').join('') + '</tr>')).join('') +
        '</table></div>';
    },
    quiz: c => '<div class="cd-dim deep"></div><div class="cd-quiz"><div class="qz-tag">' + esc(c.tag) + '</div><div class="qz-q">' + esc(c.q) + '</div>' +
      '<div class="qz-opts">' + c.opts.map((o, i) => '<div class="qz-opt" data-i="' + i + '">' +
        (o.who ? face(o.who, 'neutral') : '<b>' + 'ABC'[i] + '</b>') + '<span>' + esc(o.t) + '</span></div>').join('') +
      '</div><div class="qz-clock"><i></i></div></div>',
    stamp: c => '<div class="cd-dim"></div><div class="cd-stamp"><div class="st-en">' + esc(c.en) + '</div></div>' + (c.vi ? '<div class="st-vi">' + esc(c.vi) + '</div>' : ''),
    head: c => '<div class="cd-head cd-sky">' + DOTS + '<div class="hd-title">' + split(c.title) + '</div><div class="hd-sub popin">' + esc(c.sub) + '</div></div>' + teacher(c),
    word: c => {
      const w = C.vocab[c.id];
      return '<div class="cd-corner cd-sky">' + DOTS + '</div>' + teacher(c) + '<div class="cd-word"><div class="wd-n">' + c.n + ' / ' + c.of + '</div><div class="wd-en">' + esc(w.en) + '</div>' +
        '<div class="wd-ipa">' + esc(w.ipa) + '</div><div class="wd-vi">' + esc(w.vi) + '</div>' +
        '<div class="wd-ex">' + spans(c.ex || w.ex) + '</div>' + (film.speak !== 'vi' ? '<div class="wd-exvi">' + esc(c.exVi || w.exVi) + '</div>' : '') + '</div>';
    },
    ladder: c => '<div class="cd-corner cd-sky">' + DOTS + '</div>' + teacher(c) + '<div class="cd-ladder"><div class="ld-title">' + esc(c.title) + '</div>' +
      c.rows.map((r, i) => '<div class="ld-row' + (i < c.on ? ' on' : '') + (i === c.on - 1 ? ' now' : '') + '"><div class="ld-word">' + esc(r.word) + '</div>' +
        (r.pic ? '<div class="ld-pic">' + r.pic + '</div>' : '<div class="ld-bar"><i data-pct="' + r.pct + '" style="width:' + r.pct + '%"></i></div>') + '<div class="ld-vi">' + esc(r.vi) + '</div>' +
        '<div class="ld-ex">' + esc(r.ex) + '</div></div>').join('') + '</div>',
    next: c => '<div class="cd-next cd-dusk">' + BURST + '<div class="nx-tag drop">' + esc(c.tag) + '</div><div class="nx-title">' + split(c.title, c.hot) + '</div>' +
      '<div class="nx-sub popin">' + esc(c.sub) + '</div><div class="nx-crane popin" data-tilt="-6">' + crane() + '</div></div>',
    note: c => '<div class="cd-note">' + esc(c.text) + '</div>',
    // a picture of the case that is no clue (a street map), big; route: a way drawn on it, in the picture's own
    // measures ('M201 150 V163 …'), text: a line of words under it
    pic: c => '<div class="cd-dim"></div><div class="cd-paper cd-pic"><div class="pc-art">' + A.clue(c.id) +
      (c.route ? '<svg class="pc-route" xmlns="http://www.w3.org/2000/svg" viewBox="' + (c.box || '0 0 320 240') + '"><path d="' + esc(c.route) + '"/></svg>' : '') + '</div>' +
      (c.text ? '<div class="pc-text">' + esc(c.text) + '</div>' : '') + '</div>',
  };
  // A paper crane, the sign of Season 1.
  function crane() {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><g stroke="#aab6cf" stroke-width="2" stroke-linejoin="round">' +
      '<path d="M92 74 L70 12 L112 74 Z" fill="#dfe5f0"/><path d="M130 74 L178 38 L114 74 Z" fill="#eef1f7"/>' +
      '<path d="M70 74 L34 34 L86 74 Z" fill="#f4f6fa"/><path d="M34 34 L12 46 L41 42 Z" fill="#dfe5f0"/>' +
      '<path d="M88 74 L134 14 L120 74 Z" fill="#fdfbf5"/><path d="M70 74 L130 74 L100 106 Z" fill="#fdfbf5"/><path d="M100 74 L100 106" fill="none"/></g></svg>';
  }

  // Paper thrown in the air when something is won: an answer, a closed case. age: seconds since the throw.
  const PAPER = ['#ff5b4d', '#ffc83d', '#2fb8a0', '#46a6ff', '#ffffff', '#b77bff'];
  function confetti(age, x0, y0, n, seed) {
    if (age < 0 || age > 2.4) return;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (dice(seed + i) - 0.5) * 2.7, v = 560 + dice(seed + i + 99) * 820, life = 1.4 + dice(seed + i + 7) * 0.9;
      if (age > life) continue;
      const x = x0 + Math.cos(a) * v * age * (1 - 0.16 * age), y = y0 + Math.sin(a) * v * age + 880 * age * age;
      const s = 12 + dice(seed + i + 3) * 14, turn = age * (4 + dice(seed + i + 5) * 9) + i, flat = Math.abs(Math.cos(turn * 1.7));
      fx.save(); fx.translate(x, y); fx.rotate(turn); fx.globalAlpha = clamp((life - age) / 0.4, 0, 1);
      fx.fillStyle = PAPER[i % PAPER.length]; fx.fillRect(-s / 2, -s * 0.3 * flat - 1, s, s * 0.6 * flat + 2); fx.restore();
    }
  }

  // Something arrives: from nothing, a little too big, then itself (from: second of the card it starts at).
  function arrive(node, age, from, len, more) {
    const k = spring((age - from) / (len || 0.45));
    node.style.opacity = clamp(k * 2.2, 0, 1);
    node.style.transform = (more || '') + 'scale(' + k.toFixed(4) + ')';
    return k;
  }

  function cards(S) {
    const cd = S.card;
    if ((cd && cd.card) !== shownCard) {
      shownCard = cd ? cd.card : null;
      el.card.innerHTML = cd ? CARDS[cd.card.kind](cd.card) : '';
      faces(el.card, S.scene);
      el.card.className = 'layer' + (cd ? ' is-' + cd.card.kind : '');
    }
    if (!cd) return;
    const c = cd.card, age = cd.age, still = !!c.still, q = s => el.card.querySelector(s), all = s => el.card.querySelectorAll(s);
    const inP = still || c.kind === 'hook' ? 1 : clamp(age / 0.22, 0, 1), outP = c.stay ? 1 : clamp(cd.left / 0.25, 0, 1);
    el.card.style.opacity = Math.min(inP, outP);
    const sp = S.speech, taught = sp && sp.kind === 'line' && sp.p < 1 ? Math.abs(Math.sin(sp.age * 7.4)) : 0;
    all('.burst, .cd-rays').forEach(n => { n.style.transform = 'translate(-50%, -50%) rotate(' + (S.t * 7 % 360).toFixed(2) + 'deg)'; });
    const paper = q('.cd-paper');
    if (paper) {
      const k = still ? 1 : spring(age / 0.42);
      paper.style.transform = 'translate(-50%, -50%) rotate(' + ((1 - k) * -4).toFixed(2) + 'deg) scale(' + (0.6 + 0.4 * k).toFixed(4) + ')';
      const pic = q('.cl-pic');
      if (pic) pic.style.transform = 'rotate(' + (Math.sin(age * 9) * 3.5 * Math.max(0, 1 - age / 1.3)).toFixed(2) + 'deg)';
    }
    // the stamp comes down hard, and the paper flies
    const stamp = q('.cd-stamp');
    if (stamp) {
      stamp.style.transform = 'translate(-50%, -50%) rotate(-7deg) scale(' + (1 + 1.6 * (1 - ease(clamp(age / 0.22, 0, 1)))) + ')';
      confetti(age - 0.22, W / 2, H * 0.44, 110, 31);
    }
    if (c.kind === 'hook') {
      all('.wd').forEach((n, i) => {
        const u = clamp((age - 0.12 - i * 0.16) / 0.2, 0, 1), after = clamp((age - 0.32 - i * 0.16) / 0.3, 0, 1);
        n.style.opacity = clamp(u * 3, 0, 1);
        n.style.transform = 'scale(' + (1 + 1.5 * (1 - u) * (1 - u) + 0.1 * Math.sin(after * Math.PI) * (u >= 1 ? 1 : 0)).toFixed(4) + ') rotate(' + ((i % 2 ? 2 : -2) * (1 - after)).toFixed(2) + 'deg)';
      });
    }
    if (c.kind === 'quiz') {
      const wait = 0.5, left = clamp(1 - (age - wait) / c.count, 0, 1), done = age >= wait + c.count;
      arrive(q('.qz-tag'), age, 0.05, 0.4);
      q('.qz-q').style.opacity = clamp((age - 0.2) / 0.25, 0, 1);
      q('.qz-clock i').style.width = left * 100 + '%';
      q('.qz-clock').style.opacity = done ? 0 : clamp((age - 0.9) / 0.3, 0, 1);
      all('.qz-opt').forEach((o, i) => {
        o.classList.toggle('ok', done && i === c.ok); o.classList.toggle('no', done && i !== c.ok);
        const k = arrive(o, age, 0.4 + i * 0.16, 0.45, 'rotate(' + ((1 - spring((age - 0.4 - i * 0.16) / 0.45)) * (i % 2 ? 6 : -6)).toFixed(2) + 'deg) ');
        if (done && i === c.ok) o.style.transform = 'scale(' + (1 + 0.09 * spring((age - wait - c.count) / 0.4)).toFixed(4) + ')';
        else if (done) { o.style.opacity = 0.38; o.style.transform = 'scale(' + (k * 0.96).toFixed(4) + ')'; }
      });
      if (done) confetti(age - wait - c.count, W / 2 + (c.ok - (c.opts.length - 1) / 2) * 450, H * 0.6, 70, 11);
    }
    if (c.kind === 'title' || c.kind === 'next' || c.kind === 'head') {
      all('.drop').forEach(n => { const k = spring((age - 0.1) / 0.45); n.style.opacity = clamp(k * 2.2, 0, 1); n.style.transform = 'translateY(' + ((1 - k) * -70).toFixed(1) + 'px)'; });
      all('.wd').forEach((n, i) => { const k = spring((age - 0.4 - i * 0.13) / 0.42); n.style.opacity = clamp(k * 2.2, 0, 1); n.style.transform = 'scale(' + k.toFixed(4) + ') rotate(' + ((1 - k) * (i % 2 ? 9 : -9)).toFixed(2) + 'deg)'; });
      const words = all('.wd').length;
      all('.popin').forEach((n, i) => arrive(n, age, 0.5 + words * 0.13 + i * 0.17, 0.5, 'rotate(' + (+n.dataset.tilt || 0) + 'deg) '));
      const mark = q('.tt-pic b');
      if (mark) mark.style.transform = 'translateY(' + (Math.sin(age * 4.2) * 9).toFixed(1) + 'px) rotate(' + (Math.sin(age * 2.1) * 6).toFixed(1) + 'deg)';
    }
    // the teacher of the English corner: she comes in with the heading, and moves when a word is said
    const who = q('.co-who');
    if (who) {
      const k = c.kind === 'head' ? spring((age - 0.3) / 0.5) : 1;
      who.style.opacity = clamp(k * 2.2, 0, 1);
      who.style.transform = 'rotate(' + (-4 + 1.5 * Math.sin(S.t * 1.9)).toFixed(2) + 'deg) scale(' + (k * (1 - 0.015 * taught)).toFixed(4) + ',' + (k * (1 + 0.04 * taught)).toFixed(4) + ')';
    }
    if (c.kind === 'word') {
      const w = C.vocab[c.id], k = spring(age / 0.45), began = S.lt - age;
      q('.cd-word').style.transform = 'translate(-50%, -50%) rotate(' + ((1 - k) * (c.n % 2 ? -5 : 5)).toFixed(2) + 'deg) scale(' + (0.65 + 0.35 * k).toFixed(4) + ')';
      // the word swells as it is said; its meaning lands a moment later; the example lights up as it is read
      const said = sp && sp.kind === 'line' && sp.en === w.en ? Math.sin(Math.min(1, sp.age / Math.max(0.5, sp.sound)) * Math.PI) : 0;
      q('.wd-en').style.transform = 'scale(' + (1 + 0.09 * said).toFixed(4) + ')';
      arrive(q('.wd-vi'), age, 0.3, 0.4);
      const ex = c.ex || w.ex, m = S.scene.marks.find(x => x.kind === 'line' && x.en === ex && x.start >= began - 0.01);
      const list = all('.wd-ex span'), lit = m && S.lt >= m.start ? Math.ceil(clamp((S.lt - m.start) / m.sound * 1.04 + 0.03, 0, 1) * list.length) : 0;
      list.forEach((n, i) => n.classList.toggle('lit', i < lit));
    }
    if (c.kind === 'ladder') {
      const now = q('.ld-row.now');
      if (now) {
        const k = spring(age / 0.4);
        now.style.transform = 'scale(' + (0.94 + 0.06 * k).toFixed(4) + ')';
        const bar = now.querySelector('.ld-bar i');
        if (bar) bar.style.width = (+bar.dataset.pct * ease(clamp((age - 0.1) / 0.6, 0, 1))).toFixed(1) + '%';
      }
    }
  }

  // The small note of place and time at the start of a scene.
  function whenNote(S) {
    const w = S.scene.src.when, lt = S.lt - (S.scene.src.whenFrom || 0), show = w && lt > 0 && lt < 4.2 && !S.card;
    el.when.style.opacity = show ? Math.min(clamp((lt - 0.3) / 0.4, 0, 1), clamp((4.2 - lt) / 0.5, 0, 1)) : 0;
    if (show && el.when.dataset.of !== String(S.scene.index)) {
      el.when.dataset.of = String(S.scene.index);
      el.when.innerHTML = '<b>' + esc(w[0]) + '</b>' + (film.speak !== 'vi' && w[1] ? '<span>' + esc(w[1]) + '</span>' : '');
    }
  }

  // Bands of colour sweep across the picture from the right; behind them the scene changes. They are at full
  // speed when they cover everything, which is the moment of the cut.
  const BAND = 3456;
  function wipe(S) {
    el.wipe.style.display = S.wipe ? 'block' : 'none';
    if (S.wipe) el.wipe.firstChild.style.transform = 'translateX(' + (W + 220 - ease(S.wipe.p) * (W + BAND + 440)).toFixed(1) + 'px) skewX(-12deg)';
  }

  // ---- the whole picture --------------------------------------------------------------------------
  function draw(t) {
    const S = F.at(built, t), v = view(S.shot || S.cam, !!S.scene.room);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = S.scene.src.backdrop || '#10162b'; ctx.fillRect(0, 0, W, H);
    if (S.scene.room) paintRoom(S, v);
    fx.clearRect(0, 0, W, H);
    words(S, v);
    cards(S);
    whenNote(S);
    wipe(S);
    el.black.style.opacity = S.fade;
    return S;
  }

  // Pictures load on their own time: the film starts when no new one has arrived for a while.
  function settled() {
    return new Promise(resolve => {
      let last = -1, quiet = 0;
      const tick = () => {
        const v = TT.pics.version();
        quiet = v === last ? quiet + 1 : 0; last = v;
        if (quiet >= 8) resolve(); else setTimeout(tick, 100);
      };
      tick();
    });
  }

  function init(theFilm, heard) {
    film = theFilm; C = TT.cases[film.case];
    hero = TT.cast.detectives[film.hero || 'girl'];
    built = F.build(film, heard || null);
    const root = document.getElementById('khung');
    root.innerHTML = '<canvas id="canh" width="' + W + '" height="' + H + '"></canvas><div id="when"></div><div id="bubble" class="layer"></div>' +
      '<div id="card" class="layer"></div><div id="sub"></div><canvas id="fx" class="layer" width="' + W + '" height="' + H + '"></canvas>' +
      '<div id="wipe" class="layer"><i></i></div><div id="black" class="layer"></div>';
    ctx = root.querySelector('#canh').getContext('2d');
    el = { bubble: root.querySelector('#bubble'), sub: root.querySelector('#sub'), card: root.querySelector('#card'), when: root.querySelector('#when'), black: root.querySelector('#black'), wipe: root.querySelector('#wipe') };
    fx = root.querySelector('#fx').getContext('2d');
    return settled().then(() => (document.fonts && document.fonts.ready ? document.fonts.ready : null)).then(() => { draw(0); return built; });
  }

  TT.stage = { init, draw, built: () => built, W, H };
})();
