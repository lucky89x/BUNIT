// Gom mọi thứ cần đăng YouTube của một tập vào hai thư mục (và hai tệp zip) để đưa cho Claude Desktop đăng:
//
//   node tools/phim/goi.js tap-01 [--bia b]
//     phim/ban-dung/tap-01/dang-youtube-tap-01/          video cả tập, ảnh bìa, tiêu đề, mô tả, thẻ, lời nhắc
//     phim/ban-dung/tap-01/dang-youtube-tap-01-shorts/   mỗi video ngắn một thư mục: video, ảnh bìa, tiêu đề, mô tả
//
// Trước đó: quay cả tập (quay.js), chụp ảnh bìa (bia.js), cắt video ngắn (ngan.js). Chữ của video cả tập lấy
// từ phim/dang-tai/tap-01.md (tiêu đề đầu tiên trong dấu `…`, khối ``` thứ nhất là mô tả, thứ hai là thẻ).
// Chữ của video ngắn lấy từ film.shorts trong kịch bản. Cần lệnh zip.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..', '..');
const args = process.argv.slice(2), tap = args[0];
const opt = (name, fallback) => { const i = args.indexOf('--' + name); return i < 0 ? fallback : args[i + 1]; };
if (!tap || tap.startsWith('--')) { console.error('Cách dùng: node tools/phim/goi.js tap-01 [--bia a|b|c]'); process.exit(1); }
const OUT = path.join(ROOT, 'phim', 'ban-dung', tap);
const CASE = (/\bcase: '([a-z0-9]+)'/.exec(fs.readFileSync(path.join(ROOT, 'phim', tap + '.js'), 'utf8')) || [])[1];
for (const f of ['js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/core/opening.js', 'cases/tu-dien.js', 'cases/chung.js', 'cases/' + CASE + '/data.js', 'cases/' + CASE + '/story.js', 'phim/may-quay.js', 'phim/' + tap + '.js']) require(path.join(ROOT, f));
if (fs.existsSync(path.join(OUT, 'loi.js'))) require(path.join(OUT, 'loi.js'));
const TT = globalThis.TT, film = TT.films[tap], C = TT.cases[CASE];
const shorts = TT.filmCore.shorts(film, TT.filmCore.build(film, (TT.filmHeard || {})[tap]));
const number = +tap.replace(/\D/g, ''), PLACE = 'D:\\youtube\\' + tap;

const need = f => { if (!fs.existsSync(f)) throw new Error('Thiếu tệp: ' + f); return f; };
const put = (dir, name, text) => fs.writeFileSync(path.join(dir, name), text.replace(/\s+$/, '') + '\n');
const fresh = dir => { fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true }); return dir; };
const zip = dir => {
  const file = dir + '.zip';
  fs.rmSync(file, { force: true });
  const r = spawnSync('zip', ['-q', '-0', '-r', path.basename(file), path.basename(dir)], { cwd: path.dirname(dir), encoding: 'utf8' });
  if (r.status !== 0) throw new Error('zip hỏng: ' + r.stderr);
  console.log(file + '  ' + (fs.statSync(file).size / 1048576).toFixed(0) + ' MB');
};
const RULES = 'Không đổi câu chữ trong tiêu đề và mô tả. Không bấm Công khai, không xoá video hay sửa gì khác trên kênh.';

// ---- video cả tập ---------------------------------------------------------------------------------------
(() => {
  const md = fs.readFileSync(need(path.join(ROOT, 'phim', 'dang-tai', tap + '.md')), 'utf8');
  const title = (/^\d+\.\s+`([^`]+)`/m.exec(md) || [])[1], blocks = [...md.matchAll(/```\n([\s\S]*?)```/g)].map(m => m[1]);
  if (!title || blocks.length < 2) throw new Error('phim/dang-tai/' + tap + '.md thiếu tiêu đề, mô tả hoặc thẻ');
  if (title.length > 100) throw new Error('Tiêu đề dài quá 100 ký tự: ' + title);
  const dir = fresh(path.join(OUT, 'dang-youtube-' + tap));
  fs.copyFileSync(need(path.join(OUT, tap + '.mp4')), path.join(dir, '1-video.mp4'));
  fs.copyFileSync(need(path.join(OUT, 'bia-' + opt('bia', 'b') + '.png')), path.join(dir, '2-anh-bia.png'));
  put(dir, '3-tieu-de.txt', title);
  put(dir, '4-mo-ta.txt', blocks[0].split('\n').filter(l => !/dán đường dẫn/.test(l)).join('\n').replace(/\n{3,}/g, '\n\n'));
  put(dir, '5-the.txt', blocks[1]);
  put(dir, '0-LOI-NHAC-CHO-CLAUDE.txt', `Hãy đăng video lên YouTube giúp tôi bằng Chrome (tôi đã đăng nhập sẵn YouTube).
Các tệp nằm trong thư mục ${PLACE}\\dang-youtube-${tap}\\ (nếu tôi để chỗ khác, tôi sẽ nói lại đường dẫn).

1. Mở https://studio.youtube.com , bấm Tạo > Tải video lên, chọn tệp 1-video.mp4.
   Nếu bạn không tự chọn được tệp trong hộp thoại của Windows thì dừng lại bảo tôi chọn.
2. Tiêu đề: chép nguyên văn từ tệp 3-tieu-de.txt.
3. Mô tả: chép nguyên văn từ tệp 4-mo-ta.txt.
4. Hình thu nhỏ: tải lên tệp 2-anh-bia.png.
   Nếu YouTube báo chưa được dùng hình thu nhỏ riêng thì bảo tôi xác minh số điện thoại của kênh.
5. Danh sách phát: chọn "Thám Tử Tiếng Anh – Trọn bộ" (chưa có thì tạo mới).
6. Đối tượng người xem: chọn "Có, nội dung này dành cho trẻ em".
7. Bấm "Hiện thêm":
   - Nội dung bị chỉnh sửa hoặc tổng hợp: Không.
   - Thẻ: chép từ tệp 5-the.txt.
   - Ngôn ngữ video: Tiếng Việt. Danh mục: Giáo dục.
8. Các bước Thành phần video và Kiểm tra: bấm Tiếp, không thêm gì.
9. Chế độ hiển thị: chọn KHÔNG CÔNG KHAI rồi bấm Lưu. Không chọn Công khai.
10. Gửi tôi đường dẫn video và báo lại những ô nào bạn không điền được.

${RULES}`);
  zip(dir);
})();

// ---- các video ngắn -------------------------------------------------------------------------------------
(() => {
  if (!shorts.length) return;
  const dir = fresh(path.join(OUT, 'dang-youtube-' + tap + '-shorts'));
  for (const s of shorts) {
    const d = path.join(dir, 'phan-' + s.n);
    fs.mkdirSync(d);
    fs.copyFileSync(need(path.join(OUT, 'ngan', 'phan-' + s.n + '.mp4')), path.join(d, 'video.mp4'));
    fs.copyFileSync(need(path.join(OUT, 'ngan', 'phan-' + s.n + '.png')), path.join(d, 'anh-bia.png'));
    const title = s.name + ' | Thám Tử Tiếng Anh Tập ' + number + ' – Phần ' + s.n + '/' + s.of + ' #shorts';
    if (title.length > 100) throw new Error('Tiêu đề video ngắn ' + s.n + ' dài quá 100 ký tự: ' + title);
    put(d, 'tieu-de.txt', title);
    put(d, 'mo-ta.txt', `${s.name}
Phần ${s.n}/${s.of} của Tập ${number}: ${film.title} (${film.titleEn}).${s.n < s.of ? ' Xem tiếp Phần ' + (s.n + 1) + ' trên kênh nhé!' : ' Xem trọn tập trên kênh nhé!'}

Phim hoạt hình học tiếng Anh lớp ${C.grade} – Unit ${C.unit}. Lời thoại tiếng Việt, chữ trên hình tiếng Anh. Giọng đọc trong phim là giọng máy.

#shorts #tienganhlop${C.grade} #hoctienganh #thamtutienganh`);
  }
  put(dir, '0-LOI-NHAC-CHO-CLAUDE.txt', `Hãy đăng ${shorts.length} video ngắn (YouTube Shorts) lên YouTube giúp tôi bằng Chrome (tôi đã đăng nhập sẵn YouTube).
Các tệp nằm trong thư mục ${PLACE}\\dang-youtube-${tap}-shorts\\ (nếu tôi để chỗ khác, tôi sẽ nói lại đường dẫn).
Trong đó có ${shorts.length} thư mục con: ${shorts.map(s => 'phan-' + s.n).join(', ')}. Mỗi thư mục là một video; làm lần lượt theo đúng thứ tự đó.

Với từng thư mục phan-N:
1. Mở https://studio.youtube.com , bấm Tạo > Tải video lên, chọn tệp video.mp4 trong thư mục đó.
   Nếu bạn không tự chọn được tệp trong hộp thoại của Windows thì dừng lại bảo tôi chọn.
2. Tiêu đề: chép nguyên văn từ tieu-de.txt. Mô tả: chép nguyên văn từ mo-ta.txt.
3. Hình thu nhỏ: nếu có ô tải hình thu nhỏ thì tải tệp anh-bia.png; không có thì bỏ qua bước này.
4. Danh sách phát: chọn "Thám Tử Tiếng Anh – Shorts" (chưa có thì tạo mới).
5. Đối tượng người xem: chọn "Có, nội dung này dành cho trẻ em".
6. Bấm "Hiện thêm": Nội dung bị chỉnh sửa hoặc tổng hợp: Không. Ngôn ngữ video: Tiếng Việt. Danh mục: Giáo dục.
7. Các bước Thành phần video và Kiểm tra: bấm Tiếp, không thêm gì.
8. Chế độ hiển thị: chọn KHÔNG CÔNG KHAI rồi bấm Lưu. Không chọn Công khai.

Xong cả ${shorts.length} video thì gửi tôi danh sách đường dẫn theo thứ tự, và báo lại những ô nào bạn không điền được.

${RULES}`);
  zip(dir);
})();
