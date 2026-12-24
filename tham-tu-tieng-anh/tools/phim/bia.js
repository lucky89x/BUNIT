// Chụp ảnh bìa YouTube (1280 x 720) của một tập phim: mở phim/bia/bia.html rồi chụp các mẫu a, b, c tập đó có.
//
//   node tools/phim/bia.js tap-01          -> phim/ban-dung/tap-01/bia-a.png, bia-b.png, bia-c.png
//
// Cần Playwright kèm trình duyệt. Chữ và hình của từng tập: bảng TAP trong phim/bia/bia.html.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, '..', '..');
const tap = process.argv[2];
if (!tap) { console.error('Cách dùng: node tools/phim/bia.js tap-01'); process.exit(1); }
const OUT = path.join(ROOT, 'phim', 'ban-dung', tap);

(async () => {
  const { chromium } = require('playwright');
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    const url = pathToFileURL(path.join(ROOT, 'phim', 'bia', 'bia.html')).href + '?tap=' + tap;
    await page.goto(url);
    for (const kieu of await page.evaluate(() => window.__kieu)) {
      await page.goto(url + '&kieu=' + kieu);
      await page.waitForLoadState('networkidle');
      await page.evaluate(() => document.fonts.ready);
      const file = path.join(OUT, 'bia-' + kieu + '.png');
      await page.screenshot({ path: file, clip: { x: 0, y: 0, width: 1280, height: 720 } });
      console.log(file + '  ' + Math.round(fs.statSync(file).size / 1024) + ' KB');
    }
    if (errors.length) throw new Error('Trang ảnh bìa báo lỗi:\n' + errors.join('\n'));
  } finally { await browser.close(); }
})().catch(e => { console.error(e.message || e); process.exit(1); });
