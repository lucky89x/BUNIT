// The autoplayer, shared by tests/e2e.js and tools/choi-thu.js. It runs inside the page (Playwright copies
// the function into it with addInitScript, so it must not use anything from this file) and defines
// window.__auto(stop): answers and clicks through the game until `stop`, then returns why it stopped:
//   'ending'   the end screen of the case is shown
//   'idle'     (stop 'idle') free play, with something the player can still do
//   'write'    (stop 'write') a free-writing task is open
//   'midbeat'  (stop 'midbeat') in the middle of a conversation, on its third line or later
//   'chapter'  (stop = a number n) chapter n has started
//   'decide'   (stop 'decide') a final decision of the new kind is open
//   'stuck'    nothing left to do and the case is not over; 'timeout' after too many steps
// It plays from the content itself: beats that are available (state.beatsFor), then the cards to show
// ("Đưa ra…") and the proofs of each final decision of the new kind, from the case's answer key
// (state.answerKey). Other challenges are answered with the data-ok / data-ord / data-answer hooks.
function autoplayer() {
  window.__auto = async function (stop) {
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const T = TT.game.test, st = TT.state;
    for (let n = 0; n < 20000; n++) {
      await sleep(0);
      if (document.querySelector('#screen.ending')) return 'ending';
      const S = T.state(), C = S && TT.cases[S.caseId];
      const ch = document.querySelector('#overlay [data-ch]');
      if (ch) {
        const next = ch.querySelector('[data-next]');
        if (next) { next.click(); continue; }
        const tiles = [...ch.querySelectorAll('.arr-pool [data-ord]')];
        const input = ch.querySelector('input[data-answer]:not(:disabled)');
        if (ch.classList.contains('ch-write') && input && !tiles.length && stop === 'write') return 'write';
        // A final decision of the new kind: the person and the cards of the answer key.
        if (ch.querySelector('.acc2')) {
          if (stop === 'decide') return 'decide';
          const key = C && st.answerKey(C).accuse[ch.dataset.ch];
          const onTable = key && key.ev.every(e => ch.querySelector('[data-ev="' + e + '"]'));
          const who = onTable ? ch.querySelector('[data-who="' + key.who + '"]') : ch.querySelector('[data-who][data-ok]');
          const cards = onTable ? key.ev.map(e => ch.querySelector('[data-ev="' + e + '"]')) : [...ch.querySelectorAll('[data-ev][data-ok]')];
          if (who && !who.classList.contains('on')) who.click();
          for (const b of cards) if (!b.classList.contains('on')) b.click();
          const check = ch.querySelector('[data-check]');
          if (check && !check.disabled) check.click();
          continue;
        }
        if (ch.querySelector('.pick')) { ch.querySelectorAll('.pick[data-ok]').forEach(b => b.click()); ch.querySelector('[data-check]').click(); continue; }
        const opt = [...ch.querySelectorAll('.opt[data-ok]')].find(b => !b.disabled);
        if (opt) { opt.click(); continue; }
        if (tiles.length) { tiles.sort((a, b) => a.dataset.ord - b.dataset.ord)[0].click(); continue; }
        const check = ch.querySelector('[data-check]');
        if (input) { input.value = input.dataset.answer; check.click(); continue; }
        if (check && !check.disabled) { check.click(); continue; }
        continue;   // waiting (for example for the AI)
      }
      if (stop === 'midbeat' && S.cur && S.cur.thing[0] !== '@' && S.cur.i >= 2 && document.querySelector('#overlay .dlg-text')) return 'midbeat';
      const next = document.querySelector('#overlay [data-next]');
      if (next) { next.click(); continue; }
      const beat = document.querySelector('#overlay [data-beat]');
      if (beat) { beat.click(); continue; }
      if (T.busy()) continue;
      const visible = t => st.check(S, C.things[t].when);
      const id = Object.keys(C.things).find(t => visible(t) && st.beatsFor(S, C, t).length);
      // Nothing to talk to: a card of the answer key that can be shown now.
      const show = id ? null : st.answerKey(C).shows.find(x => visible(x.thing) && st.showsFor(S, C, x.thing).some(y => y.card === x.card));
      if (!id && !show) return 'stuck';
      if (stop === 'idle') return 'idle';
      if (typeof stop === 'number' && S.chapter >= stop) return 'chapter';
      if (id) T.use(id); else T.show(show.thing, show.card);
    }
    return 'timeout';
  };
}

module.exports = { autoplayer };
