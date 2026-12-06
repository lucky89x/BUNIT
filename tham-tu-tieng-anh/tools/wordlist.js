// Writes tu-vung-vu-an-1.md: every word and sentence pattern the case teaches, for a teacher to check.
// Run: node tools/wordlist.js
const fs = require('node:fs');
const path = require('node:path');
const TT = require('../tests/load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'cases/tu-dien.js', 'cases/chung.js', 'cases/trophy/data.js', 'cases/trophy/story.js');
const C = TT.cases.trophy;
const out = [];
out.push('# Từ vựng và mẫu câu — Vụ án 1: ' + C.title + ' (' + C.titleVi + ')', '');
out.push('Danh sách này được tạo tự động từ nội dung game (chạy `node tools/wordlist.js`). Dùng để giáo viên rà soát, đối chiếu với sách giáo khoa trước khi cho học sinh chơi.', '',
  '**Chưa kiểm tra:** các từ và mẫu câu được chọn theo chủ đề của Tiếng Anh 6 nhưng chưa được đối chiếu từng mục với sách Global Success; phiên âm và câu ví dụ cũng chưa có giáo viên tiếng Anh duyệt.', '');
out.push('## ' + Object.keys(C.vocab).length + ' từ khoá của vụ án', '', '| # | Từ | Phiên âm | Nghĩa | Câu ví dụ | Dịch |', '|---|---|---|---|---|---|');
Object.values(C.vocab).forEach((v, i) => out.push(`| ${i + 1} | **${v.en}** | ${v.ipa} | ${v.vi} | ${v.ex} | ${v.exVi} |`));
out.push('', '## ' + Object.keys(C.lessons).length + ' mẫu câu (Góc học tập)', '');
for (const l of Object.values(C.lessons)) {
  out.push('### ' + l.title, '');
  for (const b of l.body) out.push('- ' + b);
  out.push('');
  for (const e of l.examples) out.push('> ' + e[0] + ' — *' + e[1] + '*', '>');
  out.pop(); out.push('');
}
const kinds = {};
for (const ch of TT.state.challenges(C)) kinds[ch.type] = (kinds[ch.type] || 0) + 1;
const names = { mcq: 'Chọn đáp án đúng (kể cả nghe và chọn)', fill: 'Điền từ còn thiếu', order: 'Xếp từ thành câu', read: 'Đọc chứng cứ', write: 'Tự viết câu', contra: 'Tìm mâu thuẫn', timeline: 'Xếp dòng thời gian' };
out.push('## ' + TT.state.challenges(C).length + ' thử thách', '');
for (const k in kinds) out.push('- ' + (names[k] || k) + ': ' + kinds[k]);
out.push('', '## Các từ khác xuất hiện trong lời thoại', '', 'Ngoài từ khoá, học sinh bấm vào từ nào trong game cũng xem được nghĩa. Từ điển kèm theo vụ án có ' + Object.keys(C.dict).length + ' từ thông dụng.', '');
fs.writeFileSync(path.join(__dirname, '..', 'tu-vung-vu-an-1.md'), out.join('\n'));
console.log('wrote tu-vung-vu-an-1.md');
