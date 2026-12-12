// Case "The Stone in the Glass Case" — the story: who stands where, what they say, the challenges, the two chapters.
// Grammar up to Unit 5: countable / uncountable nouns, must / mustn't. No past tense. Mr. Hung is pushed and
// faints for a moment; he wakes up at once and he is OK.
// Rewritten for "Tự điều tra" (rev 1, docs/cach-choi-tu-dieu-tra.md §2): nobody says where to go, the narrator
// says only what the eye sees, thinking questions (deduce) have no lead-in, the child shows cards ("Đưa ra…") to
// Binh and to the mirror wall, and the final decision takes two cards of different kinds.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.stone;

  // ---- short builders (the same as in the other cases) ----------------------------------------------
  const say = (who, en, vi) => ['say', who, en, vi];
  const nar = vi => ['nar', vi];
  const vocab = (...ids) => ['vocab', ...ids];
  const opts = list => list.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] }));
  const q = (id, question, list, extra) => Object.assign({ id, type: 'mcq', q: question, opts: opts(list) }, extra);
  const mcq = (id, question, list, extra) => ['ch', q(id, question, list, extra)];
  // A thinking question: from level 1 no explanation and no answer shown (state.thinking).
  const think = (id, question, list, extra) => mcq(id, question, list, Object.assign({ deduce: true }, extra));
  const order = (id, vi, answer, extra) => ['ch', Object.assign({ id, type: 'order', vi, answer }, extra)];
  const fill = (id, text, answer, options, why, extra) => ['ch', Object.assign({ id, type: 'fill', text, answer: [].concat(answer), opts: options, why }, extra)];
  const read = (id, doc, qs, extra) => ['ch', Object.assign({ id, type: 'read', doc, qs }, extra)];
  const write = (id, vi, model, accepted, extra) => ['ch', Object.assign({ id, type: 'write', vi, model, accepted }, extra)];

  // ---- opening -------------------------------------------------------------------------------------
  // The film before the case (js/core/opening.js): at 12:15 a dark figure comes from behind, pushes Mr. Hung,
  // opens the glass case with Mr. Hung's keys and changes the green stone for one that looks the same; on the way out
  // it stops at the island model. Fair for sharp eyes: the stone is changed, the figure stops at the model, and a
  // small badge drops to the floor by the guard's chair. No caption names anybody but Mr. Hung.
  C.opening = {
    room: 'st_bay', when: ['Friday, 12:15 p.m.', 'Thứ Sáu, 12 giờ 15 trưa'], light: 0.05,
    cast: {
      hung: { x: 11.6, y: 3.8, dir: 'up' },
      culprit: { x: 0.8, y: 4.4, dir: 'right', hidden: true },
    },
    items: {
      gem: { prop: 'stone_gem', x: 10, y: 2.5, w: 0.4, h: 0.3, lift: 1.27 },
      fake: { prop: 'stone_gem', x: 10, y: 2.5, w: 0.4, h: 0.3, lift: 1.27, hidden: true },
      badge: { prop: 'stone_badge', x: 11.4, y: 3.6, w: 0.3, h: 0.2, hidden: true },
      // Water over the green "island" of the model: before 12:15 the model has only its 20 grey islands.
      patch: { prop: 'stone_patch', x: 11.41, y: 6.15, w: 0.34, h: 0.34, lift: 0.75 },
    },
    steps: [
      ['line', 'Friday, lunchtime. The museum is quiet.', 'Thứ Sáu, giờ trưa. Bảo tàng thật yên tĩnh.'],
      ['line', 'Every day at 12:15, Mr. Hung checks the green stone.', 'Ngày nào cũng vậy, lúc 12 giờ 15, chú Hùng kiểm tra viên đá xanh.'],
      ['walk', 'hung', [[10.9, 3.7]], 1.4],
      ['sfx', 'steps'], ['show', 'culprit'],
      ['walk', 'culprit', [[5.5, 4.4], [10.2, 4.4]], 2.6],
      ['line', 'Someone is coming… from behind.', 'Có ai đó đang đến… từ phía sau.'],
      ['together', ['sfx', 'thud'], ['shake', 0.6], ['walk', 'hung', [[11.8, 4.0]], 3], ['show', 'badge'], ['fall', 'badge', 12.1, 3.15]],
      ['face', 'hung', 'down'],
      ['line', 'A push! Mr. Hung falls. His hand holds the person’s shirt.', 'Một cú xô! Chú Hùng ngã. Tay chú túm được áo người đó một chút.'],
      ['walk', 'culprit', [[10, 3.5]], 1.6],
      ['take', 'culprit', 'gem'], ['sfx', 'click'],
      ['line', 'Click! The glass case opens. The green stone goes out…', 'Cạch! Tủ kính mở ra. Viên đá xanh bị lấy ra…'],
      ['show', 'fake'],
      ['line', '…and a green stone goes in. Is it the same stone?', '…và một viên đá xanh được đặt vào. Có phải cùng một viên không?'],
      ['walk', 'culprit', [[9.0, 4.6], [10.6, 5.0]], 2.0],
      ['together', ['put', 'gem', 11.41, 6.15, 0.75], ['hide', 'patch']],
      ['line', 'The figure stops next to the island model…', 'Cái bóng dừng lại cạnh mô hình những hòn đảo…'],
      ['walk', 'culprit', [[5.5, 4.4], [0.8, 4.4]], 3.2],
      ['hide', 'culprit'],
      ['sfx', 'tense'],
      ['line', 'A few minutes later, Mr. Hung opens his eyes. He is OK.', 'Vài phút sau, chú Hùng mở mắt ra. Chú không sao.'],
      ['wait', 0.5], ['clear'],
    ],
  };

  C.intro = [
    nar('Thứ Sáu. Lớp 6A và lớp 6B đi tham quan bảo tàng thành phố, xem triển lãm “Kỳ quan thiên nhiên Việt Nam”: vịnh Hạ Long, động Phong Nha, đồi cát Mũi Né, thác Bản Giốc… Cô Mai dẫn đoàn, anh hướng dẫn viên Bình dẫn cả hai lớp đi xem từng phòng.'),
    ['doc', 'st_plan'],
    vocab('natural_wonder'),
    nar('Đúng 12 giờ, anh Bình cho cả đoàn nghỉ tự do. Khoảng 12 giờ 20, bạn đang đứng ở sảnh thì nghe tiếng Lan gọi thất thanh từ Phòng Vịnh Hạ Long. Bạn chạy sang.'),
    nar('Chú bảo vệ Hùng nằm cạnh tủ kính, mắt nhắm. Một lúc sau chú từ từ mở mắt, ngồi dậy. Cô Mai chạy tới đỡ chú ra chỗ ghế dài cho chú nghỉ.'),
    say('hung', 'Ooh… my head. I’m OK, children. I’m OK.', 'Ôi… cái đầu của chú. Chú không sao, các cháu ạ. Chú không sao.'),
    nar('Chú Hùng chỉ bị choáng, ngất đi một lúc rồi tỉnh. Cô y tá của bảo tàng xem kỹ cho chú: chú không bị thương, chỉ cần ngồi nghỉ một lát.'),
    say('lan', 'I come back to see the stone again, and Mr. Hung is on the floor!', 'Tớ quay lại để ngắm viên đá thêm lần nữa, thế mà chú Hùng đang nằm dưới sàn!'),
    say('hung', 'The stone! Is it in the glass case?', 'Viên đá! Nó còn trong tủ kính không?'),
    vocab('stone', 'glass_case'),
    nar('Viên đá xanh vẫn nằm trên tấm nhung đỏ. Mọi người thở phào. Vài phút sau, một ông khách đeo ba lô to bước vào, đi thẳng tới tủ kính, dí sát chiếc kính lúp vào mặt kính. Ông bỗng kêu lên.'),
    say('toan', 'Oh no! Look at it! This stone isn’t real. It’s a fake!', 'Ôi không! Nhìn kìa! Viên đá này không phải đá thật. Nó là đá giả!'),
    vocab('fake'),
    mcq('st_missing', 'Ông khách nói: “This stone isn’t real. It’s a fake!” Ông ấy nói gì?', [
      ['Viên đá trong tủ kính là đá giả, không phải đá thật.', 1],
      ['Viên đá đã biến mất khỏi tủ kính.', 'Viên đá vẫn nằm trong tủ. Ông nói “isn’t real” (không phải thật) và “a fake” (đồ giả): đó là đá giả.'],
      ['Viên đá này rất đẹp và rất quý.', '“fake” là giả, không phải quý. Viên đá trong tủ là một viên đá giả.'],
    ], { words: ['stone', 'fake'] }),
    say('lan', 'A fake? Then where is the real stone?', 'Đá giả á? Thế viên đá thật ở đâu?'),
    ['flag', 'st_intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  // Traces that are there from the start can be found from chapter 1 (the badge under the chair, the
  // crane, the stone in the model). Only what people say waits for its moment.
  const T = C.things = {};

  // Ha Long Bay Room
  T.st_hung = {
    room: 'st_bay', x: 2.3, y: 6.8, npc: 'hung', label: 'Chú Hùng',
    beats: [
      { id: 'st_hung_talk', when: ['ch=1'], steps: [
        say('hung', 'I’m Hung. I’m the guard of this room. I’m here every day.', 'Chú là Hùng. Chú là bảo vệ của phòng này. Ngày nào chú cũng ở đây.'),
        vocab('guard'),
        say('hung', 'That stone is from Ha Long Bay. It’s green, and it has a white line like a little boat. It’s very precious.', 'Viên đá đó lấy từ vịnh Hạ Long. Nó màu xanh lục, có một đường trắng như hình chiếc thuyền nhỏ. Nó rất quý.'),
        vocab('bay', 'precious'),
        say('hung', 'Every day, at a quarter past twelve, I check the stone. Today, at 12:15, I’m looking at it. Then someone pushes me from behind!', 'Ngày nào chú cũng kiểm tra viên đá lúc mười hai giờ mười lăm. Hôm nay, lúc 12 giờ 15, chú đang nhìn nó. Rồi có người xô chú từ phía sau!'),
        ['stmt', 'hung_time'],
        mcq('st_hung_time', 'Nghe chú Hùng kể. Chú bị xô ngã lúc mấy giờ?', [
          ['12:15 (mười hai giờ mười lăm).', 1],
          ['12:45.', '“a quarter past twelve” là 12 giờ 15 (mười hai giờ “hơn” mười lăm phút). 12:45 là “a quarter to one”.'],
          ['11:45.', '11:45 là “a quarter to twelve” (kém mười lăm phút là mười hai giờ). Chú Hùng nói “a quarter PAST twelve”: 12 giờ 15.'],
        ], { listen: 'At a quarter past twelve, I’m looking at the stone. Then someone pushes me from behind.', speaker: 'hung', words: ['stone', 'guard'] }),
        order('st_ask_know', 'Hỏi chú Hùng: “Chú có biết người đó không ạ?”', 'Do you know the person?', { extra: ['does'] }),
        say('hung', 'No. The person is behind me. I can’t see a face. I fall… and then I can’t remember anything.', 'Không. Người đó ở sau lưng chú. Chú không nhìn thấy mặt. Chú ngã… rồi sau đó chú không nhớ gì nữa.'),
        say('hung', 'My keys are on the floor, next to me. But the glass case is closed.', 'Chùm chìa khoá của chú nằm dưới sàn, ngay cạnh chú. Nhưng tủ kính thì vẫn đóng.'),
      ] },
    ],
    // "Đưa ra…": the badge from under his chair brings back what his hand holds when he falls.
    show: {
      st_badge: [
        say('hung', 'BINH — GUIDE… It’s Binh’s badge. Under my chair?', 'BINH — GUIDE… Bảng tên của Bình. Dưới ghế của chú à?'),
        say('hung', 'Wait… now I remember! When I fall, my hand holds a shirt. A white shirt!', 'Khoan… giờ thì chú nhớ ra rồi! Lúc chú ngã, tay chú túm được một cái áo. Một cái áo sơ mi trắng!'),
        ['stmt', 'hung_shirt'],
      ],
    },
    idle: [say('hung', 'My head is OK now. Thank you, detective.', 'Đầu chú đỡ rồi. Cảm ơn cháu, thám tử.')],
  };
  T.st_case = {
    room: 'st_bay', x: 10, y: 2.6, prop: 'stone_case', w: 1.6, h: 1.2, label: 'Tủ kính',
    beats: [
      { id: 'st_case_look', when: ['ch=1'], steps: [
        nar('Tủ kính đứng trên một cái bệ gỗ. Bên trong, trên tấm nhung đỏ: một viên đá xanh, mấy cái vỏ sò và một ít cát trắng. Trên nóc tủ có một tấm thẻ nhỏ.'),
        vocab('shell', 'sand'),
        read('st_read_label', 'st_label', [
          q('st_rl1', 'How many shells are in the case?', [
            ['six', 1],
            ['one', '“1” là viên đá (1 green stone). Vỏ sò thì có 6: “6 shells”.'],
            ['much', '“much” chỉ dùng cho thứ không đếm được. Vỏ sò đếm được, nên hỏi “How many…?” và trả lời bằng một con số: six.'],
          ]),
          q('st_rl2', 'How much sand is in the case?', [
            ['some white sand', 1],
            ['six sands', '“sand” (cát) không đếm được, không nói “six sands”. Tấm thẻ ghi “some white sand”: một ít cát trắng.'],
            ['a sand', 'Không dùng “a” với danh từ không đếm được như sand. Nói “some sand”.'],
          ]),
          q('st_rl3', 'What is special about the real stone?', [
            ['It has a white line like a little boat.', 1],
            ['It is very small and light.', 'Tấm thẻ ghi viên đá thật rất nặng: “very heavy: 2 kilos”.'],
            ['It is red.', 'Viên đá thật màu xanh lục (green) và có một đường trắng như hình chiếc thuyền nhỏ.'],
          ]),
        ], { words: ['shell', 'sand', 'stone'] }),
        ['lesson', 'count'],
        nar('Chú Hùng nhặt chùm chìa khoá lên, mở tủ cho bạn xem. Bạn cầm viên đá xanh lên tay.'),
        say('me', 'This stone is very light. There is a small sticker under it: MUSEUM SHOP.', 'Viên đá này rất nhẹ. Dưới đáy có một mẩu giấy dán nhỏ: MUSEUM SHOP.'),
        think('st_q_fake', 'Đặt tấm thẻ trên nóc tủ cạnh viên đá bạn đang cầm. Câu nào đúng?', [
          ['It isn’t the stone on the card. It’s a copy stone from the museum shop.', 1],
          ['It’s the stone on the card: the real stone from Ha Long Bay.', 'Tấm thẻ ghi viên đá thật rất nặng (2 kilos) và có đường trắng như chiếc thuyền nhỏ. Viên này nhẹ, không có đường trắng, dưới đáy dán chữ MUSEUM SHOP.'],
          ['It’s a stone from Mr. Toan’s house.', 'Dưới đáy viên đá dán chữ MUSEUM SHOP: đó là đá mô phỏng bán ở cửa hàng của bảo tàng.'],
        ], { words: ['fake', 'stone'] }),
        ['clue', 'st_fake'],
        // A small misleading trace: the marks are Mr. Toan's, from 12:25, when everybody sees him at the glass.
        nar('Bạn đặt viên đá về chỗ cũ. Trên mặt kính phía trước có mấy vết tay to và một vết tròn nhỏ.'),
      ] },
    ],
    idle: [nar('Tủ kính của viên đá vịnh Hạ Long. Viên đá giả nằm trên tấm nhung đỏ, cạnh sáu vỏ sò. Trên mặt kính có mấy vết tay to và một vết tròn nhỏ.')],
  };
  // The paper crane on the floor at the left foot of the glass case. It goes from the room once it is in the notebook.
  T.st_cranething = {
    room: 'st_bay', x: 9.0, y: 3.15, prop: 'stone_crane', w: 0.45, h: 0.3, label: 'Con hạc giấy', when: ['!clue:st_crane'],
    beats: [
      { id: 'st_crane_look', steps: [
        nar('Bạn cúi xuống nhìn kỹ. Sát chân tủ bên trái là một con hạc gấp bằng giấy trắng. Trên cánh hạc có một chữ viết bằng mực xanh.'),
        say('me', 'A paper crane! There is a word on it: SHOPS.', 'Một con hạc giấy! Trên đó có một chữ: SHOPS.'),
        say('lan', 'SAVE… THE… OLD… and now SHOPS. Save the old shops! Our bakery is an old shop!', 'SAVE… THE… OLD… giờ là SHOPS. Hãy cứu những cửa hàng cũ! Tiệm bánh nhà tớ cũng là một cửa hàng cũ!'),
        mcq('st_q_crane', 'Where is the paper crane?', [
          ['It’s next to the glass case.', 1],
          ['It’s in the glass case, on the red cloth.', 'Trong tủ chỉ có viên đá, vỏ sò và cát. Con hạc nằm ở bên ngoài, sát chân tủ: next to the glass case.'],
          ['It’s on the island model.', 'Mô hình các hòn đảo ở phía dưới phòng. Con hạc nằm cạnh tủ kính (next to the glass case).'],
        ], { words: ['glass_case'] }),
        ['clue', 'st_crane'],
        nar('Bây giờ là 12 giờ 30. Ai đã đặt con hạc ở đây? Hôm nay cả lớp 6A và 6B đều ở bảo tàng: Lan, Nam, Phong, Vy… Bạn cẩn thận kẹp con hạc vào sổ tay.'),
      ] },
    ],
    idle: [nar('Một con hạc gấp bằng giấy trắng nằm trên sàn, sát chân tủ kính.')],
  };
  T.st_toan = {
    room: 'st_bay', x: 8.2, y: 3.2, npc: 'toan', label: 'Ông khách đeo ba lô',
    beats: [
      { id: 'st_toan_talk', when: ['ch=1', 'beat:st_hung_talk'], steps: [
        nar('Ông khách tóc hoa râm, mặc áo khoác nâu, đeo một cái ba lô to tướng. Ông vẫn áp kính lúp sát mặt kính tủ.'),
        say('toan', 'I’m Toan. I love stones. I have many stones at home: two hundred stones!', 'Tôi là Toàn. Tôi mê đá lắm. Ở nhà tôi có rất nhiều đá: hai trăm viên!'),
        say('toan', 'Every Friday I come here and look at this stone. I want it for my collection. I can pay a lot of money for it!', 'Thứ Sáu nào tôi cũng đến đây ngắm viên đá này. Tôi muốn có nó trong bộ sưu tập của mình. Tôi có thể trả rất nhiều tiền cho nó!'),
        say('me', 'Mr. Toan, where are you at 12:15?', 'Ông Toàn, lúc 12 giờ 15 ông ở đâu ạ?'),
        say('toan', 'At 12:15? I’m in the café opposite the museum. I come in at 12:25. Here’s my ticket.', 'Lúc 12 giờ 15 à? Tôi đang ở quán cà phê đối diện bảo tàng. 12 giờ 25 tôi mới vào. Vé của tôi đây.'),
        vocab('ticket'),
        ['stmt', 'toan_time'],
        mcq('st_toan_time', 'Nghe ông Toàn nói. Ông vào bảo tàng lúc mấy giờ?', [
          ['Lúc 12 giờ 25.', 1],
          ['Lúc 12 giờ 15.', 'Lúc 12:15 ông còn ở quán cà phê đối diện bảo tàng (opposite the museum). Ông vào lúc 12:25.'],
          ['Lúc 10 giờ 30.', '10:30 là lúc hai lớp 6A, 6B mua vé vào bảo tàng. Ông Toàn nói “I come in at 12:25”.'],
        ], { listen: 'At 12:15 I’m in the café opposite the museum. I come in at 12:25.', speaker: 'toan', words: ['ticket'] }),
        say('hung', 'Mr. Toan! You mustn’t touch the glass. And you must leave your big bag in the lockers!', 'Ông Toàn! Ông không được chạm vào mặt kính. Và ông phải để cái ba lô to vào tủ gửi đồ!'),
        say('toan', 'Sorry, sorry! Look in my bag, detective. There isn’t a stone in it.', 'Xin lỗi, xin lỗi! Cháu xem ba lô của tôi đi, thám tử. Trong đó không có viên đá nào đâu.'),
        nar('Trong ba lô có hai cuốn sách về đá, một chai nước và ít bánh mì. Không có viên đá nào.'),
        fill('st_fill_some', 'There is some ___ in Mr. Toan’s bag.', 'bread', ['bread', 'books', 'stones'], '“There is some” đi với danh từ không đếm được như bread (bánh mì), water (nước). “books” và “stones” là danh từ đếm được số nhiều: phải nói “There are some books”.', { words: ['stone'] }),
      ] },
    ],
    idle: [say('toan', 'This museum has many beautiful stones. But the green one is my favourite.', 'Bảo tàng này có nhiều viên đá đẹp lắm. Nhưng tôi thích nhất viên màu xanh.')],
  };
  T.st_nam = {
    room: 'st_bay', x: 14.4, y: 3.4, npc: 'nam', label: 'Nam',
    beats: [
      { id: 'st_nam_talk', when: ['ch=1', 'clue:st_fake'], steps: [
        say('nam', 'Detective! My camera always shows the time. I have a photo of the stone!', 'Thám tử! Máy ảnh của tớ luôn ghi giờ. Tớ có ảnh chụp viên đá đấy!'),
        say('nam', 'Ha Long Bay has about two thousand islands. I love it!', 'Vịnh Hạ Long có khoảng hai nghìn hòn đảo. Tớ thích vịnh lắm!'),
        vocab('island'),
        think('st_q_namphoto', 'Nhìn kỹ ảnh Nam chụp lúc 12:10, rồi nhớ lời chú Hùng. Câu nào đúng?', [
          ['At 12:10, the stone has a white line. Someone changes it after 12:10.', 1],
          ['At 12:10, the stone in the case is the copy stone.', 'Trong ảnh, viên đá có đường trắng như chiếc thuyền nhỏ, giống tấm thẻ trên nóc tủ: lúc 12:10 vẫn là đá thật. Nó bị tráo sau 12:10.'],
          ['At 12:10, Mr. Hung is on the floor.', 'Trong ảnh, chú Hùng đang đứng cạnh tủ kính. Chú bị xô ngã lúc 12:15, sau khi Nam chụp ảnh.'],
        ], { art: 'st_namphoto', words: ['stone', 'glass_case'] }),
        ['clue', 'st_namphoto'],
        say('nam', 'My camera is always right!', 'Máy ảnh của tớ không bao giờ sai!'),
      ] },
    ],
    idle: [say('nam', 'I have many photos of the museum. But I can’t take photos in the dark Cave Room.', 'Tớ chụp được nhiều ảnh bảo tàng lắm. Nhưng trong Phòng Động tối om thì tớ không chụp được.')],
  };
  T.st_lan = {
    room: 'st_bay', x: 15.4, y: 5.8, npc: 'lan', label: 'Lan',
    beats: [
      { id: 'st_lan_quarter', when: ['clue:st_backwards'], steps: [
        say('lan', '11:45? Wait… yes! At a quarter to twelve, we’re in the Cave Room. Binh says: “Go to the Sand Dunes Room with Ms. Mai. I’m coming in five minutes.”', '11:45 á? Khoan… đúng rồi! Lúc mười hai giờ kém mười lăm, lớp mình đang ở Phòng Động. Anh Bình bảo: “Các em sang Phòng Đồi Cát với cô Mai nhé. Năm phút nữa anh sang.”'),
        ['stmt', 'lan_1145'],
      ] },
    ],
    idle: [say('lan', 'I want a postcard of Ha Long Bay for Grandma. Our bakery is very quiet these days, and Grandma is sad.', 'Tớ muốn mua một tấm bưu thiếp vịnh Hạ Long tặng bà. Dạo này tiệm bánh nhà tớ vắng lắm, bà buồn.')],
  };
  // The badge falls under the chair at 12:15 (the film shows it): it can be found from chapter 1.
  T.st_chair = {
    room: 'st_bay', x: 12.2, y: 2.5, prop: 'stone_chair', w: 0.8, h: 0.8, label: 'Ghế của chú bảo vệ',
    beats: [
      { id: 'st_chair_look', steps: [
        nar('Bạn cúi xuống nhìn gầm ghế của chú bảo vệ, sát chân tủ kính. Dưới gầm ghế có một tấm bảng tên nhỏ. Cái kim cài phía sau đã gãy.'),
        say('me', 'A name badge! It says: BINH — GUIDE.', 'Một tấm bảng tên! Trên đó ghi: BINH — GUIDE (Bình — hướng dẫn viên).'),
        ['clue', 'st_badge'],
        fill('st_fill_must', 'Staff ___ wear their name badges.', 'must', ['must', 'mustn’t', 'can’t'], 'Nội quy ghi “Staff must wear their name badges”: nhân viên PHẢI đeo bảng tên. “mustn’t” là không được (cấm), “can’t” là không thể.', { words: ['name_badge', 'rule'] }),
      ] },
    ],
    idle: [nar('Chiếc ghế gỗ của chú bảo vệ, ngay cạnh tủ kính. Dưới gầm ghế không còn gì nữa.')],
  };
  // The model always shows the green "island" (the real stone after 12:15): 21 islands, as in st_islands. In the
  // film a patch of water (item 'patch') hides that spot until the figure puts the stone there. Nobody says
  // "look in the model": the child searches it.
  T.st_model = {
    room: 'st_bay', x: 10, y: 6.0, prop: 'stone_model', w: 4.4, h: 1.6, label: 'Mô hình vịnh Hạ Long',
    beats: [
      { id: 'st_model_count', when: ['clue:st_fake'], steps: [
        nar('Mô hình vịnh Hạ Long: mặt nước xanh, những hòn đảo đá xám nhỏ nhô lên. Tấm biển nhỏ ghi: “Ha Long Bay has about 2,000 islands. In this model, there are 20 islands.”'),
        think('st_q_islands', 'Đếm các hòn đảo trong mô hình. How many islands are there?', [
          ['There are twenty-one.', 1],
          ['There are twenty.', 'Tấm biển ghi 20, nhưng đếm lại thì có 21 hòn: thừa một hòn!'],
          ['There is much islands.', '“islands” đếm được, phải dùng “many” và “are”. Mà đếm thì có 21 hòn: There are twenty-one.'],
        ], { art: 'st_islands', words: ['island'] }),
        nar('Bạn nhấc thử từng hòn đảo. Có một hòn màu xanh lục, nằm sát mép nước, nặng trịch. Trên đó có một đường trắng như hình chiếc thuyền nhỏ.'),
        say('me', 'It’s heavy, and it has a white line like a little boat!', 'Nó nặng, và có một đường trắng như chiếc thuyền nhỏ!'),
        ['clue', 'st_real'],
        say('hung', 'My stone! Thank you, detective!', 'Viên đá của chú! Cảm ơn cháu, thám tử!'),
        think('st_q_hide', 'Kẻ gian giấu viên đá thật ngay trong phòng này. Vì sao không mang nó ra ngoài?', [
          ['Bảo tàng chỉ có một cửa, ngay cạnh quầy chị Hiền: mang đá ra là bị thấy. Lát nữa, hết giờ làm, một nhân viên có thể quay lại lấy.', 1],
          ['Vì viên đá thật rất nhẹ, giấu ở đâu cũng được.', 'Viên đá thật rất nặng: 2 cân. Nội quy ghi chỉ có một cửa cho khách, ngay cạnh quầy chị Hiền: mang đá ra là bị thấy.'],
          ['Vì kẻ gian muốn trả viên đá lại cho chú Hùng.', 'Kẻ gian giấu viên đá giữa các hòn đảo để không ai thấy. Bảo tàng chỉ có một cửa, ngay cạnh quầy chị Hiền, nên phải để lát nữa quay lại lấy.'],
        ], { words: ['stone'] }),
        write('st_w_real', 'Ghi vào sổ tay. Viết câu: “Viên đá thật ở trong mô hình vịnh Hạ Long.”', 'The real stone is in the Ha Long Bay model.', [
          'The {real |green |}stone is in the {Ha Long Bay |island |bay |}model{| between the islands| between the small islands}.',
          'The {real |green |}stone’s in the {Ha Long Bay |island |bay |}model{| between the islands}.',
          'The {real |green |}stone is {between|with} the {small |}islands in the {Ha Long Bay |}model.',
          '{It|The real stone|The stone} is in the model of Ha Long Bay{| between the islands}.',
          'It is in the {Ha Long Bay |island |bay |}model{| between the islands}.',
        ], { words: ['stone', 'bay'] }),
      ] },
    ],
    idle: [nar('Mô hình vịnh Hạ Long: mặt nước xanh và những hòn đảo đá nhỏ. Tấm biển ghi: “20 islands”.')],
  };
  T.st_long = {
    room: 'st_bay', x: 3.5, y: 5.9, npc: 'long', label: 'Bác Long', when: ['ch>=2'],
    beats: [
      { id: 'st_long_time', when: ['ch>=2', 'clue:st_real', 'clue:st_backwards'], steps: [
        say('long', 'A good police officer puts the times in order. Let’s do it together.', 'Một người công an giỏi phải xếp các việc theo đúng giờ. Mình cùng làm nhé.'),
        // From level 1 the slots have no times: the child remembers the order from the notebook.
        ['ch', { id: 'st_time', type: 'timeline', noTimes: true, items: [
          { t: '10:50', en: 'Somebody takes a copy stone at the shop and leaves a note: STAFF.' },
          { t: '11:45', en: 'Binh takes a photo of himself in the mirror wall of the Cave Room.' },
          { t: '12:10', en: 'Nam takes a photo of the real stone.' },
          { t: '12:15', en: 'Someone pushes Mr. Hung from behind.' },
          { t: '12:25', en: 'Mr. Toan buys a ticket and comes in.' },
        ] }],
        say('long', 'Good work. Now call everybody to this room, detective.', 'Giỏi lắm. Giờ cháu gọi mọi người tới phòng này đi, thám tử.'),
        ['flag', 'st_timeline'],
      ] },
    ],
    idle: [say('long', 'Hung and I are old friends. I must help him!', 'Bác với Hùng là bạn cũ. Bác phải giúp cậu ấy!')],
  };

  // Museum Hall
  T.st_rules = {
    room: 'st_hall', x: 6.2, y: 0.7, prop: 'stone_rules', w: 2.6, h: 0.8, flat: true, label: 'Bảng nội quy',
    beats: [
      { id: 'st_rules_look', steps: [
        nar('Tấm bảng nội quy lớn treo ngay giữa sảnh. Ai vào bảo tàng cũng đi ngang qua nó.'),
        vocab('rule'),
        ['lesson', 'must'],
        read('st_read_rules', 'st_rules', [
          q('st_rr1', 'Where must visitors leave their big bags?', [
            ['in the lockers', 1],
            ['in the glass cases', 'Không ai được chạm vào tủ kính, nói gì đến để túi vào đó! Nội quy ghi: “You must leave big bags in the lockers.”'],
            ['at the shop desk', 'Nội quy ghi phải để túi to vào tủ gửi đồ: “in the lockers”.'],
          ]),
          q('st_rr2', 'Can you use flash in the Phong Nha Cave Room?', [
            ['No. You mustn’t use flash there.', 1],
            ['Yes. You must use flash there.', 'Nội quy ghi “You mustn’t use flash in the Phong Nha Cave Room”: KHÔNG được dùng đèn flash ở Phòng Động.'],
            ['Yes, but only at 12:15.', 'Nội quy không nói gì về giờ giấc ở đây. Ở Phòng Động thì không bao giờ được dùng đèn flash.'],
          ]),
          q('st_rr3', 'How many doors are there for visitors?', [
            ['only one: the front door', 1],
            ['many doors', 'Nội quy ghi “There is only one door for visitors: the front door.” Chỉ có một cửa.'],
            ['two doors', 'Chỉ có một cửa ra vào: cửa trước, ngay cạnh quầy bán vé.'],
          ]),
        ], { words: ['rule', 'glass_case', 'cave'] }),
        mcq('st_q_toanrule', 'Đọc nội quy, rồi nhớ lại ông khách đeo ba lô ở tủ kính. Ông ấy làm trái nội quy ở chỗ nào?', [
          ['He’s touching the glass case, and his big bag isn’t in the lockers.', 1],
          ['He’s running in the museum.', 'Ông Toàn không chạy. Ông dí kính lúp sát mặt kính (“You mustn’t touch the glass cases”) và đeo ba lô to vào phòng (“You must leave big bags in the lockers”).'],
          ['He’s using flash in the Cave Room.', 'Không ai thấy ông dùng đèn flash. Ông chạm vào tủ kính và không gửi ba lô to.'],
        ], { words: ['rule', 'glass_case'] }),
      ] },
    ],
    idle: [['doc', 'st_rules']],
  };
  T.st_hien = {
    room: 'st_hall', x: 6.8, y: 4.5, npc: 'hien', label: 'Chị Hiền bán vé',
    beats: [
      { id: 'st_hien_talk', when: ['ch=1', 'clue:st_fake'], steps: [
        say('hien', 'Hello! I’m Hien. I sell tickets, postcards and copy stones here.', 'Chào em! Chị là Hiền. Chị bán vé, bưu thiếp và đá mô phỏng ở đây.'),
        say('me', 'The stone in the glass case is a copy stone from your shop!', 'Viên đá trong tủ kính là đá mô phỏng của cửa hàng chị!'),
        say('hien', 'From my shop? Oh no! Let’s look at my book.', 'Của cửa hàng chị á? Ôi không! Mình xem sổ của chị đi.'),
        read('st_read_book', 'st_book', [
          q('st_rb1', 'Who pays for the copy stone at 10:50?', [
            ['Somebody from the staff. There is a note: STAFF.', 1],
            ['Mr. Toan.', 'Ông Toàn chỉ mua một vé, lúc 12:25. Người lấy đá lúc 10:50 để lại tờ giấy ghi STAFF (nhân viên).'],
            ['Ms. Mai.', 'Cô Mai mua vé cho hai lớp lúc 10:30–10:55. Tờ giấy để lại ghi STAFF: một nhân viên bảo tàng.'],
          ]),
          q('st_rb2', 'What is happening at the desk from 12:12 to 12:18?', [
            ['Students of 6B are buying fourteen postcards.', 1],
            ['A man with a big bag is buying a ticket.', 'Người đàn ông đeo ba lô to mua vé lúc 12:25, không phải 12:12–12:18.'],
            ['Somebody is buying a copy stone.', 'Đá mô phỏng được lấy lúc 10:50. Lúc 12:12–12:18, lớp 6B đang mua 14 tấm bưu thiếp.'],
          ]),
          q('st_rb3', 'How many copy stones are there on the shelf now?', [
            ['nine', 1],
            ['ten', 'Lúc 8 giờ sáng có 10 viên. Lúc 10:50 có người lấy 1 viên, nên bây giờ còn 9.'],
            ['much', '“copy stones” đếm được. Hỏi “How many…?” thì trả lời bằng con số, không dùng “much”.'],
          ]),
        ], { words: ['ticket', 'stone'] }),
        ['clue', 'st_book'],
        say('hien', 'At 10:50 I’m very busy: sixty-two tickets for your classes! Somebody takes a copy stone and puts the money on my desk, with a note: STAFF. I can’t see who.', 'Lúc 10:50 chị bận lắm: sáu mươi hai vé cho lớp các em! Có người lấy một viên đá mô phỏng, để tiền lên quầy kèm một tờ giấy ghi: STAFF (nhân viên). Chị không thấy là ai.'),
        say('hien', 'There are three staff members here: Mr. Hung, Binh and me.', 'Ở đây có ba nhân viên: chú Hùng, Bình và chị.'),
        say('me', 'Ms. Hien, where are you at 12:15?', 'Chị Hiền, lúc 12 giờ 15 chị ở đâu ạ?'),
        say('hien', 'Here, at my desk. Many students from 6B are buying postcards.', 'Ở đây, ở quầy của chị. Rất nhiều học sinh lớp 6B đang mua bưu thiếp.'),
        ['stmt', 'hien_desk'],
      ] },
    ],
    idle: [say('hien', 'Postcards: five thousand dong. Copy stones: fifty thousand dong!', 'Bưu thiếp: năm nghìn đồng. Đá mô phỏng: năm mươi nghìn đồng!')],
  };
  T.st_mai = {
    room: 'st_hall', x: 13.4, y: 3.6, npc: 'mai', label: 'Cô Mai',
    idle: [say('mai', 'Lunch is at 12:30, children. But first, let’s help Mr. Hung.', 'Các em, 12 giờ 30 mình ăn trưa. Nhưng trước hết, mình giúp chú Hùng đã.')],
  };
  T.st_thuha = {
    room: 'st_hall', x: 11.4, y: 5.4, npc: 'thuha', label: 'Chị Thu Hà', when: ['ch>=2'],
    beats: [
      { id: 'st_thuha_talk', when: ['ch>=2'], steps: [
        nar('12 giờ 50. Chị Thu Hà hớt hải chạy vào sảnh, máy ảnh lủng lẳng trên cổ, tay còn cầm cuốn sổ ghi chép.'),
        say('thuha', 'Hello, detective! Sorry, I’m late. I’m at the hospital all morning. I’m interviewing a doctor for my story.', 'Chào em, thám tử! Xin lỗi, chị đến muộn. Cả buổi sáng chị ở bệnh viện. Chị đang phỏng vấn một bác sĩ để viết bài.'),
        ['stmt', 'thuha_hosp'],
        mcq('st_thuha_hosp', 'Nghe chị Thu Hà nói. Cả buổi sáng chị ở đâu?', [
          ['Ở bệnh viện, phỏng vấn một bác sĩ.', 1],
          ['Ở bảo tàng, chụp ảnh viên đá.', 'Chị nói “at the hospital”: ở bệnh viện. Chị vừa mới tới bảo tàng.'],
          ['Ở tiệm bánh nhà Lan.', 'Chị không nhắc gì tới tiệm bánh. Chị nói “at the hospital… interviewing a doctor”: ở bệnh viện, phỏng vấn một bác sĩ.'],
        ], { listen: 'I’m at the hospital all morning. I’m interviewing a doctor for my story.', speaker: 'thuha' }),
        say('thuha', 'What’s happening here? Can I see your notebook, detective?', 'Ở đây có chuyện gì thế? Chị xem sổ tay của em được không, thám tử?'),
        nar('Chị Thu Hà nhìn con hạc giấy SHOPS trong sổ tay của bạn rất lâu.'),
        say('thuha', 'A paper crane at 12:30? At 12:30 I’m at the hospital.', 'Một con hạc giấy lúc 12 giờ 30 à? Lúc 12 giờ 30 chị còn ở bệnh viện.'),
      ] },
    ],
    idle: [say('thuha', 'I’m writing a story about the old shops in Bach Dang Street.', 'Chị đang viết một bài về những cửa hàng cũ trên phố Bạch Đằng.')],
  };

  // Sand Dunes and Waterfall Room
  T.st_binh1 = {
    room: 'st_dunes', x: 11.2, y: 3.6, npc: 'binh', label: 'Anh Bình hướng dẫn viên', when: ['ch=1'],
    beats: [
      { id: 'st_binh_talk', when: ['ch=1', 'beat:st_hung_talk'], steps: [
        nar('Anh hướng dẫn viên Bình trẻ, đeo kính, mặc sơ mi trắng, nói chuyện rất có duyên. Trên túi áo có hai lỗ kim nhỏ.'),
        say('binh', 'Hello, detective! I’m Binh, the guide. This room has two wonders: the sand dunes of Mui Ne and Ban Gioc Waterfall!', 'Chào em, thám tử! Anh là Bình, hướng dẫn viên. Phòng này có hai kỳ quan: đồi cát Mũi Né và thác Bản Giốc!'),
        vocab('sand_dune', 'waterfall'),
        say('me', 'Binh, where are you at a quarter past twelve?', 'Anh Bình, lúc mười hai giờ mười lăm anh ở đâu ạ?'),
        say('binh', 'At 12:15? I’m in the Cave Room. I’m checking the lights for the afternoon groups. Look, I always take a photo for my boss.', 'Lúc 12 giờ 15 à? Anh ở Phòng Động. Anh đang kiểm tra đèn cho các đoàn buổi chiều. Xem này, anh luôn chụp một tấm ảnh gửi sếp.'),
        vocab('cave'),
        ['stmt', 'binh_cave'],
        nar('Anh Bình chìa điện thoại ra. Trong ảnh là anh Bình đứng trong Phòng Động Phong Nha, tay cầm điện thoại, áo có đeo bảng tên. Phía sau anh là chiếc đồng hồ đứng của bảo tàng và tấm biển tên phòng. Anh gửi tấm ảnh sang điện thoại của cô Mai; cô Mai cho bạn mượn điện thoại để điều tra.'),
        mcq('st_q_selfie', 'Nhìn ảnh của anh Bình. Đồng hồ phía sau anh trông như đang chỉ mấy giờ?', [
          ['It says a quarter past twelve: 12:15.', 1],
          ['It says half past twelve: 12:30.', 'Kim dài chỉ sang ngang bên phải, đúng chỗ của số 3: 15 phút. Nếu là 12:30 thì kim dài phải chỉ thẳng xuống dưới.'],
          ['It says three o’clock.', 'Kim ngắn ở gần vạch 12, kim dài ở vị trí số 3: đó là 12 giờ 15, không phải 3 giờ.'],
        ], { art: 'st_selfie', words: ['cave'] }),
        ['clue', 'st_selfie'],
        say('binh', 'See? It isn’t me. Sorry, I’m busy now. Class 6B is waiting for me!', 'Thấy chưa? Không phải anh đâu. Xin lỗi em, giờ anh bận. Lớp 6B đang đợi anh!'),
      ] },
    ],
    // In chapter 1 he has no time for cards (he talks about his badge only in chapter 2, in the Cave Room).
    show: { '*': [say('binh', 'Sorry, detective, I’m busy now. Class 6B is waiting for me!', 'Xin lỗi em, giờ anh bận. Lớp 6B đang đợi anh!')] },
    idle: [say('binh', 'Ban Gioc Waterfall is very big and beautiful. You must visit it one day!', 'Thác Bản Giốc to và đẹp lắm. Một ngày nào đó em phải đến thăm nhé!')],
  };
  T.st_sandbox = {
    room: 'st_dunes', x: 6.4, y: 2.4, prop: 'stone_sandbox', w: 3.6, h: 1.4, label: 'Hộp cát đỏ Mũi Né',
    beats: [
      { id: 'st_sand_look', when: ['ch=1'], steps: [
        nar('Trong hộp kính thấp là cát đỏ của Mũi Né, nặn thành những đồi cát nhỏ xíu. Tấm biển ghi: “RED SAND FROM MUI NE. There is a lot of sand in this box: 200 kilos! You mustn’t take the sand.”'),
        say('me', 'How much sand is there? A lot! Two hundred kilos!', 'Có bao nhiêu cát à? Nhiều lắm! Hai trăm cân!'),
        ['lesson', 'much'],
        say('me', 'Sand: how much. Stones: how many. I can remember that!', 'Cát: how much. Đá: how many. Mình nhớ được rồi!'),
      ] },
    ],
    idle: [nar('Hộp cát đỏ Mũi Né. Không ai được lấy cát mang về, dù chỉ một chút.')],
  };
  T.st_phong1 = {
    room: 'st_dunes', x: 14.4, y: 5.4, npc: 'phong', label: 'Phong', when: ['ch=1'],
    beats: [
      { id: 'st_phong_talk', when: ['ch=1', 'beat:st_hien_talk'], steps: [
        nar('Phong chạy ào tới, suýt va vào mô hình thác nước.'),
        say('binh', 'Phong! You mustn’t run in the museum!', 'Phong! Em không được chạy trong bảo tàng!'),
        say('phong', 'Sorry! Detective, I know the answer! The man with the big bag loves stones. It’s him!', 'Em xin lỗi! Thám tử, tớ biết đáp án rồi! Ông khách đeo ba lô to mê đá lắm. Chính là ông ấy!'),
        think('st_q_toan', 'Phong nói ông khách đeo ba lô là kẻ gian. Bạn trả lời Phong thế nào?', [
          ['No, Phong. Look at Ms. Hien’s book: his ticket is from 12:25.', 1],
          ['Yes. He loves stones. It’s him!', 'Mê đá chưa phải là chứng cứ. Sổ bán hàng của chị Hiền ghi ông mua vé lúc 12:25, mười phút sau khi chú Hùng bị xô.'],
          ['No, Phong. His bag is in the lockers.', 'Ông Toàn đeo ba lô vào tận phòng, không gửi tủ. Mà cái ba lô cũng không cho biết ông ở đâu lúc 12:15. Xem giờ trên vé của ông trong sổ của chị Hiền.'],
        ], { words: ['ticket'] }),
        say('phong', 'Oh. Then… the fake stone is from the shop. Ms. Hien has many copy stones. It’s her!', 'Ơ. Thế thì… viên đá giả là của cửa hàng. Chị Hiền có rất nhiều đá mô phỏng. Chính là chị ấy!'),
        say('me', 'Phong, where are you at 12:15?', 'Phong, lúc 12 giờ 15 cậu ở đâu?'),
        say('phong', 'Me? I’m at the shop desk. I’m buying a postcard from… Ms. Hien. Oh.', 'Tớ á? Tớ ở quầy cửa hàng. Tớ đang mua bưu thiếp của… chị Hiền. Ơ.'),
        say('vy', '…We’re all at the desk. Fourteen postcards.', '…Cả lớp tớ đều ở quầy. Mười bốn tấm bưu thiếp.'),
        ['stmt', 'phong_desk'],
        say('phong', 'OK, OK. I’m her alibi. It isn’t Ms. Hien.', 'Thôi được, thôi được. Tớ chính là chứng cứ ngoại phạm của chị ấy. Không phải chị Hiền.'),
        vocab('alibi'),
        mcq('st_q_alibi', 'Phong nói: “I’m her alibi.” Nghĩa là gì?', [
          ['Lúc 12:15 Phong ở cùng chị Hiền, nên chị Hiền không thể ở Phòng Vịnh Hạ Long.', 1],
          ['Phong là người đã tráo viên đá.', '“alibi” là chứng cứ ngoại phạm: bằng chứng một người đang ở NƠI KHÁC lúc vụ án xảy ra. Phong nói mình là bằng chứng cho chị Hiền.'],
          ['Phong muốn mua một viên đá mô phỏng.', 'Phong mua bưu thiếp chứ không mua đá. Phong ở cùng chị Hiền lúc 12:15, nên Phong là chứng cứ ngoại phạm của chị.'],
        ], { words: ['alibi'] }),
        write('st_w_hien', 'Ghi vào sổ tay. Viết câu: “Lúc 12 giờ 15, chị Hiền đang ở quầy của chị ấy.”', 'At 12:15, Ms. Hien is at her desk.', [
          '{At 12:15|At 12.15|At a quarter past twelve|At twelve fifteen}{,|} {Ms. Hien|Hien|she} is at her desk{| with 6B| with the students}.',
          '{At 12:15|At 12.15|At a quarter past twelve|At twelve fifteen}{,|} {Ms. Hien|Hien}’s at her desk{| with 6B}.',
          '{Ms. Hien|Hien|She} is at her desk at {12:15|12.15|a quarter past twelve|twelve fifteen}.',
          '{Ms. Hien|Hien}’s at her desk at {12:15|12.15|a quarter past twelve}.',
          '{At 12:15|At 12.15|At a quarter past twelve}{,|} {Ms. Hien|Hien|she} is at {her|the} {shop |ticket |}desk.',
        ], { words: ['alibi'] }),
        say('phong', 'But I’m still a fast detective!', 'Nhưng tớ vẫn là một thám tử nhanh nhạy đấy nhé!'),
      ] },
    ],
    idle: [say('phong', 'A good detective is fast. I’m very fast… but sometimes I’m wrong.', 'Thám tử giỏi thì phải nhanh. Tớ nhanh lắm… nhưng đôi khi tớ sai.')],
  };
  T.st_vy = {
    room: 'st_dunes', x: 6.5, y: 6.8, npc: 'vy', label: 'Vy',
    beats: [
      { id: 'st_vy_hello', when: ['ch=1'], steps: [
        nar('Vy đứng một mình ở đầu bên phải chiếc ghế dài, lặng lẽ gấp một tờ giấy trắng. Thấy bạn, Vy ngẩng lên, mỉm cười rất khẽ.'),
        say('me', 'Hi, Vy. Do you like the museum?', 'Chào Vy. Cậu có thích bảo tàng không?'),
        say('vy', 'Yes. I like the old things.', 'Có. Tớ thích những thứ cũ.'),
      ] },
    ],
    idle: [nar('Vy cúi đầu gấp giấy. Những ngón tay nhỏ gấp thoăn thoắt, không nói gì.')],
  };

  // Phong Nha Cave Room
  // "Đưa ra…" the photo to the mirror wall: it looks right again, and the child reads the clock. It works once
  // Phong has seen the backwards letters (he is the one who cries "backwards!", as in Season 1).
  T.st_mirror = {
    room: 'st_cave', x: 11, y: 0.7, prop: 'stone_mirror', w: 6, h: 0.9, flat: true, label: 'Bức tường gương',
    show: {
      st_selfie: { when: ['beat:st_phong_mirror'], steps: [
        nar('Bạn giơ điện thoại lên trước bức tường gương. Trong gương, tấm ảnh quay lại đúng chiều: bảng tên ghi BINH, tấm biển ghi PHONG NHA CAVE. Còn chiếc đồng hồ không có số…'),
        think('st_q_realtime', 'Nhìn tấm ảnh trong gương. Đồng hồ chỉ mấy giờ?', [
          ['It’s a quarter to twelve: 11:45.', 1],
          ['It’s a quarter past twelve: 12:15.', '12:15 là giờ “trông thấy” trong ảnh bị ngược. Soi vào gương thì kim dài chỉ sang trái (vị trí số 9): 45 phút; kim ngắn ở gần vạch 12 nhưng chưa tới. Đó là 11 giờ 45.'],
          ['It’s half past eleven: 11:30.', 'Nếu là 11:30 thì kim dài phải chỉ thẳng xuống dưới. Ở đây kim dài chỉ sang trái, vị trí số 9: 11 giờ 45.'],
        ], { art: 'st_backwards', words: ['mirror', 'backwards'] }),
        ['clue', 'st_backwards'],
        think('st_q_alibi2', 'Bây giờ, tấm ảnh còn chứng minh được lúc 12:15 anh Bình ở Phòng Động không?', [
          ['Không. Ảnh chụp lúc 11:45, nên lúc 12:15 không ai biết anh ấy ở đâu.', 1],
          ['Có. Đồng hồ trong ảnh chỉ 12:15.', '12:15 chỉ là giờ trông thấy trong ảnh bị ngược. Soi vào gương thì đồng hồ chỉ 11:45: ảnh chụp lúc 11:45.'],
          ['Có. Lúc 12:15 cả lớp 6B ở cùng anh ấy.', 'Lúc 12:15 lớp 6B đang mua bưu thiếp ở quầy chị Hiền (sổ bán hàng: 12:12–12:18).'],
        ], { words: ['alibi'] }),
        say('phong', 'The letters are my idea, and the mirror is your idea. We are a great team!', 'Chữ ngược là tớ thấy, còn cái gương là cậu nghĩ ra. Chúng mình là một đội cừ khôi!'),
      ] },
      '*': [nar('Bạn nhìn vào bức tường gương. Trong gương chỉ có bạn và Phòng Động, dài gấp đôi.')],
    },
    idle: [nar('Một bức tường gương thật lớn. Nhờ tấm gương, Phòng Động trông dài gấp đôi. Tấm biển nhỏ ghi: “MIRROR WALL: The cave looks very big!”')],
  };
  T.st_clock = {
    room: 'st_cave', x: 11, y: 6.9, prop: 'stone_clock', w: 0.9, h: 1.0, label: 'Đồng hồ đứng',
    idle: [nar('Chiếc đồng hồ đứng bằng gỗ, quay mặt về phía bức tường gương, nên từ đây bạn chỉ thấy lưng nó. Mặt đồng hồ không có số, chỉ có những vạch nhỏ.')],
  };
  // Binh in chapter 2. The child shows him the badge; he says when he loses it; the child shows him his own photo.
  T.st_binh2 = {
    room: 'st_cave', x: 15.2, y: 5.2, npc: 'binh', label: 'Anh Bình', when: ['ch>=2'],
    show: {
      st_badge: [
        nar('Anh Bình đang ở trong Phòng Động, bật tắt mấy ngọn đèn hắt lên vách đá. Phong đứng gần đó, khoanh tay quan sát.'),
        say('me', 'Binh, is this your name badge? It’s under Mr. Hung’s chair.', 'Anh Bình, đây có phải bảng tên của anh không? Nó nằm dưới ghế của chú Hùng.'),
        say('binh', 'My badge! Thank you! I lose it at eleven o’clock, on the tour. We’re all in the Ha Long Bay Room at eleven.', 'Bảng tên của anh! Cảm ơn em! Anh đánh rơi nó lúc 11 giờ, lúc dẫn đoàn. Lúc 11 giờ cả đoàn đều ở Phòng Vịnh Hạ Long mà.'),
        ['stmt', 'binh_badge'],
      ],
      st_selfie: { when: ['stmt:binh_badge'], steps: [
        say('me', 'Binh, look at your photo. You’re in the Cave Room, and you’re wearing your badge. The tour is in the Cave Room at 11:30, after the Ha Long Bay Room.', 'Anh Bình, anh xem ảnh của anh này. Anh đang ở Phòng Động, và anh vẫn đeo bảng tên. Đoàn tới Phòng Động lúc 11:30, sau Phòng Vịnh Hạ Long.'),
        say('binh', 'OK, OK… maybe not at eleven. But at 12:15 I’m here, in the Cave Room! Look at the clock in my photo!', 'Thôi được… có thể không phải lúc 11 giờ. Nhưng lúc 12 giờ 15 anh ở đây, trong Phòng Động! Cứ nhìn đồng hồ trong ảnh của anh mà xem!'),
        ['flag', 'st_binh_lie'],
      ] },
      '*': [say('binh', 'Sorry, detective. I’m busy with the lights.', 'Xin lỗi em, anh đang bận với mấy ngọn đèn.')],
    },
    idle: [say('binh', 'The lights in the Cave Room are OK now…', 'Đèn ở Phòng Động ổn rồi…')],
  };
  T.st_phong2 = {
    room: 'st_cave', x: 8.6, y: 3.4, npc: 'phong', label: 'Phong', when: ['ch>=2'],
    beats: [
      { id: 'st_phong_mirror', when: ['ch>=2', 'flag:st_binh_lie'], steps: [
        say('phong', 'Detective, can I see Binh’s photo again?', 'Thám tử, cho tớ xem lại ảnh của anh Bình được không?'),
        nar('Phong cầm điện thoại của cô Mai, nhìn tấm ảnh thật lâu, nhíu mày, rồi bỗng reo lên.'),
        say('phong', 'Look at his badge in the photo! H… N… I… B! The letters are backwards!', 'Nhìn bảng tên của anh ấy trong ảnh kìa! H… N… I… B! Chữ bị ngược!'),
        vocab('backwards'),
        say('phong', 'And the sign behind him: EVAC… It’s CAVE, backwards!', 'Còn tấm biển phía sau anh ấy nữa: EVAC… Là chữ CAVE viết ngược!'),
        think('st_q_backwards', 'Mọi chữ trong ảnh đều bị ngược. Điều đó cho biết gì về bức ảnh?', [
          ['It’s a photo in a mirror. Binh is in front of the mirror wall.', 1],
          ['Binh can’t write.', 'Chữ trên bảng tên được in sẵn, đâu phải anh Bình viết. Chữ ngược vì đó là ảnh chụp vào gương: trong gương, trái thành phải.'],
          ['The photo is from a museum in another country.', 'Tấm biển ghi PHONG NHA CAVE, chỉ là bị ngược. Ảnh chụp ngay ở đây, vào bức tường gương.'],
        ], { art: 'st_selfie', words: ['backwards', 'mirror'] }),
        vocab('mirror'),
        say('phong', 'A photo in a mirror! But what time is it in the photo?', 'Ảnh chụp vào gương! Nhưng thật ra trong ảnh là mấy giờ?'),
      ] },
    ],
    idle: [say('phong', 'I’m watching Binh. A good detective watches everything!', 'Tớ đang để mắt tới anh Bình. Thám tử giỏi phải quan sát mọi thứ!')],
  };

  // ---- chapters -----------------------------------------------------------------------------------
  // From level 1 the top bar shows the chapter question (q, qVi); the goals stay hidden conditions that end
  // the chapter. hints2 = the three rungs of "Hỏi bác Long" for each goal (a place, two cards, one piece).
  C.chapters = [
    {
      title: 'The Stone in the Glass Case', titleVi: 'Viên đá trong tủ kính',
      q: 'Is the stone in the glass case real? Where is everybody at 12:15?',
      qVi: 'Viên đá trong tủ có phải đá thật không? Lúc 12:15 mọi người ở đâu?',
      recap: 'Thứ Sáu, lớp 6A và 6B đi tham quan triển lãm “Kỳ quan thiên nhiên Việt Nam” ở bảo tàng. 12 giờ, anh Bình cho cả đoàn nghỉ tự do. Khoảng 12 giờ 20, Lan thấy chú bảo vệ Hùng nằm cạnh tủ kính: chú bị xô ngã từ phía sau, ngất một lúc rồi tỉnh, không bị thương. Rồi ông khách Toàn kêu lên: viên đá quý từ vịnh Hạ Long trong tủ kính là đá giả!',
      goals: [
        { text: 'Hỏi chú Hùng, xem tủ kính và sàn nhà quanh tủ', done: ['beat:st_hung_talk', 'clue:st_fake', 'clue:st_crane'],
          hints: ['Chú Hùng đang nghỉ cạnh ghế dài. Hãy hỏi chú, rồi nhìn thật kỹ cái tủ kính giữa phòng, cả dưới chân tủ nữa.', 'Ở Phòng Vịnh Hạ Long, bấm vào chú Hùng đứng ở đầu bên trái chiếc ghế dài, góc dưới bên trái. Rồi bấm vào tủ kính ở giữa phòng, phía trên; cuối cùng bấm vào con hạc giấy trên sàn, sát chân tủ bên trái.'],
          hints2: [{ where: 'Phòng này còn vài chỗ cháu chưa xem kỹ: người bị xô, cái tủ, và cả sàn nhà quanh tủ.' }, { reveal: 'Sát chân tủ kính bên trái có một con hạc giấy nhỏ. Còn tủ kính thì có một tấm thẻ trên nóc.' }] },
        { text: 'Hỏi ông khách đeo ba lô và hỏi Nam', done: ['stmt:toan_time', 'clue:st_namphoto'],
          hints: ['Ông khách đeo ba lô to đứng ngay cạnh tủ kính. Nam đeo kính, cầm máy ảnh. Hỏi chú Hùng và xem tủ kính trước đã.', 'Ở Phòng Vịnh Hạ Long, bấm vào ông khách đứng ngay bên trái tủ kính. Rồi bấm vào Nam đứng bên phải chiếc ghế của chú bảo vệ.'],
          hints2: [{ where: 'Trong phòng này còn hai người cháu chưa hỏi: một ông khách và một bạn có máy ảnh.' }, { compare: ['st_namphoto', 'hung_time'] }, { reveal: 'Nam có một tấm ảnh chụp viên đá. Máy ảnh của bạn ấy luôn ghi giờ.' }] },
        { text: 'Ra sảnh: đọc nội quy và hỏi chị bán vé', done: ['beat:st_rules_look', 'clue:st_book'],
          hints: ['Sảnh là cửa ghi “Hall” ở tường bên trái Phòng Vịnh Hạ Long. Ở đó có bảng nội quy và chị bán vé.', 'Ở sảnh, bấm vào tấm bảng nội quy trên tường phía trên, bên trái cửa “Sand Dunes Room”. Rồi bấm vào chị Hiền đứng sau quầy bán vé, ở phía dưới, ngay bên trái cửa ra vào.'],
          hints2: [{ where: 'Ở sảnh có một tấm bảng ai cũng đi ngang qua, và một người bán vé.' }, { compare: ['st_fake', 'st_book'] }, { reveal: 'Viên đá giả có nhãn MUSEUM SHOP. Hỏi chị bán vé ở sảnh, chị có sổ bán hàng.' }] },
        { text: 'Sang Phòng Đồi Cát: hỏi anh hướng dẫn viên, xem hộp cát, nói chuyện với Phong', done: ['clue:st_selfie', 'beat:st_sand_look', 'stmt:phong_desk'],
          hints: ['Phòng Đồi Cát là cửa ghi “Sand Dunes Room” ở tường trên của sảnh. Hỏi chị Hiền trước khi gặp Phong.', 'Ở Phòng Đồi Cát, bấm vào anh Bình đeo kính, áo trắng, đứng giữa phòng; rồi bấm vào hộp cát đỏ ở phía trên bên trái; cuối cùng bấm vào Phong ở phía dưới bên phải.'],
          hints2: [{ where: 'Phòng Đồi Cát còn một người lớn, một cái hộp và một bạn lớp 6B cháu chưa gặp.' }, { compare: ['phong_desk', 'st_book'] }, { reveal: 'Hỏi Phong xem lúc 12:15 bạn ấy ở đâu.' }] },
      ],
      end: [
        nar('12 giờ 40. Cô Mai gọi mọi người ra sảnh. Đúng lúc ấy, cửa kính mở ra: bác Long, bác bảo vệ trường, bước vào. Hôm nay bác tới thăm ông bạn cũ là chú Hùng, tiện tay bê luôn một thùng cơm hộp cho hai lớp.'),
        say('long', 'Lunch for the children! And Hung, I’m here to see you, my old friend… Hung? Are you OK?', 'Cơm trưa cho các cháu đây! Còn Hùng, tôi tới thăm cậu đây, ông bạn cũ… Hùng? Cậu có sao không?'),
        say('hung', 'Long! I’m OK. Don’t worry.', 'Anh Long! Tôi không sao. Anh đừng lo.'),
        nar('Bác Long kể: hơn hai mươi năm trước, bác và chú Hùng cùng làm công an ở thành phố này. Rồi cả hai nghỉ hưu: bác Long về làm bảo vệ trường, chú Hùng về làm bảo vệ bảo tàng. Hai ông bạn già vẫn hay ngồi uống trà với nhau.'),
        say('long', 'Detective, I have a secret. I’m a retired police officer. Hung and I are old friends.', 'Thám tử, bác có một bí mật. Bác là công an đã nghỉ hưu. Bác và chú Hùng là bạn cũ.'),
        vocab('police_officer'),
        say('long', 'Do you remember the thin wire at the restaurant? I know that trick from my old job.', 'Cháu còn nhớ sợi dây thép nhỏ ở nhà hàng không? Bác biết mẹo đó là nhờ công việc cũ.'),
        mcq('st_q_long', 'Bác Long nói: “I’m a retired police officer.” Nghĩa là gì?', [
          ['Bác Long từng là công an, bây giờ đã nghỉ hưu.', 1],
          ['Bác Long đang làm công an ở bảo tàng.', '“retired” là đã nghỉ hưu. Bác từng là công an, giờ bác làm bảo vệ trường.'],
          ['Bác Long là hướng dẫn viên của bảo tàng.', 'Hướng dẫn viên là anh Bình. Bác Long nói mình là “police officer” (công an) đã nghỉ hưu.'],
        ], { words: ['police_officer'] }),
        say('long', 'Now, let’s look at your notebook. Three people, three alibis. Who or what says so?', 'Nào, mình xem sổ tay của cháu nhé. Ba người, ba chứng cứ ngoại phạm. Ai hoặc cái gì chứng minh điều đó?'),
        // The chapter report of this release: the child fills the last column of the table, with no lead-in.
        read('st_read_alibi', 'st_alibi', [
          q('st_ra1', 'Mr. Toan is in the café at 12:15. What says so?', [
            ['Ms. Hien’s book: his ticket is from 12:25.', 1],
            ['Nam’s photo.', 'Ảnh của Nam chụp viên đá lúc 12:10, trong ảnh không có ông Toàn. Sổ bán hàng của chị Hiền ghi vé của ông mua lúc 12:25.'],
            ['His big bag.', 'Cái ba lô không cho biết ông ở đâu lúc 12:15. Sổ bán hàng của chị Hiền ghi vé của ông mua lúc 12:25.'],
          ], { deduce: true }),
          q('st_ra2', 'Ms. Hien is at her desk at 12:15. Who says so?', [
            ['Phong, Vy and her book: fourteen postcards for 6B.', 1],
            ['Mr. Toan.', 'Lúc 12:15 ông Toàn còn ở quán cà phê, ông vào lúc 12:25. Phong, Vy và sổ bán hàng (12:12–12:18, lớp 6B mua bưu thiếp) mới chứng minh được.'],
            ['Mr. Hung.', 'Lúc 12:15 chú Hùng ở Phòng Vịnh Hạ Long và bị xô ngã. Phong, Vy và sổ bán hàng mới chứng minh chị Hiền ở quầy.'],
          ], { deduce: true }),
          q('st_ra3', 'Binh is in the Cave Room at 12:15. What says so?', [
            ['Only his photo: the clock in it says 12:15.', 1],
            ['Ms. Mai and the students.', 'Lúc 12:15 cả đoàn đang nghỉ tự do, không ai ở cùng anh Bình. Chỉ có tấm ảnh của anh.'],
            ['Ms. Hien’s book.', 'Sổ bán hàng không ghi gì về anh Bình lúc 12:15. Chỉ có tấm ảnh của anh, đồng hồ trong ảnh chỉ 12:15.'],
          ], { deduce: true }),
        ], { words: ['alibi'] }),
        say('long', 'A good detective must check every alibi. And a good detective mustn’t believe everything.', 'Thám tử giỏi phải kiểm tra mọi chứng cứ ngoại phạm. Và thám tử giỏi không được tin tất cả mọi điều.'),
        order('st_order_must', 'Xếp lại lời bác Long dặn: “Một thám tử phải kiểm tra mọi chứng cứ ngoại phạm.”', 'A detective must check every alibi.', { extra: ['mustn’t'], words: ['alibi'] }),
        say('long', 'From today, I can help you. You can always come and talk to me.', 'Từ hôm nay, bác sẽ giúp cháu. Lúc nào cháu cũng có thể đến nói chuyện với bác.'),
        say('phong', 'A police officer! Cool! Can I be a police officer too?', 'Công an á! Tuyệt quá! Cháu cũng làm công an được không ạ?'),
        say('long', 'First, you must eat your lunch, Phong!', 'Trước hết, cháu phải ăn cơm trưa đã, Phong!'),
        ['chapter'],
      ],
    },
    {
      title: 'Backwards!', titleVi: 'Ngược rồi!',
      q: 'Who pushes Mr. Hung? Where is the real stone?',
      qVi: 'Ai đã xô chú Hùng? Viên đá thật đang ở đâu?',
      recap: 'Viên đá trong tủ là đá mô phỏng của cửa hàng bảo tàng. Ảnh của Nam lúc 12:10 vẫn có viên đá có đường trắng; lúc 12:15 chú Hùng bị xô ngã. Sổ của chị Hiền ghi: 10:50 có người lấy một viên đá mô phỏng và để lại tờ giấy STAFF; 12:12–12:18 lớp 6B mua bưu thiếp; 12:25 ông Toàn mua vé. Anh Bình có một tấm ảnh: đồng hồ phía sau anh chỉ 12:15. Bác Long, công an đã nghỉ hưu, bạn cũ của chú Hùng, nhắc: “Thám tử phải kiểm tra mọi chứng cứ ngoại phạm.”',
      goals: [
        { text: 'Gặp chị Thu Hà vừa tới sảnh', done: ['beat:st_thuha_talk'],
          hints: ['Chị Thu Hà vừa tới, đang đứng giữa sảnh với chiếc máy ảnh.', 'Ở sảnh, bấm vào chị Thu Hà đứng ở nửa dưới của sảnh, ngay phía trên cửa ra vào, bên phải quầy bán vé.'],
          hints2: [{ where: 'Có người vừa tới sảnh bảo tàng.' }, { reveal: 'Chị Thu Hà đang đứng giữa sảnh.' }] },
        { text: 'Xem gầm ghế của chú bảo vệ', done: ['clue:st_badge'],
          hints: ['Lúc ngã, chú Hùng ở ngay cạnh tủ kính và chiếc ghế của chú. Nhìn xuống dưới gầm ghế xem.', 'Ở Phòng Vịnh Hạ Long, bấm vào chiếc ghế gỗ của chú bảo vệ, ngay bên phải tủ kính.'],
          hints2: [{ where: 'Cháu đã nhìn kỹ dưới các đồ đạc quanh tủ kính chưa?' }, { reveal: 'Nhìn dưới gầm ghế của chú bảo vệ, cạnh tủ kính.' }] },
        { text: 'Đưa tấm bảng tên cho anh Bình, rồi đưa anh xem tấm ảnh của chính anh', done: ['flag:st_binh_lie'],
          hints: ['Anh Bình đã sang Phòng Động Phong Nha. Đứng cạnh anh, bấm “Đưa ra…” (phím F) và chọn tấm bảng tên. Nghe anh nói xong, đưa anh tấm ảnh của chính anh.', 'Phòng Động là cửa ghi “Phong Nha Cave Room” ở tường trái của sảnh. Đứng cạnh anh Bình ở phía bên phải phòng, bấm “Đưa ra…”, chọn “bảng tên của anh Bình”; rồi bấm “Đưa ra…” lần nữa, chọn “bức ảnh của anh Bình”.'],
          hints2: [{ where: 'Chủ của tấm bảng tên đang ở Phòng Động. Cứ đưa nó ra.' }, { compare: ['binh_badge', 'st_selfie'] }, { reveal: 'Trong tấm ảnh chụp ở Phòng Động, người đó vẫn đeo bảng tên. Đưa tấm ảnh cho chính người ấy.' }] },
        { text: 'Cùng Phong xem lại tấm ảnh, rồi soi tấm ảnh vào bức tường gương', done: ['clue:st_backwards'],
          hints: ['Phong ở Phòng Động muốn xem lại tấm ảnh. Nghe Phong nói xong, mang tấm ảnh tới bức tường gương.', 'Ở Phòng Động, bấm vào Phong ở nửa trên của phòng. Rồi đứng trước bức tường gương, bấm “Đưa ra…”, chọn “bức ảnh của anh Bình”.'],
          hints2: [{ where: 'Phong ở Phòng Động đang muốn xem lại tấm ảnh.' }, { compare: ['st_selfie', 'binh_cave'] }, { reveal: 'Chữ trong ảnh bị ngược. Đứng trước bức tường gương rồi đưa tấm ảnh ra.' }] },
        { text: 'Tìm viên đá thật', done: ['clue:st_real'],
          hints: ['Kẻ gian không mang viên đá ra ngoài được. Nhớ lại phim mở đầu: cái bóng dừng lại ở đâu? Giấu một viên đá ở đâu thì khó tìm nhất?', 'Ở Phòng Vịnh Hạ Long, bấm vào mô hình vịnh Hạ Long (cái bàn có nước xanh và những hòn đảo nhỏ) ở giữa phía dưới phòng.'],
          hints2: [{ where: 'Viên đá thật chưa ra khỏi bảo tàng. Nhớ lại phim mở đầu: cái bóng dừng lại ở đâu?' }, { compare: ['st_fake', 'st_namphoto'] }, { reveal: 'Đếm các hòn đảo trong mô hình vịnh Hạ Long.' }] },
        { text: 'Cùng bác Long xếp lại các việc theo thứ tự', done: ['flag:st_timeline'],
          hints: ['Bác Long muốn cùng bạn xếp các việc từ sáng tới trưa. Sổ tay đã đủ giờ giấc.', 'Ở Phòng Vịnh Hạ Long, bấm vào bác Long đứng bên phải chú Hùng, góc dưới bên trái.'],
          hints2: [{ where: 'Bác đang chờ cháu ở Phòng Vịnh Hạ Long đây.' }, { reveal: 'Nói chuyện với bác ở Phòng Vịnh Hạ Long, rồi xếp các việc theo thứ tự.' }] },
      ],
      end: [
        nar('Mọi người tập trung ở Phòng Vịnh Hạ Long: cô Mai, chú Hùng, bác Long, ông Toàn, chị Hiền, anh Bình, Lan, Nam, Phong, Vy và chị Thu Hà.'),
        say('hung', 'Detective, do you know the answer?', 'Thám tử, cháu biết đáp án rồi chứ?'),
        // Accuse v2: the person and two cards of different kinds. The STAFF line of the shop book is true but not
        // enough alone (Ms. Hien is staff too), so it is "weak"; Binh's own photo alone seems to prove him innocent.
        ['ch', { id: 'st_who', type: 'accuse', q: 'Ai đã xô chú Hùng và tráo viên đá? Thẻ nào chứng minh?',
          who: ['binh', 'toan', 'hien'], culprit: 'binh', whoQ: '1. Người đó là ai?',
          evid: ['st_fake', 'st_crane', 'st_namphoto', 'st_book', 'st_selfie', 'st_badge', 'st_backwards', 'st_real'],
          groups: { time: ['st_namphoto', 'st_book', 'st_selfie', 'st_backwards'], place: ['st_badge', 'st_real'], object: ['st_fake', 'st_crane'] },
          ev: ['st_backwards', 'st_badge'], weak: ['st_book', 'st_selfie'], need: 2,
          excludes: { st_book: ['toan', 'hien'] },
          whyWho: {
            toan: ['Look at the shop book again.', 'Xem lại sổ bán hàng của chị Hiền đi.'],
            hien: ['Who is at the shop desk at 12:15?', 'Lúc 12:15 ai đứng ở quầy cùng chị Hiền?'],
          },
          whyEv: 'Thẻ này chưa nối kẻ gian với một người cụ thể. Hãy chọn thẻ phá được chứng cứ ngoại phạm của một người, hoặc cho thấy người đó đã ở ngay cạnh tủ kính.',
          whyE: {
            st_fake: 'Viên đá giả cho biết kẻ gian dùng đá mô phỏng của cửa hàng bảo tàng, nhưng chưa cho biết là ai.',
            st_crane: 'Con hạc giấy là một bí ẩn khác. Nó không cho biết ai tráo viên đá.',
            st_namphoto: 'Ảnh của Nam cho biết lúc 12:10 viên đá vẫn là đá thật, nên viên đá bị tráo sau 12:10. Nó không chỉ ra là ai.',
            st_real: 'Tìm được viên đá thật cho biết kẻ gian giấu nó ở đâu để sau này quay lại lấy, nhưng chưa cho biết là ai.',
          },
          why: 'Đúng rồi! Soi tấm ảnh vào gương thì chiếc đồng hồ không số chỉ 11:45, không phải 12:15: lúc 12:15 anh Bình không có chứng cứ ngoại phạm. Còn bảng tên của anh nằm dưới ghế chú Hùng, ngay cạnh tủ kính: lúc ngã, chú túm phải áo sơ mi trắng của anh, kim cài gãy. Anh nói đánh rơi nó lúc 11 giờ, nhưng trong ảnh chụp ở Phòng Động sau đó anh vẫn đeo. Người tráo viên đá chính là anh Bình!' }],
        say('binh', 'Yes… it’s me. I need money. I’m so sorry, Mr. Hung.', 'Vâng… là em. Em cần tiền. Em xin lỗi chú Hùng nhiều lắm.'),
        nar('Bình kể hết. Anh nợ một khoản tiền lớn, không biết lấy đâu ra mà trả, nên định bán viên đá cho một tiệm đồ cổ ở thành phố xa. Lúc 10 giờ 50, khi chị Hiền đang bận bán vé, anh lấy một viên đá mô phỏng, để tiền lại với tờ giấy STAFF. Lúc 11 giờ 45, khi đoàn sang Phòng Đồi Cát, anh ở lại Phòng Động, đứng trước bức tường gương tự chụp một tấm ảnh, phía sau là chiếc đồng hồ không có số: anh biết trong gương, 11:45 trông y như 12:15. 12 giờ 15, giữa giờ nghỉ tự do, chẳng ai để ý một anh hướng dẫn viên đi lại trong bảo tàng. Anh lẻn vào Phòng Vịnh Hạ Long, xô chú Hùng từ phía sau, lấy chìa khoá mở tủ, tráo viên đá, rồi giấu viên đá thật giữa những hòn đảo của mô hình, định tối nay quay lại lấy. Anh không ngờ lúc ngã, chú Hùng túm phải áo mình làm rơi tấm bảng tên.'),
        say('binh', 'I never want to hurt you, Mr. Hung. I’m really sorry.', 'Em không bao giờ muốn làm chú đau. Em thật sự xin lỗi.'),
        mcq('st_why_mirror', 'Vì sao anh Bình chụp ảnh vào bức tường gương, với chiếc đồng hồ không có số phía sau?', [
          ['Để trong ảnh, 11:45 trông giống 12:15: một chứng cứ ngoại phạm giả.', 1],
          ['Để gửi sếp một tấm ảnh thật đẹp về đèn trong hang.', 'Đó chỉ là lời anh Bình nói. Thật ra anh cần một tấm ảnh có đồng hồ “chỉ” 12:15 để làm chứng cứ ngoại phạm giả.'],
          ['Vì Phòng Động quá tối, không chụp thẳng được.', 'Anh vẫn chụp được, ảnh rất rõ. Anh chọn gương vì trong gương, đồng hồ không số chỉ 11:45 sẽ trông như 12:15.'],
        ], { words: ['mirror'] }),
        say('hung', 'Binh, you mustn’t take things from the museum. It’s wrong. Now you must tell the police everything.', 'Bình, cháu không được lấy đồ của bảo tàng. Như thế là sai. Bây giờ cháu phải kể hết với công an.'),
        nar('Bác Long gọi điện cho công an phường. Bình cúi đầu đi theo hai chú công an. Chú Hùng tự tay đặt viên đá thật trở lại tủ kính, trên tấm nhung đỏ, cạnh sáu vỏ sò. Đường trắng hình chiếc thuyền nhỏ lại sáng lên dưới ánh đèn.'),
        write('st_w_truth', 'Viết vào sổ tay bài học hôm nay: “Chúng ta phải nói sự thật.”', 'We must tell the truth.', [
          '{We|You|Everybody|Everyone|People} must {always |}tell the truth{|, Binh}.',
          '{Binh, |}{we|you} must {always |}tell the truth.',
        ]),
        say('phong', 'Detective… the backwards letters are MY idea, right?', 'Thám tử… vụ chữ ngược là ý của TỚ, đúng không?'),
        say('me', 'Yes, Phong. It’s your idea. You’re a good detective.', 'Đúng rồi, Phong. Là ý của cậu. Cậu là một thám tử giỏi.'),
        say('phong', 'No. We’re good detectives. Together!', 'Không. Chúng mình là những thám tử giỏi. Cùng nhau!'),
        say('lan', 'And the paper crane… SAVE THE OLD SHOPS. Who folds these cranes? And who wants to save the old shops?', 'Còn con hạc giấy… SAVE THE OLD SHOPS (Hãy cứu những cửa hàng cũ). Ai gấp những con hạc này nhỉ? Và ai muốn cứu những cửa hàng cũ?'),
        say('thuha', 'I’m writing a story about the old shops in Bach Dang Street. Can I write about the museum too?', 'Chị đang viết bài về những cửa hàng cũ trên phố Bạch Đằng. Chị viết thêm về chuyện ở bảo tàng được không?'),
        say('me', 'Yes, please!', 'Dạ, chị viết đi ạ!'),
        say('long', 'Well done, detective. An old police officer has many stories. Come and see me after school.', 'Giỏi lắm, thám tử. Một ông công an già có rất nhiều chuyện để kể. Tan học thì ghé chỗ bác nhé.'),
        nar('Bạn nhìn quanh. Ở góc phòng, Vy lặng lẽ gấp một tờ giấy trắng, rồi cất vội vào ba lô. SAVE… THE… OLD… SHOPS… Câu ấy vẫn còn thiếu một đoạn. Hãy xem Bảng điều tra ở nhà bạn.'),
        ['finish'],
      ],
    },
  ];
})();
