// End-to-end check in a real browser, opened the way a player opens the game: index.html over file://.
// Run: npm run e2e      (set SHOTS=<folder> to also save screenshots)
const { chromium } = require('playwright');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
const SHOTS = process.env.SHOTS || null;
const KEY = 'TEST-KEY-123', NAME = 'Zorba';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tt-e2e-'));

// Runs inside the page: answers and clicks through the game using the data-* hooks, until `stop`.
function autoplayer() {
  window.__auto = async function (stop) {
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const T = TT.game.test, C = TT.cases.case1;
    for (let n = 0; n < 20000; n++) {
      await sleep(0);
      if (document.querySelector('#screen.ending')) return 'ending';
      const ch = document.querySelector('#overlay [data-ch]');
      if (ch) {
        const next = ch.querySelector('[data-next]');
        if (next) { next.click(); continue; }
        const tiles = [...ch.querySelectorAll('.arr-pool [data-ord]')];
        const input = ch.querySelector('input[data-answer]:not(:disabled)');
        if (ch.classList.contains('ch-write') && input && !tiles.length && stop === 'write') return 'write';
        if (ch.querySelector('.pick')) { ch.querySelectorAll('.pick[data-ok]').forEach(b => b.click()); ch.querySelector('[data-check]').click(); continue; }
        const opt = [...ch.querySelectorAll('.opt[data-ok]')].find(b => !b.disabled);
        if (opt) { opt.click(); continue; }
        if (tiles.length) { tiles.sort((a, b) => a.dataset.ord - b.dataset.ord)[0].click(); continue; }
        const check = ch.querySelector('[data-check]');
        if (input) { input.value = input.dataset.answer; check.click(); continue; }
        if (check && !check.disabled) { check.click(); continue; }
        continue;   // waiting (for example for the AI)
      }
      const S = T.state();
      if (stop === 'midbeat' && S.cur && S.cur.thing[0] !== '@' && S.cur.i >= 2 && document.querySelector('#overlay .dlg-text')) return 'midbeat';
      const next = document.querySelector('#overlay [data-next]');
      if (next) { next.click(); continue; }
      const beat = document.querySelector('#overlay [data-beat]');
      if (beat) { beat.click(); continue; }
      if (T.busy()) continue;
      const id = Object.keys(C.things).find(t => TT.state.check(S, C.things[t].when) && TT.state.beatsFor(S, C, t).length);
      if (!id) return 'stuck';
      if (stop === 'idle') return 'idle';
      T.use(id);
    }
    return 'timeout';
  };
}

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  let shot = 0;
  const watch = page => {
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', e => errors.push('PAGE ERROR: ' + e.message));
  };
  const snap = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, String(++shot).padStart(2, '0') + '-' + name + '.png') }); };
  const state = page => page.evaluate(() => JSON.parse(JSON.stringify(TT.game.test.state())));
  const step = name => console.log('  ✓ ' + name);

  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, acceptDownloads: true });
  await ctx.addInitScript(autoplayer);
  const page = await ctx.newPage();
  watch(page);

  // A stand-in for the Gemini service. `ai.mode` decides how it answers; every request is recorded.
  const ai = { mode: 'ok', calls: [] };
  await page.route('https://generativelanguage.googleapis.com/**', async route => {
    const req = route.request();
    ai.calls.push({ url: req.url(), key: req.headers()['x-goog-api-key'], body: req.postData() || '' });
    const cors = { 'access-control-allow-origin': '*' };
    if (ai.mode === 'offline') return route.abort('internetdisconnected');
    if (ai.mode === '403') return route.fulfill({ status: 403, headers: cors, contentType: 'application/json', body: '{"error":{"message":"API key not valid"}}' });
    if (req.url().includes('/models?')) {
      const m = n => ({ name: 'models/' + n, supportedGenerationMethods: ['generateContent'] });
      return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify({ models: [m('gemini-2.0-flash'), m('gemini-2.5-flash'), m('gemini-2.5-flash-lite'), m('gemini-2.5-flash-preview-tts')] }) });
    }
    const reply = ai.mode === 'no' ? { ok: false, corrected: 'Do you like sports?', note: 'Câu này còn thiếu động từ.' } : { ok: true, corrected: '', note: 'Câu của bạn đúng ngữ pháp và đúng ý.' };
    return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(reply) }] } }] }) });
  });

  // ---- 1. the title screen, settings and the AI key ------------------------------------------------
  await page.goto(URL);
  await page.waitForSelector('#new-profile');
  assert.strictEqual(await page.locator('#no-storage').count(), 0);
  await snap(page, 'title');
  await page.click('#open-settings');
  await page.fill('#api-key', KEY);
  await page.click('#ai-test');
  await page.waitForSelector('#ai-status.good');
  assert.match(await page.textContent('#ai-status'), /gemini-2\.5-flash$/);
  await snap(page, 'settings');
  await page.click('#settings-close');
  step('title screen opens from file:// and the AI key test picks gemini-2.5-flash');

  // ---- 2. a new detective ------------------------------------------------------------------------
  await page.click('#new-profile');
  await page.fill('#profile-name', NAME);
  await page.click('[data-avatar="girl"]');
  await page.click('#profile-ok');
  await page.waitForSelector('#case-open');
  await snap(page, 'cases');
  await page.click('#case-open');
  await page.waitForSelector('.chapter-card');
  await snap(page, 'chapter-card');
  step('profile created, case opened, chapter card shown');

  // ---- 3. a wrong answer explains itself and pays less ------------------------------------------
  await page.waitForFunction(() => window.__auto);
  for (let i = 0; i < 40 && !(await page.locator('[data-ch="c1_missing"]').count()); i++) await page.click('#overlay [data-next]');
  await page.click('[data-ch="c1_missing"] .opt:not([data-ok])');
  assert.ok((await page.textContent('.ch-fb.bad')).length > 20, 'a wrong answer shows an explanation');
  assert.match(await page.textContent('.ch-stars'), /\+6/);
  await snap(page, 'wrong-answer');
  await page.reload();                                      // closing the game must not wipe the wrong answer
  await page.waitForSelector('[data-play]');
  await page.click('[data-play]');
  await page.click('#case-open');
  await page.click('#continue');
  await page.waitForSelector('[data-ch="c1_missing"]');
  assert.match(await page.textContent('.ch-stars'), /\+6/, 'after a reload the challenge still pays 6');
  await page.click('[data-ch="c1_missing"] [data-notebook]');   // the notebook opens on top of a challenge
  await page.waitForSelector('.notebook');
  assert.strictEqual(await page.locator('[data-ch="c1_missing"]').count(), 1, 'the challenge stays underneath');
  await page.click('.notebook [data-close]');
  assert.strictEqual(await page.locator('.notebook').count(), 0);
  await page.click('[data-ch="c1_missing"] .opt[data-ok]');
  await page.click('[data-ch="c1_missing"] [data-next]');
  assert.strictEqual((await state(page)).stars, 6);
  step('wrong answer: explanation shown, 6 stars instead of 10, also after a reload; notebook opens over a challenge');

  // ---- 4. real keys: walk through a door, talk with E, notebook, hint -----------------------------
  assert.strictEqual(await page.evaluate(() => window.__auto('idle')), 'idle');
  await snap(page, 'classroom');
  const pos = () => page.evaluate(() => TT.game.test.pos());

  // the mouse: pointing at a person from far away only says "come closer"; next to her it starts the talk
  const canvas = await page.locator('#world').boundingBox();
  const mai = await page.evaluate(() => TT.cases.case1.things.mai);
  const clickMai = () => page.mouse.click(canvas.x + mai.x * 64, canvas.y + mai.y * 64 - 50);
  await page.evaluate(() => TT.game.test.warp('class6a', 3, 6));
  await clickMai();
  await page.waitForSelector('.toast:has-text("lại gần")');
  assert.strictEqual(await page.locator('#overlay .dialogue').count(), 0);
  await page.evaluate(m => TT.game.test.warp('class6a', m.x, m.y + 0.9), mai);
  await clickMai();
  await page.waitForSelector('#overlay .dialogue');
  assert.match(await page.textContent('#overlay .dlg-name'), /Ms\. Mai/);
  assert.strictEqual(await page.locator('#overlay .dialogue [data-notebook]').count(), 1, 'the notebook button is in the close-up');
  assert.strictEqual(await page.evaluate(() => window.__auto('idle')), 'idle');
  step('a mouse click on a person starts the conversation when the detective stands next to them');

  // a listening question with the sound switched off shows the sentence instead of a dead button
  const listenQ = () => page.evaluate(() => { TT.ui.challenge.run({ id: 'zz_listen', type: 'mcq', listen: 'The trophy is missing.', q: 'Bạn nghe thấy câu nào?', opts: [{ t: 'The trophy is missing.', ok: true }, { t: 'The trophy is here.', why: 'Không phải câu này.' }] }); });
  await page.evaluate(() => { window.__canSpeak = TT.audio.canSpeak; TT.audio.canSpeak = () => true; TT.audio.setMute(true); });
  await listenQ();
  assert.match(await page.textContent('[data-ch="zz_listen"] .listen-text'), /The trophy is missing/);
  await page.click('[data-ch="zz_listen"] .opt[data-ok]');
  await page.click('[data-ch="zz_listen"] [data-next]');
  await page.evaluate(() => TT.audio.setMute(false));
  await listenQ();
  assert.strictEqual(await page.locator('[data-ch="zz_listen"] .listen-text:not(.hidden)').count(), 0, 'with sound on the sentence is hidden');
  await page.click('[data-ch="zz_listen"] [data-show-text]');
  assert.match(await page.textContent('[data-ch="zz_listen"] .listen-text:not(.hidden)'), /The trophy is missing/);
  await page.click('[data-ch="zz_listen"] .opt[data-ok]');
  await page.click('[data-ch="zz_listen"] [data-next]');
  await page.evaluate(() => { TT.audio.canSpeak = window.__canSpeak; });
  step('listening questions show their sentence when the sound is off, or when asked');
  await page.evaluate(() => { const s = TT.cases.case1.start; TT.game.test.warp(s.room, s.x, s.y); });
  await page.keyboard.down('ArrowLeft');
  await page.waitForFunction(() => TT.game.test.pos().x <= 3.6);
  await page.keyboard.up('ArrowLeft');
  await page.keyboard.down('s');
  await page.waitForFunction(() => TT.game.test.pos().room === 'corridor');
  await page.keyboard.up('s');
  assert.strictEqual((await pos()).room, 'corridor');
  assert.match(await page.textContent('#hud-room'), /Corridor/);
  await snap(page, 'corridor');
  step('walked with the keyboard from the classroom into the corridor');

  await page.evaluate(() => TT.game.test.warp('corridor', 9, 3));   // open floor, nothing to slide along
  const from = await pos();                                 // two keys held together: a true diagonal
  await page.keyboard.down('ArrowRight'); await page.keyboard.down('ArrowDown');
  await page.waitForFunction(p => { const q = TT.game.test.pos(); return q.x > p.x + 0.8 && q.y > p.y + 0.8; }, from);
  await page.keyboard.up('ArrowRight'); await page.keyboard.up('ArrowDown');
  await page.waitForTimeout(250);
  const to = await pos();
  assert.strictEqual(to.dir, 'down-right', 'the detective keeps facing the way he walked');
  assert.ok(Math.abs((to.x - from.x) - (to.y - from.y)) < 0.25, 'diagonal steps are equal on both axes');
  await snap(page, 'diagonal');
  step('two arrow keys together walk diagonally and the detective faces that way');

  // A Vietnamese typing tool turns the letter W into "ư": the key itself (its code) still walks.
  const key = (type, k, code) => page.evaluate(a => document.dispatchEvent(new KeyboardEvent(a[0], { key: a[1], code: a[2], bubbles: true, cancelable: true })), [type, k, code]);
  const y0 = (await pos()).y;
  await key('keydown', 'ư', 'KeyW');
  await page.waitForFunction(y => TT.game.test.pos().y < y - 0.3, y0);
  await key('keyup', 'ư', 'KeyW');
  await page.waitForTimeout(150);
  const y1 = (await pos()).y;
  await page.waitForTimeout(150);
  assert.strictEqual((await pos()).y, y1, 'letting the key go stops the detective');
  await key('keydown', 'ư', '');                             // no code at all: say what to do
  await page.waitForSelector('.toast:has-text("Unikey")');
  step('W A S D still work when a Vietnamese typing tool changes the letters; otherwise the game says so');
  await page.waitForFunction(() => !document.querySelector('.toast'));

  await page.keyboard.press('n');
  await page.waitForSelector('.notebook');
  for (const tab of ['people', 'words', 'lessons', 'recap', 'clues']) await page.click('[data-tab="' + tab + '"]');
  await page.click('[data-tab="words"]');
  await snap(page, 'notebook-words');
  await page.keyboard.press('Escape');
  assert.strictEqual(await page.locator('.notebook').count(), 0);

  const preHint = (await state(page)).stars;
  await page.keyboard.press('h');
  await page.click('#overlay .card .btn.primary');
  await page.waitForSelector('.hint-card');
  assert.strictEqual((await state(page)).stars, preHint - 5, 'the first hint costs 5 stars');
  await page.click('#overlay [data-next]');
  step('notebook opens with N, a hint costs stars');

  await page.evaluate(() => { const t = TT.cases.case1.things.long1; TT.game.test.warp(t.room, t.x, t.y + 0.9); });
  assert.strictEqual(await page.evaluate(() => TT.game.test.near()), 'long1');
  await page.keyboard.press('e');
  await page.waitForSelector('#overlay .dialogue');
  await snap(page, 'dialogue');
  step('E starts a conversation with the person next to the detective');

  // ---- 5. close the game in the middle of a conversation ------------------------------------------
  assert.strictEqual(await page.evaluate(() => window.__auto('midbeat')), 'midbeat');
  const before = await state(page), lineBefore = await page.textContent('#overlay .dlg-text');
  await page.reload();
  await page.waitForSelector('[data-play]');
  await snap(page, 'title-with-profile');
  await page.click('[data-play]');
  await page.click('#case-open');
  await page.waitForSelector('#continue');
  assert.match(await page.textContent('.welcome-body'), /Tóm tắt/);
  await snap(page, 'welcome-back');
  await page.click('#continue');
  await page.waitForSelector('#overlay .dlg-text');
  const after = await state(page);
  assert.deepStrictEqual(after.cur, before.cur, 'back on the same step');
  assert.strictEqual(await page.textContent('#overlay .dlg-text'), lineBefore);
  assert.strictEqual(after.stars, before.stars);
  assert.deepStrictEqual(after.chDone, before.chDone);
  assert.deepStrictEqual(after.clues, before.clues);
  step('reload mid-conversation: recap shown, same line, nothing counted twice');

  // ---- 6. play to the end; the five free-writing tasks exercise the grading paths --------------
  const writes = [];
  const fb = kind => page.waitForSelector('.ch-write .ch-fb.' + kind);
  for (;;) {
    const why = await page.evaluate(() => window.__auto('write'));
    if (why === 'ending') break;
    assert.strictEqual(why, 'write', 'the game must not get stuck (got: ' + why + ')');
    const k = writes.length;
    const id = await page.getAttribute('.ch-write', 'data-ch'), model = await page.getAttribute('.ch-write input', 'data-answer');
    const type = async text => { await page.fill('.ch-write input', text); await page.keyboard.press('Enter'); };
    const calls = ai.calls.length;
    if (k === 0) {            // AI says the sentence is right
      ai.mode = 'ok';
      await type('This is my own sentence.');
      await fb('good');
      await snap(page, 'write-ai-ok');
      assert.strictEqual(ai.calls.length, calls + 1);
      const call = ai.calls[calls];
      assert.strictEqual(call.key, KEY);
      assert.ok(call.body.includes('This is my own sentence.'));
      assert.ok(!call.body.includes(NAME), 'the player name is never sent');
      assert.ok(!call.url.includes(KEY), 'the key is not put in the address');
    } else if (k === 1) {     // AI says it is wrong; the player then writes the model sentence
      ai.mode = 'no';
      await type('I sport like you');
      await fb('bad');
      assert.match(await page.textContent('.ch-write .ch-fb'), /thiếu động từ/);
      assert.match(await page.textContent('.ch-write .ch-fb'), /Do you like sports\?/, 'the corrected sentence from the AI is shown');
      await snap(page, 'write-ai-wrong');
      await type(model);
      await fb('good');
      assert.strictEqual(ai.calls.length, calls + 1, 'a known answer is graded on the computer');
    } else if (k === 2) {     // the key is refused: fall back to word tiles, not counted as wrong
      ai.mode = '403';
      await type('Something else entirely.');
      await fb('warn');
      await page.waitForSelector('.ch-write .arr-pool [data-ord]');
      await snap(page, 'write-fallback');
    } else if (k === 3) {     // no connection: same fallback
      ai.mode = 'offline';
      await type('Another sentence.');
      await fb('warn');
      await page.waitForSelector('.ch-write .arr-pool [data-ord]');
    } else {                  // Vietnamese typing mode left on: a warning, not a wrong answer
      await type('Tôi là thám tử');
      await fb('warn');
      assert.strictEqual(ai.calls.length, calls, 'garbled typing is not sent to the AI');
      await type(model);
      await fb('good');
    }
    const then = await page.evaluate(() => window.__auto('idle'));
    if (then === 'stuck') { const s = await state(page); console.log('STUCK after', id, 'k=' + k, JSON.stringify({ ch: s.chapter, cur: s.cur, goals: await page.evaluate(() => TT.state.goals(TT.game.test.state(), TT.cases.case1)) }), await page.evaluate(() => document.querySelector('#overlay').innerHTML.slice(0, 600))); }
    assert.notStrictEqual(then, 'stuck');
    const s = await state(page);
    assert.ok(s.chDone[id], id + ' is done');
    writes.push(id);
  }
  assert.strictEqual(writes.length, 5);
  step('five writing tasks: AI right, AI wrong, key refused, offline, Vietnamese typing');

  await page.waitForSelector('#rank-title');
  await snap(page, 'ending');
  const end = await state(page);
  const total = await page.evaluate(() => TT.state.challenges(TT.cases.case1).length);
  assert.strictEqual(end.finished, true);
  assert.strictEqual(end.chapter, 5);
  assert.strictEqual(end.tries, total, 'every challenge was played exactly once');
  assert.strictEqual(end.firstTry, total - 2);
  assert.strictEqual(end.stars, total * 10 - 4 - 4 - 5, 'two answers cost 4 stars each, the hint 5');
  assert.strictEqual(end.clues.length, 13);
  assert.strictEqual(end.cur, null);
  step('case finished: ' + end.stars + ' stars, ' + total + ' challenges, rank “' + (await page.textContent('#rank-title')) + '”');

  // ---- 7. export, wipe, import -------------------------------------------------------------------
  await page.click('#end-home');
  await page.waitForSelector('[data-export]');
  assert.match(await page.textContent('.profile-info'), /Đã phá án/);
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('[data-export]')]);
  const saveFile = path.join(tmp, 'save.json');
  await download.saveAs(saveFile);
  const saved = fs.readFileSync(saveFile, 'utf8');
  assert.strictEqual(JSON.parse(saved).app, 'tham-tu-tieng-anh');
  assert.ok(!saved.includes(KEY), 'the AI key is never written into a save file');
  await page.evaluate(() => localStorage.setItem('tt_save_v1', '{"v":1,"profiles":[{"id":"p1","na'));   // cut off half-way
  await page.reload();
  await page.waitForSelector('#new-profile');
  assert.strictEqual(await page.locator('.profile').count(), 0);
  assert.match(await page.textContent('#bad-save'), /hỏng/, 'unreadable saved data is announced');
  assert.ok((await page.evaluate(() => localStorage.getItem('tt_save_v1_bad'))).startsWith('{"v":1'), 'and kept aside');

  const garbage = path.join(tmp, 'garbage.json'), damaged = path.join(tmp, 'damaged.json');
  fs.writeFileSync(garbage, 'this is not a save file');
  fs.writeFileSync(damaged, JSON.stringify({ app: 'tham-tu-tieng-anh', v: 1, profile: { id: 'px', name: 'Hỏng', avatar: 'boy', cases: { case1: 'junk', case9: null, case2: { v: 1 } } } }));
  await page.setInputFiles('#import-file', garbage);
  await page.waitForSelector('.toast.bad');
  assert.strictEqual(await page.locator('.profile').count(), 0);
  await page.setInputFiles('#import-file', saveFile);
  await page.waitForSelector('.profile');
  assert.match(await page.textContent('.profile-info'), /Đã phá án/);
  await page.evaluate(() => { const db = JSON.parse(localStorage.getItem('tt_save_v1')); db.profiles[0].name = 'Mới hơn'; localStorage.setItem('tt_save_v1', JSON.stringify(db)); });
  await page.reload();
  await page.waitForSelector('.profile');
  await page.setInputFiles('#import-file', saveFile);        // same detective again: ask before replacing
  await page.waitForSelector('#overlay .card');
  assert.match(await page.textContent('#overlay .card'), /Mới hơn/);
  await page.click('#overlay .card .btn.ghost');
  assert.match(await page.textContent('.profile-info'), /Mới hơn/, '“no” keeps the profile on this computer');
  await page.setInputFiles('#import-file', saveFile);
  await page.click('#overlay .card .btn.primary');
  await page.waitForFunction(n => document.querySelector('.profile-info b').textContent === n, NAME);
  await page.setInputFiles('#import-file', damaged);
  await page.waitForFunction(() => document.querySelectorAll('.profile').length === 2);
  await page.click('[data-profile="px"] [data-play]');
  await page.click('#case-open');
  await page.waitForSelector('.chapter-card');   // the damaged case simply starts again
  step('export → damaged storage is announced → import restores progress, asks before replacing; a broken file is refused');
  await ctx.close();

  // ---- 8. storage blocked, and a big screen ------------------------------------------------------
  const ctx2 = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  await ctx2.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }); });
  await ctx2.addInitScript(autoplayer);
  const page2 = await ctx2.newPage();
  watch(page2);
  await page2.goto(URL);
  await page2.waitForSelector('#no-storage');
  await page2.click('#new-profile');
  await page2.fill('#profile-name', 'Bình');
  await page2.keyboard.press('Enter');
  await page2.click('#case-open');
  await page2.waitForSelector('.chapter-card');
  const box = await page2.locator('#stage').boundingBox();
  assert.ok(Math.abs(box.width - 1920) < 2 && Math.abs(box.height - 1080) < 2, 'the stage fills a 1920×1080 screen');
  assert.strictEqual(await page2.evaluate(() => window.__auto('idle')), 'idle');
  await snap(page2, 'big-screen');
  step('with storage blocked the game warns and still plays; the stage scales to 1920×1080');
  await ctx2.close();

  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  // The browser itself logs the two AI calls this test makes fail on purpose (403 and offline).
  const expected = errors.filter(e => e.startsWith('Failed to load resource'));
  assert.strictEqual(expected.length, 2);
  assert.deepStrictEqual(errors.filter(e => !expected.includes(e)), [], 'no errors in the browser console');
  console.log('E2E OK');
})().catch(e => { console.error(e); process.exit(1); });
