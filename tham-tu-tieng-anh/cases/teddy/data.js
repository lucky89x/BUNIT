// Case 3 "The Girl in the Red Cap" — a short case (about 30 minutes) for Global Success 6, Unit 3: My Friends.
// Present simple (be, have) and present continuous; describing how people look and what they are like.
// No past tense: what happened before is told in Vietnamese, or in the present simple like a story.
// A "girl" with long black hair and a red cap pushes Dung at his throwing game and takes the big teddy bear.
// The trick: the "girl" is Dat (15), a boy in a long wig from the costume shop. He can take off the wig and the
// yellow T-shirt, but there is no time to change his big blue trainers.
// World data here; the story is in story.js, the pictures and the rooms' own looks in art.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.teddy = {
    id: 'teddy',
    title: 'The Girl in the Red Cap',
    titleVi: 'Cô gái đội mũ đỏ',
    grade: 6, unit: 3, order: 3, size: 'short', place: 'park', minutes: 30, cover: 'td_photo',
    after: ['bracelet'],
    focus: 'Tả ngoại hình và tính cách · Hiện tại tiếp diễn: She is wearing a red cap · be / have: She is tall, She has long hair',
    blurb: 'Thứ Bảy ở khu vui chơi. Một “cô gái” tóc dài đội mũ đỏ xô ngã anh Dũng rồi lấy mất con gấu bông giải nhất. Ba nhân chứng, ba người tóc dài. Ai mới thật sự là “cô gái” ấy?',
    start: { room: 'td_games', x: 10, y: 6.4 },
    culprit: 'dat',
    names: ['Dung', 'Dat', 'Ngan', 'Thoa', 'Ti', 'Chi', 'Yen', 'Vy', 'Lan', 'Phong', 'Minh', 'Nam', 'Thu', 'Ha', 'Tuan', 'Sao', 'Mai',
      'Hai', 'Duong', 'Bach', 'Dang', 'Mr', 'Mrs', 'SAVE', 'THE', 'VND', 'L'],
    ranks: [
      { min: 0, title: 'Thám tử tập sự' },
      { min: 180, title: 'Thám tử nhí' },
      { min: 250, title: 'Thám tử tài ba' },
      { min: 290, title: 'Thám tử lừng danh' },
    ],
  };

  // Four people only this case has.
  const LOOK = TT.cast.looks;
  LOOK.thoa = LOOK.thoa || { sex: 'f', skin: '#eab98f', hair: '#cfcfd4', style: 'bun', shirt: '#9a6bc0', pants: '#6b4a32', adult: true };
  LOOK.ti = LOOK.ti || { sex: 'm', skin: '#f2c9a0', hair: '#1f1712', style: 'short', shirt: '#5bbf5a', pants: '#3f6fb0' };
  LOOK.chi = LOOK.chi || { sex: 'f', skin: '#f1c8a0', hair: '#14100d', style: 'long', shirt: '#f2c94c', pants: '#f4f1ea', tall: true };
  LOOK.yen = LOOK.yen || { sex: 'f', skin: '#efc39a', hair: '#3a2416', style: 'bob', shirt: '#d6337a', pants: '#3b3150', adult: true, glasses: true };

  C.people = {
    lan: { name: 'Lan', role: 'Lớp 6A, bạn thân', about: 'Tốt bụng, chu đáo, hay nhắc Phong bình tĩnh. Dạo này Lan hơi buồn vì tiệm bánh nhà mình vắng khách.', look: LOOK.lan },
    phong: { name: 'Phong', role: 'Lớp 6B, “thám tử” tự phong', about: 'Tự tin, đoán rất nhanh, vui tính. Lần này Phong đi chơi cùng nhóm bạn 6A.', look: LOOK.phong },
    minh: { name: 'Minh', role: 'Lớp 6A, cao, chạy rất nhanh', about: 'Ngày hội thể thao nào cũng về nhất môn chạy.', look: LOOK.minh },
    nam: { name: 'Nam', role: 'Lớp 6A, đeo kính, mê máy ảnh', about: 'Đi đâu cũng mang máy ảnh. Máy ảnh của Nam luôn ghi giờ trên mỗi tấm ảnh.', look: LOOK.nam },
    dung: { name: 'Dung', role: 'Anh nhân viên gian trò chơi ném lon', about: 'Hiền và tốt bụng. Bị xô ngã, trẹo mắt cá chân, ngất đi một lúc rồi tỉnh lại. Chân anh đã được băng, anh không sao.', look: LOOK.dung },
    thoa: { name: 'Mrs. Thoa', role: 'Bà bán bóng bay', about: 'Ngày nào bà cũng bán bóng bay ở dãy gian trò chơi. Bà để ý mọi thứ.', look: LOOK.thoa },
    ti: { name: 'Ti', role: 'Cậu bé sáu tuổi', about: 'Hồn nhiên, tay lúc nào cũng cầm que kem. Ti nhỏ xíu nên hay nhìn giày của người lớn.', look: LOOK.ti },
    chi: { name: 'Chi', role: 'Chị bán kem, 17 tuổi', suspect: true, about: 'Cao, tóc dài đen, mặc áo phông vàng (đồng phục của quầy kem). Cạnh quầy có treo một chiếc mũ lưỡi trai đỏ.', look: LOOK.chi },
    vy: { name: 'Vy', role: 'Lớp 6B, bạn cùng lớp Phong', suspect: true, about: 'Tóc dài, nhỏ người, rất ít nói. Ngồi gấp giấy ở ghế đá gần gian ném lon.', look: LOOK.vy },
    dat: { name: 'Dat', role: 'Anh trai của bé Ngân, 15 tuổi', suspect: true, about: 'Cao, tóc ngắn. Ngày nào cũng chơi ném lon mà chưa thắng. Em gái Ngân của anh đang ốm.', look: LOOK.dat },
    yen: { name: 'Mrs. Yen', role: 'Cô chủ tiệm đồ hoá trang Sao Mai', about: 'Vui vẻ, nói nhanh. Tiệm của cô cho thuê váy công chúa, đồ siêu nhân và tóc giả.', look: LOOK.yen },
    thuha: { name: 'Thu Ha', role: 'Phóng viên trẻ', about: 'Luôn cầm máy ảnh. Hôm nay chị có mặt ở khu vui chơi nhanh đến bất ngờ.', look: LOOK.thuha },
    ngan: { name: 'Ngan', role: 'Em gái anh Đạt, đang ốm', about: 'Rất thích con gấu bông to ở gian ném lon.', look: LOOK.ngan },
  };
  C.playerLooks = TT.cast.detectives;

  // What people say that the detective writes down. "twelve o'clock" and the times with ":" are found by the
  // timeline (TT.state.timedNotes), so they keep the plain apostrophe.
  C.statements = {
    thoa_girl: { who: 'thoa', en: 'She’s tall. She has long black hair. She’s wearing a red cap and a yellow T-shirt. She isn’t wearing glasses.', vi: 'Cô ấy cao, tóc dài màu đen, đội mũ đỏ, mặc áo phông vàng. Không đeo kính.' },
    thoa_vy: { who: 'thoa', en: 'That girl is on the bench all morning. She’s folding paper.', vi: 'Cô bé ấy ngồi ở ghế đá cả buổi sáng. Cô bé đang gấp giấy.' },
    ti_shoes: { who: 'ti', en: 'Her shoes are very big: blue trainers with white lines. Like my dad’s shoes!', vi: 'Giày của chị ấy rất to: giày thể thao màu xanh có sọc trắng. Giống giày của bố em!' },
    minh_fast: { who: 'minh', en: 'She runs very, very fast. I can’t catch her.', vi: 'Chị ấy chạy rất, rất nhanh. Tớ không đuổi kịp.' },
    dat_kiosk: { who: 'dat', en: 'I’m at the ice-cream kiosk then. I’m buying an ice cream.', vi: 'Lúc đó anh ở quầy kem. Anh đang mua kem.' },
    chi_kiosk: { who: 'chi', en: 'I’m in my kiosk all morning. I never leave it.', vi: 'Cả buổi sáng chị ở trong quầy kem. Chị không bao giờ rời quầy.' },
    yen_boy: { who: 'yen', en: "A tall boy with short black hair rents the wig and the cap. He's wearing big blue trainers. He's coming back for his bag at twelve o'clock.", vi: 'Một cậu con trai cao, tóc ngắn màu đen thuê bộ tóc giả và cái mũ. Cậu ấy đi giày thể thao to màu xanh. 12 giờ cậu ấy sẽ quay lại lấy túi.' },
    thuha_time: { who: 'thuha', en: 'It’s 10:30. I’m here for a story about the fun park.', vi: 'Bây giờ là 10:30. Chị đến để viết bài về khu vui chơi.' },
  };

  // Four places, 20 x 9 tiles with a wall all round (see cases/trophy/data.js). Map:
  //   td_games  ↔ (right)  td_carousel  ↔ (bottom)  td_gate  ↔ (right)  td_costume
  // The "girl" runs: the throwing game → behind the carousel → down to the gate → the T-shirt into the bin
  // → the bag at the costume shop. Every place has a floor and a surrounding or wall of this case's own (art.js).
  // td_games: Dung's throwing game in the middle of the top (a thing), the prize shelf right of it (a thing),
  //   Mrs. Thoa's balloon cart in the top right corner. A paved path across. A stone bench bottom left, where Vy sits.
  // td_carousel: the carousel (left of the middle), the yellow ice-cream kiosk in the top right corner, a bench.
  //   Nothing near the top of the door at the bottom (x 10).
  // td_gate: the ticket booth top left, the FUN PARK arch bottom left, bushes along the top (nothing at x 9–11,
  //   where one comes down from the carousel), the green bin just left of the right bush (a thing), a bench
  //   bottom right by the door of the costume shop.
  // td_costume (indoors): two racks of costumes on the left, the counter in the middle, a big bag behind it,
  //   the shelf of wigs right of the counter (a thing), a big mirror on the wall.
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    td_games: {
      name: 'Game Stalls', nameVi: 'Dãy gian trò chơi', floor: 'teddy_paving', wall: '#9fcf8a', outdoor: true, around: 'teddy_park',
      doors: [{ x: 19, y: 4, to: 'td_carousel', tx: 1, ty: 4, label: 'Carousel' }],
      props: [
        P('path', 10, 4.6, 18, 1.2, { flat: true }),
        P('teddy_balloons', 17.4, 2.0, 1.2, 1.0),
        P('tree', 1.6, 1.7, 1.4, 1.2), P('bush', 5.4, 1.4, 1.4, 0.7),
        P('bench', 3.4, 5.8, 2.4, 0.7), P('bush', 7.4, 7.3, 1.6, 0.7), P('bush', 17.6, 7.3, 1.4, 0.7),
      ],
    },
    td_carousel: {
      name: 'Carousel', nameVi: 'Khu đu quay', floor: 'teddy_rubber', wall: '#9fcf8a', outdoor: true, around: 'teddy_park',
      doors: [{ x: 0, y: 4, to: 'td_games', tx: 18, ty: 4, label: 'Game stalls' }, { x: 10, y: 8, to: 'td_gate', tx: 10, ty: 1, label: 'Park gate' }],
      props: [
        P('teddy_carousel', 7.6, 3.2, 4.6, 2.6),
        P('teddy_kiosk', 15.6, 1.5, 3.0, 1.2),
        P('bench', 17.4, 6.9, 2.0, 0.7), P('bush', 1.8, 1.4, 1.4, 0.7), P('bush', 12.0, 1.4, 1.4, 0.7), P('plant', 1.6, 7.3, 0.8, 0.8),
      ],
    },
    td_gate: {
      name: 'Park Gate', nameVi: 'Cổng khu vui chơi', floor: 'teddy_stone', wall: '#b8c4cc', outdoor: true, around: 'teddy_street',
      doors: [{ x: 10, y: 0, to: 'td_carousel', tx: 10, ty: 7, label: 'Carousel' }, { x: 19, y: 4, to: 'td_costume', tx: 1, ty: 4, label: 'Sao Mai Costumes' }],
      props: [
        P('teddy_arch', 3.4, 7.1, 3.2, 1.0),
        P('teddy_ticket', 3.2, 1.6, 1.8, 1.2),
        P('bush', 6.6, 1.4, 1.4, 0.7), P('bush', 15.0, 1.4, 1.4, 0.7),
        P('bench', 15.6, 5.7, 2.4, 0.7), P('plant', 18.3, 1.5, 0.8, 0.8),
      ],
    },
    td_costume: {
      name: 'Sao Mai Costumes', nameVi: 'Tiệm đồ hoá trang Sao Mai', floor: 'teddy_boards', wall: '#7d2a3a', wallStyle: 'teddy_curtain',
      doors: [{ x: 0, y: 4, to: 'td_gate', tx: 18, ty: 4, label: 'Park gate' }],
      props: [
        P('teddy_rack', 3.4, 1.6, 2.6, 1.0), P('teddy_rack', 3.4, 6.8, 2.5, 1.0, { alt: true }),
        P('counter', 9.8, 2.0, 3.4, 0.9), P('teddy_bag', 12.2, 1.5, 1.0, 0.8),
        P('teddy_mirror', 17.6, 0.5, 1.6, 0.7, { flat: true }),
        P('plant', 18.4, 7.3, 0.8, 0.8),
      ],
    },
  };

  // Clue ids start with td_: clue pictures of all cases share one table.
  C.clues = {
    td_hair: { en: 'long black hairs', vi: 'mấy sợi tóc dài màu đen', desc: 'There are three long black hairs on the counter of the game stall. They are very shiny and hard. They are not real hair.', descVi: 'Có ba sợi tóc dài màu đen trên quầy ném lon. Chúng rất bóng và cứng. Đó không phải tóc thật.', where: 'Game Stalls' },
    td_crane: { en: 'paper crane', vi: 'con hạc giấy', desc: 'A white paper crane on the prize shelf, between the small teddy bears. There is a word on it in blue: THE.', descVi: 'Một con hạc giấy trắng trên kệ phần thưởng, giữa các con gấu nhỏ. Trên đó có một chữ viết bằng mực xanh: THE.', where: 'Game Stalls' },
    td_photo: { en: 'Nam’s photo', vi: 'bức ảnh của Nam', desc: 'Nam’s photo, 10:15 a.m. Chi is in her kiosk. She is giving an ice cream to Lan. Phong is holding an ice cream too. There are only three people at the kiosk: Chi, Lan and Phong. Behind the carousel, a “girl” in a red cap and a yellow T-shirt is running. She is wearing big blue trainers with white lines.', descVi: 'Ảnh của Nam, 10:15 sáng. Chị Chi đang ở trong quầy kem, đưa kem cho Lan. Phong cũng đang cầm kem. Ở quầy kem chỉ có ba người: chị Chi, Lan và Phong. Sau đu quay, một “cô gái” đội mũ đỏ, mặc áo vàng đang chạy. “Cô” đi đôi giày thể thao to màu xanh có sọc trắng.', where: 'Carousel' },
    td_tshirt: { en: 'yellow T-shirt', vi: 'chiếc áo phông vàng', desc: 'A yellow T-shirt in the bin next to the park gate. It is very big: size L.', descVi: 'Một chiếc áo phông vàng trong thùng rác cạnh cổng khu vui chơi. Áo rất to: cỡ L.', where: 'Park Gate' },
    td_receipt: { en: 'costume shop receipt', vi: 'hoá đơn tiệm hoá trang', desc: 'A receipt from Sao Mai Costumes, under the yellow T-shirt. Saturday, 9:30 a.m.: one long black wig and one red cap. There is no name on it.', descVi: 'Hoá đơn của tiệm Sao Mai, nằm dưới chiếc áo vàng. Thứ Bảy, 9:30 sáng: một bộ tóc giả dài màu đen và một mũ đỏ. Không ghi tên.', where: 'Park Gate' },
    td_trainers: { en: 'Dat’s trainers', vi: 'đôi giày thể thao của anh Đạt', desc: 'Dat is wearing big blue trainers with white lines.', descVi: 'Anh Đạt đang đi đôi giày thể thao to màu xanh có sọc trắng.', where: 'Park Gate' },
  };

  C.docs = {
    td_sign: {
      title: 'THROW AND WIN!', kind: 'notice',
      lines: ['3 balls: 10,000 VND', 'Two cans down: a small teddy bear', 'All the cans down: the BIG teddy bear!', 'Good luck!'],
      vi: ['NÉM LÀ THẮNG!', '3 quả bóng: 10.000 đồng', 'Đổ hai lon: một con gấu bông nhỏ', 'Đổ hết các lon: con gấu bông TO!', 'Chúc may mắn!'],
    },
    td_witness: {
      title: 'WITNESSES — Saturday, 10:15 a.m.', kind: 'table',
      head: ['Witness', 'Tall or short?', 'Hair', 'Clothes', 'Shoes', 'Running'],
      rows: [
        ['Mrs. Thoa', 'tall', 'long, black', 'red cap, yellow T-shirt, no glasses', '?', 'very fast, to the carousel'],
        ['Ti', '?', 'long', 'yellow T-shirt', 'very big, blue, white lines', 'very fast'],
        ['Minh', 'tall', 'long, black', 'red cap, no glasses', '?', 'very, very fast, to the gate'],
      ],
      vi: ['NHÂN CHỨNG — Thứ Bảy, 10:15 sáng', 'Cột: Nhân chứng · Cao hay thấp? · Tóc · Quần áo · Giày · Chạy', 'Bà Thoa — cao — dài, đen — mũ đỏ, áo phông vàng, không đeo kính — ? — rất nhanh, về phía đu quay', 'Bé Ti — ? — dài — áo phông vàng — rất to, màu xanh, sọc trắng — rất nhanh', 'Minh — cao — dài, đen — mũ đỏ, không đeo kính — ? — rất, rất nhanh, xuống cổng', '(? = nhân chứng không thấy)'],
    },
    td_receipt: {
      title: 'SAO MAI COSTUMES', kind: 'receipt',
      lines: ['Saturday — 9:30 a.m.', '1 long black wig ........ 30,000 VND', '1 red cap ........ 10,000 VND', 'One day only.', 'Please bring them back before 5:00 p.m.', 'Thank you!'],
      vi: ['TIỆM ĐỒ HOÁ TRANG SAO MAI', 'Thứ Bảy — 9:30 sáng', '1 bộ tóc giả dài màu đen ........ 30.000 đồng', '1 mũ đỏ ........ 10.000 đồng', 'Chỉ thuê một ngày.', 'Vui lòng mang trả trước 5 giờ chiều.', 'Cảm ơn!'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    teddy_bear: V('teddy bear', '/ˈtedi beə/', 'gấu bông', 'The big teddy bear is the first prize.', 'Con gấu bông to là giải nhất.', ['teddy bears']),
    prize: V('prize', '/praɪz/', 'giải thưởng, phần thưởng', 'There are small bears on the prize shelf.', 'Có những con gấu nhỏ trên kệ phần thưởng.', ['prizes']),
    ankle: V('ankle', '/ˈæŋkl/', 'mắt cá chân', 'Ouch! My ankle hurts.', 'Ui! Mắt cá chân tớ đau quá.', ['ankles']),
    stall: V('stall', '/stɔːl/', 'gian hàng, gian trò chơi', 'Dung’s stall has a big sign: THROW AND WIN!', 'Gian trò chơi của anh Dũng có tấm biển to: NÉM LÀ THẮNG!', ['stalls']),
    long_hair: V('long hair', '/ˌlɒŋ ˈheə/', 'tóc dài', 'Vy has long hair.', 'Vy có mái tóc dài.'),
    push: V('push', '/pʊʃ/', 'xô, đẩy', 'Please don’t push your friends.', 'Đừng xô đẩy bạn nhé.', ['pushes']),
    witness: V('witness', '/ˈwɪtnəs/', 'nhân chứng', 'Mrs. Thoa is a witness.', 'Bà Thoa là một nhân chứng.', ['witnesses']),
    tall: V('tall', '/tɔːl/', 'cao', 'Minh is very tall.', 'Minh rất cao.'),
    cap: V('cap', '/kæp/', 'mũ lưỡi trai', 'She is wearing a red cap.', 'Cô ấy đang đội một chiếc mũ lưỡi trai đỏ.', ['caps']),
    t_shirt: V('T-shirt', '/ˈtiː ʃɜːt/', 'áo phông', 'Chi’s T-shirt is yellow.', 'Áo phông của chị Chi màu vàng.', ['T-shirts']),
    trainers: V('trainers', '/ˈtreɪnəz/', 'giày thể thao', 'He is wearing blue trainers.', 'Anh ấy đang đi giày thể thao màu xanh.'),
    short: V('short', '/ʃɔːt/', 'thấp; ngắn', 'Vy is short, but her hair is long.', 'Vy thấp, nhưng tóc bạn ấy dài.'),
    shy: V('shy', '/ʃaɪ/', 'nhút nhát', 'Vy is shy. She never talks in class.', 'Vy nhút nhát. Bạn ấy không bao giờ nói trong lớp.'),
    kind: V('kind', '/kaɪnd/', 'tốt bụng', 'Dung is kind to everybody.', 'Anh Dũng tốt bụng với mọi người.'),
    confident: V('confident', '/ˈkɒnfɪdənt/', 'tự tin', 'Phong is always very confident.', 'Phong lúc nào cũng rất tự tin.'),
    glasses: V('glasses', '/ˈɡlɑːsɪz/', 'kính đeo mắt', 'Nam wears glasses.', 'Nam đeo kính.'),
    wig: V('wig', '/wɪɡ/', 'tóc giả', 'The long black hair is a wig!', 'Mái tóc dài đen là tóc giả!', ['wigs']),
    receipt: V('receipt', '/rɪˈsiːt/', 'hoá đơn', 'There is no name on the receipt.', 'Trên hoá đơn không có tên.', ['receipts']),
  };

  const L = (title, body, examples, quick) => ({ title, body, examples, quick });
  const Q = (id, q, opts, extra) => Object.assign({ id, type: 'mcq', q, opts: opts.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] })) }, extra);
  C.lessons = {
    looks: L('Tả ngoại hình: be, have, wear', [
      'Muốn hỏi ai đó trông thế nào: What does she look like? — She is tall.',
      'be + tính từ (cao, thấp…): She is tall. · He is short.',
      'have / has + mái tóc: She has long black hair. · He has short hair. (he, she → has)',
      'Tính từ đứng TRƯỚC danh từ, ngược với tiếng Việt: long black hair = tóc dài màu đen.',
      'Đồ đang mặc, đang đeo: She is wearing a red cap. · He isn’t wearing glasses.',
      '“hair” chỉ cả mái tóc, không thêm s. “hairs” là khi đếm từng sợi: three long hairs = ba sợi tóc dài.',
    ], [['She is tall.', 'Cô ấy cao.'], ['She has long black hair.', 'Cô ấy có mái tóc dài màu đen.'], ['He has short hair.', 'Anh ấy có mái tóc ngắn.'], ['What does she look like?', 'Cô ấy trông như thế nào?']],
    Q('td_q_looks', 'Muốn nói “Cô ấy có mái tóc dài”, câu nào đúng?', [
      ['She has long hair.', 1],
      ['She is long hair.', 'Có mái tóc thì dùng “has”: She has long hair. “is” đi với tính từ như tall, short.'],
      ['She have long hair.', '“She” (cô ấy) đi với “has”, không phải “have”.'],
    ], { words: ['long_hair'] })),
    cont: L('Hiện tại tiếp diễn: am / is / are + V-ing', [
      'Dùng cho việc ĐANG xảy ra lúc nói: She is wearing a red cap. (Cô ấy đang đội mũ đỏ.)',
      'Cách tạo: I am · he / she / it is · you / we / they are + động từ thêm -ing.',
      'Thêm -ing: wear → wearing, buy → buying · take → taking (bỏ e) · run → running, sit → sitting (gấp đôi chữ cuối).',
      'Phủ định: She isn’t wearing glasses. · Câu hỏi: Is he running? — Yes, he is. / No, he isn’t.',
      'Còn dùng cho kế hoạch sắp tới, đã hẹn trước: He is coming back at twelve o’clock.',
    ], [['She is wearing a yellow T-shirt.', 'Cô ấy đang mặc áo phông vàng.'], ['The girl is running to the gate.', 'Cô gái đang chạy ra cổng.'], ['Vy isn’t wearing a cap.', 'Vy không đội mũ lưỡi trai.'], ['He is coming back at twelve o’clock.', 'Cậu ấy sẽ quay lại lúc 12 giờ.']],
    Q('td_q_cont', 'Bây giờ Phong đang chạy. Chọn câu đúng.', [
      ['Phong is running.', 1],
      ['Phong running.', 'Thiếu “is”. Hiện tại tiếp diễn cần am / is / are + V-ing: Phong is running.'],
      ['Phong is run.', 'Sau “is” phải là động từ thêm -ing: running (run → running, gấp đôi chữ n).'],
    ])),
    character: L('Tả tính cách', [
      'Ngoại hình là trông thế nào (tall, long hair). Tính cách là con người ra sao.',
      'kind = tốt bụng · shy = nhút nhát · confident = tự tin · funny = vui tính · clever = thông minh · creative = sáng tạo',
      'Cách nói: He is kind. · She is very shy.',
      'Hỏi tính cách: What is he like? — He is kind. (Khác với What does he look like? — hỏi ngoại hình.)',
    ], [['Dung is kind.', 'Anh Dũng tốt bụng.'], ['Vy is very shy.', 'Vy rất nhút nhát.'], ['Phong is confident.', 'Phong tự tin.'], ['What is Phong like?', 'Phong là người thế nào?']],
    Q('td_q_char', 'Vy rất ít nói, gặp người lạ là đỏ mặt. Vy là người thế nào?', [
      ['Vy is shy.', 1],
      ['Vy is confident.', '“confident” là tự tin, nói năng mạnh dạn. Vy ít nói, hay đỏ mặt: Vy “shy” (nhút nhát).'],
      ['Vy is funny.', '“funny” là vui tính, hay pha trò. Vy ít nói, hay đỏ mặt: Vy “shy”.'],
    ], { words: ['shy'] })),
  };

  // ---- this case's part of the long story (cases/mua-1.js) -------------------------------------------
  C.crane = { n: 2, word: 'THE' };
  C.notes = [
    { id: 'td_crane2', thread: 'cranes', text: 'Con hạc giấy thứ hai: trên kệ phần thưởng của gian ném lon ở khu vui chơi, giữa những con gấu bông nhỏ. Giấy trắng, chữ THE in hoa bằng mực xanh. Lúc ấy ở gần đó có: Vy (6B, ngồi gấp giấy ở ghế đá ngay cạnh), Phong, Nam (đi chơi cùng lớp), và chị Thu Hà đến rất nhanh. SAVE THE… là gì?' },
    { id: 'td_tuan', thread: 'cranes', text: 'Hôm ấy anh Tuấn không đi khu vui chơi: anh phụ tiệm bánh cả ngày (Lan kể). Vậy anh Tuấn không thể đặt con hạc THE.' },
    { id: 'td_vy', thread: 'cranes', text: 'Vy, lớp 6B, bạn cùng lớp Phong: tóc dài, nhỏ người, rất ít nói, rất thích gấp giấy. Bà Thoa kể Vy ngồi ở ghế đá cạnh gian ném lon cả buổi sáng. Vy không lấy con gấu, nhưng bạn ấy về lúc nào không ai để ý.' },
    { id: 'td_thuha', thread: 'thuha', text: 'Anh Dũng bị xô ngã lúc 10:15. Mới 10:30 chị Thu Hà đã có mặt, máy ảnh trên tay, nói là “đến viết bài”. Sao chị biết tin nhanh thế? Chị còn đứng nhìn và chụp con hạc giấy rất lâu.' },
    { id: 'td_phong', thread: 'phong', text: 'Vụ gấu bông: Phong đoán sai hai lần (Vy, rồi chị Chi), nhưng chính Phong tìm ra cái áo vàng trong thùng rác. Cuối vụ Phong nói: “Cậu giỏi đấy. Giỏi thật sự.” Có khi Phong sẽ thành bạn?' },
    { id: 'td_bakery', thread: 'bakery', text: 'Lan kể dạo này tiệm bánh vắng khách. Lan mang bánh mì nhà mình tặng bé Ngân, em gái anh Đạt.' },
  ];
  C.links = [['cranes', 'thuha'], ['phong', 'cranes']];
  C.news = {
    no: 2, by: 'Thu Ha', picture: 'td_photo',
    headline: 'The Girl in the Red Cap Is a Boy!', headlineVi: '“Cô gái đội mũ đỏ” là… một cậu con trai!',
    lines: [
      ['Saturday is a busy day at the fun park.', 'Thứ Bảy là ngày đông vui ở khu vui chơi.'],
      ['A “girl” with long hair and a red cap takes the big teddy bear from a game stall.', 'Một “cô gái” tóc dài, đội mũ đỏ lấy con gấu bông to ở một gian trò chơi.'],
      ['She pushes Dung, and he falls. Dung is OK now.', '“Cô” xô anh Dũng ngã. Giờ anh Dũng đã ổn.'],
      ['But the “girl” is a fifteen-year-old boy in a long wig! His big blue trainers tell the truth.', 'Nhưng “cô gái” là một cậu con trai mười lăm tuổi đội tóc giả dài! Đôi giày thể thao to màu xanh đã nói lên sự thật.'],
      ['The boy is very sorry, and Dung is very kind: the boy’s little sister has a new teddy bear.', 'Cậu bé rất hối hận, còn anh Dũng thì rất tốt bụng: em gái của cậu có một con gấu bông mới.'],
    ],
    next: 'Số sau: Chuyện lạ ở một nhà hàng gần phố Bạch Đằng. Và một câu hỏi lớn: ai gấp những con hạc giấy SAVE… THE…?',
  };

  // Words of this case on top of the shared dictionary.
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
fun=vui (fun park = khu vui chơi)
park=công viên, khu vui chơi
carousel=đu quay ngựa gỗ
kiosk=quầy nhỏ, ki-ốt
ice=băng, đá (ice cream = kem)
cream=kem (ice cream = kem)
balloon=quả bóng bay
balloons=bóng bay (số nhiều)
sell=bán
throw=ném
cans=lon (số nhiều)
counter=quầy
shelf=cái kệ, cái giá
hairs=những sợi tóc
shiny=bóng loáng
hard=cứng
real=thật
hold=cầm, nắm
arm=cánh tay
fall=ngã
falls=ngã
difficult=khó
luck=sự may mắn
balls=quả bóng (số nhiều)
down=xuống, đổ xuống
bench=ghế dài, ghế đá
folding=đang gấp
past=qua (runs past me = chạy vụt qua em)
catch=bắt kịp, bắt được
runner=người chạy
ill=ốm
sister=chị gái, em gái
thief=kẻ trộm
uniform=đồng phục
leave=rời đi, rời khỏi
giving=đang đưa
bin=thùng rác
rent=thuê
rents=thuê
costume=đồ hoá trang
costumes=đồ hoá trang
princess=công chúa
dresses=váy (số nhiều)
superhero=siêu nhân
clothes=quần áo
waiting=đang đợi
lines=sọc, đường kẻ
race=cuộc đua
hurt=đau, làm đau
understand=hiểu
teach=dạy
story=câu chuyện; bài báo
reporter=phóng viên
hears=nghe thấy
news=tin tức
clever=thông minh
strange=lạ
team=đội
together=cùng nhau
customers=khách hàng
busy=bận rộn; đông vui
truth=sự thật
wrong=sai
well=khoẻ (when she’s well = khi em ấy khoẻ)
dong=đồng (tiền Việt Nam)
only=chỉ
moment=khoảnh khắc (for a moment = một lúc)
closes=nhắm (mắt), đóng
opens=mở
stop=dừng lại
someone=ai đó
person=người
thousand=nghìn
ouch=ui da, ối (khi bị đau)
crane=con hạc
quiet=ít nói, yên lặng
size=cỡ
bag=cái túi
holding=đang cầm
aren't=không là, không phải (are not)
we're=chúng ta là, chúng mình là (we are)
you're=bạn là, cháu là, em là (you are)
after=sau, theo sau (run after = đuổi theo)
another=một… khác, thêm một
bear=con gấu
bears=những con gấu
behind=đằng sau
between=ở giữa
bread=bánh mì
call=gọi
children=các cháu, trẻ em
eyes=đôi mắt
feet=bàn chân (số nhiều của foot)
fifteen=mười lăm
funny=vui tính, buồn cười
game=trò chơi
hand=bàn tay
happening=đang xảy ra (What’s happening? = Có chuyện gì thế?)
how=thế nào, làm sao
just=chỉ
little=nhỏ, bé (little sister = em gái)
love=yêu, rất thích
man=người đàn ông
minutes=phút
poor=tội nghiệp
remember=nhớ
run=chạy
running=đang chạy
runs=chạy
saturday=thứ Bảy
t=T (T-shirt = áo phông)
shirt=áo (T-shirt = áo phông)
shirts=áo (T-shirts = những cái áo phông)
six=sáu
slowly=chậm, chậm chạp
sure=chắc chắn
ten=mười
twelve=mười hai
wait=đợi, khoan đã
worry=lo lắng
yellow=màu vàng
other=khác (other people’s things = đồ của người khác)
sign=tấm biển
`));
})();
