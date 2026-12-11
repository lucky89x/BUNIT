// Case "The Red Pencil Case" — a short case (about 20 minutes) for Global Success 6, Unit 1: My New School.
// Present simple only. World data: people, rooms, clues, documents, vocabulary, lessons. The story is in story.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.pencil = {
    id: 'pencil',
    title: 'The Red Pencil Case',
    titleVi: 'Hộp bút màu đỏ',
    grade: 6, unit: 1, order: 1, size: 'short', place: 'school', minutes: 20, cover: 'pc_found',
    focus: 'Đồ dùng học tập · thì hiện tại đơn · always, usually, sometimes, never',
    blurb: 'Tuần đầu ở trường mới, hộp bút của Lan bỗng không còn trong cặp. Nó đang ở đâu?',
    start: { room: 'class6a', x: 6.5, y: 3.4 },
    culprit: 'minh',
    names: ['Mai', 'Lan', 'Minh', 'Nam', 'Xu', 'Dong', 'Ms', 'Mr', 'Monday', 'English', 'Maths', 'PE', 'Science', 'MINH', 'Phong', 'Bach', 'Dang'],
    ranks: [
      { min: 0, title: 'Thám tử tập sự' },
      { min: 110, title: 'Thám tử nhí' },
      { min: 160, title: 'Thám tử tài ba' },
      { min: 195, title: 'Thám tử lừng danh' },
    ],
  };

  const LOOK = TT.cast.looks;
  C.people = {
    mai: { name: 'Ms. Mai', role: 'Cô giáo tiếng Anh, cố vấn Câu lạc bộ Thám tử', about: 'Cô Mai nhờ bạn giúp Lan tìm hộp bút.', look: LOOK.mai },
    lan: { name: 'Lan', role: 'Lớp 6A, bạn cùng lớp', about: 'Lan thích mèo và rất giữ gìn đồ dùng học tập. Hộp bút của Lan vừa biến mất.', look: LOOK.lan },
    nam: { name: 'Nam', role: 'Lớp 6A, học sinh mới', suspect: true, about: 'Ít nói. Giờ ra chơi Nam thường đọc sách ở thư viện.', look: LOOK.nam },
    minh: { name: 'Minh', role: 'Lớp 6A, mê bóng đá', suspect: true, about: 'Vui vẻ nhưng hay vội. Giờ ra chơi nào Minh cũng chạy ra sân đá bóng.', look: LOOK.minh },
    phong: { name: 'Phong', role: 'Lớp 6B, tự nhận là thám tử', about: 'Xuất hiện ở cửa lớp khi vụ án vừa khép lại. Phong nói lần sau sẽ tìm ra đáp án trước bạn.', look: LOOK.phong },
  };
  C.playerLooks = TT.cast.detectives;
  C.statements = {};

  // Rooms are 20 x 9 tiles with a wall all round (see cases/trophy/data.js for the shapes).
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    class6a: {
      name: 'Classroom 6A', nameVi: 'Lớp 6A', floor: 'ceramic', wall: '#e9dcc3', wallStyle: 'school',
      doors: [{ x: 3, y: 8, to: 'corridor', tx: 3, ty: 1 }],
      props: [
        P('board', 10, 0.5, 6, 0.8, { flat: true, text: ['Unit 1: My New School', 'Monday'] }), P('window', 3.5, 0.5, 2, 0.7, { flat: true }), P('window', 17.3, 0.5, 2, 0.7, { flat: true }),
        P('tdesk', 10, 1.9, 2.4, 1),
        P('desk', 9, 4.6, 1.6, 0.9), P('desk', 12, 4.6, 1.6, 0.9), P('desk', 15, 4.6, 1.6, 0.9),
        P('desk', 6, 6.6, 1.6, 0.9), P('desk', 9, 6.6, 1.6, 0.9), P('desk', 12, 6.6, 1.6, 0.9),
        P('plant', 1.5, 1.5, 0.8, 0.8), P('cshelf', 18.3, 2.6, 1, 2),
      ],
    },
    corridor: {
      name: 'Corridor', nameVi: 'Hành lang', floor: 'terrazzo', wall: '#f1dc95', wallStyle: 'plain',
      doors: [
        { x: 3, y: 0, to: 'class6a', tx: 3, ty: 7, label: '6A' }, { x: 13, y: 0, to: 'library', tx: 10, ty: 7, label: 'Library' },
        { x: 10, y: 8, to: 'playground', tx: 10, ty: 1, label: 'Playground' },
      ],
      props: [
        P('bench', 4, 7.4, 3, 0.8), P('bench', 15, 7.4, 3, 0.8), P('plant', 1.5, 1.5, 0.8, 0.8), P('plant', 18.5, 7.4, 0.8, 0.8),
        P('lockers', 7.6, 1.5, 2.6, 1), P('rug', 10, 4.5, 14, 1.6, { flat: true }),
      ],
    },
    library: {
      name: 'Library', nameVi: 'Thư viện', floor: 'parquet', wall: '#b98a5c', wallStyle: 'wood',
      doors: [{ x: 10, y: 8, to: 'corridor', tx: 13, ty: 1 }],
      props: [
        P('shelf', 8.5, 1.5, 3, 1), P('shelf', 12, 1.5, 3, 1), P('shelf', 17.8, 3, 1, 3),
        P('table', 6.5, 5.2, 3, 1.3), P('table', 14.5, 6.2, 3, 1),
        P('counter', 3.5, 2.9, 3, 0.9), P('plant', 1.5, 7.4, 0.8, 0.8), P('window', 4, 0.5, 2, 0.7, { flat: true }),
      ],
    },
    playground: {
      name: 'Playground', nameVi: 'Sân trường', floor: 'yard', wall: '#b9c7a0', outdoor: true, around: 'school',
      doors: [{ x: 10, y: 0, to: 'corridor', tx: 10, ty: 7, label: 'School' }],
      props: [
        P('path', 10, 2.6, 2, 3.2, { flat: true }), P('path', 10, 4.5, 18, 1.2, { flat: true }),
        P('tree', 3, 2, 1.4, 1.4), P('tree', 16.8, 1.8, 1.4, 1.4), P('tree', 17, 6.8, 1.4, 1.4),
        P('goal', 4.5, 7.3, 3, 0.9), P('bench', 13.6, 2.2, 2.4, 0.7), P('flag', 11.7, 2.4, 0.5, 0.5),
        P('bush', 6.5, 1.5, 1.6, 0.7), P('ball', 7.4, 6.2, 0.4, 0.4, { flat: true }),
      ],
    },
  };

  // Clue ids start with pc_: clue pictures of all cases share one table.
  C.clues = {
    pc_sticker: { en: 'cat stickers', vi: 'hình dán con mèo', desc: 'Lan likes cats. She puts cat stickers on her things.', descVi: 'Lan thích mèo. Bạn ấy dán hình mèo lên đồ dùng của mình.', where: 'Classroom 6A' },
    pc_timetable: { en: 'timetable', vi: 'thời khoá biểu', desc: 'Break time is at 9:05. After break time, class 6A has PE.', descVi: 'Giờ ra chơi lúc 9:05. Sau giờ ra chơi, lớp 6A học Thể dục.', where: 'Classroom 6A', doc: 'pc_timetable' },
    pc_found: { en: 'red pencil case', vi: 'hộp bút màu đỏ', desc: 'A red pencil case in Minh’s school bag. It has a cat sticker on it.', descVi: 'Một hộp bút màu đỏ trong cặp của Minh. Trên đó có hình dán con mèo.', where: 'Playground' },
    pc_minh: { en: 'Minh’s pencil case', vi: 'hộp bút của Minh', desc: 'A red pencil case under Minh’s desk. It does not have a sticker.', descVi: 'Một hộp bút màu đỏ dưới gầm bàn của Minh. Nó không có hình dán.', where: 'Classroom 6A' },
  };

  C.docs = {
    pc_timetable: {
      title: 'CLASS 6A — MONDAY', kind: 'table',
      head: ['Time', 'Subject'],
      rows: [['7:30', 'Maths'], ['8:20', 'English'], ['9:05', 'Break time'], ['9:25', 'PE'], ['10:15', 'Science']],
      vi: ['LỚP 6A — THỨ HAI', 'Cột: Giờ · Môn học', '7:30 — Toán', '8:20 — Tiếng Anh', '9:05 — Giờ ra chơi', '9:25 — Thể dục', '10:15 — Khoa học'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    classmate: V('classmate', '/ˈklɑːsmeɪt/', 'bạn cùng lớp', 'Lan is my classmate.', 'Lan là bạn cùng lớp của tớ.', ['classmates']),
    pencil_case: V('pencil case', '/ˈpensl keɪs/', 'hộp bút', 'My pencil case is red.', 'Hộp bút của tớ màu đỏ.', ['pencil cases']),
    school_bag: V('school bag', '/ˈskuːl bæɡ/', 'cặp sách', 'My books are in my school bag.', 'Sách của tớ ở trong cặp.', ['school bags']),
    sticker: V('sticker', '/ˈstɪkə/', 'hình dán', 'I have a cat sticker.', 'Tớ có một hình dán con mèo.', ['stickers']),
    calculator: V('calculator', '/ˈkælkjuleɪtə/', 'máy tính cầm tay', 'I need a calculator for maths.', 'Tớ cần máy tính cho môn Toán.', ['calculators']),
    notebook: V('notebook', '/ˈnəʊtbʊk/', 'quyển vở', 'I write in my notebook.', 'Tớ viết vào vở.', ['notebooks']),
    compass: V('compass', '/ˈkʌmpəs/', 'com-pa', 'I draw circles with a compass.', 'Tớ vẽ hình tròn bằng com-pa.', ['compasses']),
    rubber: V('rubber', '/ˈrʌbə/', 'cục tẩy', 'Can I use your rubber?', 'Tớ dùng cục tẩy của cậu được không?', ['rubbers']),
    timetable: V('timetable', '/ˈtaɪmteɪbl/', 'thời khoá biểu', 'The timetable is on the wall.', 'Thời khoá biểu ở trên tường.', ['timetables']),
    break_time: V('break time', '/ˈbreɪk taɪm/', 'giờ ra chơi', 'We play football at break time.', 'Chúng tớ đá bóng vào giờ ra chơi.'),
    always: V('always', '/ˈɔːlweɪz/', 'luôn luôn', 'I always do my homework.', 'Tớ luôn luôn làm bài tập về nhà.'),
    usually: V('usually', '/ˈjuːʒuəli/', 'thường thường', 'She usually walks to school.', 'Bạn ấy thường đi bộ đến trường.'),
    sometimes: V('sometimes', '/ˈsʌmtaɪmz/', 'thỉnh thoảng', 'We sometimes play chess.', 'Thỉnh thoảng chúng tớ chơi cờ.'),
    never: V('never', '/ˈnevə/', 'không bao giờ', 'He never goes to bed late.', 'Cậu ấy không bao giờ đi ngủ muộn.'),
    mistake: V('mistake', '/mɪˈsteɪk/', 'sự nhầm lẫn, lỗi', 'Sorry, it is my mistake.', 'Xin lỗi, đó là lỗi của tớ.', ['mistakes']),
  };

  const L = (title, body, examples, quick) => ({ title, body, examples, quick });
  const Q = (id, q, opts) => ({ id, type: 'mcq', q, opts: opts.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] })) });
  C.lessons = {
    pres: L('Thì hiện tại đơn', [
      'Dùng để nói về việc thường xảy ra, thói quen, sự thật.',
      'I / You / We / They + động từ nguyên mẫu: I have a red pencil case.',
      'He / She / It + động từ thêm -s hoặc -es: She has a red pencil case. He plays football.',
      'Đặc biệt: have → has · go → goes · do → does.',
      'Câu hỏi: Do you…? · Does he / she…? Phủ định: don’t / doesn’t + động từ nguyên mẫu.',
    ], [['I have a new calculator.', 'Tớ có một cái máy tính mới.'], ['Lan likes cats.', 'Lan thích mèo.'], ['Do you have a rubber?', 'Cậu có cục tẩy không?'], ['Minh doesn’t have a compass.', 'Minh không có com-pa.']],
    Q('pq_pres', 'Chọn câu đúng.', [['Lan likes cats.', 1], ['Lan like cats.', 'Chủ ngữ là Lan (she) nên động từ phải thêm -s: likes.'], ['Lan liking cats.', 'Thì hiện tại đơn không dùng dạng -ing một mình. Với Lan (she): likes.']])),
    freq: L('always · usually · sometimes · never', [
      'Các từ này cho biết một việc xảy ra thường xuyên đến mức nào.',
      'always = luôn luôn (lần nào cũng vậy) · usually = thường thường (hầu hết các lần)',
      'sometimes = thỉnh thoảng (lúc có lúc không) · never = không bao giờ',
      'Vị trí: đứng TRƯỚC động từ thường (I always walk), nhưng đứng SAU am / is / are (He is never late).',
    ], [['Minh always plays football at break time.', 'Giờ ra chơi Minh luôn luôn đá bóng.'], ['Nam usually reads in the library.', 'Nam thường đọc sách ở thư viện.'], ['I sometimes ride my bike to school.', 'Thỉnh thoảng tớ đạp xe đến trường.'], ['Lan is never late.', 'Lan không bao giờ đi muộn.']],
    Q('pq_freq', 'Ngày nào Minh cũng đá bóng, không nghỉ ngày nào. Chọn câu đúng.', [['Minh always plays football.', 1], ['Minh sometimes plays football.', '“sometimes” là thỉnh thoảng. Ngày nào cũng đá thì là “always”.'], ['Minh never plays football.', '“never” là không bao giờ, trái hẳn với ý của câu.']])),
  };

  // ---- this case's part of the long story (cases/mua-1.js) -------------------------------------------
  C.notes = [
    { id: 'pc_bakery', thread: 'bakery', text: 'Lan mời em Chủ nhật tới nhà bạn ấy chơi. Nhà Lan có một tiệm bánh trên phố Bạch Đằng, ngay cạnh nhà em.' },
    { id: 'pc_phong', thread: 'phong', text: 'Phong lớp 6B cũng tự nhận là thám tử. Bạn ấy nói lần sau sẽ tìm ra đáp án trước em.' },
  ];

  // Words of this case on top of the shared dictionary.
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
maths=môn Toán
pe=môn Thể dục (physical education)
science=môn Khoa học
subject=môn học
monday=thứ Hai
circles=hình tròn (số nhiều)
draw=vẽ
robots=rô-bốt (số nhiều)
bike=xe đạp
ride=đi (xe đạp), cưỡi
chess=cờ vua
homework=bài tập về nhà
late=muộn
bed=giường
walks=đi bộ
runs=chạy
sure=được chứ, chắc chắn rồi
maybe=có lẽ
checks=kiểm tra
check=kiểm tra
wall=bức tường
mum=mẹ
after=sau, sau khi
bench=ghế dài
colour=màu sắc
desk=bàn học
detective=thám tử
favourite=yêu thích nhất
library=thư viện
next=kế bên (next to: bên cạnh); tiếp theo
playground=sân trường, sân chơi
quiet=yên tĩnh
star=ngôi sao
under=ở dưới
case=vụ án; cái hộp
closed=đã khép lại; đóng
problem=vấn đề, rắc rối
help=giúp đỡ
`));
})();
