// Plays one case from start to end in a real browser, answering everything right, and saves screenshots
// of its film, each of its rooms in every chapter and its ending. For writing a new case before it is added to index.html.
// Run:  node tools/choi-thu.js <case id> [folder for screenshots]
// It prints the errors of the page (none expected), the stars, and "OK" when the case could be finished.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

const id = process.argv[2];
const shots = process.argv[3] || path.join(require('node:os').tmpdir(), 'choi-thu-' + id);
if (!id) { console.error('usage: node tools/choi-thu.js <case id> [folder]'); process.exit(2); }
const root = path.resolve(__dirname, '..');
fs.mkdirSync(shots, { recursive: true });

// A copy of index.html that also loads this case, if index.html does not yet. It lives next to
// index.html (the game's files are found from there) and is removed at the end.
let page_ = path.join(root, 'index.html'), temp = null;
const html = fs.readFileSync(page_, 'utf8');
if (!html.includes('cases/' + id + '/data.js')) {
  const lines = ['data', 'story', 'art'].map(f => '<script src="cases/' + id + '/' + f + '.js"></script>').join('\n');
  temp = path.join(root, '.choi-thu-' + id + '.html');
  fs.writeFileSync(temp, html.replace('<script src="js/art/pics.js"></script>', lines + '\n<script src="js/art/pics.js"></script>'));
  page_ = temp;
}
// The copy goes however the run ends: finished, failed, the browser not starting, or Ctrl+C.
const removeTemp = () => { if (temp) { try { fs.unlinkSync(temp); } catch (e) { /* already gone */ } temp = null; } };
process.on('exit', removeTemp);
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => process.exit(130));

function autoplayer() {
  window.__auto = async function (stop) {
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const T = TT.game.test;
    for (let n = 0; n < 20000; n++) {
      await sleep(0);
      if (document.querySelector('#screen.ending')) return 'ending';
      const ch = document.querySelector('#overlay [data-ch]');
      if (ch) {
        const next = ch.querySelector('[data-next]');
        if (next) { next.click(); continue; }
        const tiles = [...ch.querySelectorAll('.arr-pool [data-ord]')];
        const input = ch.querySelector('input[data-answer]:not(:disabled)');
        if (ch.querySelector('.pick')) { ch.querySelectorAll('.pick[data-ok]').forEach(b => b.click()); ch.querySelector('[data-check]').click(); continue; }
        const opt = [...ch.querySelectorAll('.opt[data-ok]')].find(b => !b.disabled);
        if (opt) { opt.click(); continue; }
        if (tiles.length) { tiles.sort((a, b) => a.dataset.ord - b.dataset.ord)[0].click(); continue; }
        const check = ch.querySelector('[data-check]');
        if (input) { input.value = input.dataset.answer; check.click(); continue; }
        if (check && !check.disabled) { check.click(); continue; }
        continue;
      }
      const S = T.state(), C = TT.cases[S.caseId];
      const next = document.querySelector('#overlay [data-next]');
      if (next) { next.click(); continue; }
      const beat = document.querySelector('#overlay [data-beat]');
      if (beat) { beat.click(); continue; }
      if (T.busy()) continue;
      const t = Object.keys(C.things).find(k => TT.state.check(S, C.things[k].when) && TT.state.beatsFor(S, C, k).length);
      if (!t) return 'stuck';
      if (stop === 'idle') return 'idle';
      if (typeof stop === 'number' && S.chapter >= stop) return 'chapter';
      T.use(t);
    }
    return 'timeout';
  };
}

(async () => {
  const errors = [];
  let ok = false, browser = null;
  try {
    browser = await chromium.launch();
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    await ctx.addInitScript(autoplayer);
    const page = await ctx.newPage();
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', e => errors.push('PAGE ERROR: ' + e.message));
    await page.goto('file://' + page_);
    await page.waitForSelector('#new-profile');
    await page.click('#new-profile');
    await page.fill('#profile-name', 'Thu');
    await page.click('[data-avatar="girl"]');
    await page.click('#profile-ok');
    await page.waitForSelector('#city-map');
    // every case that must be solved first counts as solved
    const place = await page.evaluate(id => {
      const C = TT.cases[id], p = TT.store.profiles()[0];
      for (const X of Object.values(TT.cases)) if (X.id !== id && (X.order < C.order && !X.side || (C.after || []).includes(X.id))) TT.store.solve(p.id, X.id);
      return C.place;
    }, id);
    await page.reload();
    await page.click('[data-play]');
    await page.waitForSelector('#city-map');
    await page.evaluate(() => TT.ui.city.test.hurry(8));
    await page.click('#city-list'); await page.click('[data-go="' + place + '"]');
    await page.waitForSelector('[data-open="' + id + '"]', { timeout: 20000 });
    await page.screenshot({ path: path.join(shots, '0-ban-do.png') });
    await page.click('[data-open="' + id + '"]');
    await page.waitForTimeout(200);
    if (await page.locator('#opening').count()) {
      await page.evaluate(() => TT.ui.opening.test.speed(3));
      await page.waitForTimeout(2500);
      await page.screenshot({ path: path.join(shots, '1-phim.png') });
      await page.click('#opening-skip');
    }
    await page.waitForSelector('.chapter-card', { timeout: 10000 }).catch(() => {});
    const first = await page.evaluate(() => window.__auto('idle'));
    const rooms = await page.evaluate(id => Object.keys(TT.cases[id].rooms), id);
    // every room at the start of every chapter, so people who come only later are seen too
    let n = 2, end = first, ch = 1;
    while (end !== 'ending' && end !== 'stuck' && end !== 'timeout') {
      for (const r of rooms) {
        await page.evaluate(r => TT.game.test.warp(r, 10, 4.5), r);
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(shots, (n++) + '-chuong' + ch + '-phong-' + r + '.png') });
      }
      ch = await page.evaluate(() => TT.game.test.state().chapter) + 1;
      end = await page.evaluate(c => window.__auto(c), ch);
      if (end === 'chapter') await page.waitForTimeout(300);
    }
    console.log('start:', first, ' end:', end);
    if (end === 'ending') {
      await page.screenshot({ path: path.join(shots, (n++) + '-ket.png') });
      const S = await page.evaluate(() => JSON.parse(JSON.stringify(TT.game.test.state())));
      const total = await page.evaluate(id => TT.state.challenges(TT.cases[id]).length, id);
      console.log('stars:', S.stars, '/', total * 10, ' clues:', S.clues.length, ' chapter:', S.chapter);
      ok = S.stars === total * 10;
    } else {
      const S = await page.evaluate(() => JSON.parse(JSON.stringify(TT.game.test.state())));
      console.log('STUCK in chapter', S.chapter, JSON.stringify(await page.evaluate(id => TT.state.goals(TT.game.test.state(), TT.cases[id]), id)));
      console.log((await page.evaluate(() => (document.querySelector('#overlay') || {}).innerText || '')).slice(0, 500));
    }
  } catch (e) {
    errors.push('TEST: ' + e.message);
  } finally {
    if (browser) await browser.close().catch(() => {});
    removeTemp();
  }
  console.log('errors', JSON.stringify(errors));
  console.log('screenshots in', shots);
  console.log(ok && !errors.length ? 'OK' : 'NOT OK');
  process.exit(ok && !errors.length ? 0 : 1);
})();
