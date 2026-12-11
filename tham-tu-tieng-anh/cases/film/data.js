// Case "The Match That Never Was" — a short case (about 30 minutes) for Global Success 6, Unit 7: Television.
// TV programmes and channels, Wh- questions (what, when, what time, where, who, why, how, how often), and / but /
// so / because. No past tense: what happens on Friday evening is told in Vietnamese, or in the present simple
// like a story. The only "Was" of the case is in its fixed title on the city map.
// Before a free showing of Quan's documentary about the old streets, Quan gets a small electric shock from the
// projector cable (he is OK: a bandage on his hand). Someone cuts the cable on purpose on Friday evening. The trick:
// an alibi by TV. Khang says he is at home watching the football live, and he knows who scores. But the match is off
// because of the rain: the real TV schedule (fm_schedule) shows swimming on Sport TV at eight.
// World data here; the story is in story.js, the pictures, the furniture and the rooms' own looks in art.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.film = {
    id: 'film',
    title: 'The Match That Never Was',
    titleVi: 'Trận bóng không có thật',
    grade: 6, unit: 7, order: 7, size: 'short', place: 'cinema', minutes: 30, cover: 'fm_schedule',
    after: ['tet'],
    focus: 'Chương trình TV và kênh TV: What’s on? It’s on at eight on Sport TV · Câu hỏi Wh-: What, When, What time, Where, Who, Why, How, How often · Nối ý bằng and / but / so / because',
    blurb: 'Sáng thứ Bảy, rạp Sao Mai chiếu bộ phim tài liệu về những con phố cũ của Hải Dương. Nhưng trước giờ chiếu, anh kỹ thuật viên Quân bị điện giật khi bật máy chiếu: dây điện bị cắt cố ý. Một người khẳng định tối hôm trước mình ở nhà xem trực tiếp trận bóng, còn kể rõ ai ghi bàn. Nhưng trận bóng ấy có thật không?',
    start: { room: 'fm_lobby', x: 12.8, y: 6.6 },
    culprit: 'khang',
    names: ['Quan', 'Kien', 'Tram', 'Tuyet', 'Khang', 'Long', 'Mai', 'Lan', 'Phong', 'Nam', 'Minh', 'Vy', 'Thu', 'Ha', 'Hanh', 'Tu', 'Tien',
      'Hai', 'Duong', 'Dinh', 'Bach', 'Dang', 'Quach', 'Phat', 'Xu', 'Dong', 'Sao', 'Max', 'Mr', 'Mrs', 'Ms', 'Tet',
      'SAVE', 'THE', 'OLD', 'SHOPS', 'ON', 'BACH', 'DANG', 'STREET', 'OFF', 'LIVE', 'HANH', 'VND'],
    ranks: [
      { min: 0, title: 'Thám tử tập sự' },
      { min: 170, title: 'Thám tử nhí' },
      { min: 240, title: 'Thám tử tài ba' },
      { min: 280, title: 'Thám tử lừng danh' },
    ],
  };

  // Three people only this case has.
  const LOOK = TT.cast.looks;
  LOOK.kien = LOOK.kien || { sex: 'm', skin: '#e0b088', hair: '#6d6a66', style: 'short', shirt: '#8a6a4a', pants: '#3a3530', adult: true };
  LOOK.tram = LOOK.tram || { sex: 'f', skin: '#f0c49c', hair: '#2a1d16', style: 'pony', shirt: '#e0503c', pants: '#3a3f55', adult: true, apron: '#f2d16b' };
  LOOK.tuyet = LOOK.tuyet || { sex: 'f', skin: '#e2b089', hair: '#cfcfd4', style: 'bun', shirt: '#6f9a64', pants: '#2f2a28', adult: true, glasses: true };

  C.people = {
    quan: { name: 'Quan', role: 'Kỹ thuật viên rạp Sao Mai', about: 'Khoảng 25 tuổi, mê phim, hiền và nhiệt tình. Anh tự làm bộ phim tài liệu “Our Old Streets” trong thời gian rảnh. Sáng nay anh bị điện giật nhẹ, bỏng nhẹ tay phải; cấp cứu đã khám và băng lại, anh không sao.', look: LOOK.quan },
    kien: { name: 'Mr. Kien', role: 'Chủ rạp Sao Mai', suspect: true, about: 'Ngoài năm mươi, áo vest nâu cũ, tay lúc nào cũng cầm chùm chìa khoá. Rạp vắng, thiếu tiền; Công ty Quách Phát hỏi mua rạp. Ông từng bảo anh Quân: “Đừng chiếu phim!”', look: LOOK.kien },
    tram: { name: 'Ms. Tram', role: 'Cô bán bỏng ngô ở sảnh rạp', suspect: true, about: 'Nhanh nhảu, nói to, đeo tạp dề vàng. Cô thích trung tâm thương mại và không thích bộ phim. Cô có chìa khoá cửa sau và một chiếc áo mưa dài.', look: LOOK.tram },
    khang: { name: 'Khang', role: 'Người của Công ty Quách Phát', suspect: true, about: 'Mũ lưỡi trai đen, áo khoác tối màu, dưới nách kẹp một tờ báo cuộn tròn. Chiều thứ Sáu nào cũng tới rạp “bàn chuyện mua rạp” với ông Kiên.', look: LOOK.khang },
    tuyet: { name: 'Mrs. Tuyet', role: 'Bà bán nước chè ở hẻm sau rạp', about: 'Hơn bảy mươi tuổi, vui tính. Tối nào bà cũng ngồi quán, xem chiếc TV nhỏ để kênh Sport TV.', look: LOOK.tuyet },
    mai: { name: 'Ms. Mai', role: 'Cô chủ nhiệm 6A', about: 'Dẫn lớp 6A và 6B đi xem phim. Lúc 8 giờ 30, cô là người đầu tiên vào phòng chiếu: hàng ghế đầu khi ấy còn trống.', look: LOOK.mai },
    long: { name: 'Mr. Long', role: 'Bác bảo vệ trường, công an đã nghỉ hưu', about: 'Mang nước tới cho hai lớp lúc 9 giờ. Bác luôn nói: nghĩ thôi chưa đủ, phải có bằng chứng.', look: LOOK.long },
    lan: { name: 'Lan', role: 'Lớp 6A, bạn thân', about: 'Bà Hạnh của Lan có mặt trong bộ phim của anh Quân. Sau Tết, tiệm bánh nhà Lan vẫn vắng khách.', look: LOOK.lan },
    phong: { name: 'Phong', role: 'Lớp 6B, “thám tử” tự phong', about: 'Vẫn đoán rất nhanh, nhưng lần này Phong có một ý thông minh.', look: LOOK.phong },
    minh: { name: 'Minh', role: 'Lớp 6A, mê thể thao', about: 'Thứ Sáu nào Minh cũng xem bóng đá trên TV.', look: LOOK.minh },
    nam: { name: 'Nam', role: 'Lớp 6A, mê máy ảnh và rô-bốt', about: 'Nam cũng đang làm một bộ phim nhỏ bằng máy ảnh của mình.', look: LOOK.nam },
    vy: { name: 'Vy', role: 'Lớp 6B', about: 'Rất ít nói. Vy đứng ở lối đi bên trái, sát đầu hàng ghế đầu, lặng lẽ vuốt phẳng một tờ giấy trắng.', look: LOOK.vy },
    thuha: { name: 'Thu Ha', role: 'Phóng viên Báo Phố Bạch Đằng', about: '9 giờ 15 chị mới tới rạp. Sáng nào các kênh TV cũng gửi cho toà báo danh sách những chương trình đã thật sự phát tối hôm trước.', look: LOOK.thuha },
  };
  C.playerLooks = TT.cast.detectives;

  // What people say that the detective writes down. Times are written with numbers too (6:00, 8:00), so the
  // timeline finds them in the notebook (TT.state.timedNotes).
  C.statements = {
    quan_check: { who: 'quan', en: 'On Friday at 6:00 p.m., the projector is OK, and the cable is OK. I clean the floor, and then I lock the room.', vi: 'Thứ Sáu lúc 6 giờ tối, máy chiếu ổn, dây điện cũng ổn. Anh quét sạch sàn rồi khoá phòng lại.' },
    tuyet_eight: { who: 'tuyet', en: 'At 8:00 p.m., a person in a long dark raincoat opens the back door with something small. At 8:30, the person runs away.', vi: 'Lúc 8 giờ tối, một người mặc áo mưa dài màu tối mở cửa sau bằng một thứ nho nhỏ. 8 giờ 30, người đó chạy mất.' },
    kien_tv: { who: 'kien', en: 'At 8:00 on Friday evening, I’m on Xu Dong Tonight, a live programme on Xu Dong TV, until 8:30.', vi: '8 giờ tối thứ Sáu, tôi lên chương trình trực tiếp Xu Dong Tonight của kênh Xu Dong TV, tới 8 giờ 30.' },
    tram_bakery: { who: 'tram', en: 'At 8:00 on Friday evening, I’m at Grandma Hanh’s house. I’m buying sixty small cakes, and we’re watching Happy Kitchen.', vi: '8 giờ tối thứ Sáu, cô ở nhà bà Hạnh. Cô mua sáu mươi cái bánh nhỏ, và cô với bà đang xem Bếp Vui.' },
    khang_tv: { who: 'khang', en: 'At 8:00 on Friday evening, I’m at home. I’m watching the football on Sport TV, live. Tien scores two goals.', vi: '8 giờ tối thứ Sáu, tôi ở nhà. Tôi đang xem trực tiếp bóng đá trên Sport TV. Tiến ghi hai bàn.' },
    minh_match: { who: 'minh', en: 'This Friday there isn’t a football match. It’s off because of the heavy rain in Nam Dinh.', vi: 'Thứ Sáu này không có trận bóng nào. Trận đấu bị hoãn vì mưa to ở Nam Định.' },
  };

  // Sao Mai Cinema, at the end of Bach Dang Street: four rooms, 20 x 9 tiles with a wall all round (see
  // cases/trophy/data.js). Map:  fm_lane ↔ (left) fm_lobby ↔ (right) fm_hall ;  fm_lobby ↔ (top, the stairs) fm_booth
  // fm_lobby: the TV high on the wall top left (a thing), the yellow raincoat on its hook right of it (a thing), the
  //   snack bar below them with the key hook at its right end, Ms. Tram behind it; the poster of the film on its
  //   stand top right (a thing), the ticket desk bottom right, the glass front door in the bottom wall, a bench
  //   bottom left with Quan standing at its right end. Nothing at x 9–11 near the top wall (the stairs).
  // fm_hall: the big screen along the top wall; three rows of red seats with an aisle in the middle (x 8.5–11), a lane
  //   on the left (x 1–3.5) and one on the right (x 16.5–19); the single seat at the right end of the front row
  //   holds the paper crane (the crane is a thing, fm_seat, over the seat; it goes once it is in the notebook).
  // fm_booth: the small window on the top wall, the old projector on its iron table under it (a thing), its cable
  //   on the floor to the right (a thing), the wet page close under the table (a thing), the checklist on the wall
  //   (a thing), the fuse box right of it, a shelf of film tins top left.
  // fm_lane (outdoors, wet after the rain): the back of the cinema along the top with its green iron back door, the
  //   lock right of the door (a thing), Mrs. Tuyet's tea stall on the left (a thing), puddles, a green bin.
  // Every room has a floor and a wall (or surroundings) of this case's own (art.js), so no other place looks the same.
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  const seats = (y) => [P('film_seats', 6.0, y, 5.0, 0.8), P('film_seats', 13.6, y, 5.2, 0.8)];
  C.rooms = {
    fm_lobby: {
      name: 'Cinema Lobby', nameVi: 'Sảnh rạp Sao Mai', floor: 'film_carpet', wall: '#6b2a33', wallStyle: 'film_posters',
      doors: [
        { x: 0, y: 4, to: 'fm_lane', tx: 10, ty: 1, label: 'Back Lane' },
        { x: 10, y: 0, to: 'fm_booth', tx: 10, ty: 7, label: 'Projection Room' },
        { x: 19, y: 4, to: 'fm_hall', tx: 1, ty: 4, label: 'Cinema Hall' },
      ],
      props: [
        P('film_snack', 4.6, 3.4, 3.6, 0.9),
        P('film_ticket', 16.6, 6.6, 2.8, 0.9),
        P('film_frontdoor', 12.8, 7.6, 2.6, 0.6, { flat: true }),
        P('bench', 8.0, 6.9, 2.4, 0.7), P('plant', 18.4, 1.5, 0.8, 0.8), P('plant', 1.5, 7.0, 0.8, 0.8),
      ],
    },
    fm_hall: {
      name: 'Cinema Hall', nameVi: 'Phòng chiếu phim', floor: 'film_aisle', wall: '#2a2440', wallStyle: 'film_screen',
      doors: [{ x: 0, y: 4, to: 'fm_lobby', tx: 18, ty: 4, label: 'Lobby' }],
      props: [
        P('film_seats', 6.0, 2.4, 5.0, 0.8), P('film_seats', 13.2, 2.4, 4.4, 0.8), P('film_seat', 16.0, 2.4, 0.8, 0.8),
        ...seats(4.2), ...seats(5.8),
        P('plant', 18.4, 7.3, 0.8, 0.8),
      ],
    },
    fm_booth: {
      name: 'Projection Room', nameVi: 'Phòng máy chiếu', floor: 'film_boards', wall: '#4a4f55', wallStyle: 'film_booth',
      doors: [{ x: 10, y: 8, to: 'fm_lobby', tx: 10, ty: 1, label: 'Lobby' }],
      props: [
        P('film_window', 9.0, 0.6, 1.2, 0.7, { flat: true }),
        P('film_switch', 15.6, 0.7, 1.0, 0.8, { flat: true }),
        P('film_reels', 3.4, 1.6, 2.6, 1.0),
        P('stool', 16.4, 5.8, 0.7, 0.7), P('box', 3.2, 6.6, 1.0, 0.8),
      ],
    },
    fm_lane: {
      name: 'Back Lane', nameVi: 'Hẻm sau rạp', floor: 'film_wetstone', wall: '#8a8f86', outdoor: true, around: 'film_lane',
      doors: [{ x: 10, y: 0, to: 'fm_lobby', tx: 1, ty: 4, label: 'Back Door' }],
      props: [
        P('stool', 4.0, 5.8, 0.7, 0.7), P('stool', 5.8, 5.8, 0.7, 0.7),
        P('puddle', 12.8, 4.8, 1.6, 0.7, { flat: true }), P('puddle', 15.6, 6.8, 1.4, 0.6, { flat: true }),
        P('film_bin', 16.8, 2.0, 1.0, 0.9),
      ],
    },
  };

  // Clue ids start with fm_: clue pictures of all cases share one table.
  C.clues = {
    fm_cable: { en: 'cut cable', vi: 'dây điện bị cắt', desc: 'The projector cable. A short piece of its cover isn’t there. The cut is straight and clean, and there aren’t any teeth marks. Someone cuts it on purpose. On Saturday at 8:10 a.m., Quan touches it.', descVi: 'Dây điện của máy chiếu. Lớp vỏ mất một đoạn ngắn. Vết cắt thẳng, gọn, không có vết răng nào. Có người cố ý cắt. Sáng thứ Bảy lúc 8 giờ 10, anh Quân chạm vào nó.', where: 'Projection Room' },
    fm_page: { en: 'wet newspaper page', vi: 'trang báo ướt', desc: 'A wet, torn page under the projector table: page 7 of Thursday’s Xu Dong News, the TV page. Someone circles “Sport TV: Football LIVE” in pen.', descVi: 'Một trang báo ướt, rách mép dưới gầm bàn máy chiếu: trang 7 tờ Xu Dong News thứ Năm, trang TV. Có người khoanh bút dòng “Sport TV: Bóng đá TRỰC TIẾP”.', where: 'Projection Room' },
    fm_wire: { en: 'thin wire in the lock', vi: 'sợi dây thép trong ổ khoá', desc: 'A thin wire in the lock of the back door. It isn’t straight. There are new scratches around the lock. Someone opens the door without a key.', descVi: 'Một sợi dây thép nhỏ, cong queo, kẹt trong ổ khoá cửa sau. Quanh ổ khoá có những vết xước mới. Có người mở cửa mà không cần chìa khoá.', where: 'Back Lane' },
    fm_crane: { en: 'paper crane', vi: 'con hạc giấy', desc: 'A white paper crane on a seat in the front row. There are words on it in blue: BACH DANG STREET.', descVi: 'Một con hạc giấy trắng trên một chiếc ghế ở hàng đầu. Trên đó có chữ viết bằng mực xanh: BACH DANG STREET (phố Bạch Đằng).', where: 'Cinema Hall' },
    fm_receipt: { en: 'Grandma Hanh’s note', vi: 'giấy ghi tiền của bà Hạnh', desc: 'Hanh’s Bakery, Friday: Ms. Tram comes at 7:45 p.m. and pays at 8:35 p.m. for sixty small cakes. Lan is at home with her.', descVi: 'Tiệm bánh nhà bà Hạnh, thứ Sáu: cô Trâm đến lúc 7 giờ 45 tối, trả tiền sáu mươi cái bánh nhỏ lúc 8 giờ 35. Lan ở nhà cùng cô.', where: 'Cinema Hall' },
    fm_schedule: { en: 'the real TV schedule', vi: 'lịch phát sóng thật', desc: 'Friday evening, the real programmes. Sport TV, 8:00: the football match is off because of the heavy rain, so there is swimming. Xu Dong TV, 8:00–8:30: Xu Dong Tonight, live, with Mr. Kien.', descVi: 'Tối thứ Sáu, các chương trình thật sự được phát. Sport TV, 8:00: trận bóng bị hoãn vì mưa to, nên chiếu bơi lội. Xu Dong TV, 8:00–8:30: Xu Dong Tonight phát trực tiếp, có ông Kiên.', where: 'Cinema Lobby' },
    fm_paper: { en: 'Khang’s newspaper', vi: 'tờ báo của Khang', desc: 'Khang’s newspaper: Thursday’s Xu Dong News. Page 7, the TV page, isn’t there. The wet page from the projection room fits its torn edge.', descVi: 'Tờ báo của Khang: Xu Dong News số thứ Năm. Không có trang 7, trang TV. Trang báo ướt trong phòng máy chiếu khớp khít với mép rách của nó.', where: 'Cinema Lobby' },
  };

  C.docs = {
    fm_flyer: {
      title: 'OUR OLD STREETS', kind: 'poster',
      lines: [
        'A documentary by Quan',
        'Sao Mai Cinema, Bach Dang Street',
        'Saturday, 9:00 a.m. Free for classes 6A and 6B.',
        'In the film: Grandma Hanh, Mr. Tu and Mrs. Nam talk about their old shops.',
        'Why must we keep our old streets? Come and see!',
      ],
      vi: ['NHỮNG CON PHỐ CŨ CỦA CHÚNG TA', 'Phim tài liệu của Quân', 'Rạp Sao Mai, phố Bạch Đằng', 'Thứ Bảy, 9 giờ sáng. Miễn phí cho lớp 6A và 6B.', 'Trong phim: bà Hạnh, bác Tư và bà Năm kể về những cửa hàng cũ của họ.', 'Vì sao chúng ta phải giữ những con phố cũ? Hãy đến xem!'],
    },
    fm_guide: {
      title: 'XU DONG NEWS · THURSDAY · PAGE 7 — ON TV ON FRIDAY EVENING', kind: 'table',
      head: ['Time', 'Channel', 'Programme'],
      rows: [
        ['7:00 p.m.', 'Kids TV', 'Robot Max (cartoon)'],
        ['7:30 p.m.', 'Channel 1', 'Happy Kitchen: spring rolls'],
        ['8:00 p.m.', 'Xu Dong TV', 'Xu Dong Tonight (live): our old cinemas'],
        ['8:00 p.m.', 'Sport TV', '◯ Football LIVE: Hai Duong – Nam Dinh. Watch Tien, Hai Duong’s number 9! ◯'],
        ['8:30 p.m.', 'Channel 1', 'The weather'],
      ],
      vi: ['TRANG 7 BÁO XU DONG NEWS THỨ NĂM — TRÊN TV TỐI THỨ SÁU', 'Cột: Giờ · Kênh · Chương trình', '7:00 — Kids TV — Robot Max (phim hoạt hình)', '7:30 — Channel 1 — Bếp Vui: nem rán', '8:00 — Xu Dong TV — Xu Dong Tonight (trực tiếp): những rạp chiếu phim cũ', '8:00 — Sport TV — (được khoanh bút) Bóng đá TRỰC TIẾP: Hải Dương – Nam Định. Hãy xem Tiến, số 9 của Hải Dương!', '8:30 — Channel 1 — Dự báo thời tiết'],
    },
    fm_check: {
      title: 'PROJECTOR CHECK — every Friday at 6 p.m. and every Saturday at 8 a.m.', kind: 'table',
      head: ['Day', 'Time', 'Projector', 'Cable', 'Name'],
      rows: [
        ['Friday', '6:00 p.m.', 'OK', 'OK', 'Quan'],
        ['Saturday', '8:00 a.m.', '', '', ''],
      ],
      vi: ['KIỂM TRA MÁY CHIẾU — mỗi thứ Sáu lúc 6 giờ tối và mỗi thứ Bảy lúc 8 giờ sáng', 'Cột: Ngày · Giờ · Máy chiếu · Dây điện · Tên', 'Thứ Sáu — 6:00 tối — tốt — tốt — Quân', 'Thứ Bảy — 8:00 sáng — (để trống)'],
    },
    fm_receipt: {
      title: 'HANH’S BAKERY', kind: 'receipt',
      lines: [
        'Friday evening',
        'Ms. Tram comes at 7:45 p.m.',
        '60 small cakes for the film: 300,000 VND',
        'Money: OK at 8:35 p.m.',
        'Thank you! — Hanh',
      ],
      vi: ['TIỆM BÁNH BÀ HẠNH', 'Tối thứ Sáu', 'Cô Trâm đến lúc 7 giờ 45 tối', '60 cái bánh nhỏ cho buổi chiếu phim: 300.000 đồng', 'Đã nhận tiền lúc 8 giờ 35 tối', 'Cảm ơn! — Hạnh'],
    },
    fm_schedule: {
      title: 'FRIDAY EVENING ON TV — THE REAL PROGRAMMES (from the TV channels)', kind: 'table',
      head: ['Time', 'Channel', 'Programme'],
      rows: [
        ['7:00 – 7:30 p.m.', 'Kids TV', 'Robot Max (cartoon)'],
        ['7:30 – 8:30 p.m.', 'Channel 1', 'Happy Kitchen: spring rolls'],
        ['8:00 – 8:30 p.m.', 'Xu Dong TV', 'Xu Dong Tonight (LIVE). Guest: Mr. Kien, Sao Mai Cinema'],
        ['8:00 p.m.', 'Sport TV', 'Football: Hai Duong – Nam Dinh. OFF: heavy rain in Nam Dinh. No match tonight.'],
        ['8:00 – 8:30 p.m.', 'Sport TV', 'Swimming: the fastest swimmers'],
        ['8:30 – 9:00 p.m.', 'Sport TV', 'Sport news'],
      ],
      vi: ['TỐI THỨ SÁU TRÊN TV — CÁC CHƯƠNG TRÌNH THẬT (do các kênh gửi)', 'Cột: Giờ · Kênh · Chương trình', '7:00–7:30 — Kids TV — Robot Max (phim hoạt hình)', '7:30–8:30 — Channel 1 — Bếp Vui: nem rán', '8:00–8:30 — Xu Dong TV — Xu Dong Tonight (TRỰC TIẾP). Khách mời: ông Kiên, rạp Sao Mai', '8:00 — Sport TV — Bóng đá: Hải Dương – Nam Định. HOÃN: mưa to ở Nam Định. Tối nay không có trận đấu.', '8:00–8:30 — Sport TV — Bơi lội: những người bơi nhanh nhất', '8:30–9:00 — Sport TV — Tin thể thao'],
    },
    fm_alibi: {
      title: 'WHERE ARE THEY AT 8:00 p.m. ON FRIDAY?', kind: 'table',
      head: ['Person', 'Where?', 'Who or what says so?'],
      rows: [
        ['Mr. Kien', 'on TV: Xu Dong Tonight, live', 'only Mr. Kien'],
        ['Ms. Tram', 'at Grandma Hanh’s house', 'only Ms. Tram'],
        ['the man from Quach Phat', '?', '?'],
      ],
      vi: ['HỌ Ở ĐÂU LÚC 8 GIỜ TỐI THỨ SÁU?', 'Cột: Người · Ở đâu? · Ai hoặc cái gì chứng minh?', 'Ông Kiên — trên TV: Xu Dong Tonight, trực tiếp — mới chỉ có lời ông Kiên', 'Cô Trâm — ở nhà bà Hạnh — mới chỉ có lời cô Trâm', 'Người của Quách Phát — ? — ?'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    cinema: V('cinema', '/ˈsɪnəmə/', 'rạp chiếu phim', 'Sao Mai Cinema is sixty years old.', 'Rạp Sao Mai đã sáu mươi năm tuổi.', ['cinemas']),
    documentary: V('documentary', '/ˌdɒkjuˈmentri/', 'phim tài liệu', 'Quan’s documentary is about old streets.', 'Phim tài liệu của anh Quân kể về những con phố cũ.', ['documentaries']),
    electric_shock: V('electric shock', '/ɪˌlektrɪk ˈʃɒk/', 'điện giật', 'Quan gets a small electric shock.', 'Anh Quân bị điện giật nhẹ.', ['electric shocks']),
    technician: V('technician', '/tekˈnɪʃn/', 'kỹ thuật viên', 'Quan is the technician of the cinema.', 'Anh Quân là kỹ thuật viên của rạp.', ['technicians']),
    projector: V('projector', '/prəˈdʒektə/', 'máy chiếu', 'The projector is in a small room upstairs.', 'Máy chiếu ở trong một căn phòng nhỏ trên lầu.', ['projectors']),
    cable: V('cable', '/ˈkeɪbl/', 'dây điện, dây cáp', 'Never touch a broken cable.', 'Không bao giờ chạm vào dây điện hỏng.', ['cables']),
    on_purpose: V('on purpose', '/ɒn ˈpɜːpəs/', 'cố ý', 'Someone cuts the cable on purpose.', 'Có người cố ý cắt dây điện.'),
    match: V('match', '/mætʃ/', 'trận đấu', 'The football match is on at eight.', 'Trận bóng đá chiếu lúc tám giờ.', ['matches']),
    live: V('live', '/laɪv/', 'trực tiếp (truyền hình)', 'Xu Dong Tonight is a live programme.', 'Xu Dong Tonight là một chương trình trực tiếp.'),
    programme: V('programme', '/ˈprəʊɡræm/', 'chương trình (TV)', 'My favourite programme is Robot Max.', 'Chương trình tớ thích nhất là Robot Max.', ['programmes']),
    channel: V('channel', '/ˈtʃænl/', 'kênh (TV)', 'Robot Max is on Kids TV. It’s a channel for children.', 'Robot Max chiếu trên Kids TV. Đó là kênh cho trẻ em.', ['channels']),
    cartoon: V('cartoon', '/kɑːˈtuːn/', 'phim hoạt hình', 'Phong watches cartoons every day.', 'Ngày nào Phong cũng xem phim hoạt hình.', ['cartoons']),
    news: V('news', '/njuːz/', 'tin tức; chương trình thời sự', 'Xu Dong Tonight tells people the news of our city.', 'Xu Dong Tonight đưa tin tức của thành phố mình.'),
    raincoat: V('raincoat', '/ˈreɪnkəʊt/', 'áo mưa', 'The person is wearing a long dark raincoat.', 'Người đó mặc một chiếc áo mưa dài màu tối.', ['raincoats']),
    lock: V('lock', '/lɒk/', 'ổ khoá; khoá (cửa)', 'There is a thin wire in the lock.', 'Có một sợi dây thép nhỏ trong ổ khoá.', ['locks']),
    score: V('score', '/skɔː/', 'ghi bàn', 'Who scores the goals?', 'Ai ghi bàn?', ['scores']),
    schedule: V('TV schedule', '/ˌtiː ˈviː ˈʃedjuːl/', 'lịch phát sóng', 'The TV schedule shows the real programmes.', 'Lịch phát sóng cho biết các chương trình thật.', ['schedule', 'schedules', 'TV schedules']),
    alibi: V('alibi', '/ˈæləbaɪ/', 'chứng cứ ngoại phạm', 'Ms. Tram has a good alibi.', 'Cô Trâm có chứng cứ ngoại phạm chắc chắn.', ['alibis']),
  };

  const L = (title, body, examples, quick) => ({ title, body, examples, quick });
  const Q = (id, q, opts, extra) => Object.assign({ id, type: 'mcq', q, opts: opts.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] })) }, extra);
  C.lessons = {
    wh: L('Câu hỏi Wh-', [
      'What = cái gì: What do you watch on TV? · What time = mấy giờ: What time is the match?',
      'When = khi nào: When does the film start? · Where = ở đâu: Where are you at eight o’clock?',
      'Who = ai: Who scores the goals? · Why = tại sao (trả lời bằng because): Why is the match off? — Because of the rain.',
      'How = như thế nào, bằng cách nào: How do you know the time? · How often = bao lâu một lần: How often do you watch football? — Every Friday.',
      'Câu hỏi với động từ thường: Từ để hỏi + do / does + chủ ngữ + động từ: What time do you check the projector? Where does she work?',
      'Câu hỏi với “be”: Từ để hỏi + am / is / are + chủ ngữ: Where are you at eight o’clock?',
    ], [['What time do you check the projector?', 'Anh kiểm tra máy chiếu lúc mấy giờ?'], ['Where are you at eight o’clock on Friday?', 'Lúc tám giờ tối thứ Sáu bạn ở đâu?'], ['Who scores two goals?', 'Ai ghi hai bàn?'], ['How often do you watch football?', 'Bạn xem bóng đá bao lâu một lần?']],
    Q('fm_q_wh', 'Muốn hỏi “Bạn xem bóng đá bao lâu một lần?”, câu nào đúng?', [
      ['How often do you watch football?', 1],
      ['How many do you watch football?', '“How many” hỏi số lượng (bao nhiêu cái). Hỏi bao lâu một lần thì dùng “How often”.'],
      ['What time often you watch football?', '“What time” hỏi mấy giờ, và câu còn thiếu “do”. Đúng là: How often do you watch football?'],
    ])),
    tvtalk: L('Nói về chương trình TV', [
      'Hỏi trên TV có gì: What’s on TV tonight? / What’s on Sport TV at eight?',
      'Nói chương trình chiếu lúc nào, kênh nào: It’s on at eight o’clock on Sport TV. (at + giờ, on + kênh, on + thứ)',
      'live = phát trực tiếp (đang xảy ra đúng lúc ấy) · on tape = ghi hình sẵn.',
      'Một số chương trình: cartoon (phim hoạt hình), the news (thời sự), a football match (trận bóng đá), a cooking programme (chương trình nấu ăn), a documentary (phim tài liệu).',
      'My favourite programme is… = Chương trình tớ thích nhất là…',
    ], [['What’s on TV tonight?', 'Tối nay TV có gì?'], ['Robot Max is on Kids TV at seven o’clock.', 'Robot Max chiếu trên Kids TV lúc bảy giờ.'], ['The match is live.', 'Trận đấu được phát trực tiếp.'], ['My favourite programme is Happy Kitchen.', 'Chương trình tôi thích nhất là Bếp Vui.']],
    Q('fm_q_tv', 'Chọn câu đúng: “Phim hoạt hình chiếu trên Kids TV lúc bảy giờ.”', [
      ['The cartoon is on Kids TV at seven o’clock.', 1],
      ['The cartoon is in Kids TV on seven o’clock.', 'Nói “on” + kênh (on Kids TV) và “at” + giờ (at seven o’clock).'],
      ['The cartoon is at Kids TV in seven o’clock.', 'Kênh TV dùng “on”, giờ dùng “at”: on Kids TV at seven o’clock.'],
    ], { words: ['cartoon', 'channel'] })),
    conj: L('and / but / so / because', [
      'and = và: nối hai ý cùng chiều. It’s raining, and it’s dark.',
      'but = nhưng: nối hai ý trái ngược. The raincoat is long, but it’s yellow.',
      'so = nên, vì vậy: đứng trước KẾT QUẢ. It’s raining in Nam Dinh, so the match is off.',
      'because = bởi vì: đứng trước LÝ DO. The match is off because it’s raining. · because of + danh từ: because of the rain.',
      'Mẹo: “so” và “because” ngược chiều nhau: A, so B = B because A.',
    ], [['The person doesn’t have a key, so he or she uses a wire.', 'Người đó không có chìa khoá, nên dùng dây thép.'], ['The match is off because of the heavy rain.', 'Trận đấu bị hoãn vì mưa to.'], ['Quan is OK, but his hand hurts.', 'Anh Quân không sao, nhưng tay anh bị đau.'], ['Mrs. Tuyet doesn’t like swimming, but she’s watching it.', 'Bà Tuyết không thích bơi lội, nhưng bà vẫn xem.']],
    Q('fm_q_conj', 'Chọn từ đúng: “The match is off ___ it’s raining a lot.”', [
      ['because', 1],
      ['so', '“so” đứng trước kết quả. Ở đây “it’s raining a lot” là LÝ DO, nên dùng “because”.'],
      ['but', 'Hai ý không trái ngược nhau: mưa to là lý do trận đấu bị hoãn. Dùng “because”.'],
    ], { words: ['match'] })),
  };

  // ---- this case's part of the long story (cases/mua-1.js) -------------------------------------------
  C.crane = { n: 6, word: 'BACH DANG STREET' };
  C.notes = [
    { id: 'fm_crane6', thread: 'cranes', text: 'Con hạc giấy thứ sáu, con cuối cùng: trên chiếc ghế cuối hàng đầu, phòng chiếu rạp Sao Mai, sáng thứ Bảy. Giấy trắng, chữ BACH DANG STREET in hoa bằng mực xanh. Cô Mai vào phòng lúc 8 giờ 30, hàng ghế đầu còn trống; 8 giờ 45 em tìm thấy con hạc. Trong mười lăm phút ấy, lớp 6A và 6B đã ngồi trong phòng: Lan, Nam, Minh, Vy và các bạn. Câu đã đủ: SAVE THE OLD SHOPS ON BACH DANG STREET — Hãy cứu những cửa hàng cũ trên phố Bạch Đằng!' },
    { id: 'fm_vy', thread: 'cranes', text: 'Vy (6B) đi xem phim cùng lớp, đứng ở lối đi bên trái, sát đầu hàng ghế đầu, lặng lẽ vuốt phẳng một tờ giấy trắng. Vy nói: “Tớ muốn xem những con phố cũ… trước khi chúng mất đi.”' },
    { id: 'fm_thuha', thread: 'thuha', text: 'Chị Thu Hà tới rạp lúc 9 giờ 15, sau khi con hạc BACH DANG STREET đã nằm trong sổ tay của em. Chị mang danh sách chương trình thật các kênh TV gửi toà báo: nhờ nó mà phá được chứng cứ ngoại phạm của Khang. Chị sẽ viết bài về Đội thám tử Xứ Đông.' },
    { id: 'fm_khang', thread: 'quach', text: 'Vụ rạp Sao Mai: Khang cắt dây điện máy chiếu để bộ phim phản đối trung tâm thương mại không được chiếu. Hắn nói tối thứ Sáu ở nhà xem trực tiếp trận bóng, nhưng lịch phát sóng ghi trận đấu bị hoãn vì mưa (manh mối “lịch phát sóng thật”). Trang báo hắn đánh rơi ở phòng máy chiếu khớp với tờ báo của hắn. Sợi dây thép trong ổ khoá: cùng mẹo ở nhà hàng bác Tư. Khang bị công an bắt nhưng không chịu nói ai thuê: “Chẳng ai trả tiền cho tôi cả.” Ông Kiên kể: người của Quách Phát đến rạp mỗi chiều thứ Sáu, đòi mua rạp.' },
    { id: 'fm_phong', thread: 'phong', text: 'Vụ rạp Sao Mai: Phong nêu ý hay (chương trình TV có thể không phát trực tiếp), rồi ghép trang báo ướt vào tờ báo của Khang. Lần này Phong nói: “Tớ muốn có bằng chứng thật.” Cuối vụ, Phong và em lập Đội thám tử Xứ Đông.' },
    { id: 'fm_long', thread: 'long', text: 'Bác Long nhận ra mẹo mở khoá bằng sợi dây thép, giống ở nhà hàng bác Tư. Bác dạy: “Nghĩ thôi thì chưa đủ. Thám tử giỏi luôn cần bằng chứng.” Bác đứng chặn ở hẻm sau, giúp công an bắt Khang.' },
    { id: 'fm_bakery', thread: 'bakery', text: 'Sau Tết, tiệm bánh nhà Lan vẫn vắng, bố mẹ Lan vẫn tính bán tiệm. Trong bộ phim của anh Quân, bà Hạnh kể về tiệm bánh năm mươi năm trên phố Bạch Đằng; cả rạp vỗ tay. Ông Kiên quyết không bán rạp nữa. Lan mong bố mẹ cũng giữ tiệm lại.' },
  ];
  C.links = [['cranes', 'bakery'], ['quach', 'long'], ['quach', 'bakery']];
  C.news = {
    no: 6, by: 'Thu Ha', picture: 'fm_schedule',
    headline: 'No Match on Friday!', headlineVi: 'Thứ Sáu làm gì có trận bóng!',
    lines: [
      ['Quan, the technician of Sao Mai Cinema, gets a small electric shock on Saturday morning. He is OK now.', 'Anh Quân, kỹ thuật viên rạp Sao Mai, bị điện giật nhẹ vào sáng thứ Bảy. Giờ anh đã ổn.'],
      ['Someone cuts the projector cable on purpose on Friday evening.', 'Có người cố ý cắt dây điện máy chiếu vào tối thứ Sáu.'],
      ['A man says: “I’m at home. I’m watching the football on TV.” But there isn’t a match on Friday: it’s off because of the rain!', 'Một người đàn ông nói: “Tôi ở nhà. Tôi đang xem bóng đá trên TV.” Nhưng thứ Sáu làm gì có trận đấu nào: trận đấu bị hoãn vì mưa!'],
      ['The police take the man. Quan’s film about our old streets is on at ten, and everybody claps.', 'Công an đã đưa người đàn ông đi. Phim của anh Quân về những con phố cũ được chiếu lúc mười giờ, và mọi người vỗ tay.'],
      ['Our two young detectives now have a team: the Xu Dong Detective Team!', 'Hai thám tử nhỏ của chúng ta giờ đã có một đội: Đội thám tử Xứ Đông!'],
    ],
    next: 'Số sau: Uỷ ban họp bàn việc xây trung tâm thương mại trên phố Bạch Đằng. Ai đứng sau mọi chuyện? Và ai là người gấp những con hạc giấy?',
  };

  // Words of this case on top of the shared dictionary.
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
lobby=sảnh
hall=phòng lớn, phòng chiếu phim
upstairs=trên lầu
screen=màn ảnh
seat=chiếc ghế
seats=những chiếc ghế
row=hàng (front row = hàng ghế đầu)
front=phía trước (front row = hàng ghế đầu)
film=bộ phim
films=những bộ phim
free=miễn phí; rảnh (free time = thời gian rảnh)
classes=các lớp
streets=những con phố
shops=những cửa hàng
shopping=mua sắm (shopping centre = trung tâm thương mại)
centre=trung tâm (shopping centre = trung tâm thương mại)
keep=giữ, giữ lại
look after=trông coi
lights=đèn
touch=chạm vào
zap=xẹt! (tiếng điện giật)
snip=tách! (tiếng cắt)
hand=bàn tay
hurts=đau
really=thật sự, thật đấy
children=các em, các cháu
worry=lo lắng (Don’t worry = đừng lo)
electrician=thợ điện
calling=đang gọi điện
accident=tai nạn
find out=tìm ra, tìm hiểu
questions=câu hỏi
hospital=bệnh viện
ill=ốm
check=kiểm tra
checks=kiểm tra
key=chìa khoá
keys=chùm chìa khoá
hangs=treo
hook=cái móc
snack=đồ ăn vặt (snack bar = quầy đồ ăn vặt)
everybody=mọi người
closed=đóng cửa
open=mở; mở cửa
opens=mở
closes=nhắm (mắt), đóng
turn on=bật
turns on=bật
mice=những con chuột
teeth=răng
marks=vết
cut=cắt; vết cắt
cuts=cắt
straight=thẳng
clean=gọn, sạch
breaks=hỏng, đứt
broken=bị hỏng
power=điện, nguồn điện
off=tắt; bị hoãn (The match is off = trận đấu bị hoãn)
adult=người lớn
remember=nhớ
piece=mẩu, mảnh
paper=giấy; tờ báo
falls=rơi; ngã
falls down=ngã xuống
table=cái bàn
figure=cái bóng, dáng người
raining=đang mưa
moment=chốc lát (for a moment = một lúc)
eyes=đôi mắt
newspaper=tờ báo
page=trang (giấy)
tv=ti vi, truyền hình
star=ngôi sao
number=số
goals=bàn thắng
weather=thời tiết
spring rolls=nem rán
rolls=cuộn (spring rolls = nem rán)
spring=mùa xuân (spring rolls = nem rán)
tasty=ngon
kitchen=nhà bếp
chef=đầu bếp
tonight=tối nay
guest=khách mời
studio=trường quay
phone in=gọi điện vào (chương trình)
tie=cà vạt
tape=băng ghi hình (on tape = ghi hình sẵn)
popcorn=bỏng ngô
drinks=đồ uống
cakes=những cái bánh
sell=bán
buy=mua
buying=đang mua
bright=sáng
café=quán cà phê
dong=đồng (tiền Việt Nam)
thousand=nghìn
sixty=sáu mươi
together=cùng nhau
homework=bài tập về nhà
customer=khách hàng
twice=hai lần
thursday=thứ Năm
quarter=một phần tư (a quarter to eight = 8 giờ kém 15)
half=một nửa (half past eight = tám giờ rưỡi)
past=hơn, quá (half past eight = tám giờ rưỡi)
twenty-five=hai mươi lăm
business=chuyện làm ăn
meeting=cuộc họp
of course=tất nhiên
heavy=to, nặng (heavy rain = mưa to)
go out=ra ngoài
never mind=kệ nó, không sao
kids=mấy đứa nhóc
go away=đi chỗ khác
person=người
dark=tối màu; tối
something=thứ gì đó
runs away=chạy mất
swimming=bơi lội
swimmers=những người bơi
fastest=nhanh nhất
tea=nước chè
sun=nắng, mặt trời
thin=mảnh, nhỏ
wire=sợi dây thép
scratches=những vết xước
without=không có, không cần
restaurant=nhà hàng
storeroom=nhà kho
trick=mẹo
same=giống nhau, cùng một
police=công an, cảnh sát
officer=nhân viên (police officer = công an)
retired=đã nghỉ hưu
clear=rõ ràng
times=giờ giấc
arrives=đến nơi
pays=trả tiền
gets=bị; nhận được
proof=bằng chứng
thinking=suy nghĩ
enough=đủ
catch=bắt
watching=đang xem; đang để mắt tới
ideas=ý tưởng
better=tốt hơn
anybody=bất cứ ai
fits=khớp với
edge=mép
torn=bị rách
wet=ướt
different=khác nhau
send=gửi
story=bài báo; câu chuyện
office=toà báo, văn phòng
sorry=xin lỗi
beautiful=đẹp
sale=sự bán (for sale = để bán)
hope=mong, hy vọng
team=đội
land=vùng đất
claps=vỗ tay
young=trẻ, nhỏ tuổi
boring=chán
sleeping=đang ngủ
talking=đang nói
angry=tức giận
afraid=sợ
honestly=thật lòng
company=công ty
poster=áp phích
quiet=vắng, yên tĩnh
money=tiền
show=chiếu (phim)
another=một… khác
around=xung quanh
by=của, do (a film by Quan = phim của Quân)
call=gọi
city=thành phố
clock=đồng hồ
empty=trống
favourite=yêu thích nhất
hear=nghe nói
keys=chùm chìa khoá
mine=của tôi
miss=bỏ lỡ
pity=điều đáng tiếc (What a pity! = Tiếc quá!)
sit down=ngồi xuống
stay=ở lại
sure=chắc chắn
until=cho tới
yellow=màu vàng
nobody=không ai
nothing=không có gì
usually=thường
little=nhỏ, bé
sister=chị, em gái
busy=bận
easy=dễ
again=lại, lần nữa
hmm=hừm…
wait=khoan đã, chờ
maybe=có lẽ, có khi
real=thật
sport=thể thao
kids tv=kênh Kids TV (kênh cho trẻ em)
o’clock=giờ (đúng)
fast=nhanh
answer=đáp án, câu trả lời
fun=vui
anything=bất cứ điều gì
more=hơn nữa
pen=bút
circles=khoanh tròn
day=ngày
time=giờ, thời gian
person=người
guide=hướng dẫn
check=kiểm tra
name=tên
thank=cảm ơn
aren't=không là (are not)
we're=chúng tôi đang, chúng mình là (we are)
hanh's=của bà Hạnh
after=sau, sau khi
any=nào (not any = không… nào)
bar=quầy (snack bar = quầy đồ ăn vặt)
cover=lớp vỏ
crane=con hạc
eight=tám
electric=(thuộc về) điện
ends=kết thúc
evening=buổi tối
happening=đang xảy ra
happens=xảy ra
hot=nóng
how=thế nào, bằng cách nào (How often = bao lâu một lần)
lane=con hẻm
love=yêu, rất thích
loves=yêu, rất thích
make=làm
makes=làm
making=đang làm
man=người đàn ông
many=nhiều
nine=chín
note=mẩu giấy ghi
projection=sự chiếu phim (projection room = phòng máy chiếu)
rain=mưa
sad=buồn
saturday=thứ Bảy
seven=bảy
six=sáu
start=bắt đầu
starts=bắt đầu
ten=mười
twenty=hai mươi
watch=xem, theo dõi
floor=sàn nhà
wrong=sai
list=danh sách
television=ti vi, truyền hình
shows=cho thấy, ghi
well=rõ, giỏi
watches=xem
`));
})();
