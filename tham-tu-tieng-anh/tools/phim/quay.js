// Films an episode: opens phim/phim.html in a browser, paints it frame by frame and joins the frames into an MP4.
//
//   node tools/phim/quay.js tap-01                     the whole episode -> phim/ban-dung/tap-01/tap-01.mp4
//   node tools/phim/quay.js tap-01 --tu 30 --den 45    only seconds 30 to 45 (a quick look at one scene)
//   node tools/phim/quay.js tap-01 --anh 12.5,40,81    single pictures of those seconds (PNG), no film
//   --tho 4      how many browsers film at once          --fps 30
//   --khong-tieng   leave the sound out (otherwise phim/ban-dung/<tap>/tieng.wav is used when it is there)
//   --chi-tieng     film nothing: lay the sound made anew under the film that is there (an episode whose lengths
//                   are fixed with long-tieng.js --khoa: the voices came after the pictures)
//
// Needs Playwright with its browser, and ffmpeg. The sound is made by tools/phim/long-tieng.js; make it first,
// because the length of each scene follows the length of its spoken lines.
const fs = require('fs');
const path = require('path');
const { spawn, spawnSync } = require('child_process');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, '..', '..');
const args = process.argv.slice(2);
const tap = args.find(a => !a.startsWith('--')) && args[0];
const opt = (name, fallback) => { const i = args.indexOf('--' + name); return i < 0 ? fallback : args[i + 1]; };
const has = name => args.includes('--' + name);
if (!tap || tap.startsWith('--')) { console.error('Cách dùng: node tools/phim/quay.js tap-01 [--tu giây] [--den giây] [--anh giây,giây] [--tho 4]'); process.exit(1); }

const OUT = path.join(ROOT, 'phim', 'ban-dung', tap);
const FPS = +opt('fps', 30), WORKERS = Math.max(1, +opt('tho', 4));
const page_url = pathToFileURL(path.join(ROOT, 'phim', 'phim.html')).href + '?tap=' + tap;

async function open(browser) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.goto(page_url);
  const length = await page.evaluate(() => window.__phim.ready);
  if (errors.length) throw new Error('Trang phim báo lỗi:\n' + errors.join('\n'));
  return { page, length, errors };
}

// One browser films frames [a, b) into its own piece of film.
async function piece(browser, n, a, b, file, report) {
  const { page, errors } = await open(browser);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const closed = new Promise((ok, bad) => ff.on('close', code => (code ? bad(new Error('ffmpeg dừng với mã ' + code)) : ok())));
  for (let f = a; f < b; f++) {
    await page.evaluate(t => window.__phim.draw(t), f / FPS);
    const shot = await page.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(shot)) await new Promise(r => ff.stdin.once('drain', r));
    report(n, f - a + 1);
  }
  ff.stdin.end();
  await closed;
  await page.close();
  if (errors.length) throw new Error('Trang phim báo lỗi:\n' + errors.join('\n'));
}

(async () => {
  if (has('chi-tieng')) {
    const film = path.join(OUT, tap + '.mp4'), sound = path.join(OUT, 'tieng.wav'), fresh = path.join(OUT, tap + '.moi.mp4');
    for (const f of [film, sound]) if (!fs.existsSync(f)) throw new Error('Chưa có ' + f);
    const long = f => +spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }).stdout;
    if (Math.abs(long(film) - long(sound)) > 1) throw new Error('Phim dài ' + long(film).toFixed(1) + ' giây, tiếng dài ' + long(sound).toFixed(1) + ' giây: thời lượng đã đổi, phải quay lại phim.');
    const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', film, '-i', sound, '-map', '0:v', '-map', '1:a', '-ac', '2', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', fresh], { stdio: 'inherit' });
    if (r.status) throw new Error('ffmpeg không ghép được tiếng');
    fs.renameSync(fresh, film);
    console.log(film + '  (hình cũ, tiếng mới)');
    return;
  }
  const { chromium } = require('playwright');
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  try {
    const first = await open(browser);
    const length = first.length;
    // single pictures
    if (opt('anh')) {
      for (const s of String(opt('anh')).split(',')) {
        const t = +s, file = path.join(OUT, 'anh-' + t.toFixed(2).padStart(7, '0') + '.png');
        await first.page.evaluate(x => window.__phim.draw(x), t);
        await first.page.screenshot({ path: file });
        console.log(file);
      }
      return;
    }
    await first.page.close();
    const from = Math.max(0, +opt('tu', 0)), to = Math.min(length, +opt('den', length));
    const a = Math.round(from * FPS), b = Math.round(to * FPS), whole = from === 0 && to === length;
    const n = Math.min(WORKERS, Math.max(1, Math.ceil((b - a) / 60)));
    const cuts = Array.from({ length: n + 1 }, (_, i) => a + Math.round((b - a) * i / n));
    const done = new Array(n).fill(0), began = Date.now();
    let told = 0;
    const report = (i, k) => {
      done[i] = k;
      const sum = done.reduce((x, y) => x + y, 0);
      if (Date.now() - told > 15000 || sum === b - a) { told = Date.now(); console.log('  ' + sum + ' / ' + (b - a) + ' hình (' + Math.round((Date.now() - began) / 1000) + ' giây)'); }
    };
    console.log('Quay ' + tap + ': ' + (to - from).toFixed(1) + ' giây, ' + (b - a) + ' hình, ' + n + ' trình duyệt');
    const files = cuts.slice(0, -1).map((_, i) => path.join(OUT, 'doan-' + i + '.mp4'));
    await Promise.all(files.map((file, i) => piece(browser, i, cuts[i], cuts[i + 1], file, report)));
    // join the pieces, then lay the sound under them
    const listFile = path.join(OUT, 'doan.txt');
    fs.writeFileSync(listFile, files.map(f => "file '" + f.replace(/'/g, "'\\''") + "'").join('\n') + '\n');
    const name = whole ? tap : tap + '-' + from + '-' + to;
    const sound = path.join(OUT, 'tieng.wav'), withSound = !has('khong-tieng') && fs.existsSync(sound);
    const out = path.join(OUT, name + '.mp4');
    const cmd = ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', listFile];
    if (withSound) cmd.push('-ss', String(from), '-t', String(to - from), '-i', sound, '-map', '0:v', '-map', '1:a', '-ac', '2', '-c:a', 'aac', '-b:a', '192k');
    cmd.push('-c:v', 'copy', '-movflags', '+faststart', '-shortest', out);
    const r = spawnSync('ffmpeg', cmd, { stdio: 'inherit' });
    if (r.status) throw new Error('ffmpeg không ghép được phim');
    for (const f of files.concat(listFile)) fs.unlinkSync(f);
    console.log(out + (withSound ? '' : '  (chưa có tiếng)'));
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e.message || e); process.exit(1); });
