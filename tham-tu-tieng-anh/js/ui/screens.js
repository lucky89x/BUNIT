// Full-screen pages outside the 2D world: title, new profile, welcome back, ending, settings. (The city map is js/ui/city.js.)
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el, store = TT.store;
  const screen = () => document.getElementById('screen');
  function show(cls, ...kids) {
    const s = screen();
    s.innerHTML = ''; s.className = 'on ' + cls;
    s.appendChild(el('div', { class: 'screen-in' }, kids));
  }
  function hide() { const s = screen(); s.className = ''; s.innerHTML = ''; }

  const face = (avatar, mood) => el('div', { class: 'face', html: TT.art.portrait(TT.cast.detectives[avatar === 'girl' ? 'girl' : 'boy'], mood || 'happy') });
  const saveName = p => 'tham-tu-' + p.name.replace(/[^\p{L}\p{N}]+/gu, '-').toLowerCase() + '.json';

  function progressLine(p) {
    const parts = [];
    for (const C of TT.city.cases()) {
      const S = TT.state.repair(p.cases[C.id], C);
      if (!S) continue;
      const stars = TT.state.caseStars(S);
      parts.push(S.finished ? 'Đã phá án “' + C.title + '” · ⭐ ' + stars : '“' + C.title + '”: chương ' + S.chapter + '/' + C.chapters.length + ' · ⭐ ' + stars + ' · ' + TT.util.fmtTime(S.time));
    }
    return parts.join(' | ') || 'Chưa bắt đầu vụ án nào';
  }

  // go: {play(profile), create(), settings()}
  function title(go) {
    const fileInput = el('input', { type: 'file', accept: '.json,application/json', class: 'hidden', id: 'import-file' });
    fileInput.addEventListener('change', () => {
      const f = fileInput.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        let p;
        try { p = store.parseImport(String(reader.result)); } catch (e) { return ui.toast(e.message, 'bad'); }
        const put = () => { store.putProfile(p); ui.toast('Đã nhập hồ sơ “' + p.name + '”.', 'good'); title(go); };
        const old = store.getProfile(p.id);
        if (!old) return put();
        // The same detective is already on this computer: never replace their progress without asking.
        ui.confirm('Thay hồ sơ đang có trên máy?', 'Trên máy này đã có hồ sơ “' + old.name + '” (' + progressLine(old) + '). Tệp lưu chứa hồ sơ “' + p.name + '” (' + progressLine(p) + '). Nếu nhập, tiến độ trong tệp sẽ THAY THẾ tiến độ đang có trên máy.', 'Nhập và thay thế', 'Không, giữ nguyên')
          .then(yes => { if (yes) put(); });
      };
      reader.onerror = () => ui.toast('Không đọc được tệp này.', 'bad');
      reader.readAsText(f);
      fileInput.value = '';
    });
    const list = store.profiles();
    show('title',
      el('div', { class: 'logo' }, el('div', { class: 'logo-icon' }, '🔍'), el('h1', {}, 'THÁM TỬ TIẾNG ANH'), el('div', { class: 'logo-sub' }, 'English Detective · Học tiếng Anh qua từng vụ án')),
      store.corrupt() ? el('div', { class: 'warn-box', id: 'bad-save' }, '⚠ Dữ liệu lưu cũ trên máy này bị hỏng nên game không đọc được (hoặc chỉ đọc được một phần). Nếu bạn từng bấm “Xuất tệp lưu”, hãy bấm “Nhập tệp lưu” và chọn tệp đó để lấy lại tiến độ.') : null,
      store.available() ? null : el('div', { class: 'warn-box', id: 'no-storage' }, '⚠ Trình duyệt này không cho game lưu dữ liệu. Tiến độ sẽ mất khi bạn đóng trang. Hãy dùng “Xuất tệp lưu” trước khi thoát.'),
      el('div', { class: 'profiles' },
        list.length ? null : el('p', { class: 'muted center' }, 'Chưa có hồ sơ thám tử nào trên máy này.'),
        list.map(p => el('div', { class: 'profile', 'data-profile': p.id }, face(p.avatar),
          el('div', { class: 'profile-info' }, el('b', {}, p.name), el('div', { class: 'muted' }, progressLine(p))),
          el('button', { class: 'btn primary', 'data-play': '1', onclick: () => go.play(p) }, 'Chơi ▸'),
          el('button', { class: 'btn small ghost', 'data-export': '1', title: 'Lưu tiến độ ra một tệp để sao lưu hoặc mang sang máy khác', onclick: () => { ui.download(saveName(p), store.exportProfile(p.id)); ui.toast('Đã xuất tệp lưu.', 'good'); } }, '⬇ Xuất tệp lưu'),
          el('button', { class: 'btn small ghost danger', onclick: async () => { if (await ui.confirm('Xoá hồ sơ “' + p.name + '”?', 'Toàn bộ tiến độ của hồ sơ này sẽ mất và không lấy lại được.', 'Xoá', 'Giữ lại')) { store.removeProfile(p.id); title(go); } } }, 'Xoá')))),
      el('div', { class: 'title-actions' },
        el('button', { class: 'btn big primary', id: 'new-profile', onclick: go.create }, '＋ Hồ sơ mới'),
        el('button', { class: 'btn big', onclick: () => fileInput.click() }, '⬆ Nhập tệp lưu'),
        el('button', { class: 'btn big', id: 'open-settings', onclick: go.settings }, '⚙ Cài đặt'), fileInput),
      el('div', { class: 'foot muted' }, 'Bản 2.0 · Thành phố Thám tử · Chạy trên máy, không cần mạng · Tiếng Anh lớp 6 (Global Success)'));
  }

  function newProfile(done, back) {
    let avatar = 'boy';
    const name = el('input', { class: 'type', id: 'profile-name', type: 'text', maxlength: 20, placeholder: 'Tên thám tử của bạn', autocomplete: 'off' });
    const picks = ['boy', 'girl'].map(a => el('button', { class: 'pick-face' + (a === avatar ? ' on' : ''), 'data-avatar': a, onclick: e => { avatar = a; picks.forEach(b => b.classList.toggle('on', b === e.currentTarget)); } }, face(a), a === 'boy' ? 'Thám tử nam' : 'Thám tử nữ'));
    const go = () => { const n = name.value.trim(); if (!n) { ui.toast('Hãy nhập tên thám tử.', 'bad'); name.focus(); return; } off(); done(store.createProfile(n, avatar)); };
    show('new-profile', el('h2', {}, 'Hồ sơ thám tử mới'), el('div', { class: 'form' }, el('label', {}, 'Tên của bạn'), name, el('label', {}, 'Chọn nhân vật'), el('div', { class: 'faces' }, picks)),
      el('div', { class: 'title-actions' }, el('button', { class: 'btn big', onclick: () => { off(); back(); } }, '◂ Quay lại'), el('button', { class: 'btn big primary', id: 'profile-ok', onclick: go }, 'Bắt đầu ▸')));
    const off = ui.onKey(e => { if (e.key === 'Enter') go(); });
    setTimeout(() => name.focus(), 50);
  }

  // "Welcome back": what has happened so far, before play continues.
  function welcome(profile, C, S, done) {
    show('welcome', el('h2', {}, 'Chào mừng trở lại, thám tử ' + profile.name + '!'),
      el('div', { class: 'sub' }, 'Vụ án: ' + C.title + ' (' + C.titleVi + ') · đã điều tra ' + TT.util.fmtTime(S.time) + ' · ⭐ ' + S.stars),
      el('div', { class: 'welcome-body' }, el('h4', {}, 'Tóm tắt vụ án đến giờ'), ui.notebook.recapView(C, S, TT.level(profile, C))),
      el('div', { class: 'title-actions' }, el('button', { class: 'btn big primary', id: 'continue', onclick: () => { off(); done(); } }, 'Điều tra tiếp ▸')));
    const off = ui.onKey(e => { if (e.key === 'Enter') { off(); done(); } });
  }

  // The case was rewritten (C.rev) since this save was made: the save cannot go on from the line it stopped
  // at, so the current chapter starts again. go: {restart(), home()}
  function revised(profile, C, S, go) {
    show('welcome revised', el('h2', {}, 'Chơi lại chương này?'),
      el('div', { class: 'sub' }, 'Vụ án: ' + C.title + ' (' + C.titleVi + ') · chương ' + S.chapter + '/' + C.chapters.length + ' · ⭐ ' + S.stars),
      el('div', { class: 'welcome-body' }, el('p', {}, 'Vụ án này vừa được viết lại trong bản game mới, nên không chơi tiếp được đúng câu bạn đang dừng. Bạn sẽ chơi lại từ đầu chương ' + S.chapter + '. Số sao đã có vẫn giữ nguyên, câu đã trả lời không phải trả lời lại.')),
      el('div', { class: 'title-actions' },
        el('button', { class: 'btn big', id: 'rev-home', onclick: () => { off(); go.home(); } }, '🏙 Về thành phố'),
        el('button', { class: 'btn big primary', id: 'rev-restart', onclick: () => { off(); go.restart(); } }, 'Chơi lại chương này ▸')));
    const off = ui.onKey(e => { if (e.key === 'Enter') { off(); go.restart(); } });
  }

  // go: {home(), notebook(), replay(), save()}
  function ending(profile, C, S, go) {
    const rank = TT.state.rank(S, C);
    const ids = Object.keys(S.vocab).filter(id => C.vocab[id]);
    const weak = ids.filter(id => S.vocab[id].wrong > 0);
    const pct = S.tries ? Math.round(S.firstTry / S.tries * 100) : 0;
    // From level 1: how often "Hỏi bác Long" was asked, and the badges of this case kept on the profile.
    const lvl = TT.level(profile, C), won = (profile.badges && profile.badges[C.id]) || {};
    const asked = TT.state.asked(S);
    const badges = lvl >= 1 ? el('div', { class: 'badges' }, el('h4', {}, 'Huy hiệu'), Object.keys(TT.state.BADGES).map(id => {
      const B = TT.state.BADGES[id];
      return el('div', { class: 'badge' + (won[id] ? ' on' : ''), 'data-badge': id }, el('b', {}, (won[id] ? '🏅 ' : '○ ') + B.name), el('span', { class: 'muted' }, B.about.replace('bác Long', TT.ui.hints.name(C))));   // the grown-up of this case
    })) : null;
    show('ending', el('div', { class: 'stamp' }, 'CASE CLOSED'), el('h2', {}, 'Vụ án đã được phá!'),
      el('div', { class: 'rank' }, face(profile.avatar), el('div', {}, el('div', { class: 'muted' }, 'Thám tử ' + profile.name + ' đạt danh hiệu'), el('div', { class: 'rank-title', id: 'rank-title' }, rank.title))),
      el('div', { class: 'stats' },
        el('div', { class: 'stat' }, el('b', {}, '⭐ ' + rank.stars), 'trên ' + rank.max + ' sao' + TT.state.deducted(S)),
        el('div', { class: 'stat' }, el('b', {}, pct + '%'), 'đúng ngay lần đầu'),
        el('div', { class: 'stat' }, el('b', {}, TT.util.fmtTime(S.time)), 'thời gian phá án'),
        el('div', { class: 'stat' }, el('b', {}, ids.length), 'từ vựng đã học'),
        el('div', { class: 'stat' }, el('b', {}, S.lessons.length), 'mẫu câu đã học'),
        lvl >= 1 ? el('div', { class: 'stat', id: 'end-asked' }, el('b', {}, asked + ' lần'), 'hỏi ' + ui.hints.name(C)) : null),
      badges,
      el('div', { class: 'end-cols' },
        el('div', {}, el('h4', {}, 'Mẫu câu đã học'), el('ul', {}, S.lessons.map(id => el('li', {}, C.lessons[id].title)))),
        el('div', {}, el('h4', {}, weak.length ? 'Từ nên ôn lại (' + weak.length + ')' : 'Từ vựng'), weak.length
          ? el('div', { class: 'chips' }, weak.map(id => el('span', { class: 'chip word' }, el('b', {}, C.vocab[id].en), ' — ' + C.vocab[id].vi)))
          : el('p', {}, 'Tuyệt vời! Bạn không trả lời sai từ nào.'))),
      el('div', { class: 'title-actions' },
        go.truth ? el('button', { class: 'btn big', id: 'end-truth', onclick: go.truth }, '🎬 Xem sự thật') : null,
        el('button', { class: 'btn big', onclick: go.notebook }, '📓 Xem sổ tay'),
        el('button', { class: 'btn big', onclick: go.save }, '⬇ Xuất tệp lưu'),
        el('button', { class: 'btn big', onclick: async () => { if (await ui.confirm('Chơi lại từ đầu?', 'Bạn sẽ điều tra lại vụ án này để đạt danh hiệu cao hơn. Kết quả hiện tại sẽ bị thay thế. Sao trong ví không mất; bạn chỉ được thêm sao khi vượt số sao cao nhất cũ.', 'Chơi lại', 'Thôi')) go.replay(); } }, '↺ Chơi lại'),
        el('button', { class: 'btn big primary', id: 'end-home', onclick: go.home }, 'Về thành phố ▸')));
  }

  // The three levels of "Tự điều tra" (TT.level). Only cases labelled "Kiểu mới: tự điều tra" use them.
  const LEVELS = [
    { name: 'Tập sự', about: 'Game ghi sẵn việc cần làm và chỉ đường, như các vụ cũ.' },
    { name: 'Thám tử', about: 'Game chỉ đặt câu hỏi của chương, con tự tìm và tự suy ra. Nên chọn mức này.' },
    { name: 'Thám tử giỏi', about: 'Trên đầu màn hình không ghi gì, câu hỏi chỉ có ở đầu chương và trong sổ tay.' },
  ];

  // Sound, reading aloud, Vietnamese help, and (behind the parent PIN) the level of each detective.
  // profile: the detective playing now; without one (from the title screen) every profile is listed.
  function settings(profile) {
    let view = 'main';
    return new Promise(resolve => {
      const close = () => { off(); ui.clear(); resolve(); };
      const off = ui.onKey(e => { if (e.key !== 'Escape') return; if (view === 'main') close(); else main(); });
      const put = card => { ui.clear(); ui.layer().className = 'dim'; ui.layer().appendChild(card); };
      function main() {
        view = 'main';
        put(mainCard(profile, close, gate));
      }
      // The parent PIN: set once for this computer, asked every time after that.
      function gate(fresh) {
        view = 'pin';
        const pin = id => el('input', { class: 'type pin', id, type: 'password', inputmode: 'numeric', maxlength: 4, autocomplete: 'off', placeholder: '••••' });
        const setting = fresh || !store.hasPin();
        const a = pin(setting ? 'pin-new' : 'pin'), b = setting ? pin('pin-again') : null;
        const go = () => {
          if (setting) {
            if (!/^\d{4}$/.test(a.value)) { ui.toast('Mã phải đúng 4 chữ số.', 'bad'); return a.focus(); }
            if (a.value !== b.value) { ui.toast('Hai lần nhập chưa giống nhau.', 'bad'); b.value = ''; return b.focus(); }
            store.setPin(a.value);
            ui.toast('Đã đặt mã bố mẹ.', 'good');
            return levels();
          }
          if (!store.pinOk(a.value)) { ui.toast('Mã chưa đúng.', 'bad'); a.value = ''; return a.focus(); }
          levels();
        };
        for (const i of [a, b]) if (i) i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
        put(el('div', { class: 'card settings pin-card' }, el('h2', {}, setting ? '🔒 Đặt mã bố mẹ' : '🔒 Mã bố mẹ'),
          el('p', {}, setting ? 'Bố mẹ đặt một mã 4 chữ số. Mã dùng chung cho cả máy này; lần sau đổi mức độ điều tra sẽ cần nhập mã này. Hãy giữ kín, đừng cho con biết.' : 'Nhập mã 4 chữ số của bố mẹ để đổi mức độ điều tra.'),
          el('div', { class: 'pin-row' }, setting ? el('label', {}, 'Mã mới') : null, a), b ? el('div', { class: 'pin-row' }, el('label', {}, 'Nhập lại'), b) : null,
          el('div', { class: 'card-foot' }, el('button', { class: 'btn ghost', id: 'pin-cancel', onclick: main }, '◂ Quay lại'), el('button', { class: 'btn primary', id: 'pin-ok', onclick: go }, 'Xác nhận'))));
        setTimeout(() => a.focus(), 30);
      }
      // After the PIN: one row per detective, three levels each. A change is saved at once and is safe
      // in the middle of a case.
      function levels() {
        view = 'levels';
        const list = profile ? [profile] : store.profiles();
        const row = p => {
          const now = TT.state.profileLevel(p);
          return el('div', { class: 'level-row', 'data-level-profile': p.id }, el('b', {}, p.name),
            el('div', { class: 'level-picks' }, LEVELS.map((L, n) => el('button', { class: 'btn small level-pick' + (n === now ? ' on' : ''), 'data-level': n,
              onclick: () => { store.setLevel(p.id, n); p.level = n; levels(); } }, L.name))));
        };
        put(el('div', { class: 'card settings level-card' }, el('h2', {}, '🔍 Mức độ điều tra'),
          el('ul', { class: 'level-about' }, LEVELS.map(L => el('li', {}, el('b', {}, L.name + ': '), L.about))),
          el('p', { class: 'muted small-note' }, 'Chỉ những vụ có nhãn “Kiểu mới: tự điều tra” chơi theo mức đã chọn; các vụ khác luôn chơi như Tập sự. Đổi lúc nào cũng được, kể cả giữa vụ, không mất gì.'),
          list.length ? list.map(row) : el('p', { class: 'muted' }, 'Chưa có hồ sơ thám tử nào trên máy này.'),
          el('div', { class: 'card-foot' }, el('button', { class: 'btn ghost', id: 'pin-change', onclick: () => gate(true) }, 'Đổi mã bố mẹ'), el('button', { class: 'btn primary', id: 'level-done', onclick: main }, 'Xong'))));
      }
      main();
    });
  }

  // The main settings card: sound, reading aloud, Vietnamese help, and the way into the level settings.
  function mainCard(profile, close, gate) {
    const mute = el('input', { type: 'checkbox', id: 'mute' });
    mute.checked = !!store.setting('mute');
    mute.addEventListener('change', () => { store.setSetting('mute', mute.checked); TT.audio.setMute(mute.checked); });
    const music = el('input', { type: 'checkbox', id: 'music' });
    music.checked = store.setting('music') !== false;
    music.addEventListener('change', () => { store.setSetting('music', music.checked); TT.audio.setMusic(music.checked); });
    const talk = el('input', { type: 'checkbox', id: 'auto-speak' });
    talk.checked = store.setting('autoSpeak') !== false;
    talk.addEventListener('change', () => store.setSetting('autoSpeak', talk.checked));
    const help = el('input', { type: 'checkbox', id: 'help-vi' });
    help.checked = store.setting('helpVi') === true;
    help.addEventListener('change', () => store.setSetting('helpVi', help.checked));
    const level = profile ? LEVELS[TT.state.profileLevel(profile)].name : null;
    return el('div', { class: 'card settings' }, el('h2', {}, '⚙ Cài đặt'),
      el('label', { class: 'row' }, mute, ' Tắt âm thanh và giọng đọc'),
      el('label', { class: 'row' }, music, ' Nhạc nền nhẹ khi chơi'),
      el('label', { class: 'row' }, talk, ' Tự đọc to lời thoại và câu trả lời đúng (luyện nghe)'),
      el('label', { class: 'row' }, help, ' Chế độ hỗ trợ: hiện sẵn nghĩa tiếng Việt, ghi động từ gốc cạnh động từ quá khứ — saw (see)'),
      el('p', { class: 'muted small-note' }, 'Nên bật nếu con chưa học thì quá khứ đơn (Unit 8 lớp 6).'),
      el('p', { class: 'muted' }, TT.audio.canSpeak() ? 'Máy này có giọng đọc tiếng Anh.' : 'Máy này chưa có giọng đọc tiếng Anh nên các nút 🔊 được ẩn đi. Game vẫn chơi được đầy đủ.'),
      el('div', { class: 'row level-entry' }, el('b', {}, '🔍 Mức độ điều tra'), level ? el('span', { id: 'level-now' }, level) : null,
        el('button', { class: 'btn small', id: 'level-open', onclick: () => gate() }, '🔒 Đổi (bố mẹ)')),
      el('p', { class: 'muted' }, 'Game chạy hoàn toàn trên máy này: không cần mạng, không gửi dữ liệu đi đâu. Mọi câu trả lời đều do game tự chấm.'),
      el('div', { class: 'card-foot' }, el('button', { class: 'btn primary', id: 'settings-close', onclick: close }, 'Xong')));
  }

  ui.screens = { title, newProfile, welcome, revised, ending, settings, hide, saveName, LEVELS };
})();
