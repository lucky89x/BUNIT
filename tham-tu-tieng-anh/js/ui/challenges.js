// The English challenges. run(ch) shows one and resolves {wrong, revealed} when the player is through.
// A wrong answer always gets a Vietnamese explanation; after three the answer is shown, so nobody gets stuck.
// Correct controls carry data-ok / data-ord / data-answer so the end-to-end test can play the game.
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el, G = TT.grader;
  const LABEL = { mcq: 'Chọn đáp án đúng', order: 'Xếp từ thành câu', fill: 'Điền từ còn thiếu', read: 'Đọc chứng cứ', contra: 'Tìm mâu thuẫn', timeline: 'Xếp dòng thời gian', write: 'Tự viết câu', accuse: 'Thám tử kết luận' };
  const REWARD = [10, 6, 3, 1];
  const MAX_WRONG = 3;

  // opts.wrong: wrong answers already given before the game was closed; opts.onWrong(n): told after each one.
  // opts.level: the "Tự điều tra" level of the case (TT.level); 0 when not given.
  // opts.afterWrong(): asked after each wrong answer; may return a node (the safety net's free help) to show
  // under the feedback line.
  function run(ch, opts) {
    opts = opts || {};
    const lvl = opts.level || 0;
    return new Promise(resolve => {
      ui.clear();
      let wrong = Math.min(opts.wrong || 0, MAX_WRONG), over = false, off = () => {};
      // The magnifying glass: help that costs many stars (opts.purse: {has(), pay(n)}), so the player thinks first.
      let used = 0, helper = null;
      const lens = el('button', { class: 'btn small lens' + (opts.purse ? '' : ' hidden'), 'data-lens': '1', title: 'Gợi ý cho câu này. Tốn nhiều sao, hãy tự nghĩ trước!' });
      const lensLabel = () => { const c = TT.state.lensCost(used); lens.textContent = c ? '🔍 Kính lúp · ' + c + ' ⭐' : '🔍 Đã dùng hết'; lens.disabled = !c || over; };
      lens.addEventListener('click', () => {
        const cost = TT.state.lensCost(used);
        if (over || !cost || !opts.purse) return;
        const have = opts.purse.has();
        if (have < cost) return api.note('warn', 'Kính lúp cần ' + cost + ' ⭐ nhưng ví của bạn chỉ có ' + have + ' ⭐. Cứ thử trả lời nhé: nếu sai, game sẽ giải thích miễn phí.');
        const msg = helper ? helper(used + 1) : null;
        if (!msg) return api.note('warn', 'Câu này không còn gì để gợi ý thêm. Bạn không mất sao.');
        opts.purse.pay(cost); used++;
        api.note('tip', '🔍 ' + msg);
        lensLabel();
      });
      lensLabel();
      const stars = el('span', { class: 'ch-stars' + (ch.noStars ? ' hidden' : '') }, '⭐ +' + REWARD[Math.min(wrong, 3)]);
      const body = el('div', { class: 'ch-body' }), fb = el('div', { class: 'ch-fb' }), foot = el('div', { class: 'ch-foot' }), net = el('div', { class: 'ch-net' });
      const helpAfterWrong = () => { const n = opts.afterWrong && opts.afterWrong(); if (n) net.appendChild(n); };
      ui.layer().className = 'dim';
      ui.layer().appendChild(el('div', { class: 'challenge ch-' + ch.type, 'data-ch': ch.id },
        el('div', { class: 'ch-head' }, el('span', { class: 'ch-label' }, ch.listen ? 'Nghe và chọn' : LABEL[ch.type]),
          el('span', { class: 'ch-head-right' }, lens, ui.notebook.button(), stars)), body, fb, net, foot));

      function finish(revealed) {
        over = true; lensLabel();
        foot.innerHTML = '';
        const done = () => { off(); offKey(); ui.clear(); resolve({ wrong, revealed }); };
        const btn = el('button', { class: 'btn primary', 'data-next': '1', onclick: done }, revealed ? 'Đã hiểu ▸' : 'Tiếp ▸');
        foot.appendChild(btn);
        const offKey = ui.onKey(e => { if (e.key === 'Enter') done(); });
      }
      const api = {
        body, foot,
        get over() { return over; },
        note(kind, text) { fb.className = 'ch-fb ' + kind; fb.innerHTML = ''; fb.appendChild(typeof text === 'string' ? document.createTextNode(text) : text); },
        ok(text) {
          TT.audio.sfx('ok');
          api.note('good', el('span', {}, el('b', {}, '✔ Chính xác! '), text || ''));
          finish(false);
        },
        // Returns true when the answer has just been revealed.
        bad(why, answer) {
          wrong++;
          if (opts.onWrong) opts.onWrong(wrong);
          TT.audio.sfx('bad');
          stars.textContent = '⭐ +' + REWARD[Math.min(wrong, 3)];
          if (wrong >= MAX_WRONG && answer) {
            api.note('reveal', el('span', {}, el('b', {}, 'Đáp án đúng: '), answer, el('br'), why || ''));
            finish(true);
            return true;
          }
          api.note('bad', el('span', {}, el('b', {}, '✘ Chưa đúng. '), why || ''));
          helpAfterWrong();
          return false;
        },
        onClose(fn) { off = fn; },
        // fn(level 1 | 2) gives the help and returns what to tell the player, or null when there is none to give.
        // From level 1 of "Tự điều tra" the glass stays out of thinking (st.lensHelps): it is hidden there.
        setHelp(fn, think) {
          const helps = TT.state.lensHelps(ch.type, !!think, lvl);
          helper = helps ? fn : null;
          lens.classList.toggle('hidden', !opts.purse || !helps);
        },
        level: lvl,
        // A thinking question (flagged deduce) from level 1: no explanation and no answer shown, just try again.
        thinks: q => TT.state.thinking(ch, q, lvl),
        retry() {
          wrong++;
          if (opts.onWrong) opts.onWrong(wrong);
          TT.audio.sfx('bad');
          stars.textContent = '⭐ +' + REWARD[Math.min(wrong, 3)];
          api.note('bad', el('span', {}, el('b', {}, '✘ Chưa đúng, nghĩ thêm nhé.')));
          helpAfterWrong();
        },
      };
      BUILD[ch.type](ch, api);
    });
  }

  // ---- parts --------------------------------------------------------------------------------------
  const isEnglish = s => !/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(s);
  const textOf = s => (isEnglish(s) ? ui.english(s) : s);

  // One multiple-choice question. done(firstWrongCount) is called when the right option is picked.
  function question(q, api, host, done) {
    host.innerHTML = '';
    const think = api.thinks(q);
    if (q.listen) {
      // No voice, or the sound is off: the sentence is shown. Otherwise it can still be asked for (speakers off, headphones missing).
      const can = TT.audio.canHear(), who = q.speaker ? ui.voiceOf(ui.ctx.C.people[q.speaker].look) : null;
      const text = el('div', { class: 'listen-text' + (can ? ' hidden' : '') }, ui.english(q.listen));
      host.appendChild(el('div', { class: 'listen' },
        can ? el('button', { class: 'btn big', onclick: () => TT.audio.speak(q.listen, who) }, '🔊 Nghe lại') : null,
        text,
        can ? el('button', { class: 'btn small ghost', 'data-show-text': '1', onclick: e => { text.classList.remove('hidden'); e.currentTarget.remove(); } }, 'Không nghe được? Hiện chữ')
          : el('div', { class: 'muted' }, TT.audio.canSpeak() ? 'Game đang tắt tiếng nên bạn hãy đọc câu trên.' : 'Máy này không có giọng đọc tiếng Anh nên bạn hãy đọc câu trên.')));
      if (can) setTimeout(() => TT.audio.speak(q.listen, who), 350);
    }
    if (q.art) host.appendChild(el('div', { class: 'ch-art', html: TT.art.clue(q.art) }));
    host.appendChild(el('div', { class: 'ch-q' }, textOf(q.q)));
    const list = el('div', { class: 'opts' });
    const right = q.opts.find(o => o.ok);
    // English choices that differ in a word or two (was / were / is): those words are underlined.
    const diff = q.opts.every(o => isEnglish(o.t)) ? G.diffWords(q.opts.map(o => o.t)) : q.opts.map(() => null);
    const marks = new Map(q.opts.map((o, i) => [o, diff[i]]));
    TT.util.shuffle(q.opts).forEach((o, i) => {
      const b = el('button', { class: 'btn opt', 'data-ok': o.ok ? '1' : null, 'data-n': i + 1 }, el('span', { class: 'key' }, i + 1), isEnglish(o.t) ? ui.english(o.t, '', marks.get(o)) : o.t);
      b.addEventListener('click', () => {
        if (api.over || b.disabled) return;
        if (o.ok) { b.classList.add('right'); lock(); done(); }
        // A thinking question: the option is not taken away and nothing is explained, so the child thinks again.
        else if (think) { b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 700); api.retry(); }
        else { b.classList.add('wrong'); b.disabled = true; if (api.bad(o.why, right.t)) { mark(); lock(); } }
      });
      list.appendChild(b);
    });
    const lock = () => list.querySelectorAll('button').forEach(b => { b.disabled = true; });
    const mark = () => list.querySelector('[data-ok]').classList.add('right');
    host.appendChild(list);
    api.setHelp(() => dropWrong(list), think);
    return e => { const b = list.querySelector('[data-n="' + e.key + '"]'); if (b) b.click(); };
  }

  // The magnifying glass on a list of choices: takes one wrong choice away.
  function dropWrong(list) {
    const wrongs = [...list.querySelectorAll('button:not([data-ok]):not(:disabled)')];
    if (!wrongs.length) return null;
    const b = wrongs[Math.floor(Math.random() * wrongs.length)];
    b.disabled = true; b.classList.add('gone');
    return 'Đã bỏ đi một đáp án sai.';
  }

  // Tiles to put in order. items: [{t, slot?}], given in the right order. done() on success.
  function arrange(items, api, host, opts, done) {
    const wanted = items.map(i => i.t);
    let placed = [], pool = TT.util.shuffle(items.map((it, i) => ({ t: it.t, ord: i })));
    if (pool.length > 1 && pool.every((p, i) => p.ord === i)) pool.reverse();
    const line = el('div', { class: 'arr-line' + (opts.slots ? ' slots' : '') }), tray = el('div', { class: 'arr-pool' });
    const check = el('button', { class: 'btn primary', 'data-check': '1' }, 'Kiểm tra');
    host.appendChild(line); host.appendChild(tray);
    api.foot.appendChild(check);

    function draw() {
      line.innerHTML = ''; tray.innerHTML = '';
      const n = opts.slots ? items.length : placed.length;
      for (let i = 0; i < n; i++) {
        const p = placed[i];
        const tile = p ? el('button', { class: 'tile placed', onclick: () => { if (!api.over) { placed.splice(i, 1); pool.push(p); draw(); } } }, opts.long ? ui.english(p.t) : p.t) : el('span', { class: 'tile empty' }, '…');
        line.appendChild(opts.slots ? el('div', { class: 'slot' }, el('span', { class: 'slot-t' }, items[i].slot), tile) : tile);
      }
      if (!opts.slots) { if (!placed.length) line.appendChild(el('span', { class: 'arr-hint' }, 'Bấm vào các ô bên dưới theo đúng thứ tự')); if (opts.end) line.appendChild(el('span', { class: 'arr-end' }, opts.end)); }
      for (const p of pool) tray.appendChild(el('button', { class: 'tile', 'data-ord': p.ord, onclick: () => { if (!api.over) { pool.splice(pool.indexOf(p), 1); placed.push(p); draw(); } } }, opts.long ? ui.english(p.t) : p.t));
      check.disabled = pool.length > 0;
    }
    // The magnifying glass: the first tiles are put in place (two the first time, half of them the second).
    api.setHelp(level => {
      const n = items.length, k = Math.min(n - 1, level === 1 ? 2 : Math.max(3, Math.ceil(n / 2)));
      let have = 0; while (have < placed.length && placed[have].t === wanted[have]) have++;
      if (k <= have && have === placed.length) return null;
      placed = items.slice(0, Math.max(k, 1)).map((it, i) => ({ t: it.t, ord: i }));
      pool = TT.util.shuffle(items.slice(placed.length).map((it, i) => ({ t: it.t, ord: i + placed.length })));
      draw();
      return 'Đã đặt sẵn ' + placed.length + ' ô đầu tiên cho bạn. Xếp tiếp phần còn lại.';
    });
    check.addEventListener('click', () => {
      if (api.over || pool.length) return;
      if (placed.every((p, i) => p.t === wanted[i]) || (opts.also && G.sameOrder(placed.map(p => p.t), opts.also))) { line.classList.add('right'); return done(); }
      // Keep the part that is right from the start; the rest goes back.
      let keep = 0; while (keep < placed.length && placed[keep].t === wanted[keep]) keep++;
      const revealed = api.bad(opts.hint(keep), opts.answer);
      if (revealed) { placed = items.map((it, i) => ({ t: it.t, ord: i })); pool = []; }
      else { pool = pool.concat(placed.slice(keep)); placed = placed.slice(0, keep); }
      draw();
      if (revealed) line.classList.add('right');
    });
    draw();
  }

  function sentenceTiles(answer) {
    const names = new Set(ui.ctx.C.names || []);
    const end = (/[.?!]$/.exec(answer) || [''])[0];
    const words = answer.replace(/[.?!]$/, '').split(' ');
    if (words[0] !== 'I' && !names.has(words[0])) words[0] = words[0].toLowerCase();
    return { end, items: words.map(t => ({ t })) };
  }
  // also: other word orders that are just as correct.
  function orderIn(answer, api, host, done, also) {
    const { end, items } = sentenceTiles(answer);
    arrange(items, api, host, {
      end, answer, also,
      hint: keep => (keep ? 'Phần đầu đã đúng, mình giữ lại cho bạn. Xếp tiếp phần còn lại.' : 'Câu này bắt đầu bằng “' + items[0].t + '”.'),
    }, done);
  }

  // ---- the challenge types ------------------------------------------------------------------------
  const BUILD = {
    mcq(ch, api) {
      const key = question(ch, api, api.body, () => api.ok());
      api.onClose(ui.onKey(e => { if (!api.over) key(e); return false; }));
    },

    read(ch, api) {
      const side = el('div', { class: 'read-q' }), step = el('div', { class: 'read-step' });
      api.body.appendChild(el('div', { class: 'read' }, ui.docView(ch.doc), el('div', { class: 'read-side' }, step, side)));
      let k = 0, key = () => {};
      const next = () => {
        if (k >= ch.qs.length) return api.ok();
        step.textContent = 'Câu ' + (k + 1) + ' / ' + ch.qs.length;
        key = question(ch.qs[k], api, side, () => { k++; api.note('good', '✔ Đúng rồi!'); next(); });
      };
      next();
      api.onClose(ui.onKey(e => { if (!api.over) key(e); return false; }));
    },

    order(ch, api) {
      api.body.appendChild(el('div', { class: 'ch-q' }, ch.vi));
      orderIn(ch.answer, api, api.body, () => { api.ok(el('span', {}, ui.english(ch.answer), ui.speakBtn(ch.answer))); ui.autoSpeak(ch.answer); }, ch.also);
    },

    timeline(ch, api) {
      // From level 1 the notes start closed, and ch.noTimes takes the times off the slots (st.timelineView).
      const view = TT.state.timelineView(ch, api.level);
      api.body.appendChild(el('div', { class: 'ch-q' }, view.noTimes
        ? 'Xếp các sự kiện theo đúng thứ tự xảy ra, việc sớm nhất đứng đầu. Bấm một sự kiện để đặt vào ô trống đầu tiên; bấm lại để lấy ra.'
        : 'Đặt mỗi sự kiện vào đúng giờ của nó. Bấm một sự kiện để đặt vào ô trống đầu tiên; bấm lại để lấy ra.'));
      // What the notebook says about times, right here: the player needs it to put things in order.
      const notes = TT.state.timedNotes(ui.ctx.S, ui.ctx.C);
      if (notes.length) {
        const box = el('div', { class: 'tl-notes' + (view.notesOpen ? '' : ' hidden') }, el('div', { class: 'tl-notes-head' }, '📓 Ghi chép trong sổ tay có giờ giấc'),
          notes.map(n => el('div', { class: 'tl-note' }, el('b', {}, n.who + ': '), ui.english(n.en), el('div', { class: 'muted' }, n.vi))));
        const label = () => (box.classList.contains('hidden') ? '📓 Xem ghi chép' : '📓 Ẩn ghi chép');
        const toggle = el('button', { class: 'btn small', 'data-notes': '1', onclick: () => { box.classList.toggle('hidden'); toggle.textContent = label(); } }, label());
        api.body.appendChild(el('div', { class: 'tl-notes-wrap' }, toggle, box));
      }
      arrange(ch.items.map((i, k) => ({ t: i.en, slot: view.slots[k] })), api, api.body, {
        slots: true, long: true, answer: 'xem thứ tự ở trên',
        // From level 1 a wrong order does not give away the first event.
        hint: keep => (keep ? 'Mấy ô đầu đã đúng, mình giữ lại. Xếp tiếp các ô còn lại.'
          : api.level >= 1 ? 'Chưa đúng thứ tự. Xem lại giờ giấc trong sổ tay rồi xếp lại nhé.'
            : 'Việc xảy ra sớm nhất (lúc ' + ch.items[0].t + ') là: “' + ch.items[0].en + '”'),
      }, () => api.ok('Dòng thời gian đã rõ ràng.'));
    },

    fill(ch, api) {
      const [before, after] = ch.text.split('___');
      const blank = el('span', { class: 'blank' }, '      ');
      api.body.appendChild(el('div', { class: 'ch-q fill-line' }, ui.english(before), blank, ui.english(after)));
      const full = () => ch.text.replace('___', ch.answer[0]).replace(/\s*\(.*\)$/, '');
      const win = () => { blank.textContent = ch.answer[0]; blank.classList.add('right'); api.ok(el('span', {}, ui.speakBtn(full()), ' ', ch.why)); ui.autoSpeak(full()); };
      if (ch.opts) {
        const list = el('div', { class: 'opts row' });
        TT.util.shuffle(ch.opts).forEach(o => {
          const b = el('button', { class: 'btn opt', 'data-ok': G.matches(o, ch.answer) ? '1' : null }, o);
          b.addEventListener('click', () => {
            if (api.over || b.disabled) return;
            if (G.matches(o, ch.answer)) { list.querySelectorAll('button').forEach(x => { x.disabled = true; }); b.classList.add('right'); win(); }
            else { b.classList.add('wrong'); b.disabled = true; if (api.bad(ch.why, ch.answer[0])) { blank.textContent = ch.answer[0]; list.querySelectorAll('button').forEach(x => { x.disabled = true; }); } }
          });
          list.appendChild(b);
        });
        api.body.appendChild(list);
        api.setHelp(() => dropWrong(list));
      } else {
        const input = el('input', { class: 'type', type: 'text', autocomplete: 'off', spellcheck: 'false', maxlength: 30, placeholder: 'Gõ từ còn thiếu', 'data-answer': ch.answer[0] });
        const check = el('button', { class: 'btn primary', 'data-check': '1' }, 'Kiểm tra');
        const go = () => {
          if (api.over || !input.value.trim()) return;
          if (G.hasVietnameseMarks(input.value)) return api.note('warn', 'Chữ bạn gõ đang có dấu tiếng Việt. Hãy tắt bộ gõ tiếng Việt (Unikey) rồi gõ lại. Lần này không tính là sai.');
          if (G.matches(input.value, ch.answer)) { input.disabled = true; win(); }
          else if (api.bad(ch.why, ch.answer[0])) { input.value = ch.answer[0]; input.disabled = true; }
        };
        check.addEventListener('click', go);
        api.setHelp(level => {
          const a = ch.answer[0], shown = level === 1 ? 1 : Math.max(2, Math.ceil(a.length / 2));
          return 'Từ cần điền có ' + a.replace(/[^A-Za-z]/g, '').length + ' chữ cái và bắt đầu bằng “' + a.slice(0, shown) + '…”.';
        });
        api.body.appendChild(el('div', { class: 'type-row' }, input));
        api.foot.appendChild(check);
        api.onClose(ui.onKey(e => { if (e.key === 'Enter' && !api.over) { go(); return false; } }));
        setTimeout(() => input.focus(), 50);
      }
    },

    contra(ch, api) {
      const C = ui.ctx.C;
      let pickS = null, pickE = null;
      const check = el('button', { class: 'btn primary', 'data-check': '1', disabled: true }, 'Kiểm tra');
      const column = (title, ids, isStmtCol) => el('div', { class: 'contra-col' }, el('h4', {}, title), ids.map(id => {
        const s = C.statements[id], c = C.clues[id];
        const ok = isStmtCol ? [].concat(ch.stmt).includes(id) : id === ch.ev[0];
        const b = el('button', { class: 'btn pick', 'data-ok': ok ? '1' : null },
          s ? [el('b', {}, C.people[s.who].name + ': '), ui.english('“' + s.en + '”')] : [el('span', { class: 'pick-art', html: TT.art.clue(id) }), el('span', {}, el('b', {}, ui.english(c.en)), el('br'), ui.english(c.desc))]);
        b.addEventListener('click', () => {
          if (api.over) return;
          b.parentNode.querySelectorAll('.pick').forEach(x => x.classList.remove('on'));
          b.classList.add('on');
          if (isStmtCol) pickS = id; else pickE = id;
          check.disabled = !(pickS && pickE);
        });
        return b;
      }));
      api.setHelp(level => {
        if (level === 1) { const b = api.body.querySelector('.contra-col .pick[data-ok]'); if (b) b.click(); return 'Lời khai cần xem đã được chọn sẵn. Giờ hãy tìm chứng cứ nói điều ngược lại.'; }
        const cols = api.body.querySelectorAll('.contra-col'), wrongs = [...cols[1].querySelectorAll('.pick:not([data-ok]):not(:disabled)')];
        if (wrongs.length < 2) return null;
        wrongs.slice(0, Math.ceil(wrongs.length / 2)).forEach(b => { b.disabled = true; b.classList.add('gone'); });
        return 'Đã bỏ bớt mấy chứng cứ không liên quan.';
      });
      api.body.appendChild(el('div', { class: 'ch-q' }, ch.q));
      api.body.appendChild(el('div', { class: 'contra' }, column('Lời khai', ch.stmts, true), column('Chứng cứ bác bỏ', ch.evid, false)));
      api.foot.appendChild(check);
      check.addEventListener('click', () => {
        if (api.over || !pickS || !pickE) return;
        if (TT.state.contraOk(ch, pickS, pickE)) return api.ok(ch.why);
        const why = [].concat(ch.stmt).includes(pickS) ? 'Lời khai thì chọn đúng rồi, nhưng chứng cứ này chưa bác bỏ được nó. Tìm chứng cứ nói điều ngược lại.'
          : 'Hai điều này không trái ngược nhau. Hãy tìm một lời khai và một chứng cứ nói hai điều khác nhau về cùng một việc.';
        api.bad(why, el('span', {}, 'xem giải thích bên dưới.'));
        if (api.over) api.body.querySelectorAll('.pick').forEach(x => { x.classList.toggle('on', !!x.dataset.ok); x.classList.remove('wrong'); });
        if (api.over) api.note('reveal', ch.why);
      });
    },

    // The detective decides: one person, and one clue from the notebook that proves it.
    accuse(ch, api) {
      const C = ui.ctx.C;
      let who = null, ev = null;
      const check = el('button', { class: 'btn primary', 'data-check': '1', disabled: true }, 'Kết luận');
      const pick = (b, set) => b.addEventListener('click', () => {
        if (api.over) return;
        b.parentNode.querySelectorAll('.pick').forEach(x => x.classList.remove('on', 'wrong'));
        b.classList.add('on'); set();
        check.disabled = !(who && ev);
      });
      const people = el('div', { class: 'contra-col accuse-who' }, el('h4', {}, ch.whoQ || '1. Ai là người đó?'), ch.who.map(id => {
        const p = C.people[id];
        const b = el('button', { class: 'btn pick', 'data-who': id, 'data-ok': id === ch.culprit ? '1' : null },
          el('span', { class: 'pick-face-s', html: TT.art.portrait(p.look, 'neutral') }), el('span', {}, el('b', {}, p.name), el('br'), el('span', { class: 'muted' }, p.role)));
        pick(b, () => { who = id; });
        return b;
      }));
      const clues = el('div', { class: 'contra-col accuse-ev' }, el('h4', {}, '2. Manh mối nào trong sổ tay chứng minh điều đó?'), ch.evid.map(id => {
        const c = C.clues[id];
        const b = el('button', { class: 'btn pick', 'data-ev': id, 'data-ok': id === ch.ev[0] ? '1' : null },
          el('span', { class: 'pick-art', html: TT.art.clue(id) }), el('span', {}, el('b', {}, ui.english(c.en)), ' · ', c.vi, el('br'), ui.english(c.desc)));
        pick(b, () => { ev = id; });
        return b;
      }));
      api.setHelp(level => {
        if (level === 1) { const b = people.querySelector('.pick[data-ok]'); if (b) b.click(); return 'Người cần chọn đã được chọn sẵn. Giờ hãy tìm manh mối chứng minh.'; }
        const wrongs = [...clues.querySelectorAll('.pick:not([data-ok]):not(:disabled)')];
        if (wrongs.length < 2) return null;
        wrongs.slice(0, Math.ceil(wrongs.length / 2)).forEach(b => { b.disabled = true; b.classList.add('gone'); });
        return 'Đã bỏ bớt mấy manh mối không chứng minh được.';
      });
      api.body.appendChild(el('div', { class: 'ch-q' }, ch.q));
      api.body.appendChild(el('div', { class: 'accuse-tip muted' }, '📓 Chưa chắc? Bấm nút Sổ tay để đọc lại manh mối và lời các nhân vật, rồi quay lại kết luận.'));
      api.body.appendChild(el('div', { class: 'contra' }, people, clues));
      api.foot.appendChild(check);
      check.addEventListener('click', () => {
        if (api.over || !who || !ev) return;
        const r = TT.state.accuse(ch, who, ev);
        if (r.ok) return api.ok(ch.why);
        (r.who ? clues : people).querySelector('.pick.on').classList.add('wrong');
        api.bad(r.why, el('span', {}, 'xem giải thích bên dưới.'));
        if (api.over) { api.body.querySelectorAll('.pick').forEach(x => { x.classList.toggle('on', !!x.dataset.ok); x.classList.remove('wrong'); }); api.note('reveal', ch.why); }
      });
    },

    // A sentence typed freely. The game grades it itself against every correct way of saying it, and when
    // it is not one of them says what kind of mistake it is.
    write(ch, api) {
      const input = el('input', { class: 'type wide', type: 'text', autocomplete: 'off', spellcheck: 'false', maxlength: 120, placeholder: 'Gõ câu tiếng Anh của bạn', 'data-answer': ch.model });
      const check = el('button', { class: 'btn primary', 'data-check': '1' }, 'Kiểm tra');
      api.body.appendChild(el('div', { class: 'ch-q' }, ch.vi));
      api.body.appendChild(el('div', { class: 'write-area' }, el('div', { class: 'type-row' }, input),
        el('div', { class: 'write-note' }, 'Viết đúng chính tả và đủ dấu nháy (’). Không cần viết hoa hay dấu chấm cuối câu.')));
      api.foot.appendChild(check);
      const model = () => el('span', {}, ui.english(ch.model), ui.speakBtn(ch.model));
      api.setHelp(level => {
        const words = ch.model.split(' '), k = Math.min(words.length - 1, level === 1 ? 2 : Math.max(3, Math.ceil(words.length / 2)));
        return 'Câu có ' + words.length + ' từ và bắt đầu bằng: “' + words.slice(0, k).join(' ') + ' …”';
      });
      function go() {
        const text = input.value.trim();
        if (api.over || !text) return;
        if (G.hasVietnameseMarks(text)) return api.note('warn', 'Câu bạn gõ đang có dấu tiếng Việt. Hãy tắt bộ gõ tiếng Việt (Unikey) rồi gõ lại. Lần này không tính là sai.');
        if (G.matches(text, ch.accepted)) { input.disabled = true; ui.autoSpeak(ch.model); return api.ok(model()); }
        const d = G.diagnose(text, ch.accepted);
        if (d.soft) return api.note('warn', d.hint);
        if (api.bad(d.hint, model())) input.disabled = true;
      }
      check.addEventListener('click', go);
      api.onClose(ui.onKey(e => { if (e.key === 'Enter' && !api.over && !input.disabled) { go(); return false; } }));
      setTimeout(() => input.focus(), 50);
    },
  };

  ui.challenge = { run };
})();
