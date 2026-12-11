// Case "The Meeting at the Town Hall" — the big final case of Season 1 (about 60 minutes, six rooms, four chapters)
// for Global Success 6: a review of Units 1–7 (present simple and adverbs of frequency, there is / there are and
// prepositions, the present continuous and describing people, comparatives and directions, countable / uncountable
// nouns and must / mustn't, should / shouldn't and some / any, Wh- questions and and / but / so / because).
// No past tense: what happens in earlier cases is told in Vietnamese, or in the present simple like a story.
// Saturday: at 4 p.m. the town hall decides whether Quach Phat may build a shopping centre on Bach Dang Street.
// Two questions. 1) Who is behind the trouble at the restaurant, the Tet market and the cinema? The investigation
// board joins three old clues (copies with new ids: mt_card, mt_luc, mt_schedule); Quach Phat's own plan names
// "Khang, our assistant"; a police photo of Khang's helmet ties him to the paid bad reviews (side story "review").
// 2) Who folds the paper cranes? Four suspects: Tuan, Thu Ha, Nam, Vy. On every crane the letter A has a dot in the
// middle instead of a line; Vy signs the town hall visitor book with that A, and Nam's 4:47 photo shows her pink bag.
// Vy is not a bad person: she is Mr. Quach's shy daughter. The script is docs/kich-ban/meeting.md.
// World data here; the story is in story.js, the pictures, the furniture and the rooms' own looks in art.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.meeting = {
    id: 'meeting',
    title: 'The Meeting at the Town Hall',
    titleVi: 'Phiên họp ở Uỷ ban',
    grade: 6, unit: 7, order: 8, size: 'big', place: 'townhall', minutes: 60, cover: 'mt_cranes',
    after: ['film'],
    focus: 'Ôn tập Unit 1–7: hiện tại đơn và trạng từ tần suất · there is / there are, giới từ · hiện tại tiếp diễn, tả người · chỉ đường, so sánh hơn · đếm được / không đếm được, must / mustn’t · should / shouldn’t, some / any · câu hỏi Wh-, and / but / so / because',
    blurb: 'Chiều nay lúc 4 giờ, Uỷ ban phường họp để quyết định: có cho Công ty Quách Phát xây trung tâm thương mại trên phố Bạch Đằng hay không. Tiệm bánh nhà Lan đã treo biển bán. Bạn chỉ có một buổi chiều để chứng minh các vụ ở nhà hàng, chợ Tết và rạp chiếu phim có chung một người đứng sau. Và sáng nay, trên bậc cửa nhà bạn, có một con hạc giấy thứ bảy… Ai là người gấp những con hạc ấy?',
    start: { room: 'mt_home', x: 10, y: 6.4 },
    culprit: 'vy',
    names: ['Quach', 'Phat', 'Tuong', 'Vy', 'Lan', 'Phong', 'Long', 'Thu', 'Ha', 'Tuan', 'Nam', 'Hanh', 'Thanh', 'Ngoc', 'Diep', 'Kim',
      'Sang', 'Khang', 'Luc', 'Tu', 'Kien', 'Quan', 'Mai', 'Tien', 'Bach', 'Dang', 'Xu', 'Dong', 'Sao', 'Hai', 'Duong', 'Dinh', 'Tokyo',
      'Japan', 'Tet', 'Mr', 'Mrs', 'Ms', 'VND', 'Max', 'SAVE', 'THE', 'OLD', 'SHOPS', 'ON', 'BACH', 'DANG', 'STREET', 'QUACH', 'PHAT', 'TUONG',
      'VY', 'NAM', 'HANH', 'KIM', 'THANH', 'LIVE', 'OFF', 'Q', 'P', 'M', 'TODAY', 'TOWN', 'HALL', 'PLEASE', 'WHITE', 'CRANE', 'PAPER',
      'PACKS', 'THANK', 'YOU', 'BOOKS', 'ROBOT', 'CLUB', 'IN', 'OUT', 'FOR', 'SALE', 'CAKES', 'BREAD', 'CLOSED', 'HANH’S', 'THU', 'HA',
      'BLUE', 'PENS', 'WORLD', 'MAGAZINE', 'NO', 'YES', 'COMPANY', 'PLAN', 'POLICE', 'TEA', 'ORDER', 'BOOK', 'KITCHEN', 'BOOKSHOP',
      'BAKERY', 'TU’S', 'KIM’S', 'THANH’S', 'MEETING', 'ROOM', 'RECEPTION', 'RECORDS', 'HELPERS', 'HELPERS’', 'SAO', 'MAI', 'CINEMA',
      'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY', 'MONDAY'],
    ranks: [
      { min: 0, title: 'Thám tử tập sự' },
      { min: 360, title: 'Thám tử nhí' },
      { min: 510, title: 'Thám tử tài ba' },
      { min: 600, title: 'Thám tử lừng danh' },
    ],
  };

  // Three people only this case has; Mrs. Kim and Sang look exactly as in the side story "review".
  const LOOK = TT.cast.looks;
  LOOK.thanh = LOOK.thanh || { sex: 'm', skin: '#e6b98e', hair: '#d8d8dc', style: 'cap', hat: '#6b4f3a', shirt: '#8a6f4e', pants: '#3e3a36', adult: true, glasses: true };
  LOOK.ngoc = LOOK.ngoc || { sex: 'f', skin: '#f2c8a0', hair: '#1e1612', style: 'bun', shirt: '#f4f1ea', pants: '#2f3f66', adult: true };
  LOOK.diep = LOOK.diep || { sex: 'f', skin: '#e8bd94', hair: '#5a5a60', style: 'bob', shirt: '#9a3b45', pants: '#2d2a30', adult: true, glasses: true };
  LOOK.cokim = LOOK.cokim || { sex: 'f', skin: '#f1c9a0', hair: '#2a1d16', style: 'long', shirt: '#3f9a7a', pants: '#3b3a4a', adult: true, apron: '#eef4e4' };
  LOOK.sang = LOOK.sang || { sex: 'm', skin: '#e4b48a', hair: '#15110e', style: 'cap', hat: '#16171b', shirt: '#4d6fb0', pants: '#2b2f3a', adult: true };

  C.people = {
    lan: { name: 'Lan', role: 'Lớp 6A, bạn thân, nhà có tiệm bánh', about: 'Tiệm bánh năm mươi năm của bà Hạnh đã treo biển bán. Lan vẫn cố cười, nhưng mắt đỏ hoe.', look: LOOK.lan },
    phong: { name: 'Phong', role: 'Lớp 6B, đồng đội trong Đội thám tử Xứ Đông', about: 'Vẫn nhanh nhảu, vẫn đoán vội, nhưng giờ lần nào cũng tự nhắc: “Bằng chứng trước đã!”. Học cùng lớp với Vy mà chưa bao giờ biết bố Vy là ai.', look: LOOK.phong },
    long: { name: 'Mr. Long', role: 'Bác bảo vệ trường, công an đã nghỉ hưu', about: 'Nhờ một người bạn cũ ở đồn công an gửi ảnh đồ đạc của Khang. Ở phiên họp, bác giúp bạn trình bằng chứng: “Bình tĩnh, rõ ràng, và đặt bằng chứng lên bàn.”', look: LOOK.long },
    tuan: { name: 'Tuan', role: 'Anh họ của Lan, 15 tuổi, phụ tiệm bánh', suspect: true, about: 'Rất cao. Ngày nào cũng gấp bìa trắng thành hộp bánh, viết bảng giá bằng phấn xanh, chữ in hoa. Có mặt ở nhà bà Hạnh hôm con hạc SAVE xuất hiện.', look: LOOK.tuan },
    thuha: { name: 'Thu Ha', role: 'Phóng viên Báo Phố Bạch Đằng', suspect: true, about: 'Luôn cầm máy ảnh và cây bút mực xanh, rất hay chụp những con hạc. Có một con hạc nhỏ vẽ bằng mực xanh trên bản nháp của chị ở thư viện. Tóc ngắn.', look: LOOK.thuha },
    nam: { name: 'Nam', role: 'Lớp 6A, mê máy ảnh và rô-bốt', suspect: true, about: 'Đi đâu cũng chụp ảnh, chụp cả những con hạc. Hay mua giấy trắng khổ to cho rô-bốt của mình.', look: LOOK.nam },
    vy: { name: 'Vy', role: 'Lớp 6B', suspect: true, about: 'Tóc dài, áo xanh ngọc, chiếc cặp hồng treo một ngôi sao giấy. Rất ít nói, nhút nhát, để ý mọi thứ, lúc nào cũng gấp giấy.', look: LOOK.vy },
    hanh: { name: 'Grandma Hanh', role: 'Bà nội của Lan, chủ tiệm bánh', about: 'Năm mươi năm nay, từ thứ Ba đến Chủ nhật, sáng nào bà cũng mở cửa tiệm lúc sáu giờ (thứ Hai tiệm nghỉ). Bà giữ cuốn sổ phụ việc của tiệm.', look: LOOK.hanh },
    quach: { name: 'Mr. Quach', role: 'Giám đốc Công ty Quách Phát', about: 'Vest xám, kính. Muốn xây trung tâm thương mại trên phố Bạch Đằng. Bạn từng thấy ông ăn trưa ở nhà hàng bác Tư và nghe điện thoại ở chợ hoa ngày Tết.', look: LOOK.quach },
    thanh: { name: 'Mr. Thanh', role: 'Chủ hiệu sách cũ trên phố Bạch Đằng', about: 'Ngoài sáu mươi, tóc bạc, mũ nồi nâu, kính trễ xuống mũi. Hiền và thích đùa. Hiệu sách của ông ở giữa tiệm bánh và quán trà cô Kim, mở cửa lúc 8 giờ sáng.', look: LOOK.thanh },
    ngoc: { name: 'Ms. Ngoc', role: 'Cán bộ Uỷ ban phường', about: 'Khoảng ba mươi tuổi, áo sơ mi trắng. Nghiêm túc mà vui vẻ, luôn nhắc nội quy của Uỷ ban.', look: LOOK.ngoc },
    diep: { name: 'Mrs. Diep', role: 'Chủ tịch Uỷ ban phường', about: 'Ngoài năm mươi, tóc muối tiêu, đeo kính. Công bằng và điềm tĩnh; bà chủ trì phiên họp lúc 4 giờ.', look: LOOK.diep },
    cokim: { name: 'Mrs. Kim', role: 'Chủ quán trà cạnh hiệu sách', about: 'Quán trà của cô mở cửa từ 7 giờ sáng. Sáng nay cô thấy một người mặc áo mưa dài trên phố.', look: LOOK.cokim },
    sang: { name: 'Sang', role: 'Anh sinh viên từng viết lời chê thuê', about: 'Giờ anh ngồi ở ghế dài vẽ tiệm bánh, “lần này vẽ thật”. Anh nhớ chiếc mũ bảo hiểm của người đàn ông trả tiền cho anh.', look: LOOK.sang },
    tu: { name: 'Mr. Tu', role: 'Bác đầu bếp nhà hàng Bếp nhà Tư', about: 'Chân bác đã lành hẳn; bác chống gậy chỉ để leo cầu thang cho chắc. Bác tới dự phiên họp.', look: LOOK.tu },
    banam: { name: 'Mrs. Nam', role: 'Bà bán bánh chưng ở chợ cũ', about: 'Cổ tay bà đã khỏi. Bà tới dự phiên họp.', look: LOOK.banam },
  };
  C.playerLooks = TT.cast.detectives;

  // What people say that the detective writes down. Times are written with numbers too (7:30, 8:00), so the
  // timeline finds them in the notebook (TT.state.timedNotes).
  C.statements = {
    lan_morning: { who: 'lan', en: 'At 8:10 a.m. I come to your house with the newspaper. There’s a paper crane on your step.', vi: '8 giờ 10 sáng tớ sang nhà cậu với tờ báo. Trên bậc cửa nhà cậu có một con hạc giấy.' },
    tuan_bakery: { who: 'tuan', en: 'On the day of the fun park, I’m at the bakery all day, from 7:00 a.m. to 6:00 p.m.', vi: 'Thứ Bảy hôm khu vui chơi, anh ở tiệm bánh cả ngày, từ 7 giờ sáng tới 6 giờ chiều.' },
    thuha_hosp: { who: 'thuha', en: 'On the museum day, I’m at the hospital all morning. I get to the museum at 12:50.', vi: 'Hôm đi bảo tàng, chị ở bệnh viện cả buổi sáng. 12 giờ 50 chị mới tới bảo tàng.' },
    nam_club: { who: 'nam', en: 'On the day of the Tet market, I’m not at the market. I’m at the robot club.', vi: 'Sáng hôm chợ Tết, tớ không ở chợ. Tớ ở câu lạc bộ rô-bốt.' },
    kim_bookshop: { who: 'cokim', en: 'At 7:30 a.m., a small person in a long raincoat is at Mr. Thanh’s door. The person is writing something.', vi: '7 giờ 30 sáng, có một người nhỏ nhắn mặc áo mưa dài ở cửa hiệu sách ông Thanh. Người đó đang viết gì đó.' },
    kim_step: { who: 'cokim', en: 'At 7:40 a.m., the person puts something on the detective’s step and goes away fast. The raincoat has a big hood, so I can’t see the face.', vi: '7 giờ 40 sáng, người đó đặt thứ gì đó lên bậc cửa nhà thám tử rồi đi thật nhanh. Áo mưa có mũ trùm to, nên cô không thấy mặt.' },
    thanh_girl: { who: 'thanh', en: 'Only one customer buys White Crane paper: a quiet girl with long hair. She always comes on Sunday mornings, at 7:30, and she never says her name.', vi: 'Chỉ có một khách mua giấy White Crane: một cô bé ít nói, tóc dài. Sáng Chủ nhật nào cô bé cũng đến lúc 7 giờ 30, và chẳng bao giờ nói tên.' },
    thanh_order: { who: 'thanh', en: 'I open at 8:00 a.m. At 8:00 this morning, there’s a new line in my order book, with no name.', vi: 'Ông mở cửa lúc 8 giờ sáng. 8 giờ sáng nay, trong sổ đặt hàng có một dòng mới, không ghi tên.' },
    sang_helmet: { who: 'sang', en: 'A man in a big helmet pays me for bad reviews. His helmet is black, with a red star sticker on it. I never see his face.', vi: 'Một người đàn ông đội mũ bảo hiểm to trả tiền cho anh viết lời chê. Mũ của ông ta màu đen, có hình dán ngôi sao đỏ. Anh chưa bao giờ thấy mặt ông ta.' },
    quach_good: { who: 'quach', en: 'A shopping centre is bigger, cleaner and more modern than the old shops.', vi: 'Trung tâm thương mại to hơn, sạch hơn và hiện đại hơn những cửa hàng cũ.' },
    quach_khang: { who: 'quach', en: 'Khang isn’t in my company. And my company never makes trouble for anybody.', vi: 'Khang không làm cho công ty tôi. Và công ty tôi không bao giờ gây chuyện với ai cả.' },
    quach_accident: { who: 'quach', en: 'The old shops are dangerous. There are accidents every month: Mr. Tu’s stairs, Mrs. Nam’s box, the cinema’s cable.', vi: 'Những cửa hàng cũ rất nguy hiểm. Tháng nào cũng có tai nạn: cầu thang của bác Tư, thùng hàng của bà Năm, dây điện của rạp chiếu phim.' },
    quach_reviews: { who: 'quach', en: 'Customers don’t like the old shops. Look at all the bad reviews of the bakery!', vi: 'Khách hàng không thích những cửa hàng cũ. Cứ xem bao nhiêu lời chê tiệm bánh kia!' },
  };

  // Six rooms, 20 x 9 tiles with a wall all round (see cases/trophy/data.js). Map:
  //   mt_home ↔ (bottom / top left) mt_street ↔ (top middle) mt_bookshop
  //   mt_street ↔ (right / left) mt_lobby ↔ (top) mt_archive ;  mt_lobby ↔ (right / left) mt_meeting
  // mt_home: the detective's room. The big cork investigation board along the top wall with four pins on it (the
  //   card, Luc's words, the TV schedule, the box of cranes: things), the bed on the left, the desk and its chair
  //   on the right (the desk a thing), the school bag below them; nothing near the door in the bottom wall.
  // mt_street (outdoors, after a little rain): along the top, from left to right, the detective's house (its door
  //   at x 3, the step with the crane under it: a thing), Hanh's Bakery with the FOR SALE sign (a thing) and its
  //   chalk price board (a thing), a pile of white cake boxes, the BOOKS shop (door at x 11), Kim's Tea with a table
  //   and a stool in front, the TOWN HALL signpost (a thing) on the right; a bench and two trees at the bottom.
  // mt_bookshop: shelves of books up to the ceiling; the shelf of coloured paper top left (a thing), the old counter
  //   on the right with Mr. Thanh behind it, the order book on its small stand left of the door (a thing).
  // mt_lobby: cream marble and a red carpet; the reception desk top left with Ms. Ngoc behind it, the visitor book
  //   on its stand right of the desk (a thing), the notice board on the wall (a thing), the big clock; doors to the
  //   street (left), the records room (top) and the meeting room (right); a bench bottom right.
  // mt_archive: grey filing cabinets; Quach Phat's thick blue file open on the long table (a thing), an old photo
  //   of the street on the wall (a thing).
  // mt_meeting: a long table under a green cloth, chairs round it, the white screen on the wall.
  // Every room has a floor and a wall (or surroundings) of this case's own (art.js), so no other place looks the same.
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    mt_home: {
      name: 'Detective’s Room', nameVi: 'Phòng của thám tử', floor: 'meeting_homefloor', wall: '#bfe3d6', wallStyle: 'meeting_homewall',
      doors: [{ x: 10, y: 8, to: 'mt_street', tx: 3, ty: 2, label: 'Bach Dang Street' }],
      props: [
        P('meeting_board', 10.0, 0.7, 10.0, 1.2, { flat: true }),
        P('meeting_cranebox', 13.2, 0.8, 2.0, 0.9, { flat: true }),
        P('bed', 2.6, 3.4, 2.2, 2.4), P('chair', 16.6, 3.6, 0.8, 0.7), P('lamp', 18.5, 1.4, 0.7, 0.7),
        P('schoolbag', 14.4, 6.8, 0.9, 0.7), P('plant', 1.4, 7.0, 0.8, 0.8),
      ],
    },
    mt_street: {
      name: 'Bach Dang Street', nameVi: 'Phố Bạch Đằng', floor: 'meeting_pavement', wall: '#8a8f86', outdoor: true, around: 'meeting_street',
      doors: [
        { x: 3, y: 0, to: 'mt_home', tx: 10, ty: 7, label: 'Home' },
        { x: 11, y: 0, to: 'mt_bookshop', tx: 10, ty: 7, label: 'Bookshop' },
        { x: 19, y: 4, to: 'mt_lobby', tx: 1, ty: 4, label: 'Town Hall' },
      ],
      props: [
        P('meeting_step', 3.5, 1.3, 1.0, 0.6, { flat: true }),
        P('meeting_boxes', 9.0, 2.0, 1.0, 0.8),
        P('table', 15.4, 3.6, 1.6, 0.9), P('stool', 14.2, 3.8, 0.7, 0.7),
        P('bench', 14.6, 6.9, 2.4, 0.7), P('tree', 1.2, 6.8, 1.0, 0.8), P('tree', 18.6, 6.8, 1.0, 0.8),
      ],
    },
    mt_bookshop: {
      name: 'Thanh’s Bookshop', nameVi: 'Hiệu sách ông Thanh', floor: 'meeting_oldboards', wall: '#5a3b2a', wallStyle: 'meeting_books',
      doors: [{ x: 10, y: 8, to: 'mt_street', tx: 11, ty: 1, label: 'Bach Dang Street' }],
      props: [
        P('meeting_counter', 13.8, 3.4, 3.4, 0.9),
        P('meeting_bookpile', 2.4, 5.8, 1.2, 0.8), P('meeting_bookpile', 16.8, 6.2, 1.2, 0.8),
        P('stool', 11.2, 3.8, 0.7, 0.7), P('plant', 18.4, 1.4, 0.8, 0.8),
      ],
    },
    mt_lobby: {
      name: 'Town Hall Lobby', nameVi: 'Sảnh Uỷ ban phường', floor: 'meeting_marble', wall: '#efe2b4', wallStyle: 'meeting_hallwall',
      doors: [
        { x: 0, y: 4, to: 'mt_street', tx: 18, ty: 4, label: 'Bach Dang Street' },
        { x: 14, y: 0, to: 'mt_archive', tx: 10, ty: 7, label: 'Records Room' },
        { x: 19, y: 4, to: 'mt_meeting', tx: 1, ty: 4, label: 'Meeting Room' },
      ],
      props: [
        P('meeting_reception', 4.4, 2.8, 3.2, 0.9),
        P('meeting_clock', 11.8, 0.6, 0.9, 0.8, { flat: true }),
        P('bench', 17.6, 6.9, 2.0, 0.6), P('plant', 1.4, 1.4, 0.8, 0.8), P('plant', 18.4, 1.4, 0.8, 0.8),
      ],
    },
    mt_archive: {
      name: 'Records Room', nameVi: 'Phòng lưu trữ', floor: 'meeting_lino', wall: '#c9ccc4', wallStyle: 'meeting_files',
      doors: [{ x: 10, y: 8, to: 'mt_lobby', tx: 14, ty: 1, label: 'Lobby' }],
      props: [
        P('meeting_filecab', 1.8, 1.4, 1.2, 0.8), P('meeting_filecab', 16.8, 1.4, 1.2, 0.8),
        P('meeting_filebox', 2.8, 6.6, 1.0, 0.8), P('meeting_filebox', 17.0, 6.6, 1.0, 0.8), P('chair', 9.4, 4.8, 0.8, 0.7),
      ],
    },
    mt_meeting: {
      name: 'Meeting Room', nameVi: 'Phòng họp', floor: 'meeting_bluecarpet', wall: '#e8dcc0', wallStyle: 'meeting_panel',
      doors: [{ x: 0, y: 4, to: 'mt_lobby', tx: 18, ty: 4, label: 'Lobby' }],
      props: [
        P('meeting_longtable', 10.4, 3.8, 9.0, 1.4),
        P('meeting_screen', 10.4, 0.6, 3.0, 0.8, { flat: true }),
        P('chair', 7.0, 2.7, 0.8, 0.7), P('chair', 13.8, 2.7, 0.8, 0.7),
        P('chair', 6.6, 5.0, 0.8, 0.7), P('chair', 8.8, 5.0, 0.8, 0.7), P('chair', 12.0, 5.0, 0.8, 0.7), P('chair', 14.2, 5.0, 0.8, 0.7),
        P('plant', 1.4, 1.4, 0.8, 0.8), P('plant', 18.4, 1.4, 0.8, 0.8), P('plant', 18.4, 7.2, 0.8, 0.8),
      ],
    },
  };

  // Clue ids start with mt_: clue pictures of all cases share one table. The first three are copies of clues of
  // cases 4, 6 and 7 (rc_card, tt_luc, fm_schedule), word for word, with new ids.
  C.clues = {
    mt_crane7: { en: 'the seventh crane', vi: 'con hạc thứ bảy', desc: 'A paper crane on the detective’s step on Saturday morning. Its paper is thick and cream, not white. Blue capital letters: TODAY · 4 P.M. · TOWN HALL.', descVi: 'Một con hạc giấy trên bậc cửa nhà thám tử, sáng thứ Bảy. Giấy dày, màu kem, không phải màu trắng. Chữ in hoa mực xanh: TODAY · 4 P.M. · TOWN HALL (Hôm nay · 4 giờ chiều · Uỷ ban).', where: 'Bach Dang Street' },
    mt_card: { en: 'a copy of Khang’s business card', vi: 'bản sao danh thiếp của Khang', desc: 'QUACH PHAT COMPANY · Khang · Assistant. The man in the black cap drops this card in the back lane.', descVi: 'QUACH PHAT COMPANY · Khang · Assistant (Công ty Quách Phát · Khang · Trợ lý). Người đội mũ đen đánh rơi tấm thiếp này ở hẻm sau.', where: 'Back lane' },
    mt_luc: { en: 'a copy of Luc’s words', vi: 'bản sao lời khai của Lực', desc: 'Khang pays me money. He says: make trouble for the shops that don’t want to go.', descVi: 'Anh Khang trả tiền để em gây chuyện ở các sạp không chịu dọn đi.', where: 'Behind the Stall' },
    mt_schedule: { en: 'a copy of the real TV schedule', vi: 'bản sao lịch phát sóng thật', desc: 'Friday evening, the real programmes. Sport TV, 8:00: the football match is off because of the heavy rain, so there is swimming. Xu Dong TV, 8:00–8:30: Xu Dong Tonight, live, with Mr. Kien.', descVi: 'Tối thứ Sáu, các chương trình thật sự được phát. Sport TV, 8:00: trận bóng bị hoãn vì mưa to, nên chiếu bơi lội. Xu Dong TV, 8:00–8:30: Xu Dong Tonight phát trực tiếp, có ông Kiên.', where: 'Cinema Lobby', doc: 'mt_tvdoc' },
    mt_cranes: { en: 'seven paper cranes', vi: 'bảy con hạc giấy', desc: 'Seven paper cranes: SAVE · THE · OLD · SHOPS · ON · BACH DANG STREET · TODAY 4 P.M. TOWN HALL. All the words are in blue capital letters. In every A, there isn’t a line in the middle: there is a small dot.', descVi: 'Bảy con hạc giấy: SAVE · THE · OLD · SHOPS · ON · BACH DANG STREET · TODAY 4 P.M. TOWN HALL. Mọi chữ đều là chữ in hoa mực xanh. Chữ A nào cũng không có gạch ngang ở giữa, mà có một dấu chấm nhỏ.', where: 'Investigation Board' },
    mt_worklist: { en: 'Grandma Hanh’s helpers’ book', vi: 'sổ phụ việc của bà Hạnh', desc: 'Hanh’s Bakery, helpers’ book. On the day of the fun park (a Saturday), Tuan is at the bakery from 7:00 a.m. to 6:00 p.m. Lan is at the fun park with her class.', descVi: 'Sổ phụ việc của tiệm bánh bà Hạnh. Thứ Bảy hôm khu vui chơi, anh Tuấn ở tiệm từ 7 giờ sáng tới 6 giờ chiều. Lan đi khu vui chơi cùng lớp.', where: 'Bach Dang Street', doc: 'mt_workbook' },
    mt_pass: { en: 'Thu Ha’s visitor card', vi: 'thẻ khách của chị Thu Hà', desc: 'City Hospital, visitor card. Thu Ha, Bach Dang Street News. Museum day: IN 9:00 a.m., OUT 12:40 p.m. The crane SHOPS is in the museum at 12:30.', descVi: 'Thẻ khách Bệnh viện thành phố. Thu Hà, Báo Phố Bạch Đằng. Ngày đi bảo tàng: VÀO 9:00 sáng, RA 12:40 trưa. Con hạc SHOPS được tìm thấy ở bảo tàng lúc 12:30.', where: 'Bach Dang Street' },
    mt_robot: { en: 'Nam’s robot team photo', vi: 'ảnh đội rô-bốt của Nam', desc: 'Nam’s photo of the robot team: ROBOT CLUB · 9:50 a.m., on the morning of the Tet market. “I’m at the robot club all morning.” The robot club is far from the Tet market.', descVi: 'Ảnh đội rô-bốt của Nam: CÂU LẠC BỘ RÔ-BỐT · 9:50 sáng, sáng hôm chợ Tết. “Cả buổi sáng tớ ở câu lạc bộ rô-bốt.” Câu lạc bộ ở xa chợ Tết.', where: 'Bach Dang Street' },
    mt_photo447: { en: 'the 4:47 photo', vi: 'ảnh 4:47', desc: 'A photo from the class camera, at school, one Thursday at 4:47 p.m. In a corner of the trophy room, a girl with long hair and a teal shirt is folding a white paper crane. Next to her there is a pink bag with a paper star on it.', descVi: 'Ảnh trong máy ảnh của lớp, ở trường, một chiều thứ Năm lúc 4:47. Ở góc phòng truyền thống, một bạn gái tóc dài, áo xanh ngọc đang gấp một con hạc giấy trắng. Bên cạnh bạn ấy là một chiếc cặp màu hồng treo một ngôi sao giấy.', where: 'Bach Dang Street' },
    mt_paper: { en: 'White Crane paper', vi: 'giấy White Crane', desc: 'Mr. Thanh’s last piece of White Crane paper. There is a tiny crane mark in the corner. Six cranes have this mark, but the seventh crane doesn’t. Only Mr. Thanh’s bookshop sells this paper.', descVi: 'Tờ giấy White Crane cuối cùng của ông Thanh. Ở góc có một dấu hình con hạc nhỏ xíu. Sáu con hạc có dấu này, con thứ bảy thì không. Chỉ hiệu sách ông Thanh bán loại giấy này.', where: 'Bookshop' },
    mt_order: { en: 'the new line in the order book', vi: 'dòng mới trong sổ đặt hàng', desc: 'A new line in blue ink in Mr. Thanh’s order book, this morning before 8:00: WHITE CRANE PAPER · 2 PACKS · PLEASE! There’s no name. Every A has a dot, like the A on the cranes.', descVi: 'Một dòng mới viết mực xanh trong sổ đặt hàng của ông Thanh, sáng nay trước 8 giờ: WHITE CRANE PAPER · 2 PACKS · PLEASE! (Giấy White Crane · 2 xấp · Làm ơn!). Không có tên. Chữ A nào cũng có chấm, giống chữ A trên những con hạc.', where: 'Bookshop', doc: 'mt_orderdoc' },
    mt_inside: { en: 'inside the seventh crane', vi: 'mặt trong con hạc thứ bảy', desc: 'Inside the seventh crane: Quach Phat Company letter paper. An old note from Mr. Quach to Khang: “Please talk to the old shops again. Be polite! Don’t make any trouble.”', descVi: 'Mặt trong con hạc thứ bảy: giấy viết thư của Công ty Quách Phát. Một lời dặn cũ ông Quách gửi Khang (viết từ trước khi Khang bị bắt): “Hãy nói chuyện lại với những cửa hàng cũ. Lịch sự! Đừng gây chuyện.”', where: 'Bach Dang Street', doc: 'mt_insidedoc' },
    mt_visitors: { en: 'the town hall visitor book', vi: 'sổ khách của Uỷ ban', desc: 'The visitor book of the town hall. At 2:10 p.m.: Mr. Quach, and under his name, in blue capital letters: QUACH TUONG VY (6B), with my dad. The A in QUACH has a dot.', descVi: 'Sổ khách của Uỷ ban. Lúc 2:10 chiều: ông Quách, và ngay dưới tên ông, bằng chữ in hoa mực xanh: QUACH TUONG VY (6B), đi cùng bố. Chữ A trong QUACH có một dấu chấm.', where: 'Town Hall Lobby', doc: 'mt_vdoc' },
    mt_plan: { en: 'Quach Phat’s plan', vi: 'kế hoạch của Quách Phát', desc: 'Quach Phat’s plan for the town hall. A list of old shops: Tu’s Kitchen, Mrs. Nam’s stall, Sao Mai Cinema, Hanh’s Bakery, Thanh’s Bookshop, Kim’s Tea. Every answer is NO. Who visits them? “Khang, our assistant.”', descVi: 'Bản kế hoạch Quách Phát nộp cho Uỷ ban. Danh sách các cửa hàng cũ: nhà hàng Bếp nhà Tư, sạp bà Năm, rạp Sao Mai, tiệm bánh bà Hạnh, hiệu sách ông Thanh, quán trà cô Kim. Câu trả lời nào cũng là KHÔNG. Ai tới gặp họ? “Khang, trợ lý của chúng tôi.”', where: 'Records Room', doc: 'mt_plandoc' },
    mt_helmet: { en: 'the police photo of Khang’s things', vi: 'ảnh công an chụp đồ của Khang', desc: 'A police photo of Khang’s things: a big black helmet with a red star sticker, some yellow cards with no words, and envelopes. On every envelope: 100,000.', descVi: 'Ảnh công an chụp đồ của Khang: một chiếc mũ bảo hiểm to màu đen dán hình ngôi sao đỏ, mấy tấm thiệp vàng chưa viết chữ, và những chiếc phong bì. Phong bì nào cũng ghi: 100.000.', where: 'Records Room' },
  };

  C.docs = {
    mt_notice: {
      title: 'BACH DANG WARD PEOPLE’S COMMITTEE — A MEETING FOR EVERYBODY', kind: 'notice',
      lines: [
        'Saturday, 4:00 p.m., in the meeting room of the Town Hall.',
        'The question: Can Quach Phat Company build a shopping centre on Bach Dang Street?',
        'Everybody on Bach Dang Street can come and speak.',
        'Please bring your ideas, and your proof.',
        'Mrs. Diep, Chairwoman of the Committee',
      ],
      vi: ['UỶ BAN NHÂN DÂN PHƯỜNG BẠCH ĐẰNG — CUỘC HỌP CHO MỌI NGƯỜI', 'Thứ Bảy, 4 giờ chiều, tại phòng họp của Uỷ ban.', 'Câu hỏi: Công ty Quách Phát có được xây trung tâm thương mại trên phố Bạch Đằng không?', 'Mọi người trên phố Bạch Đằng đều được đến và phát biểu.', 'Xin mang theo ý kiến, và bằng chứng của mình.', 'Bà Diệp, Chủ tịch Uỷ ban'],
    },
    // A copy of the document fm_schedule of the case "film", word for word.
    mt_tvdoc: {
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
    mt_list: {
      title: 'PHONG’S LIST: WHO FOLDS THE CRANES?', kind: 'card',
      lines: [
        '1. Tuan: He folds white cake boxes every day.',
        '2. Thu Ha: She always takes photos of the cranes. She has a blue pen.',
        '3. Nam: He is always near the cranes with his camera.',
        '4. Vy: She always folds paper. She is very quiet.',
        'Proof: ??? — Phong',
      ],
      vi: ['DANH SÁCH CỦA PHONG: AI GẤP NHỮNG CON HẠC?', '1. Anh Tuấn: ngày nào anh cũng gấp hộp bánh bằng bìa trắng.', '2. Chị Thu Hà: lúc nào chị cũng chụp ảnh những con hạc. Chị có bút mực xanh.', '3. Nam: lúc nào cũng ở gần những con hạc với máy ảnh.', '4. Vy: lúc nào cũng gấp giấy. Bạn ấy rất ít nói.', 'Bằng chứng: ??? — Phong'],
    },
    mt_workbook: {
      title: 'HANH’S BAKERY — HELPERS’ BOOK', kind: 'table',
      head: ['Day', 'Helper', 'Time', 'Notes'],
      rows: [
        ['every Sunday', 'Tuan', '7:00 a.m. – 12:00', 'Tuan usually helps on Sundays.'],
        ['Saturday (the fun park day)', 'Tuan', '7:00 a.m. – 6:00 p.m.', 'All day! Lan is at the fun park with her class.'],
        ['every Monday', '—', '—', 'The bakery is closed on Mondays.'],
      ],
      vi: ['TIỆM BÁNH BÀ HẠNH — SỔ PHỤ VIỆC', 'Cột: Ngày · Người phụ · Giờ · Ghi chú', 'Chủ nhật hằng tuần — Tuấn — 7 giờ sáng tới 12 giờ trưa — Tuấn thường phụ tiệm vào Chủ nhật', 'Thứ Bảy (hôm khu vui chơi) — Tuấn — 7 giờ sáng tới 6 giờ chiều — Cả ngày! Lan đi khu vui chơi cùng lớp', 'Thứ Hai hằng tuần — (không ai) — Tiệm đóng cửa vào thứ Hai.'],
    },
    mt_sales: {
      title: 'THANH’S BOOKSHOP — SALES BOOK: PAPER AND PENS', kind: 'table',
      head: ['Day', 'Customer', 'Things'],
      rows: [
        ['every Sunday, 8:00 a.m.', 'the quiet girl with long hair', 'White Crane paper: 1 pack'],
        ['Tuesday, 4:00 p.m.', 'Thu Ha', '2 notebooks'],
        ['Wednesday, 5:00 p.m.', 'Nam (6A)', 'white A4 paper: 2 packs, for his robots'],
        ['Friday, 4:30 p.m.', 'Tuan (Hanh’s Bakery)', 'white card: 50 pieces, for cake boxes'],
        ['Saturday', '—', 'No White Crane paper today. New packs: Monday.'],
      ],
      vi: ['HIỆU SÁCH ÔNG THANH — SỔ BÁN HÀNG: GIẤY VÀ BÚT', 'Cột: Ngày · Khách · Món hàng', 'Sáng Chủ nhật nào cũng vậy, 8 giờ — cô bé ít nói, tóc dài — giấy White Crane: 1 xấp', 'Thứ Ba, 4 giờ chiều — Thu Hà — 2 cuốn sổ', 'Thứ Tư, 5 giờ chiều — Nam (6A) — giấy trắng khổ A4: 2 xấp, cho rô-bốt', 'Thứ Sáu, 4 giờ 30 chiều — Tuấn (tiệm bánh bà Hạnh) — bìa trắng: 50 tấm, để gấp hộp bánh', 'Thứ Bảy — (không ai) — Hôm nay hết giấy White Crane. Thứ Hai có xấp mới.'],
    },
    mt_orderdoc: {
      title: 'ORDER BOOK — Can’t find it? Write it here!', kind: 'table',
      head: ['Day', 'Order', 'Name', 'Ink'],
      rows: [
        ['Wednesday', 'ROBOT WORLD MAGAZINE, No. 12', 'NAM 6A', 'black'],
        ['Thursday', '5 BLUE PENS', 'THU HA', 'blue'],
        ['Saturday, before 8:00 a.m.', 'WHITE CRANE PAPER · 2 PACKS · PLEASE!', '—', 'blue'],
      ],
      vi: ['SỔ ĐẶT HÀNG — Không tìm thấy món cần mua? Viết vào đây!', 'Cột: Ngày · Món đặt · Tên · Mực', 'Thứ Tư — Tạp chí Thế giới Rô-bốt, số 12 — NAM 6A — mực đen', 'Thứ Năm — 5 cây bút xanh — THU HA — mực xanh', 'Thứ Bảy, trước 8 giờ sáng — Giấy White Crane · 2 xấp · Làm ơn! — (không tên) — mực xanh'],
    },
    mt_insidedoc: {
      title: 'QUACH PHAT COMPANY', kind: 'notice',
      lines: [
        'To: Khang',
        'Please talk to the old shops on Bach Dang Street again: the bakery, the bookshop and the tea shop.',
        'Be polite! Don’t make any trouble.',
        'The meeting at the town hall is on Saturday, at 4 p.m.',
        '— Q.',
      ],
      vi: ['CÔNG TY QUÁCH PHÁT (giấy viết thư màu kem, mặt trong con hạc thứ bảy)', 'Gửi: Khang', 'Hãy nói chuyện lại với những cửa hàng cũ trên phố Bạch Đằng: tiệm bánh, hiệu sách và quán trà.', 'Phải lịch sự! Đừng gây chuyện gì.', 'Cuộc họp ở Uỷ ban vào thứ Bảy, lúc 4 giờ chiều.', '— Q.'],
    },
    mt_vdoc: {
      title: 'TOWN HALL — VISITOR BOOK · SATURDAY', kind: 'table',
      head: ['Time', 'Name', 'Why are you here?'],
      rows: [
        ['1:00 p.m.', 'Long', 'the meeting'],
        ['1:30 p.m.', 'Thu Ha, Bach Dang Street News', 'a story about the meeting'],
        ['2:10 p.m.', 'Quach, Quach Phat Company', 'the meeting'],
        ['2:10 p.m.', 'QUACH TUONG VY (6B)', 'with my dad'],
        ['2:20 p.m.', 'Hanh and Tuan, Hanh’s Bakery', 'the meeting, and cakes for everybody!'],
      ],
      vi: ['UỶ BAN — SỔ KHÁCH · THỨ BẢY', 'Cột: Giờ · Tên · Bạn đến để làm gì?', '1:00 chiều — Long — dự họp', '1:30 — Thu Hà, Báo Phố Bạch Đằng — viết bài về cuộc họp', '2:10 — Quách, Công ty Quách Phát — dự họp', '2:10 — QUÁCH TƯỜNG VY (6B) — đi cùng bố (dòng này viết tay mực xanh, chữ in hoa, chữ A có chấm)', '2:20 — Hạnh và Tuấn, tiệm bánh bà Hạnh — dự họp, và mang bánh cho mọi người!'],
    },
    mt_plandoc: {
      title: 'QUACH PHAT COMPANY — BACH DANG SHOPPING CENTRE — PLAN · PAGE 4: THE OLD SHOPS', kind: 'table',
      head: ['Shop', 'Answer', 'Who visits them?'],
      rows: [
        ['Tu’s Kitchen', 'NO', 'Khang, our assistant'],
        ['Mrs. Nam’s banh chung stall', 'NO', 'Khang, our assistant'],
        ['Sao Mai Cinema', 'NO', 'Khang, our assistant'],
        ['Hanh’s Bakery', 'NO', 'Khang, our assistant'],
        ['Thanh’s Bookshop', 'NO', 'Khang, our assistant'],
        ['Kim’s Tea', 'NO', 'Khang, our assistant'],
      ],
      vi: ['CÔNG TY QUÁCH PHÁT — TRUNG TÂM THƯƠNG MẠI BẠCH ĐẰNG — KẾ HOẠCH · TRANG 4: NHỮNG CỬA HÀNG CŨ', 'Cột: Cửa hàng · Câu trả lời · Ai tới gặp họ?', 'Nhà hàng Bếp nhà Tư — KHÔNG — Khang, trợ lý của chúng tôi', 'Sạp bánh chưng bà Năm — KHÔNG — Khang, trợ lý của chúng tôi', 'Rạp Sao Mai — KHÔNG — Khang, trợ lý của chúng tôi', 'Tiệm bánh bà Hạnh — KHÔNG — Khang, trợ lý của chúng tôi', 'Hiệu sách ông Thanh — KHÔNG — Khang, trợ lý của chúng tôi', 'Quán trà cô Kim — KHÔNG — Khang, trợ lý của chúng tôi'],
    },
    mt_cranetable: {
      title: 'THE CRANES AND THE FOUR NAMES', kind: 'table',
      head: ['Crane', 'Where?', 'Tuan', 'Thu Ha', 'Nam', 'Vy'],
      rows: [
        ['SAVE', 'Grandma Hanh’s window, Sunday morning', 'here', 'here', '?', 'next door? (bookshop, Sundays, 7:30)'],
        ['THE', 'the fun park', 'NO: at the bakery all day', 'here', 'here', 'here'],
        ['OLD', 'Tu’s Kitchen', '?', '?', '?', 'here, lunch with her dad'],
        ['SHOPS', 'the museum, 12:30', '?', 'NO: at the hospital', 'here', 'here'],
        ['ON', 'the Tet market', '?', 'here', 'NO: at the robot club', 'here'],
        ['BACH DANG STREET', 'Sao Mai Cinema', '?', 'NO: she comes at 9:15', 'here', 'here'],
        ['TODAY 4 P.M. TOWN HALL', 'your step, 7:40', '?', '?', '?', '?'],
      ],
      vi: ['NHỮNG CON HẠC VÀ BỐN CÁI TÊN (sổ tay của Phong và thám tử)', 'Cột: Hạc · Ở đâu? · Tuấn · Thu Hà · Nam · Vy', 'SAVE — cửa sổ phòng bà Hạnh, sáng Chủ nhật — có mặt — có mặt — ? — ngay bên cạnh? (hiệu sách, sáng Chủ nhật 7:30)', 'THE — khu vui chơi — KHÔNG: ở tiệm bánh cả ngày — có mặt — có mặt — có mặt', 'OLD — nhà hàng Bếp nhà Tư — ? — ? — ? — có mặt, ăn trưa với bố', 'SHOPS — bảo tàng, 12:30 — ? — KHÔNG: ở bệnh viện — có mặt — có mặt', 'ON — chợ Tết — ? — có mặt — KHÔNG: ở câu lạc bộ rô-bốt — có mặt', 'BACH DANG STREET — rạp Sao Mai — ? — KHÔNG: 9:15 chị mới tới — có mặt — có mặt', 'TODAY 4 P.M. TOWN HALL — bậc cửa nhà bạn, 7:40 — ? — ? — ? — ?', 'Cột của Vy là cột duy nhất không có chữ NO.'],
    },
    mt_letter: {
      title: 'THE TOKYO YOUNG ROBOT CONTEST', kind: 'notice',
      lines: [
        'Dear Xu Dong Detective Team,',
        'We know about you from the newspaper.',
        'This summer, there is a big robot contest in Tokyo. Young robot teams from many countries are coming.',
        'But strange things are happening to our robots at night.',
        'We need some good detectives. Please come, and please bring your robot fan, Nam!',
        'See you in Tokyo! — The Tokyo Young Robot Contest',
      ],
      vi: ['CUỘC THI RÔ-BỐT NHỎ TUỔI TOKYO (thư từ Tokyo, Nhật Bản)', 'Đội thám tử Xứ Đông thân mến,', 'Chúng tôi biết các bạn qua báo.', 'Hè này, ở Tokyo có một cuộc thi rô-bốt lớn. Các đội rô-bốt nhỏ tuổi từ nhiều nước sẽ đến.', 'Nhưng những chuyện lạ đang xảy ra với rô-bốt của chúng tôi vào ban đêm.', 'Chúng tôi cần vài thám tử giỏi. Hãy đến nhé, và nhớ mang theo bạn mê rô-bốt của các bạn, Nam!', 'Hẹn gặp ở Tokyo! — Ban tổ chức Cuộc thi Rô-bốt Nhỏ tuổi Tokyo'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    meeting: V('meeting', '/ˈmiːtɪŋ/', 'cuộc họp', 'The meeting starts at four o’clock.', 'Cuộc họp bắt đầu lúc bốn giờ.', ['meetings']),
    town_hall: V('town hall', '/ˌtaʊn ˈhɔːl/', 'Uỷ ban (trụ sở chính quyền phường)', 'The town hall is at the end of Bach Dang Street.', 'Uỷ ban ở cuối phố Bạch Đằng.', ['town halls']),
    committee: V('committee', '/kəˈmɪti/', 'uỷ ban, ban (nhóm người quyết định việc chung)', 'The committee says yes or no to the plan.', 'Uỷ ban quyết định đồng ý hay không với kế hoạch.', ['committees']),
    shopping_centre: V('shopping centre', '/ˈʃɒpɪŋ ˌsentə/', 'trung tâm thương mại', 'A shopping centre is big and modern.', 'Trung tâm thương mại to và hiện đại.', ['shopping centres']),
    paper_crane: V('paper crane', '/ˌpeɪpə ˈkreɪn/', 'hạc giấy', 'There’s a paper crane on the step.', 'Có một con hạc giấy trên bậc cửa.', ['paper cranes', 'crane', 'cranes']),
    capital_letter: V('capital letter', '/ˌkæpɪtl ˈletə/', 'chữ in hoa', 'The words on the cranes are in capital letters.', 'Chữ trên những con hạc là chữ in hoa.', ['capital letters']),
    fold: V('fold', '/fəʊld/', 'gấp (giấy)', 'Vy folds a crane in one minute.', 'Vy gấp một con hạc trong một phút.', ['folds', 'folding']),
    customer: V('customer', '/ˈkʌstəmə/', 'khách hàng', 'There aren’t any customers today.', 'Hôm nay chẳng có khách hàng nào.', ['customers']),
    board: V('board', '/bɔːd/', 'tấm bảng (Bảng điều tra)', 'There are three red strings on the board.', 'Có ba sợi chỉ đỏ trên tấm bảng.', ['boards']),
    business_card: V('business card', '/ˈbɪznəs kɑːd/', 'danh thiếp', 'Khang’s business card says “Assistant”.', 'Danh thiếp của Khang ghi “Trợ lý”.', ['business cards']),
    assistant: V('assistant', '/əˈsɪstənt/', 'trợ lý', 'Khang is an assistant at Quach Phat Company.', 'Khang là trợ lý ở Công ty Quách Phát.', ['assistants']),
    copy: V('copy', '/ˈkɒpi/', 'bản sao; sao chép', 'Here is a copy of the card.', 'Đây là bản sao tấm thiếp.', ['copies']),
    pay: V('pay', '/peɪ/', 'trả tiền', 'Khang pays Luc to make trouble.', 'Khang trả tiền cho Lực để gây chuyện.', ['pays', 'paying']),
    trouble: V('trouble', '/ˈtrʌbl/', 'rắc rối (make trouble = gây chuyện)', 'Somebody makes trouble for the old shops.', 'Có người gây chuyện cho những cửa hàng cũ.'),
    schedule: V('TV schedule', '/ˌtiː ˈviː ˈʃedjuːl/', 'lịch phát sóng', 'The TV schedule shows the real programmes.', 'Lịch phát sóng cho biết các chương trình thật.', ['schedule', 'schedules', 'TV schedules']),
    alibi: V('alibi', '/ˈæləbaɪ/', 'chứng cứ ngoại phạm', 'Thu Ha has a good alibi.', 'Chị Thu Hà có chứng cứ ngoại phạm chắc chắn.', ['alibis']),
    ink: V('ink', '/ɪŋk/', 'mực', 'All the words are in blue ink.', 'Mọi chữ đều viết bằng mực xanh.'),
    paper: V('paper', '/ˈpeɪpə/', 'giấy', 'How much paper is there?', 'Có bao nhiêu giấy? (a piece of paper = một tờ giấy)'),
    handwriting: V('handwriting', '/ˈhændraɪtɪŋ/', 'nét chữ, chữ viết tay', 'Every person has different handwriting.', 'Mỗi người có một nét chữ khác nhau.'),
    dot: V('dot', '/dɒt/', 'dấu chấm', 'There is a small dot in the A.', 'Có một dấu chấm nhỏ trong chữ A.', ['dots']),
    proof: V('proof', '/pruːf/', 'bằng chứng', 'We must have proof at the meeting.', 'Ở cuộc họp, mình phải có bằng chứng.'),
    connect: V('connect', '/kəˈnekt/', 'nối, liên kết', 'The red strings connect the photos on the board.', 'Những sợi chỉ đỏ nối các tấm ảnh trên bảng.', ['connects']),
    always: V('always', '/ˈɔːlweɪz/', 'luôn luôn', 'Tuan always folds the cake boxes.', 'Anh Tuấn luôn là người gấp hộp bánh.'),
    never: V('never', '/ˈnevə/', 'không bao giờ', 'The quiet girl never says her name.', 'Cô bé ít nói không bao giờ nói tên mình.'),
    hospital: V('hospital', '/ˈhɒspɪtl/', 'bệnh viện', 'Thu Ha is at the hospital all morning.', 'Chị Thu Hà ở bệnh viện cả buổi sáng.', ['hospitals']),
    visitor: V('visitor', '/ˈvɪzɪtə/', 'khách (đến thăm)', 'Visitors must sign the visitor book.', 'Khách phải ký vào sổ khách.', ['visitors']),
    robot: V('robot', '/ˈrəʊbɒt/', 'rô-bốt', 'Nam’s robot can dance.', 'Rô-bốt của Nam biết nhảy.', ['robots']),
    corner: V('corner', '/ˈkɔːnə/', 'góc', 'A girl is sitting in the corner.', 'Một bạn gái đang ngồi ở góc phòng.', ['corners']),
    long_hair: V('long hair', '/ˌlɒŋ ˈheə/', 'tóc dài', 'The girl has long hair.', 'Bạn gái ấy có mái tóc dài.'),
    review: V('review', '/rɪˈvjuː/', 'lời nhận xét (của khách)', 'A good review makes the baker happy.', 'Một lời nhận xét tốt làm người làm bánh vui.', ['reviews']),
    helmet: V('helmet', '/ˈhelmɪt/', 'mũ bảo hiểm', 'His helmet is big and black.', 'Mũ bảo hiểm của ông ta to và màu đen.', ['helmets']),
    sticker: V('sticker', '/ˈstɪkə/', 'hình dán', 'There’s a red star sticker on the helmet.', 'Trên mũ có một hình dán ngôi sao đỏ.', ['stickers']),
    pack: V('pack', '/pæk/', 'xấp, gói (a pack of = một xấp)', 'She buys one pack of paper.', 'Cô bé mua một xấp giấy.', ['packs']),
    mark: V('mark', '/mɑːk/', 'dấu, vết', 'There’s a tiny crane mark in the corner.', 'Ở góc có một dấu hình con hạc nhỏ xíu.', ['marks']),
    order: V('order', '/ˈɔːdə/', 'đặt hàng; đơn đặt hàng', 'You can write an order in the book.', 'Bạn có thể viết đơn đặt hàng vào cuốn sổ.', ['orders']),
    opposite: V('opposite', '/ˈɒpəzɪt/', 'đối diện', 'The town hall is opposite the post office.', 'Uỷ ban ở đối diện bưu điện.'),
    between: V('between', '/bɪˈtwiːn/', 'ở giữa (hai thứ)', 'The bookshop is between the bakery and the tea shop.', 'Hiệu sách ở giữa tiệm bánh và quán trà.'),
    modern: V('modern', '/ˈmɒdn/', 'hiện đại', 'The shopping centre is more modern than the old shops.', 'Trung tâm thương mại hiện đại hơn những cửa hàng cũ.'),
    sign: V('sign', '/saɪn/', 'ký tên', 'Please sign your name here.', 'Vui lòng ký tên vào đây.', ['signs']),
    plan: V('plan', '/plæn/', 'kế hoạch', 'Quach Phat’s plan is in the records room.', 'Kế hoạch của Quách Phát ở phòng lưu trữ.', ['plans']),
    family_name: V('family name', '/ˈfæməli neɪm/', 'họ', 'Vy’s family name is Quach.', 'Họ của Vy là Quách.', ['family names']),
    daughter: V('daughter', '/ˈdɔːtə/', 'con gái', 'Vy is Mr. Quach’s daughter.', 'Vy là con gái ông Quách.', ['daughters']),
    shy: V('shy', '/ʃaɪ/', 'nhút nhát', 'Vy is shy, but she notices everything.', 'Vy nhút nhát, nhưng để ý mọi thứ.'),
    truth: V('truth', '/truːθ/', 'sự thật', 'A good detective finds the truth.', 'Một thám tử giỏi tìm ra sự thật.'),
    brave: V('brave', '/breɪv/', 'dũng cảm', 'Vy is very brave.', 'Vy rất dũng cảm.', ['braver']),
    repair: V('repair', '/rɪˈpeə/', 'sửa chữa', 'Quach Phat pays to repair the old shops.', 'Quách Phát trả tiền sửa những cửa hàng cũ.', ['repairs']),
  };

  const L = (title, body, examples, quick) => ({ title, body, examples, quick });
  const Q = (id, q, opts, extra) => Object.assign({ id, type: 'mcq', q, opts: opts.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] })) }, extra);
  C.lessons = {
    mt_l_present: L('Hiện tại đơn và trạng từ tần suất (Unit 1)', [
      'Hiện tại đơn nói thói quen, việc lặp lại: I fold boxes. · He / She / Tuan folds boxes. (thêm -s / -es khi chủ ngữ là he, she, it hoặc một người)',
      'Phủ định và câu hỏi: He doesn’t fold cranes. · Does Vy fold cranes? — Yes, she does.',
      'Trạng từ tần suất (từ nhiều tới ít): always (luôn luôn) · usually (thường xuyên) · often (hay) · sometimes (thỉnh thoảng) · never (không bao giờ).',
      'Vị trí: đứng TRƯỚC động từ thường (Tuan always folds the boxes), đứng SAU am / is / are (Vy is always quiet).',
    ], [['Tuan always folds the cake boxes.', 'Anh Tuấn luôn là người gấp hộp bánh.'], ['Tuan usually helps on Sundays.', 'Anh Tuấn thường phụ tiệm vào Chủ nhật.'], ['The quiet girl never says her name.', 'Cô bé ít nói không bao giờ nói tên mình.'], ['Vy is always quiet.', 'Vy lúc nào cũng ít nói.']],
    Q('mt_qq_present', 'Chọn câu đúng: “Vy luôn luôn gấp giấy.”', [
      ['Vy always folds paper.', 1],
      ['Vy folds always paper.', 'Trạng từ tần suất đứng trước động từ thường: Vy always folds paper.'],
      ['Vy always fold paper.', 'Chủ ngữ là Vy (một người), nên động từ thêm -s: folds.'],
    ], { words: ['always'] })),
    mt_l_there: L('There is / there are, giới từ chỉ vị trí và ’s (Unit 2)', [
      'There is + một thứ (số ít) hoặc thứ không đếm được: There is a card on the board. There is some ink on my hand.',
      'There are + nhiều thứ (số nhiều): There are many photos on the board.',
      'Phủ định: There isn’t a… / There aren’t any… · Câu hỏi: Is there…? / Are there…?',
      'Giới từ: in (trong) · on (trên) · under (dưới) · next to (bên cạnh) · between (ở giữa) · behind (phía sau) · in front of (phía trước) · above (phía trên).',
      '’s chỉ sở hữu: Khang’s card (tấm thiếp của Khang) · Grandma Hanh’s bakery (tiệm bánh của bà Hạnh).',
    ], [['There is a photo of the restaurant on the board.', 'Trên bảng có một tấm ảnh nhà hàng.'], ['There are three red strings on the board.', 'Có ba sợi chỉ đỏ trên tấm bảng.'], ['Khang’s card is next to Luc’s words.', 'Tấm thiếp của Khang ở cạnh lời khai của Lực.']],
    Q('mt_qq_there', 'Chọn câu đúng: “Có bốn tấm ảnh ở trên tấm bảng.”', [
      ['There are four photos on the board.', 1],
      ['There is four photos on the board.', '“four photos” là số nhiều, nên dùng “There are”.'],
      ['There are four photos under the board.', '“under” là ở dưới. “Ở trên tấm bảng” (gắn trên mặt bảng) là “on the board”.'],
    ], { words: ['board'] })),
    mt_l_describe: L('Tả người: hiện tại tiếp diễn, be và have (Unit 3)', [
      'Hiện tại tiếp diễn = việc đang xảy ra lúc này: am / is / are + động từ-ing. She is folding a crane. They are sitting in the corner.',
      'Tả ngoại hình bằng have / has: She has long hair. He has short hair. (Không nói “She is long hair”.)',
      'Tả bằng be + tính từ: He is tall. She is quiet / shy / kind / clever.',
      'Tả quần áo bằng hiện tại tiếp diễn: She is wearing a teal shirt.',
    ], [['The girl has long hair.', 'Bạn gái ấy có mái tóc dài.'], ['She is folding a white paper crane.', 'Bạn ấy đang gấp một con hạc giấy trắng.'], ['Tuan is very tall.', 'Anh Tuấn rất cao.'], ['Vy is quiet, but she is very clever.', 'Vy ít nói, nhưng rất thông minh.']],
    Q('mt_qq_describe', 'Chọn câu đúng để tả bạn gái trong ảnh.', [
      ['She has long hair, and she’s wearing a teal shirt.', 1],
      ['She is long hair, and she’s wearing a teal shirt.', 'Tả tóc dùng “have / has”: She has long hair.'],
      ['She has long hair, and she wearing a teal shirt.', 'Hiện tại tiếp diễn cần “is”: she’s (she is) wearing.'],
    ], { words: ['long_hair'] })),
    mt_l_compare: L('So sánh hơn và chỉ đường (Unit 4)', [
      'Tính từ ngắn: thêm -er + than: old → older than, big → bigger than, nice → nicer than, friendly → friendlier than (y đổi thành i rồi thêm -er).',
      'Tính từ dài: more + tính từ + than: more modern than, more beautiful than.',
      'Đặc biệt: good → better, bad → worse.',
      'Chỉ đường: Go along… (đi dọc) · Turn left / right (rẽ trái / phải) · It’s on your left / right (ở bên tay trái / phải) · opposite (đối diện) · next to (bên cạnh) · between… and… (ở giữa… và…).',
    ], [['The bookshop is older than the bakery.', 'Hiệu sách lâu đời hơn tiệm bánh.'], ['A shopping centre is more modern than the old shops.', 'Trung tâm thương mại hiện đại hơn những cửa hàng cũ.'], ['Go along Bach Dang Street. The town hall is on your right.', 'Đi dọc phố Bạch Đằng. Uỷ ban ở bên tay phải.']],
    Q('mt_qq_compare', 'Chọn câu đúng: “Trung tâm thương mại to hơn tiệm bánh.”', [
      ['The shopping centre is bigger than the bakery.', 1],
      ['The shopping centre is more big than the bakery.', '“big” là tính từ ngắn: bigger (gấp đôi chữ g rồi thêm -er), không dùng “more big”.'],
      ['The shopping centre is bigger as the bakery.', 'So sánh hơn dùng “than”: bigger than.'],
    ], { words: ['shopping_centre', 'modern'] })),
    mt_l_count: L('Danh từ đếm được / không đếm được, must / mustn’t (Unit 5)', [
      'Đếm được: a crane, two cranes, a pack, three packs. Hỏi số lượng: How many packs?',
      'Không đếm được: paper, ink, bread, money, water (không thêm -s, không dùng a). Hỏi: How much paper? · Đếm bằng đơn vị: a piece of paper, a pack of paper, a bottle of ink.',
      'some / much / many: There is some paper. There isn’t much ink. There are many customers.',
      'must = phải (quy định, việc cần làm) · mustn’t = không được. Visitors must sign the book. You mustn’t run in the meeting room.',
    ], [['How much paper is there? — There isn’t any.', 'Có bao nhiêu giấy? — Không còn chút nào.'], ['She buys a pack of paper every Sunday.', 'Chủ nhật nào cô bé cũng mua một xấp giấy.'], ['How many cranes are there? — There are seven.', 'Có bao nhiêu con hạc? — Có bảy con.'], ['You mustn’t shout in the meeting room.', 'Không được la hét trong phòng họp.']],
    Q('mt_qq_count', 'Chọn câu hỏi đúng.', [
      ['How much paper do we need?', 1],
      ['How many paper do we need?', '“paper” không đếm được, nên dùng “How much”. (Nếu đếm xấp giấy thì: How many packs?)'],
      ['How much papers do we need?', 'Danh từ không đếm được không thêm -s: paper.'],
    ], { words: ['paper', 'pack'] })),
    mt_l_should: L('should / shouldn’t, some / any (Unit 6)', [
      'should = nên, shouldn’t = không nên, + động từ nguyên mẫu (không “to”, không -s): You should keep the bakery. You shouldn’t be sad.',
      'Câu hỏi: Should we tell Grandma? — Yes, we should.',
      'some: dùng trong câu khẳng định (và lời mời, lời nhờ): We have some proof. Would you like some cake?',
      'any: dùng trong câu phủ định và câu hỏi: There aren’t any customers. Is there any paper?',
    ], [['We should keep the old shops.', 'Chúng ta nên giữ những cửa hàng cũ.'], ['You shouldn’t be sad, Grandma.', 'Bà đừng buồn ạ.'], ['We have some proof.', 'Chúng ta có một vài bằng chứng.'], ['Is there any White Crane paper?', 'Còn giấy White Crane không?']],
    Q('mt_qq_should', 'Chọn câu đúng: “Bà không nên buồn.”', [
      ['You shouldn’t be sad.', 1],
      ['You don’t should be sad.', 'Phủ định của “should” là “shouldn’t”, không dùng “don’t”.'],
      ['You shouldn’t to be sad.', 'Sau “should / shouldn’t” là động từ nguyên mẫu, không có “to”.'],
    ])),
    mt_l_wh: L('Câu hỏi Wh- và and / but / so / because (Unit 7)', [
      'What (cái gì) · What time (mấy giờ) · When (khi nào) · Where (ở đâu) · Who (ai) · Why (tại sao) · How (thế nào) · How many / How much (bao nhiêu) · How often (bao lâu một lần).',
      'Với động từ thường: Từ để hỏi + do / does + chủ ngữ + động từ: Where does Vy buy her paper? Why do you fold cranes?',
      'Với be: Từ để hỏi + am / is / are + chủ ngữ: Where is Quach Phat’s plan?',
      'and (và) · but (nhưng, hai ý trái ngược) · so (nên, đứng trước kết quả) · because (bởi vì, đứng trước lý do).',
    ], [['Where is Quach Phat’s plan?', 'Kế hoạch của Quách Phát ở đâu?'], ['What time does the meeting start?', 'Cuộc họp bắt đầu lúc mấy giờ?'], ['Vy is quiet, but she notices everything.', 'Vy ít nói, nhưng để ý mọi thứ.'], ['The shop is closed, so she writes in the order book.', 'Hiệu sách đóng cửa, nên cô bé viết vào sổ đặt hàng.']],
    Q('mt_qq_wh', 'Chọn câu hỏi và câu trả lời đúng.', [
      ['Why does Vy fold the cranes? — Because she loves the old shops.', 1],
      ['Why Vy folds the cranes? — Because she loves the old shops.', 'Câu hỏi với động từ thường cần “does”: Why does Vy fold…?'],
      ['What does Vy fold the cranes? — Because she loves the old shops.', 'Trả lời bằng “Because” thì câu hỏi phải là “Why” (tại sao), không phải “What”.'],
    ], { words: ['truth'] })),
  };

  // ---- this case's part of the long story (cases/mua-1.js): it closes every thread of Season 1 ------------
  // No new crane: the six cranes of the season already make the sentence; the seventh is only a clue (mt_crane7).
  C.notes = [
    { id: 'mt_folder', thread: 'cranes', text: 'Người gấp hạc là Vy (Quách Tường Vy, lớp 6B), con gái ông Quách. Trong sổ khách của Uỷ ban, Vy tự viết tên mình: chữ A có chấm, giống hệt chữ A trên bảy con hạc và trên dòng đặt giấy White Crane. Ảnh 4:47 có chiếc cặp hồng treo ngôi sao giấy của Vy. Vy nghe bố nói chuyện điện thoại với Khang, thương bố mà cũng thương phố cũ, quá nhút nhát để nói ra, nên để lại hạc giấy cho thám tử. SAVE THE OLD SHOPS ON BACH DANG STREET — Bí ẩn của mùa đã có lời giải.' },
    { id: 'mt_four', thread: 'cranes', text: 'Ba người kia không gấp hạc: anh Tuấn phụ tiệm bánh cả ngày hôm khu vui chơi (sổ phụ việc của bà Hạnh); chị Thu Hà ở bệnh viện tới 12:40 khi con hạc SHOPS được tìm thấy (thẻ khách bệnh viện); Nam ở câu lạc bộ rô-bốt sáng Tết (ảnh 9:50). Chữ A của cả ba đều có gạch ngang.' },
    { id: 'mt_khang', thread: 'quach', text: 'Khang là trợ lý của Công ty Quách Phát: chính bản kế hoạch nộp Uỷ ban ghi “Khang, our assistant”. Hắn đứng sau mọi chuyện: bẫy ở cầu thang nhà hàng bác Tư, sợi dây buộc thùng hàng ở chợ Tết, dây điện máy chiếu ở rạp Sao Mai, và những lời chê bịa đặt (mũ bảo hiểm đen dán ngôi sao đỏ, phong bì 100.000 đồng). Những nơi gặp chuyện đều là những nơi đã nói KHÔNG với Quách Phát.' },
    { id: 'mt_quach', thread: 'quach', text: 'Phiên họp ở Uỷ ban: ông Quách xin lỗi mọi người (“Tôi chưa bao giờ muốn làm ai bị thương. Khang làm quá tay, mà tôi không ngăn cậu ta.”), dừng kế hoạch, trả tiền sửa các cửa hàng cũ. Uỷ ban nói KHÔNG với trung tâm thương mại.' },
    { id: 'mt_bakery', thread: 'bakery', text: 'Một tuần sau phiên họp, tấm biển FOR SALE được gỡ xuống. Tiệm bánh năm mươi năm của bà Hạnh mở cửa lại và mời cả phố ăn bánh. Anh Sang viết một lời nhận xét thật lòng: năm ngôi sao. Ông Quách cũng được bà Hạnh mời một chiếc bánh nóng.' },
    { id: 'mt_phong', thread: 'phong', text: 'Từ cậu bạn hay đoán vội, Phong thành người đồng đội luôn tự nhắc “Bằng chứng trước đã!”. Phong lập danh sách nghi phạm, mở con hạc thứ bảy, cùng em lập bảng hạc giấy. Đội thám tử Xứ Đông nhận thư mời tới Tokyo.' },
    { id: 'mt_thuha', thread: 'thuha', text: 'Chị Thu Hà không phải người gấp hạc: con hạc nhỏ trên bản nháp của chị ở thư viện là do Vy vẽ khi ngồi bàn bên cạnh. Chị viết bài báo hay nhất đời mình, nói hết sự thật về phố Bạch Đằng.' },
    { id: 'mt_long', thread: 'long', text: 'Bác Long, công an đã nghỉ hưu, nhờ bạn cũ ở đồn công an gửi ảnh đồ đạc của Khang, rồi giúp em trình bằng chứng ở phiên họp: “Bình tĩnh, rõ ràng, và đặt bằng chứng lên bàn.” Bác khen Vy: “Cháu còn dũng cảm hơn nhiều người lớn.”' },
  ];
  C.links = [['cranes', 'quach'], ['cranes', 'bakery'], ['quach', 'bakery'], ['quach', 'long'], ['cranes', 'phong'], ['cranes', 'thuha'], ['cranes', 'long']];
  C.news = {
    no: 7, by: 'Thu Ha', picture: 'mt_cranes',
    headline: 'The Old Shops Stay!', headlineVi: 'Những cửa hàng cũ được ở lại!',
    lines: [
      ['The town hall says NO to the shopping centre. The old shops stay on Bach Dang Street!', 'Uỷ ban nói KHÔNG với trung tâm thương mại. Những cửa hàng cũ được ở lại trên phố Bạch Đằng!'],
      ['The trouble at Tu’s Kitchen, the Tet market and Sao Mai Cinema isn’t an accident. Khang, an assistant at Quach Phat, is behind all of it.', 'Những rắc rối ở nhà hàng Bếp nhà Tư, chợ Tết và rạp Sao Mai không phải tai nạn. Khang, trợ lý của Quách Phát, đứng sau tất cả.'],
      ['Mr. Quach says sorry. His company stops the plan and pays to repair the old shops.', 'Ông Quách xin lỗi. Công ty ông dừng kế hoạch và trả tiền sửa những cửa hàng cũ.'],
      ['And the seven paper cranes? They come from Vy, a shy girl in class 6B. She loves her dad, and she loves our old street. Thank you, Vy!', 'Còn bảy con hạc giấy? Chúng là của Vy, một cô bé nhút nhát lớp 6B. Vy thương bố, và thương con phố cũ của chúng ta. Cảm ơn Vy!'],
      ['Hanh’s Bakery is open again. Come and try the cakes!', 'Tiệm bánh bà Hạnh đã mở cửa lại. Hãy đến ăn thử bánh nhé!'],
    ],
    next: 'Mùa 2 — Một lá thư từ Tokyo mời Đội thám tử Xứ Đông tới cuộc thi rô-bốt. Những con rô-bốt biết đi trong đêm… Ai đứng sau? Lần này, Nam là nhân vật chính!',
  };

  // Words of this case on top of the shared dictionary.
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
investigation=sự điều tra (investigation board = Bảng điều tra)
string=sợi chỉ
strings=những sợi chỉ
seventh=thứ bảy (thứ tự)
step=bậc cửa
raincoat=áo mưa
hood=mũ trùm
cream=màu kem
thick=dày
white=trắng
tiny=nhỏ xíu
special=đặc biệt
piece=tờ, mẩu (a piece of paper = một tờ giấy)
pieces=tấm, tờ
light=ánh sáng; chỗ sáng
hold up=giơ lên
last=cuối cùng
window=cửa sổ (shop window = tủ kính bày hàng)
line=dòng; gạch ngang
middle=ở giữa
letter=chữ cái; lá thư
letters=chữ cái
words=chữ, lời
note=lời nhắn, lời dặn
polite=lịch sự
company=công ty
records=hồ sơ (records room = phòng lưu trữ)
reception=quầy tiếp đón
lobby=sảnh
ward=phường
people’s=của nhân dân (People’s Committee = Uỷ ban nhân dân)
chairwoman=bà chủ tịch
speak=phát biểu, nói
ideas=ý kiến, ý tưởng
bring=mang theo
question=câu hỏi
answer=câu trả lời
build=xây
jobs=việc làm
cleaner=sạch hơn
bigger=to hơn
older=lâu đời hơn, già hơn
friendlier=thân thiện hơn
dangerous=nguy hiểm
accident=tai nạn
accidents=những tai nạn
stairs=cầu thang
cable=dây điện
box=thùng, hộp
boxes=những cái hộp
envelope=phong bì
envelopes=những chiếc phong bì
star=ngôi sao
police=công an
station=đồn (police station = đồn công an)
things=đồ đạc, đồ vật
photo=tấm ảnh
photos=những tấm ảnh
camera=máy ảnh
class=lớp
trophy=cúp (trophy room = phòng truyền thống)
teal=xanh ngọc
shirt=áo sơ mi
pink=màu hồng
bag=cái cặp, cái túi
bags=hành lý, túi (pack your bags = chuẩn bị hành lý)
glasses=kính
short=ngắn
tall=cao
small=nhỏ nhắn
quiet=ít nói; yên tĩnh, vắng
notices=để ý
secrets=bí mật
afraid=sợ
angry=giận
busy=bận
sorry=xin lỗi
mistake=lỗi
hurt=làm đau, làm bị thương
too far=quá tay (goes too far = làm quá tay)
far=xa
stop=dừng, ngăn
stops=dừng, ngăn lại
together=cùng nhau
alone=một mình
card=thẻ; bìa cứng; tấm thiệp
cards=những tấm thiệp
interviewing=đang phỏng vấn
doctor=bác sĩ
draft=bản nháp
draw=vẽ
draws=vẽ
drawing=đang vẽ
picture=bức tranh
true=thật, đúng
false=sai
wrong=sai
rule=quy tắc
magazine=tạp chí
notebooks=những cuốn sổ
pen=cây bút
pens=những cây bút
cake=chiếc bánh
cakes=những chiếc bánh
seconds=giây
minutes=phút
half=một nửa (half past seven = bảy giờ rưỡi; half an hour = nửa tiếng)
past=hơn, quá (half past seven = bảy giờ rưỡi; ten past eight = tám giờ mười)
fifty=năm mươi
seventy=bảy mươi
forty=bốn mươi
thirty=ba mươi
fifteen=mười lăm
twenty=hai mươi
post office=bưu điện
office=văn phòng (post office = bưu điện)
along=dọc theo
end=cuối
slowly=chậm
fast=nhanh
sale=sự bán (for sale = cần bán)
keep=giữ, giữ lại
sell=bán
sells=bán
buy=mua
buys=mua
come=đến
comes=đến
wait=khoan đã, chờ
waits=đợi
waiting=đang chờ
open=mở; mở cửa
opens=mở
closed=đóng cửa
closing=đang đóng cửa
monday=thứ Hai
tuesday=thứ Ba
wednesday=thứ Tư
thursday=thứ Năm
friday=thứ Sáu
saturday=thứ Bảy
sunday=Chủ nhật
sundays=những ngày Chủ nhật
mornings=những buổi sáng
morning=buổi sáng
afternoon=buổi chiều
evening=buổi tối
night=ban đêm
today=hôm nay
tonight=tối nay
summer=mùa hè
contest=cuộc thi
countries=các nước
strange=lạ
happening=đang xảy ra
dear=thân mến
see you=hẹn gặp lại
team=đội
newspaper=tờ báo
news=tin tức; báo
story=bài báo; câu chuyện
life=cuộc đời
best=hay nhất, tốt nhất
try=thử
free=miễn phí
everybody=mọi người
anybody=bất cứ ai
somebody=ai đó
someone=ai đó
nobody=không ai
figure=cái bóng, dáng người
goes away=đi mất
puts=đặt
writes=viết
writing=đang viết
neighbour=hàng xóm
neighbour’s=của hàng xóm
quietly=khẽ
shout=la hét
run=chạy
runs=chạy
sit down=ngồi xuống
turn off=tắt
phone=điện thoại
dad=bố
girl=cô bé, bạn gái
little=bé nhỏ
son=con trai
sister=chị, em gái
different=khác
think=nghĩ
remember=nhớ
know=biết
knows=biết
thinking=suy nghĩ
enough=đủ
everything=mọi thứ
raining=đang mưa
person=người
nobody=không ai
something=thứ gì đó
fun park=khu vui chơi
fun=vui
park=công viên (fun park = khu vui chơi)
museum=bảo tàng
market=chợ
cinema=rạp chiếu phim
restaurant=nhà hàng
bakery=tiệm bánh
bookshop=hiệu sách
tea=trà
shop=cửa hàng (tea shop = quán trà)
shops=những cửa hàng
street=phố
centre=trung tâm (shopping centre = trung tâm thương mại)
shopping=mua sắm (shopping centre = trung tâm thương mại)
helpers=người phụ việc
helpers’=của những người phụ việc (helpers’ book = sổ phụ việc)
helper=người phụ việc
helps=giúp, phụ
help=giúp
all day=cả ngày
lunch=bữa trưa
stall=sạp hàng
banh chung=bánh chưng
banh=bánh (banh chung = bánh chưng)
chung=chưng (banh chung = bánh chưng)
programmes=các chương trình
programme=chương trình
channel=kênh
channels=các kênh
kids=trẻ em
robot max=Rô-bốt Max (tên phim hoạt hình)
cartoon=phim hoạt hình
happy=vui
kitchen=nhà bếp
spring rolls=nem rán
spring=mùa xuân (spring rolls = nem rán)
rolls=cuộn (spring rolls = nem rán)
guest=khách mời
football=bóng đá
match=trận đấu
off=bị hoãn (The match is off = trận đấu bị hoãn)
heavy=to, nặng (heavy rain = mưa to)
rain=mưa
swimming=bơi lội
swimmers=những người bơi
fastest=nhanh nhất
sport=thể thao
live=trực tiếp (truyền hình)
watching=đang xem
real=thật
tv=ti vi, truyền hình
back lane=hẻm sau
lane=con hẻm
back=phía sau
behind=phía sau; đứng sau
cap=mũ lưỡi trai
drops=đánh rơi
money=tiền
make=làm, gây ra
makes=làm, gây ra
want=muốn
wants=muốn
go=đi
says=nói
say=nói
city=thành phố
in=vào (giờ vào)
out=ra (giờ ra)
gets to=tới, đến nơi
get to=tới, đến nơi
far from=xa
club=câu lạc bộ
team’s=của đội
school=trường
thursday’s=của thứ Năm
corner=góc
room=phòng
mark=dấu
holds=cầm
hand=tay
blue=xanh dương
black=đen
red=đỏ
yellow=vàng
green=xanh lá
colour=màu
please=làm ơn
before=trước
after=sau
new=mới
name=tên
names=những cái tên
ask=hỏi
asks=hỏi
tell=nói, kể
talk=nói chuyện
talks=nói chuyện
hear=nghe thấy
love=thương, yêu
loves=thương, yêu
like=thích
see=thấy
can=có thể
can’t=không thể
look=nhìn, xem
yes=vâng, đúng
no=không
ok=được, ổn
well=giỏi, rõ
of course=tất nhiên
here=đây, ở đây
there=đó, ở đó
upstairs=trên tầng, phía trên
everybody’s=của mọi người
only=chỉ
every=mỗi, mọi
each=mỗi
all=tất cả
same=giống
first=đầu tiên; trước tiên
time=lúc, thời gian
times=lần
week=tuần
month=tháng
year=năm
next=tiếp theo; bên cạnh
calm=bình tĩnh
clear=rõ ràng
strong=mạnh, có sức nặng
voice=giọng nói
good=tốt, giỏi
bad=xấu, tệ
cleaner=sạch hơn
clean=sạch
wet=ướt
dark=tối
sad=buồn
sadder=buồn hơn
funny=vui, buồn cười
film=bộ phim
streets=những con phố
show=cho thấy; trình bày
shows=cho thấy, ghi
put=đặt, xếp
order=thứ tự; đặt hàng
young=nhỏ tuổi, trẻ
detective=thám tử
detectives=các thám tử
detective’s=của thám tử
clever=thông minh
job=việc
work=làm việc
works=làm việc
working=đang làm việc, vào việc
anything=bất cứ điều gì
nothing=không có gì
everything=mọi thứ
special=đặc biệt
sends=gửi
send=gửi
friend=người bạn
good news=tin tốt
news=tin
mine=của tôi
yours=của bạn
proof=bằng chứng
need=cần
needs=cần
find=tìm
finds=tìm ra
idea=ý tưởng
aren't=không là, không có (are not)
phong's=của Phong
they're=chúng là, họ là (they are)
we're=chúng mình đang, chúng mình là (we are)
you're=bạn là, các cháu là (you are)
adults=người lớn
against=chống lại, ngược lại
ah=à
almost=gần như
already=rồi, đã
any=nào, chút nào (câu phủ định, câu hỏi)
appear=xuất hiện
appears=xuất hiện
as=như
baker=người làm bánh
bear=con gấu (teddy bear = gấu bông)
teddy=gấu bông (teddy bear)
chef=đầu bếp
children=các cháu, trẻ em
clues=các manh mối
dance=nhảy múa
down=xuống
dust=bụi
eight=tám
six=sáu
seven=bảy
ten=mười
twelve=mười hai
fan=người hâm mộ, người mê
flash=đèn flash
flies=ruồi
folder=người gấp (hạc)
full=đầy
get=lấy được, có được
hold=giơ, cầm (hold up = giơ lên)
up=lên
hot=nóng
soft=mềm
hour=giờ, tiếng (half an hour = nửa tiếng)
how=thế nào, cách (how many = bao nhiêu)
ill=ốm
players=các cầu thủ
inside=bên trong, mặt trong
just=chỉ là
kind=hiền, tốt bụng
late=muộn
leave=rời khỏi
leg=chân
wrist=cổ tay
stick=cây gậy
trap=cái bẫy
library=thư viện
lake=hồ
through=qua, đi qua
list=danh sách
man=người đàn ông
many=nhiều
minute=phút
miss=nhớ (miss somebody = nhớ ai)
most=nhất (so sánh nhất)
number=số
own=của chính mình
place=nơi, chỗ
sentence=câu
sitting=đang ngồi
sometimes=thỉnh thoảng
song=bài hát
start=bắt đầu
starts=bắt đầu
stay=ở lại
suspect=nghi phạm
than=hơn (so sánh)
those=những (điều) đó
visits=tới gặp, thăm
watch=xem
which=nào, cái nào
without=không có
house=ngôi nhà
home=nhà
door=cửa
desk=bàn làm việc, bàn học
page=trang
paper=giấy
`));
})();
