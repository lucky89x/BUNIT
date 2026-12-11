// Case "Footprints in the Rice Flour" — the story: who stands where, what they say, the challenges, the two chapters.
// Grammar up to Global Success 6, Unit 6 (should / shouldn't, some / any); no past tense. Script: docs/kich-ban/tet.md.
// Mrs. Nam faints for a moment and sprains her wrist; she is fine soon. Nobody else is hurt. No knives: only scissors.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.tet;

  // ---- short builders (the same as in the other cases) ----------------------------------------------
  const say = (who, en, vi) => ['say', who, en, vi];
  const nar = vi => ['nar', vi];
  const vocab = (...ids) => ['vocab', ...ids];
  const opts = list => list.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] }));
  const q = (id, question, list, extra) => Object.assign({ id, type: 'mcq', q: question, opts: opts(list) }, extra);
  const mcq = (id, question, list, extra) => ['ch', q(id, question, list, extra)];
  const order = (id, vi, answer, extra) => ['ch', Object.assign({ id, type: 'order', vi, answer }, extra)];
  const fill = (id, text, answer, options, why, extra) => ['ch', Object.assign({ id, type: 'fill', text, answer: [].concat(answer), opts: options, why }, extra)];
  const read = (id, doc, qs, extra) => ['ch', Object.assign({ id, type: 'read', doc, qs }, extra)];
  const write = (id, vi, model, accepted, extra) => ['ch', Object.assign({ id, type: 'write', vi, model, accepted }, extra)];

  // ---- opening -------------------------------------------------------------------------------------
  // The film before the case (js/core/opening.js): behind the stall, 9:40. Mrs. Nam comes for a box; someone
  // hides behind the shelf with a pair of scissors; snap, a box falls, the rice flour spills; the black figure
  // takes the red money bag from its nail and runs out of the back door, over the flour. No caption may contain
  // the culprit's name, not even inside a word: so "the red money bag", never "lucky money bag".
  C.opening = {
    room: 'tt_back', when: ['Saturday, 9:40 a.m.', 'Thứ Bảy, 9 giờ 40 sáng, hai ngày trước Tết'], light: 0.15,
    cast: {
      banam: { x: 10, y: 7.6, dir: 'up' },
      culprit: { x: 16.4, y: 2.2, dir: 'left', hidden: true },
    },
    items: {
      box: { prop: 'tet_box', x: 13.8, y: 1.7, w: 0.8, h: 0.6, lift: 1.0 },
      bag: { prop: 'tet_moneybag', x: 17.4, y: 1.2, w: 0.45, h: 0.5, lift: 0.9 },
      flour: { prop: 'tet_flour', x: 16.4, y: 3.4, w: 4.2, h: 1.6, hidden: true },
    },
    steps: [
      ['line', 'Two days before Tet. The old market is very busy.', 'Hai ngày trước Tết. Chợ cũ đông vui tấp nập.'],
      ['line', 'Mrs. Nam needs a box of banh chung from the back.', 'Bà Năm cần lấy một thùng bánh chưng ở phía sau.'],
      ['walk', 'banam', [[10, 5], [13.2, 2.9]], 1.4],
      ['face', 'banam', 'up'],
      ['sfx', 'tense'], ['show', 'culprit'],
      ['line', 'Someone is behind the shelf, with a pair of scissors…', 'Có ai đó nấp sau kệ hàng, tay cầm cái kéo…'],
      ['sfx', 'snap'],
      ['together', ['fall', 'box', 13.4, 2.8], ['sfx', 'thud'], ['shake', 0.6]],
      ['show', 'flour'],
      ['line', 'A box falls! Mrs. Nam falls down.', 'Một thùng hàng rơi xuống! Bà Năm ngã.'],
      ['walk', 'culprit', [[17.2, 1.7]], 2.0],
      ['take', 'culprit', 'bag'],
      ['line', 'The red money bag…', 'Cái túi tiền màu đỏ…'],
      ['walk', 'culprit', [[17.6, 3.3], [18.8, 3.3]], 2.6],
      ['hide', 'culprit'],
      ['line', 'Footprints in the white flour… only one way.', 'Dấu chân trên lớp bột trắng… chỉ đi một chiều.'],
      ['line', 'A few minutes later, Mrs. Nam opens her eyes. She is OK.', 'Vài phút sau, bà Năm mở mắt. Bà không sao.'],
      ['wait', 0.5], ['clear'],
    ],
  };

  C.intro = [
    nar('Thứ Bảy, hai ngày trước Tết. Chợ cũ cuối phố Bạch Đằng đông nghịt người đi sắm Tết. Bà Hạnh, bà nội Lan, dựng một sạp bánh nhỏ ở chợ. Bạn và Lan ra phụ bà, tiện thể lấy mười cái bánh chưng nhà Lan đặt ở sạp bà Năm, như năm nào cũng vậy.'),
    say('lan', 'Every year, my family buys ten banh chung from Mrs. Nam. Her banh chung are very good!', 'Năm nào nhà tớ cũng mua mười cái bánh chưng của bà Năm. Bánh của bà ngon lắm!'),
    vocab('banh_chung'),
    say('lan', 'Nam can’t come today. He’s at the robot club all morning.', 'Hôm nay Nam không đi được. Cả buổi sáng bạn ấy ở câu lạc bộ rô-bốt.'),
    say('phong', 'Hi, detective! Hi, Lan! I love the Tet market. And I love banh chung!', 'Chào thám tử! Chào Lan! Tớ mê chợ Tết lắm. Mà tớ mê cả bánh chưng nữa!'),
    nar('Đúng lúc ấy, một anh thanh niên cao, áo xanh lá, từ phía chợ hoa chạy vào dãy hàng, vừa chạy vừa hét.'),
    say('luc', 'Help! Help! Mrs. Nam is on the floor!', 'Cứu với! Cứu với! Bà Năm ngã rồi!'),
    nar('Mọi người chạy qua tấm rèm vào phía sau sạp bánh chưng. Bà Năm nằm trên sàn, mắt nhắm, bên cạnh là một thùng giấy bẹp dúm. Phía bên kia, sàn trắng xoá một lớp bột gạo. Một lúc sau, bà Năm từ từ mở mắt. Cô y tá của chợ chạy tới, băng cổ tay cho bà.'),
    say('banam', 'Oh… my wrist! I’m OK, children. I’m OK.', 'Ôi… cổ tay của bà! Bà không sao, các cháu ạ. Bà không sao.'),
    vocab('wrist'),
    nar('Bà Năm bị bong gân cổ tay, nhưng không sao cả. Bà đứng nghỉ cạnh chiếc ghế đẩu phía sau sạp. Còn anh thanh niên áo xanh đã quay ra đứng trước sạp, mặt vẫn còn tái mét.'),
    say('phong', 'An accident at the Tet market? Or… on purpose?', 'Tai nạn ở chợ Tết á? Hay là… có người cố ý?'),
    vocab('accident', 'on_purpose'),
    say('lan', 'Detective, that boy is Mrs. Nam’s new helper. Talk to him first. He’s in front of the stall.', 'Thám tử, anh kia là người phụ bán hàng mới của bà Năm. Cậu hỏi anh ấy trước đi. Anh ấy đang đứng trước sạp.'),
    vocab('helper'),
    ['flag', 'intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};

  // ===== Tet Market Lane ================================================================================
  T.tt_luc1 = {
    room: 'tt_lane', x: 8.0, y: 3.2, npc: 'luc', label: 'Anh Lực', when: ['ch=1'],
    beats: [
      { id: 'tt_luc_talk', when: ['ch=1'], steps: [
        nar('Anh Lực cao, tóc dựng đứng, mặc áo phông xanh lá, đi đôi giày thể thao trắng to. Anh nói rất nhanh, tay vẫn còn run.'),
        say('luc', 'I’m Luc. I’m Mrs. Nam’s helper. I’m new here. I’m helping her for Tet.', 'Anh là Lực. Anh phụ bán hàng cho bà Năm. Anh mới đến. Anh phụ bà dịp Tết.'),
        say('luc', 'At 9:40 I’m here, at the front of the stall. I’m selling banh chung. Then, BOOM! A big noise from the back!', 'Lúc 9 giờ 40 anh đang ở đây, trước sạp. Anh đang bán bánh chưng. Rồi ẦM! Một tiếng động lớn từ phía sau!'),
        ['stmt', 'luc_front'],
        say('luc', 'I run in. Mrs. Nam is on the floor. And a man runs out of the back door with her money bag! I run after him, but he’s very fast. I can’t catch him.', 'Anh chạy vào. Bà Năm nằm trên sàn. Rồi có một người đàn ông chạy ra cửa sau, cầm theo túi tiền của bà! Anh đuổi theo, nhưng hắn chạy nhanh quá. Anh không đuổi kịp.'),
        ['stmt', 'luc_chase'],
        order('tt_o_look', 'Hỏi anh Lực: “Người đàn ông đó trông như thế nào?”', 'What does the man look like?'),
        say('luc', 'He’s tall. He’s wearing a black cap and a dark jacket.', 'Hắn cao. Hắn đội mũ lưỡi trai đen và mặc áo khoác tối màu.'),
        mcq('tt_q_cap', 'Nghe anh Lực tả. Người đàn ông mặc gì?', [
          ['Mũ lưỡi trai đen và áo khoác tối màu.', 1],
          ['Mũ lưỡi trai đỏ và áo phông vàng.', 'Đó là “cô gái đội mũ đỏ” ở khu vui chơi! Anh Lực nói “a black cap” (mũ đen) và “a dark jacket” (áo khoác tối màu).'],
          ['Áo phông xanh lá và giày thể thao trắng.', 'Áo xanh lá, giày trắng là quần áo của chính anh Lực. Người đàn ông kia đội “a black cap” và mặc “a dark jacket”.'],
        ], { listen: 'He’s wearing a black cap and a dark jacket.', speaker: 'luc', words: ['helper'] }),
        say('phong', 'A black cap and a dark jacket? Like Khang! Khang from Mr. Tu’s restaurant!', 'Mũ đen, áo khoác tối màu? Giống Khang! Cái gã Khang ở nhà hàng bác Tư!'),
        nar('Bạn nhớ lại vụ cầu thang tối: Khang, người làm thuê cho Công ty Quách Phát, cũng đội mũ lưỡi trai đen, mặc áo khoác tối màu, và đã chạy thoát.'),
        say('me', 'Maybe. But let’s look at the back of the stall first.', 'Có thể. Nhưng mình xem phía sau sạp trước đã.'),
      ] },
    ],
    idle: [say('luc', 'Poor Mrs. Nam! That man is a bad man!', 'Tội nghiệp bà Năm! Gã đó là người xấu!')],
  };

  T.tt_stall = {
    room: 'tt_lane', x: 9.4, y: 2.0, prop: 'tet_chungstall', w: 4.4, h: 1.3, label: 'Sạp bánh chưng',
    beats: [
      { id: 'tt_stall_look', when: ['ch=1', 'beat:tt_nam_talk'], steps: [
        nar('Sạp bánh chưng của bà Năm: bánh xếp thành chồng cao, lá dong xanh mướt, lạt buộc màu đỏ. Trên cột sạp có một cái đinh, nhưng trên đinh chẳng treo gì cả.'),
        say('luc', 'That’s the nail for the big scissors. They have a green string. We cut the strings for the banh chung with them.', 'Đó là cái đinh treo cái kéo to. Quai kéo có buộc một sợi dây xanh lá. Bọn anh dùng kéo để cắt lạt buộc bánh chưng.'),
        say('luc', 'The scissors aren’t there? Er… maybe the man in the black cap takes them!', 'Cái kéo không có ở đó à? Ờ… có khi gã đội mũ đen lấy mất rồi!'),
        nar('Phong ngửa cổ nhìn lên mái lán. Trên nóc tấm bạt đỏ có một vật nhỏ màu trắng, gấp hình con chim.'),
        say('phong', 'Detective! Look up! There’s a paper crane on the roof!', 'Thám tử! Nhìn lên kìa! Có một con hạc giấy trên mái!'),
        mcq('tt_q_crane', 'Where is the paper crane?', [
          ['It’s on the roof of the banh chung stall.', 1],
          ['It’s in the money bag.', 'Túi tiền đã biến mất rồi. Phong nói “on the roof”: con hạc nằm trên mái lán sạp bánh chưng.'],
          ['It’s under the shelf.', 'Dưới kệ hàng chỉ có bột gạo. Phong nói “on the roof”: con hạc nằm trên mái lán sạp bánh chưng.'],
        ], { words: ['banh_chung'] }),
        say('baxuan', 'Wait, children. I have a long pole for my lanterns. Here!', 'Đợi đã, các cháu. Bà có cây sào dài để treo đèn lồng. Đây!'),
        nar('Bà bán mứt ở sạp bên cạnh khều nhẹ một cái. Con hạc giấy trắng rơi xuống tay bạn. Trên cánh hạc có một chữ in hoa viết bằng mực xanh.'),
        say('me', 'The word on it is ON.', 'Chữ trên cánh hạc là ON.'),
        ['clue', 'tt_crane'],
        say('lan', 'SAVE… THE… OLD… SHOPS… ON… It’s a sentence! Let’s tell Nam. Look, he’s sending a photo.', 'SAVE… THE… OLD… SHOPS… ON… Đó là một câu! Mình kể cho Nam đi. Nhìn này, Nam đang gửi ảnh tới.'),
        ['doc', 'tt_robot'],
        nar('Ảnh Nam gửi vào điện thoại của Lan: cả đội rô-bốt đứng quanh một con rô-bốt nhỏ, góc ảnh ghi 9:50. Cả buổi sáng nay Nam ở câu lạc bộ rô-bốt, cách chợ cả cây số.'),
      ] },
    ],
    idle: [nar('Sạp bánh chưng của bà Năm. Bánh xếp thành chồng cao, lá dong xanh mướt.')],
  };

  // The paper crane on top of the stall roof: too high to reach by hand. Mrs. Xuan's pole brings it down in
  // tt_stall_look; then it is in the notebook and goes from the roof.
  T.tt_cranething = {
    room: 'tt_lane', x: 11.95, y: 0.6, prop: 'tet_crane', w: 0.4, h: 0.4, label: 'Vật nhỏ trên mái lán', when: ['!clue:tt_crane'],
    idle: [nar('Trên nóc mái lán sạp bánh chưng có một vật nhỏ màu trắng, gấp hình con chim. Cao quá, bạn với không tới. Hãy xem kỹ sạp bánh chưng: biết đâu có ai giúp được.')],
  };

  T.tt_hanh = {
    room: 'tt_lane', x: 3.0, y: 3.1, npc: 'hanh', label: 'Bà Hạnh',
    beats: [
      { id: 'tt_hanh_talk', when: ['ch=1'], steps: [
        nar('Sạp bánh nhỏ của bà Hạnh treo tấm biển HANH’S BAKERY. Bánh mì, bánh bông lan xếp đầy khay. Người qua lại rất đông, nhưng chẳng mấy ai dừng lại.'),
        say('hanh', 'Hello, dear. Thank you for your help today.', 'Chào cháu. Cảm ơn cháu hôm nay ra phụ bà.'),
        say('hanh', 'At Tet, people visit their relatives. They should take a gift. But they don’t buy our cakes this year…', 'Tết đến, người ta đi thăm họ hàng. Đi thăm thì nên mang theo một món quà. Thế mà năm nay chẳng ai mua bánh của bà…'),
        vocab('relative'),
        say('lan', 'Some people say our cakes are bad. It isn’t true!', 'Có người đồn bánh nhà tớ bị hỏng. Không đúng sự thật!'),
        say('hanh', 'A customer tells me: a tall boy in a green shirt says it. Who is he? I don’t know.', 'Có một người khách bảo bà: một cậu con trai cao, áo xanh lá nói thế. Cậu ta là ai thì bà không biết.'),
        say('lan', 'Dad says maybe we should sell the shop…', 'Bố tớ bảo có khi nhà mình nên bán tiệm…'),
        nar('Lan cúi đầu. Bà Hạnh vỗ vai Lan, rồi đưa cho bạn một tờ giấy đỏ: danh sách việc nhà Lan cần làm dịp Tết.'),
        say('hanh', 'Never mind. Tet is coming! Here is my Tet list. Read it, detective.', 'Thôi, không sao. Tết sắp đến rồi! Đây là danh sách việc Tết của bà. Cháu đọc đi, thám tử.'),
        ['doc', 'tt_tetlist'],
        vocab('decorate', 'peach_flower', 'apricot_flower', 'first_footer'),
        ['lesson', 'tet'],
        read('tt_r_tet', 'tt_tetlist', [
          q('tt_r1', 'What should the family do before Tet?', [
            ['clean the house', 1],
            ['sweep the floor on the first day', 'Danh sách ghi “Don’t sweep the floor on the first day of Tet”: ngày mùng Một KHÔNG nên quét nhà. Trước Tết thì nên dọn nhà: clean the house.'],
            ['break some old cups', 'Danh sách ghi “Don’t break things at Tet”: Tết thì đừng làm vỡ đồ. Trước Tết thì nên dọn nhà: clean the house.'],
          ]),
          q('tt_r2', 'Who is the family’s first-footer this year?', [
            ['Mr. Tho', 1],
            ['Lan', 'Lan là người nhà, không phải khách đến xông đất. Danh sách ghi: “Our first-footer this year: Mr. Tho!”'],
            ['Mrs. Nam', 'Bà Năm là người bán bánh chưng cho nhà Lan. Người xông đất năm nay là ông đồ Thọ (Mr. Tho).'],
          ]),
          q('tt_r3', 'How many banh chung does the family buy?', [
            ['ten', 1],
            ['two', 'Danh sách ghi “Buy ten banh chung from Mrs. Nam”: mười cái.'],
            ['twenty', 'Danh sách ghi “ten”: mười cái, không phải hai mươi (twenty).'],
          ]),
        ], { words: ['banh_chung', 'decorate', 'relative', 'first_footer', 'peach_flower'] }),
        say('hanh', 'Mr. Tho is kind and happy. A kind first-footer brings good luck!', 'Ông Thọ hiền và vui tính. Người xông đất hiền lành thì mang lại may mắn!'),
      ] },
    ],
    idle: [say('hanh', 'Please try a cake, dear. They’re very good, I promise!', 'Cháu ăn thử một cái bánh đi. Ngon lắm, bà hứa đấy!')],
  };

  T.tt_lan = {
    room: 'tt_lane', x: 5.2, y: 3.1, npc: 'lan', label: 'Lan',
    idle: [say('lan', 'The flower market is on the right. The back of Mrs. Nam’s stall is behind that curtain.', 'Chợ hoa ở bên phải. Còn phía sau sạp bà Năm thì đi qua tấm rèm kia.')],
  };

  T.tt_xuan = {
    room: 'tt_lane', x: 16.4, y: 3.1, npc: 'baxuan', label: 'Bà Xuân bán mứt',
    beats: [
      // Phong jumps at the scissors, so the cut rope is seen first.
      { id: 'tt_xuan_talk', when: ['ch=1', 'clue:tt_rope'], steps: [
        nar('Sạp bên cạnh bán mứt Tết: mứt gừng, mứt dừa, mứt bí, xếp trong những hộp đỏ thắt nơ. Bà chủ sạp đi đôi guốc gỗ kêu lộc cộc, tay cầm một cái kéo nhỏ buộc dải ruy băng đỏ.'),
        say('baxuan', 'I’m Mrs. Xuan. Oh, poor Nam! We argue every day, you know. Her stall is bigger than my stall!', 'Bà là bà Xuân. Ôi, tội nghiệp bà Năm! Ngày nào bọn bà cũng cãi nhau đấy, biết không. Sạp của bà ấy to hơn sạp của bà!'),
        say('phong', 'Scissors! She has scissors! And she wants Mrs. Nam’s place! It’s her!', 'Kéo! Bà ấy cầm kéo! Lại còn muốn chỗ của bà Năm! Chính là bà ấy!'),
        say('baxuan', 'These? They’re my little scissors. I cut red ribbons for my boxes. Look!', 'Cái này á? Đây là cái kéo nhỏ của bà. Bà cắt ruy băng đỏ cho mấy hộp mứt. Nhìn này!'),
        mcq('tt_q_ribbon', 'Bà Xuân dùng cái kéo nhỏ của bà để làm gì?', [
          ['She cuts red ribbons for her boxes.', 1],
          ['She cuts the strings for banh chung.', 'Cắt lạt bánh chưng là việc của cái kéo to ở sạp bà Năm. Kéo nhỏ của bà Xuân dùng để cắt ruy băng đỏ (red ribbons).'],
          ['She cuts paper cranes.', 'Bà Xuân không nói gì về hạc giấy. Bà cắt ruy băng đỏ cho các hộp mứt.'],
        ], { words: ['scissors'] }),
        say('baxuan', 'And at Tet, I never sweep my floor on the first day. You shouldn’t sweep the floor at Tet. Your good luck goes out with the dust!', 'Mà Tết nhất, ngày mùng Một bà không bao giờ quét nhà. Tết thì không nên quét nhà. Quét là may mắn bay đi theo bụi đấy!'),
        order('tt_o_sweep', 'Xếp thành câu: “Tết thì không nên quét nhà.”', 'You shouldn’t sweep the floor at Tet.', { also: ['At Tet, you shouldn’t sweep the floor.'] }),
        say('baxuan', 'Every week something bad happens here: a table breaks, a bag goes missing… Some people want us to go. Look at this notice!', 'Tuần nào ở đây cũng có chuyện xui: hôm thì gãy cái bàn, hôm thì mất cái túi… Có người muốn bọn bà dọn đi. Cháu xem tờ thông báo này!'),
        ['doc', 'tt_notice'],
        say('baxuan', 'Nam says no. I say no too! This is our market.', 'Bà Năm nói không. Bà cũng nói không! Đây là chợ của bọn bà.'),
        say('baxuan', 'At 9:40 I’m very busy. There are a lot of customers at my stall. Then, at 9:45, Luc runs into the lane from the flower market. He shouts: Help!', 'Lúc 9 giờ 40 bà bận tối mắt. Sạp bà đông khách lắm. Rồi 9 giờ 45, thằng Lực từ phía chợ hoa chạy vào, hét: Cứu với!'),
        ['stmt', 'xuan_luc'],
        nar('Bạn nhìn đôi guốc gỗ của bà Xuân: đế guốc nhỏ, phẳng, kêu lộc cộc mỗi bước. Bạn ghi lại vào sổ tay.'),
      ] },
    ],
    idle: [say('baxuan', 'Ginger sweets! Coconut sweets! Good for Tet!', 'Mứt gừng đây! Mứt dừa đây! Ăn Tết ngon lắm!')],
  };

  T.tt_khoa = {
    room: 'tt_lane', x: 6.6, y: 6.5, npc: 'khoa', label: 'Anh Khoa',
    beats: [
      { id: 'tt_khoa_talk', when: ['ch=1', 'beat:tt_nam_talk'], steps: [
        nar('Một anh trai cao, mặc áo khoác xanh dương, đứng cạnh bàn ông đồ, tay cầm một cuộn giấy đỏ. Mặt anh hơi phụng phịu.'),
        say('khoa', 'I’m Khoa. Mrs. Nam is my grandma. Is she OK?', 'Anh là Khoa. Bà Năm là bà nội anh. Bà có sao không?'),
        say('me', 'She’s OK. But her lucky money bag isn’t there.', 'Bà không sao. Nhưng túi tiền lì xì của bà không còn nữa.'),
        say('khoa', 'Her lucky money? Oh no… At 9:20 I ask Grandma for my lucky money. I want a guitar. She says no.', 'Tiền lì xì của bà á? Ôi không… Lúc 9 giờ 20 anh xin bà tiền lì xì. Anh muốn mua một cây đàn ghi-ta. Bà bảo không.'),
        ['stmt', 'khoa_money'],
        say('khoa', 'At Tet, children get lucky money from their grandparents, in red envelopes. Not before Tet.', 'Tết đến, trẻ con được ông bà lì xì, trong những phong bao đỏ. Chứ không phải trước Tết.'),
        mcq('tt_q_khoa', 'Nghe anh Khoa. Dịp Tết, trẻ con nhận tiền lì xì từ ai?', [
          ['Từ ông bà, trong những phong bao đỏ.', 1],
          ['Từ người bán hàng ở chợ.', 'Khoa nói “from their grandparents”: từ ông bà.'],
          ['Từ bạn cùng lớp.', 'Khoa nói “from their grandparents”: từ ông bà, trong phong bao đỏ (red envelopes).'],
        ], { listen: 'At Tet, children get lucky money from their grandparents, in red envelopes.', speaker: 'khoa', words: ['lucky_money'] }),
        say('phong', 'Aha! He wants the money! And look, he’s tall, and he has big trainers!', 'A ha! Anh ấy muốn có tiền! Mà nhìn kìa, anh ấy cao, lại đi giày thể thao to nữa!'),
        say('khoa', 'Hey! Grandma says: you shouldn’t ask for lucky money before Tet. And she’s right.', 'Này! Bà anh bảo: không nên xin tiền lì xì trước Tết. Mà bà nói đúng.'),
        ['lesson', 'should'],
        fill('tt_f_should', 'Children ___ ask for lucky money before Tet.', ['shouldn’t', "shouldn't", 'should not'], ['shouldn’t', 'should', 'aren’t'],
          'Xin tiền lì xì trước Tết là không hay, nên dùng “shouldn’t” (không nên). “should” là nên. “aren’t” không đứng trước động từ “ask” được.', { words: ['lucky_money'] }),
        say('khoa', 'After that, I sit with Mr. Tho at the calligraphy stall. He’s writing a word for me.', 'Sau đó anh ngồi với ông đồ Thọ ở chỗ viết chữ. Ông đang viết chữ cho anh.'),
        nar('Bạn liếc xuống chân anh Khoa. Đôi giày thể thao to thật, nhưng đế giày có những vòng tròn nhỏ.'),
      ] },
    ],
    idle: [say('khoa', 'Grandma is strong. She always says: no problem!', 'Bà anh khoẻ lắm. Lúc nào bà cũng bảo: không sao!')],
  };

  T.tt_tho = {
    room: 'tt_lane', x: 2.0, y: 6.4, npc: 'ongtho', label: 'Ông đồ Thọ',
    beats: [
      { id: 'tt_tho_talk', when: ['ch>=2', 'beat:tt_khoa_talk'], steps: [
        nar('Ông đồ râu tóc bạc phơ, mặc áo dài the đen, đứng bên chiếc bàn thấp trải giấy đỏ. Ngọn bút lông trong tay ông đưa từng nét chậm rãi.'),
        say('ongtho', 'Good morning, young detective. At Tet, people ask me for a word. A word is a wish.', 'Chào cháu, thám tử nhỏ. Tết đến, người ta xin ông một chữ. Mỗi chữ là một lời chúc.'),
        vocab('wish'),
        say('ongtho', 'This word is PHUC. It means happiness. It’s a good wish for Tet.', 'Chữ này là PHÚC. Nghĩa là hạnh phúc. Đó là một lời chúc tốt lành dịp Tết.'),
        mcq('tt_q_phuc', 'Ông đồ nói: “A word is a wish.” Người ta xin chữ dịp Tết để làm gì?', [
          ['Để có một lời chúc tốt lành cho năm mới.', 1],
          ['Để học viết chữ cho nhanh.', 'Ông đồ nói mỗi chữ là một lời chúc (a wish), như chữ PHÚC là hạnh phúc.'],
          ['Để gói bánh chưng.', 'Gói bánh chưng thì dùng lá dong và lạt. Chữ ông đồ viết là lời chúc (a wish) cho năm mới.'],
        ], { words: ['wish'] }),
        say('me', 'Mr. Tho, the tall boy in the blue jacket… where is he at 9:40?', 'Ông ơi, anh con trai cao mặc áo khoác xanh dương… lúc 9 giờ 40 anh ấy ở đâu ạ?'),
        say('ongtho', 'Khoa? He sits here with me from 9:30 to 10:00. A big word takes a long time. He wants PHUC for his grandma. A good boy!', 'Khoa à? Nó ngồi đây với ông từ 9 giờ 30 tới 10 giờ. Một chữ to phải viết lâu lắm. Nó xin chữ PHÚC để tặng bà nội. Thằng bé ngoan lắm!'),
        ['stmt', 'tho_khoa'],
        say('phong', 'Oh. A word for his grandma… not her money. Sorry, Khoa.', 'Ơ. Xin chữ tặng bà… chứ đâu phải lấy tiền của bà. Xin lỗi anh Khoa.'),
        write('tt_w_khoa', 'Ghi vào sổ tay. Viết câu: “Khoa không phải là kẻ trộm.”', 'Khoa isn’t the thief.',
          ['{Khoa|He}{ is not| isn’t} {the|a} thief.', '{Khoa’s|He’s} not {the|a} thief.']),
      ] },
    ],
    idle: [say('ongtho', 'Happy New Year, young detective!', 'Chúc mừng năm mới, thám tử nhỏ!')],
  };

  T.tt_phong1 = {
    room: 'tt_lane', x: 12.2, y: 4.6, npc: 'phong', label: 'Phong', when: ['ch=1'],
    idle: [say('phong', 'I want to find the thief first. And then… some banh chung!', 'Tớ muốn tìm ra kẻ trộm trước. Rồi sau đó… ăn bánh chưng!')],
  };

  T.tt_luc2 = {
    room: 'tt_lane', x: 13.2, y: 6.6, npc: 'luc', label: 'Anh Lực', when: ['ch>=2'],
    beats: [
      { id: 'tt_luc_shoes', when: ['ch>=2', 'clue:tt_scissors', 'flag:front_lie', 'beat:tt_vy_talk'], steps: [
        nar('Anh Lực đứng cạnh chiếc ghế dài cuối dãy hàng. Trời nắng ráo, đất khô cong. Nhưng đôi giày thể thao trắng của anh thì ướt sũng.'),
        say('me', 'Your shoes are wet, Luc.', 'Giày của anh ướt nhẹp kìa, anh Lực.'),
        say('luc', 'Er… yes. I… I wash them. There’s some mud on them.', 'Ờ… ừ. Anh… anh rửa giày. Giày dính ít bùn.'),
        nar('Bạn nhìn đế giày của anh Lực: những đường răng cưa ngoằn ngoèo. Trong các rãnh vẫn còn dính mấy vệt trắng.'),
        mcq('tt_q_shoes', 'Nhìn đế giày của anh Lực. Câu nào đúng?', [
          ['They’re wet, and there’s some white flour in the zigzag lines.', 1],
          ['There’s some mud on them.', 'Trời nắng, đất khô, đâu có bùn. Thứ màu trắng trong rãnh đế giày là bột (flour), không phải bùn (mud).'],
          ['They’re dry and clean.', 'Giày đang ướt (wet), và trong các rãnh vẫn còn bột trắng.'],
        ], { art: 'tt_shoes', words: ['wet', 'rice_flour'] }),
        ['clue', 'tt_shoes'],
        say('phong', 'Zigzag lines! Like the footprints in the flour!', 'Đường răng cưa! Giống hệt dấu chân trên bột!'),
        say('luc', 'Flour? Yes! I run after the man, out of the back door. There’s flour on the floor. That’s all!', 'Bột á? Đúng rồi! Anh đuổi theo gã kia, chạy ra cửa sau. Trên sàn có bột. Thế thôi!'),
        ['ch', { id: 'tt_contra_chase', type: 'contra', q: 'Anh Lực nói anh đuổi theo một người đàn ông ra cửa sau. Chọn lời khai không đúng sự thật và chứng cứ bác bỏ nó.',
          stmts: ['luc_chase', 'xuan_luc', 'vy_wet', 'thuha_boom'], evid: ['tt_flour', 'tt_shoes', 'tt_photo', 'tt_scissors', 'tt_rope'],
          stmt: 'luc_chase', ev: ['tt_flour'],
          why: 'Nếu một người đàn ông chạy ra cửa sau rồi anh Lực đuổi theo, thì trên lớp bột phải có HAI hàng dấu chân. Nhưng trên bột chỉ có MỘT hàng, và đó là dấu giày đế răng cưa, giống hệt giày của anh Lực. Chẳng có người đàn ông nào cả!' }],
        say('luc', 'I… I…', 'Anh… anh…'),
        nar('Anh Lực cúi gằm mặt, hai tay bấu chặt vào đầu gối, không nói thêm được câu nào.'),
        ['flag', 'luc_lie'],
      ] },
    ],
    idle: [say('luc', 'Mrs. Nam is OK now. That’s good.', 'Bà Năm ổn rồi. May quá.')],
  };

  T.tt_phong2 = {
    room: 'tt_lane', x: 11.4, y: 5.6, npc: 'phong', label: 'Phong', when: ['ch>=2'],
    beats: [
      { id: 'tt_phong_time', when: ['ch>=2', 'flag:luc_lie'], steps: [
        say('phong', 'Wait, detective. Let’s put the morning in order. You and me!', 'Khoan đã, thám tử. Mình xếp lại buổi sáng theo thứ tự đi. Cậu với tớ!'),
        ['ch', { id: 'tt_time', type: 'timeline', items: [
          { t: '9:00', en: 'Mrs. Nam and Luc open the stall.' },
          { t: '9:20', en: 'Khoa asks his grandma for lucky money.' },
          { t: '9:40', en: 'A box falls on Mrs. Nam. Nobody is at the front of the stall.' },
          { t: '9:45', en: 'Luc runs into the lane from the flower market.' },
        ] }],
        say('phong', 'One line of footprints, wet shoes, nobody at the front… It’s all one person!', 'Một hàng dấu chân, đôi giày ướt, trước sạp không có ai… Tất cả chỉ là một người!'),
        say('me', 'Let’s call everybody, Phong.', 'Gọi mọi người lại đi, Phong.'),
        ['flag', 'timeline'],
      ] },
    ],
    idle: [say('phong', 'We’re a good team, you know. Maybe we need a team name!', 'Mình là một đội ăn ý đấy, biết không. Có khi phải đặt tên cho đội!')],
  };

  // ===== Behind the Stall ===============================================================================
  T.tt_nam = {
    room: 'tt_back', x: 8.8, y: 5.0, npc: 'banam', label: 'Bà Năm',
    beats: [
      { id: 'tt_nam_talk', when: ['ch=1', 'beat:tt_luc_talk'], steps: [
        nar('Bà Năm đứng cạnh chiếc ghế đẩu, cổ tay phải quấn băng trắng. Bà đã tỉnh hẳn, mắt vẫn sáng và giọng vẫn sang sảng.'),
        say('banam', 'I’m OK, children. Only my wrist hurts a little.', 'Bà không sao, các cháu ạ. Chỉ hơi đau cổ tay thôi.'),
        say('banam', 'Look at my watch. It stops at 9:40. That’s the time of the fall.', 'Nhìn đồng hồ của bà này. Nó dừng ở 9 giờ 40. Đó là lúc bà bị ngã.'),
        mcq('tt_q_watch', 'Nhìn chiếc đồng hồ trên cổ tay bà Năm. Câu nào đúng?', [
          ['It stops at 9:40.', 1],
          ['It stops at 9:00.', '9 giờ là lúc bà Năm và anh Lực mở sạp. Kim đồng hồ dừng ở 9 giờ 40 (9:40).'],
          ['It stops at 10:40.', 'Kim ngắn mới gần tới số 10, kim dài chỉ số 8: đó là 9 giờ 40, còn hai mươi phút nữa mới tới 10 giờ.'],
        ], { art: 'tt_watch', words: ['wrist'] }),
        ['clue', 'tt_watch'],
        say('banam', 'Luc and I open the stall at 9:00. At 9:40 I come to the back for a box of banh chung. It’s for Grandma Hanh.', 'Bà với thằng Lực mở sạp lúc 9 giờ. 9 giờ 40 bà vào phía sau lấy một thùng bánh chưng. Thùng bánh cho bà Hạnh đấy.'),
        ['stmt', 'nam_time'],
        say('banam', 'Then a box falls on me. And now… my lucky money bag isn’t on its nail!', 'Rồi một thùng hàng rơi trúng bà. Giờ thì… túi tiền lì xì của bà không còn trên cái đinh nữa!'),
        vocab('lucky_money'),
        say('banam', 'There is some money in it for my grandchildren. Red envelopes for Tet.', 'Trong túi có ít tiền cho các cháu của bà. Những phong bao đỏ để mừng tuổi ngày Tết.'),
        ['lesson', 'someany'],
        fill('tt_f_some', 'There is ___ lucky money in the bag.', ['some'], ['some', 'any', 'many'],
          'Câu khẳng định dùng “some”: There is some money. “any” dùng trong câu phủ định và câu hỏi. “many” chỉ đi với thứ đếm được (many boxes), còn tiền (money) thì không đếm được.', { words: ['lucky_money'] }),
        say('banam', 'An accident? No! My boxes never fall. I tie the rope every morning, and it’s a new rope.', 'Tai nạn á? Không đời nào! Thùng hàng của bà chưa bao giờ rơi. Sáng nào bà cũng buộc dây, mà dây còn mới.'),
        say('banam', 'Some people want my stall to go. A big company wants this old market. I say no! My family sells banh chung here. Forty years!', 'Có người muốn sạp của bà dọn đi. Một công ty lớn muốn khu chợ cũ này. Bà nói không! Nhà bà bán bánh chưng ở đây. Bốn mươi năm rồi!'),
        say('phong', 'Accident or on purpose… Let’s look at the shelf and the floor!', 'Tai nạn hay cố ý… Mình xem kệ hàng và sàn nhà đi!'),
      ] },
    ],
    idle: [say('banam', 'Don’t worry about me. I’m a strong old woman!', 'Đừng lo cho bà. Bà già này khoẻ lắm!')],
  };

  T.tt_shelf = {
    room: 'tt_back', x: 14.6, y: 2.0, prop: 'tet_shelf', w: 2.6, h: 1.0, label: 'Kệ hàng',
    beats: [
      { id: 'tt_shelf_look', when: ['ch=1', 'beat:tt_nam_talk'], steps: [
        nar('Kệ gỗ cao sát mái bạt, xếp đầy thùng giấy đựng bánh chưng. Một sợi dây thừng vẫn buộc ở cột kệ, đầu kia buông thõng. Tầng trên cùng có một chỗ trống: thùng hàng rơi từ đó.'),
        vocab('rope'),
        say('me', 'Look at the end of the rope. It’s straight and clean.', 'Nhìn đầu sợi dây này. Nó thẳng và gọn.'),
        nar('Một sợi dây cũ bị đứt thì đầu dây sẽ xơ ra, tua rua. Đầu dây này thì phẳng tắp, như vừa bị kéo cắt một nhát.'),
        vocab('scissors'),
        mcq('tt_q_rope', 'Đầu sợi dây thẳng và gọn. Điều đó cho thám tử biết gì?', [
          ['Someone cuts the rope with scissors.', 1],
          ['The rope is very old.', 'Bà Năm nói dây còn mới. Dây cũ bị đứt thì đầu dây xơ ra, không thẳng và gọn như thế này.'],
          ['A cat bites the rope.', 'Mèo cắn thì đầu dây sẽ nham nhở. Đầu dây thẳng và gọn là do bị kéo cắt.'],
        ], { art: 'tt_rope', words: ['rope', 'scissors'] }),
        write('tt_w_cut', 'Ghi vào sổ tay. Viết câu: “Có người cắt sợi dây.”', 'Someone cuts the rope.',
          ['{Someone|Somebody|A person} cuts the rope{| with scissors| with {the|her|Mrs. Nam’s}{| big} scissors| with a pair of scissors| on purpose}.', '{Someone|Somebody} cuts it{| with scissors| on purpose}.'],
          { words: ['rope'] }),
        ['clue', 'tt_rope'],
      ] },
    ],
    idle: [nar('Kệ hàng cao xếp đầy thùng bánh chưng. Tầng trên cùng có một chỗ trống.')],
  };

  T.tt_flour = {
    room: 'tt_back', x: 16.4, y: 3.4, prop: 'tet_flour', w: 4.2, h: 1.6, flat: true, label: 'Bột gạo trên sàn', when: ['flag:intro'],
    beats: [
      { id: 'tt_flour_look', when: ['ch=1', 'beat:tt_nam_talk'], steps: [
        nar('Dưới chân kệ, một bao bột gạo bị bục. Bột trắng phủ kín một khoảng sàn từ chân kệ tới tận cửa sau. Trên lớp bột có một hàng dấu chân.'),
        vocab('rice_flour', 'footprint'),
        say('me', 'There are some footprints in the rice flour. They go from the shelf to the back door.', 'Có mấy dấu chân trên lớp bột gạo. Chúng đi từ chân kệ ra tới cửa sau.'),
        nar('Dấu giày to, đế có những đường răng cưa. Mũi giày nào cũng hướng về phía cửa sau. Không có dấu nào đi ngược lại. Phía trước, chỗ bà Năm ngã, sàn sạch trơn: không có hạt bột nào, cũng không có dấu chân nào.'),
        mcq('tt_q_prints', 'Nhìn kỹ lớp bột trên sàn. Câu nào đúng?', [
          ['There is only one line of footprints. It goes from the shelf to the back door.', 1],
          ['There are two lines of footprints.', 'Đếm lại xem: trên lớp bột chỉ có MỘT hàng dấu chân thôi.'],
          ['The footprints go from the back door to the shelf.', 'Nhìn mũi giày: dấu nào cũng hướng về cửa sau. Người đó đi TỪ chân kệ RA cửa sau, không phải đi vào.'],
        ], { art: 'tt_flour', words: ['footprint', 'rice_flour'] }),
        fill('tt_f_any', 'There aren’t ___ footprints near the front.', ['any'], ['any', 'some', 'a'],
          'Câu phủ định (aren’t) dùng “any”: There aren’t any footprints. “some” dùng trong câu khẳng định. “a” không đi với danh từ số nhiều như footprints.', { words: ['footprint'] }),
        say('me', 'Someone is next to the shelf at 9:40. Then this person walks out of the back door, over the flour.', 'Lúc 9 giờ 40 có người đứng ngay cạnh kệ. Rồi người đó đi qua lớp bột, ra cửa sau.'),
        say('phong', 'And this person doesn’t help Mrs. Nam. Not nice!', 'Mà người đó còn chẳng đỡ bà Năm dậy. Tệ thật!'),
        ['clue', 'tt_flour'],
      ] },
    ],
    idle: [nar('Lớp bột gạo trắng trên sàn, với một hàng dấu giày đế răng cưa đi ra cửa sau.')],
  };

  T.tt_nail = {
    room: 'tt_back', x: 17.4, y: 0.55, prop: 'tet_nail', w: 0.7, h: 0.7, flat: true, label: 'Cái đinh treo túi tiền',
    idle: [nar('Một cái đinh đóng trên cột gỗ cạnh cửa sau. Mọi ngày, túi tiền lì xì màu đỏ của bà Năm treo ở đây. Giờ chỉ còn cái đinh trống.')],
  };

  // ===== Back Alley =====================================================================================
  T.tt_tap = {
    room: 'tt_alley', x: 8.6, y: 1.5, prop: 'tet_tap', w: 1.4, h: 1.0, label: 'Vòi nước',
    beats: [
      { id: 'tt_tap_look', when: ['ch>=2'], steps: [
        nar('Bạn và Phong theo hàng dấu chân ra cửa sau. Ngoài ngõ, dấu bột trắng mờ dần, mờ dần… rồi dừng lại ở vòi nước công cộng.'),
        vocab('tap'),
        nar('Dưới vòi nước là một vũng nước trắng đục như nước vo gạo. Từ vòi nước, một hàng dấu giày ướt đi tiếp về phía chợ hoa.'),
        vocab('wet'),
        mcq('tt_q_tap', 'Nước dưới vòi trắng đục, rồi có một hàng dấu giày ướt đi tiếp. Ở đây đã có chuyện gì?', [
          ['Someone washes the flour off their shoes at the tap.', 1],
          ['Someone washes some banh chung at the tap.', 'Bánh chưng gói trong lá dong, ai lại đem rửa! Nước trắng đục là bột gạo trôi ra từ đế giày.'],
          ['It’s raining in the alley.', 'Trời đang nắng ráo. Chỉ có chỗ dưới vòi nước và hàng dấu giày là ướt.'],
        ], { words: ['tap', 'wet', 'rice_flour'] }),
        say('phong', 'Detective! Look in the bucket! There’s something in the water!', 'Thám tử! Nhìn trong xô kìa! Có cái gì trong nước!'),
        nar('Phong thò tay vào cái xô dưới vòi nước và lôi ra một cái kéo to. Quai kéo buộc một sợi dây xanh lá, lưỡi kéo dính bột gạo ướt.'),
        mcq('tt_q_scissors', 'Cái kéo to có buộc một sợi dây xanh lá. Đó là kéo của ai?', [
          ['They’re Mrs. Nam’s big scissors, from the front of her stall.', 1],
          ['They’re Mrs. Xuan’s scissors.', 'Kéo của bà Xuân nhỏ xíu, buộc ruy băng đỏ. Cái kéo này to, buộc dây xanh lá: anh Lực nói kéo to của sạp bà Năm có sợi dây xanh lá.'],
          ['They’re Mr. Tho’s scissors.', 'Ông đồ dùng bút lông và giấy đỏ, đâu cần kéo to. Sợi dây xanh lá cho biết đây là kéo của sạp bà Năm.'],
        ], { art: 'tt_scissors', words: ['scissors'] }),
        ['clue', 'tt_scissors'],
        say('phong', 'They’re from Mrs. Nam’s stall! The thief knows the stall very well!', 'Kéo của chính sạp bà Năm! Kẻ gian biết rất rõ cái sạp này!'),
        say('me', 'And the wet footprints go to the flower market. Let’s go!', 'Còn dấu giày ướt thì đi về phía chợ hoa. Đi thôi!'),
      ] },
    ],
    // Can be seen in chapter 1 too: nothing about the scissors here.
    idle: [nar('Vòi nước công cộng của chợ. Người bán hàng hay ra đây rửa tay, rửa lá dong.')],
  };

  // ===== Flower Market ==================================================================================
  T.tt_vy = {
    room: 'tt_flowers', x: 12.8, y: 5.0, npc: 'vy', label: 'Vy',
    beats: [
      { id: 'tt_vy_talk', when: ['ch>=2', 'clue:tt_scissors'], steps: [
        nar('Vy, bạn lớp 6B, đứng cạnh một cây quất nhỏ, tay ôm một cành đào hồng. Bố mẹ Vy đang chọn cây ở hàng bên cạnh. Bố Vy, một người đàn ông mặc vest xám, đang nghe điện thoại.'),
        say('me', 'Hi, Vy! Are you here with your family?', 'Chào Vy! Bạn đi chợ cùng gia đình à?'),
        say('vy', 'Yes. We’re buying a peach branch… and a kumquat tree.', 'Ừ. Nhà tớ đang mua một cành đào… và một cây quất.'),
        say('phong', 'Peach flowers are pink. In the North, people love peach flowers at Tet. In the South, they love yellow apricot flowers.', 'Hoa đào màu hồng. Ở miền Bắc, Tết người ta thích hoa đào. Còn ở miền Nam thì thích hoa mai vàng.'),
        say('me', 'Vy, there are some wet footprints here. Do you see anybody?', 'Vy ơi, ở đây có mấy dấu giày ướt. Bạn có thấy ai không?'),
        nar('Vy im lặng một lúc lâu. Rồi bạn ấy nói rất khẽ, mắt nhìn xuống cành đào.'),
        say('vy', 'At about 9:45 a tall boy runs past the peach trees… to the lane. His shoes are wet. I can’t see his face.', 'Khoảng 9 giờ 45 có một anh cao chạy qua hàng đào… về phía dãy hàng. Giày anh ấy ướt. Tớ không thấy mặt.'),
        ['stmt', 'vy_wet'],
        mcq('tt_q_vy', 'Nghe Vy kể. Vy thấy gì?', [
          ['Một anh cao chạy qua hàng đào, giày ướt.', 1],
          ['Một người đàn ông đội mũ đen chạy qua.', 'Vy không nói gì về mũ đen. Vy nói “a tall boy” (một anh cao) và “His shoes are wet” (giày anh ấy ướt).'],
          ['Một anh cao đang mua hoa đào.', 'Anh ấy không mua hoa: anh ấy chạy qua (runs past) hàng đào, giày ướt.'],
        ], { listen: 'A tall boy runs past the peach trees. His shoes are wet.', speaker: 'vy', words: ['wet', 'peach_flower'] }),
        say('phong', 'Thank you, Vy! You’re a good witness!', 'Cảm ơn Vy! Bạn là nhân chứng giỏi đấy!'),
        nar('Vy khẽ mỉm cười, rồi quay về phía bố mẹ.'),
      ] },
    ],
    idle: [nar('Vy đứng lặng bên cây quất, tay ôm cành đào hồng. Bạn ấy khẽ gật đầu chào bạn.')],
  };

  T.tt_thuha = {
    room: 'tt_flowers', x: 5.6, y: 4.4, npc: 'thuha', label: 'Chị Thu Hà', when: ['ch>=2'],
    beats: [
      { id: 'tt_thuha_talk', when: ['ch>=2'], steps: [
        say('thuha', 'Hi, detective! I’m writing a story about the Tet market. Look at my photos!', 'Chào thám tử! Chị đang viết bài về chợ Tết. Xem ảnh của chị này!'),
        say('me', 'Thu Ha, are you at Mrs. Nam’s stall this morning?', 'Chị Thu Hà, sáng nay chị có ở sạp bà Năm không?'),
        say('thuha', 'Yes! At 9:40 I want some banh chung. But there isn’t anybody at the stall. I take a photo. Then, BOOM! A big noise from the back!', 'Có! 9 giờ 40 chị định mua bánh chưng. Nhưng ở sạp chẳng có ai cả. Chị chụp một tấm ảnh. Rồi ẦM! Một tiếng động lớn từ phía sau!'),
        ['stmt', 'thuha_boom'],
        mcq('tt_q_photo', 'Nhìn ảnh chị Thu Hà chụp lúc 9:40. Câu nào đúng?', [
          ['Nobody is at the front of the banh chung stall.', 1],
          ['Luc is selling banh chung at the front.', 'Nhìn lại ảnh: phía trước sạp bánh chưng không có ai cả. Không thấy anh Lực đâu.'],
          ['Mrs. Xuan isn’t at her stall.', 'Bà Xuân đang ở sạp mứt của mình, bán cho rất nhiều khách (a lot of customers).'],
        ], { art: 'tt_photo' }),
        ['clue', 'tt_photo'],
        ['ch', { id: 'tt_contra_front', type: 'contra', q: 'Một lời khai không đúng với bức ảnh. Chọn lời khai đó và chứng cứ bác bỏ nó.',
          stmts: ['luc_front', 'khoa_money', 'xuan_luc', 'nam_time'], evid: ['tt_photo', 'tt_watch', 'tt_rope', 'tt_flour'],
          stmt: 'luc_front', ev: ['tt_photo'],
          why: 'Anh Lực nói lúc 9 giờ 40 anh đang đứng bán hàng trước sạp. Nhưng ảnh chị Thu Hà chụp đúng 9 giờ 40, ngay trước tiếng ẦM: trước sạp không có ai cả!' }],
        ['flag', 'front_lie'],
        say('phong', 'Look! In the photo, Mrs. Xuan is busy with her customers. And Khoa is with Mr. Tho!', 'Nhìn kìa! Trong ảnh, bà Xuân đang bận bán cho khách. Còn anh Khoa thì đang ngồi với ông đồ Thọ!'),
        say('phong', 'And… there isn’t a paper crane on the roof at 9:40!', 'Mà… lúc 9 giờ 40 trên mái lán chưa có con hạc giấy nào!'),
        say('thuha', 'A paper crane? Show me!', 'Hạc giấy á? Cho chị xem với!'),
        nar('Chị Thu Hà ngắm con hạc chữ ON rất lâu, rồi chụp lại một tấm. Vậy là con hạc được đặt lên mái lán sau 9 giờ 40, lúc mọi người đang chạy vào đỡ bà Năm.'),
      ] },
    ],
    idle: [say('thuha', 'Peach flowers, apricot flowers, kumquat trees… The Tet market is beautiful!', 'Hoa đào, hoa mai, cây quất… Chợ Tết đẹp quá!')],
  };

  // ---- chapters -----------------------------------------------------------------------------------
  C.chapters = [
    {
      title: 'Accident or On Purpose?', titleVi: 'Tai nạn hay cố ý?',
      recap: 'Thứ Bảy, hai ngày trước Tết, ở chợ cũ cuối phố Bạch Đằng. Lúc 9 giờ 40, một thùng hàng trên kệ cao rơi trúng bà Năm bán bánh chưng: bà ngất một lúc, bong gân cổ tay, giờ đã ổn. Túi tiền lì xì bà để dành cho các cháu biến mất. Anh Lực, người phụ bán hàng, chạy đi kêu cứu và nói có một người đàn ông đội mũ đen chạy ra cửa sau. Tai nạn, hay có người cố ý?',
      goals: [
        { text: 'Nghe anh Lực kể, rồi vào phía sau sạp hỏi bà Năm', done: ['stmt:luc_chase', 'clue:tt_watch'],
          hints: ['Anh Lực đứng ngay trước sạp bánh chưng. Phía sau sạp thì đi qua tấm rèm ở bên phải sạp.', 'Ở dãy hàng Tết, bấm vào anh Lực áo xanh lá, đứng trước sạp bánh chưng, phía bên trái. Rồi đi qua cửa “Behind the stall” ngay bên phải sạp, bấm vào bà Năm đang đứng cạnh ghế đẩu.'] },
        { text: 'Xem kệ hàng và lớp bột gạo trên sàn', done: ['clue:tt_rope', 'clue:tt_flour'],
          hints: ['Thùng hàng rơi từ chiếc kệ cao. Dưới chân kệ, sàn trắng xoá bột. Hãy hỏi bà Năm trước đã.', 'Phía sau sạp, bấm vào kệ hàng cao ở tường trên, bên phải. Rồi bấm vào lớp bột trắng trên sàn, giữa kệ hàng và cửa sau.'] },
        { text: 'Hỏi anh Khoa và bà Xuân bán mứt', done: ['beat:tt_khoa_talk', 'beat:tt_xuan_talk'],
          hints: ['Anh Khoa là cháu nội bà Năm, đang đứng cạnh bàn ông đồ. Bà Xuân bán mứt ở sạp bên phải. Nhớ xem sợi dây trên kệ hàng trước khi gặp bà Xuân.', 'Ở dãy hàng Tết, bấm vào anh Khoa áo khoác xanh dương, bên phải chiếc bàn trải giấy đỏ ở góc dưới bên trái. Rồi bấm vào bà Xuân trước sạp mứt ở góc trên bên phải.'] },
        { text: 'Xem kỹ sạp bánh chưng, và ghé sạp bánh của bà Hạnh', done: ['clue:tt_crane', 'beat:tt_hanh_talk'],
          hints: ['Nhìn kỹ sạp bánh chưng, cả trên mái lán. Bà Hạnh bán bánh ở sạp bên trái.', 'Ở dãy hàng Tết, bấm vào sạp bánh chưng ở giữa tường trên. Rồi bấm vào bà Hạnh trước sạp bánh HANH’S BAKERY ở góc trên bên trái.'] },
      ],
      end: [
        nar('Mọi người tụ lại phía sau sạp. Bà Năm vẫn đứng cạnh ghế đẩu, tay ôm cổ tay băng trắng. Phong đi đi lại lại, nhưng cẩn thận tránh xa lớp bột.'),
        say('banam', 'Well, detective? Is it an accident?', 'Thế nào, thám tử? Có phải tai nạn không?'),
        mcq('tt_q_purpose', 'Tai nạn hay cố ý? Chọn câu đúng với sổ tay của bạn.', [
          ['On purpose. Someone cuts the rope, and someone is next to the shelf at 9:40.', 1],
          ['An accident. The rope is old.', 'Bà Năm nói dây còn mới, và đầu dây thẳng, gọn: có người cắt nó bằng kéo.'],
          ['An accident. Nobody is in the room.', 'Trên lớp bột có một hàng dấu chân đi từ chân kệ ra cửa sau: lúc thùng hàng rơi, có người đứng ngay cạnh kệ mà không đỡ bà Năm.'],
        ], { words: ['accident', 'on_purpose', 'footprint'] }),
        write('tt_w_accident', 'Bạn trả lời bà Năm. Viết câu: “Đây không phải là tai nạn.”', 'It isn’t an accident.',
          ['{|No, }{|Mrs. Nam, }{It|This}{ is not| isn’t} an accident{|, Mrs. Nam}.', '{|No, }{|Mrs. Nam, }It’s not an accident{|, Mrs. Nam}.'], { words: ['accident'] }),
        say('phong', 'On purpose! Then who is it? Khoa wants money. Mrs. Xuan has scissors. Or the man in the black cap…', 'Cố ý! Vậy là ai? Anh Khoa muốn có tiền. Bà Xuân có kéo. Hay là gã đội mũ đen…'),
        say('me', 'The footprints go out of the back door. Let’s follow them!', 'Dấu chân đi ra cửa sau. Mình đi theo chúng!'),
        say('phong', 'Footprints in the rice flour… Let’s go, detective!', 'Dấu chân trong bột… Đi thôi, thám tử!'),
        ['chapter'],
      ],
    },
    {
      title: 'Footprints in the Rice Flour', titleVi: 'Dấu chân trong bột',
      recap: 'Dây buộc thùng hàng bị cắt bằng kéo, và lúc 9 giờ 40 có người đứng ngay cạnh kệ: không phải tai nạn. Trên lớp bột chỉ có một hàng dấu giày đế răng cưa, đi từ chân kệ ra cửa sau. Anh Lực nói anh đứng bán hàng trước sạp, rồi đuổi theo một người đội mũ đen. Anh Khoa muốn có tiền lì xì, bà Xuân thì cầm kéo. Con hạc thứ năm chữ ON nằm trên mái lán. Giờ thì đi theo dấu chân!',
      goals: [
        { text: 'Theo dấu chân ra ngõ sau, xem vòi nước', done: ['clue:tt_scissors'],
          hints: ['Cửa sau ở tường bên phải, phía sau sạp bánh chưng. Dấu chân dẫn ra ngõ.', 'Phía sau sạp, đi qua cửa “Back alley” ở tường bên phải. Ở ngõ sau, bấm vào vòi nước ở tường trên, bên trái cái nồi luộc bánh to.'] },
        { text: 'Ra chợ hoa: hỏi Vy và chị Thu Hà', done: ['beat:tt_vy_talk', 'flag:front_lie'],
          hints: ['Dấu giày ướt đi về phía chợ hoa. Ở đó có Vy, và chị Thu Hà đang chụp ảnh.', 'Ở ngõ sau, đi qua cửa “Flower market” ở tường bên phải. Ở chợ hoa, bấm vào Vy đứng bên trái cây quất nhỏ ở bên phải, rồi bấm vào chị Thu Hà cầm máy ảnh ở bên trái, dưới hàng đào.'] },
        { text: 'Hỏi ông đồ Thọ về anh Khoa', done: ['beat:tt_tho_talk'],
          hints: ['Anh Khoa nói lúc ấy anh ngồi ở bàn ông đồ. Hỏi ông đồ xem có đúng không.', 'Ở dãy hàng Tết, bấm vào ông đồ râu tóc bạc ở góc dưới bên trái, bên trái chiếc bàn trải giấy đỏ.'] },
        { text: 'Nói chuyện lại với anh Lực', done: ['clue:tt_shoes', 'flag:luc_lie'],
          hints: ['Anh Lực đang đứng nghỉ ở cuối dãy hàng. Hãy tìm cái kéo, hỏi Vy và xem ảnh của chị Thu Hà trước đã.', 'Ở dãy hàng Tết, bấm vào anh Lực ở bên trái chiếc ghế dài, góc dưới bên phải.'] },
        { text: 'Cùng Phong xếp lại buổi sáng', done: ['flag:timeline'],
          hints: ['Phong muốn cùng bạn xếp các việc theo giờ. Sổ tay đã có đủ giờ giấc.', 'Ở dãy hàng Tết, bấm vào Phong đứng giữa dãy hàng, phía trên bên trái chiếc ghế dài.'] },
      ],
      end: [
        nar('Bạn và Phong gọi mọi người ra phía sau sạp bánh chưng: bà Năm, anh Khoa, bà Xuân, ông đồ Thọ, bà Hạnh, Lan và chị Thu Hà. Anh Lực đứng nép ở góc, mắt nhìn đôi giày ướt. Đúng lúc ấy, bác Long, bác bảo vệ trường, cũng vừa đi chợ Tết tới nơi.'),
        say('long', 'I hear there’s some trouble here. Go on, detective.', 'Bác nghe nói ở đây có chuyện. Cháu cứ nói tiếp đi, thám tử.'),
        say('banam', 'Detective, who cuts my rope and takes my money?', 'Thám tử, ai cắt dây và lấy tiền của bà?'),
        nar('Trước khi trả lời, hãy mở sổ tay vụ án và xem lại các manh mối: chiếc đồng hồ dừng ở 9:40, sợi dây bị cắt, hàng dấu chân trên bột, con hạc giấy, ảnh của chị Thu Hà, cái kéo trong xô, đôi giày của anh Lực. Rồi chọn người đã làm và manh mối chứng minh điều đó.'),
        ['ch', { id: 'tt_who', type: 'accuse', q: 'Ai đã cắt dây làm thùng hàng rơi trúng bà Năm và lấy túi tiền lì xì? Manh mối nào chứng minh?',
          whoQ: '1. Ai đã làm?',
          who: ['luc', 'baxuan', 'khoa'], culprit: 'luc',
          evid: ['tt_watch', 'tt_rope', 'tt_flour', 'tt_crane', 'tt_photo', 'tt_scissors', 'tt_shoes'], ev: ['tt_shoes', 'tt_flour'],
          whyWho: {
            baxuan: 'Ảnh chị Thu Hà chụp lúc 9 giờ 40 cho thấy bà Xuân đang bán hàng cho rất đông khách ở sạp mứt. Bà đi guốc gỗ đế nhỏ, phẳng, còn dấu chân trên bột là giày thể thao to đế răng cưa. Kéo của bà nhỏ, buộc ruy băng đỏ; cái kéo trong xô là kéo to của sạp bà Năm.',
            khoa: 'Anh Khoa muốn có tiền thật, nhưng lúc 9 giờ 40 anh ngồi ở bàn ông đồ Thọ: ông đồ kể, và ảnh của chị Thu Hà cũng có anh. Giày anh đế vòng tròn, không phải răng cưa. Anh đang xin chữ PHÚC để tặng bà.',
          },
          whyEv: 'Manh mối này chưa nối chuyện ở kệ hàng với một người cụ thể. Hãy tìm manh mối cho thấy hàng dấu chân trên bột là của ai.',
          whyE: {
            tt_watch: 'Đồng hồ chỉ cho biết thùng hàng rơi lúc 9 giờ 40, chưa cho biết ai làm.',
            tt_rope: 'Sợi dây bị cắt cho biết có người cố ý, nhưng chưa cho biết người đó là ai.',
            tt_crane: 'Con hạc giấy là một bí ẩn khác. Nó được đặt lên mái sau 9 giờ 40 và không cho biết ai cắt dây.',
            tt_photo: 'Ảnh cho thấy anh Lực nói dối là đứng bán hàng trước sạp. Nói dối thì đáng ngờ, nhưng chưa chứng minh anh ấy cắt dây. Hãy tìm manh mối nối anh Lực với hàng dấu chân.',
            tt_scissors: 'Cái kéo là của sạp bà Năm, ai đi qua sạp cũng có thể lấy. Nó cho biết kẻ gian ra vòi nước, nhưng chưa chỉ ra là ai.',
          },
          why: 'Đúng rồi! Trên lớp bột chỉ có MỘT hàng dấu chân, đế răng cưa, đi từ chân kệ ra cửa sau: chẳng có “người đàn ông đội mũ đen” nào, cũng chẳng có ai đuổi theo cả. Đôi giày của anh Lực đế răng cưa, ướt sũng giữa trời nắng, trong rãnh còn dính bột gạo. Người đứng cạnh kệ lúc 9 giờ 40 rồi đi ra cửa sau chính là anh Lực!' }],
        say('luc', 'Yes… it’s me. I’m so sorry, Mrs. Nam.', 'Vâng… là cháu. Cháu xin lỗi bà Năm nhiều lắm.'),
        nar('Lực kể hết. Nhà Lực nghèo, Tết này chẳng có tiền. Một tuần trước Tết, có người trả tiền cho Lực đến xin làm phụ bán hàng ở sạp bà Năm. Sáng nay, lúc bà Năm đứng bán trước sạp, Lực lấy cái kéo to, lẻn ra phía sau, định cắt dây cho mấy thùng bánh rơi xuống hỏng hết. Đúng lúc ấy bà Năm vén rèm đi vào. Lực nấp sau kệ, tay run quá, nhát kéo cắt đứt hẳn sợi dây. Thùng hàng rơi trúng vai bà. Lực hoảng hốt, chộp lấy túi tiền cho giống một vụ trộm, rồi chạy qua lớp bột ra cửa sau.'),
        nar('Ra đến ngõ, Lực rửa giày ở vòi nước, ném cái kéo vào xô, giấu túi tiền trong cái nồi luộc bánh to. Rồi Lực chạy vòng qua chợ hoa, vào dãy hàng, hét lên “Cứu với!”, và bịa ra một người đàn ông đội mũ đen.'),
        say('luc', 'There isn’t a thief in a black cap. But I know a man in a black cap: Khang.', 'Chẳng có kẻ trộm đội mũ đen nào cả. Nhưng cháu có biết một người đội mũ đen: anh Khang.'),
        say('luc', 'Khang pays me money. He says: make trouble for the shops that don’t want to go.', 'Anh Khang trả tiền cho cháu. Anh ấy bảo: gây chuyện ở các sạp không chịu dọn đi.'),
        ['clue', 'tt_luc'],
        vocab('trouble'),
        say('luc', 'He says: tell people the cakes at Hanh’s stall are bad. I’m sorry, Grandma Hanh.', 'Anh ấy còn bảo: đi nói với mọi người là bánh ở sạp bà Hạnh bị hỏng. Cháu xin lỗi bà Hạnh.'),
        mcq('tt_q_khang', 'Khang trả tiền để Lực gây chuyện. Khang muốn gì?', [
          ['He wants the old stalls in this market to go.', 1],
          ['He wants some banh chung for Tet.', 'Khang đâu cần bánh chưng. Hắn trả tiền để Lực gây chuyện (make trouble) ở các sạp không chịu dọn đi.'],
          ['He wants Luc to help Mrs. Nam.', 'Ngược lại! Khang muốn Lực gây chuyện (make trouble) cho bà Năm, để bà sợ mà dọn sạp đi.'],
        ], { words: ['trouble'] }),
        nar('Lực dẫn mọi người ra ngõ sau, mở nắp cái nồi luộc bánh to, lấy ra túi tiền màu đỏ, hai tay trả lại bà Năm. Bên trong, những phong bao lì xì vẫn còn nguyên.'),
        say('banam', 'Luc, you can’t take people’s things. And you shouldn’t make trouble at the market. But at Tet, everybody should have a new start.', 'Lực, cháu không được lấy đồ của người khác. Và cháu không nên gây chuyện ở chợ. Nhưng Tết đến, ai cũng nên được bắt đầu lại.'),
        write('tt_w_trouble', 'Bà Năm dặn Lực. Viết câu: “Cháu không nên gây chuyện ở chợ.”', 'You shouldn’t make trouble at the market.',
          ['{|Luc, }you{ should not| shouldn’t} make{| any} trouble{| at the market| in the market| at the Tet market| here}.', 'you{ should not| shouldn’t} make{| any} trouble{| at the market| in the market| at the Tet market| here}, Luc.'], { words: ['trouble'] }),
        say('long', 'Luc, come with me. Tell the police about this Khang. It’s the right thing.', 'Lực, đi với bác. Kể với công an về cái anh Khang này. Đó là việc nên làm.'),
        say('luc', 'Yes, Mr. Long. I can tell them everything.', 'Vâng ạ, bác Long. Cháu sẽ kể hết.'),
        say('long', 'Khang again… The card in the back lane, and now this. Be careful, detective.', 'Lại là Khang… Tấm danh thiếp ở hẻm sau, giờ lại chuyện này. Cẩn thận đấy, thám tử.'),
        nar('Bà Năm chọn một cái bánh chưng to nhất, dúi vào tay Lực: “Mang về cho mẹ cháu ăn Tết.” Lực cúi đầu thật thấp, mắt đỏ hoe.'),
        say('khoa', 'Grandma, this is for you. PHUC: happiness.', 'Bà ơi, cái này cháu tặng bà. Chữ PHÚC: hạnh phúc.'),
        say('banam', 'Oh, Khoa! Thank you. Your lucky money is in my bag… but you should wait for Tet!', 'Ôi, Khoa! Cảm ơn cháu. Tiền lì xì của cháu ở trong túi bà… nhưng cháu nên đợi đến Tết nhé!'),
        say('baxuan', 'Nam, you’re lucky. And I’m happy. Now we can argue every day again!', 'Bà Năm, bà may mắn đấy. Tôi mừng lắm. Giờ thì ngày nào mình lại cãi nhau được rồi!'),
        say('lan', 'Luc tells people our cakes are bad… and now the story is everywhere. Dad still wants to sell the shop.', 'Anh Lực đi nói bánh nhà tớ hỏng… giờ thì tin đồn lan khắp nơi rồi. Bố tớ vẫn muốn bán tiệm.'),
        say('thuha', 'Then let’s write the true story! People should know the truth about Hanh’s cakes.', 'Vậy thì mình viết sự thật đi! Mọi người nên biết sự thật về bánh của bà Hạnh.'),
        say('phong', 'Two detectives, one reporter… We need a team name, detective!', 'Hai thám tử, một phóng viên… Mình cần một cái tên cho đội đấy, thám tử!'),
        nar('Bạn mỉm cười, tay mân mê con hạc giấy chữ ON. SAVE… THE… OLD… SHOPS… ON… Câu ấy vẫn chưa xong. Và Khang vẫn đang ở đâu đó. Hãy xem Bảng điều tra ở nhà bạn.'),
        ['finish'],
      ],
    },
  ];
})();
