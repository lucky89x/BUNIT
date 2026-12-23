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

  A.sharp = SHARP;
  let film, C, hero, built, ctx, el = {}, backs = new Map(), painted = -1;
  let shownSpeech = null, shownCard = null, shadowPic = null;

  const lookOf = (scene, id) => {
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

  // A sign that pops up over a head.
  function emote(c, a, e) {
    const k = pop(e.age) * (e.dur - e.age < 0.2 ? Math.max(0, (e.dur - e.age) / 0.2) : 1);
    c.save(); c.translate(a.x * T + 26, a.y * T - 122); c.scale(k, k);
    c.fillStyle = '#fffdf5'; c.strokeStyle = '#2b2118'; c.lineWidth = 2.5;
    c.beginPath(); c.arc(0, 0, 17, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-12, 12); c.lineTo(-20, 24); c.lineTo(-3, 16); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#fffdf5'; c.beginPath(); c.arc(0, 0, 15.5, 0, Math.PI * 2); c.fill();
    c.font = '900 24px Inter, system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = e.sign === '!' ? '#d9534f' : e.sign === '?' ? '#2767b0' : '#2b2118';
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
    const speaker = S.speech && S.speech.kind === 'say' ? S.speech.who : null;
    for (const a of frame.actors) {
      if (a.hidden) continue;
      const look = lookOf(scene, a.id);
      if (a.id === 'culprit' && !look) { items.push({ y: a.y, draw: () => { const back = gait(ctx, a); figure(ctx, a, ms); back(); } }); continue; }
      if (!look) continue;
      // Whoever speaks nods a little, so the eye finds the speaker.
      const nod = a.id === speaker && S.speech.p < 1 ? -Math.abs(Math.sin(S.speech.age * 8.5)) * 2.4 : 0;
      items.push({ y: a.y, draw: () => { const back = gait(ctx, a); A.char(ctx, look, a.x * T, a.y * T + nod, a.dir, a.moving ? legs(a.walk) : 0, ms); back(); } });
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
  const face = (id, mood) => '<div class="bb-face" data-who="' + esc(id) + '" data-mood="' + esc(mood) + '"></div>';
  function faces(root, scene) {
    root.querySelectorAll('.bb-face[data-who]').forEach(box => {
      const id = box.dataset.who, mood = box.dataset.mood, e = TT.pics.entry('portraits', picId(id));
      if (!e) { const look = lookOf(scene, id); box.innerHTML = look ? A.portrait(look, mood) : ''; return; }
      const img = e.img, n = e.cells || Math.max(1, Math.round(img.width / img.height)), cw = img.width / n;
      const cv = document.createElement('canvas');
      cv.width = 208; cv.height = 208;
      const c = cv.getContext('2d'), k = Math.max(208 / cw, 208 / img.height);
      c.imageSmoothingQuality = 'high';
      c.drawImage(img, TT.pics.moodCell(mood, n) * cw, 0, cw, img.height, (208 - cw * k) / 2, (208 - img.height * k) / 2, cw * k, img.height * k);
      box.appendChild(cv);
    });
  }
  const spans = text => String(text).split(/\s+/).filter(Boolean).map(w => '<span>' + esc(w) + '</span>').join(' ');

  function words(S, v) {
    const sp = S.speech && !S.speech.quiet ? S.speech : null;
    // While a card covers the picture nobody can be seen speaking: the words go to the foot, with the name.
    const covered = !!(sp && sp.kind === 'say' && S.card && S.card.card && /clue|doc|quiz|stamp/.test(S.card.card.kind));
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
    const left = clamp(hx - bw / 2, 36, W - 36 - bw);
    // Over the head; under the feet when asked, or when there is no room above and the bubble would hide the face.
    const under = sp.below || top - bh - 26 < -40;
    const y = under ? Math.min(feet + 34, H - 200 - bh) : Math.max(22, top - bh - 26);
    bb.classList.toggle('up', under);
    bb.style.left = left + 'px'; bb.style.top = y + 'px';
    bb.style.opacity = inP; bb.style.transform = 'scale(' + pop(sp.age) + ')';
    bb.style.transformOrigin = clamp(hx - left, 40, bw - 40) + 'px ' + (under ? '0' : '100%');
    bb.querySelector('.bb-tail').style.left = clamp(hx - left, 54, bw - 54) + 'px';
  }

  // ---- cards --------------------------------------------------------------------------------------
  const CARDS = {
    title: c => '<div class="cd-title"><div class="tt-over">' + esc(c.over) + '</div><div class="tt-ep">' + esc(c.ep) + '</div>' +
      '<div class="tt-name">' + esc(c.title) + '</div><div class="tt-sub">' + esc(c.sub) + '</div></div>',
    clue: c => {
      const k = C.clues[c.id];
      const vi = film.speak !== 'vi';
      return '<div class="cd-dim"></div><div class="cd-paper cd-clue"><div class="cl-pic">' + A.clue(c.id) + '</div><div class="cl-words">' +
        '<div class="cl-tag">' + (vi ? 'MANH MỐI · CLUE' : 'CLUE') + '</div><div class="cl-en">' + esc(k.en) + '</div>' + (vi ? '<div class="cl-vi">' + esc(k.vi) + '</div>' : '') +
        '<div class="cl-desc">' + esc(k.desc) + '</div>' + (vi ? '<div class="cl-descvi">' + esc(k.descVi) + '</div>' : '') + '</div></div>';
    },
    doc: c => {
      const d = C.docs[c.id];
      return '<div class="cd-dim"></div><div class="cd-paper cd-doc"><div class="dc-title">' + esc(d.title) + '</div><table><tr>' +
        d.head.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr>' +
        d.rows.map((r, i) => '<tr class="' + ((c.mark || []).includes(i) ? 'mark' : '') + '">' + r.map(x => '<td>' + esc(x) + '</td>').join('') + '</tr>').join('') +
        '</table></div>';
    },
    quiz: c => '<div class="cd-dim deep"></div><div class="cd-quiz"><div class="qz-tag">' + esc(c.tag) + '</div><div class="qz-q">' + esc(c.q) + '</div>' +
      '<div class="qz-opts">' + c.opts.map((o, i) => '<div class="qz-opt" data-i="' + i + '">' +
        (o.who ? face(o.who, 'neutral') : '<b>' + 'ABC'[i] + '</b>') + '<span>' + esc(o.t) + '</span></div>').join('') +
      '</div><div class="qz-clock"><i></i></div></div>',
    stamp: c => '<div class="cd-dim"></div><div class="cd-stamp"><div class="st-en">' + esc(c.en) + '</div></div>' + (c.vi ? '<div class="st-vi">' + esc(c.vi) + '</div>' : ''),
    head: c => '<div class="cd-head"><div class="hd-title">' + esc(c.title) + '</div><div class="hd-sub">' + esc(c.sub) + '</div></div>',
    word: c => {
      const w = C.vocab[c.id];
      return '<div class="cd-corner"></div><div class="cd-word"><div class="wd-n">' + c.n + ' / ' + c.of + '</div><div class="wd-en">' + esc(w.en) + '</div>' +
        '<div class="wd-ipa">' + esc(w.ipa) + '</div><div class="wd-vi">' + esc(w.vi) + '</div>' +
        '<div class="wd-ex">' + esc(c.ex || w.ex) + '</div>' + (film.speak !== 'vi' ? '<div class="wd-exvi">' + esc(c.exVi || w.exVi) + '</div>' : '') + '</div>';
    },
    ladder: c => '<div class="cd-corner"></div><div class="cd-ladder"><div class="ld-title">' + esc(c.title) + '</div>' +
      c.rows.map((r, i) => '<div class="ld-row' + (i < c.on ? ' on' : '') + (i === c.on - 1 ? ' now' : '') + '"><div class="ld-word">' + esc(r.word) + '</div>' +
        '<div class="ld-bar"><i style="width:' + r.pct + '%"></i></div><div class="ld-vi">' + esc(r.vi) + '</div>' +
        '<div class="ld-ex">' + esc(r.ex) + '</div></div>').join('') + '</div>',
    next: c => '<div class="cd-next"><div class="nx-tag">' + esc(c.tag) + '</div><div class="nx-title">' + esc(c.title) + '</div><div class="nx-sub">' + esc(c.sub) + '</div>' +
      '<div class="nx-crane">' + crane() + '</div></div>',
    note: c => '<div class="cd-note">' + esc(c.text) + '</div>',
  };
  // A paper crane, the sign of Season 1.
  function crane() {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><g stroke="#aab6cf" stroke-width="2" stroke-linejoin="round">' +
      '<path d="M92 74 L70 12 L112 74 Z" fill="#dfe5f0"/><path d="M130 74 L178 38 L114 74 Z" fill="#eef1f7"/>' +
      '<path d="M70 74 L34 34 L86 74 Z" fill="#f4f6fa"/><path d="M34 34 L12 46 L41 42 Z" fill="#dfe5f0"/>' +
      '<path d="M88 74 L134 14 L120 74 Z" fill="#fdfbf5"/><path d="M70 74 L130 74 L100 106 Z" fill="#fdfbf5"/><path d="M100 74 L100 106" fill="none"/></g></svg>';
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
    const c = cd.card, still = !!c.still;
    const inP = still ? 1 : clamp(cd.age / 0.3, 0, 1), outP = c.stay ? 1 : clamp(cd.left / 0.25, 0, 1);
    el.card.style.opacity = Math.min(inP, outP);
    const centred = el.card.querySelector('.cd-paper, .cd-quiz, .cd-word, .cd-ladder');
    if (centred) centred.style.transform = 'translate(-50%, -50%) scale(' + (still ? 1 : pop(cd.age)) + ')';
    // the stamp comes down hard
    const stamp = el.card.querySelector('.cd-stamp');
    if (stamp) stamp.style.transform = 'translate(-50%, -50%) rotate(-7deg) scale(' + (1 + 1.6 * (1 - ease(clamp(cd.age / 0.22, 0, 1)))) + ')';
    if (c.kind === 'quiz') {
      const wait = 0.5, left = clamp(1 - (cd.age - wait) / c.count, 0, 1), done = cd.age >= wait + c.count;
      el.card.querySelector('.qz-clock i').style.width = left * 100 + '%';
      el.card.querySelector('.qz-clock').style.opacity = done ? 0 : 1;
      el.card.querySelectorAll('.qz-opt').forEach((o, i) => {
        o.classList.toggle('ok', done && i === c.ok); o.classList.toggle('no', done && i !== c.ok);
        o.style.opacity = clamp((cd.age - 0.25 - i * 0.18) / 0.25, 0, 1);
      });
    }
    if (c.kind === 'title' || c.kind === 'next') {
      const parts = el.card.querySelectorAll('.cd-title > *, .cd-next > *');
      parts.forEach((p, i) => { const k = ease(clamp((cd.age - 0.25 - i * 0.35) / 0.6, 0, 1)); p.style.opacity = k; p.style.transform = 'translateY(' + (1 - k) * 26 + 'px)'; });
    }
  }

  // The small note of place and time at the start of a scene.
  function whenNote(S) {
    const w = S.scene.src.when, show = w && S.lt < 4.2 && !S.card;
    el.when.style.opacity = show ? Math.min(clamp((S.lt - 0.3) / 0.4, 0, 1), clamp((4.2 - S.lt) / 0.5, 0, 1)) : 0;
    if (show && el.when.dataset.of !== String(S.scene.index)) {
      el.when.dataset.of = String(S.scene.index);
      el.when.innerHTML = '<b>' + esc(w[0]) + '</b>' + (film.speak !== 'vi' && w[1] ? '<span>' + esc(w[1]) + '</span>' : '');
    }
  }

  // ---- the whole picture --------------------------------------------------------------------------
  function draw(t) {
    const S = F.at(built, t), v = view(S.cam, !!S.scene.room);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = S.scene.src.backdrop || '#10162b'; ctx.fillRect(0, 0, W, H);
    if (S.scene.room) paintRoom(S, v);
    words(S, v);
    cards(S);
    whenNote(S);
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
      '<div id="card" class="layer"></div><div id="sub"></div><div id="black" class="layer"></div>';
    ctx = root.querySelector('#canh').getContext('2d');
    el = { bubble: root.querySelector('#bubble'), sub: root.querySelector('#sub'), card: root.querySelector('#card'), when: root.querySelector('#when'), black: root.querySelector('#black') };
    return settled().then(() => (document.fonts && document.fonts.ready ? document.fonts.ready : null)).then(() => { draw(0); return built; });
  }

  TT.stage = { init, draw, built: () => built, W, H };
})();
