// Full-screen pages outside the 2D world: title, new profile, case list, welcome back, ending, settings.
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

  const face = (avatar, mood) => el('div', { class: 'face', html: TT.art.portrait(TT.cases.case1.playerLooks[avatar === 'girl' ? 'girl' : 'boy'], mood || 'happy') });
  const saveName = p => 'tham-tu-' + p.name.replace(/[^\p{L}\p{N}]+/gu, '-').toLowerCase() + '.json';

  function progressLine(p) {
    const parts = [];
    for (const id in p.cases) {
      const C = TT.cases[id], S = C && TT.state.repair(p.cases[id], C);
      if (!S) continue;
      parts.push(S.finished ? 'Đã phá án “' + C.title + '” · ⭐ ' + S.stars : '“' + C.title + '”: chương ' + S.chapter + '/' + C.chapters.length + ' · ⭐ ' + S.stars + ' · ' + TT.util.fmtTime(S.time));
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
      el('div', { class: 'foot muted' }, 'Bản 1.0 · Chạy trên máy, không cần mạng · Dành cho học sinh lớp 6–9'));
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

  // go: {open(caseId), replay(caseId), back()}
  function cases(profile, go) {
    const C = TT.cases.case1, S = TT.state.repair(profile.cases[C.id], C);
    const soon = [['Lớp 7', 'Vụ án thứ hai'], ['Lớp 8', 'Vụ án thứ ba'], ['Lớp 9', 'Vụ án thứ tư']];
    show('cases', el('h2', {}, 'Hồ sơ vụ án của thám tử ' + profile.name),
      el('div', { class: 'case-list' },
        el('div', { class: 'case open' }, el('div', { class: 'case-grade' }, 'Lớp ' + C.grade), el('div', { class: 'case-art', html: TT.art.clue('trophy') }),
          el('h3', {}, C.title), el('div', { class: 'case-vi' }, C.titleVi), el('p', {}, C.blurb),
          el('div', { class: 'case-state' }, !S ? 'Chưa bắt đầu · khoảng 60 phút' : S.finished ? '✔ Đã phá án · ⭐ ' + S.stars + ' · ' + TT.state.rank(S, C).title : 'Đang điều tra: chương ' + S.chapter + '/5 · ⭐ ' + S.stars + ' · ' + TT.util.fmtTime(S.time)),
          el('button', { class: 'btn primary', id: 'case-open', onclick: () => go.open(C.id) }, !S ? 'Nhận vụ án ▸' : S.finished ? 'Xem kết quả ▸' : 'Điều tra tiếp ▸'),
          S ? el('button', { class: 'btn small ghost', onclick: async () => { if (await ui.confirm('Chơi lại từ đầu?', 'Tiến độ hiện tại của vụ án này sẽ bị xoá.', 'Chơi lại', 'Thôi')) go.replay(C.id); } }, '↺ Chơi lại từ đầu') : null),
        soon.map(([g, t]) => el('div', { class: 'case locked' }, el('div', { class: 'case-grade' }, g), el('div', { class: 'case-art lock' }, '🔒'), el('h3', {}, t), el('div', { class: 'case-vi' }, 'Sắp ra mắt')))),
      el('div', { class: 'title-actions' }, el('button', { class: 'btn big', onclick: go.back }, '◂ Đổi hồ sơ')));
  }

  // "Welcome back": what has happened so far, before play continues.
  function welcome(profile, C, S, done) {
    show('welcome', el('h2', {}, 'Chào mừng trở lại, thám tử ' + profile.name + '!'),
      el('div', { class: 'sub' }, 'Vụ án: ' + C.title + ' (' + C.titleVi + ') · đã điều tra ' + TT.util.fmtTime(S.time) + ' · ⭐ ' + S.stars),
      el('div', { class: 'welcome-body' }, el('h4', {}, 'Tóm tắt vụ án đến giờ'), ui.notebook.recapView(C, S)),
      el('div', { class: 'title-actions' }, el('button', { class: 'btn big primary', id: 'continue', onclick: () => { off(); done(); } }, 'Điều tra tiếp ▸')));
    const off = ui.onKey(e => { if (e.key === 'Enter') { off(); done(); } });
  }

  // go: {home(), notebook(), replay(), save()}
  function ending(profile, C, S, go) {
    const rank = TT.state.rank(S, C);
    const ids = Object.keys(S.vocab).filter(id => C.vocab[id]);
    const weak = ids.filter(id => S.vocab[id].wrong > 0);
    const pct = S.tries ? Math.round(S.firstTry / S.tries * 100) : 0;
    show('ending', el('div', { class: 'stamp' }, 'CASE CLOSED'), el('h2', {}, 'Vụ án đã được phá!'),
      el('div', { class: 'rank' }, face(profile.avatar), el('div', {}, el('div', { class: 'muted' }, 'Thám tử ' + profile.name + ' đạt danh hiệu'), el('div', { class: 'rank-title', id: 'rank-title' }, rank.title))),
      el('div', { class: 'stats' },
        el('div', { class: 'stat' }, el('b', {}, '⭐ ' + S.stars), 'trên ' + rank.max + ' sao'),
        el('div', { class: 'stat' }, el('b', {}, pct + '%'), 'đúng ngay lần đầu'),
        el('div', { class: 'stat' }, el('b', {}, TT.util.fmtTime(S.time)), 'thời gian phá án'),
        el('div', { class: 'stat' }, el('b', {}, ids.length), 'từ vựng đã học'),
        el('div', { class: 'stat' }, el('b', {}, S.lessons.length), 'mẫu câu đã học')),
      el('div', { class: 'end-cols' },
        el('div', {}, el('h4', {}, 'Mẫu câu đã học'), el('ul', {}, S.lessons.map(id => el('li', {}, C.lessons[id].title)))),
        el('div', {}, el('h4', {}, weak.length ? 'Từ nên ôn lại (' + weak.length + ')' : 'Từ vựng'), weak.length
          ? el('div', { class: 'chips' }, weak.map(id => el('span', { class: 'chip word' }, el('b', {}, C.vocab[id].en), ' — ' + C.vocab[id].vi)))
          : el('p', {}, 'Tuyệt vời! Bạn không trả lời sai từ nào.'))),
      el('div', { class: 'title-actions' },
        el('button', { class: 'btn big', onclick: go.notebook }, '📓 Xem sổ tay'),
        el('button', { class: 'btn big', onclick: go.save }, '⬇ Xuất tệp lưu'),
        el('button', { class: 'btn big', onclick: async () => { if (await ui.confirm('Chơi lại từ đầu?', 'Bạn sẽ điều tra lại vụ án này để đạt danh hiệu cao hơn. Kết quả hiện tại sẽ bị thay thế.', 'Chơi lại', 'Thôi')) go.replay(); } }, '↺ Chơi lại'),
        el('button', { class: 'btn big primary', id: 'end-home', onclick: go.home }, 'Về màn hình chính ▸')));
  }

  // Sound, and the optional AI key for grading free-written sentences.
  function settings() {
    return new Promise(resolve => {
      ui.clear();
      const key = el('input', { class: 'type wide', id: 'api-key', type: 'password', autocomplete: 'off', placeholder: 'Dán khoá API của Google AI Studio vào đây', value: store.setting('apiKey') || '' });
      const status = el('div', { class: 'ai-status', id: 'ai-status' }, store.setting('apiKey') ? 'Đã có khoá. Mô hình: ' + (store.setting('aiModel') || TT.ai.DEFAULT_MODEL) : 'Chưa có khoá. Game vẫn chơi được đầy đủ; câu tự viết sẽ được chấm theo đáp án có sẵn.');
      const mute = el('input', { type: 'checkbox', id: 'mute' });
      mute.checked = !!store.setting('mute');
      mute.addEventListener('change', () => { store.setSetting('mute', mute.checked); TT.audio.setMute(mute.checked); });
      const saveKey = () => { store.setSetting('apiKey', key.value.trim()); if (!key.value.trim()) store.setSetting('aiModel', ''); };
      const test = async () => {
        saveKey();
        if (!key.value.trim()) { status.className = 'ai-status'; status.textContent = 'Đã xoá khoá.'; return; }
        status.className = 'ai-status wait'; status.textContent = '⏳ Đang kiểm tra kết nối…';
        try {
          const model = TT.ai.pickModel(await TT.ai.listModels(key.value.trim()));
          store.setSetting('aiModel', model);
          const res = await TT.ai.grade({ key: key.value.trim(), model, task: 'Viết câu: “Tôi là học sinh.”', context: 'A connection test.', sentence: 'I am a student.' });
          status.className = 'ai-status good'; status.textContent = '✔ Kết nối tốt. Mô hình dùng để chấm: ' + model + (res.ok ? '' : ' (AI trả lời được, nhưng chấm câu thử là sai)');
        } catch (e) {
          status.className = 'ai-status bad';
          status.textContent = '✘ ' + e.message + (e.code === 'network' ? ' Hãy kiểm tra mạng rồi thử lại.' : '');
        }
      };
      const close = () => { saveKey(); off(); ui.clear(); resolve(); };
      ui.layer().className = 'dim';
      ui.layer().appendChild(el('div', { class: 'card settings' }, el('h2', {}, '⚙ Cài đặt'),
        el('label', { class: 'row' }, mute, ' Tắt âm thanh và giọng đọc'),
        el('p', { class: 'muted' }, TT.audio.canSpeak() ? 'Máy này có giọng đọc tiếng Anh.' : 'Máy này chưa có giọng đọc tiếng Anh nên các nút 🔊 được ẩn đi. Game vẫn chơi được đầy đủ.'),
        el('h3', {}, 'Chấm câu tự viết bằng AI (tuỳ chọn, cần mạng)'),
        el('p', {}, 'Phần này dành cho phụ huynh hoặc giáo viên. Khi có khoá và có mạng, những câu học sinh tự viết mà khác đáp án có sẵn sẽ được gửi cho AI Gemini của Google để chấm và nhận xét bằng tiếng Việt.'),
        el('p', { class: 'muted' }, 'Chỉ có đề bài và câu học sinh gõ được gửi đi. Khoá được lưu trên máy này, không nằm trong tệp lưu xuất ra. Lấy khoá miễn phí tại aistudio.google.com (mục Get API key).'),
        key, el('div', { class: 'row' }, el('button', { class: 'btn', id: 'ai-test', onclick: test }, 'Lưu và kiểm tra kết nối'), status),
        el('div', { class: 'card-foot' }, el('button', { class: 'btn primary', id: 'settings-close', onclick: close }, 'Xong'))));
      const off = ui.onKey(e => { if (e.key === 'Escape') close(); });
    });
  }

  ui.screens = { title, newProfile, cases, welcome, ending, settings, hide, saveName };
})();
