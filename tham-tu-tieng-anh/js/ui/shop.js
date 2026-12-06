// The shop and the wardrobe: things to wear and to ride (js/core/shop.js), bought with the stars of the
// wallet. On the left the detective turns round, wearing what is chosen; a thing can be tried on before it
// is bought. Each thing is an English word with its sound. The wardrobe shows only what is owned.
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el, shop = TT.shop, store = TT.store;
  const DIRS = ['down-right', 'right', 'up-right', 'up', 'up-left', 'left', 'down-left', 'down'];
  let live = null;

  // A small picture of a thing: its picture from the front-right, or a T-shirt in its colour.
  function thumb(id) {
    const it = shop.items[id], cv = el('canvas', { width: 120, height: 96, class: 'shop-pic' });
    if (it.slot === 'shirt') {
      const c = cv.getContext('2d');
      c.fillStyle = it.color; c.strokeStyle = '#3a2a20'; c.lineWidth = 3; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(38, 18); c.lineTo(50, 14); c.quadraticCurveTo(60, 24, 70, 14); c.lineTo(82, 18); c.lineTo(100, 34); c.lineTo(88, 46);
      c.lineTo(82, 40); c.lineTo(82, 84); c.lineTo(38, 84); c.lineTo(38, 40); c.lineTo(32, 46); c.lineTo(20, 34); c.closePath(); c.fill(); c.stroke();
      return cv;
    }
    const a = TT.wearArt && TT.wearArt[id];
    if (!a) return cv;
    const row = it.slot === 'back' ? 3 : it.slot === 'ride' ? 1 : 1;
    let tries = 0;
    const paint = () => {
      const img = TT.wear.picture(a.file);
      if (!img) { if (!TT.wear.missing(a.file) && ++tries < 60 && cv.isConnected !== false) setTimeout(paint, 80); return; }
      const c = cv.getContext('2d');
      // the part of the picture that is not empty, fitted into the small picture
      const box = it.slot === 'ride' ? [20, 40, 260, 170] : it.slot === 'hat' ? [60, 0, 180, 140] : it.slot === 'face' ? [70, 40, 160, 80]
        : it.slot === 'neck' ? [80, 100, 140, 110] : [30, 70, 240, 230];
      const k = Math.min(120 / box[2], 96 / box[3]);
      c.drawImage(img, box[0], row * a.h + box[1], box[2], box[3], (120 - box[2] * k) / 2, (96 - box[3] * k) / 2, box[2] * k, box[3] * k);
    };
    paint();
    return cv;
  }

  function open(profile, opts) {
    const mode = (opts && opts.mode) || 'shop';
    return new Promise(resolve => {
      const host = (opts && opts.host) || document.getElementById('screen');
      let slot = mode === 'wardrobe' ? (shop.SLOTS.find(s => profile.items.some(id => (shop.items[id] || {}).slot === s.id)) || shop.SLOTS[0]).id : 'hat';
      let trying = null;                                // a thing tried on, not bought
      const preview = el('canvas', { width: 260, height: 300, id: 'shop-preview' });
      const tryLine = el('div', { class: 'shop-trying' });
      const wallet = el('span', { class: 'shop-wallet', id: 'shop-wallet' });
      const tabs = el('div', { class: 'shop-tabs' });
      const grid = el('div', { class: 'shop-grid', id: 'shop-grid' });
      const close = () => { cancelAnimationFrame(raf); off(); root.remove(); live = null; TT.wear.set(profile); resolve(); };
      const root = el('div', { class: 'place-panel shop-panel', 'data-panel': mode, id: mode === 'shop' ? 'shop' : 'wardrobe' },
        el('div', { class: 'place-card shop-card' },
          el('div', { class: 'place-head' },
            el('span', { class: 'place-icon' }, mode === 'shop' ? '🛍' : '👕'),
            el('div', {}, el('h2', {}, mode === 'shop' ? 'Cửa hàng' : 'Tủ đồ của em'),
              el('div', { class: 'place-en' }, el('b', {}, mode === 'shop' ? 'The shop' : 'My wardrobe'), ' · ',
                mode === 'shop' ? 'Đổi sao lấy đồ đẹp. Bấm “Thử” để mặc thử trước khi mua.' : 'Chọn đồ để mặc. Bỏ ra lúc nào cũng được.')),
            wallet,
            el('button', { class: 'btn', 'data-close': '1', onclick: close }, '✕ Đóng')),
          el('div', { class: 'shop-body' },
            el('div', { class: 'shop-left' }, preview, tryLine),
            el('div', { class: 'shop-right' }, tabs, grid))));
      host.appendChild(root);
      const off = ui.onKey(e => { if (e.key === 'Escape') close(); });

      const fresh = () => store.getProfile(profile.id) || profile;
      function wornNow() {
        const w = shop.worn(fresh());
        if (trying) w[shop.items[trying].slot] = Object.assign({ id: trying }, shop.items[trying]);
        return w;
      }
      function render() {
        const p = fresh();
        wallet.textContent = '👛 ' + p.wallet + ' sao';
        tabs.innerHTML = '';
        for (const s of shop.SLOTS) {
          const have = p.items.filter(id => (shop.items[id] || {}).slot === s.id).length;
          tabs.appendChild(el('button', { class: 'btn small shop-tab' + (s.id === slot ? ' on' : ''), 'data-slot': s.id, onclick: () => { slot = s.id; render(); } },
            s.icon + ' ' + s.vi, mode === 'wardrobe' ? el('span', { class: 'shop-count' }, String(have)) : null));
        }
        grid.innerHTML = '';
        const ids = Object.keys(shop.items).filter(id => shop.items[id].slot === slot && (mode === 'shop' || shop.owns(p, id)));
        if (!ids.length) grid.appendChild(el('p', { class: 'muted shop-empty' }, 'Chưa có món nào ở đây. Hãy ghé Cửa hàng 🛍 trên bản đồ để đổi sao lấy đồ nhé!'));
        for (const id of ids) grid.appendChild(card(p, id));
        const t = trying && shop.items[trying];
        tryLine.innerHTML = '';
        if (t) tryLine.append(el('span', {}, 'Đang thử: ', el('b', {}, t.en)), el('button', { class: 'btn small ghost', id: 'shop-untry', onclick: () => { trying = null; render(); } }, 'Bỏ thử'));
        else tryLine.append(el('span', { class: 'muted' }, mode === 'shop' ? 'Bấm “Thử” ở một món để xem thám tử mặc nó.' : 'Thám tử đang mặc những món có dấu ✔.'));
        const w = shop.worn(p);
        if (w.ride && !(w.hat && w.hat.id === 'helmet')) tryLine.append(el('div', { class: 'shop-safe' }, '⛑ Đi xe thì nhớ đội mũ bảo hiểm nhé!'));
      }
      function card(p, id) {
        const it = shop.items[id], owned = shop.owns(p, id), on = (p.wear || {})[it.slot] === id, can = shop.canBuy(p, id);
        const btns = [];
        if (!owned) {
          btns.push(el('button', { class: 'btn small' + (trying === id ? ' on' : ''), 'data-try': id, onclick: () => { trying = trying === id ? null : id; render(); } }, trying === id ? 'Đang thử' : 'Thử'));
          btns.push(el('button', { class: 'btn small primary', 'data-buy': id, disabled: !can.ok, onclick: () => buy(id) },
            can.ok ? 'Mua · ' + it.price + ' ⭐' : 'Còn thiếu ' + can.short + ' ⭐'));
        } else if (on) btns.push(el('button', { class: 'btn small', 'data-off': id, onclick: () => { store.wear(p.id, it.slot, null); TT.wear.set(fresh()); render(); } }, 'Bỏ ra'));
        else btns.push(el('button', { class: 'btn small primary', 'data-wear': id, onclick: () => { store.wear(p.id, it.slot, id); trying = null; TT.wear.set(fresh()); TT.audio.sfx('click'); render(); } }, 'Mặc'));
        return el('div', { class: 'shop-item' + (owned ? ' owned' : '') + (on ? ' on' : ''), 'data-item': id },
          thumb(id),
          el('div', { class: 'shop-name' }, el('b', {}, it.en), ui.speakBtn(it.en)),
          el('div', { class: 'shop-ipa ipa' }, it.ipa),
          el('div', { class: 'shop-vi' }, it.vi),
          it.speed ? el('div', { class: 'shop-note' }, 'Đi nhanh gấp ' + String(it.speed).replace('.', ',') + ' lần đi bộ') : null,
          el('div', { class: 'shop-state' }, on ? '✔ Đang dùng' : owned ? 'Đã có' : ''),
          el('div', { class: 'shop-btns' }, btns));
      }
      async function buy(id) {
        const it = shop.items[id], p = fresh();
        const ok = await confirmIn(root, 'Mua “' + it.en + '” (' + it.vi + ')?', 'Giá ' + it.price + ' ⭐. Mua xong ví còn ' + (p.wallet - it.price) + ' ⭐. Sao thành tích của em không bị trừ.');
        if (!ok) return;
        if (!store.buy(p.id, id, it.price)) return ui.toast('Chưa mua được: ví không đủ sao.', 'warn');
        trying = null;
        TT.wear.set(fresh());
        TT.audio.sfx('star');
        ui.toast('Đã mua ' + it.en + '! Thám tử đang dùng ngay.', 'good');
        render();
      }

      // the detective turning round, wearing what is chosen
      let raf = 0;
      const look = TT.cast.detectives[profile.avatar === 'girl' ? 'girl' : 'boy'];
      function frame(now) {
        const c = preview.getContext('2d');
        c.clearRect(0, 0, 260, 300);
        const g = c.createRadialGradient(130, 270, 10, 130, 270, 140);
        g.addColorStop(0, '#fff6df'); g.addColorStop(1, 'rgba(255,246,223,0)');
        c.fillStyle = g; c.fillRect(0, 0, 260, 300);
        const w = wornNow(), dir = DIRS[Math.floor(now / 1400) % 8], ride = !!w.ride && slot === 'ride';
        c.save(); c.translate(130, 268); c.scale(2.1, 2.1);
        TT.wear.preview(c, look, 0, 0, dir, ride ? now / 220 : 0, now, w, ride);
        c.restore();
        raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      for (const id in shop.items) if (TT.wearArt[id]) TT.wear.picture(TT.wearArt[id].file);
      TT.wear.picture('hinh-anh/nhan-vat/' + (profile.avatar === 'girl' ? 'girl' : 'boy') + '-ao.png');
      live = { root, render };
      render();
    });
  }

  // A yes/no question inside the shop, so the shop stays open behind it.
  function confirmIn(host, title, text) {
    return new Promise(resolve => {
      const end = v => { off(); box.remove(); resolve(v); };
      const box = el('div', { class: 'shop-ask', id: 'shop-ask' }, el('div', { class: 'card' }, el('h2', {}, title), el('p', {}, text),
        el('div', { class: 'card-foot' }, el('button', { class: 'btn ghost', onclick: () => end(false) }, 'Thôi'), el('button', { class: 'btn primary', id: 'shop-yes', onclick: () => end(true) }, 'Mua'))));
      host.appendChild(box);
      const off = ui.onKey(e => { if (e.key === 'Escape') end(false); });
    });
  }

  ui.shop = { open, isOpen: () => !!live };
})();
