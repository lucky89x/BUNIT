// Writes tu-vung-mua-1.md: every word and sentence pattern each case of Season 1 teaches, in the order the
// cases open, for a parent or teacher to check against the textbook.
// Run: node tools/wordlist.js
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const dirs = fs.readdirSync(path.join(root, 'cases'), { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name)
  .filter(id => fs.existsSync(path.join(root, 'cases', id, 'story.js')));
const TT = require('../tests/load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'cases/tu-dien.js', 'cases/chung.js',
  ...dirs.flatMap(id => ['cases/' + id + '/data.js', 'cases/' + id + '/story.js']));
const cases = Object.values(TT.cases).sort((a, b) => a.order - b.order);
const kindVi = { mcq: 'Chọn đáp án đúng (kể cả nghe và chọn)', fill: 'Điền từ còn thiếu', order: 'Xếp từ thành câu', read: 'Đọc chứng cứ', write: 'Tự viết câu', contra: 'Tìm mâu thuẫn', timeline: 'Xếp dòng thời gian', accuse: 'Kết luận ai là thủ phạm' };
// Labels as the city shows them (js/world/city.js): add-ons say "Vụ bổ sung" and the units they review.
const label = C => (C.addon ? 'Vụ bổ sung' : C.side ? 'Chuyện nhỏ' : 'Vụ ' + C.order);
const unitOf = C => (Array.isArray(C.units) && C.units.length === 2 ? 'Ôn Unit ' + (C.units[0] === C.units[1] ? C.units[0] : C.units[0] + '–' + C.units[1]) : 'Unit ' + C.unit);
const out = [];
out.push('# Từ vựng và mẫu câu — Mùa 1: Người Gấp Hạc Giấy', '',
  'Danh sách này được tạo tự động từ nội dung game (chạy `node tools/wordlist.js`), xếp theo thứ tự các vụ án mở. Dùng để phụ huynh, giáo viên rà soát, đối chiếu với sách giáo khoa trước khi cho học sinh chơi.', '',
  '**Chưa kiểm tra:** các từ và mẫu câu được chọn theo chủ đề của Tiếng Anh 6 (Global Success) nhưng chưa được đối chiếu từng mục với sách; phiên âm và câu ví dụ cũng chưa có giáo viên tiếng Anh duyệt.', '');
out.push('## Mục lục', '');
for (const C of cases) out.push('- ' + label(C) + ' · ' + unitOf(C) + ': **' + C.title + '** (' + C.titleVi + ') — ' + Object.keys(C.vocab).length + ' từ, ' + Object.keys(C.lessons).length + ' mẫu câu, ' + TT.state.challenges(C).length + ' thử thách');
out.push('');
for (const C of cases) {
  out.push('---', '', '## ' + label(C) + ' · ' + unitOf(C) + ': ' + C.title + ' (' + C.titleVi + ')', '');
  if (C.focus) out.push('*Luyện:* ' + [].concat(C.focus).join(' · '), '');
  out.push('### ' + Object.keys(C.vocab).length + ' từ khoá', '', '| # | Từ | Phiên âm | Nghĩa | Câu ví dụ | Dịch |', '|---|---|---|---|---|---|');
  Object.values(C.vocab).forEach((v, i) => out.push(`| ${i + 1} | **${v.en}** | ${v.ipa} | ${v.vi} | ${v.ex} | ${v.exVi} |`));
  out.push('', '### ' + Object.keys(C.lessons).length + ' mẫu câu (Góc học tập)', '');
  for (const l of Object.values(C.lessons)) {
    out.push('#### ' + l.title, '');
    for (const b of l.body) out.push('- ' + b);
    out.push('');
    for (const e of l.examples) out.push('> ' + e[0] + ' — *' + e[1] + '*', '>');
    out.pop(); out.push('');
  }
  const kinds = {};
  for (const ch of TT.state.challenges(C)) kinds[ch.type] = (kinds[ch.type] || 0) + 1;
  out.push('### ' + TT.state.challenges(C).length + ' thử thách', '');
  for (const k in kinds) out.push('- ' + (kindVi[k] || k) + ': ' + kinds[k]);
  out.push('');
}
fs.writeFileSync(path.join(root, 'tu-vung-mua-1.md'), out.join('\n'));
console.log('wrote tu-vung-mua-1.md (' + cases.length + ' cases)');
