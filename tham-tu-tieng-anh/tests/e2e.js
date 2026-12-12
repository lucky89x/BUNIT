// End-to-end check in a real browser, opened the way a player opens the game: index.html over file://.
// Run: npm run e2e      (set SHOTS=<folder> to also save screenshots)
const { chromium } = require('playwright');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
const SHOTS = process.env.SHOTS || null;
const NAME = 'Zorba';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tt-e2e-'));

// Runs inside the page: answers and clicks through the game until `stop` (tests/autoplay.js).
const { autoplayer } = require('./autoplay');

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
  // On the city map: walk to a place and take one of its cases.
  // The town is big, so a place is picked from the list of places; the test detective walks fast.
  const walk = async (pg, place) => { await pg.click('#city-list'); await pg.click('[data-go="' + place + '"]'); };
  const enter = async (pg, caseId, place) => {
    await pg.waitForSelector('#city-map');
    await pg.evaluate(() => TT.ui.city.test.hurry(8));
    await walk(pg, place || 'school');
    await pg.waitForSelector('[data-open="' + caseId + '"]', { timeout: 15000 });
    await pg.click('[data-open="' + caseId + '"]');
    await skipFilm(pg);
  };
  // A new case begins with its film; the tests watch it once (section 2b) and skip it everywhere else.
  const skipFilm = async pg => {
    await pg.waitForTimeout(150);
    if (await pg.locator('#opening').count()) await pg.click('#opening-skip');
  };

  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, acceptDownloads: true });
  await ctx.addInitScript(autoplayer);
  const page = await ctx.newPage();
  watch(page);

  // The game must never go online: every request that is not one of its own files is recorded.
  const online = [];
  page.on('request', r => { if (!r.url().startsWith('file:') && !r.url().startsWith('blob:') && !r.url().startsWith('data:')) online.push(r.url()); });

  // ---- 1. the title screen and settings -----------------------------------------------------------
  await page.goto(URL);
  await page.waitForSelector('#new-profile');
  assert.strictEqual(await page.locator('#no-storage').count(), 0);
  assert.strictEqual(await page.isVisible('#can-giai-nen'), false, 'the game is unpacked: no note about unzipping');
  {
    // index.html opened on its own, straight from the zip, without its folders: a note says to unzip first
    const alone = path.join(tmp, 'mo-thang');
    fs.mkdirSync(alone, { recursive: true });
    fs.copyFileSync(path.join(__dirname, '..', 'index.html'), path.join(alone, 'index.html'));
    const p2 = await browser.newPage();
    await p2.goto('file://' + path.join(alone, 'index.html'));
    assert.strictEqual(await p2.isVisible('#can-giai-nen'), true);
    assert.match(await p2.textContent('#can-giai-nen'), /giải nén/);
    await p2.close();
  }
  await snap(page, 'title');
  assert.strictEqual(await page.evaluate(() => TT.audio.playing()), false, 'no music before the first click');
  await page.click('#open-settings');
  await page.waitForSelector('#mute');
  assert.strictEqual(await page.evaluate(() => TT.audio.playing()), true, 'the tune starts with the first click');
  await page.uncheck('#music');
  assert.strictEqual(await page.evaluate(() => TT.audio.playing()), false, 'and stops when switched off');
  await page.check('#music');
  await page.check('#mute');
  assert.strictEqual(await page.evaluate(() => TT.audio.playing()), false, 'sound off silences the tune too');
  await page.uncheck('#mute');
  assert.strictEqual(await page.evaluate(() => TT.audio.playing()), true);
  assert.strictEqual(await page.locator('.settings input[type="password"], .settings input[type="text"]').count(), 0, 'nothing to type in settings: no key, no account');
  await snap(page, 'settings');
  await page.click('#settings-close');
  step('title screen opens from file://; settings ask for no key; the tune starts on the first click and can be switched off');

  // ---- 2. a new detective ------------------------------------------------------------------------
  await page.click('#new-profile');
  await page.fill('#profile-name', NAME);
  await page.click('[data-avatar="girl"]');
  await page.click('#profile-ok');
  await page.waitForSelector('#city-map');
  await page.waitForFunction(() => window.__auto);
  const city = (fn, arg) => page.evaluate(([f, a]) => TT.ui.city.test[f](a), [fn, arg]);
  const placeState = id => city('state', id);
  assert.deepStrictEqual([await placeState('school'), await placeState('cinema'), await placeState('stadium'), await placeState('home')], ['new', 'locked', 'none', 'own']);
  await page.waitForFunction(() => TT.ui.city.test.pictures() === Object.keys(TT.cityArt).length, null, { timeout: 10000 });   // every picture of the town is in the folder
  assert.ok(await city('screenOf', 'home'), 'the map opens on the detective’s home');
  assert.strictEqual(await city('screenOf', 'school'), null, 'the town is much bigger than the screen');
  assert.ok(await page.evaluate(() => /OpenStreetMap/.test(TT.cityMap.source)), 'the map of the streets says where it comes from');
  assert.match(await page.textContent('#city-tip'), /Trường THCS Xứ Đông/, 'the map says where the new case is');
  assert.strictEqual(await page.evaluate(() => TT.ui.city.test.at()), 'home', 'a new detective starts at home');
  const cars = await page.evaluate(() => TT.ui.city.test.traffic());
  await page.waitForTimeout(400);
  assert.notDeepStrictEqual(await page.evaluate(() => TT.ui.city.test.traffic()), cars, 'the traffic moves');
  await snap(page, 'city');
  step('profile created; the city map opens with the detective at home, the school flashing a new case and traffic in the streets');

  // ---- 2b. the city: walking, a place with nothing yet, the first short case --------------------
  // up the path with the arrow key, then Enter goes in
  await page.keyboard.down('ArrowUp'); await page.waitForTimeout(500); await page.keyboard.up('ArrowUp');
  await page.waitForFunction(() => TT.ui.city.test.door() === 'home');
  assert.match(await page.textContent('#city-tip'), /đứng trước Nhà của em.*Enter/, 'at a door the game says how to go in');
  await page.keyboard.press('Enter');
  await page.waitForSelector('[data-panel="home"]');
  await page.keyboard.press('Escape');
  assert.strictEqual(await page.evaluate(() => TT.ui.city.test.at()), 'home');
  // right up the path to the house: the mouse still works there (the house, a place of the list)
  await page.keyboard.down('ArrowUp'); await page.waitForTimeout(2000); await page.keyboard.up('ArrowUp');
  assert.strictEqual(await city('door'), 'home');
  assert.ok(await page.evaluate(() => TT.city.walk(TT.ui.city.test.pos(), 'school')), 'a way from the top of the path');
  const homeAt = await city('screenOf', 'home');
  await page.mouse.click(homeAt.x, homeAt.y);
  await page.waitForSelector('[data-panel="home"]');
  await page.keyboard.press('Escape');
  // the map can be dragged to look around; the button brings it back to the detective
  const seen = await city('screenOf', 'home');
  await page.mouse.move(640, 420); await page.mouse.down(); await page.mouse.move(520, 380, { steps: 6 }); await page.mouse.up();
  const dragged = await city('screenOf', 'home');
  assert.ok(Math.abs(dragged.x - seen.x + 120) < 30 && Math.abs(dragged.y - seen.y + 40) < 20, 'dragging moves the map with the mouse');
  assert.strictEqual(await city('walking'), false, 'a drag is not a click');
  await page.click('#city-me');
  await page.waitForFunction(x => Math.abs(TT.ui.city.test.screenOf('home').x - x) < 4, seen.x);
  // the map can be brought nearer and farther; the choice is kept
  const z0 = await city('zoom');
  const onScreen = () => page.evaluate(() => Object.keys(TT.city.places).filter(id => TT.ui.city.test.screenOf(id)).length);
  const placesNear = await onScreen();
  await page.click('#city-zoom-out');
  assert.ok(await city('zoom') < z0, '− shows more of the town');
  let outs = 1;
  while (!(await page.isDisabled('#city-zoom-out'))) { await page.click('#city-zoom-out'); outs++; }
  assert.ok(outs >= 3, 'the whole town can be seen from far away');
  await page.waitForTimeout(100);
  assert.ok(await onScreen() > placesNear, 'from far away more places are on the screen');
  for (let i = 0; i < outs; i++) await page.click('#city-zoom-in');
  assert.strictEqual(await city('zoom'), z0);
  await page.mouse.move(640, 400); await page.mouse.wheel(0, -200);
  assert.ok(await city('zoom') > z0, 'the mouse wheel does the same');
  await page.mouse.wheel(0, 200);
  assert.strictEqual(await city('zoom'), z0);
  assert.strictEqual(await page.locator('#city-full').count(), 1);
  await page.click('#city-me');
  await page.waitForFunction(x => { const p = TT.ui.city.test.screenOf('home'); return p && Math.abs(p.x - x) < 4; }, seen.x);
  // a click on a building walks the detective there along the pavements
  // (the place on the screen, clear of the bars, that is the longest walk away; one step farther to see a few)
  await page.click('#city-zoom-out');
  await page.waitForTimeout(100);
  const far = await page.evaluate(() => {
    const T = TT.ui.city.test, len = w => w.reduce((s, p, i) => s + (i ? Math.hypot(p.x - w[i - 1].x, p.y - w[i - 1].y) : 0), 0);
    return Object.keys(TT.city.places).filter(id => { const p = T.screenOf(id); return id !== 'home' && p && p.x > 260 && p.x < 1080 && p.y > 110 && p.y < 560; })
      .sort((a, b) => len(TT.city.walk('home', b)) - len(TT.city.walk('home', a)))[0];
  });
  const there = await city('screenOf', far);
  await page.mouse.click(there.x, there.y);
  await page.waitForFunction(() => TT.ui.city.test.walking());
  const p0 = await city('pos');
  await page.waitForTimeout(300);
  const p1 = await city('pos');
  assert.ok(Math.hypot(p1.x - p0.x, p1.y - p0.y) > 1, 'a click on a place walks the detective along the streets');
  assert.strictEqual(await page.textContent('#city-tip'), 'Đang đi tới ' + (await page.evaluate(id => TT.city.places[id].nameVi, far)) + '…');
  // a card over the map (Settings) stops the detective until it is closed
  await page.click('#city-settings');
  await page.waitForSelector('#settings-close');
  const s0 = await city('pos');
  await page.waitForTimeout(400);
  assert.deepStrictEqual(await city('pos'), s0, 'the detective waits while Settings is open');
  await page.click('#settings-close');
  await page.waitForFunction(p => { const q = TT.ui.city.test.pos(); return q.x !== p.x || q.y !== p.y; }, s0);
  await page.click('#city-list');                            // changing one's mind half-way: the detective waits while the list is open
  await city('hurry', 8);
  await page.click('[data-go="market"]');
  await page.waitForSelector('[data-panel="market"]', { timeout: 15000 });
  assert.match(await page.textContent('[data-panel="market"] .place-en'), /Market.*\/ˈmɑːkɪt\//s, 'every place teaches its English name');
  assert.strictEqual(await page.evaluate(() => TT.ui.city.test.at()), 'market');
  assert.match(await page.textContent('[data-panel="market"]'), /🔒 Hãy phá vụ “The Red Pencil Case” \(Unit 1\) trước/, 'a case of a later unit waits for the first one');
  await snap(page, 'city-market');
  await page.keyboard.press('Escape');
  assert.strictEqual(await page.locator('[data-panel]').count(), 0, 'Esc goes back to the street');
  await page.reload();                                       // the detective is still where they stopped
  await page.click('[data-play]');
  await page.waitForSelector('#city-map');
  assert.strictEqual(await page.evaluate(() => TT.ui.city.test.at()), 'market');
  assert.ok(await city('screenOf', 'market'), 'and the map opens there');
  // the arrow keys walk the detective anywhere along the streets, not only to the places
  const k0 = await city('pos');
  await page.keyboard.down('ArrowDown'); await page.waitForTimeout(700); await page.keyboard.up('ArrowDown');
  await page.keyboard.down('ArrowRight'); await page.waitForTimeout(500); await page.keyboard.up('ArrowRight');
  await page.waitForTimeout(100);
  const k1 = await city('pos');
  assert.ok(Math.hypot(k1.x - k0.x, k1.y - k0.y) > 1, 'the arrow keys walk the detective (' + JSON.stringify([k0, k1]) + ')');
  assert.strictEqual(await page.evaluate(() => TT.ui.city.test.at()), null, 'out in the street, not in a place');
  assert.ok(await page.evaluate(p => TT.city.walkable(p.x, p.y), k1), 'always on a street or a pavement');
  // a click on a street a little way off walks the detective there
  const spot = await page.evaluate(() => {
    const T = TT.ui.city.test, me = T.pos();
    for (let r = 8; r < 40; r += 2) for (let a = 0; a < 16; a++) {
      const x = me.x + r * Math.cos(a / 8 * Math.PI), y = me.y + r * Math.sin(a / 8 * Math.PI);
      if (!TT.city.walkable(x, y) || TT.city.doorAt(x, y)) continue;
      const q = T.screenAt(x, y);
      if (q.x > 300 && q.x < 1000 && q.y > 150 && q.y < 540 && !Object.keys(TT.city.places).some(id => { const p = T.screenOf(id); return p && Math.hypot(p.x - q.x, p.y - q.y) < 90; })) return { x, y, sx: q.x, sy: q.y };
    }
    return null;
  });
  assert.ok(spot, 'a street near the detective');
  await page.mouse.click(spot.sx, spot.sy);
  await page.waitForFunction(() => !TT.ui.city.test.walking(), null, { timeout: 15000 });
  const k2 = await city('pos');
  assert.ok(Math.hypot(k2.x - spot.x, k2.y - spot.y) < 1.5, 'a click on a street walks the detective to that spot (' + JSON.stringify([spot, k2]) + ')');
  await page.reload();                                       // and the map opens where the detective stopped
  await page.click('[data-play]');
  await page.waitForSelector('#city-map');
  const k3 = await city('pos');
  assert.ok(Math.hypot(k3.x - k2.x, k3.y - k2.y) < 0.1, 'the detective is still where they stopped in the street');
  await city('hurry', 8);
  await walk(page, 'lakepark');                              // right across the town
  await page.waitForSelector('[data-panel="lakepark"]', { timeout: 20000 });
  await page.click('[data-close]');
  assert.ok(await city('screenOf', 'lakepark'), 'the map follows the detective');
  await snap(page, 'city-lake');
  // from far away, a click on the name board of a place walks there
  const zNow = await page.evaluate(() => [0.07, 0.12, 0.18, 0.25, 0.35, 0.5, 0.7, 1, 1.4, 2].indexOf(TT.ui.city.test.zoom()));
  await city('setZoom', 0);
  await page.waitForTimeout(100);
  const board = (await city('chips')).find(b => b.id !== 'lakepark' && b.y0 > 90 && b.y1 < 620 && b.x0 > 250 && b.x1 < 1090);
  assert.ok(board, 'the places have name boards on the whole-town view');
  await page.mouse.click((board.x0 + board.x1) / 2, (board.y0 + board.y1) / 2);
  assert.strictEqual(await page.textContent('#city-tip'), 'Đang đi tới ' + (await page.evaluate(id => TT.city.places[id].nameVi, board.id)) + '…', 'a click on the board');
  await page.waitForSelector('[data-panel="' + board.id + '"]', { timeout: 20000 });
  await page.click('[data-panel="' + board.id + '"] [data-close]');
  await walk(page, 'school');
  await page.waitForSelector('[data-panel="school"]', { timeout: 20000 });
  await city('setZoom', zNow);
  assert.strictEqual(await page.getAttribute('[data-case="pencil"]', 'data-status'), 'new');
  assert.strictEqual(await page.getAttribute('[data-case="trophy"]', 'data-status'), 'locked', 'the big case waits until a short one is solved');
  assert.strictEqual(await page.locator('[data-open="trophy"]').count(), 0);
  assert.strictEqual(await placeState('bakery'), 'locked', 'the bracelet case waits for the first case');
  await snap(page, 'city-school');
  await page.click('[data-open="pencil"]');
  // ---- 2b. the film before the case: the moment of the crime, the culprit a black figure ----
  await page.waitForSelector('#opening');
  assert.match(await page.textContent('#opening .op-tag'), /CẢNH MỞ ĐẦU/);
  assert.match(await page.textContent('#opening .op-when'), /Monday/);
  await page.evaluate(() => TT.ui.opening.test.speed(4));
  await page.waitForFunction(() => { const n = TT.ui.opening.test.now(); return n && n.frame && n.frame.actors.some(a => a.id === 'culprit' && !a.hidden); }, null, { timeout: 20000 });
  assert.strictEqual(await page.evaluate(() => TT.ui.opening.test.now().reveal), false, 'the culprit is a black figure');
  await page.waitForTimeout(400);
  await snap(page, 'opening-pencil');
  assert.ok((await page.textContent('#opening .op-en')).length > 3, 'a caption in English');
  // Only English is shown, like the talks: the Vietnamese comes when asked for.
  assert.ok(await page.locator('#opening .op-vi').isHidden(), 'the Vietnamese line waits for "Dịch"');
  await page.click('#opening-translate');
  assert.ok(await page.locator('#opening .op-vi').isVisible(), '"Dịch" shows the Vietnamese');
  assert.ok((await page.textContent('#opening .op-vi')).length > 3);
  await page.click('#opening-translate');
  assert.ok(await page.locator('#opening .op-vi').isHidden(), 'and hides it again');
  await page.waitForSelector('#opening-go', { state: 'visible', timeout: 30000 });
  await page.evaluate(() => TT.ui.opening.test.speed(1));
  await page.click('#opening-go');
  await page.waitForSelector('.chapter-card');
  assert.strictEqual(await page.locator('#opening').count(), 0);
  assert.strictEqual((await state(page)).flags.opening, true, 'the film is shown once');
  await snap(page, 'pencil-chapter');
  await page.waitForFunction(() => window.__auto);
  assert.strictEqual(await page.evaluate(() => window.__auto('idle')), 'idle');
  await snap(page, 'pencil-classroom');
  assert.strictEqual(await page.evaluate(() => window.__auto()), 'ending');
  await page.waitForSelector('#rank-title');
  const short = await state(page);
  const shortTotal = await page.evaluate(() => TT.state.challenges(TT.cases.pencil).length);
  assert.strictEqual(short.stars, shortTotal * 10, 'every answer right the first time');
  assert.strictEqual(short.clues.length, 4);
  await snap(page, 'pencil-ending');
  await page.click('#end-truth');                             // the same film again, now with the real culprit
  await page.waitForSelector('#opening.truth');
  await page.evaluate(() => TT.ui.opening.test.speed(4));
  await page.waitForFunction(() => { const n = TT.ui.opening.test.now(); return n && n.frame && n.frame.actors.some(a => a.id === 'culprit' && !a.hidden); }, null, { timeout: 20000 });
  assert.strictEqual(await page.evaluate(() => TT.ui.opening.test.now().reveal), true);
  await page.waitForTimeout(400);
  await snap(page, 'truth-pencil');
  await page.evaluate(() => TT.ui.opening.test.speed(1));
  await page.click('#opening-skip');
  await page.waitForSelector('#end-home');
  await page.click('#end-home');
  await page.waitForSelector('#city-map');
  assert.strictEqual(await page.textContent('#city-earned'), '⭐ ' + short.stars);
  assert.strictEqual(await page.textContent('#city-wallet'), '👛 ' + short.stars);
  assert.strictEqual(await page.textContent('#city-rank'), 'Thám tử nhí', 'stars on the record raise the rank in the city');
  assert.strictEqual(await placeState('school'), 'done', 'the big case (Unit 8) still waits: the cases go in the order of the units');
  assert.strictEqual(await placeState('bakery'), 'new', 'and so is the next case of the long story, at Lan’s bakery');
  assert.match(await page.textContent('#city-tip'), /Bảng điều tra/, 'the first case left notes on the board at home');
  await city('hurry', 8);
  await walk(page, 'school');
  await page.waitForSelector('[data-panel="school"]');
  assert.strictEqual(await page.getAttribute('[data-case="pencil"]', 'data-status'), 'done');
  // playing a solved case again: asked first, the purse stays, and the big case stays open
  await page.click('[data-replay="pencil"]');
  assert.match(await page.textContent('#overlay .card'), new RegExp(short.stars + ' ⭐'));
  await page.click('#overlay .card .btn.primary');
  await skipFilm(page);
  await page.waitForSelector('.chapter-card');
  assert.strictEqual(await page.evaluate(() => window.__auto('idle')), 'idle');
  await page.keyboard.press('Escape');                       // the film can be watched again from the menu
  await page.click('[data-menu="film"]');
  await page.waitForSelector('#opening');
  await page.click('#opening-skip');
  assert.strictEqual(await page.locator('#opening').count(), 0);
  assert.ok((await state(page)).stars > 0, 'the case counts its own stars again');
  assert.strictEqual((await page.evaluate(() => TT.store.profiles()[0])).wallet, short.stars, 'but the purse is paid only above the best score');
  await page.keyboard.press('Escape');
  await page.click('[data-menu="exit"]');
  await page.waitForSelector('#city-map');
  await city('hurry', 8);
  await walk(page, 'school');
  await page.waitForSelector('[data-panel="school"]');
  assert.strictEqual(await page.getAttribute('[data-case="pencil"]', 'data-status'), 'going');
  assert.strictEqual(await page.getAttribute('[data-case="trophy"]', 'data-status'), 'locked', 'Unit 8 waits for Unit 2');
  assert.match(await page.textContent('[data-case="trophy"]'), /Unit 2\) trước/);
  // here the test plays the Unit 8 case first: the cases of Units 2–7 are marked solved for a while, then given back
  await page.evaluate(() => { const p = TT.store.profiles()[0]; for (const C of Object.values(TT.cases)) if (!C.side && C.order > 1 && C.order < TT.cases.trophy.order) TT.store.solve(p.id, C.id); });
  await page.click('[data-close]');
  await walk(page, 'home');
  await walk(page, 'school');
  await page.waitForSelector('[data-panel="school"]');
  assert.strictEqual(await page.getAttribute('[data-case="trophy"]', 'data-status'), 'new');
  step('city: walks along the streets, remembers the place, the short case “The Red Pencil Case” is solved (' + short.stars + ' stars) and opens the big case; a replay does not pay twice');

  await page.evaluate(() => TT.store.setSetting('helpVi', true));   // "always show Vietnamese" in the settings
  await page.click('[data-open="trophy"]');
  await page.waitForSelector('#opening');
  await page.waitForFunction(() => document.querySelector('#opening .op-en').textContent.length > 3);
  assert.ok(await page.locator('#opening .op-vi').isVisible(), 'with Vietnamese help on, the film shows it at once');
  await page.evaluate(() => TT.store.setSetting('helpVi', false));
  await page.evaluate(() => TT.ui.opening.test.speed(3));
  await page.waitForFunction(() => { const n = TT.ui.opening.test.now(); return n && n.frame && n.frame.flash > 0; }, null, { timeout: 30000 });
  await snap(page, 'opening-trophy');
  await page.evaluate(() => TT.ui.opening.test.speed(1));
  await page.click('#opening-skip');
  await page.waitForSelector('.chapter-card');
  await snap(page, 'chapter-card');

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
  await enter(page, 'trophy');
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
  const mai = await page.evaluate(() => TT.cases.trophy.things.mai);
  const clickMai = () => page.mouse.click(canvas.x + mai.x * 64, canvas.y + mai.y * 64 - 50);
  // Every line read aloud is recorded, with the voice asked for (this browser may have no voice of its own).
  await page.evaluate(() => { window.__said = []; const speak = TT.audio.speak; TT.audio.speak = (text, who) => { window.__said.push({ text, who: who || null }); return speak(text, who); }; });
  await page.evaluate(() => TT.game.test.warp('class6a', 3, 6));
  await clickMai();                                         // far away: the detective walks up to her first
  await page.waitForSelector('#overlay .dialogue', { timeout: 8000 });
  assert.match(await page.textContent('#overlay .dlg-name'), /Ms\. Mai/);
  const near = await pos();
  assert.ok(Math.hypot(near.x - mai.x, near.y - mai.y) < 1.6, 'the detective walked up to Ms. Mai');
  assert.strictEqual(await page.locator('#overlay .dialogue [data-notebook]').count(), 1, 'the notebook button is in the close-up');
  await page.waitForFunction(() => window.__said.length > 0);
  const line = await page.textContent('#overlay .dlg-text'), heard = await page.evaluate(() => window.__said[window.__said.length - 1]);
  assert.strictEqual(heard.text, line, 'the line is read aloud by itself');
  assert.deepStrictEqual(heard.who, { sex: 'f', kid: false }, 'in a woman’s voice');
  assert.strictEqual(await page.evaluate(() => window.__auto('idle')), 'idle');
  step('a mouse click on a person far away walks the detective there and starts the conversation, read aloud in her voice');

  // a click on the floor walks there, round the furniture
  await page.evaluate(() => TT.game.test.warp('class6a', 3, 7));
  await page.mouse.click(canvas.x + 16 * 64, canvas.y + 7 * 64);
  await page.waitForFunction(() => { const p = TT.game.test.pos(); return Math.hypot(p.x - 16, p.y - 7) < 0.3 && !TT.game.test.walking(); }, null, { timeout: 8000 });
  await snap(page, 'click-walk');
  step('a click on the floor walks the detective to that spot');

  // help mode, for players who have not learnt the past yet: the Vietnamese is shown and past verbs carry their base verb
  await page.evaluate(() => { TT.store.setSetting('helpVi', true); TT.ui.dialogue.say(['say', 'long', 'I saw the trophy and I borrowed the key.', 'Bác đã thấy chiếc cúp và bác đã mượn chìa khoá.']); });
  assert.strictEqual(await page.locator('#overlay .dlg-vi:not(.hidden)').count(), 1, 'the Vietnamese shows by itself');
  assert.deepStrictEqual(await page.$$eval('#overlay .past-base', els => els.map(e => e.textContent)), ['(see)', '(borrow)']);
  await snap(page, 'help-mode');
  await page.click('#overlay [data-next]');
  await page.evaluate(() => TT.store.setSetting('helpVi', false));
  step('help mode shows the Vietnamese and the base verb beside each past verb');

  // choices that differ in one word have that word underlined; a sentence put in order is read aloud
  await page.evaluate(() => { TT.ui.challenge.run({ id: 'zz_be', type: 'mcq', q: 'Chọn câu đúng.', opts: [{ t: 'The trophy was in the cabinet.', ok: true }, { t: 'The trophy were in the cabinet.', why: '.' }, { t: 'The trophy are in the cabinet.', why: '.' }] }); });
  const under = await page.$$eval('[data-ch="zz_be"] .opt .diff', els => els.map(e => e.textContent).sort());
  assert.deepStrictEqual(under, ['are', 'was', 'were']);
  await snap(page, 'underline');
  await page.click('[data-ch="zz_be"] .opt[data-ok]');
  await page.click('[data-ch="zz_be"] [data-next]');
  await page.evaluate(() => { TT.ui.challenge.run({ id: 'zz_order', type: 'order', vi: 'Xếp câu.', answer: 'Nam hid the trophy.' }); });
  for (let i = 0; i < 4; i++) await page.click('[data-ch="zz_order"] .arr-pool [data-ord="' + i + '"]');
  await page.click('[data-ch="zz_order"] [data-check]');
  await page.waitForSelector('[data-ch="zz_order"] .ch-fb.good');
  assert.strictEqual(await page.evaluate(() => window.__said[window.__said.length - 1].text), 'Nam hid the trophy.', 'read aloud once it is right');
  await page.click('[data-ch="zz_order"] [data-next]');
  // the timeline shows what the notebook says about times
  await page.evaluate(() => { const S = TT.game.test.state(); S.stmts.push('long_430'); TT.ui.challenge.run({ id: 'zz_time', type: 'timeline', items: [{ t: '4:00', en: 'Lan borrowed the cabinet key.' }, { t: '4:30', en: 'Mr. Long saw the trophy.' }] }); });
  assert.match(await page.textContent('[data-ch="zz_time"] .tl-notes'), /Mr\. Long: I saw the trophy in the cabinet at 4:30/);
  await snap(page, 'timeline-notes');
  await page.click('[data-ch="zz_time"] [data-notes]');
  assert.strictEqual(await page.locator('[data-ch="zz_time"] .tl-notes.hidden').count(), 1, 'the notes can be put away');
  for (let i = 0; i < 2; i++) await page.click('[data-ch="zz_time"] .arr-pool [data-ord="' + i + '"]');
  await page.click('[data-ch="zz_time"] [data-check]');
  await page.click('[data-ch="zz_time"] [data-next]');
  await page.evaluate(() => { const S = TT.game.test.state(); S.stmts.splice(S.stmts.indexOf('long_430'), 1); });
  step('differences between choices are underlined; a sentence put right is read aloud; the timeline shows the notes with times');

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

  // A picture sheet listed for Ms. Mai replaces her drawn figure and her close-up portrait.
  await page.evaluate(() => TT.game.test.warp('class6a', 3, 7));      // far away: she faces the front
  await page.evaluate(() => {
    const sheet = document.createElement('canvas'); sheet.width = 180; sheet.height = 500;   // 3 x 5 cells of 60 x 100
    const g = sheet.getContext('2d');
    for (let r = 0; r < 5; r++) for (let col = 0; col < 3; col++) { g.fillStyle = r === 0 && col === 0 ? '#ff00ff' : '#00ff00'; g.fillRect(col * 60 + 10, r * 100 + 5, 40, 95); }
    const face = document.createElement('canvas'); face.width = 500; face.height = 100;
    face.getContext('2d').fillRect(0, 0, 500, 100);
    TT.pics.list({ people: { mai: { file: sheet.toDataURL(), rows: 5, height: 104 } }, portraits: { mai: face.toDataURL() } });
  });
  await page.waitForFunction(() => TT.pics.has('people', 'mai') && TT.pics.has('portraits', 'mai'));
  // Pictures opened from file:// lock the canvas against reading pixels back, so watch what is drawn instead.
  await page.evaluate(() => {
    const c = document.getElementById('world').getContext('2d'), draw = c.drawImage;
    window.__cells = []; window.__undraw = () => { c.drawImage = draw; };
    c.drawImage = function (img, ...a) { if (img.src && img.src.startsWith('data:')) window.__cells.push(a.slice(0, 4)); return draw.call(this, img, ...a); };
  });
  await page.waitForTimeout(150);
  const cells = await page.evaluate(() => { window.__undraw(); return window.__cells; });
  assert.ok(cells.length > 0, 'her sheet is drawn');
  assert.ok(cells.every(a => a.join() === '0,0,60,100'), 'Ms. Mai is drawn from the front-standing cell of her sheet');
  const face = await page.evaluate(() => TT.art.portrait(TT.cases.trophy.people.mai.look, 'surprised'));
  assert.match(face, /<image href="data:image\/png/);
  assert.match(face, /viewBox="300 0 100 100"/, 'the fourth face (surprised) is shown');
  await page.evaluate(() => { TT.pics.forget('people', 'mai'); TT.pics.forget('portraits', 'mai'); });
  step('a picture sheet listed for a person replaces the drawn figure and the portrait');
  await page.evaluate(() => { const s = TT.cases.trophy.start; TT.game.test.warp(s.room, s.x, s.y); });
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
  await page.waitForSelector('.hint-card');
  assert.strictEqual((await state(page)).stars, preHint, 'being told where to go costs nothing');
  await page.click('#overlay [data-next]');
  step('notebook opens with N; H tells where to go next, free');

  // the magnifying glass inside a challenge: dear, refused when the purse is too light, and it really helps
  const lensQ = purse => page.evaluate(have => { window.__paid = []; TT.ui.challenge.run({ id: 'zz_lens', type: 'mcq', q: 'Chọn câu đúng.', opts: [{ t: 'She is a student.', ok: true }, { t: 'She are a student.', why: '.' }, { t: 'She am a student.', why: '.' }] }, { purse: { has: () => have, pay: n => { window.__paid.push(n); return true; } } }); }, purse);
  await lensQ(20);
  assert.match(await page.textContent('[data-ch="zz_lens"] [data-lens]'), /30/);
  await page.click('[data-ch="zz_lens"] [data-lens]');
  assert.match(await page.textContent('[data-ch="zz_lens"] .ch-fb.warn'), /chỉ có 20/);
  assert.strictEqual(await page.locator('[data-ch="zz_lens"] .opt.gone').count(), 0, 'no help without the stars');
  assert.deepStrictEqual(await page.evaluate(() => window.__paid), []);
  await page.click('[data-ch="zz_lens"] .opt[data-ok]');
  await page.click('[data-ch="zz_lens"] [data-next]');
  await lensQ(500);
  await page.click('[data-ch="zz_lens"] [data-lens]');
  assert.strictEqual(await page.locator('[data-ch="zz_lens"] .opt.gone').count(), 1, 'one wrong choice is taken away');
  assert.match(await page.textContent('[data-ch="zz_lens"] [data-lens]'), /50/, 'the second time costs more');
  await page.click('[data-ch="zz_lens"] [data-lens]');
  assert.strictEqual(await page.locator('[data-ch="zz_lens"] .opt.gone').count(), 2);
  assert.deepStrictEqual(await page.evaluate(() => window.__paid), [30, 50]);
  assert.strictEqual(await page.isDisabled('[data-ch="zz_lens"] [data-lens]'), true, 'two uses a challenge, no more');
  await snap(page, 'lens');
  await page.click('[data-ch="zz_lens"] .opt[data-ok]');
  await page.click('[data-ch="zz_lens"] [data-next]');
  step('the magnifying glass costs 30 then 50 stars, is refused when the purse is too light, and takes wrong choices away');

  await page.evaluate(() => { const t = TT.cases.trophy.things.long1; TT.game.test.warp(t.room, t.x, t.y + 0.9); });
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
  await enter(page, 'trophy');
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

  // ---- 6. play to the end; the five free-writing tasks are graded by the game itself ----------------
  const writes = [];
  const fb = kind => page.waitForSelector('.ch-write .ch-fb.' + kind);
  const said = () => page.textContent('.ch-write .ch-fb');
  for (;;) {
    const why = await page.evaluate(() => window.__auto('write'));
    if (why === 'ending') break;
    assert.strictEqual(why, 'write', 'the game must not get stuck (got: ' + why + ')');
    const k = writes.length;
    const id = await page.getAttribute('.ch-write', 'data-ch'), model = await page.getAttribute('.ch-write input', 'data-answer');
    const type = async text => { await page.fill('.ch-write input', text); await page.keyboard.press('Enter'); };
    const words = model.replace(/[.?!]$/, '').split(' ');
    if (k === 0) {            // right, though without capitals or the final mark
      await type(model.toLowerCase().replace(/[.?!]$/, ''));
      await fb('good');
      await snap(page, 'write-right');
    } else if (k === 1) {     // one misspelt word: the game points at it, then the right sentence is accepted
      const i = words.reduce((best, w, j) => (w.length > words[best].length ? j : best), 0);
      const typo = words.slice(); typo[i] = typo[i].slice(0, -1) + (typo[i].endsWith('x') ? 'z' : 'x');
      await type(typo.join(' '));
      await fb('bad');
      assert.match(await said(), new RegExp('từ thứ ' + (i + 1)));
      assert.match(await page.textContent('.ch-stars'), /\+6/);
      await snap(page, 'write-spelling');
      await type(model);
      await fb('good');
    } else if (k === 2) {     // a word left out
      await type(words.slice(0, 1).concat(words.slice(2)).join(' '));
      await fb('bad');
      assert.match(await said(), /thiếu 1 từ/);
      await type(model);
      await fb('good');
    } else if (k === 3) {     // the right words in the wrong order
      await type(words.slice(0, -2).concat(words.slice(-2).reverse()).join(' '));
      await fb('bad');
      assert.match(await said(), /thứ tự/);
      await type(model);
      await fb('good');
    } else {                  // Vietnamese typing mode left on: a warning, not a wrong answer; then three misses show the answer
      await type('Tôi là thám tử');
      await fb('warn');
      assert.match(await page.textContent('.ch-stars'), /\+10/, 'garbled typing is not a wrong answer');
      for (let n = 0; n < 3; n++) await type('I like football very much');
      await page.waitForSelector('.ch-write .ch-fb.reveal');
      assert.ok((await said()).includes(model), 'after three misses the right sentence is shown');
    }
    const then = await page.evaluate(() => window.__auto('idle'));
    if (then === 'stuck') { const s = await state(page); console.log('STUCK after', id, 'k=' + k, JSON.stringify({ ch: s.chapter, cur: s.cur, goals: await page.evaluate(() => TT.state.goals(TT.game.test.state(), TT.cases.trophy)) }), await page.evaluate(() => document.querySelector('#overlay').innerHTML.slice(0, 600))); }
    assert.notStrictEqual(then, 'stuck');
    const s = await state(page);
    assert.ok(s.chDone[id], id + ' is done');
    writes.push(id);
  }
  assert.strictEqual(writes.length, 5);
  step('five writing tasks graded by the game: right, misspelt, word missing, wrong order, Vietnamese typing and reveal');

  await page.waitForSelector('#rank-title');
  await snap(page, 'ending');
  const end = await state(page);
  const total = await page.evaluate(() => TT.state.challenges(TT.cases.trophy).length);
  assert.strictEqual(end.finished, true);
  assert.strictEqual(end.chapter, 5);
  assert.strictEqual(end.tries, total, 'every challenge was played exactly once');
  assert.strictEqual(end.firstTry, total - 5);
  assert.strictEqual(end.stars, total * 10 - 4 * 4 - 9, 'four answers cost 4 stars each, the revealed one 9; hints about the way are free');
  const purse = await page.evaluate(() => TT.store.profiles()[0]);
  assert.strictEqual(purse.earned, short.stars + end.stars, 'every star of both cases is on the record');
  assert.strictEqual(purse.wallet, short.stars + end.stars, 'and in the purse');
  assert.deepStrictEqual(Object.keys(purse.solved).sort(), await page.evaluate(() => Object.values(TT.cases).filter(C => !C.side && C.order <= TT.cases.trophy.order).map(C => C.id).sort()));
  await page.evaluate(() => { const p = TT.store.profiles()[0]; for (const k in p.solved) if (k !== 'pencil' && k !== 'trophy') delete p.solved[k]; TT.store.solve(p.id, 'pencil'); });
  assert.strictEqual(end.clues.length, 13);
  assert.strictEqual(end.cur, null);
  step('case finished: ' + end.stars + ' stars, ' + total + ' challenges, rank “' + (await page.textContent('#rank-title')) + '”');

  // ---- 6b. the long story: the board at home, the bracelet case, the newspaper, the first crane ----
  await page.click('#end-home');                             // the trophy case has no article: straight to the city
  await page.waitForSelector('#city-map');
  await city('hurry', 8);
  await walk(page, 'home');
  await page.waitForSelector('[data-panel="home"]', { timeout: 20000 });
  assert.match(await page.textContent('#home-board'), /3 mới/, 'two notes from the first case, one from the trophy photo');
  assert.doesNotMatch(await page.textContent('#home-news'), /mới/, 'no newspaper yet');
  await page.click('#home-board');
  await page.waitForSelector('#board');
  assert.strictEqual(await page.locator('#board .thread:not(.blank)').count(), 3);
  assert.strictEqual(await page.locator('#board .note.fresh').count(), 3);
  assert.strictEqual(await page.locator('#board .crane.found').count(), 0);
  assert.match(await page.textContent('#board [data-thread="bakery"]'), /Bạch Đằng/);
  await snap(page, 'board-first');
  await page.click('#board-close');
  await page.waitForSelector('[data-panel="home"]');
  assert.doesNotMatch(await page.textContent('#home-board'), /mới/, 'read once, no longer new');
  await page.click('[data-close]');
  await walk(page, 'bakery');
  await page.waitForSelector('[data-open="bracelet"]', { timeout: 20000 });
  assert.strictEqual(await page.getAttribute('[data-case="bracelet"]', 'data-status'), 'new');
  await snap(page, 'city-bakery');
  await page.click('[data-open="bracelet"]');
  await page.waitForSelector('#opening');
  await page.evaluate(() => TT.ui.opening.test.speed(3));
  await page.waitForFunction(() => { const n = TT.ui.opening.test.now(); return n && n.frame && n.frame.actors.some(a => a.id === 'culprit' && !a.hidden); }, null, { timeout: 30000 });
  await page.waitForTimeout(500);
  await snap(page, 'opening-bracelet');
  await page.evaluate(() => TT.ui.opening.test.speed(1));
  await page.click('#opening-skip');
  await page.waitForSelector('.chapter-card');
  assert.strictEqual(await page.evaluate(() => window.__auto('idle')), 'idle');
  const bar = await page.evaluate(() => { const t = document.getElementById('hud-case'); return { h: t.getBoundingClientRect().height, line: parseFloat(getComputedStyle(t).lineHeight) || 30, full: t.title }; });
  assert.ok(bar.h <= 34, 'a long case title stays on one line in the top bar (' + bar.h + 'px)');
  assert.strictEqual(bar.full, 'The Bracelet in the Locked Room', 'the whole title shows when pointing at it');
  await page.evaluate(() => { for (let i = 0; i < 9; i++) TT.ui.toast('+10 ⭐', 'good'); });
  assert.ok(await page.locator('#toasts .toast').count() <= 4, 'quick messages do not pile up down the screen');
  await snap(page, 'bracelet-living-room');
  for (const [room, x, y] of [['bedroom', 10, 4.6], ['kitchen', 10, 3.6], ['garden', 10, 4]]) {
    await page.evaluate(([r, px, py]) => TT.game.test.warp(r, px, py), [room, x, y]);
    await page.waitForTimeout(250);
    await snap(page, 'bracelet-' + room);
  }
  assert.strictEqual(await page.evaluate(() => window.__auto()), 'ending');
  await page.waitForSelector('#rank-title');
  const br = await state(page);
  const brTotal = await page.evaluate(() => TT.state.challenges(TT.cases.bracelet).length);
  assert.strictEqual(br.stars, brTotal * 10, 'every answer right the first time');
  assert.strictEqual(br.clues.length, 6);
  await page.click('#end-truth');                             // the truth: the big shadow was the cat
  await page.waitForSelector('#opening.truth');
  await page.evaluate(() => TT.ui.opening.test.speed(3));
  await page.waitForFunction(() => { const n = TT.ui.opening.test.now(); return n && n.frame && n.frame.actors.some(a => a.id === 'culprit' && !a.hidden); }, null, { timeout: 30000 });
  await page.waitForTimeout(500);
  await snap(page, 'truth-bracelet');
  await page.evaluate(() => TT.ui.opening.test.speed(1));
  await page.click('#opening-skip');
  assert.strictEqual(br.met.muop, true, 'the cat has had its say');
  await snap(page, 'bracelet-ending');
  await page.click('#end-home');                             // the street newspaper comes out before the city
  await page.waitForSelector('#news[data-news="bracelet"]');
  assert.match(await page.textContent('#news h2'), /Bracelet/);
  await page.locator('#news .news-text p .w', { hasText: /^bracelet$/ }).first().click();   // a word of the article can be looked up
  await page.waitForSelector('.wordpop');
  assert.match(await page.textContent('.wordpop'), /vòng/);
  assert.doesNotMatch(await page.textContent('.wordpop'), /sổ tay/, 'reading the paper does not write in the notebook of a case');
  await page.click('#news-vi');
  assert.match(await page.textContent('#news .news-vi:not(.hidden)'), /hạc giấy/);
  await snap(page, 'newspaper');
  await page.click('#news [data-next]');
  await page.waitForSelector('#city-map');
  assert.strictEqual(await page.evaluate(() => TT.store.profiles()[0].seen.news.bracelet), true);
  await city('hurry', 8);
  await walk(page, 'home');
  await page.waitForSelector('[data-panel="home"]', { timeout: 20000 });
  assert.match(await page.textContent('#home-board'), /5 mới/);
  await page.click('#home-board');
  await page.waitForSelector('#board');
  assert.strictEqual(await page.getAttribute('#board .crane.found', 'data-crane'), 'SAVE');
  assert.strictEqual(await page.locator('#board .thread:not(.blank)').count(), 5);
  assert.ok(await page.locator('#board [data-link]').count() >= 2, 'red strings join the threads');
  await snap(page, 'board-after-bracelet');
  await page.click('#board-close');
  await page.click('#home-news');                            // old newspapers stay at home
  await page.waitForSelector('#news-list [data-paper="bracelet"]');
  assert.match(await page.textContent('#news-list [data-paper="bracelet"]'), /Đã đọc/);
  await page.click('#news-list [data-paper="bracelet"]');
  await page.waitForSelector('#news');
  await page.click('#news [data-next]');
  await page.waitForSelector('#news-list');
  await page.click('#news-list .card-foot .btn');
  await page.waitForSelector('[data-panel="home"]');
  await page.click('[data-close]');
  step('the long story: notes on the board at home, “The Bracelet in the Locked Room” solved (' + br.stars + ' stars), the newspaper comes out, the first crane says SAVE');

  // ---- 6b. the shop: outfits, T-shirts and things to ride, bought with the stars of the wallet ------
  // Two pictures made by tools/bo-do.py from a made-up "ChatGPT" picture (tests/hinh-thu): the girl in
  // winter clothes and riding a bicycle. The others have no picture yet: "Sắp có".
  await page.addScriptTag({ path: path.join(__dirname, 'hinh-thu', 'danh-sach.js') });
  const pid = await page.evaluate(() => TT.store.profiles()[0].id);
  const me = () => page.evaluate(id => TT.store.getProfile(id), pid);
  const earned0 = (await me()).earned;
  await page.evaluate(id => { TT.store.getProfile(id).wallet += 1000; }, pid);   // enough for a bicycle, the rank stays
  // How fast the detective goes along the way, at the normal pace (squares a second).
  const pace = async place => {
    await walk(page, place);
    await page.waitForFunction(() => TT.ui.city.test.walking());
    await page.waitForTimeout(150);
    return city('pace');
  };
  await city('hurry', 1);
  const onFoot = await pace('shop');
  await city('hurry', 8);
  await page.waitForSelector('[data-panel="shop"]');
  await page.click('#shop-enter');
  await page.waitForSelector('#shop');
  assert.strictEqual(await page.locator('#shop [data-slot]').count(), 3, 'outfits, T-shirts, wheels');
  assert.strictEqual(await page.locator('#shop-grid .shop-item').count(), 6, 'six outfits');
  assert.match(await page.textContent('#shop-grid [data-item="winter"]'), /winter clothes.*đồ mùa đông/s);
  assert.match(await page.textContent('#shop-grid [data-item="school"]'), /Sắp có/, 'no picture yet');
  assert.strictEqual(await page.locator('[data-buy="school"]').isDisabled(), true);
  const wallet0 = (await me()).wallet;
  await page.click('[data-try="winter"]');
  await page.waitForSelector('#shop-untry');
  assert.strictEqual((await me()).wallet, wallet0, 'trying on costs nothing');
  assert.match(await page.evaluate(() => TT.wear.choose('girl', TT.ui.shop.test.worn(), {}).entry.file), /girl-winter/, 'the picture turning is the girl in winter clothes');
  await page.click('#shop-untry');
  await page.click('[data-buy="winter"]');
  await page.waitForSelector('#shop-ask');
  await page.click('#shop-yes');
  await page.waitForSelector('#shop-grid [data-item="winter"].on');
  assert.strictEqual((await me()).wallet, wallet0 - 120, 'the winter clothes cost 120 stars');
  assert.strictEqual(await page.textContent('#shop-wallet'), '👛 ' + (wallet0 - 120) + ' sao');
  for (const [tab, id] of [['shirt', 'red'], ['ride', 'bicycle']]) {
    await page.click('#shop [data-slot="' + tab + '"]');
    await page.click('[data-buy="' + id + '"]');
    await page.click('#shop-yes');
    await page.waitForSelector('#shop-grid [data-item="' + id + '"].on');
  }
  assert.deepStrictEqual((await me()).wear, { outfit: 'winter', shirt: 'red', ride: 'bicycle' });
  assert.strictEqual((await me()).earned, earned0, 'buying never lowers the record');
  await page.waitForTimeout(300);
  await snap(page, 'shop');
  await page.click('#shop [data-close]');
  await page.waitForSelector('[data-panel="shop"]');
  await page.click('[data-panel="shop"] [data-close]');
  await city('hurry', 1);
  const onBike = await pace('school');
  assert.match(await page.evaluate(() => TT.wear.choose('girl', TT.wear.now, { ride: true }).entry.file), /girl-bicycle/, 'riding, drawn from the riding picture');
  assert.ok(onBike > onFoot * 1.8, 'on the bicycle the detective goes much faster (' + onFoot.toFixed(2) + ' → ' + onBike.toFixed(2) + ')');
  await page.waitForTimeout(200);
  await snap(page, 'city-bicycle');
  await city('hurry', 8);
  await page.waitForSelector('[data-panel="school"]');
  await page.click('[data-panel="school"] [data-close]');
  await walk(page, 'home');
  await page.waitForSelector('[data-panel="home"]');
  await page.click('#home-wardrobe');
  await page.waitForSelector('#wardrobe');
  assert.strictEqual(await page.locator('#wardrobe .shop-item').count(), 1, 'the wardrobe shows only what is owned');
  await page.click('[data-off="winter"]');
  assert.deepStrictEqual((await me()).wear, { shirt: 'red', ride: 'bicycle' });
  await page.click('[data-wear="winter"]');
  assert.deepStrictEqual((await me()).wear, { outfit: 'winter', shirt: 'red', ride: 'bicycle' });
  await snap(page, 'wardrobe');
  await page.click('#wardrobe [data-close]');
  await page.waitForSelector('[data-panel="home"]');
  await page.click('[data-panel="home"] [data-close]');
  step('the shop: winter clothes, a red T-shirt and a bicycle bought with stars (tried on first for free), the detective rides faster, the wardrobe at home puts things on and off');

  // ---- 7. export, wipe, import -------------------------------------------------------------------
  assert.strictEqual(await page.textContent('#city-rank'), 'Thám tử tài ba');
  await snap(page, 'city-after');
  await page.click('#city-back');
  await page.waitForSelector('[data-export]');
  assert.match(await page.textContent('.profile-info'), /Đã phá án/);
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('[data-export]')]);
  const saveFile = path.join(tmp, 'save.json');
  await download.saveAs(saveFile);
  const saved = fs.readFileSync(saveFile, 'utf8');
  assert.strictEqual(JSON.parse(saved).app, 'tham-tu-tieng-anh');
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
  await enter(page, 'pencil');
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
  await enter(page2, 'pencil');
  await page2.waitForSelector('.chapter-card');
  const box = await page2.locator('#stage').boundingBox();
  assert.ok(Math.abs(box.width - 1920) < 2 && Math.abs(box.height - 1080) < 2, 'the stage fills a 1920×1080 screen');
  assert.strictEqual(await page2.evaluate(() => window.__auto('idle')), 'idle');
  await snap(page2, 'big-screen');
  step('with storage blocked the game warns and still plays; the stage scales to 1920×1080');
  await ctx2.close();

  // ---- 9. "Tự điều tra": levels behind the parent PIN, the chapter question, a rewritten case ------
  {
    const ctx3 = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    await ctx3.addInitScript(autoplayer);
    const pg = await ctx3.newPage();
    watch(pg);
    // No case of Season 1 is switched on yet, so the test switches pencil on in memory after every load.
    const patch = (rev) => pg.evaluate(r => {
      const C = TT.cases.pencil;
      C.tuDieuTra = true; C.rev = r;
      C.chapters[0].q = 'Where is the red pencil case?'; C.chapters[0].qVi = 'Hộp bút đỏ đang ở đâu?';
    }, rev || 0);
    const text = sel => pg.textContent(sel);
    const settingsInGame = async () => { await pg.click('#btn-menu'); await pg.click('[data-menu="settings"]'); await pg.click('#level-open'); };
    const pickLevel = async n => { await pg.click('[data-level="' + n + '"]'); await pg.click('#level-done'); await pg.click('#settings-close'); };
    await pg.goto(URL);
    await patch();
    await pg.click('#new-profile');
    await pg.fill('#profile-name', 'Mai');
    await pg.keyboard.press('Enter');
    await pg.waitForSelector('#city-map');
    assert.strictEqual(await pg.evaluate(() => TT.store.profiles()[0].level), 1, 'a new profile starts at Thám tử');
    await pg.evaluate(() => TT.ui.city.test.hurry(8));
    await walk(pg, 'school');
    await pg.waitForSelector('[data-open="pencil"]', { timeout: 15000 });
    assert.strictEqual(await text('[data-case="pencil"] [data-tudieutra]'), 'Kiểu mới: tự điều tra', 'the case card says the case is of the new kind');
    await pg.click('[data-open="pencil"]');
    await skipFilm(pg);
    await pg.waitForSelector('.chapter-card');
    const card = await text('.chapter-card');
    assert.match(card, /Câu hỏi của chương/);
    assert.match(card, /Hộp bút đỏ đang ở đâu\?/);
    assert.match(card, /Where is the red pencil case\?/);
    assert.doesNotMatch(card, /Việc cần làm/, 'no to-do list at level 1');
    await snap(pg, 'tdt-chapter-card');
    await pg.click('.chapter-card [data-next]');
    assert.strictEqual(await pg.evaluate(() => window.__auto('idle')), 'idle');
    assert.strictEqual(await text('#hud-goal-label'), '🔎 Câu hỏi của chương');
    assert.strictEqual(await text('#hud-goal'), 'Hộp bút đỏ đang ở đâu?');
    assert.strictEqual(await text('#hud-goal-n'), '', 'no counter at level 1');
    await snap(pg, 'tdt-hud');
    await pg.click('#btn-notebook');
    await pg.click('[data-tab="recap"]');
    assert.strictEqual(await text('[data-tab="recap"]'), '📝 Điều mình đã biết');
    assert.match(await text('.nb-body'), /Điều mình đã biết/);
    assert.match(await text('.nb-body'), /Hộp bút đỏ đang ở đâu\?/);
    assert.strictEqual(await pg.locator('.nb-body .goals').count(), 0, 'no goal checklist in the notebook at level 1');
    await snap(pg, 'tdt-notebook');
    await pg.click('[data-close]');
    step('level 1 (Thám tử) in a case of the new kind: the card label, the chapter question on the chapter card, in the top bar and in the notebook');

    // searching at level 1: marks only over people not met yet (a bubble over people met with something new),
    // nothing on objects, a mark on doors to rooms not visited yet; every piece of furniture can be looked at
    const marksNow = () => pg.evaluate(() => {
      const T = TT.game.test, S = T.state(), C = TT.cases.pencil, room = T.pos().room, marks = T.marks(), byRule = {}, byBeats = {};
      for (const id in marks.things) {
        const t = C.things[id], open = TT.state.beatsFor(S, C, id).length > 0;
        byRule[id] = t.npc ? (!S.met[t.npc] ? 'bang' : open ? 'talk' : null) : null;
        byBeats[id] = open ? 'bang' : null;
      }
      return { marks, byRule, byBeats, room, visited: S.visited.slice(), unvisited: C.rooms[room].doors.filter(d => !S.visited.includes(d.to)).map(d => d.to), npc: Object.fromEntries(Object.keys(marks.things).map(id => [id, !!C.things[id].npc])) };
    });
    let m = await marksNow();
    assert.deepStrictEqual(m.marks.things, m.byRule, 'level 1: "!" only over people not met, a bubble over people met who have something new');
    assert.ok(Object.keys(m.marks.things).every(id => m.npc[id] || !m.marks.things[id]), 'no mark on any object');
    assert.ok(m.visited.includes(m.room), 'the room the detective is in counts as visited');
    assert.ok(m.unvisited.length > 0);
    assert.deepStrictEqual(m.marks.doors, m.unvisited, 'doors to rooms not visited yet have a mark');
    const back = await pg.evaluate(() => TT.game.test.pos());
    await pg.evaluate(to => { const C = TT.cases.pencil, d = C.rooms[TT.game.test.pos().room].doors.find(x => x.to === to); TT.game.test.warp(to, d.tx + 0.5, d.ty + 0.5); }, m.unvisited[0]);
    await pg.evaluate(b => TT.game.test.warp(b.room, b.x, b.y), back);
    const went = m.unvisited[0];
    m = await marksNow();
    assert.ok(m.visited.includes(went) && !m.marks.doors.includes(went), 'once visited, its door has no mark any more');
    // a click on a piece of furniture: the detective walks there and says what is seen, for free
    const furniture = await pg.evaluate(() => {
      const T = TT.game.test, S = T.state(), C = TT.cases.pencil, roomId = T.pos().room, room = C.rooms[roomId];
      const things = TT.world.targets(Object.keys(C.things).filter(id => C.things[id].room === roomId && TT.state.check(S, C.things[id].when)).map(id => Object.assign({ id }, C.things[id])));
      const p = room.props.find(q => !q.flat && TT.state.propLabel(C, q) && !TT.world.thingAt(things, q.x, q.y - 0.2));
      return { x: p.x, y: p.y - 0.2, en: TT.state.propText(C, p.k).en, stars: S.stars, done: Object.keys(S.chDone).length };
    });
    const box = await pg.locator('#world').boundingBox();
    await pg.mouse.click(box.x + furniture.x / 20 * box.width, box.y + furniture.y / 9 * box.height);
    await pg.waitForFunction(en => { const t = document.querySelector('#overlay .dlg-text'); return t && t.textContent.replace(/\s+/g, ' ').trim() === en; }, furniture.en, { timeout: 15000 });
    await snap(pg, 'tdt-furniture');
    await pg.click('#overlay [data-next]');
    await pg.waitForFunction(() => !TT.game.test.busy());
    const afterLook = await state(pg);
    assert.deepStrictEqual([afterLook.stars, Object.keys(afterLook.chDone).length], [furniture.stars, furniture.done], 'looking at furniture costs nothing and pays nothing');
    // the notebook names nobody a suspect at level 1
    await pg.click('#btn-notebook');
    await pg.click('[data-tab="people"]');
    assert.strictEqual(await text('[data-tab="people"]'), '👥 Mọi người');
    assert.strictEqual(await pg.locator('.nb-body .tag').count(), 0, 'no "suspect" tag');
    assert.strictEqual(await pg.locator('.nb-body .person.suspect').count(), 0);
    await pg.click('[data-close]');
    step('searching at level 1: "!" only over people not met, no mark on objects, a mark on doors to rooms not visited; furniture can be looked at for free; nobody tagged a suspect');

    // thinking questions at level 1: no explanation, no answer shown, try again; the magnifying glass stays out
    const runCh = (ch, level) => pg.evaluate(([c, l]) => { window.__res = null; TT.ui.challenge.run(c, { level: l, purse: { has: () => 999, pay: () => true } }).then(r => { window.__res = r; }); }, [ch, level]);
    const deduce = { id: 'tdt_deduce', type: 'mcq', deduce: true, q: 'Vậy hộp bút đang ở đâu?', opts: [{ t: 'Trong cặp của Minh', ok: true }, { t: 'Trên bàn của Lan', why: 'GIẢI THÍCH MỘT' }, { t: 'Ở thư viện', why: 'GIẢI THÍCH HAI' }] };
    await runCh(deduce, 1);
    await pg.waitForSelector('[data-ch="tdt_deduce"]');
    assert.ok(await pg.evaluate(() => document.querySelector('[data-ch="tdt_deduce"] [data-lens]').classList.contains('hidden')), 'no magnifying glass on a thinking question');
    for (let k = 0; k < 4; k++) {
      await pg.click('[data-ch="tdt_deduce"] .opt:not([data-ok]) >> nth=' + (k % 2));
      assert.match(await text('.ch-fb'), /Chưa đúng, nghĩ thêm nhé/);
      assert.doesNotMatch(await text('.ch-fb'), /GIẢI THÍCH/, 'no explanation');
      assert.strictEqual(await pg.locator('[data-ch="tdt_deduce"] [data-next]').count(), 0, 'the answer is never shown');
    }
    assert.strictEqual(await pg.locator('[data-ch="tdt_deduce"] .opt:disabled').count(), 0, 'no option is taken away');
    await pg.click('[data-ch="tdt_deduce"] .opt[data-ok]');
    await pg.click('[data-ch="tdt_deduce"] [data-next]');
    assert.deepStrictEqual(await pg.evaluate(() => window.__res), { wrong: 4, revealed: false });
    await runCh(Object.assign({}, deduce, { id: 'tdt_deduce0' }), 0);
    await pg.click('[data-ch="tdt_deduce0"] .opt:not([data-ok]) >> nth=0');
    assert.match(await text('.ch-fb'), /GIẢI THÍCH/, 'level 0 explains as before');
    assert.ok(!(await pg.evaluate(() => document.querySelector('[data-ch="tdt_deduce0"] [data-lens]').classList.contains('hidden'))));
    await pg.click('[data-ch="tdt_deduce0"] .opt[data-ok]'); await pg.click('[data-ch="tdt_deduce0"] [data-next]');
    // the final decision: the glass never picks the culprit at level 1
    await runCh(await pg.evaluate(() => TT.state.challenges(TT.cases.pencil).find(c => c.type === 'accuse')), 1);
    await pg.waitForSelector('.ch-accuse');
    assert.ok(await pg.evaluate(() => document.querySelector('.ch-accuse [data-lens]').classList.contains('hidden')), 'no magnifying glass on the final decision');
    assert.strictEqual(await pg.locator('.ch-accuse .pick.on').count(), 0, 'nobody is chosen for the child');
    await pg.evaluate(() => { document.querySelectorAll('.ch-accuse .pick[data-ok]').forEach(b => b.click()); document.querySelector('.ch-accuse [data-check]').click(); });
    await pg.click('.ch-accuse [data-next]');
    // the timeline: notes closed at the start, and with noTimes the slots have no times
    await pg.evaluate(() => { const S = TT.game.test.state(); window.__hadTimetable = S.clues.includes('pc_timetable'); if (!window.__hadTimetable) S.clues.push('pc_timetable'); });
    await runCh({ id: 'tdt_tl', type: 'timeline', noTimes: true, items: [{ t: '7:00', en: 'Lan comes to school.' }, { t: '9:05', en: 'It is break time.' }, { t: '9:30', en: 'Class 6A has PE.' }, { t: '10:15', en: 'Lan looks for her pencil case.' }] }, 1);
    await pg.waitForSelector('.ch-timeline');
    assert.ok(await pg.evaluate(() => document.querySelector('.ch-timeline .tl-notes').classList.contains('hidden')), 'the notes start closed');
    assert.strictEqual(await text('.ch-timeline [data-notes]'), '📓 Xem ghi chép');
    assert.deepStrictEqual(await pg.$$eval('.ch-timeline .slot-t', els => els.map(e => e.textContent)), ['Thứ 1', 'Thứ 2', 'Thứ 3', 'Thứ 4'], 'no times on the slots');
    await snap(pg, 'tdt-timeline');
    await pg.click('.ch-timeline [data-notes]');
    assert.ok(!(await pg.evaluate(() => document.querySelector('.ch-timeline .tl-notes').classList.contains('hidden'))));
    for (let k = 0; k < 4; k++) await pg.click('.ch-timeline .arr-pool [data-ord="' + k + '"]');
    await pg.click('.ch-timeline [data-check]');
    await pg.click('.ch-timeline [data-next]');
    await pg.evaluate(() => { const S = TT.game.test.state(); if (!window.__hadTimetable) S.clues.splice(S.clues.indexOf('pc_timetable'), 1); });
    step('thinking at level 1: a deduce question explains nothing and never shows the answer; the glass never picks the culprit; the timeline notes start closed and noTimes hides the times');

    // "Hỏi bác Long" at level 1: the safety net helps for free when the child is stuck (the clock is mocked:
    // the time really played is set by hand), then three rungs paid in case stars, never from the wallet
    await pg.evaluate(() => { TT.cases.pencil.chapters[0].hints2 = [{ where: 'Trong lớp này còn vài chỗ cháu chưa xem kỹ.' }, { compare: ['pc_sticker', 'pc_found'] }, { reveal: 'Nhìn kỹ bàn của Lan.' }]; });
    assert.strictEqual(await text('#btn-hint'), '🔍 Hỏi bác Long (H)', 'level 1: the hint button asks bác Long');
    const mocked = min => pg.evaluate(m => { const S = TT.game.test.state(), C = TT.cases.pencil; TT.state.netDue(S, C, 1); S.activeMs = S.net.at + m * 60000; TT.game.test.net(); }, min);
    const money = () => pg.evaluate(() => { const S = TT.game.test.state(); return { cost: S.hintCost, stars: S.stars, wallet: TT.store.profiles()[0].wallet, hud: document.getElementById('hud-stars').textContent }; });
    const m0 = await money();
    await mocked(3.5);
    assert.strictEqual(await pg.locator('.net-line').count(), 0, 'nothing before about 4 minutes');
    await mocked(4.1);
    await pg.waitForSelector('.net-line[data-net="1"]');
    assert.match(await text('.net-line'), /Lan/);
    assert.match(await text('.net-line'), /Trong lớp này còn vài chỗ cậu chưa xem kỹ\./, 'Lan is a friend: she says “cậu”, not the grown-up’s “cháu”');
    await snap(pg, 'tdt-net-lan');
    await pg.click('.net-line [data-next]');
    await mocked(8.1);
    await pg.waitForSelector('.net-line[data-net="2"]');
    assert.match(await text('.net-line'), /Đặt hai thứ này cạnh nhau xem\./);
    assert.match(await text('.net-line'), /chưa tìm thấy/, 'a card not found yet is not named');
    await pg.click('.net-line [data-next]');
    await mocked(15.1);
    await pg.waitForSelector('.net-offer');
    await snap(pg, 'tdt-net-offer');
    await pg.click('[data-offer="no"]');
    await pg.waitForFunction(() => !TT.game.test.busy());
    assert.strictEqual((await money()).cost, 0, 'the safety net is free');
    step('the safety net at level 1 (mocked clock): a free line from Lan at 4 minutes, two cards to compare at 8, an offer from bác Long at 15 that the child may refuse');

    await pg.keyboard.press('h');
    await pg.waitForSelector('.ask-card');
    assert.deepStrictEqual(await pg.$$eval('.ask-card [data-rung-open]', els => els.map(e => e.dataset.rungOpen)), ['1', '2'], 'what the net gave stays open for free');
    assert.match(await text('.ask-card [data-rung="3"]'), /lộ bớt đáp án.*−20 ⭐/);
    await pg.click('.ask-card [data-rung="3"]');
    assert.match(await text('.ask-card [data-rung-open="3"]'), /Nhìn kỹ bàn của Lan\./);
    assert.strictEqual(await pg.locator('.ask-card [data-rung]').count(), 0, 'nothing more to ask');
    let m1 = await money();
    assert.deepStrictEqual([m1.cost, m1.stars, m1.wallet], [20, m0.stars, m0.wallet], 'paid in case stars only: the stars won and the wallet are not touched');
    assert.strictEqual(m1.hud, '⭐ ' + Math.max(0, m0.stars - 20), 'the top bar shows the case stars after the hint');
    await snap(pg, 'tdt-ask');
    // rung 2 lights up the two cards in the notebook
    await pg.evaluate(() => { const S = TT.game.test.state(); window.__hadSticker = S.clues.includes('pc_sticker'); if (!window.__hadSticker) S.clues.push('pc_sticker'); });
    await pg.click('.ask-card [data-next]');
    await pg.keyboard.press('h');
    await pg.click('.ask-card [data-compare-open]');
    await pg.waitForSelector('.notebook [data-clue="pc_sticker"].hl');
    assert.match(await text('.nb-compare'), /bác Long: Đặt hai thứ này cạnh nhau xem\./);
    await snap(pg, 'tdt-compare');
    await pg.click('[data-close]');
    await pg.click('.ask-card [data-next]');
    await pg.waitForFunction(() => !TT.game.test.busy());
    assert.strictEqual((await money()).cost, 20, 'reading open rungs again is free');
    // a goal with no hints2: rung 1 is the old hint 1, rung 3 the old hint 2, labelled "lộ đáp án"
    const old = await pg.evaluate(() => { delete TT.cases.pencil.chapters[0].hints2; const S = TT.game.test.state(), i = TT.state.goals(S, TT.cases.pencil).findIndex(g => !g.done); return TT.cases.pencil.chapters[0].goals[i].hints; });
    await pg.keyboard.press('h');
    await pg.click('.ask-card [data-rung="1"]');
    assert.strictEqual(await text('.ask-card [data-rung-open="1"] p'), old[0]);
    assert.match(await text('.ask-card [data-rung="3"]'), /lộ đáp án/);
    await pg.click('.ask-card [data-next]');
    await pg.waitForFunction(() => !TT.game.test.busy());
    assert.strictEqual((await money()).cost, 25);
    // inside a challenge: six wrong answers in one place bring the offer; yes shows one piece, for free
    await pg.evaluate(() => { const S = TT.game.test.state(); S.net = null; S.activeMs = 0; window.__done = false; TT.game.test.challenge({ id: 'tdt_stuck', type: 'mcq', deduce: true, q: 'Hộp bút ở đâu?', opts: [{ t: 'A', ok: true }, { t: 'B' }, { t: 'C' }] }).then(() => { window.__done = true; }); });
    for (let k = 0; k < 5; k++) await pg.click('[data-ch="tdt_stuck"] .opt:not([data-ok]) >> nth=' + (k % 2));
    assert.strictEqual(await pg.locator('[data-ch="tdt_stuck"] .net-tip').count(), 0, 'nothing before the sixth wrong answer (rung 1 is open already, this goal has no rung 2)');
    await pg.click('[data-ch="tdt_stuck"] .opt:not([data-ok]) >> nth=0');
    await pg.click('[data-ch="tdt_stuck"] .net-tip [data-offer="yes"]');
    assert.ok((await text('[data-ch="tdt_stuck"] .net-tip')).includes(old[1]), 'the old hint 2 is the piece');
    await pg.click('[data-ch="tdt_stuck"] .opt[data-ok]');
    await pg.click('[data-ch="tdt_stuck"] [data-next]');
    await pg.waitForFunction(() => window.__done);
    const m2 = await pg.evaluate(() => { const S = TT.game.test.state(); return { cost: S.hintCost, wrong: S.wrong, asked: TT.state.asked(S) }; });
    assert.deepStrictEqual(m2, { cost: 25, wrong: null, asked: 2 }, 'the piece from the safety net is free and not counted as asking');
    await pg.evaluate(() => { const S = TT.game.test.state(); if (!window.__hadSticker) S.clues.splice(S.clues.indexOf('pc_sticker'), 1); });
    step('"Hỏi bác Long" at level 1: rungs paid once in case stars (wallet untouched), rung 2 lights up two notebook cards, old hints as the fallback, the safety net inside a challenge');

    // the parent sets a PIN the first time, then changes the level in the middle of the case
    await settingsInGame();
    await pg.waitForSelector('#pin-new');
    await snap(pg, 'tdt-pin');
    await pg.fill('#pin-new', '2468'); await pg.fill('#pin-again', '2468'); await pg.click('#pin-ok');
    await pg.waitForSelector('.level-card');
    assert.strictEqual(await pg.locator('.level-card [data-level-profile]').count(), 1, 'in a case only the detective playing is listed');
    await snap(pg, 'tdt-levels');
    await pickLevel(2);
    assert.strictEqual(await pg.evaluate(() => TT.store.setting('pin')), '2468');
    assert.ok(await pg.evaluate(() => document.getElementById('hud-mid').classList.contains('hidden-goal')), 'level 2: nothing in the top bar');
    assert.ok(await pg.evaluate(() => document.getElementById('btn-hint').classList.contains('hidden')), 'level 2: no hint button');
    await pg.keyboard.press('h');
    assert.strictEqual(await pg.locator('.ask-card, .hint-card').count(), 0, 'level 2: H does nothing');
    m = await marksNow();
    assert.ok(Object.values(m.marks.things).every(k => k === null), 'level 2: no mark over anybody or anything');
    assert.deepStrictEqual(m.marks.doors, m.unvisited, 'level 2: only the doors to rooms not visited');
    await settingsInGame();
    await pg.waitForSelector('#pin');
    await pg.fill('#pin', '1111'); await pg.click('#pin-ok');
    await pg.waitForSelector('.toast.bad');
    assert.strictEqual(await pg.locator('.level-card').count(), 0, 'a wrong PIN opens nothing');
    await pg.fill('#pin', '2468'); await pg.click('#pin-ok');
    await pickLevel(0);
    assert.strictEqual(await text('#hud-goal-label'), '🎯 Việc cần làm', 'level 0: the to-do line as before');
    assert.strictEqual(await text('#btn-hint'), '🧭 Chỉ đường (H)', 'level 0: the free directions as before');
    m = await marksNow();
    assert.deepStrictEqual(m.marks.things, m.byBeats, 'level 0: a "!" over whatever has something to give, as before');
    assert.deepStrictEqual(m.marks.doors, [], 'level 0: no marks on doors');
    assert.match(await text('#hud-goal-n'), /^\d+\/\d+$/);
    await settingsInGame();
    await pg.fill('#pin', '2468'); await pg.keyboard.press('Enter');
    await pickLevel(1);
    assert.strictEqual(await text('#hud-goal'), 'Hộp bút đỏ đang ở đâu?');
    step('the parent PIN is set once, a wrong PIN is refused, the level changes mid-case: level 2 shows nothing on top, level 0 the to-do line');

    // welcome back at level 1 shows the question
    await pg.reload();
    await patch();
    await pg.click('[data-play]');
    await pg.waitForSelector('#city-map');
    await walk(pg, 'school');
    await pg.click('[data-open="pencil"]');
    await pg.waitForSelector('#continue');
    assert.match(await text('.welcome-body'), /Hộp bút đỏ đang ở đâu\?/);
    assert.match(await text('.welcome-body'), /Điều mình đã biết/);
    await pg.click('#continue');
    await pg.waitForFunction(() => !TT.game.test.busy());
    const before = await state(pg);

    // the case is rewritten (rev 1) while this detective is in the middle of it
    await pg.reload();
    await patch(1);
    await pg.click('[data-play]');
    await pg.waitForSelector('#city-map');
    await walk(pg, 'school');
    await pg.click('[data-open="pencil"]');
    await pg.waitForSelector('#rev-restart');
    assert.match(await text('#screen'), /Chơi lại chương này\?/);
    await snap(pg, 'tdt-revised');
    await pg.click('#rev-restart');
    await pg.waitForSelector('.chapter-card');
    assert.match(await text('.chapter-card'), /Hộp bút đỏ đang ở đâu\?/);
    await pg.click('.chapter-card [data-next]');
    assert.strictEqual(await pg.evaluate(() => window.__auto('idle')), 'idle');
    const after = await state(pg);
    assert.deepStrictEqual([after.rev, after.chapter, after.stars], [1, 1, before.stars], 'chapter 1 again, stars kept, the new revision remembered');
    await pg.reload();                                       // and no question the next time
    await patch(1);
    await pg.click('[data-play]');
    await pg.waitForSelector('#city-map');
    await walk(pg, 'school');
    await pg.click('[data-open="pencil"]');
    await pg.waitForSelector('#continue');
    await pg.click('#continue');
    step('welcome back shows the chapter question; a case rewritten mid-play offers “Chơi lại chương này?” and keeps the stars');

    // the end of a case played at level 1: how often bác Long was asked, and the badges kept on the profile
    assert.strictEqual(await pg.evaluate(() => window.__auto()), 'ending');
    await pg.waitForSelector('#end-asked');
    assert.match(await text('#end-asked'), /2 lần\s*hỏi bác Long/);
    assert.ok(await pg.locator('[data-badge="motPhat"].on').count(), '"Một phát ăn ngay": the decision was right at once');
    assert.strictEqual(await pg.locator('[data-badge="tuPha"].on').count(), 0, 'no "Tự phá án": bác Long was asked');
    assert.deepStrictEqual(await pg.evaluate(() => TT.store.profiles()[0].badges), { pencil: { motPhat: true } });
    const fin = await state(pg);
    assert.match(await text('#screen .stats'), new RegExp('⭐ ' + Math.max(0, fin.stars - fin.hintCost) + '\\D'), 'the score at the end is the case stars after the hints');
    await snap(pg, 'tdt-ending');
    step('the end of a case at level 1 shows how often bác Long was asked and the badges, which are kept on the profile');

    // from the title screen the parent sees every detective of this computer
    await pg.reload();
    await pg.click('#new-profile');
    await pg.fill('#profile-name', 'Bin');
    await pg.keyboard.press('Enter');
    await pg.waitForSelector('#city-map');
    await pg.reload();
    await pg.click('#open-settings');
    await pg.click('#level-open');
    await pg.fill('#pin', '2468'); await pg.click('#pin-ok');
    await pg.waitForSelector('.level-card');
    assert.strictEqual(await pg.locator('.level-card [data-level-profile]').count(), 2);
    assert.strictEqual(await pg.locator('[data-level-profile] .level-pick.on').count(), 2);
    await pg.click('#level-done'); await pg.click('#settings-close');
    step('from the title screen the parent sets the level of each detective on this computer');
    await ctx3.close();
  }

  // ---- 10. "Đưa ra…" and the final decision of the new kind (two cards of different kinds) ----------
  {
    const ctx4 = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    await ctx4.addInitScript(autoplayer);
    const pg = await ctx4.newPage();
    watch(pg);
    const text = sel => pg.textContent(sel);
    // runs a test hook without waiting for what it starts (a conversation waits for clicks)
    const T = (fn, ...a) => pg.evaluate(([f, x]) => { TT.game.test[f](...x); }, [fn, a]);
    // pencil, switched on in memory after every load: Lan reacts when shown her cat sticker (and the
    // timetable waits for that), and the final decision is of the new kind (a person and two cards)
    const patch = () => pg.evaluate(() => {
      const C = TT.cases.pencil, things = C.things;
      C.tuDieuTra = true; C.rev = 0;
      C.chapters.forEach((ch, i) => { ch.q = 'Question ' + (i + 1) + '?'; ch.qVi = 'Câu hỏi ' + (i + 1) + '?'; });
      things.p_lan.show = { pc_sticker: [['say', 'lan', 'Yes! That is my cat sticker.', 'Đúng rồi! Đó là hình dán con mèo của tớ.'], ['flag', 'tdt_sticker']] };
      things.p_timetable.beats[0].when = ['ch=1', 'shown:pc_sticker@p_lan'];
      const acc = TT.state.challenges(C).find(c => c.id === 'p_accuse');
      Object.assign(acc, { groups: { place: ['pc_found', 'pc_minh'], look: ['pc_sticker'], time: ['pc_timetable'] }, ev: ['pc_found', 'pc_sticker'], need: 2,
        excludes: { pc_timetable: ['nam'], pc_minh: ['lan'] }, whyWho: { nam: ['Look at the stickers again.', 'Xem lại hình dán đi.'] } });
      window.__v2 = JSON.parse(JSON.stringify(acc));
    });
    const S = () => state(pg);
    // stands the detective next to a thing of the room it is in; returns who "Đưa ra…" would show to
    const near = id => pg.evaluate(id => {
      const t = TT.cases.pencil.things[id];
      for (const [dx, dy] of [[0, 1.1], [1.1, 0], [-1.1, 0], [0, -1.1], [0, 0.8], [0.8, 0.8]]) {
        TT.game.test.warp(t.room, t.x + dx, t.y + dy);
        const g = TT.game.test.target();
        if (g && g.id === id) return g;
      }
      return TT.game.test.target();
    }, id);
    const idle = async () => { await pg.waitForFunction(() => !TT.game.test.busy() && !document.querySelector('#overlay > *')); };
    await pg.goto(URL);
    await patch();
    await pg.click('#new-profile');
    await pg.fill('#profile-name', 'Tú');
    await pg.keyboard.press('Enter');
    await pg.waitForSelector('#city-map');
    await pg.evaluate(() => TT.ui.city.test.hurry(8));
    await walk(pg, 'school');
    await pg.waitForSelector('[data-open="pencil"]', { timeout: 15000 });
    await pg.click('[data-open="pencil"]');
    await skipFilm(pg);
    await pg.waitForSelector('.chapter-card');
    await pg.click('.chapter-card [data-next]');
    assert.strictEqual(await pg.evaluate(() => window.__auto('idle')), 'idle');
    assert.ok(await pg.isVisible('#btn-show'), 'a case with show lines has the "Đưa ra…" button');
    assert.strictEqual(await text('#btn-show'), '📤 Đưa ra… (F)');
    assert.deepStrictEqual(await near('p_lan'), { id: 'p_lan', name: 'Lan' });
    if (!(await S()).clues.length) {
      await pg.keyboard.press('f');
      await pg.waitForSelector('#toasts .toast:has-text("chưa có thẻ nào")');
    }
    await T('use', 'p_lan');
    assert.strictEqual(await pg.evaluate(() => window.__auto('idle')), 'idle');
    await T('use', 'p_desk');
    assert.strictEqual(await pg.evaluate(() => window.__auto('idle')), 'idle', 'the autoplayer sees that a card can still be shown');
    let s = await S();
    assert.ok(s.clues.includes('pc_sticker'));
    assert.strictEqual(await pg.evaluate(() => TT.state.beatsFor(TT.game.test.state(), TT.cases.pencil, 'p_timetable').length), 0, 'the timetable waits for the sticker to be shown to Lan');
    // a card that means nothing to Ms. Mai: she shrugs, and nothing is remembered
    assert.strictEqual((await near('p_mai')).id, 'p_mai');
    await pg.click('#btn-show');
    await pg.waitForSelector('.show-card');
    assert.match(await text('.show-card h2'), /Ms\. Mai/);
    assert.strictEqual(await pg.locator('.show-card [data-show]').count(), s.clues.length, 'every card of the notebook can be shown');
    await snap(pg, 'show-pick');
    await pg.click('[data-show="pc_sticker"]');
    await pg.waitForFunction(() => { const t = document.querySelector('#overlay .dlg-text'); return t && /Sorry, I don.t know\./.test(t.textContent); });
    await pg.click('#overlay [data-next]');
    await idle();
    assert.deepStrictEqual((await S()).shown, [], 'a shrug is not remembered');
    // the same card to Lan: her lines run, and the story moves on
    assert.strictEqual((await near('p_lan')).id, 'p_lan');
    await pg.keyboard.press('f');
    await pg.click('[data-show="pc_sticker"]');
    await pg.waitForFunction(() => { const t = document.querySelector('#overlay .dlg-text'); return t && /Yes! That is my cat sticker\./.test(t.textContent); });
    await snap(pg, 'show-lan');
    await pg.click('#overlay [data-next]');
    await idle();
    s = await S();
    assert.deepStrictEqual(s.shown, ['pc_sticker@p_lan']);
    assert.strictEqual(s.flags.tdt_sticker, true);
    assert.strictEqual(await pg.evaluate(() => TT.state.beatsFor(TT.game.test.state(), TT.cases.pencil, 'p_timetable').length), 1, 'shown:pc_sticker@p_lan opens the timetable');
    // from the notebook: each card can be shown to the person the detective stands at
    await pg.keyboard.press('n');
    await pg.waitForSelector('[data-give="pc_sticker"]');
    assert.strictEqual(await text('[data-give="pc_sticker"]'), '📤 Đưa cho Lan');
    await pg.click('[data-give="pc_sticker"]');
    await pg.waitForFunction(() => { const t = document.querySelector('#overlay .dlg-text'); return t && /Yes! That is my cat sticker\./.test(t.textContent); });
    await pg.click('#overlay [data-next]');
    await idle();
    assert.deepStrictEqual((await S()).shown, ['pc_sticker@p_lan'], 'shown again: the lines again, nothing counted twice');
    // a case without show lines has no button
    await pg.evaluate(() => { window.__show = TT.cases.pencil.things.p_lan.show; delete TT.cases.pencil.things.p_lan.show; TT.game.test.warp('class6a', 10, 6); });
    assert.ok(!(await pg.isVisible('#btn-show')), 'no "Đưa ra…" in a case that does not use it');
    await pg.evaluate(() => { TT.cases.pencil.things.p_lan.show = window.__show; TT.game.test.warp('class6a', 10, 6); });
    step('"Đưa ra…": a card shown to the wrong person gets a shrug; shown to Lan it runs her lines and opens the timetable (shown:card@thing); the notebook can show cards too');

    // the final decision of the new kind at level 1 (run the way the story runs it)
    const held = await pg.evaluate(() => { const S = TT.game.test.state(), add = ['pc_found', 'pc_minh'].filter(id => !S.clues.includes(id)); S.clues.push(...add); return add; });
    const before = await S();
    await pg.evaluate(() => { window.__done = false; TT.game.test.challenge(Object.assign({}, window.__v2, { id: 'tdt_v2' })).then(() => { window.__done = true; }); });
    await pg.waitForSelector('.acc2');
    assert.match(await text('.acc-rule'), /Chọn 2 thẻ có hình khác nhau\./);
    assert.match(await text('.acc-rule'), /⏰ Lúc nào\?.*📍 Ở đâu\?.*🔧 Đồ vật gì\?.*👤 Trông thế nào\?/);
    const onTable = await pg.$$eval('.acc2 [data-ev]', els => els.map(e => [e.dataset.ev, e.querySelector('.grp').textContent]));
    assert.deepStrictEqual(onTable, [['pc_sticker', '👤'], ['pc_found', '📍'], ['pc_minh', '📍']], 'only the cards held, each with the icon of its kind');
    assert.ok(await pg.evaluate(() => document.querySelector('.ch-accuse [data-lens]').classList.contains('hidden')), 'no magnifying glass');
    assert.strictEqual(await pg.locator('.ch-accuse [data-leave]').count(), 0, 'outside a conversation there is nowhere to leave to');
    await snap(pg, 'accuse2');
    await pg.click('[data-who="nam"]'); await pg.click('[data-ev="pc_found"]'); await pg.click('[data-ev="pc_sticker"]');
    await pg.click('.ch-accuse [data-check]');
    await pg.waitForSelector('.ch-fb.bad');
    assert.match(await text('.ch-fb'), /Look at the stickers again\./, 'the short line the author wrote for Nam');
    assert.match(await text('.ch-fb'), /−5 ⭐ của vụ/);
    assert.ok(await pg.isVisible('.acc-wait'), 'a wait with a countdown');
    const left = +(await text('[data-wait]'));
    assert.ok(left >= 55 && left <= 60, 'about a minute: ' + left);
    assert.ok(await pg.isDisabled('.ch-accuse [data-check]'));
    assert.strictEqual(await pg.locator('.ch-accuse [data-next]').count(), 0, 'the answer is never shown');
    s = await S();
    assert.deepStrictEqual([s.penalty, s.lock.at, s.stars], [5, 'tdt_v2', before.stars]);
    assert.strictEqual(await text('#hud-stars'), '⭐ ' + (before.stars - 5), 'the case stars lose 5');
    await snap(pg, 'accuse2-wait');
    await pg.click('.ch-accuse [data-notebook]');
    await pg.waitForSelector('#notebook-layer');
    await pg.click('#notebook-layer [data-close]');
    // the clock jumps a minute; right person, but a card that proves nothing: not enough proof
    const jump = () => pg.evaluate(() => { const real = window.__realNow || (window.__realNow = Date.now.bind(Date)); window.__skip = (window.__skip || 0) + 61000; Date.now = () => real() + window.__skip; });
    await jump();
    await pg.waitForSelector('.acc-wait.hidden', { state: 'attached' });
    await pg.click('[data-who="minh"]'); await pg.click('[data-ev="pc_sticker"]'); await pg.click('[data-ev="pc_minh"]');
    assert.ok(!(await pg.isDisabled('.ch-accuse [data-check]')));
    await pg.click('.ch-accuse [data-check]');
    await pg.waitForSelector('.acc-wait:not(.hidden)');
    assert.match(await text('.ch-fb'), /Chưa đủ chứng cứ, cháu tìm thêm đi\./);
    assert.doesNotMatch(await text('.ch-fb'), /pencil case|hộp bút|Minh/, 'never says what is missing');
    assert.strictEqual((await S()).penalty, 10);
    await jump();
    await pg.waitForSelector('.acc-wait.hidden', { state: 'attached' });
    await pg.click('[data-ev="pc_minh"]'); await pg.click('[data-ev="pc_sticker"]');
    await pg.click('.ch-accuse [data-check]');
    await pg.waitForSelector('.ch-accuse .ch-fb.good');
    await pg.click('.ch-accuse [data-next]');
    await pg.waitForFunction(() => window.__done);
    s = await S();
    assert.deepStrictEqual([s.lock, s.penalty, s.chDone.tdt_v2, s.stars - before.stars], [null, 10, true, 3], 'solved after two wrong tries: 3 stars, 10 case stars lost');
    assert.strictEqual(await text('#hud-stars'), '⭐ ' + (s.stars - 10));
    await pg.evaluate(() => { Date.now = window.__realNow; });
    // level 0 explains, and shows the answer after three wrong tries, with no wait
    await pg.evaluate(() => { window.__res = null; TT.ui.challenge.run(Object.assign({}, window.__v2, { id: 'tdt_v2_0' }), { level: 0, purse: { has: () => 999, pay: () => true } }).then(r => { window.__res = r; }); });
    await pg.waitForSelector('.acc2');
    assert.ok(!(await pg.evaluate(() => document.querySelector('.ch-accuse [data-lens]').classList.contains('hidden'))), 'level 0 keeps the magnifying glass');
    await pg.click('[data-who="lan"]'); await pg.click('[data-ev="pc_found"]'); await pg.click('[data-ev="pc_sticker"]');
    for (let k = 0; k < 3; k++) await pg.click('.ch-accuse [data-check]');
    await pg.waitForSelector('.ch-accuse .ch-fb.reveal');
    assert.ok(!(await pg.isVisible('.acc-wait')), 'no wait at level 0');
    assert.deepStrictEqual(await pg.$$eval('.acc2 .pick.on', els => els.map(e => e.dataset.who || e.dataset.ev)), ['minh', 'pc_sticker', 'pc_found'], 'the answer is shown after three');
    await pg.click('.ch-accuse [data-next]');
    assert.deepStrictEqual(await pg.evaluate(() => window.__res), { wrong: 3, revealed: true });
    step('the final decision of the new kind at level 1: the rule said once, icons on the cards held, a wrong decision costs 5 case stars and a minute (notebook still open), never the answer; level 0 explains as before');

    // inside a conversation the child may leave the decision and come back to it
    await pg.evaluate(() => { TT.cases.pencil.things.p_mai.beats = [{ id: 'tdt_mai_acc', steps: [['say', 'mai', 'Who is it, detective?', 'Là ai vậy, thám tử?'], ['ch', Object.assign({}, window.__v2, { id: 'tdt_v2_b' })]] }]; });
    await T('use', 'p_mai');
    await pg.click('#overlay [data-next]');
    await pg.waitForSelector('.ch-accuse [data-leave]');
    await pg.click('.ch-accuse [data-leave]');
    await idle();
    s = await S();
    assert.deepStrictEqual([s.cur, !!s.beats.tdt_mai_acc, !!s.chDone.tdt_v2_b], [null, false, false], 'left: nothing decided, the conversation still to do');
    await T('use', 'p_mai');
    assert.strictEqual(await pg.evaluate(() => window.__auto('idle')), 'idle', 'the autoplayer decides from the answer key');
    s = await S();
    assert.deepStrictEqual([!!s.beats.tdt_mai_acc, !!s.chDone.tdt_v2_b], [true, true]);
    await pg.evaluate(add => { const S = TT.game.test.state(); for (const id of add) S.clues.splice(S.clues.indexOf(id), 1); delete TT.cases.pencil.things.p_mai.beats; }, held);
    step('a decision inside a conversation can be left to search more, and taken again later');

    // the autoplayer plays the rest, and plays the case again from the start (showing the card itself)
    assert.strictEqual(await pg.evaluate(() => window.__auto()), 'ending');
    assert.match(await text('#screen .stats'), /đã trừ 10 sao kết luận sai/);
    assert.strictEqual(await pg.locator('[data-badge="motPhat"].on').count(), 0, 'no "Một phát ăn ngay" after wrong decisions');
    await pg.click('button:has-text("↺ Chơi lại")');
    await pg.click('.card button.primary');
    await skipFilm(pg);
    assert.strictEqual(await pg.evaluate(() => window.__auto('decide')), 'decide');
    s = await S();
    assert.deepStrictEqual(s.shown, ['pc_sticker@p_lan'], 'the autoplayer showed the card itself');
    // a wrong decision, then the game is closed during the wait: it is still there when the case opens again
    await pg.click('[data-who="lan"]'); await pg.click('[data-ev="pc_found"]'); await pg.click('[data-ev="pc_sticker"]');
    await pg.click('.ch-accuse [data-check]');
    await pg.waitForSelector('.acc-wait:not(.hidden)');
    await pg.reload();
    await patch();
    await pg.click('[data-play]');
    await pg.waitForSelector('#city-map');
    await walk(pg, 'school');
    await pg.click('[data-open="pencil"]');
    await pg.waitForSelector('#continue');
    await pg.click('#continue');
    await pg.waitForSelector('.acc-wait:not(.hidden)');
    const still = +(await text('[data-wait]'));
    assert.ok(still > 0 && still <= 60, 'the wait goes on after the game is opened again: ' + still);
    assert.ok(await pg.isDisabled('.ch-accuse [data-check]'));
    assert.strictEqual((await S()).penalty, 5, 'the 5 case stars stay lost');
    await pg.evaluate(() => { const real = Date.now.bind(Date); Date.now = () => real() + 61000; });
    await pg.waitForSelector('.acc-wait.hidden', { state: 'attached' });
    assert.strictEqual(await pg.evaluate(() => window.__auto()), 'ending');
    s = await pg.evaluate(() => JSON.parse(JSON.stringify(TT.store.getCase(TT.store.profiles()[0].id, 'pencil'))));
    assert.deepStrictEqual([s.chDone.p_accuse, s.penalty, s.lock], [true, 5, null], 'the autoplayer proved the decision');
    step('the autoplayer plays show lines and decisions of the new kind from the answer key; the wait after a wrong decision survives closing the game');
    await ctx4.close();
  }

  // ---- 11. a flag left by another case: Mrs. Nga greets a child who met her in VT01 (oldbook) ----------
  {
    const ctx5 = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    await ctx5.addInitScript(autoplayer);
    const pg = await ctx5.newPage();
    watch(pg);
    await pg.goto(URL);
    await pg.click('#new-profile');
    await pg.fill('#profile-name', 'Nga');
    await pg.keyboard.press('Enter');
    await pg.waitForSelector('#city-map');
    // the cases before oldbook count as solved; vt01 (not in the game yet) has a save with the flag it sets
    // (on the title screen, so that no case in play saves itself over what is set here)
    const setup = async withFlag => { await pg.reload(); await pg.waitForSelector('[data-play]'); await pg.evaluate(withFlag => {
      const C = TT.cases.oldbook, p = TT.store.profiles()[0];
      for (const X of Object.values(TT.cases)) if (X.id !== C.id && (X.order < C.order && !X.side || C.after.includes(X.id))) TT.store.solve(p.id, X.id);
      TT.store.putCase(p.id, 'vt01', withFlag ? { caseId: 'vt01', flags: { vt01_met_nga: true } } : null);
      TT.store.putCase(p.id, 'oldbook', null);
    }, withFlag); };
    // opens oldbook from the city and reads every line of Mrs. Nga's first talk, up to its first challenge
    const hello = async () => {
      await pg.reload();
      await pg.click('[data-play]');
      await pg.waitForSelector('#city-map');
      await pg.evaluate(() => TT.ui.city.test.hurry(8));
      await walk(pg, 'police');
      await pg.waitForSelector('[data-open="oldbook"]', { timeout: 15000 });
      await pg.click('[data-open="oldbook"]');
      await skipFilm(pg);
      await pg.waitForSelector('.chapter-card');
      await pg.click('.chapter-card [data-next]');
      assert.strictEqual(await pg.evaluate(() => window.__auto('idle')), 'idle');
      await pg.evaluate(() => { TT.game.test.use('ob_thoa'); });
      const said = [];
      for (let i = 0; i < 40 && !(await pg.locator('#overlay [data-ch]').count()); i++) {
        await pg.waitForSelector('#overlay [data-next], #overlay [data-ch]');
        if (await pg.locator('#overlay [data-ch]').count()) break;
        said.push(await pg.textContent('#overlay'));
        await pg.click('#overlay [data-next]');
      }
      return { said: said.join(' | '), S: await state(pg) };
    };
    await setup(true);
    let r = await hello();
    assert.strictEqual(r.S.flags.vt01_met_nga, true, 'the flag is carried over from the save of vt01');
    assert.match(r.said, /Hello again, detective!/);
    assert.doesNotMatch(r.said, /Nice to meet you|this is Mrs\. Nga/, 'not introduced twice');
    await setup(false);
    r = await hello();
    assert.ok(!r.S.flags.vt01_met_nga);
    assert.match(r.said, /Nice to meet you, detective!/);
    assert.doesNotMatch(r.said, /Hello again/, 'without the flag the greeting is not shown');
    step('a flag another case leaves (C.carry): Mrs. Nga greets a child who met her in VT01 with one line, and introduces herself to the others');
    await ctx5.close();
  }

  // ---- 12. add-on cases: Mrs. Nga's case cabinet in the police station, and the practice case VT01 -------------
  {
    const ctx6 = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    await ctx6.addInitScript(autoplayer);
    const pg = await ctx6.newPage();
    watch(pg);
    await pg.goto(URL);
    await pg.click('#new-profile');
    await pg.fill('#profile-name', 'Tu');
    await pg.keyboard.press('Enter');
    await pg.waitForSelector('#city-map');
    // the main cases up to recipe (Unit 4) are solved: the stone case and the practice add-on are both open
    await pg.reload(); await pg.waitForSelector('[data-play]');
    await pg.evaluate(() => { const p = TT.store.profiles()[0]; for (const X of Object.values(TT.cases)) if (!X.side && X.order <= 4) { TT.store.solve(p.id, X.id); TT.store.putCase(p.id, X.id, { caseId: X.id, finished: true }); } });
    const toCity = async () => { await pg.reload(); await pg.click('[data-play]'); await pg.waitForSelector('#city-map'); await pg.evaluate(() => TT.ui.city.test.hurry(8)); };
    await toCity();
    assert.match(await pg.textContent('#city-tip'), /Bác Nga có vụ mới/, 'the practice add-on is suggested before the stone case');
    await walk(pg, 'police');
    await pg.waitForSelector('#cabinet [data-case="vt01"]', { timeout: 15000 });
    assert.match(await pg.textContent('#cabinet .cabinet-head'), /Tủ vụ án của bác Nga\s*Đã phá 0\/1/);
    const meta = await pg.textContent('#cabinet [data-case="vt01"] .case-meta');
    assert.match(meta, /Vụ bổ sung · Ôn Unit 1–4/);
    assert.doesNotMatch(meta, /Chuyện nhỏ/);
    assert.strictEqual(await pg.textContent('[data-fresh="vt01"]'), 'MỚI');
    assert.strictEqual(await pg.locator('#cabinet [data-case="oldbook"]').count(), 0, 'a side story of the police station is not in the cabinet');
    assert.strictEqual(await pg.locator('[data-panel="police"] [data-case="oldbook"]').count(), 1);
    await snap(pg, 'cabinet');
    await pg.click('[data-panel="police"] [data-close]');
    // a case where somebody is badly hurt carries the ⚠ label (a fake add-on, only for this check)
    await pg.evaluate(() => { TT.cases.zz_warn = Object.assign({}, TT.cases.vt01, { id: 'zz_warn', title: 'Test', titleVi: 'Thử', tutorial: false, injury: true, order: 150, units: [2, 5], unit: 5 }); });
    await walk(pg, 'police');
    await pg.waitForSelector('[data-injury="zz_warn"]', { timeout: 15000 });
    assert.strictEqual(await pg.textContent('[data-injury="zz_warn"]'), '⚠ Có người bị thương nặng');
    assert.strictEqual(await pg.locator('[data-injury="vt01"]').count(), 0);
    assert.match(await pg.textContent('#cabinet .cabinet-head'), /Đã phá 0\/2/, 'the count follows the add-ons installed');
    await pg.click('[data-panel="police"] [data-close]');
    await pg.evaluate(() => { delete TT.cases.zz_warn; });
    // the row on the investigation board
    await walk(pg, 'home');
    await pg.waitForSelector('[data-panel="home"]', { timeout: 20000 });
    await pg.click('#home-board');
    await pg.waitForSelector('#board');
    assert.match(await pg.textContent('#cabinet-count'), /Tủ vụ án: đã phá 0\/1/);
    await pg.click('#board-close');
    await pg.click('[data-panel="home"] [data-close]');
    // the practice case: Mrs. Nga gives the hints, cards can be shown; played to the end by the autoplayer
    await walk(pg, 'police');
    await pg.waitForSelector('[data-open="vt01"]', { timeout: 15000 });
    await pg.click('[data-open="vt01"]');
    await skipFilm(pg);
    await pg.waitForSelector('.chapter-card');
    await pg.click('.chapter-card [data-next]');
    assert.strictEqual(await pg.evaluate(() => window.__auto('idle')), 'idle');
    assert.match(await pg.textContent('#btn-hint'), /Hỏi bác Nga/);
    assert.ok(await pg.isVisible('#btn-show'), 'the "Đưa ra…" button is there');
    assert.match(await pg.textContent('#hud-goal-label'), /Câu hỏi của chương/);
    await snap(pg, 'vt01');
    assert.strictEqual(await pg.evaluate(() => window.__auto()), 'ending');
    const p6 = await pg.evaluate(() => TT.store.profiles()[0]);
    assert.strictEqual(p6.cases.vt01.flags.vt01_met_nga, true, 'the flag oldbook looks for is in the vt01 save');
    assert.strictEqual(p6.solved.vt01, true);
    await pg.click('#end-home');
    await pg.waitForSelector('#city-map');
    await pg.evaluate(() => TT.ui.city.test.hurry(8));
    assert.match(await pg.textContent('#city-tip'), /Bảo tàng/, 'now the stone case is next');
    await walk(pg, 'police');
    await pg.waitForSelector('#cabinet [data-case="vt01"]', { timeout: 15000 });
    assert.match(await pg.textContent('#cabinet .cabinet-head'), /Đã phá 1\/1/);
    assert.strictEqual(await pg.locator('[data-fresh]').count(), 0, 'no longer new');
    step('add-ons: Mrs. Nga’s cabinet at the police station (Vụ bổ sung, Ôn Unit 1–4, MỚI, ⚠), the practice case suggested first, played to the end, counted on the board');
    await ctx6.close();
  }

  // ---- 13. coming back to a case whose intro flag has another name (stone sets st_intro), and an old save -----
  {
    const ctx7 = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    await ctx7.addInitScript(autoplayer);
    const pg = await ctx7.newPage();
    watch(pg);
    await pg.goto(URL);
    await pg.click('#new-profile');
    await pg.fill('#profile-name', 'Su');
    await pg.keyboard.press('Enter');
    await pg.waitForSelector('#city-map');
    await pg.evaluate(() => { const p = TT.store.profiles()[0]; for (const X of Object.values(TT.cases)) if (!X.side && X.order <= 4) TT.store.solve(p.id, X.id); });
    const openStone = async () => {
      await pg.reload(); await pg.click('[data-play]'); await pg.waitForSelector('#city-map');
      await pg.evaluate(() => TT.ui.city.test.hurry(8));
      await walk(pg, 'museum');
      await pg.waitForSelector('[data-open="stone"]', { timeout: 15000 });
      await pg.click('[data-open="stone"]');
      await skipFilm(pg);
    };
    await openStone();
    assert.strictEqual(await pg.evaluate(() => window.__auto('idle')), 'idle');
    assert.strictEqual((await state(pg)).flags.intro, true, 'the game itself marks the intro as played');
    await openStone();
    await pg.waitForSelector('#continue');
    await pg.click('#continue');
    await pg.waitForTimeout(400);
    assert.strictEqual(await pg.locator('.chapter-card').count(), 0, 'no chapter card again');
    assert.strictEqual((await state(pg)).cur, null, 'and the intro is not played again');
    // a save made before release 1.1, in chapter 2: no flags.intro, no rev (the old stone content)
    assert.strictEqual(await pg.evaluate(() => window.__auto(2)), 'chapter');
    await pg.waitForFunction(() => !TT.game.test.busy() && !TT.game.test.state().cur);
    // changed on the title screen, where no case is open to save over it
    await pg.reload(); await pg.waitForSelector('[data-play]');
    const old = await pg.evaluate(() => {
      const p = TT.store.profiles()[0], S = TT.store.getCase(p.id, 'stone');
      delete S.flags.intro; delete S.rev; S.cur = null; TT.store.putCase(p.id, 'stone', S);
      return S;
    });
    assert.strictEqual(old.chapter, 2);
    await openStone();
    await pg.waitForSelector('#rev-restart');
    await pg.click('#rev-restart');
    await pg.waitForSelector('.chapter-card');
    assert.match(await pg.textContent('.chapter-card'), /CHƯƠNG 2 \/ 2/);
    await pg.click('.chapter-card [data-next]');
    await pg.waitForTimeout(400);
    const now = await state(pg);
    assert.deepStrictEqual([now.chapter, now.stars, now.rev, now.cur], [2, old.stars, 1, null], 'chapter 2 again, stars kept, and not the intro of chapter 1');
    step('a case whose intro flag has another name: coming back shows “welcome back” (not the intro again); an old chapter-2 save asks “Chơi lại chương này?” and keeps its stars');
    // level 2 (Thám tử giỏi): no Dịch button and no Vietnamese under the lines; level 0 has them as before
    const lookAround = async () => {
      await pg.waitForFunction(() => !TT.game.test.busy());
      // a card that means nothing to a person there: the shrug is an English line said by that person
      await pg.evaluate(() => {
        const T = TT.game.test, S = T.state(), C = TT.cases.stone, room = T.pos().room;
        const id = Object.keys(C.things).find(t => C.things[t].npc && C.things[t].room === room && TT.state.check(S, C.things[t].when) && S.clues.some(c => !TT.state.showFor(S, C, t, c).match));
        T.show(id, S.clues.find(c => !TT.state.showFor(S, C, id, c).match));
      });
      await pg.waitForSelector('#overlay .dlg-text');
      const r = { tr: await pg.locator('#overlay [data-translate]').count(), vi: await pg.locator('#overlay .dlg-vi').count(), hud: await pg.isVisible('#hud-goal') };
      await pg.click('#overlay [data-next]');
      return r;
    };
    const atLevel = async n => {
      await pg.reload(); await pg.waitForSelector('[data-play]');
      await pg.evaluate(n => TT.store.setLevel(TT.store.profiles()[0].id, n), n);
      await openStone();
      await pg.click('#continue');
    };
    await atLevel(2);
    const l2 = await lookAround();
    assert.deepStrictEqual([l2.tr, l2.vi, l2.hud], [0, 0, false], 'level 2: no Dịch, no Vietnamese line, nothing in the top bar');
    await atLevel(1);
    const l1 = await lookAround();
    assert.deepStrictEqual([l1.tr, l1.vi], [1, 1], 'level 1: Dịch is language help, still there');
    await atLevel(0);
    const l0 = await lookAround();
    assert.deepStrictEqual([l0.tr, l0.vi], [1, 1]);
    step('level 2 (Thám tử giỏi): no Dịch button and no Vietnamese under English lines; levels 0 and 1 keep them');
    await ctx7.close();
  }

  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  assert.deepStrictEqual(errors, [], 'no errors in the browser console');
  assert.deepStrictEqual(online, [], 'the game never goes online');
  console.log('E2E OK');
})().catch(e => { console.error(e); process.exit(1); });
