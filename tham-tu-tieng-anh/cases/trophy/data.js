// Case 1 — The Missing Trophy. World data: people, rooms, clues, documents, vocabulary, lessons.
// The story itself (who says what, challenges, chapters) is in story.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.trophy = {
    id: 'trophy',
    title: 'The Missing Trophy',
    titleVi: 'Chiếc cúp biến mất',
    grade: 6, unit: 8, order: 9, size: 'big', place: 'school', needs: 1, minutes: 75, cover: 'trophy',
    focus: 'quá khứ đơn',
    blurb: 'Chiếc cúp vàng của trường biến mất ngay trước Ngày hội thể thao. Ai đã lấy nó?',
    start: { room: 'class6a', x: 6.5, y: 3.5 },
    culprit: 'nam',
    names: ['Mai', 'Long', 'Hoa', 'Minh', 'Phong', 'Lan', 'Nam', 'Xu', 'Dong', 'Anh', 'Mr', 'Ms', 'VND'],
    ranks: [
      { min: 0, title: 'Thám tử tập sự' },
      { min: 400, title: 'Thám tử' },
      { min: 560, title: 'Thám tử tài ba' },
      { min: 680, title: 'Thám tử lừng danh' },
    ],
  };

  // look: colours and features used to draw both the walking figure and the close-up portrait.
  const LOOK = TT.cast.looks;
  C.people = {
    mai: { name: 'Ms. Mai', role: 'Cô giáo tiếng Anh, cố vấn Câu lạc bộ Thám tử', about: 'Cô Mai giao vụ án cho bạn và luôn sẵn sàng giảng lại bài.',
      look: LOOK.mai },
    long: { name: 'Mr. Long', role: 'Bác bảo vệ', about: 'Bác Long giữ tất cả chìa khoá của trường. Bác là người phát hiện chiếc cúp biến mất.',
      look: LOOK.long },
    hoa: { name: 'Ms. Hoa', role: 'Cô thủ thư', about: 'Cô Hoa quản lý thư viện và biết rõ thói quen đọc sách của học sinh.',
      look: LOOK.hoa },
    minh: { name: 'Minh', role: 'Lớp 6A, đội trưởng đội bóng', suspect: true, about: 'Cao, khoẻ, tự tin. Tháng trước đội 6A thua đội 6B trong trận chung kết.',
      look: LOOK.minh },
    phong: { name: 'Phong', role: 'Lớp 6B, tiền đạo', suspect: true, about: 'Vui tính, hay khoe. Đội 6B của Phong đang giữ chức vô địch.',
      look: LOOK.phong },
    lan: { name: 'Lan', role: 'Lớp 6A, câu lạc bộ mỹ thuật', suspect: true, about: 'Nhỏ nhắn, khéo tay. Đang vẽ băng rôn cho Ngày hội thể thao.',
      look: LOOK.lan },
    nam: { name: 'Nam', role: 'Lớp 6A, học sinh mới', suspect: true, about: 'Nhỏ người, ít nói, thích rô-bốt và chụp ảnh.',
      look: LOOK.nam },
  };
  C.playerLooks = TT.cast.detectives;

  // Rooms are 20 x 9 tiles with a wall all round. Positions are in tiles; (1,1) is the top-left corner of the floor.
  // props: {k: kind, x, y: centre, w, h: size in tiles, flat: can be walked over}
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    class6a: {
      name: 'Classroom 6A', nameVi: 'Lớp 6A', floor: 'ceramic', wall: '#e9dcc3', wallStyle: 'school',
      doors: [{ x: 3, y: 8, to: 'corridor', tx: 3, ty: 1 }],
      props: [
        P('board', 10, 0.5, 6, 0.8, { flat: true, text: ['Unit 8: Sports and Games', 'Thursday'] }), P('window', 3.5, 0.5, 2, 0.7, { flat: true }), P('window', 16.5, 0.5, 2, 0.7, { flat: true }),
        P('tdesk', 10, 1.9, 2.4, 1),
        P('desk', 6, 4.6, 1.6, 0.9), P('desk', 9, 4.6, 1.6, 0.9), P('desk', 12, 4.6, 1.6, 0.9), P('desk', 15, 4.6, 1.6, 0.9),
        P('desk', 6, 6.6, 1.6, 0.9), P('desk', 9, 6.6, 1.6, 0.9), P('desk', 12, 6.6, 1.6, 0.9), P('desk', 15, 6.6, 1.6, 0.9),
        P('plant', 1.5, 1.5, 0.8, 0.8),
      ],
    },
    corridor: {
      name: 'Corridor', nameVi: 'Hành lang', floor: 'terrazzo', wall: '#f1dc95', wallStyle: 'plain',
      doors: [
        { x: 3, y: 0, to: 'class6a', tx: 3, ty: 7, label: '6A' }, { x: 8, y: 0, to: 'trophy', tx: 10, ty: 7, label: 'Trophy Room' },
        { x: 13, y: 0, to: 'library', tx: 10, ty: 7, label: 'Library' }, { x: 17, y: 0, to: 'art', tx: 10, ty: 7, label: 'Art Room' },
        { x: 10, y: 8, to: 'playground', tx: 10, ty: 1, label: 'Playground' },
      ],
      props: [
        P('bench', 4, 7.4, 3, 0.8), P('bench', 15, 7.4, 3, 0.8), P('plant', 1.5, 1.5, 0.8, 0.8), P('plant', 18.5, 7.4, 0.8, 0.8),
        P('rug', 10, 4.5, 14, 1.6, { flat: true }),
      ],
    },
    trophy: {
      name: 'Trophy Room', nameVi: 'Phòng truyền thống', floor: 'carpet', wall: '#c9a27a', wallStyle: 'damask',
      doors: [{ x: 10, y: 8, to: 'corridor', tx: 8, ty: 1 }],
      props: [
        P('cups', 17.8, 3, 1, 3), P('cups', 17.8, 6.3, 1, 2), P('plant', 1.5, 7.4, 0.8, 0.8),
        P('rug', 10, 4.7, 5, 3, { flat: true }), P('rope', 10, 2.45, 4.4, 0.25, { flat: true }),
      ],
    },
    library: {
      name: 'Library', nameVi: 'Thư viện', floor: 'parquet', wall: '#b98a5c', wallStyle: 'wood',
      doors: [{ x: 10, y: 8, to: 'corridor', tx: 13, ty: 1 }],
      props: [
        P('shelf', 8.5, 1.5, 3, 1), P('shelf', 12, 1.5, 3, 1), P('shelf', 17.8, 3, 1, 3),
        P('shelf', 14.5, 4.4, 3, 0.9), P('table', 7.5, 5.2, 3, 1.3), P('table', 14.5, 6.6, 3, 1),
        P('counter', 3.5, 2.9, 3, 0.9), P('plant', 1.5, 7.4, 0.8, 0.8), P('window', 4, 0.5, 2, 0.7, { flat: true }),
      ],
    },
    art: {
      name: 'Art Room', nameVi: 'Phòng mỹ thuật', floor: 'paint', wall: '#f0e4d6', wallStyle: 'cork',
      doors: [{ x: 10, y: 8, to: 'corridor', tx: 17, ty: 1 }],
      props: [
        P('banner', 5.5, 4.9, 5, 1.4, { flat: true }), P('easel', 2, 1.8, 1, 1.2), P('easel', 3.6, 1.8, 1, 1.2),
        P('sink', 18.2, 5, 0.9, 1.6), P('window', 8, 0.5, 2, 0.7, { flat: true }), P('window', 12, 0.5, 2, 0.7, { flat: true }),
        P('stool', 11.3, 3.5, 0.6, 0.6), P('plant', 1.5, 7.4, 0.8, 0.8),
      ],
    },
    playground: {
      name: 'Playground', nameVi: 'Sân trường', floor: 'yard', wall: '#b9c7a0', outdoor: true, around: 'school',
      doors: [
        { x: 10, y: 0, to: 'corridor', tx: 10, ty: 7, label: 'School' }, { x: 0, y: 4, to: 'gym', tx: 18, ty: 4, label: 'Gym' },
        { x: 19, y: 4, to: 'guard', tx: 1, ty: 4, label: 'Guard' },
      ],
      props: [
        P('path', 10, 2.6, 2, 3.2, { flat: true }), P('path', 10, 4.5, 18, 1.2, { flat: true }),
        P('tree', 3, 2, 1.4, 1.4), P('tree', 16.5, 2, 1.4, 1.4), P('tree', 17, 6.8, 1.4, 1.4),
        P('goal', 4.5, 7.3, 3, 0.9), P('bench', 13.5, 2.2, 2.4, 0.7), P('flag', 11.7, 2.4, 0.5, 0.5),
        P('bush', 6.5, 1.5, 1.6, 0.7), P('ball', 7.2, 6.3, 0.4, 0.4, { flat: true }), P('puddle', 14.2, 6.6, 1.8, 0.9, { flat: true }),
      ],
    },
    gym: {
      name: 'Gym', nameVi: 'Nhà thể chất', floor: 'court', wall: '#d8dde6', wallStyle: 'pad',
      doors: [{ x: 19, y: 4, to: 'playground', tx: 1, ty: 4 }],
      props: [
        P('hoop', 2, 4.5, 1, 1.6), P('bench', 6, 7.4, 4, 0.7), P('bench', 13, 7.4, 4, 0.7),
        P('lockers', 4, 1.5, 4, 1), P('mat', 15.5, 2, 2.6, 1.4, { flat: true }), P('window', 10, 0.5, 3, 0.7, { flat: true }),
      ],
    },
    guard: {
      name: "Guard's Room", nameVi: 'Phòng bảo vệ', floor: 'concrete', wall: '#cfcbbf', wallStyle: 'concrete',
      doors: [{ x: 0, y: 4, to: 'playground', tx: 18, ty: 4 }],
      props: [
        P('bed', 16.5, 6.6, 3, 1.4), P('plant', 18.4, 1.5, 0.8, 0.8), P('chair', 9, 3.2, 0.7, 0.7),
        P('window', 5, 0.5, 2, 0.7, { flat: true }), P('rug', 8, 5.5, 5, 2, { flat: true }), P('kettle', 17.8, 3.5, 0.8, 0.8),
      ],
    },
  };

  C.clues = {
    cabinet: { en: 'open cabinet', vi: 'tủ kính để mở', desc: 'The cabinet is open and empty. The lock is not broken.', descVi: 'Tủ kính mở và trống. Ổ khoá không bị phá.', where: 'Trophy Room' },
    chip: { en: 'gold piece', vi: 'mảnh kim loại vàng', desc: 'A small gold piece on the floor in front of the cabinet.', descVi: 'Một mảnh vàng nhỏ trên sàn, trước tủ kính.', where: 'Trophy Room' },
    footprint: { en: 'shoe print', vi: 'dấu giày', desc: 'A small shoe print with mud next to the door. There are stars on it.', descVi: 'Một dấu giày nhỏ dính bùn cạnh cửa. Trên đó có hình ngôi sao.', where: 'Trophy Room' },
    lens_cap: { en: 'lens cap', vi: 'nắp ống kính', desc: 'A black lens cap under the table. It is a part of a camera.', descVi: 'Một nắp ống kính màu đen dưới gầm bàn. Nó là một bộ phận của máy ảnh.', where: 'Trophy Room' },
    key_log: { en: 'key book', vi: 'sổ mượn chìa khoá', desc: 'Lan borrowed the cabinet key at 4:00 and returned it at 4:20.', descVi: 'Lan mượn chìa khoá tủ lúc 4:00 và trả lúc 4:20.', where: "Guard's Room", doc: 'key_log' },
    notice: { en: 'library notice', vi: 'thông báo của thư viện', desc: 'On Thursdays the library closes at 4:30 p.m.', descVi: 'Thứ Năm thư viện đóng cửa lúc 4:30 chiều.', where: 'Corridor', doc: 'notice' },
    poster: { en: 'contest poster', vi: 'áp phích cuộc thi ảnh', desc: 'A photo contest about school treasures. The first prize is a robot kit.', descVi: 'Cuộc thi ảnh về báu vật của trường. Giải nhất là một bộ lắp ráp rô-bốt.', where: 'Corridor', doc: 'poster' },
    glue: { en: 'tube of glue', vi: 'tuýp keo dán', desc: 'An open tube of strong glue. There is gold paint on it.', descVi: 'Một tuýp keo dán sắt đang mở. Trên tuýp dính sơn vàng.', where: 'Art Room' },
    gold_paint: { en: 'gold paint', vi: 'sơn màu vàng kim', desc: 'A pot of gold paint. Lan is using it for the banner.', descVi: 'Một lọ sơn vàng kim. Lan đang dùng nó để vẽ băng rôn.', where: 'Art Room' },
    star_shoes: { en: "Nam's trainers", vi: 'giày thể thao của Nam', desc: 'Nam is wearing small blue trainers. There are stars on the bottom, and mud too.', descVi: 'Nam đi đôi giày thể thao xanh cỡ nhỏ. Đế giày có hình ngôi sao và dính bùn.', where: 'Classroom 6A' },
    camera: { en: 'class camera', vi: 'máy ảnh của lớp', desc: 'Nam borrowed the camera at 4:40. The last photo, at 4:47, shows the trophy on the table. The lens cap is missing. In a corner of the photo, a girl with long hair is folding a paper crane.', descVi: 'Nam mượn máy ảnh lúc 4:40. Ảnh cuối, lúc 4:47, chụp chiếc cúp trên bàn. Nắp ống kính bị mất. Ở góc ảnh có một bạn gái tóc dài đang gấp hạc giấy.', where: 'Classroom 6A', doc: 'camera_card' },
    receipt: { en: 'canteen receipt', vi: 'hoá đơn căng tin', desc: 'Lan bought a milk tea at the canteen at 4:55 p.m.', descVi: 'Lan mua một ly trà sữa ở căng tin lúc 4:55 chiều.', where: 'Art Room', doc: 'receipt' },
    trophy: { en: 'the trophy', vi: 'chiếc cúp', desc: 'The gold trophy was in a big box in the art room. The handle is broken.', descVi: 'Chiếc cúp vàng nằm trong một chiếc hộp lớn ở phòng mỹ thuật. Quai cúp bị gãy.', where: 'Art Room' },
  };

  C.statements = {
    long_430: { who: 'long', en: 'I saw the trophy in the cabinet at 4:30.', vi: 'Bác thấy chiếc cúp trong tủ lúc 4:30.' },
    long_530: { who: 'long', en: 'At 5:30 the cabinet was empty.', vi: 'Lúc 5:30 tủ kính trống không.' },
    long_student: { who: 'long', en: "At about five o'clock I saw a student near the art room. The student was short and had a blue backpack.", vi: 'Khoảng 5 giờ bác thấy một học sinh gần phòng mỹ thuật. Bạn ấy thấp và đeo ba lô xanh.' },
    hoa_meeting: { who: 'hoa', en: "I was at a teachers' meeting from 4:30 to 5:30.", vi: 'Cô đi họp giáo viên từ 4:30 đến 5:30.' },
    hoa_closed: { who: 'hoa', en: "I closed the library at 4:30. Nobody was in the library at five o'clock.", vi: 'Cô đóng cửa thư viện lúc 4:30. Lúc 5 giờ không có ai trong thư viện.' },
    minh_gym: { who: 'minh', en: 'I was in the gym from 4:30 to 5:30. I was alone.', vi: 'Tớ ở nhà thể chất từ 4:30 đến 5:30. Tớ ở một mình.' },
    minh_truth: { who: 'minh', en: 'I was in the playground with Phong. He helped me.', vi: 'Tớ ở sân trường với Phong. Cậu ấy giúp tớ tập.' },
    phong_yard: { who: 'phong', en: 'I played football in the playground from 4:30 to 5:30.', vi: 'Tớ đá bóng ở sân trường từ 4:30 đến 5:30.' },
    phong_minh: { who: 'phong', en: 'I played football with Minh from 4:30 to 5:30.', vi: 'Tớ đá bóng với Minh từ 4:30 đến 5:30.' },
    lan_art: { who: 'lan', en: 'I was in the art room all afternoon.', vi: 'Tớ ở phòng mỹ thuật cả buổi chiều.' },
    lan_notroom: { who: 'lan', en: "I didn't go into the trophy room today.", vi: 'Hôm nay tớ không vào phòng truyền thống.' },
    lan_truth: { who: 'lan', en: "I borrowed the key and I didn't lock the cabinet. At five o'clock I was at the canteen.", vi: 'Tớ đã mượn chìa khoá và quên khoá tủ. Lúc 5 giờ tớ ở căng tin.' },
    nam_library: { who: 'nam', en: "I was in the library at five o'clock. I read a book about robots.", vi: 'Lúc 5 giờ tớ ở thư viện. Tớ đọc một cuốn sách về rô-bốt.' },
  };

  C.docs = {
    key_log: {
      title: 'KEY BOOK — Thursday', kind: 'table',
      head: ['Time', 'Key', 'Name', 'Returned'],
      rows: [['8:00 a.m.', 'library', 'Ms. Hoa', '8:05 a.m.'], ['1:30 p.m.', 'gym', 'Minh (6A)', '1:35 p.m.'], ['4:00 p.m.', 'trophy cabinet', 'Lan (6A)', '4:20 p.m.']],
      vi: ['SỔ MƯỢN CHÌA KHOÁ — Thứ Năm', 'Cột: Giờ mượn · Chìa khoá · Tên · Giờ trả', '8:00 sáng — thư viện — cô Hoa — trả 8:05', '1:30 chiều — nhà thể chất — Minh (6A) — trả 1:35', '4:00 chiều — tủ cúp — Lan (6A) — trả 4:20'],
    },
    notice: {
      title: 'LIBRARY — OPENING TIMES', kind: 'notice',
      lines: ['Monday to Wednesday: 7:30 a.m. – 5:30 p.m.', 'Thursday: 7:30 a.m. – 4:30 p.m.', "(Teachers' meeting every Thursday)", 'Friday: 7:30 a.m. – 5:30 p.m.', 'Please be quiet in the library.', "You mustn't eat or drink in the library."],
      vi: ['THƯ VIỆN — GIỜ MỞ CỬA', 'Thứ Hai đến thứ Tư: 7:30 sáng – 5:30 chiều', 'Thứ Năm: 7:30 sáng – 4:30 chiều', '(Họp giáo viên vào mỗi thứ Năm)', 'Thứ Sáu: 7:30 sáng – 5:30 chiều', 'Hãy giữ yên lặng trong thư viện.', 'Không được ăn uống trong thư viện.'],
    },
    poster: {
      title: 'PHOTO CONTEST!', kind: 'poster',
      lines: ['Topic: The treasures of our school', 'Take a photo of something special at our school.', 'Send your photo to the English Club before Friday.', 'First prize: a robot kit!'],
      vi: ['CUỘC THI ẢNH!', 'Chủ đề: Những báu vật của trường em', 'Hãy chụp một thứ gì đó đặc biệt ở trường mình.', 'Gửi ảnh cho Câu lạc bộ tiếng Anh trước thứ Sáu.', 'Giải nhất: một bộ lắp ráp rô-bốt!'],
    },
    camera_card: {
      title: 'CLASS 6A CAMERA', kind: 'card',
      lines: ['Who borrowed the camera this week?', 'Monday, 9:00 a.m. — Mai Anh', 'Wednesday, 3:00 p.m. — Minh', 'Thursday, 4:40 p.m. — Nam', 'Photos on the camera today:', '4:42 p.m. — the school gate', '4:44 p.m. — the trophy in the cabinet', '4:47 p.m. — the trophy on the table'],
      vi: ['MÁY ẢNH LỚP 6A', 'Tuần này ai đã mượn máy ảnh?', 'Thứ Hai, 9:00 sáng — Mai Anh', 'Thứ Tư, 3:00 chiều — Minh', 'Thứ Năm, 4:40 chiều — Nam', 'Ảnh chụp hôm nay trong máy:', '4:42 chiều — cổng trường', '4:44 chiều — chiếc cúp trong tủ', '4:47 chiều — chiếc cúp trên bàn'],
    },
    receipt: {
      title: 'XU DONG CANTEEN', kind: 'receipt',
      lines: ['Thursday — 4:55 p.m.', '1 milk tea ........ 15,000 VND', 'Name: Lan', 'Thank you!'],
      vi: ['CĂNG TIN XỨ ĐÔNG', 'Thứ Năm — 4:55 chiều', '1 trà sữa ........ 15.000 đồng', 'Tên: Lan', 'Cảm ơn!'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    trophy: V('trophy', '/ˈtrəʊfi/', 'chiếc cúp', 'The gold trophy is missing.', 'Chiếc cúp vàng đã biến mất.', ['trophies']),
    cabinet: V('cabinet', '/ˈkæbɪnət/', 'tủ trưng bày', 'The trophy is always in the cabinet.', 'Chiếc cúp luôn ở trong tủ trưng bày.'),
    guard: V('guard', '/ɡɑːd/', 'bảo vệ', 'Mr. Long is the school guard.', 'Bác Long là bảo vệ của trường.'),
    key: V('key', '/kiː/', 'chìa khoá', 'Who has the key?', 'Ai giữ chìa khoá?'),
    lock: V('lock', '/lɒk/', 'ổ khoá; khoá lại', 'The lock is not broken.', 'Ổ khoá không bị hỏng.', ['locked']),
    empty: V('empty', '/ˈempti/', 'trống rỗng', 'Now the cabinet is empty.', 'Bây giờ cái tủ trống rỗng.'),
    missing: V('missing', '/ˈmɪsɪŋ/', 'bị mất, biến mất', 'My pen is missing.', 'Cây bút của tớ biến mất rồi.'),
    detective: V('detective', '/dɪˈtektɪv/', 'thám tử', 'You are a good detective.', 'Bạn là một thám tử giỏi.'),
    clue: V('clue', '/kluː/', 'manh mối', 'This shoe print is a clue.', 'Dấu giày này là một manh mối.'),
    floor: V('floor', '/flɔː/', 'sàn nhà', 'There is a gold piece on the floor.', 'Có một mảnh vàng trên sàn nhà.'),
    piece: V('piece', '/piːs/', 'mảnh, miếng', 'I found a piece of paper.', 'Tớ tìm thấy một mảnh giấy.'),
    gold: V('gold', '/ɡəʊld/', 'vàng; màu vàng kim', 'The trophy is gold.', 'Chiếc cúp có màu vàng kim.'),
    shoe_print: V('shoe print', '/ˈʃuː prɪnt/', 'dấu giày', 'There is a shoe print next to the door.', 'Có một dấu giày cạnh cửa.'),
    mud: V('mud', '/mʌd/', 'bùn', 'There is mud on his shoes.', 'Giày của cậu ấy dính bùn.'),
    lens_cap: V('lens cap', '/ˈlenz kæp/', 'nắp ống kính', 'The lens cap is under the table.', 'Nắp ống kính ở dưới gầm bàn.'),
    camera: V('camera', '/ˈkæmərə/', 'máy ảnh', 'He takes photos with a camera.', 'Cậu ấy chụp ảnh bằng máy ảnh.'),
    under: V('under', '/ˈʌndə/', 'ở dưới', 'The cat is under the table.', 'Con mèo ở dưới gầm bàn.'),
    behind: V('behind', '/bɪˈhaɪnd/', 'ở phía sau', 'The bag is behind the door.', 'Cái túi ở phía sau cánh cửa.'),
    next_to: V('next to', '/ˈnekst tə/', 'bên cạnh', 'The trophy room is next to our classroom.', 'Phòng truyền thống ở cạnh lớp mình.'),
    between: V('between', '/bɪˈtwiːn/', 'ở giữa (hai vật)', 'The library is between the trophy room and the art room.', 'Thư viện nằm giữa phòng truyền thống và phòng mỹ thuật.'),
    in_front_of: V('in front of', '/ɪn ˈfrʌnt əv/', 'ở phía trước', 'The gold piece is in front of the cabinet.', 'Mảnh vàng nằm phía trước cái tủ.'),
    library: V('library', '/ˈlaɪbrəri/', 'thư viện', 'I read books in the library.', 'Tớ đọc sách trong thư viện.'),
    gym: V('gym', '/dʒɪm/', 'nhà thể chất', 'We play basketball in the gym.', 'Chúng tớ chơi bóng rổ trong nhà thể chất.'),
    art_room: V('art room', '/ˈɑːt ruːm/', 'phòng mỹ thuật', 'Lan is painting in the art room.', 'Lan đang vẽ trong phòng mỹ thuật.'),
    playground: V('playground', '/ˈpleɪɡraʊnd/', 'sân trường, sân chơi', 'They play football in the playground.', 'Các bạn ấy đá bóng ở sân trường.'),
    canteen: V('canteen', '/kænˈtiːn/', 'căng tin', 'We have lunch in the canteen.', 'Chúng tớ ăn trưa ở căng tin.'),
    captain: V('captain', '/ˈkæptɪn/', 'đội trưởng', 'Minh is the captain of the football team.', 'Minh là đội trưởng đội bóng đá.'),
    team: V('team', '/tiːm/', 'đội', 'Our team is very good.', 'Đội của chúng tớ rất giỏi.'),
    final: V('final', '/ˈfaɪnl/', 'trận chung kết', 'We lost the final last month.', 'Tháng trước chúng tớ thua trận chung kết.'),
    alone: V('alone', '/əˈləʊn/', 'một mình', 'I was alone in the gym.', 'Tớ ở một mình trong nhà thể chất.'),
    quiet: V('quiet', '/ˈkwaɪət/', 'ít nói; yên lặng', 'Nam is a quiet boy.', 'Nam là một cậu bé ít nói.'),
    clever: V('clever', '/ˈklevə/', 'thông minh', 'She is clever. She learns fast.', 'Bạn ấy thông minh. Bạn ấy học nhanh.'),
    shy: V('shy', '/ʃaɪ/', 'nhút nhát, hay ngại', 'He is shy. He does not talk much.', 'Cậu ấy nhút nhát. Cậu ấy không nói nhiều.'),
    confident: V('confident', '/ˈkɒnfɪdənt/', 'tự tin', 'Minh is confident. He is not shy.', 'Minh tự tin. Cậu ấy không nhút nhát.'),
    friendly: V('friendly', '/ˈfrendli/', 'thân thiện', 'Our teacher is friendly.', 'Cô giáo của chúng tớ thân thiện.'),
    backpack: V('backpack', '/ˈbækpæk/', 'ba lô', 'She has a blue backpack.', 'Bạn ấy có một chiếc ba lô màu xanh.'),
    glasses: V('glasses', '/ˈɡlɑːsɪz/', 'kính mắt', 'Nam wears glasses.', 'Nam đeo kính.'),
    trainers: V('trainers', '/ˈtreɪnəz/', 'giày thể thao', 'He is wearing white trainers.', 'Cậu ấy đang đi giày thể thao trắng.'),
    stripe: V('stripe', '/straɪp/', 'đường sọc', 'There are stripes on the bottom.', 'Dưới đế có các đường sọc.', ['stripes']),
    star: V('star', '/stɑː/', 'ngôi sao', 'There are stars on the shoe print.', 'Trên dấu giày có hình ngôi sao.', ['stars']),
    glue: V('glue', '/ɡluː/', 'keo dán', 'I need some glue.', 'Tớ cần một ít keo dán.'),
    paint: V('paint', '/peɪnt/', 'sơn; vẽ bằng sơn', 'Lan is painting the banner.', 'Lan đang vẽ băng rôn.', ['painting', 'paints', 'painted']),
    banner: V('banner', '/ˈbænə/', 'băng rôn', 'The banner is for Sports Day.', 'Băng rôn này dành cho Ngày hội thể thao.'),
    receipt: V('receipt', '/rɪˈsiːt/', 'hoá đơn', 'Here is my receipt.', 'Đây là hoá đơn của tớ.'),
    contest: V('contest', '/ˈkɒntest/', 'cuộc thi', 'There is a photo contest at school.', 'Ở trường có một cuộc thi ảnh.'),
    prize: V('prize', '/praɪz/', 'giải thưởng', 'The first prize is a robot kit.', 'Giải nhất là một bộ lắp ráp rô-bốt.'),
    treasure: V('treasure', '/ˈtreʒə/', 'báu vật', 'The trophy is a treasure of our school.', 'Chiếc cúp là báu vật của trường mình.', ['treasures']),
    handle: V('handle', '/ˈhændl/', 'quai, tay cầm', 'The handle of the trophy is broken.', 'Quai của chiếc cúp bị gãy.'),
    broken: V('broken', '/ˈbrəʊkən/', 'bị vỡ, bị hỏng', 'The window is broken.', 'Cửa sổ bị vỡ.'),
    drop: V('drop', '/drɒp/', 'làm rơi', 'Be careful! Do not drop it.', 'Cẩn thận! Đừng làm rơi nó.', ['dropped']),
    hide: V('hide', '/haɪd/', 'giấu, trốn', 'He hid the trophy in a box.', 'Cậu ấy giấu chiếc cúp trong một cái hộp.', ['hid']),
    borrow: V('borrow', '/ˈbɒrəʊ/', 'mượn', 'Can I borrow your pen?', 'Tớ mượn bút của cậu được không?', ['borrowed']),
    return: V('return', '/rɪˈtɜːn/', 'trả lại', 'She returned the key at 4:20.', 'Bạn ấy trả chìa khoá lúc 4:20.', ['returned']),
    truth: V('truth', '/truːθ/', 'sự thật', 'You should tell the truth.', 'Em nên nói sự thật.'),
    evidence: V('evidence', '/ˈevɪdəns/', 'chứng cứ', 'We need evidence.', 'Chúng ta cần chứng cứ.'),
    suspect: V('suspect', '/ˈsʌspekt/', 'nghi phạm', 'There are four suspects.', 'Có bốn nghi phạm.', ['suspects']),
    witness: V('witness', '/ˈwɪtnəs/', 'nhân chứng', 'Mr. Long is a witness.', 'Bác Long là một nhân chứng.'),
    notice: V('notice', '/ˈnəʊtɪs/', 'tờ thông báo', 'There is a notice next to the door.', 'Có một tờ thông báo cạnh cửa.'),
    meeting: V('meeting', '/ˈmiːtɪŋ/', 'cuộc họp', 'The teachers have a meeting every Thursday.', 'Các thầy cô họp vào mỗi thứ Năm.'),
    locker: V('locker', '/ˈlɒkə/', 'tủ đồ cá nhân', 'My trainers are in my locker.', 'Giày thể thao của tớ ở trong tủ đồ.', ['lockers']),
  };

  const L = (title, body, examples, quick) => ({ title, body, examples, quick });
  const Q = (id, q, opts) => ({ id, type: 'mcq', q, opts: opts.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] })) });
  C.lessons = {
    prep: L('Giới từ chỉ vị trí', [
      'Muốn nói một vật ở đâu, ta dùng: vật + is/are + giới từ + nơi chốn.',
      'in = ở trong · on = ở trên (chạm vào bề mặt) · under = ở dưới',
      'behind = ở phía sau · in front of = ở phía trước',
      'next to = bên cạnh · between … and … = ở giữa hai vật',
    ], [['The trophy is in the cabinet.', 'Chiếc cúp ở trong tủ.'], ['The lens cap is under the table.', 'Nắp ống kính ở dưới gầm bàn.'], ['The library is between the trophy room and the art room.', 'Thư viện ở giữa phòng truyền thống và phòng mỹ thuật.']],
    Q('lq_prep', 'The books are ___ the table. (Sách nằm trên mặt bàn)', [['on', 1], ['in', '“in” là ở bên trong một vật. Sách nằm trên mặt bàn nên dùng “on”.'], ['under', '“under” là ở dưới gầm bàn.']])),
    wh: L('Câu hỏi với Who, What, Where, When', [
      'Who = ai · What = cái gì · Where = ở đâu · When = khi nào · What time = mấy giờ',
      'Với động từ “to be”: Từ hỏi + is/are/was/were + chủ ngữ?',
      'Với động từ thường: Từ hỏi + do/does/did + chủ ngữ + động từ nguyên mẫu?',
      'Khi “Who” hỏi về người làm việc đó thì không cần do/does: Who has the key?',
    ], [['Where is the trophy?', 'Chiếc cúp ở đâu?'], ['Who has the key?', 'Ai giữ chìa khoá?'], ['What time does the library close?', 'Thư viện đóng cửa lúc mấy giờ?']],
    Q('lq_wh', 'Bạn muốn hỏi “Phòng truyền thống ở đâu?”. Câu nào đúng?', [['Where is the trophy room?', 1], ['Where the trophy room is?', 'Trong câu hỏi, “is” phải đứng trước chủ ngữ: Where is …?'], ['What is the trophy room?', '“What” hỏi “cái gì”. Hỏi nơi chốn phải dùng “Where”.']])),
    was_were: L('Quá khứ của “to be”: was / were', [
      'Nói về việc đã xảy ra (hôm qua, lúc 5 giờ chiều nay…), “am / is” đổi thành “was”, “are” đổi thành “were”.',
      'I / he / she / it + was · you / we / they + were',
      'Phủ định: wasn’t / weren’t. Câu hỏi: đảo was/were lên trước chủ ngữ.',
    ], [['I was in the gym at five o’clock.', 'Lúc 5 giờ tớ ở nhà thể chất.'], ['Where were you at 4:30?', 'Lúc 4:30 bạn ở đâu?'], ['The cabinet was empty.', 'Cái tủ trống rỗng.']],
    Q('lq_was', 'Where ___ you at five o’clock?', [['were', 1], ['was', '“was” đi với I / he / she / it. Với “you” phải dùng “were”.'], ['are', '“are” là hiện tại. Việc lúc 5 giờ đã qua rồi nên dùng quá khứ “were”.']])),
    past: L('Thì quá khứ đơn', [
      'Dùng để kể việc đã xảy ra và đã xong.',
      'Động từ có quy tắc: thêm -ed (play → played, close → closed, borrow → borrowed).',
      'Động từ bất quy tắc phải học thuộc: see → saw, go → went, take → took, read → read, lose → lost, break → broke, hide → hid.',
    ], [['I saw the trophy at 4:30.', 'Bác thấy chiếc cúp lúc 4:30.'], ['Phong played football in the playground.', 'Phong đá bóng ở sân trường.'], ['We lost the final last month.', 'Tháng trước chúng tớ thua trận chung kết.']],
    Q('lq_past', 'Yesterday Ms. Hoa ___ the library at 4:30.', [['closed', 1], ['closes', '“closes” là hiện tại. Có “yesterday” nên phải dùng quá khứ: closed.'], ['closing', 'Dạng -ing không đứng một mình làm động từ chính được.']])),
    pres_simple: L('Thì hiện tại đơn', [
      'Dùng cho thói quen, lịch cố định, việc luôn đúng.',
      'I / you / we / they + động từ nguyên mẫu. He / she / it + động từ thêm -s hoặc -es.',
      'Phủ định: don’t / doesn’t + động từ nguyên mẫu. Hay đi với: every day, on Thursdays, always, often, usually.',
    ], [['The library closes at 4:30 on Thursdays.', 'Thư viện đóng cửa lúc 4:30 vào các ngày thứ Năm.'], ['Nam often reads books about robots.', 'Nam thường đọc sách về rô-bốt.'], ['I don’t use glue for the banner.', 'Tớ không dùng keo dán cho băng rôn.']],
    Q('lq_pres', 'The library ___ at 7:30 every morning.', [['opens', 1], ['open', 'Chủ ngữ “the library” là số ít (it) nên động từ phải thêm -s: opens.'], ['opening', 'Dạng -ing không đứng một mình làm động từ chính được.']])),
    pres_cont: L('Thì hiện tại tiếp diễn', [
      'Dùng cho việc đang diễn ra ngay lúc nói, và để tả ai đó đang mặc gì.',
      'am / is / are + động từ thêm -ing.',
      'I am · he / she / it is · you / we / they are',
    ], [['Lan is painting a banner.', 'Lan đang vẽ một tấm băng rôn.'], ['He is wearing white trainers.', 'Cậu ấy đang đi giày thể thao trắng.'], ['What are you doing?', 'Bạn đang làm gì thế?']],
    Q('lq_cont', 'Look! Minh ___ football now.', [['is playing', 1], ['plays', 'Có “Look!” và “now” nghĩa là việc đang xảy ra, phải dùng is + V-ing.'], ['are playing', '“Minh” là một người (he) nên dùng “is”, không dùng “are”.']])),
    past_neg: L('Quá khứ đơn: câu phủ định và câu hỏi', [
      'Phủ định: didn’t + động từ nguyên mẫu (không thêm -ed nữa).',
      'Câu hỏi: Did + chủ ngữ + động từ nguyên mẫu? Trả lời ngắn: Yes, I did. / No, I didn’t.',
      'Nhớ: đã có did / didn’t thì động từ trở về nguyên mẫu.',
    ], [['I didn’t lock the cabinet.', 'Tớ đã không khoá tủ.'], ['Did you see anybody?', 'Bác có thấy ai không?'], ['Who did you play with?', 'Bạn đã chơi với ai?']],
    Q('lq_neg', 'Lan ___ the trophy.', [['didn’t take', 1], ['didn’t took', 'Sau “didn’t” động từ phải ở dạng nguyên mẫu: take, không phải took.'], ['doesn’t took', 'Sai hai lần: việc đã qua phải dùng “didn’t”, và sau đó là động từ nguyên mẫu “take”.']])),
    should: L('should / shouldn’t và must / mustn’t', [
      'should + động từ nguyên mẫu = nên làm (lời khuyên). shouldn’t = không nên.',
      'must = phải làm (quy định). mustn’t = không được phép làm.',
      'Sau should / must, động từ luôn ở dạng nguyên mẫu, không thêm -s, không thêm “to”.',
    ], [['You should tell the truth.', 'Em nên nói sự thật.'], ['You shouldn’t hide things.', 'Em không nên giấu đồ.'], ['You mustn’t eat in the library.', 'Không được ăn trong thư viện.']],
    Q('lq_should', 'Bạn làm vỡ đồ của trường. Lời khuyên nào đúng?', [['You should tell a teacher.', 1], ['You should to tell a teacher.', 'Sau “should” là động từ nguyên mẫu, không có “to”.'], ['You shouldn’t tell a teacher.', '“shouldn’t” là không nên. Lời khuyên đúng là NÊN nói với thầy cô.']])),
  };

  // Everyday words: the dictionary shared by every case (cases/tu-dien.js). Clicking a word shows its meaning.
  // The long story (cases/mua-1.js): a small thing in Nam's last photo, for the paper crane thread.
  C.notes = [
    { id: 'tr_crane_girl', thread: 'cranes', text: 'Ảnh lúc 4:47 trong máy ảnh của lớp: ở góc phòng truyền thống có một bạn gái tóc dài đang ngồi gấp hạc giấy. Đây chính là tấm ảnh Nam đưa ra hôm họp ở Uỷ ban: bạn gái ấy là Vy, người gấp những con hạc.' },
  ];
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
corner=góc
folding=đang gấp (giấy)
crane=con hạc
`));
})();
