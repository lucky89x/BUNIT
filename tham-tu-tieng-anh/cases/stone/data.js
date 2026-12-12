// Case "The Stone in the Glass Case" — a short case (about 30 minutes) for Global Success 6, Unit 5: Natural wonders
// of Viet Nam. Countable and uncountable nouns (a, some, many, much, How many…? How much…?), must / mustn't.
// No past tense: what happened before is told in Vietnamese, or in the present simple like a story.
// Classes 6A and 6B visit the city museum. Mr. Hung, the guard, is pushed from behind and the green stone from
// Ha Long Bay is changed for a copy from the museum shop. The trick: an alibi by a clock. Binh, the guide, has a
// photo of the clock behind him at "12:15", but the photo is taken in the mirror wall of the Cave Room: the clock
// has no numbers, so 11:45 in a mirror looks like 12:15. Phong sees that the letters in the photo are backwards.
// World data here; the story is in story.js, the pictures, the furniture and the rooms' own looks in art.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.stone = {
    id: 'stone',
    title: 'The Stone in the Glass Case',
    titleVi: 'Viên đá trong tủ kính',
    grade: 6, unit: 5, order: 5, size: 'short', place: 'museum', minutes: 30, cover: 'st_fake',
    after: ['recipe'],
    // "Tự điều tra" (docs/cach-choi-tu-dieu-tra.md §2): the first case rewritten for it. rev 1 = this rewrite;
    // bump it on a later rewrite so saves made with older lines are offered "Chơi lại chương này?".
    tuDieuTra: true, rev: 1,
    focus: 'Kỳ quan thiên nhiên Việt Nam · must / mustn’t: You mustn’t touch the glass · Danh từ đếm được và không đếm được: a, some, many, much, How many…? How much…?',
    blurb: 'Thứ Sáu, hai lớp 6A và 6B đi tham quan bảo tàng. Chú bảo vệ Hùng bị xô ngã, viên đá quý từ vịnh Hạ Long trong tủ kính bị tráo bằng đá giả. Ai cũng có chứng cứ ngoại phạm, có người còn có cả một tấm ảnh chụp đồng hồ. Nhưng chiếc đồng hồ ấy có nói thật không?',
    start: { room: 'st_bay', x: 2.6, y: 4.4 },
    culprit: 'binh',
    names: ['Hung', 'Binh', 'Toan', 'Hien', 'Long', 'Mai', 'Lan', 'Phong', 'Nam', 'Vy', 'Thu', 'Ha', 'Nha', 'Mui', 'Ne', 'Ban', 'Gioc', 'Viet',
      'Hai', 'Duong', 'Bach', 'Dang', 'Mr', 'Mrs', 'Ms', 'SAVE', 'THE', 'OLD', 'SHOPS', 'BINH', 'HNIB', 'EVAC', 'VND', 'H', 'N', 'B'],
    ranks: [
      { min: 0, title: 'Thám tử tập sự' },
      { min: 180, title: 'Thám tử nhí' },
      { min: 250, title: 'Thám tử tài ba' },
      { min: 290, title: 'Thám tử lừng danh' },
    ],
  };

  // Two people only this case has.
  const LOOK = TT.cast.looks;
  LOOK.toan = LOOK.toan || { sex: 'm', skin: '#dcae84', hair: '#9a9aa0', style: 'short', shirt: '#8a5a3a', pants: '#3a3f4a', adult: true, backpack: '#5a6b3a' };
  LOOK.hien = LOOK.hien || { sex: 'f', skin: '#f2c9a2', hair: '#2a1d16', style: 'bun', shirt: '#2f8f8a', pants: '#34405a', adult: true };

  C.people = {
    mai: { name: 'Ms. Mai', role: 'Cô chủ nhiệm 6A, dẫn đoàn', about: 'Ân cần, lo cho chú Hùng. Anh Bình gửi tấm ảnh của anh sang điện thoại của cô, và cô cho bạn mượn điện thoại để điều tra.', look: LOOK.mai },
    lan: { name: 'Lan', role: 'Lớp 6A, bạn thân', about: 'Tốt bụng, giàu cảm xúc. Lan là người thấy chú Hùng nằm dưới sàn. Lan muốn mua bưu thiếp vịnh Hạ Long tặng bà, vì dạo này tiệm bánh vắng khách, bà buồn.', look: LOOK.lan },
    nam: { name: 'Nam', role: 'Lớp 6A, đeo kính, mê máy ảnh', about: 'Máy ảnh của Nam luôn ghi giờ trên mỗi tấm ảnh.', look: LOOK.nam },
    phong: { name: 'Phong', role: 'Lớp 6B, “thám tử” tự phong', about: 'Tự tin, đoán rất nhanh. Hay chạy trong bảo tàng nên bị nhắc nội quy.', look: LOOK.phong },
    vy: { name: 'Vy', role: 'Lớp 6B', about: 'Rất ít nói. Giờ nghỉ, Vy đứng một mình bên chiếc ghế dài ở Phòng Đồi Cát, lặng lẽ gấp giấy trắng.', look: LOOK.vy },
    hung: { name: 'Mr. Hung', role: 'Chú bảo vệ Phòng Vịnh Hạ Long', about: 'Hiền lành nhưng nghiêm, thuộc lòng nội quy. Bị xô ngã từ phía sau, ngất đi một lúc rồi tỉnh. Chú không bị thương, ngồi nghỉ một lát là khỏe.', look: LOOK.hung },
    long: { name: 'Mr. Long', role: 'Bác bảo vệ trường', about: 'Tới bảo tàng thăm ông bạn cũ là chú Hùng, tiện mang cơm hộp cho hai lớp.', look: LOOK.long },
    thuha: { name: 'Thu Ha', role: 'Phóng viên trẻ', about: 'Cả buổi sáng ở bệnh viện phỏng vấn một bác sĩ. 12 giờ 50 chị mới tới bảo tàng.', look: LOOK.thuha },
    binh: { name: 'Binh', role: 'Anh hướng dẫn viên bảo tàng', suspect: true, about: 'Trẻ, đeo kính, mặc sơ mi trắng, vui tính, kể chuyện kỳ quan Việt Nam rất hay. Có một tấm ảnh chụp ở Phòng Động Phong Nha.', look: LOOK.binh },
    toan: { name: 'Mr. Toan', role: 'Ông khách mê sưu tầm đá', suspect: true, about: 'Tóc hoa râm, áo khoác nâu, đeo ba lô to, tay cầm kính lúp. Ở nhà có hai trăm viên đá. Rất muốn mua viên đá xanh.', look: LOOK.toan },
    hien: { name: 'Ms. Hien', role: 'Chị bán vé và đồ lưu niệm ở sảnh', suspect: true, about: 'Nhanh nhảu, tận tâm. Quầy của chị ở ngay cạnh cửa ra vào duy nhất. Chị bán vé, bưu thiếp và đá mô phỏng giống hệt viên đá xanh.', look: LOOK.hien },
  };
  C.playerLooks = TT.cast.detectives;

  // What people say that the detective writes down. The times with ":" are found by the timeline
  // (TT.state.timedNotes), so Mr. Hung's time is also written with numbers.
  C.statements = {
    hung_time: { who: 'hung', en: 'At 12:15, a quarter past twelve, I’m looking at the stone. Then someone pushes me from behind.', vi: 'Lúc 12 giờ 15, chú đang nhìn viên đá. Rồi có người xô chú từ phía sau.' },
    hung_shirt: { who: 'hung', en: 'When I fall, my hand holds a shirt. A white shirt!', vi: 'Lúc chú ngã, tay chú túm được một cái áo. Một cái áo sơ mi trắng!' },
    toan_time: { who: 'toan', en: 'At 12:15 I’m in the café opposite the museum. I come in at 12:25.', vi: 'Lúc 12:15 tôi ở quán cà phê đối diện bảo tàng. 12:25 tôi mới vào.' },
    hien_desk: { who: 'hien', en: 'At 12:15 I’m at my desk. Many students from 6B are buying postcards.', vi: 'Lúc 12:15 chị ở quầy của chị. Rất nhiều học sinh lớp 6B đang mua bưu thiếp.' },
    phong_desk: { who: 'phong', en: 'At 12:15 I’m at the shop desk with my class. I’m buying a postcard from Ms. Hien.', vi: 'Lúc 12:15 tớ ở quầy cửa hàng với cả lớp. Tớ đang mua bưu thiếp của chị Hiền.' },
    binh_cave: { who: 'binh', en: 'At 12:15 I’m in the Cave Room. I’m checking the lights. Look at the clock in my photo.', vi: 'Lúc 12:15 anh ở Phòng Động. Anh đang kiểm tra đèn. Cứ nhìn đồng hồ trong ảnh của anh.' },
    binh_badge: { who: 'binh', en: 'I lose my badge at eleven o’clock, on the tour. We’re all in the Ha Long Bay Room at eleven.', vi: 'Anh đánh rơi bảng tên lúc 11 giờ, lúc dẫn đoàn. Lúc 11 giờ cả đoàn ở Phòng Vịnh Hạ Long.' },
    thuha_hosp: { who: 'thuha', en: 'I’m at the hospital all morning. I’m interviewing a doctor for my story.', vi: 'Cả buổi sáng chị ở bệnh viện. Chị phỏng vấn một bác sĩ để viết bài.' },
    lan_1145: { who: 'lan', en: 'At 11:45, a quarter to twelve, Binh says: “Go to the Sand Dunes Room with Ms. Mai. I’m coming in five minutes.”', vi: 'Lúc 11:45, anh Bình bảo: “Các em sang Phòng Đồi Cát với cô Mai nhé. Năm phút nữa anh sang.”' },
  };

  // Four rooms of the city museum, 20 x 9 tiles with a wall all round (see cases/trophy/data.js). Map:
  //   st_cave  ↔ (left)  st_hall  ↔ (right)  st_bay ;  st_hall ↔ (top) st_dunes
  // The only door of the museum is in the bottom wall of the hall (drawn, not walked through), right next to
  // Ms. Hien's desk: everybody who comes in buys a ticket, and nobody takes the stone out without passing her.
  // st_bay: the glass case in the middle of the top (a thing), the guard's chair right of it (a thing), the model
  //   of Ha Long Bay in the middle of the bottom (a thing), a model junk in the top right corner, a bench bottom left.
  // st_hall: the museum rules on the top wall left of the Sand Dunes door (a thing), the museum map right of it,
  //   the lockers top right, the ticket and shop desk bottom left, just left of the glass front door in the bottom wall
  //   (Ms. Hien behind it). Nothing at x 9–11 near the top wall (the door).
  // st_cave (dark): the mirror wall on the top wall (a thing), the standing clock in the middle of the bottom, its
  //   face turned to the mirror (a thing), the PHONG NHA CAVE sign left of it, three rocks rising from the floor.
  // st_dunes: the box of red sand top left (a thing), the model of Ban Gioc Waterfall top right, a bench bottom
  //   left. Nothing at x 9–11 near the bottom wall (the door).
  // Every room has a floor and a wall of this case's own (art.js), so no other place looks the same.
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    st_hall: {
      name: 'Museum Hall', nameVi: 'Sảnh bảo tàng', floor: 'stone_marble', wall: '#dfe3d6', wallStyle: 'stone_gallery',
      doors: [
        { x: 0, y: 4, to: 'st_cave', tx: 18, ty: 4, label: 'Phong Nha Cave Room' },
        { x: 19, y: 4, to: 'st_bay', tx: 1, ty: 4, label: 'Ha Long Bay Room' },
        { x: 10, y: 0, to: 'st_dunes', tx: 10, ty: 7, label: 'Sand Dunes Room' },
      ],
      props: [
        P('stone_map', 13.2, 0.7, 1.8, 0.8, { flat: true }),
        P('lockers', 16.0, 1.5, 2.6, 0.9),
        P('stone_desk', 6.8, 5.6, 3.4, 0.9),
        P('stone_frontdoor', 10, 7.6, 3, 0.6, { flat: true }),
        P('bench', 14.6, 6.9, 2.4, 0.7), P('plant', 1.5, 1.5, 0.8, 0.8), P('plant', 18.4, 7.3, 0.8, 0.8),
      ],
    },
    st_bay: {
      name: 'Ha Long Bay Room', nameVi: 'Phòng Vịnh Hạ Long', floor: 'stone_waves', wall: '#bfe0e0', wallStyle: 'stone_sea',
      doors: [{ x: 0, y: 4, to: 'st_hall', tx: 18, ty: 4, label: 'Hall' }],
      props: [
        P('stone_junk', 16.6, 1.6, 1.6, 1.0),
        P('bench', 4.2, 6.9, 2.4, 0.7), P('plant', 1.5, 1.5, 0.8, 0.8), P('plant', 18.4, 7.3, 0.8, 0.8),
      ],
    },
    st_cave: {
      name: 'Phong Nha Cave Room', nameVi: 'Phòng Động Phong Nha', floor: 'stone_rock', wall: '#3d3a4a', wallStyle: 'stone_cave',
      doors: [{ x: 19, y: 4, to: 'st_hall', tx: 1, ty: 4, label: 'Hall' }],
      props: [
        P('stone_cavesign', 9.0, 7.0, 1.4, 0.6),
        P('stone_rocks', 3.2, 2.2, 1.6, 1.2), P('stone_rocks', 3.6, 6.6, 1.4, 1.0, { alt: true }), P('stone_rocks', 16.4, 1.8, 1.4, 1.0, { alt: true }),
      ],
    },
    st_dunes: {
      name: 'Sand Dunes and Waterfall Room', nameVi: 'Phòng Đồi Cát và Thác Nước', floor: 'stone_sand', wall: '#d9e8d0', wallStyle: 'stone_falls',
      doors: [{ x: 10, y: 8, to: 'st_hall', tx: 10, ty: 1, label: 'Hall' }],
      props: [
        P('stone_waterfall', 14.6, 1.8, 3.2, 1.3),
        P('bench', 4.6, 6.9, 2.4, 0.7), P('plant', 18.4, 7.3, 0.8, 0.8), P('plant', 1.5, 7.3, 0.8, 0.8),
      ],
    },
  };

  // Clue ids start with st_: clue pictures of all cases share one table.
  C.clues = {
    st_fake: { en: 'fake stone', vi: 'viên đá giả', desc: 'The stone in the glass case is very light. There isn’t a white line on it. Under it, there is a small sticker: MUSEUM SHOP.', descVi: 'Viên đá trong tủ kính rất nhẹ, không có đường trắng. Dưới đáy có một mẩu giấy dán nhỏ: MUSEUM SHOP (cửa hàng bảo tàng).', where: 'Ha Long Bay Room' },
    st_crane: { en: 'paper crane', vi: 'con hạc giấy', desc: 'A white paper crane next to the glass case. There is a word on it in blue: SHOPS.', descVi: 'Một con hạc giấy trắng cạnh tủ kính. Trên đó có một chữ viết bằng mực xanh: SHOPS (những cửa hàng).', where: 'Ha Long Bay Room' },
    st_namphoto: { en: 'Nam’s photo', vi: 'bức ảnh của Nam', desc: 'Nam’s photo, 12:10 p.m. The green stone is in the glass case. It has a white line like a little boat. Mr. Hung is next to the case.', descVi: 'Ảnh của Nam, 12 giờ 10. Viên đá xanh ở trong tủ kính, có một đường trắng như chiếc thuyền nhỏ. Chú Hùng đứng cạnh tủ.', where: 'Ha Long Bay Room' },
    st_book: { en: 'Ms. Hien’s shop book', vi: 'sổ bán hàng của chị Hiền', desc: '10:50: somebody takes a copy stone and leaves the money with a note: STAFF. 12:12–12:18: fourteen postcards for students of 6B. 12:25: one ticket for a man with a big bag.', descVi: '10:50: có người lấy một viên đá mô phỏng, để tiền lại kèm tờ giấy ghi STAFF (nhân viên). 12:12–12:18: lớp 6B mua mười bốn tấm bưu thiếp. 12:25: một vé cho người đàn ông đeo ba lô to.', where: 'Museum Hall' },
    st_selfie: { en: 'Binh’s photo', vi: 'bức ảnh của anh Bình', desc: 'Binh’s photo of himself in the Phong Nha Cave Room. He is wearing his name badge. Behind him, the clock says 12:15.', descVi: 'Ảnh anh Bình tự chụp trong Phòng Động Phong Nha. Anh đang đeo bảng tên. Phía sau anh, đồng hồ chỉ 12 giờ 15.', where: 'Sand Dunes and Waterfall Room' },
    st_badge: { en: 'Binh’s name badge', vi: 'bảng tên của anh Bình', desc: 'A name badge under Mr. Hung’s chair, next to the glass case: BINH — GUIDE. Its pin is broken.', descVi: 'Một tấm bảng tên dưới ghế của chú Hùng, cạnh tủ kính: BINH — GUIDE. Cái kim cài bị gãy.', where: 'Ha Long Bay Room' },
    st_backwards: { en: 'the photo in the mirror', vi: 'tấm ảnh soi gương', desc: 'In Binh’s photo the letters are backwards: HNIB, EVAC. In the mirror wall, the photo looks right again: BINH, PHONG NHA CAVE. The clock says 11:45.', descVi: 'Trong ảnh của anh Bình, chữ bị ngược: HNIB, EVAC. Soi vào bức tường gương, ảnh trở về đúng chiều: BINH, PHONG NHA CAVE. Đồng hồ chỉ 11:45.', where: 'Phong Nha Cave Room' },
    st_real: { en: 'the real stone', vi: 'viên đá thật', desc: 'A green island in the Ha Long Bay model, between the small grey islands. It is heavy, and it has a white line like a little boat.', descVi: 'Một hòn đảo màu xanh lục trong mô hình vịnh Hạ Long, giữa những hòn đảo xám nhỏ. Nó nặng và có một đường trắng như chiếc thuyền nhỏ.', where: 'Ha Long Bay Room' },
  };

  C.docs = {
    st_plan: {
      title: '6A AND 6B AT THE MUSEUM — FRIDAY', kind: 'notice',
      lines: [
        '10:30 Tickets, the museum rules and the hall',
        '11:00 Ha Long Bay Room, with Binh, the guide',
        '11:30 Phong Nha Cave Room',
        '11:45 Sand Dunes Room',
        '12:00 Free time',
        '12:30 Lunch in the hall',
      ],
      vi: ['6A VÀ 6B Ở BẢO TÀNG — THỨ SÁU', '10:30 Mua vé, đọc nội quy, xem sảnh', '11:00 Phòng Vịnh Hạ Long, cùng anh hướng dẫn viên Bình', '11:30 Phòng Động Phong Nha', '11:45 Phòng Đồi Cát', '12:00 Nghỉ tự do', '12:30 Ăn trưa ở sảnh'],
    },
    st_label: {
      title: 'HA LONG BAY', kind: 'notice',
      lines: [
        'In this glass case:',
        '1 green stone from Ha Long Bay. It has a white line like a little boat.',
        'It is very heavy: 2 kilos.',
        '6 shells',
        'some white sand from a beach in Ha Long Bay',
        'You mustn’t touch the glass.',
      ],
      vi: ['VỊNH HẠ LONG', 'Trong tủ kính này:', '1 viên đá xanh lục từ vịnh Hạ Long. Nó có một đường trắng như hình chiếc thuyền nhỏ.', 'Nó rất nặng: 2 cân.', '6 vỏ sò', 'một ít cát trắng từ một bãi biển ở vịnh Hạ Long', 'Không được chạm vào mặt kính.'],
    },
    st_rules: {
      title: 'MUSEUM RULES', kind: 'notice',
      lines: [
        'Visitors must buy a ticket.',
        'There is only one door for visitors: the front door.',
        'You must leave big bags in the lockers.',
        'You mustn’t touch the glass cases.',
        'You mustn’t eat or drink in the rooms.',
        'You mustn’t run.',
        'You mustn’t use flash in the Phong Nha Cave Room.',
        'Staff must wear their name badges.',
      ],
      vi: ['NỘI QUY BẢO TÀNG', 'Khách tham quan phải mua vé.', 'Chỉ có một cửa cho khách ra vào: cửa trước.', 'Phải để túi, ba lô to vào tủ gửi đồ.', 'Không được chạm vào tủ kính.', 'Không được ăn uống trong các phòng.', 'Không được chạy.', 'Không được dùng đèn flash trong Phòng Động Phong Nha.', 'Nhân viên phải đeo bảng tên.'],
    },
    st_book: {
      title: 'MUSEUM SHOP — FRIDAY', kind: 'table',
      head: ['Time', 'What', 'How many', 'Who'],
      rows: [
        ['8:00', 'copy stones on the shelf', '10', '—'],
        ['10:30 – 10:55', 'tickets', '62', '6A, 6B and Ms. Mai'],
        ['10:50', 'copy stone', '1', 'money on the desk, with a note: STAFF'],
        ['12:12 – 12:18', 'postcards', '14', 'students of 6B'],
        ['12:25', 'ticket', '1', 'a man with a big bag'],
      ],
      vi: ['CỬA HÀNG BẢO TÀNG — THỨ SÁU', 'Cột: Giờ · Bán gì · Bao nhiêu · Ai', '8:00 — đá mô phỏng trên kệ — 10 — (không có)', '10:30 – 10:55 — vé — 62 — 6A, 6B và cô Mai', '10:50 — đá mô phỏng — 1 — tiền để trên quầy, kèm tờ giấy ghi: STAFF (nhân viên)', '12:12 – 12:18 — bưu thiếp — 14 — học sinh lớp 6B', '12:25 — vé — 1 — một người đàn ông đeo ba lô to'],
    },
    st_alibi: {
      title: 'WHERE ARE THEY AT 12:15?', kind: 'table',
      head: ['Person', 'Where?', 'Who or what says so?'],
      rows: [
        ['Mr. Toan', 'in the café opposite the museum', '?'],
        ['Ms. Hien', 'at her desk, with 6B', '?'],
        ['Binh', 'in the Phong Nha Cave Room', '?'],
      ],
      vi: ['HỌ Ở ĐÂU LÚC 12:15?', 'Cột: Người · Ở đâu? · Ai hoặc cái gì chứng minh?', 'Ông Toàn — ở quán cà phê đối diện bảo tàng — ?', 'Chị Hiền — ở quầy, cùng lớp 6B — ?', 'Anh Bình — ở Phòng Động Phong Nha — ?'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    natural_wonder: V('natural wonder', '/ˌnætʃrəl ˈwʌndə/', 'kỳ quan thiên nhiên', 'Ha Long Bay is a natural wonder of Viet Nam.', 'Vịnh Hạ Long là một kỳ quan thiên nhiên của Việt Nam.', ['natural wonders']),
    stone: V('stone', '/stəʊn/', 'đá, viên đá', 'There is a green stone in the glass case.', 'Có một viên đá xanh trong tủ kính.', ['stones']),
    glass_case: V('glass case', '/ˌɡlɑːs ˈkeɪs/', 'tủ kính', 'You mustn’t touch the glass case.', 'Không được chạm vào tủ kính.', ['glass cases']),
    fake: V('fake', '/feɪk/', 'giả, đồ giả', 'This stone isn’t real. It’s a fake.', 'Viên đá này không phải thật. Nó là đồ giả.', ['fakes']),
    guard: V('guard', '/ɡɑːd/', 'người bảo vệ', 'Mr. Hung is the guard of this room.', 'Chú Hùng là bảo vệ của phòng này.', ['guards']),
    bay: V('bay', '/beɪ/', 'vịnh', 'There are many islands in Ha Long Bay.', 'Có rất nhiều đảo ở vịnh Hạ Long.', ['bays']),
    precious: V('precious', '/ˈpreʃəs/', 'quý, quý giá', 'The green stone is very precious.', 'Viên đá xanh rất quý.'),
    shell: V('shell', '/ʃel/', 'vỏ sò, vỏ ốc', 'There are six shells in the case.', 'Có sáu vỏ sò trong tủ.', ['shells']),
    sand: V('sand', '/sænd/', 'cát', 'There is some white sand in the case.', 'Có một ít cát trắng trong tủ.'),
    island: V('island', '/ˈaɪlənd/', 'hòn đảo', 'Ha Long Bay has about two thousand islands.', 'Vịnh Hạ Long có khoảng hai nghìn hòn đảo.', ['islands']),
    ticket: V('ticket', '/ˈtɪkɪt/', 'vé', 'Visitors must buy a ticket.', 'Khách tham quan phải mua vé.', ['tickets']),
    rule: V('rule', '/ruːl/', 'nội quy, quy định', 'Please read the museum rules.', 'Hãy đọc nội quy của bảo tàng.', ['rules']),
    sand_dune: V('sand dune', '/ˈsænd djuːn/', 'đồi cát', 'The sand dunes in Mui Ne are red and yellow.', 'Đồi cát ở Mũi Né màu đỏ và vàng.', ['sand dunes']),
    waterfall: V('waterfall', '/ˈwɔːtəfɔːl/', 'thác nước', 'Ban Gioc Waterfall is very big.', 'Thác Bản Giốc rất lớn.', ['waterfalls']),
    cave: V('cave', '/keɪv/', 'hang, động', 'The Cave Room is very dark.', 'Phòng Động rất tối.', ['caves']),
    alibi: V('alibi', '/ˈæləbaɪ/', 'chứng cứ ngoại phạm', 'Phong is Ms. Hien’s alibi.', 'Phong là chứng cứ ngoại phạm của chị Hiền.', ['alibis']),
    police_officer: V('police officer', '/pəˈliːs ˌɒfɪsə/', 'công an, cảnh sát', 'Mr. Long is a retired police officer.', 'Bác Long là công an đã nghỉ hưu.', ['police officers']),
    name_badge: V('name badge', '/ˈneɪm bædʒ/', 'bảng tên (đeo trên áo)', 'Staff must wear their name badges.', 'Nhân viên phải đeo bảng tên.', ['name badges']),
    mirror: V('mirror', '/ˈmɪrə/', 'cái gương', 'In a mirror, left is right.', 'Trong gương, bên trái thành bên phải.', ['mirrors']),
    backwards: V('backwards', '/ˈbækwədz/', 'ngược, ngược chiều', 'The letters in the photo are backwards.', 'Chữ trong ảnh bị ngược.'),
  };

  const L = (title, body, examples, quick) => ({ title, body, examples, quick });
  const Q = (id, q, opts, extra) => Object.assign({ id, type: 'mcq', q, opts: opts.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] })) }, extra);
  C.lessons = {
    count: L('Danh từ đếm được và không đếm được: a, some', [
      'Danh từ đếm được: đếm được từng cái, có số nhiều: a stone → two stones · a shell → six shells · an island → many islands.',
      'Danh từ không đếm được: không đếm từng cái, không thêm s, không dùng a / an: sand (cát), water (nước), bread (bánh mì), money (tiền).',
      'a / an + MỘT vật đếm được: a stone, an island.',
      'some + vật đếm được số nhiều HOẶC + vật không đếm được: some shells, some sand.',
      'There is + vật không đếm được: There is some sand. · There are + số nhiều: There are some shells.',
    ], [['There is a green stone in the case.', 'Có một viên đá xanh trong tủ.'], ['There are six shells.', 'Có sáu vỏ sò.'], ['There is some white sand.', 'Có một ít cát trắng.'], ['There is some bread in his bag.', 'Có ít bánh mì trong ba lô của ông ấy.']],
    Q('st_q_count', 'Trong tủ có một ít cát trắng. Chọn câu đúng.', [
      ['There is some sand in the case.', 1],
      ['There are some sands in the case.', '“sand” không đếm được: không thêm s, và đi với “There is”: There is some sand.'],
      ['There is a sand in the case.', 'Không dùng “a” với danh từ không đếm được. Nói “some sand”.'],
    ], { words: ['sand'] })),
    must: L('must / mustn’t', [
      'must + động từ nguyên thể = phải (việc bắt buộc): You must buy a ticket.',
      'mustn’t (must not) + động từ nguyên thể = không được (việc bị cấm): You mustn’t run.',
      'must dùng giống nhau cho mọi người: I must, he must, they must (không thêm s, không có “to”).',
      'Sau must / mustn’t là động từ nguyên thể: must wear (không nói “must to wear”, “must wears”).',
      'Nội quy, biển báo hay dùng must / mustn’t.',
    ], [['Visitors must buy a ticket.', 'Khách tham quan phải mua vé.'], ['You mustn’t touch the glass cases.', 'Không được chạm vào tủ kính.'], ['Staff must wear their name badges.', 'Nhân viên phải đeo bảng tên.'], ['You mustn’t use flash in the Cave Room.', 'Không được dùng đèn flash trong Phòng Động.']],
    Q('st_q_must', 'Trong bảo tàng, chạy là trái nội quy. Chọn câu đúng.', [
      ['You mustn’t run in the museum.', 1],
      ['You must run in the museum.', '“must” là PHẢI. Chạy là bị cấm, nên dùng “mustn’t” (không được).'],
      ['You mustn’t to run in the museum.', 'Sau “mustn’t” là động từ nguyên thể, không có “to”: You mustn’t run.'],
    ], { words: ['rule'] })),
    much: L('many / much · How many…? / How much…?', [
      'many + danh từ đếm được số nhiều: many stones, many islands, many students.',
      'much + danh từ không đếm được: much sand, much water, much money (hay dùng trong câu hỏi và câu phủ định).',
      'a lot of dùng được cho cả hai: a lot of stones, a lot of sand.',
      'Hỏi số lượng thứ đếm được: How many shells are there? — There are six.',
      'Hỏi lượng thứ không đếm được: How much sand is there? — There is a lot.',
    ], [['How many islands are there?', 'Có bao nhiêu hòn đảo?'], ['How much sand is there?', 'Có bao nhiêu cát?'], ['Mr. Toan has many stones.', 'Ông Toàn có nhiều đá.'], ['There isn’t much water in the bottle.', 'Trong chai không có nhiều nước.']],
    Q('st_q_much', 'Muốn hỏi “Trong hộp có bao nhiêu cát?”, câu nào đúng?', [
      ['How much sand is there in the box?', 1],
      ['How many sand is there in the box?', '“sand” không đếm được nên hỏi “How much”, không phải “How many”.'],
      ['How many sands are there in the box?', '“sand” không đếm được: không thêm s và không hỏi “How many”. Nói: How much sand is there?'],
    ], { words: ['sand'] })),
  };

  // ---- this case's part of the long story (cases/mua-1.js) -------------------------------------------
  // Seeds for case 8 (docs/kich-ban/00-chung.md §4): the crane lies next to the glass case; Lan, Nam, Phong and
  // Vy are at the museum; Thu Ha is at the hospital all morning and comes only at 12:50, twenty minutes after
  // the crane is found (12:30). The stone has nothing to do with the Quach Phat company: Binh needs money.
  C.crane = { n: 4, word: 'SHOPS' };
  // Furniture this case words for itself (TT.props has the general line). The shop desk is one of the two small
  // misleading traces: a careless reader sees the copy stones and blames Ms. Hien; nine is what her book says.
  C.propText = {
    stone_desk: { name: 'Quầy bán vé', en: 'It is the desk for tickets. There are some postcards and nine green copy stones on a shelf.', vi: 'Đó là quầy bán vé. Trên kệ có ít bưu thiếp và chín viên đá mô phỏng màu xanh.' },
    stone_frontdoor: { name: 'Cửa kính', en: 'It is the glass front door, next to the ticket desk.', vi: 'Đó là cửa kính phía trước, ngay cạnh quầy bán vé.' },
    stone_cavesign: { name: 'Biển tên hang động', en: 'It is a sign: PHONG NHA CAVE.', vi: 'Đó là tấm biển: PHONG NHA CAVE (động Phong Nha).' },
  };

  C.notes = [
    { id: 'st_crane4', thread: 'cranes', text: 'Con hạc giấy thứ tư: cạnh tủ kính trưng bày viên đá ở Phòng Vịnh Hạ Long, bảo tàng thành phố, tìm thấy lúc 12 giờ 30. Giấy trắng, chữ SHOPS in hoa bằng mực xanh. Hôm ấy cả lớp 6A và 6B đi tham quan: Lan, Nam, Phong, Vy đều có mặt ở bảo tàng. SAVE THE OLD SHOPS: hãy cứu những cửa hàng cũ! Nhưng cửa hàng nào, ở đâu?' },
    { id: 'st_thuha', thread: 'cranes', text: 'Chị Thu Hà KHÔNG có mặt khi con hạc SHOPS được tìm thấy. Cả buổi sáng chị ở bệnh viện phỏng vấn một bác sĩ; 12 giờ 50 chị mới tới bảo tàng, hai mươi phút sau khi con hạc đã nằm trong sổ tay của em. Vậy chị không thể đặt con hạc SHOPS.' },
    { id: 'st_vy', thread: 'cranes', text: 'Vy (6B) cũng đi tham quan cùng lớp. Giờ nghỉ tự do, Vy đứng một mình bên chiếc ghế dài ở Phòng Đồi Cát, gấp giấy trắng. Vy nói: “Tớ thích những thứ cũ.”' },
    { id: 'st_long', thread: 'long', text: 'Bác Long kể bí mật: bác là công an đã nghỉ hưu. Chú Hùng, bảo vệ bảo tàng, là bạn cũ cùng làm công an với bác hơn hai mươi năm trước. Mẹo mở khoá bằng sợi dây thép nhỏ ở nhà hàng là bác biết từ hồi đó. Từ nay bác Long giúp em phá án: “Thám tử phải kiểm tra mọi chứng cứ ngoại phạm.”' },
    { id: 'st_phong', thread: 'phong', text: 'Vụ viên đá: Phong đoán sai hai lần (ông Toàn, rồi chị Hiền: hoá ra chính Phong là chứng cứ ngoại phạm của chị Hiền!). Nhưng chính Phong là người kêu lên chữ trong ảnh của anh Bình bị ngược, và em mang tấm ảnh tới bức tường gương để đọc giờ thật. Phong nói: “Chúng mình là những thám tử giỏi. Cùng nhau!”' },
    { id: 'st_bakery', thread: 'bakery', text: 'Lan muốn mua bưu thiếp vịnh Hạ Long tặng bà vì dạo này tiệm bánh vắng khách, bà buồn. Đọc chữ trên các con hạc, Lan nói: “Hãy cứu những cửa hàng cũ! Tiệm bánh nhà tớ cũng là một cửa hàng cũ!” Chị Thu Hà đang viết bài về những cửa hàng cũ trên phố Bạch Đằng.' },
  ];
  C.links = [['cranes', 'bakery'], ['long', 'quach']];
  C.news = {
    no: 4, by: 'Thu Ha', picture: 'st_backwards',
    headline: 'The Clock in the Mirror', headlineVi: 'Chiếc đồng hồ trong gương',
    lines: [
      ['Classes 6A and 6B visit the city museum on Friday.', 'Thứ Sáu, lớp 6A và 6B đi tham quan bảo tàng thành phố.'],
      ['Someone pushes Mr. Hung, the guard, and puts a fake stone in the glass case. Mr. Hung is OK now.', 'Có người xô ngã chú Hùng, bảo vệ bảo tàng, rồi đặt một viên đá giả vào tủ kính. Giờ chú Hùng đã ổn.'],
      ['A man has a photo with a clock: 12:15. But it is a photo in a mirror. The real time is 11:45!', 'Một người có tấm ảnh chụp đồng hồ chỉ 12:15. Nhưng đó là ảnh chụp vào gương. Giờ thật là 11:45!'],
      ['Phong from 6B and the young detective find the truth. The precious stone is back in its glass case.', 'Phong lớp 6B và thám tử nhỏ đã tìm ra sự thật. Viên đá quý đã về lại tủ kính.'],
      ['Remember: in a museum, you mustn’t touch the glass cases!', 'Nhớ nhé: ở bảo tàng, không được chạm vào tủ kính!'],
    ],
    next: 'Số sau: Tết đến rồi! Chợ Tết đông vui, nhưng một sạp bánh chưng nhỏ lại gặp chuyện lạ. Và con hạc giấy thứ năm sẽ mang chữ gì?',
  };

  // Words of this case on top of the shared dictionary.
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
museum=bảo tàng
hall=sảnh
dunes=đồi cát (số nhiều)
glass=kính
case=tủ trưng bày, tủ kính
cases=tủ trưng bày (số nhiều)
folds=gấp
cranes=những con hạc
crane=con hạc
classes=các lớp
children=các cháu, các em
everybody=mọi người
natural=thuộc về thiên nhiên
wonder=kỳ quan
wonders=những kỳ quan
real=thật
copy=bản sao (copy stone = đá mô phỏng)
sticker=nhãn dán
card=tấm thẻ
light=nhẹ; ánh đèn
lights=đèn (số nhiều)
heavy=nặng
kilos=cân, ki-lô-gam
line=đường kẻ, đường vạch
boat=con thuyền
cloth=tấm vải
special=đặc biệt
beach=bãi biển
keys=chùm chìa khoá
floor=sàn nhà
closed=đóng
push=xô, đẩy
behind=phía sau (from behind = từ phía sau)
fall=ngã
head=cái đầu
bench=ghế dài
quarter=một phần tư (a quarter past twelve = 12 giờ 15; a quarter to twelve = 11 giờ 45)
past=hơn (khi nói giờ: a quarter past twelve = 12 giờ 15)
lunchtime=giờ ăn trưa
check=kiểm tra
hold=cầm, túm
shirt=áo sơ mi
moment=khoảnh khắc (for a moment = một lúc)
figure=hình người, cái bóng
model=mô hình
thief=kẻ gian, kẻ trộm
change=thay, tráo
collection=bộ sưu tập
pay=trả tiền
money=tiền
café=quán cà phê
cafe=quán cà phê
bag=túi, ba lô
bread=bánh mì
bottle=cái chai
favourite=yêu thích nhất
visitor=khách tham quan
lockers=tủ gửi đồ
touch=chạm vào
flash=đèn flash (của máy ảnh)
staff=nhân viên
member=thành viên (staff member = nhân viên)
wear=đeo, mặc
front=phía trước (front door = cửa trước)
postcard=bưu thiếp
desk=quầy, bàn
note=mẩu giấy ghi chú
busy=bận
sixty=sáu mươi
sixty-two=sáu mươi hai
fourteen=mười bốn
twenty=hai mươi
twenty-one=hai mươi mốt
thousand=nghìn
hundred=trăm
dong=đồng (tiền Việt Nam)
guide=hướng dẫn viên
tour=chuyến tham quan có người dẫn
boss=sếp
groups=đoàn khách
photo=bức ảnh
himself=chính anh ấy
says=nói; (đồng hồ) chỉ
clock=đồng hồ
letters=chữ cái
sign=tấm biển
left=bên trái
right=bên phải; đúng
idea=ý tưởng
brilliant=tuyệt vời
team=đội
together=cùng nhau
hide=giấu
later=lát nữa, sau này
work=công việc (after work = hết giờ làm)
count=đếm
clear=rõ ràng
retired=đã nghỉ hưu
secret=bí mật
thin=mỏng, nhỏ
wire=sợi dây thép
trick=mẹo
job=công việc
cool=tuyệt
hospital=bệnh viện
interview=phỏng vấn
doctor=bác sĩ
story=câu chuyện, bài báo
late=muộn
happen=xảy ra
need=cần
hurt=làm đau
wrong=sai
police=công an, cảnh sát
truth=sự thật
pin=kim cài
broken=bị gãy
alone=một mình
minutes=phút
dark=tối
visit=thăm
country=đất nước
fun=vui
sorry=xin lỗi
quiet=yên tĩnh
ooh=ôi
worry=lo lắng
oh=ôi
ok=ổn, được
next=tiếp theo (next to = bên cạnh)
lot=nhiều (a lot = rất nhiều)
someone=ai đó
somebody=ai đó
goes=đi
opens=mở ra
same=giống nhau, cùng một
stops=dừng lại
eyes=mắt
we're=chúng ta là, chúng tớ đang (we are)
you're=bạn là, cậu là (you are)
after=sau, sau khi
another=khác, một… khác
around=xung quanh
badge=bảng tên, huy hiệu
between=ở giữa
call=gọi
chair=cái ghế
eleven=mười một
fifteen=mười lăm
fifty=năm mươi
free=tự do, rảnh (free time = giờ nghỉ tự do)
green=màu xanh lá, xanh lục
half=một nửa (half past twelve = 12 giờ 30)
hand=bàn tay
how=thế nào (how many / how much = bao nhiêu)
leave=để lại; rời đi
little=nhỏ, bé
lose=đánh rơi, làm mất
love=yêu, rất thích
man=người đàn ông
many=nhiều (đi với danh từ đếm được)
much=nhiều (đi với danh từ không đếm được)
nine=chín
ten=mười
six=sáu
notebook=sổ tay
remember=nhớ
restaurant=nhà hàng
run=chạy
sad=buồn
sell=bán
shelf=cái kệ, cái giá
sometimes=đôi khi, thỉnh thoảng
twelve=mười hai
wait=đợi; khoan đã
wall=bức tường (mirror wall = tường gương)
yellow=màu vàng
few=vài (a few = một vài)
anything=gì, bất cứ thứ gì (not … anything = không … gì)
watching=đang để mắt tới, đang theo dõi
watches=quan sát, theo dõi
`));
})();
