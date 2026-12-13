// Case "Footprints in the Rice Flour" — a short case (about 30 minutes) for Global Success 6, Unit 6: Our Tet holiday.
// Tet customs (banh chung, lucky money, peach and apricot flowers, visiting relatives, the first-footer),
// should / shouldn't, some / any. No past tense: what happened before is told in Vietnamese, or in the present
// simple like a story. Script: docs/kich-ban/tet.md.
// Two days before Tet, at the old market at the end of Bach Dang Street, a box falls from a high shelf onto Mrs. Nam,
// the banh chung seller: she faints for a moment and sprains her wrist (she is fine soon). Her bag of lucky money
// for her grandchildren is gone. The trick: the "hero" who runs for help is the culprit. Luc, her new helper, says a
// man in a black cap runs out of the back door and he runs after him; but in the spilled rice flour there is only
// ONE line of footprints, Thu Ha's photo at 9:40 shows nobody at the front of the stall, and Luc's zigzag trainers
// are wet on a sunny day, with flour in the lines. Luc says Khang pays him to make trouble at the stalls that
// don't want to move.
// World data here; the story is in story.js, the pictures, the furniture and the rooms' own looks in art.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.tet = {
    id: 'tet',
    title: 'Footprints in the Rice Flour',
    titleVi: 'Dấu chân trong bột',
    grade: 6, unit: 6, order: 6, size: 'short', place: 'market', minutes: 30, cover: 'tt_flour',
    after: ['stone'],
    focus: 'Phong tục Tết: bánh chưng, tiền lì xì, hoa đào / hoa mai, thăm họ hàng, xông đất · should / shouldn’t: You shouldn’t sweep the floor at Tet · some / any: There aren’t any footprints',
    blurb: 'Hai ngày trước Tết, chợ cũ cuối phố Bạch Đằng đông nghịt người. Một thùng hàng rơi trúng bà Năm bán bánh chưng, túi tiền lì xì bà để dành cho các cháu biến mất. Trên lớp bột gạo chỉ có một hàng dấu chân. Tai nạn, hay có người cố ý?',
    start: { room: 'tt_lane', x: 10, y: 5.6 },
    culprit: 'luc',
    names: ['Nam', 'Luc', 'Xuan', 'Khoa', 'Tho', 'Lan', 'Phong', 'Hanh', 'Thu', 'Ha', 'Vy', 'Long', 'Khang', 'Tu', 'Quach', 'Phat', 'Bach', 'Dang',
      'Hai', 'Duong', 'Tet', 'PHUC', 'Mr', 'Mrs', 'SAVE', 'THE', 'OLD', 'SHOPS', 'ON', 'HANH'],
    ranks: [
      { min: 0, title: 'Thám tử tập sự' },
      { min: 180, title: 'Thám tử nhí' },
      { min: 250, title: 'Thám tử tài ba' },
      { min: 290, title: 'Thám tử lừng danh' },
    ],
  };

  // Three people only this case has.
  const LOOK = TT.cast.looks;
  LOOK.baxuan = LOOK.baxuan || { sex: 'f', skin: '#efc39b', hair: '#2a1e18', style: 'bun', shirt: '#7a3e8f', pants: '#2f2a35', adult: true, apron: '#f2d27a' };
  LOOK.khoa = LOOK.khoa || { sex: 'm', skin: '#e6b78c', hair: '#1a1411', style: 'short', shirt: '#3b6fc4', pants: '#2b2f38', tall: true };
  LOOK.ongtho = LOOK.ongtho || { sex: 'm', skin: '#e0b088', hair: '#ececee', style: 'short', shirt: '#24262e', pants: '#24262e', adult: true, moustache: true };

  C.people = {
    lan: { name: 'Lan', role: 'Lớp 6A, bạn cùng lớp', about: 'Ra chợ phụ sạp bánh của bà. Lan buồn vì Tết mà tiệm bánh vắng khách, bố Lan tính chuyện bán tiệm.', look: LOOK.lan },
    phong: { name: 'Phong', role: 'Lớp 6B, “thám tử” hàng xóm', about: 'Nhanh nhảu, tự tin, mê bánh chưng. Đoán rất nhanh, nhưng chưa chắc đã đúng.', look: LOOK.phong },
    hanh: { name: 'Grandma Hanh', role: 'Bà nội của Lan', about: 'Dựng một sạp bánh nhỏ ở chợ Tết. Năm nào cũng đặt mười cái bánh chưng của bà Năm.', look: LOOK.hanh },
    banam: { name: 'Mrs. Nam', role: 'Bà bán bánh chưng ở chợ cũ', about: 'Hơn 70 tuổi, giọng sang sảng, hay đùa. Nhà bà bán bánh chưng ở chợ này bốn mươi năm và không chịu dọn sạp đi. Bị thùng hàng rơi trúng, ngất một lúc, bong gân cổ tay. Bà đã tỉnh, cổ tay được băng lại, không sao cả.', look: LOOK.banam },
    luc: { name: 'Luc', role: 'Người phụ bán hàng của bà Năm, 17 tuổi', suspect: true, about: 'Cao, tóc dựng, áo phông xanh lá, đi giày thể thao trắng to. Mới đến xin việc một tuần trước Tết. Nói nhanh, nhiệt tình lắm. Là người chạy đi kêu cứu.', look: LOOK.luc },
    baxuan: { name: 'Mrs. Xuan', role: 'Bà bán mứt Tết ở sạp bên cạnh', suspect: true, about: 'Nói to, hay để ý chuyện người khác. Ngày nào cũng cãi nhau với bà Năm vì sạp bà Năm to hơn. Đi guốc gỗ, cầm một cái kéo nhỏ buộc ruy băng đỏ.', look: LOOK.baxuan },
    khoa: { name: 'Khoa', role: 'Cháu nội bà Năm, 16 tuổi', suspect: true, about: 'Cao, áo khoác xanh dương, đi giày thể thao to. Sáng nay xin bà tiền lì xì sớm để mua đàn ghi-ta, bị bà mắng.', look: LOOK.khoa },
    ongtho: { name: 'Mr. Tho', role: 'Ông đồ viết chữ ở chợ Tết', about: 'Râu tóc bạc phơ, mặc áo dài the đen, nói chậm rãi, hiền hậu. Năm nay ông là người xông đất nhà Lan.', look: LOOK.ongtho },
    thuha: { name: 'Thu Ha', role: 'Phóng viên trẻ', about: 'Đang viết bài về chợ Tết, lúc nào cũng cầm máy ảnh.', look: LOOK.thuha },
    vy: { name: 'Vy', role: 'Lớp 6B', about: 'Đi chợ hoa cùng bố mẹ. Rất ít nói, nhưng để ý mọi thứ.', look: LOOK.vy },
    long: { name: 'Mr. Long', role: 'Bác bảo vệ trường', about: 'Tình cờ đi chợ Tết. Bác từng là công an.', look: LOOK.long },
  };
  C.playerLooks = TT.cast.detectives;

  // What people say that the detective writes down. The times with ":" are found by the timeline (TT.state.timedNotes).
  C.statements = {
    luc_front: { who: 'luc', en: 'At 9:40 I’m at the front of the stall. I’m selling banh chung.', vi: 'Lúc 9 giờ 40 anh đang ở trước sạp, đang bán bánh chưng.' },
    luc_chase: { who: 'luc', en: 'A man in a black cap runs out of the back door with the money bag. I run after him, but I can’t catch him.', vi: 'Một người đàn ông đội mũ đen chạy ra cửa sau, cầm theo túi tiền. Anh đuổi theo nhưng không kịp.' },
    nam_time: { who: 'banam', en: 'Luc and I open the stall at 9:00. At 9:40 I come to the back for a box of banh chung.', vi: 'Bà với Lực mở sạp lúc 9 giờ. 9 giờ 40 bà vào phía sau lấy một thùng bánh chưng.' },
    khoa_money: { who: 'khoa', en: 'At 9:20 I ask Grandma for my lucky money. She says no.', vi: 'Lúc 9 giờ 20 anh xin bà tiền lì xì. Bà bảo không.' },
    xuan_luc: { who: 'baxuan', en: 'At 9:40 there are a lot of customers at my stall. At 9:45 Luc runs into the lane from the flower market and shouts: Help!', vi: 'Lúc 9 giờ 40 sạp bà rất đông khách. 9 giờ 45 Lực từ phía chợ hoa chạy vào dãy hàng, hét: Cứu với!' },
    vy_wet: { who: 'vy', en: 'At about 9:45 a tall boy runs past the peach trees to the lane. His shoes are wet.', vi: 'Khoảng 9 giờ 45 có một anh cao chạy qua hàng đào về phía dãy hàng. Giày anh ấy ướt.' },
    thuha_boom: { who: 'thuha', en: 'At 9:40 there isn’t anybody at the stall. I take a photo. Then, BOOM! A big noise from the back.', vi: 'Lúc 9 giờ 40 ở sạp không có ai. Chị chụp một tấm ảnh. Rồi ẦM! Một tiếng động lớn từ phía sau.' },
    tho_khoa: { who: 'ongtho', en: 'Khoa sits here with me from 9:30 to 10:00. I write PHUC for his grandma.', vi: 'Khoa ngồi đây với ông từ 9 giờ 30 tới 10 giờ. Ông viết chữ PHÚC cho bà nội nó.' },
  };

  // Rooms are 20 x 9 tiles with a wall all round (see cases/trophy/data.js for the shapes). Every room uses a floor
  // and a wall or surrounding that this case brings itself (art.js), so no other place looks the same.
  // The four rooms make one loop, the way the culprit runs: the lane -> behind the stall -> the back alley ->
  // the flower market -> the lane.
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    tt_lane: {
      name: 'Tet Market Lane', nameVi: 'Dãy hàng chợ Tết', floor: 'tet_bricks', wall: '#c9b48a', outdoor: true, around: 'tet_market',
      doors: [
        { x: 13, y: 0, to: 'tt_back', tx: 10, ty: 7, label: 'Behind the stall' },
        { x: 19, y: 4, to: 'tt_flowers', tx: 1, ty: 4, label: 'Flower market' },
      ],
      props: [
        P('tet_bakerystall', 3.8, 1.9, 3.6, 1.2), P('tet_mutstall', 16.4, 1.9, 3.6, 1.2), P('tet_calligraphy', 4.2, 6.6, 2.8, 0.9),
        P('bench', 15.0, 6.9, 2.4, 0.7), P('tet_kumquat', 18.3, 6.8, 1.0, 0.9),
      ],
    },
    tt_back: {
      name: 'Behind the Stall', nameVi: 'Phía sau sạp bánh chưng', floor: 'tet_planks', wall: '#3f6ea8', wallStyle: 'tet_tarp',
      doors: [
        { x: 10, y: 8, to: 'tt_lane', tx: 13, ty: 1, label: 'Stall front' },
        { x: 19, y: 3, to: 'tt_alley', tx: 1, ty: 3, label: 'Back alley' },
      ],
      props: [
        P('tet_wraptable', 5.4, 2.0, 3.4, 1.1), P('stool', 7.8, 5.3, 0.7, 0.7), P('tet_leaves', 2.2, 6.6, 1.8, 1.0),
        P('tet_box', 2.0, 1.7, 1.0, 0.9), P('tet_box', 11.2, 1.7, 1.0, 0.9),
      ],
    },
    tt_alley: {
      name: 'Back Alley', nameVi: 'Ngõ sau chợ', floor: 'tet_cement', wall: '#9aa0a6', outdoor: true, around: 'tet_backyard',
      doors: [
        { x: 0, y: 3, to: 'tt_back', tx: 18, ty: 3, label: 'Behind the stall' },
        { x: 19, y: 4, to: 'tt_flowers', tx: 10, ty: 1, label: 'Flower market' },
      ],
      props: [
        P('tet_trail', 10, 3.6, 18, 4, { flat: true }), P('tet_leaves', 4.0, 1.6, 1.8, 1.0), P('tet_pot', 14.2, 1.8, 2.2, 1.3),
        P('tet_box', 2.0, 6.8, 1.0, 0.9), P('tet_box', 17.4, 6.8, 1.2, 0.9),
      ],
    },
    tt_flowers: {
      name: 'Flower Market', nameVi: 'Chợ hoa', floor: 'tet_petals', wall: '#b9c7a0', outdoor: true, around: 'tet_garden',
      doors: [
        { x: 0, y: 4, to: 'tt_lane', tx: 18, ty: 4, label: 'Market lane' },
        { x: 10, y: 0, to: 'tt_alley', tx: 18, ty: 4, label: 'Back alley' },
      ],
      props: [
        P('tet_peach', 3.0, 1.8, 1.6, 1.2), P('tet_peach', 6.2, 1.8, 1.6, 1.2), P('tet_apricot', 14.0, 1.8, 1.6, 1.2), P('tet_apricot', 17.0, 1.8, 1.6, 1.2),
        P('tet_kumquat', 14.6, 5.2, 1.0, 0.9), P('tet_kumquat', 3.6, 6.8, 1.0, 0.9), P('tet_kumquat', 16.8, 6.8, 1.0, 0.9),
      ],
    },
  };

  // Clue ids start with tt_: clue pictures of all cases share one table.
  C.clues = {
    tt_watch: { en: 'Mrs. Nam’s watch', vi: 'đồng hồ của bà Năm', desc: 'Mrs. Nam’s old watch. The glass has a crack. It stops at 9:40, the time of the fall.', descVi: 'Chiếc đồng hồ cũ của bà Năm. Mặt kính bị nứt. Kim dừng ở 9:40, đúng lúc bà ngã.', where: 'Behind the Stall' },
    tt_rope: { en: 'the rope on the shelf', vi: 'sợi dây trên kệ hàng', desc: 'The rope for the boxes on the shelf. It is a new rope. The end is straight and clean: someone cuts it with scissors.', descVi: 'Sợi dây buộc thùng hàng trên kệ. Dây còn mới. Đầu dây thẳng và gọn: có người cắt nó bằng kéo.', where: 'Behind the Stall' },
    tt_flour: { en: 'footprints in the rice flour', vi: 'dấu chân trên bột gạo', desc: 'There is rice flour on the floor between the shelf and the back door. There is only one line of footprints in it, from the shelf to the back door. They are big shoes with zigzag lines. There aren’t any footprints near the front.', descVi: 'Có bột gạo trên sàn, giữa kệ hàng và cửa sau. Trên đó chỉ có một hàng dấu chân, đi từ chân kệ ra cửa sau. Đó là giày to, đế có đường răng cưa. Phía trước không có dấu chân nào.', where: 'Behind the Stall' },
    tt_crane: { en: 'paper crane', vi: 'con hạc giấy', desc: 'A white paper crane on the roof of the banh chung stall. There is a word on it in blue: ON.', descVi: 'Một con hạc giấy trắng trên mái lán sạp bánh chưng. Trên đó có một chữ viết bằng mực xanh: ON (trên).', where: 'Tet Market Lane' },
    tt_photo: { en: 'Thu Ha’s photo', vi: 'bức ảnh của chị Thu Hà', desc: 'Thu Ha’s photo, 9:40 a.m. Nobody is at the front of the banh chung stall. Mrs. Xuan is at her stall with a lot of customers. On the left, Khoa is sitting with Mr. Tho. There isn’t a paper crane on the roof.', descVi: 'Ảnh chị Thu Hà chụp lúc 9:40 sáng. Trước sạp bánh chưng không có ai. Bà Xuân đang ở sạp của mình với rất nhiều khách. Bên trái, anh Khoa đang ngồi với ông đồ Thọ. Trên mái lán chưa có con hạc giấy nào.', where: 'Flower Market' },
    tt_scissors: { en: 'the big scissors', vi: 'cái kéo to', desc: 'Mrs. Nam’s big scissors, with a green string. They are in the bucket under the tap in the back alley. There is some wet rice flour on them.', descVi: 'Cái kéo to của bà Năm, quai buộc sợi dây xanh lá. Nó nằm trong cái xô dưới vòi nước ở ngõ sau. Trên kéo còn dính bột gạo ướt.', where: 'Back Alley' },
    tt_shoes: { en: 'Luc’s trainers', vi: 'đôi giày thể thao của anh Lực', desc: 'Luc’s big white trainers have zigzag lines under them. They are wet on a sunny day. There is some white flour in the lines.', descVi: 'Đôi giày thể thao trắng to của anh Lực có đế răng cưa. Trời nắng mà giày ướt sũng. Trong các rãnh còn dính bột trắng.', where: 'Tet Market Lane' },
    tt_luc: { en: 'Luc’s words', vi: 'lời khai của Lực', desc: 'Khang pays me money. He says: make trouble for the shops that don’t want to go.', descVi: 'Anh Khang trả tiền để em gây chuyện ở các sạp không chịu dọn đi.', where: 'Behind the Stall' },
  };

  C.docs = {
    tt_tetlist: {
      title: 'GRANDMA HANH’S TET LIST', kind: 'notice',
      lines: [
        'Before Tet: clean the house.',
        'Decorate the house with peach flowers.',
        'Buy ten banh chung from Mrs. Nam.',
        'Give lucky money to the children.',
        'Visit our relatives on the first day.',
        'Our first-footer this year: Mr. Tho!',
        'Don’t sweep the floor on the first day of Tet.',
        'Don’t break things at Tet.',
      ],
      vi: ['DANH SÁCH VIỆC TẾT CỦA BÀ HẠNH', 'Trước Tết: dọn dẹp nhà cửa.', 'Trang trí nhà bằng hoa đào.', 'Mua mười cái bánh chưng của bà Năm.', 'Lì xì cho các cháu.', 'Mùng Một đi thăm họ hàng.', 'Người xông đất năm nay: ông Thọ!', 'Ngày mùng Một không quét nhà.', 'Tết thì đừng làm vỡ đồ.'],
    },
    tt_notice: {
      title: 'OLD MARKET — NOTICE', kind: 'notice',
      lines: [
        'To all the stalls in this lane:',
        'Quach Phat Company wants to build a shopping centre here.',
        'All the stalls should move to the new market before March.',
        'Please talk to us.',
        'Quach Phat Company',
      ],
      vi: ['CHỢ CŨ — THÔNG BÁO', 'Gửi tất cả các sạp trong dãy hàng này:', 'Công ty Quách Phát muốn xây một trung tâm thương mại ở đây.', 'Tất cả các sạp nên dọn sang chợ mới trước tháng Ba.', 'Xin hãy nói chuyện với chúng tôi.', 'Công ty Quách Phát'],
    },
    tt_robot: {
      title: 'ROBOT CLUB · 9:50 a.m.', kind: 'card',
      lines: [
        'Hi Lan! Here is our robot team.',
        'I’m at the robot club all morning.',
        'Our robot can dance!',
        '— Nam',
      ],
      vi: ['CÂU LẠC BỘ RÔ-BỐT · 9:50 sáng', 'Chào Lan! Đội rô-bốt của tớ đây.', 'Cả buổi sáng tớ ở câu lạc bộ rô-bốt.', 'Rô-bốt của bọn tớ biết nhảy đấy!', '— Nam'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    banh_chung: V('banh chung', '/ˌbɑːn ˈtʃʊŋ/', 'bánh chưng', 'We eat banh chung at Tet.', 'Tết nhà mình ăn bánh chưng.'),
    wrist: V('wrist', '/rɪst/', 'cổ tay', 'Mrs. Nam’s wrist hurts a little.', 'Cổ tay bà Năm hơi đau.', ['wrists']),
    accident: V('accident', '/ˈæksɪdənt/', 'tai nạn', 'Is it an accident?', 'Đó có phải là tai nạn không?', ['accidents']),
    on_purpose: V('on purpose', '/ɒn ˈpɜːpəs/', 'cố ý, cố tình', 'Someone cuts the rope on purpose.', 'Có người cố ý cắt sợi dây.'),
    helper: V('helper', '/ˈhelpə/', 'người phụ việc, người phụ bán hàng', 'Luc is Mrs. Nam’s helper.', 'Lực là người phụ bán hàng của bà Năm.', ['helpers']),
    lucky_money: V('lucky money', '/ˈlʌki ˌmʌni/', 'tiền lì xì, tiền mừng tuổi', 'Children get lucky money at Tet.', 'Trẻ em được nhận tiền lì xì dịp Tết.'),
    rope: V('rope', '/rəʊp/', 'dây thừng', 'The rope holds the boxes on the shelf.', 'Sợi dây giữ các thùng hàng trên kệ.', ['ropes']),
    scissors: V('scissors', '/ˈsɪzəz/', 'cái kéo', 'The scissors are in the bucket.', 'Cái kéo ở trong xô.'),
    rice_flour: V('rice flour', '/ˌraɪs ˈflaʊə/', 'bột gạo', 'There is some rice flour on the floor.', 'Có ít bột gạo trên sàn.'),
    footprint: V('footprint', '/ˈfʊtprɪnt/', 'dấu chân', 'There is only one line of footprints.', 'Chỉ có một hàng dấu chân.', ['footprints']),
    relative: V('relative', '/ˈrelətɪv/', 'họ hàng, người thân', 'At Tet, we visit our relatives.', 'Tết, nhà mình đi thăm họ hàng.', ['relatives']),
    decorate: V('decorate', '/ˈdekəreɪt/', 'trang trí', 'We decorate the house with peach flowers.', 'Nhà mình trang trí nhà bằng hoa đào.', ['decorates']),
    peach_flower: V('peach flower', '/ˈpiːtʃ ˌflaʊə/', 'hoa đào', 'Peach flowers are pink.', 'Hoa đào màu hồng.', ['peach flowers']),
    apricot_flower: V('apricot flower', '/ˈeɪprɪkɒt ˌflaʊə/', 'hoa mai', 'Apricot flowers are yellow.', 'Hoa mai màu vàng.', ['apricot flowers']),
    first_footer: V('first-footer', '/ˌfɜːst ˈfʊtə/', 'người xông đất (xông nhà)', 'Mr. Tho is our first-footer this year.', 'Năm nay ông Thọ là người xông đất nhà mình.', ['first-footers']),
    wish: V('wish', '/wɪʃ/', 'lời chúc', 'PHUC is a good wish for Tet.', 'PHÚC là một lời chúc tốt lành dịp Tết.', ['wishes']),
    tap: V('tap', '/tæp/', 'vòi nước', 'There is a tap in the back alley.', 'Có một vòi nước ở ngõ sau.', ['taps']),
    wet: V('wet', '/wet/', 'ướt', 'Luc’s shoes are wet.', 'Giày của Lực bị ướt.'),
    trouble: V('trouble', '/ˈtrʌbl/', 'chuyện rắc rối (make trouble = gây chuyện)', 'You shouldn’t make trouble.', 'Cháu không nên gây chuyện.'),
  };

  const L = (title, body, examples, quick) => ({ title, body, examples, quick });
  const Q = (id, q, opts, extra) => Object.assign({ id, type: 'mcq', q, opts: opts.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] })) }, extra);
  C.lessons = {
    should: L('Should / shouldn’t: nên / không nên', [
      'Dùng should để khuyên ai nên làm gì; shouldn’t (= should not) là không nên.',
      'Sau should / shouldn’t là động từ nguyên thể: không thêm s, không có “to”: She should wait. (không nói: She should waits / She should to wait.)',
      'Với mọi ngôi đều giống nhau: I / you / he / she / we / they should…',
      'Câu hỏi: Should I wait for Tet? — Yes, you should. / No, you shouldn’t.',
      'Dịp Tết hay nghe: You should visit your relatives. · You shouldn’t sweep the floor on the first day of Tet.',
      'Khác với must / mustn’t (Unit 5): must là bắt buộc phải làm, should chỉ là lời khuyên.',
    ], [['You should visit your relatives at Tet.', 'Tết con nên đi thăm họ hàng.'], ['You shouldn’t ask for lucky money.', 'Con không nên xin tiền lì xì.'], ['Children should say kind words at Tet.', 'Trẻ em nên nói lời hay dịp Tết.'], ['Should I wait for Tet? — Yes, you should.', 'Cháu có nên đợi đến Tết không? — Có, cháu nên đợi.']],
    Q('tt_q_should', 'Khuyên anh Khoa đợi đến Tết. Chọn câu đúng.', [['You should wait for Tet.', 1], ['You should to wait for Tet.', 'Sau “should” là động từ nguyên thể, không có “to”: should wait.'], ['You should waits for Tet.', 'Sau “should” động từ không thêm s, với ngôi nào cũng vậy: should wait.']], { words: ['lucky_money'] })),
    someany: L('Some / any', [
      'some = một vài, một ít. any = nào, chút nào (trong câu phủ định và câu hỏi).',
      'Câu khẳng định dùng some: There are some footprints. · There is some money in the bag.',
      'Câu phủ định dùng any: There aren’t any footprints near the front. · There isn’t any money in the bag now.',
      'Câu hỏi dùng any: Are there any footprints? · Is there any flour on his shoes?',
      'some / any đi với danh từ đếm được số nhiều (footprints, boxes) và danh từ không đếm được (money, flour, water).',
      'someone / somebody = ai đó · anybody = ai (câu phủ định, câu hỏi) · nobody = không ai: There isn’t anybody at the stall = Nobody is at the stall.',
    ], [['There are some boxes on the shelf.', 'Có vài thùng hàng trên kệ.'], ['There is some rice flour on the floor.', 'Có ít bột gạo trên sàn.'], ['There aren’t any footprints near the front.', 'Phía trước không có dấu chân nào.'], ['Is there any money in the bag?', 'Trong túi có tiền không?']],
    Q('tt_q_some', 'Trong cái xô dưới vòi nước có nước. Chọn câu đúng.', [['There is some water in the bucket.', 1], ['There is any water in the bucket.', 'Câu khẳng định dùng “some”. “any” chỉ dùng trong câu phủ định và câu hỏi.'], ['There are some water in the bucket.', '“water” không đếm được nên dùng “There is”, không dùng “There are”.']], { words: ['tap'] })),
    tet: L('Phong tục Tết', [
      'Tet là Tết Nguyên đán, ngày lễ lớn nhất trong năm của người Việt.',
      'banh chung: bánh chưng, gói bằng lá dong, nhân đậu xanh và thịt.',
      'lucky money: tiền lì xì, đựng trong phong bao đỏ (red envelopes); ông bà, bố mẹ mừng tuổi trẻ em.',
      'peach flowers (hoa đào, miền Bắc) · apricot flowers (hoa mai, miền Nam) · kumquat tree (cây quất).',
      'visit relatives: đi thăm họ hàng · first-footer: người xông đất, vị khách đầu tiên bước vào nhà ngày mùng Một.',
      'Nói về phong tục thì dùng hiện tại đơn: At Tet, people decorate their houses. · Children get lucky money.',
    ], [['At Tet, people make banh chung.', 'Tết đến, người ta gói bánh chưng.'], ['Children get lucky money in red envelopes.', 'Trẻ em được lì xì trong phong bao đỏ.'], ['We visit our relatives on the first day.', 'Ngày mùng Một nhà mình đi thăm họ hàng.'], ['A kind first-footer brings good luck.', 'Người xông đất hiền lành mang lại may mắn.']],
    Q('tt_q_tet', 'Hoa mai màu vàng, thường có ở miền Nam dịp Tết. Tiếng Anh gọi là gì?', [['apricot flowers', 1], ['peach flowers', 'Hoa đào (peach flowers) màu hồng, thường có ở miền Bắc. Hoa mai vàng là apricot flowers.'], ['kumquat trees', 'Cây quất (kumquat trees) có quả nhỏ màu cam, không phải hoa mai.']], { words: ['apricot_flower', 'peach_flower'] })),
  };

  // ---- this case's part of the long story (cases/mua-1.js) -------------------------------------------
  // Seeds for case 8 (docs/kich-ban/00-chung.md §4): the crane lies on the roof of the banh chung stall; Vy is at the
  // flower market with her family; Nam is at the robot club all morning (his photo of the robot team says 9:50).
  // Luc's words name Khang (clue tt_luc).
  C.crane = { n: 5, word: 'ON' };
  C.notes = [
    { id: 'tt_crane5', thread: 'cranes', text: 'Con hạc giấy thứ năm: chữ ON, nằm trên mái lán sạp bánh chưng của bà Năm ở chợ Tết. Giấy trắng, chữ in hoa mực xanh, như những con trước. Trong ảnh chị Thu Hà chụp lúc 9:40, trên mái chưa có hạc: con hạc được đặt lên sau đó, lúc mọi người chạy vào đỡ bà Năm. Lúc ấy ở chợ có Vy (đi chợ hoa cùng bố mẹ), chị Thu Hà, Phong. SAVE · THE · OLD · SHOPS · ON…' },
    { id: 'tt_nam', thread: 'cranes', text: 'Sáng hôm ấy Nam không đi chợ Tết: Nam ở câu lạc bộ rô-bốt cả buổi sáng. Nam gửi cho Lan ảnh cả đội rô-bốt, góc ảnh ghi 9:50, mà câu lạc bộ cách chợ cả cây số. Vậy Nam không thể đặt con hạc ON.' },
    { id: 'tt_vy', thread: 'cranes', text: 'Vy (6B) ở chợ hoa cùng bố mẹ, ngay cạnh ngõ sau và dãy hàng. Bố Vy mặc vest xám, nghe điện thoại suốt. Vy kể có một anh cao, giày ướt, chạy qua hàng đào khoảng 9:45. Vy rất ít nói, nhưng để ý mọi thứ.' },
    { id: 'tt_thuha', thread: 'thuha', text: 'Lúc 9:40 chị Thu Hà đứng ngay trước sạp bánh chưng, chụp ảnh rồi sang chợ hoa. Bức ảnh của chị giúp bắt được lời nói dối của Lực. Chị ngắm con hạc ON rất lâu và chụp lại nó.' },
    { id: 'tt_quach', thread: 'quach', text: 'Lời khai của Lực: “Anh Khang trả tiền để em gây chuyện ở các sạp không chịu dọn đi.” Thông báo của Công ty Quách Phát ở chợ cũ: các sạp “nên” dọn sang chợ mới trước tháng Ba để xây trung tâm thương mại. Lại là Khang (mũ đen, áo khoác tối) đứng sau.' },
    { id: 'tt_bakery', thread: 'bakery', text: 'Tết mà sạp bánh của bà Hạnh vắng khách: có tin đồn bánh nhà Lan bị hỏng. Lực thú nhận chính Khang bảo Lực đi nói bánh hỏng. Nhưng tin đồn đã lan khắp nơi, bố Lan tính chuyện bán tiệm. Chị Thu Hà hứa viết bài nói sự thật.' },
    { id: 'tt_phong', thread: 'phong', text: 'Vụ chợ Tết: Phong lại đoán vội (anh Khoa, bà Xuân, rồi “gã đội mũ đen”), nhưng chính Phong tìm ra cái kéo trong xô nước và cùng bạn xếp lại buổi sáng. Phong nói: “Mình cần một cái tên cho đội!”' },
    { id: 'tt_long', thread: 'long', text: 'Bác Long tình cờ đi chợ Tết, nghe chuyện liền dẫn Lực đi kể với công an về Khang. Bác nhắc: “Lại là Khang… Cẩn thận đấy.”' },
  ];
  C.links = [['quach', 'bakery'], ['quach', 'long']];
  C.news = {
    no: 5, by: 'Thu Ha', picture: 'tt_flour',
    headline: 'Footprints in the Rice Flour', headlineVi: 'Dấu chân trong bột gạo',
    lines: [
      ['It is two days before Tet, and the old market is very busy.', 'Hai ngày trước Tết, chợ cũ đông vui tấp nập.'],
      ['A box falls on Mrs. Nam, the banh chung seller. Her wrist hurts, but she is OK now.', 'Một thùng hàng rơi trúng bà Năm, người bán bánh chưng. Cổ tay bà bị đau, nhưng giờ bà đã ổn.'],
      ['Her lucky money for her grandchildren is not on its nail!', 'Túi tiền lì xì bà để dành cho các cháu không còn trên cái đinh!'],
      ['A young detective finds only one line of footprints in the rice flour, and a pair of wet shoes.', 'Một thám tử nhí chỉ tìm thấy một hàng dấu chân trên bột gạo, và một đôi giày ướt.'],
      ['The money is back with Mrs. Nam. And Hanh’s cakes are good, not bad. Please buy them!', 'Tiền đã về với bà Năm. Còn bánh của bà Hạnh thì ngon chứ không hỏng. Mọi người hãy mua nhé!'],
    ],
    next: 'Số sau: Rạp chiếu phim sắp chiếu bộ phim về phố cổ Hải Dương. Và một câu hỏi lớn: ai trả tiền cho Khang?',
  };

  // Words of this case on top of the shared dictionary.
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
market=chợ
old=cũ
lane=dãy hàng, ngõ
stall=sạp hàng
stalls=sạp hàng (số nhiều)
busy=đông, bận
seller=người bán
box=thùng, hộp
boxes=thùng, hộp (số nhiều)
falls=rơi, ngã
fall=cú ngã (the time of the fall = lúc ngã)
down=xuống
floor=sàn nhà
roof=mái
shelf=cái kệ
string=sợi dây
strings=sợi dây, lạt buộc (số nhiều)
nail=cái đinh
cut=cắt
cuts=cắt
straight=thẳng
end=đầu, cuối
new=mới
bites=cắn
line=hàng, đường kẻ
lines=hàng, đường kẻ (số nhiều)
zigzag=ngoằn ngoèo, răng cưa
shoes=giày
trainers=giày thể thao
front=phía trước
back=phía sau
curtain=tấm rèm
walks=đi bộ
over=qua, trên
noise=tiếng động
boom=ầm
catch=bắt kịp
fast=nhanh
cap=mũ lưỡi trai
black=màu đen
dark=tối màu
jacket=áo khoác
glass=mặt kính
crack=vết nứt
watch=đồng hồ đeo tay
stops=dừng
hurts=đau
little=một chút (a little = hơi)
strong=khoẻ
woman=người phụ nữ
envelopes=phong bao
red=màu đỏ
bag=túi
grandchildren=các cháu
grandparents=ông bà
guitar=đàn ghi-ta
ask=hỏi, xin
asks=hỏi, xin
calligraphy=thư pháp (calligraphy stall = chỗ ông đồ viết chữ)
word=chữ
happiness=hạnh phúc
means=có nghĩa là
sits=ngồi
sit=ngồi
writing=đang viết
write=viết
young=trẻ, nhỏ
sweep=quét
dust=bụi
luck=may mắn
ginger=gừng
coconut=dừa
sweets=mứt, kẹo
ribbons=ruy băng
argue=cãi nhau
bigger=to hơn
notice=thông báo
company=công ty
build=xây
shopping=mua sắm (shopping centre = trung tâm thương mại)
centre=trung tâm
move=dọn đi, chuyển đi
march=tháng Ba
breaks=vỡ, gãy
break=làm vỡ
missing=bị mất, không thấy
mud=bùn
wash=rửa
washes=rửa
off=khỏi, ra khỏi
bucket=cái xô
water=nước
alley=ngõ
raining=đang mưa
kumquat=cây quất
tree=cái cây
trees=cái cây (số nhiều)
branch=cành
pink=màu hồng
yellow=màu vàng
north=miền Bắc
south=miền Nam
love=thích, yêu
family=gia đình
photo=ảnh
photos=ảnh (số nhiều)
story=bài báo, câu chuyện
crane=con hạc
paper=giấy
blue=màu xanh dương; mực xanh
thief=kẻ trộm
police=công an
truth=sự thật
true=thật
everybody=mọi người
everywhere=khắp nơi
team=đội
name=tên
start=sự bắt đầu (a new start = bắt đầu lại)
promise=hứa
cakes=bánh ngọt
customer=khách hàng
customers=khách hàng (số nhiều)
gift=quà
brings=mang lại
pole=cây sào
lanterns=đèn lồng
robot=rô-bốt
club=câu lạc bộ
dance=nhảy
sending=đang gửi
sentence=câu
witness=nhân chứng
right=đúng
careful=cẩn thận
poor=tội nghiệp; nghèo
problem=vấn đề (no problem = không sao)
worry=lo
sunny=nắng
dry=khô
pair=đôi (a pair of scissors = cái kéo)
person=người
beautiful=đẹp
sorry=xin lỗi
happy=vui
lucky=may mắn
twenty=hai mươi
ten=mười
forty=bốn mươi
er=ờ
clean=sạch; dọn dẹp
aren't=không là, không ở (are not)
they're=họ là, chúng là (they are)
we're=chúng mình là, chúng mình đang (we are)
you're=bạn là, cháu là (you are)
hanh's=của bà Hạnh
after=sau; theo sau (run after = đuổi theo)
any=nào, chút nào (câu phủ định, câu hỏi)
behind=đằng sau
between=ở giữa
cake=cái bánh ngọt
call=gọi
card=tấm thiếp, danh thiếp
children=trẻ em, các cháu
cups=cái cốc (số nhiều)
eyes=đôi mắt
few=một vài (a few = vài)
flour=bột
flower=hoa (flower market = chợ hoa)
follow=đi theo
footer=(first-footer) người xông đất
get=nhận được
green=màu xanh lá
happens=xảy ra
hear=nghe (I hear = bác nghe nói)
holds=giữ
how=thế nào (how many = bao nhiêu)
kind=hiền, tốt bụng
later=sau đó, lát sau
left=bên trái
list=danh sách
make=làm (make trouble = gây chuyện)
man=người đàn ông
many=nhiều
mind=(never mind) không sao, đừng bận tâm
minutes=phút
money=tiền
nice=tốt, dễ thương
past=qua, ngang qua (run past = chạy ngang qua)
pays=trả tiền
peach=quả đào (peach trees = cây đào)
place=chỗ
restaurant=nhà hàng
run=chạy
selling=đang bán
sell=bán
sells=bán
shirt=áo sơ mi, áo phông
shouts=hét
sitting=đang ngồi
than=hơn (bigger than = to hơn)
tie=buộc
try=thử, ăn thử
up=lên (look up = nhìn lên)
visit=thăm
wait=đợi
waits=đợi
way=chiều, hướng (one way = một chiều)
saturday=thứ Bảy
`));
})();
