// Cắt một tập phim thành các video ngắn dọc 1080 x 1920 (YouTube Shorts). Các video nối lại vừa đúng cả tập.
//
//   node tools/phim/ngan.js tap-01            -> phim/ban-dung/tap-01/ngan/phan-1.mp4, phan-1.png (ảnh bìa), …
//   node tools/phim/ngan.js tap-01 --chi 2    chỉ làm video số 2        --anh   chỉ làm ảnh bìa
//   node tools/phim/ngan.js tap-01 --chi-tieng   giữ hình các video đã có, chỉ lấy lại tiếng từ tệp phim (tập quay
//                                                trước, lồng tiếng sau: long-tieng.js --khoa)
//
// Chỗ cắt, chữ gọi và tên từng video: film.shorts trong phim/tap-01.js (giải thích ở phim/may-quay.js).
// Hình lấy từ tệp phim đã quay (phim/ban-dung/tap-01/tap-01.mp4): quay cả tập trước đã. Khung chữ quanh hình
// vẽ bằng phim/bia/ngan.html. Cần Playwright kèm trình duyệt, và ffmpeg.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, '..', '..');
const args = process.argv.slice(2), tap = args[0];
const opt = (name, fallback) => { const i = args.indexOf('--' + name); return i < 0 ? fallback : args[i + 1]; };
if (!tap || tap.startsWith('--')) { console.error('Cách dùng: node tools/phim/ngan.js tap-01 [--chi số] [--anh]'); process.exit(1); }
const OUT = path.join(ROOT, 'phim', 'ban-dung', tap), DIR = path.join(OUT, 'ngan'), TMP = path.join(DIR, 'tam');
const FILM = path.join(OUT, tap + '.mp4'), FPS = 30, TOP = 640, LAST = 4;

const load = (...files) => { for (const f of files) require(path.join(ROOT, f)); return globalThis.TT; };
// the script needs its case loaded before it: the case is named in the script itself
const CASE = (/\bcase: '([a-z0-9]+)'/.exec(fs.readFileSync(path.join(ROOT, 'phim', tap + '.js'), 'utf8')) || [])[1];
load('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/core/opening.js', 'cases/tu-dien.js', 'cases/chung.js', 'cases/' + CASE + '/data.js', 'cases/' + CASE + '/story.js', 'phim/may-quay.js', 'phim/' + tap + '.js');
const film = globalThis.TT.films[tap];
if (fs.existsSync(path.join(OUT, 'loi.js'))) load('phim/ban-dung/' + tap + '/loi.js');
const TT = globalThis.TT, F = TT.filmCore;
const built = F.build(film, (TT.filmHeard || {})[tap]);
const shorts = F.shorts(film, built);
const number = +tap.replace(/\D/g, '');

const run = (cmd, a) => { const r = spawnSync(cmd, a, { encoding: 'utf8', maxBuffer: 1 << 26 }); if (r.status !== 0) throw new Error(cmd + ' hỏng:\n' + (r.stderr || '').slice(-1500)); return r; };
const frame = t => Math.round(t * FPS) / FPS;

// What the frame shows from one moment to the next: the line being said, and at the end where the story goes on.
function states(sh) {
  const base = { tap: number, n: sh.n, of: sh.of, hook: sh.hook };
  const more = sh.n < sh.of ? '▶ Xem tiếp Phần ' + (sh.n + 1) : '▶ Xem trọn bộ trên kênh';
  const cuts = new Set([0, frame(sh.length), frame(Math.max(0, sh.length - LAST))]);
  for (const l of sh.lines) { cuts.add(frame(l.a)); cuts.add(frame(l.b)); }
  const at = [...cuts].filter(t => t >= 0 && t <= frame(sh.length)).sort((p, q) => p - q), out = [];
  for (let i = 0; i + 1 < at.length; i++) {
    const mid = (at[i] + at[i + 1]) / 2, l = sh.lines.find(x => mid >= x.a && mid < x.b);
    const s = Object.assign({}, base, { en: l ? l.en : '', vi: l ? l.vi : '', tiep: mid >= sh.length - LAST ? more : '' });
    const last = out[out.length - 1];
    if (last && JSON.stringify(last.s) === JSON.stringify(s)) last.b = at[i + 1]; else out.push({ a: at[i], b: at[i + 1], s });
  }
  return out;
}

(async () => {
  if (!fs.existsSync(FILM)) throw new Error('Chưa có tệp phim: ' + FILM + '\nQuay cả tập trước: node tools/phim/quay.js ' + tap);
  const length = +run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', FILM]).stdout;
  if (Math.abs(length - built.length) > 0.5) throw new Error('Tệp phim dài ' + length.toFixed(1) + ' giây, kịch bản dài ' + built.length.toFixed(1) + ' giây: quay lại cả tập đã.');
  if (args.includes('--chi-tieng')) {
    for (const sh of shorts) {
      const out = path.join(DIR, 'phan-' + sh.n + '.mp4'), fresh = path.join(DIR, 'phan-' + sh.n + '.moi.mp4'), d = sh.length;
      if (!fs.existsSync(out)) throw new Error('Chưa có ' + out + ': chạy không kèm --chi-tieng');
      run('ffmpeg', ['-v', 'error', '-y', '-i', out, '-ss', sh.a.toFixed(4), '-t', d.toFixed(4), '-i', FILM, '-filter_complex',
        '[1:a]afade=t=in:d=0.12,afade=t=out:st=' + Math.max(0, d - 0.15).toFixed(3) + ':d=0.15[a]', '-map', '0:v', '-map', '[a]', '-t', d.toFixed(4), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', fresh]);
      fs.renameSync(fresh, out);
      console.log(out + '  (hình cũ, tiếng mới)');
    }
    return;
  }
  fs.rmSync(TMP, { recursive: true, force: true }); fs.mkdirSync(TMP, { recursive: true });
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    await page.goto(pathToFileURL(path.join(ROOT, 'phim', 'bia', 'ngan.html')).href);
    await page.evaluate(() => document.fonts.ready);
    const only = +opt('chi', 0);
    for (const sh of shorts) {
      if (only && sh.n !== only) continue;
      const name = 'phan-' + sh.n;
      // the cover: the frame with a picture of the film in it and a face under it
      const still = path.join(TMP, name + '-hinh.jpg');
      run('ffmpeg', ['-v', 'error', '-y', '-ss', String(sh.a + (sh.cover != null ? sh.cover : sh.length * 0.4)), '-i', FILM, '-frames:v', '1', '-vf', 'scale=1080:608', '-q:v', '2', still]);
      await page.evaluate(s => window.ve(s), { tap: number, n: sh.n, of: sh.of, hook: sh.hook, bia: { hinh: 'data:image/jpeg;base64,' + fs.readFileSync(still).toString('base64'), mat: sh.face || [film.hero, 'surprised'] } });
      // a face shown for the first time is still on its way: wait for every picture of the page
      await page.evaluate(() => Promise.all([...document.images].map(i => (i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })))));
      await page.screenshot({ path: path.join(DIR, name + '.png') });
      if (args.includes('--anh')) { console.log(path.join(DIR, name + '.png')); continue; }
      // the frames around the picture, one for each thing to read
      const list = [];
      const st = states(sh);
      for (let i = 0; i < st.length; i++) {
        const file = path.join(TMP, name + '-' + String(i).padStart(3, '0') + '.png');
        await page.evaluate(s => window.ve(s), st[i].s);
        await page.screenshot({ path: file, omitBackground: true });
        list.push("file '" + file + "'\nduration " + (st[i].b - st[i].a).toFixed(5));
      }
      list.push("file '" + path.join(TMP, name + '-' + String(st.length - 1).padStart(3, '0') + '.png') + "'");
      const txt = path.join(TMP, name + '.txt');
      fs.writeFileSync(txt, list.join('\n') + '\n');
      const d = sh.length, out = path.join(DIR, name + '.mp4');
      run('ffmpeg', ['-v', 'error', '-y', '-ss', sh.a.toFixed(4), '-t', d.toFixed(4), '-i', FILM, '-f', 'concat', '-safe', '0', '-i', txt,
        '-filter_complex',
        'color=c=black:s=1080x1920:r=' + FPS + ':d=' + d.toFixed(4) + '[bg];[0:v]scale=1080:608,setsar=1[v];[bg][v]overlay=0:' + TOP + '[b];[1:v]fps=' + FPS + ',format=rgba[o];[b][o]overlay=0:0:eof_action=repeat,format=yuv420p[out];' +
        '[0:a]afade=t=in:d=0.12,afade=t=out:st=' + Math.max(0, d - 0.15).toFixed(3) + ':d=0.15[a]',
        '-map', '[out]', '-map', '[a]', '-t', d.toFixed(4), '-r', String(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out]);
      console.log(out + '  ' + d.toFixed(1) + ' giây, ' + st.length + ' khung chữ, ' + (fs.statSync(out).size / 1048576).toFixed(1) + ' MB');
    }
    if (errors.length) throw new Error('Trang khung báo lỗi:\n' + errors.join('\n'));
  } finally { await browser.close(); }
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log('Cả tập ' + built.length.toFixed(1) + ' giây = ' + shorts.map(s => s.length.toFixed(1)).join(' + ') + ' giây');
})().catch(e => { console.error(e.message || e); process.exit(1); });
