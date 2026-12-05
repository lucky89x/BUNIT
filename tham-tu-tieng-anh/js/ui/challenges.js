// The English challenges. run(ch) shows one and resolves {wrong, revealed} when the player is through.
// A wrong answer always gets a Vietnamese explanation; after three the answer is shown, so nobody gets stuck.
// Correct controls carry data-ok / data-ord / data-answer so the end-to-end test can play the game.
var TT = globalThis.TT = globalThis.TT || {};
TT.ui = TT.ui || {};

(function () {
  const ui = TT.ui, el = TT.util.el, G = TT.grader;
  const LABEL = { mcq: 'Chọn đáp án đúng', order: 'Xếp từ thành câu', fill: 'Điền từ còn thiếu', read: 'Đọc chứng cứ', contra: 'Tìm mâu thuẫn', timeline: 'Xếp dòng thời gian', write: 'Tự viết câu' };
  const REWARD = [10, 6, 3, 1];
  const MAX_WRONG = 3;

  // opts.wrong: wrong answers already given before the game was closed; opts.onWrong(n): told after each one.
  function run(ch, opts) {
    opts = opts || {};
    return new Promise(resolve => {
      ui.clear();
      let wrong = Math.min(opts.wrong || 0, MAX_WRONG), over = false, off = () => {};
      const stars = el('span', { class: 'ch-stars' + (ch.noStars ? ' hidden' : '') }, '⭐ +' + REWARD[Math.min(wrong, 3)]);
      const body = el('div', { class: 'ch-body' }), fb = el('div', { class: 'ch-fb' }), foot = el('div', { class: 'ch-foot' });
      ui.layer().className = 'dim';
      ui.layer().appendChild(el('div', { class: 'challenge ch-' + ch.type, 'data-ch': ch.id },
        el('div', { class: 'ch-head' }, el('span', { class: 'ch-label' }, ch.listen ? 'Nghe và chọn' : LABEL[ch.type]),
          el('span', { class: 'ch-head-right' }, ui.notebook.button(), stars)), body, fb, foot));

      function finish(revealed) {
        over = true;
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
          return false;
        },
        onClose(fn) { off = fn; },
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
    if (q.listen) {
      // No voice, or the sound is off: the sentence is shown. Otherwise it can still be asked for (speakers off, headphones missing).
      const can = TT.audio.canHear();
      const text = el('div', { class: 'listen-text' + (can ? ' hidden' : '') }, ui.english(q.listen));
      host.appendChild(el('div', { class: 'listen' },
        can ? el('button', { class: 'btn big', onclick: () => TT.audio.speak(q.listen) }, '🔊 Nghe lại') : null,
        text,
        can ? el('button', { class: 'btn small ghost', 'data-show-text': '1', onclick: e => { text.classList.remove('hidden'); e.currentTarget.remove(); } }, 'Không nghe được? Hiện chữ')
          : el('div', { class: 'muted' }, TT.audio.canSpeak() ? 'Game đang tắt tiếng nên bạn hãy đọc câu trên.' : 'Máy này không có giọng đọc tiếng Anh nên bạn hãy đọc câu trên.')));
      if (can) setTimeout(() => TT.audio.speak(q.listen), 350);
    }
    if (q.art) host.appendChild(el('div', { class: 'ch-art', html: TT.art.clue(q.art) }));
    host.appendChild(el('div', { class: 'ch-q' }, textOf(q.q)));
    const list = el('div', { class: 'opts' });
    const right = q.opts.find(o => o.ok);
    TT.util.shuffle(q.opts).forEach((o, i) => {
      const b = el('button', { class: 'btn opt', 'data-ok': o.ok ? '1' : null, 'data-n': i + 1 }, el('span', { class: 'key' }, i + 1), textOf(o.t));
      b.addEventListener('click', () => {
        if (api.over || b.disabled) return;
        if (o.ok) { b.classList.add('right'); lock(); done(); }
        else { b.classList.add('wrong'); b.disabled = true; if (api.bad(o.why, right.t)) { mark(); lock(); } }
      });
      list.appendChild(b);
    });
    const lock = () => list.querySelectorAll('button').forEach(b => { b.disabled = true; });
    const mark = () => list.querySelector('[data-ok]').classList.add('right');
    host.appendChild(list);
    return e => { const b = list.querySelector('[data-n="' + e.key + '"]'); if (b) b.click(); };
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
      orderIn(ch.answer, api, api.body, () => api.ok(el('span', {}, ui.english(ch.answer), ui.speakBtn(ch.answer))), ch.also);
    },

    timeline(ch, api) {
      api.body.appendChild(el('div', { class: 'ch-q' }, 'Đặt mỗi sự kiện vào đúng giờ của nó. Bấm một sự kiện để đặt vào ô trống đầu tiên; bấm lại để lấy ra.'));
      arrange(ch.items.map(i => ({ t: i.en, slot: i.t })), api, api.body, {
        slots: true, long: true, answer: 'xem thứ tự ở trên',
        hint: keep => (keep ? 'Mấy ô đầu đã đúng, mình giữ lại. Xếp tiếp các ô còn lại.' : 'Việc xảy ra sớm nhất (lúc ' + ch.items[0].t + ') là: “' + ch.items[0].en + '”'),
      }, () => api.ok('Dòng thời gian đã rõ ràng.'));
    },

    fill(ch, api) {
      const [before, after] = ch.text.split('___');
      const blank = el('span', { class: 'blank' }, '      ');
      api.body.appendChild(el('div', { class: 'ch-q fill-line' }, ui.english(before), blank, ui.english(after)));
      const full = () => ch.text.replace('___', ch.answer[0]).replace(/\s*\(.*\)$/, '');
      const win = () => { blank.textContent = ch.answer[0]; blank.classList.add('right'); api.ok(el('span', {}, ui.speakBtn(full()), ' ', ch.why)); };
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

    write(ch, api) {
      const input = el('input', { class: 'type wide', type: 'text', autocomplete: 'off', spellcheck: 'false', maxlength: 120, placeholder: 'Gõ câu tiếng Anh của bạn', 'data-answer': ch.model });
      const check = el('button', { class: 'btn primary', 'data-check': '1' }, 'Kiểm tra');
      const area = el('div', { class: 'write-area' }, el('div', { class: 'type-row' }, input));
      api.body.appendChild(el('div', { class: 'ch-q' }, ch.vi));
      api.body.appendChild(area);
      api.foot.appendChild(check);
      let busy = false;
      const model = () => el('span', {}, ui.english(ch.model), ui.speakBtn(ch.model));

      // No way to grade the sentence: show the model and let the player build it from tiles instead.
      function fallback(reason) {
        api.note('warn', reason + ' Lần này không tính là sai. Hãy xếp các từ dưới đây thành một câu đúng.');
        input.disabled = true; check.remove();
        orderIn(ch.model, api, area, () => api.ok(model()));
      }

      async function go() {
        const text = input.value.trim();
        if (api.over || busy || !text) return;
        if (G.hasVietnameseMarks(text)) return api.note('warn', 'Câu bạn gõ đang có dấu tiếng Việt. Hãy tắt bộ gõ tiếng Việt (Unikey) rồi gõ lại. Lần này không tính là sai.');
        if (G.matches(text, ch.accepted)) { input.disabled = true; return api.ok(model()); }
        const key = TT.store.setting('apiKey');
        if (!key) return fallback('Câu của bạn khác với các đáp án có sẵn, và game chưa được cài khoá AI để chấm câu tự viết.');
        if (typeof navigator !== 'undefined' && navigator.onLine === false) return fallback('Câu của bạn khác với các đáp án có sẵn, và máy đang không có mạng để nhờ AI chấm.');
        busy = true; check.disabled = true;
        api.note('wait', '⏳ Đang nhờ AI chấm câu của bạn…');
        try {
          const res = await TT.ai.grade({ key, model: TT.store.setting('aiModel'), task: ch.vi, context: ch.context, sentence: text });
          busy = false; check.disabled = false;
          if (res.ok) { input.disabled = true; return api.ok(el('span', {}, res.note + ' ')); }
          // The AI's own correction is shown as plain text, never as markup.
          const note = el('span', {}, res.note || 'Câu này chưa đúng.', res.corrected ? el('span', { class: 'fix' }, el('br'), 'Câu sửa: ', el('b', {}, res.corrected)) : null);
          if (api.bad(note, model())) input.disabled = true;
        } catch (e) {
          busy = false;
          fallback(e.code === 'key' ? 'Khoá AI không dùng được (vào Cài đặt để kiểm tra).' : 'Hiện không nhờ AI chấm được.');
        }
      }
      check.addEventListener('click', go);
      api.onClose(ui.onKey(e => { if (e.key === 'Enter' && !api.over && !input.disabled) { go(); return false; } }));
      setTimeout(() => input.focus(), 50);
    },
  };

  ui.challenge = { run };
})();
