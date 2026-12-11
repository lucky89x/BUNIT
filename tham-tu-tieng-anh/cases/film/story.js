// Case "The Match That Never Was" — the story: who stands where, what they say, the challenges, the two chapters.
// Grammar up to Unit 7: Wh- questions, and / but / so / because, TV programmes. No past tense. Quan gets a small
// electric shock and faints for a moment; the ambulance people check him, his hand has a bandage, and he is OK.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.film;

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
  // The film before the case (js/core/opening.js): Friday at eight, in the rain, a figure in a long raincoat
  // comes up into the closed projection room, does something to the cable and drops a piece of paper under the
  // table without seeing it. Saturday at 8:10, Quan touches the cable: a flash, the picture shakes, he falls and
  // is OK. Fair for sharp eyes: a long raincoat, the cable, a paper under the table. Nobody is named but Quan.
  C.opening = {
    room: 'fm_booth', when: ['Friday, 8:00 p.m.', 'Thứ Sáu, 8 giờ tối'], light: 0.6,
    cast: {
      quan: { x: 10, y: 8.4, dir: 'up', hidden: true },
      culprit: { x: 10, y: 8.4, dir: 'up', hidden: true },
    },
    items: { page: { prop: 'film_page', x: 9.0, y: 3.0, w: 0.5, h: 0.3, hidden: true } },
    steps: [
      ['sfx', 'tense'],
      ['line', 'Friday evening. It’s raining, and the old cinema is closed.', 'Tối thứ Sáu. Trời đang mưa, rạp chiếu phim cũ đóng cửa.'],
      ['sfx', 'creak'], ['show', 'culprit'],
      ['walk', 'culprit', [[10, 6.2], [10.6, 3.6]], 1.4],
      ['line', 'Someone in a long raincoat is in the projection room.', 'Có ai đó mặc áo mưa dài đang ở trong phòng máy chiếu.'],
      ['face', 'culprit', 'up'], ['sfx', 'click'], ['wait', 0.6],
      ['line', 'Snip! Something happens to the projector cable…', 'Tách! Có chuyện gì đó với dây điện của máy chiếu…'],
      ['show', 'page'], ['fall', 'page', 9.0, 3.0],
      ['line', 'A piece of paper falls under the table. The figure doesn’t see it.', 'Một mẩu giấy rơi xuống gầm bàn. Cái bóng không nhìn thấy.'],
      ['walk', 'culprit', [[10, 6.2], [10, 8.4]], 2.0],
      ['hide', 'culprit'], ['sfx', 'creak'],
      ['light', 0.1],
      ['line', 'Saturday morning, ten past eight. Quan, the technician, turns on the projector.', 'Sáng thứ Bảy, 8 giờ 10. Anh Quân, kỹ thuật viên, bật máy chiếu.'],
      ['show', 'quan'],
      ['walk', 'quan', [[10, 6.2], [10.6, 3.6]], 1.6],
      ['together', ['flash'], ['shake', 0.7], ['sfx', 'thud']],
      ['line', 'Zap! A small electric shock! Quan falls down.', 'Xẹt! Điện giật nhẹ! Anh Quân ngã xuống.'],
      ['line', 'Quan closes his eyes for a moment. Then he opens them. He’s OK, but his hand hurts.', 'Anh Quân ngất đi một lúc. Rồi anh mở mắt ra. Anh không sao, chỉ đau tay.'],
      ['wait', 0.5], ['clear'],
    ],
  };

  C.intro = [
    nar('Sáng thứ Bảy. Rạp Sao Mai, rạp chiếu phim sáu mươi năm tuổi ở cuối phố Bạch Đằng, hôm nay chiếu miễn phí một bộ phim tài liệu cho lớp 6A và 6B. Cô Mai dẫn hai lớp tới rạp lúc 8 giờ 25.'),
    ['doc', 'fm_flyer'],
    vocab('cinema', 'documentary'),
    nar('Nhưng vừa tới cửa, bạn đã thấy một chiếc xe cấp cứu đỗ trước rạp. Trong sảnh, anh kỹ thuật viên Quân đang nghỉ bên chiếc ghế dài, tay phải quấn băng trắng.'),
    nar('Lúc 8 giờ 10, anh Quân bị điện giật nhẹ khi bật máy chiếu, ngất đi một lúc. Các cô chú cấp cứu đã khám rất kỹ: anh chỉ bị bỏng nhẹ ở tay, đã được băng lại. Anh không sao, chỉ cần nghỉ một lát.'),
    vocab('electric_shock'),
    say('quan', 'I’m OK, children. Really. Only my hand hurts a little.', 'Anh không sao đâu các em. Thật đấy. Chỉ hơi đau tay một chút thôi.'),
    say('quan', 'But my film! It’s on at nine o’clock!', 'Nhưng còn bộ phim của anh! Chín giờ là chiếu rồi!'),
    say('mai', 'Don’t worry, Quan. Mr. Kien is calling an electrician. The film can start at ten.', 'Đừng lo, Quân. Ông Kiên đang gọi thợ điện. Phim có thể bắt đầu lúc mười giờ.'),
    mcq('fm_q_happen', 'Chuyện gì đã xảy ra với anh Quân?', [
      ['He gets a small electric shock, but he’s OK now.', 1],
      ['He’s in hospital, and he’s very ill.', 'Các cô chú cấp cứu đã khám: anh chỉ bị bỏng nhẹ ở tay, đã băng lại, không phải nằm viện. Anh đang ở ngay trong sảnh.'],
      ['He’s watching his film in the hall.', 'Phim chưa chiếu được, vì máy chiếu hỏng. Anh Quân đang nghỉ ở sảnh, tay quấn băng.'],
    ], { words: ['electric_shock'] }),
    say('lan', 'An electric shock? In an old cinema? Is it an accident, detective?', 'Điện giật á? Trong một rạp chiếu phim cũ? Có phải tai nạn không, thám tử?'),
    say('me', 'I don’t know. Let’s find out. Quan, can I ask you some questions?', 'Tớ chưa biết. Mình cùng tìm hiểu nhé. Anh Quân, em hỏi anh mấy câu được không ạ?'),
    ['flag', 'fm_intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  // The order matters a little: a player (and the test player) meets them in this order when several wait.
  const T = C.things = {};

  // ======== Cinema Lobby ========
  T.fm_quan = {
    room: 'fm_lobby', x: 9.85, y: 6.9, npc: 'quan', label: 'Anh Quân',
    beats: [
      { id: 'fm_quan_talk', when: ['ch=1'], steps: [
        say('quan', 'I’m Quan. I’m the technician here. I look after the projector and the lights.', 'Anh là Quân. Anh là kỹ thuật viên ở đây. Anh trông coi máy chiếu và đèn.'),
        vocab('technician', 'projector'),
        say('quan', 'And this film is my film! I make it in my free time. It’s about the old streets of Hai Duong.', 'Mà bộ phim này là phim của anh đấy! Anh làm nó trong thời gian rảnh. Nó kể về những con phố cũ của Hải Dương.'),
        say('quan', 'In the film, Grandma Hanh, Mr. Tu and Mrs. Nam talk about their old shops. They don’t want a shopping centre on their street.', 'Trong phim, bà Hạnh, bác Tư và bà Năm kể về những cửa hàng cũ của họ. Họ không muốn có trung tâm thương mại trên phố của mình.'),
        ['lesson', 'wh'],
        order('fm_ask_when', 'Hỏi anh Quân: “Thứ Sáu anh kiểm tra máy chiếu lúc mấy giờ ạ?”', 'What time do you check the projector on Friday?',
          { also: ['On Friday, what time do you check the projector?'], extra: ['where'], words: ['projector'] }),
        say('quan', 'On Friday, at six o’clock in the evening, I check everything. The projector is OK, and the cable is OK. I clean the floor too. Then I lock the room.', 'Thứ Sáu, lúc sáu giờ tối, anh kiểm tra mọi thứ. Máy chiếu ổn, dây điện cũng ổn. Anh còn quét sạch sàn nữa. Rồi anh khoá phòng lại.'),
        ['stmt', 'quan_check'],
        mcq('fm_quan_time', 'Nghe anh Quân kể. Lúc 6 giờ tối thứ Sáu, máy chiếu và dây điện thế nào?', [
          ['Cả hai vẫn tốt.', 1],
          ['Dây điện đã bị hỏng rồi.', 'Anh Quân nói “the cable is OK”: dây điện vẫn tốt. Vậy dây bị hỏng SAU 6 giờ tối thứ Sáu.'],
          ['Anh Quân không kiểm tra hôm thứ Sáu.', 'Anh nói “at six o’clock in the evening, I check everything”: lúc sáu giờ tối anh kiểm tra mọi thứ.'],
        ], { listen: 'On Friday, at six o’clock in the evening, the projector is OK, and the cable is OK.', speaker: 'quan', words: ['projector', 'cable'] }),
        say('quan', 'The key of the projection room hangs on a hook next to the snack bar. Everybody here knows that.', 'Chìa khoá phòng máy chiếu treo trên cái móc cạnh quầy đồ ăn vặt. Ở đây ai cũng biết.'),
        say('quan', 'The cinema is closed on Friday evening. We open on Saturday and Sunday only.', 'Tối thứ Sáu rạp đóng cửa. Rạp chỉ mở thứ Bảy và Chủ nhật thôi.'),
        say('quan', 'This morning, at ten past eight, I turn on the projector, and I touch the cable… Zap!', 'Sáng nay, 8 giờ 10, anh bật máy chiếu, rồi chạm vào sợi dây… Xẹt!'),
        say('quan', 'Mr. Kien says mice love old cables. Go and look, detective. The projection room is upstairs.', 'Ông Kiên bảo chuột thích gặm dây điện cũ. Em lên xem đi, thám tử. Phòng máy chiếu ở trên lầu.'),
      ] },
    ],
    idle: [say('quan', 'My hand is OK. I only want to see my film on the big screen!', 'Tay anh ổn rồi. Anh chỉ mong được xem phim của mình trên màn ảnh lớn!')],
  };
  T.fm_tv = {
    room: 'fm_lobby', x: 2.6, y: 0.7, prop: 'film_tv', w: 1.4, h: 0.8, flat: true, label: 'TV trên tường',
    beats: [
      { id: 'fm_tv_look', when: ['ch=1', 'beat:fm_quan_talk'], steps: [
        nar('Chiếc TV nhỏ trên tường đang chiếu phim hoạt hình về một chú rô-bốt. Góc màn hình có chữ KIDS TV.'),
        say('phong', 'Cartoons! My favourite programme is Robot Max. It’s on Kids TV at seven o’clock every evening.', 'Phim hoạt hình! Chương trình tớ thích nhất là Robot Max. Nó chiếu trên kênh Kids TV lúc bảy giờ mỗi tối.'),
        vocab('programme', 'channel', 'cartoon'),
        say('me', 'How often do you watch it, Phong?', 'Cậu xem nó bao lâu một lần, Phong?'),
        say('phong', 'Every day! I never miss it. A good detective needs a good programme!', 'Ngày nào cũng xem! Tớ không bao giờ bỏ tập nào. Thám tử giỏi thì cần một chương trình hay!'),
        ['lesson', 'tvtalk'],
      ] },
    ],
    idle: [nar('TV nhỏ trên tường đang chiếu phim hoạt hình. Góc màn hình có chữ KIDS TV.')],
  };

  // ======== Projection Room ========
  T.fm_cable = {
    room: 'fm_booth', x: 11.4, y: 3.0, prop: 'film_cable', w: 1.8, h: 0.5, flat: true, label: 'Dây điện máy chiếu',
    beats: [
      { id: 'fm_cable_look', when: ['ch=1', 'beat:fm_quan_talk'], steps: [
        nar('Sợi dây điện đen chạy từ máy chiếu ra ổ cắm trên sàn. Ông Kiên đã gạt cầu dao xuống, nên bây giờ không còn điện. Ở giữa sợi dây, lớp vỏ nhựa mất một đoạn ngắn, lộ ra lõi đồng sáng loáng.'),
        vocab('cable'),
        say('kien', 'Don’t touch it, children! … It’s OK, the power is off now. Mice, I think. This cinema is very old, and there are many mice.', 'Đừng chạm vào, các cháu! … Không sao, giờ tắt điện rồi. Chuột đấy, tôi nghĩ thế. Rạp này cũ lắm, có nhiều chuột.'),
        nar('Bạn nhìn thật kỹ. Hai đầu vết cắt thẳng tắp, gọn gàng, như cắt bằng kéo. Không có vết răng nhỏ nào, quanh đó cũng không có vụn nhựa.'),
        mcq('fm_q_cut', 'Nhìn kỹ vết cắt trên dây điện. Câu nào đúng?', [
          ['The cut is straight and clean, so someone cuts it on purpose.', 1],
          ['There are small teeth marks, so mice eat it.', 'Chuột gặm thì vết cắt nham nhở, có nhiều vết răng nhỏ. Ở đây vết cắt thẳng tắp, gọn gàng: có người cố ý cắt.'],
          ['The cable is very old, so it breaks.', 'Lúc 6 giờ tối thứ Sáu anh Quân kiểm tra, dây vẫn tốt. Dây cũ tự hỏng cũng không có vết cắt thẳng như vậy.'],
        ], { art: 'fm_cable', words: ['cable', 'on_purpose'] }),
        vocab('on_purpose'),
        ['clue', 'fm_cable'],
        say('me', 'Mr. Kien, it isn’t mice. Someone cuts the cable on purpose, after six o’clock on Friday.', 'Ông Kiên ơi, không phải chuột đâu ạ. Có người cố ý cắt dây, sau sáu giờ tối thứ Sáu.'),
        say('kien', 'On purpose? In my cinema? But why?', 'Cố ý ư? Trong rạp của tôi? Nhưng tại sao?'),
        write('fm_w_purpose', 'Ghi vào sổ tay. Viết câu: “Có người cố ý cắt dây điện.”', 'Someone cuts the cable on purpose.', [
          '{Someone|Somebody|A person} cuts the {projector |electric |}cable on purpose{| on Friday| on Friday evening| after six o’clock}.',
          '{Someone|Somebody|A person} cuts {it|the {projector |}cable} on purpose.',
          'On purpose, {someone|somebody} cuts the {projector |}cable.',
        ], { words: ['cable', 'on_purpose'] }),
        say('kien', 'Children, remember: never touch a broken cable. Tell an adult!', 'Các cháu nhớ nhé: không bao giờ được chạm vào dây điện hỏng. Phải báo người lớn!'),
      ] },
    ],
    idle: [nar('Sợi dây điện bị cắt. Cầu dao đã tắt, nhưng bạn vẫn không chạm vào nó.')],
  };
  T.fm_page = {
    room: 'fm_booth', x: 9.0, y: 3.0, prop: 'film_page', w: 0.7, h: 0.4, flat: true, label: 'Tờ giấy dưới gầm bàn',
    // Shown once the case starts (after talking to Quan), so the opening film can drop it under the table.
    when: ['beat:fm_quan_talk'],
    beats: [
      { id: 'fm_page_look', when: ['ch=1', 'beat:fm_cable_look'], steps: [
        nar('Sát gầm bàn máy chiếu có một tờ giấy báo nhàu nhĩ, loang lổ vết nước như từng bị ướt mưa, một mép bị xé rách. Bạn trải nó ra: đó là trang TV, trang 7 của tờ Xu Dong News số thứ Năm. Có người lấy bút khoanh tròn một dòng.'),
        ['doc', 'fm_guide'],
        vocab('match', 'live'),
        read('fm_read_guide', 'fm_guide', [
          q('fm_rg1', 'What channel is the football on?', [
            ['Sport TV', 1],
            ['Kids TV', 'Kids TV chiếu phim hoạt hình Robot Max lúc 7:00. Bóng đá ở kênh Sport TV.'],
            ['Channel 1', 'Channel 1 chiếu chương trình nấu ăn Happy Kitchen. Bóng đá ở kênh Sport TV.'],
          ]),
          q('fm_rg2', 'What time does the match start?', [
            ['at eight o’clock', 1],
            ['at seven o’clock', '7:00 là giờ của Robot Max trên Kids TV. Trận bóng ghi 8:00 p.m.'],
            ['at half past seven', '7:30 là giờ của Happy Kitchen. Trận bóng bắt đầu lúc 8:00.'],
          ]),
          q('fm_rg3', 'Who is the star of the match, in the newspaper?', [
            ['Tien, Hai Duong’s number 9', 1],
            ['Mr. Kien', 'Ông Kiên là khách mời của chương trình Xu Dong Tonight, không phải cầu thủ.'],
            ['Robot Max', 'Robot Max là chú rô-bốt trong phim hoạt hình. Báo ghi: “Watch Tien, Hai Duong’s number 9!”'],
          ]),
        ], { words: ['match', 'channel', 'live'] }),
        ['clue', 'fm_page'],
        say('kien', 'That paper isn’t mine. I never read the TV page. I’m always too busy.', 'Tờ báo đó không phải của tôi. Tôi chẳng bao giờ đọc trang TV. Lúc nào tôi cũng bận quá.'),
        nar('Phòng máy chiếu khô ráo, mái không dột. Vậy mà tờ giấy lại từng bị ướt. Anh Quân nói 6 giờ tối thứ Sáu anh đã quét sạch sàn, vậy tờ giấy rơi xuống đây sau giờ đó. Có ai đó đã mang nó từ ngoài trời mưa vào đây?'),
      ] },
    ],
    idle: [nar('Chỗ gầm bàn máy chiếu, nơi bạn tìm thấy trang báo ướt.')],
  };
  T.fm_check = {
    room: 'fm_booth', x: 13.4, y: 0.7, prop: 'film_checklist', w: 1.0, h: 0.8, flat: true, label: 'Bảng kiểm tra máy chiếu',
    beats: [
      { id: 'fm_check_look', when: ['ch=1', 'beat:fm_cable_look'], steps: [
        nar('Một tấm bìa kẹp giấy treo trên tường: bảng kiểm tra máy chiếu của anh Quân, nét chữ nắn nót.'),
        ['doc', 'fm_check'],
        read('fm_read_check', 'fm_check', [
          q('fm_rc1', 'How often does Quan check the projector?', [
            ['twice a week: every Friday evening and every Saturday morning', 1],
            ['every day', 'Rạp chỉ mở thứ Bảy và Chủ nhật. Bảng ghi: “every Friday at 6 p.m. and every Saturday at 8 a.m.”: hai lần một tuần.'],
            ['never', 'Anh Quân kiểm tra rất đều: thứ Sáu lúc 6 giờ tối và thứ Bảy lúc 8 giờ sáng.'],
          ]),
          q('fm_rc2', 'What time is the Friday check?', [
            ['at six o’clock in the evening', 1],
            ['at eight o’clock in the morning', '8:00 sáng là giờ kiểm tra hôm thứ Bảy, và dòng ấy còn để trống: anh Quân bị điện giật trước khi ghi.'],
            ['at eight o’clock in the evening', 'Bảng ghi Friday, 6:00 p.m.: sáu giờ tối.'],
          ]),
          q('fm_rc3', 'So when does someone cut the cable?', [
            ['after 6 p.m. on Friday', 1],
            ['before 6 p.m. on Friday', 'Lúc 6 giờ tối thứ Sáu, bảng ghi “Cable: OK”. Dây bị cắt SAU giờ đó.'],
            ['on Thursday', 'Thứ Sáu lúc 6 giờ dây còn tốt, nên không thể bị cắt từ thứ Năm.'],
          ]),
        ], { words: ['projector', 'cable'] }),
      ] },
    ],
    idle: [nar('Bảng kiểm tra máy chiếu. Dòng thứ Sáu, 6 giờ tối: “OK — OK — Quan”. Dòng thứ Bảy còn để trống.')],
  };
  T.fm_projector = {
    room: 'fm_booth', x: 9.0, y: 2.6, prop: 'film_projector', w: 2.4, h: 1.2, label: 'Máy chiếu',
    idle: [nar('Chiếc máy chiếu cũ to sừng sững, hai cuộn phim tròn như hai cái bánh xe. Ống kính chĩa qua ô cửa sổ nhỏ xuống phòng chiếu.')],
  };
  T.fm_kien = {
    room: 'fm_booth', x: 14.6, y: 3.8, npc: 'kien', label: 'Ông Kiên, chủ rạp',
    beats: [
      { id: 'fm_kien_talk', when: ['ch=1', 'beat:fm_cable_look'], steps: [
        nar('Ông Kiên đi đi lại lại, tay mân mê chùm chìa khoá to, mặt nhăn nhó.'),
        say('kien', 'I’m Kien. This is my cinema. It’s sixty years old, and I love it. But it’s very quiet now, and I don’t have much money.', 'Tôi là Kiên. Đây là rạp của tôi. Nó sáu mươi năm tuổi rồi, và tôi yêu nó. Nhưng bây giờ rạp vắng lắm, tôi lại không có nhiều tiền.'),
        say('kien', 'A man from Quach Phat Company comes here every Friday at five. He wants to buy my cinema. He looks at everything: the hall, this room, the key hook…', 'Có một người của Công ty Quách Phát đến đây lúc năm giờ chiều thứ Sáu hằng tuần. Anh ta muốn mua rạp của tôi. Anh ta xem xét mọi thứ: phòng chiếu, phòng này, cả cái móc chìa khoá…'),
        say('kien', 'Honestly, I’m afraid of Quan’s film. The company is angry about it. So I say to Quan: “Don’t show it!”', 'Thật lòng thì tôi sợ bộ phim của Quân. Công ty đang tức giận vì nó. Nên tôi bảo Quân: “Đừng chiếu nó!”'),
        say('me', 'Mr. Kien, where are you at eight o’clock on Friday evening?', 'Ông Kiên, lúc tám giờ tối thứ Sáu ông ở đâu ạ?'),
        say('kien', 'At eight? I’m on TV! I’m on Xu Dong Tonight, on Xu Dong TV. It’s a live programme, from eight to half past eight. I talk about old cinemas.', 'Lúc tám giờ à? Tôi đang ở trên TV! Tôi lên chương trình Xu Dong Tonight của kênh Xu Dong TV. Đó là chương trình trực tiếp, từ tám giờ đến tám rưỡi. Tôi nói về những rạp chiếu phim cũ.'),
        vocab('news'),
        ['stmt', 'kien_tv'],
        mcq('fm_kien_live', 'Nghe ông Kiên. Ông lên TV lúc nào?', [
          ['Từ 8 giờ đến 8 giờ 30 tối thứ Sáu, phát trực tiếp.', 1],
          ['Lúc 6 giờ tối thứ Sáu.', '6 giờ là lúc anh Quân kiểm tra máy chiếu. Ông Kiên nói “from eight to half past eight”: từ tám giờ đến tám rưỡi.'],
          ['Lúc 9 giờ sáng thứ Bảy.', '9 giờ sáng thứ Bảy là giờ chiếu phim của anh Quân. Ông Kiên lên TV tối thứ Sáu, từ 8:00 đến 8:30.'],
        ], { listen: 'I’m on Xu Dong Tonight. It’s a live programme, from eight to half past eight.', speaker: 'kien', words: ['live', 'programme'] }),
        say('kien', 'Xu Dong Tonight is a news programme. Every evening, it tells people the news of our city.', 'Xu Dong Tonight là một chương trình thời sự. Tối nào nó cũng đưa tin tức của thành phố mình.'),
      ] },
      { id: 'fm_kien_khang', when: ['ch>=2', 'beat:fm_khang_talk'], steps: [
        say('kien', 'Khang is the man from Quach Phat. On Friday at five, he sees the poster of Quan’s film, and he’s very angry.', 'Khang chính là người của Quách Phát. Năm giờ chiều thứ Sáu, anh ta nhìn thấy tấm áp phích phim của Quân, rồi tức giận lắm.'),
        say('kien', 'He says: “Your cinema mustn’t show this film!” And he always asks: “Where’s the key of the projection room?”', 'Anh ta nói: “Rạp của ông không được chiếu phim này!” Mà lần nào anh ta cũng hỏi: “Chìa khoá phòng máy chiếu ở đâu?”'),
        fill('fm_fill_because', 'Khang is angry ___ the film says “No” to the shopping centre.', 'because', ['because', 'so', 'but'],
          '“because” (bởi vì) đứng trước LÝ DO: Khang tức giận vì bộ phim phản đối trung tâm thương mại. “so” đứng trước KẾT QUẢ, còn “but” nối hai ý trái ngược.', { words: ['documentary'] }),
      ] },
    ],
    idle: [say('kien', 'The electrician is coming at a quarter to ten. Then the film can start at ten.', 'Mười giờ kém mười lăm thợ điện tới. Rồi mười giờ phim có thể bắt đầu.')],
  };

  // ======== Back Lane ========
  T.fm_tuyet = {
    room: 'fm_lane', x: 7.4, y: 5.4, npc: 'tuyet', label: 'Bà Tuyết bán nước chè',
    beats: [
      { id: 'fm_tuyet_talk', when: ['ch=1', 'beat:fm_cable_look'], steps: [
        nar('Bà Tuyết đứng bên quán nước chè nhỏ có mái bạt xanh trong hẻm sau rạp. Trên bàn có một chiếc TV nhỏ; góc màn hình có chữ SPORT TV.'),
        say('tuyet', 'Good morning, little detective! Yes, I’m here every evening, in the rain or in the sun. I watch TV, and I sell tea.', 'Chào cháu thám tử nhỏ! Ừ, tối nào bà cũng ngồi đây, mưa cũng như nắng. Bà xem TV và bán nước chè.'),
        order('fm_ask_see', 'Hỏi bà Tuyết: “Tối thứ Sáu bà thấy ai ở cửa sau ạ?”', 'Who do you see at the back door on Friday evening?',
          { also: ['On Friday evening, who do you see at the back door?'], extra: ['what'] }),
        say('tuyet', 'At eight o’clock, it’s raining a lot. A person in a long dark raincoat comes to the back door. I can’t see the face.', 'Lúc tám giờ, trời đang mưa to. Một người mặc áo mưa dài màu tối đi tới cửa sau. Bà không nhìn thấy mặt.'),
        say('tuyet', 'The person doesn’t have a key. Something small goes into the lock… and the door opens! Then, at half past eight, the person comes out and runs away.', 'Người đó không có chìa khoá. Có thứ gì nho nhỏ được đưa vào ổ khoá… thế là cửa mở! Rồi đến tám rưỡi, người đó đi ra và chạy mất.'),
        ['stmt', 'tuyet_eight'],
        vocab('raincoat'),
        say('me', 'How do you know the time, Mrs. Tuyet?', 'Sao bà biết giờ ạ, bà Tuyết?'),
        say('tuyet', 'My TV! At eight o’clock, my programme starts: swimming. I don’t like swimming, but I’m watching it. At half past eight, the swimming ends.', 'Nhờ cái TV! Đúng tám giờ, chương trình của bà bắt đầu: bơi lội. Bà chẳng thích bơi lội, nhưng bà vẫn xem. Tám rưỡi thì hết bơi lội.'),
        mcq('fm_q_tuyet_how', 'How does Mrs. Tuyet know the time?', [
          ['Her TV programme starts at eight and ends at half past eight.', 1],
          ['She looks at the clock of the cinema.', 'Bà không nhắc gì tới đồng hồ. Bà nói “My TV!”: bà biết giờ nhờ chương trình TV, bắt đầu lúc tám giờ, hết lúc tám rưỡi.'],
          ['The cinema opens at eight.', 'Tối thứ Sáu rạp đóng cửa. Bà biết giờ nhờ chương trình bơi lội trên TV.'],
        ], { words: ['programme', 'cinema'] }),
      ] },
    ],
    idle: [say('tuyet', 'Some tea, little detective? It’s hot, and it’s free for you!', 'Uống chén chè không cháu? Nóng hổi, bà mời cháu đấy!')],
  };
  T.fm_lock = {
    room: 'fm_lane', x: 11.4, y: 0.7, prop: 'film_lock', w: 0.7, h: 0.7, flat: true, label: 'Ổ khoá cửa sau',
    beats: [
      { id: 'fm_lock_look', when: ['ch=1', 'stmt:tuyet_eight'], steps: [
        nar('Ổ khoá cửa sau đầy những vết xước mới, sáng loáng. Trong lỗ khoá còn kẹt một mẩu dây thép nhỏ, bị uốn cong.'),
        vocab('lock'),
        say('me', 'A thin wire in the lock! Someone opens the door with it.', 'Một sợi dây thép nhỏ trong ổ khoá! Có người mở cửa bằng nó.'),
        ['clue', 'fm_wire'],
        nar('Sợi dây thép này làm bạn nhớ tới vụ ở nhà hàng của bác Tư: ổ khoá kho hôm ấy cũng bị mở bằng một sợi dây thép nhỏ.'),
        ['lesson', 'conj'],
        fill('fm_fill_so', 'The person doesn’t have a key, ___ he or she opens the lock with a thin wire.', 'so', ['so', 'because', 'or'],
          '“so” (nên, vì vậy) đứng trước KẾT QUẢ: không có chìa khoá, NÊN phải mở bằng dây thép. “because” đứng trước lý do, còn “or” (hoặc) dùng để chọn một trong hai.', { words: ['lock'] }),
      ] },
    ],
    idle: [nar('Ổ khoá cửa sau, đầy vết xước mới.')],
  };
  T.fm_stall = {
    room: 'fm_lane', x: 5.0, y: 4.0, prop: 'film_teastall', w: 3.6, h: 1.4, label: 'Quán nước chè',
    idle: [nar('Quán nước chè của bà Tuyết: ấm chè nóng, mấy cái ghế nhựa và chiếc TV nhỏ. Góc màn hình TV có chữ SPORT TV. Tối nào bà cũng để kênh này.')],
  };

  // ======== Cinema Lobby, after the lane ========
  T.fm_tram = {
    room: 'fm_lobby', x: 4.6, y: 2.4, npc: 'tram', label: 'Cô Trâm bán bỏng ngô',
    beats: [
      { id: 'fm_tram_talk', when: ['ch=1', 'beat:fm_cable_look'], steps: [
        nar('Cô Trâm đứng sau quầy đồ ăn vặt, tay xúc bỏng ngô vào túi giấy. Cạnh quầy là cái móc nhỏ treo chìa khoá phòng máy chiếu.'),
        say('tram', 'Hello! I’m Tram. I sell popcorn, drinks and cakes here, every Saturday and Sunday.', 'Chào cháu! Cô là Trâm. Cô bán bỏng ngô, nước uống và bánh ở đây, thứ Bảy, Chủ nhật nào cũng bán.'),
        say('tram', 'That film? I don’t like it. A shopping centre is good for this street: big shops, bright lights, many people!', 'Cái phim ấy à? Cô không thích. Trung tâm thương mại thì tốt cho phố này chứ: cửa hàng to, đèn sáng, đông người!'),
        say('tram', 'In a shopping centre, I can have a big café. Here, I only have a small snack bar.', 'Ở trung tâm thương mại, cô có thể mở một quán cà phê to. Ở đây cô chỉ có một quầy đồ ăn vặt bé tí.'),
        say('me', 'Ms. Tram, where are you at eight o’clock on Friday evening?', 'Cô Trâm, lúc tám giờ tối thứ Sáu cô ở đâu ạ?'),
        say('tram', 'At eight? I’m at Grandma Hanh’s house, on Bach Dang Street. I’m buying sixty small cakes for you children. And we’re watching Happy Kitchen on TV together.', 'Lúc tám giờ à? Cô ở nhà bà Hạnh, trên phố Bạch Đằng. Cô mua sáu mươi cái bánh nhỏ cho các cháu đấy. Cô với bà còn cùng xem chương trình Bếp Vui trên TV.'),
        ['stmt', 'tram_bakery'],
        mcq('fm_q_tram', 'Where is Ms. Tram at eight o’clock on Friday evening?', [
          ['At Grandma Hanh’s house, on Bach Dang Street.', 1],
          ['At the snack bar in the cinema.', 'Tối thứ Sáu rạp đóng cửa. Cô Trâm nói “I’m at Grandma Hanh’s house”: cô ở nhà bà Hạnh.'],
          ['At the TV studio.', 'Người lên TV tối thứ Sáu là ông Kiên. Cô Trâm chỉ XEM TV (Happy Kitchen) ở nhà bà Hạnh.'],
        ], { words: ['programme'] }),
        say('tram', 'Happy Kitchen is my favourite programme. The chef makes spring rolls. Very tasty!', 'Bếp Vui là chương trình cô thích nhất. Đầu bếp làm nem rán. Ngon lắm!'),
      ] },
    ],
    idle: [say('tram', 'Popcorn? Ten thousand dong. Small cakes from Grandma Hanh: five thousand dong.', 'Bỏng ngô à? Mười nghìn đồng. Bánh nhỏ của bà Hạnh: năm nghìn đồng.')],
  };
  T.fm_coat = {
    room: 'fm_lobby', x: 6.8, y: 0.7, prop: 'film_coat', w: 0.8, h: 0.9, flat: true, label: 'Áo mưa vàng trên móc',
    beats: [
      { id: 'fm_coat_look', when: ['ch=1', 'beat:fm_tram_talk', 'stmt:tuyet_eight'], steps: [
        nar('Một chiếc áo mưa dài màu vàng tươi treo trên móc, cạnh quầy. Gấu áo còn nhỏ nước tong tong.'),
        say('phong', 'A long raincoat! And it’s wet! Ms. Tram, is this your raincoat?', 'Một cái áo mưa dài! Mà còn ướt nữa! Cô Trâm, đây có phải áo mưa của cô không?'),
        say('tram', 'Yes, it’s mine. It’s raining this morning too, Phong! Look out of the door.', 'Ừ, của cô. Sáng nay trời cũng mưa mà, Phong! Nhìn ra cửa kìa.'),
        nar('Đúng là sáng nay trời vẫn mưa lâm râm; ai đi ngoài đường cũng ướt áo. Bạn nhớ lại lời bà Tuyết: người ở cửa sau mặc áo mưa dài màu tối.'),
        fill('fm_fill_but', 'Ms. Tram’s raincoat is long, ___ it isn’t dark: it’s yellow.', 'but', ['but', 'so', 'because'],
          '“but” (nhưng) nối hai ý trái ngược nhau: áo dài GIỐNG áo người ở cửa sau, NHƯNG màu vàng chứ không tối. “so” đứng trước kết quả, “because” đứng trước lý do: áo dài đâu phải là lý do hay kết quả của màu áo.', { words: ['raincoat'] }),
        say('phong', 'Yellow… OK. A yellow raincoat isn’t a dark raincoat.', 'Màu vàng… Thôi được. Áo mưa vàng thì không phải áo mưa màu tối.'),
      ] },
    ],
    idle: [nar('Chiếc áo mưa vàng của cô Trâm treo trên móc, vẫn còn ướt.')],
  };
  T.fm_phong = {
    room: 'fm_lobby', x: 16.0, y: 3.8, npc: 'phong', label: 'Phong',
    beats: [
      { id: 'fm_phong_kien', when: ['ch=1', 'stmt:kien_tv'], steps: [
        say('phong', 'Detective, I know the answer! Mr. Kien wants to sell the cinema. He has all the keys. And he says to Quan: “Don’t show the film!” It’s him!', 'Thám tử, tớ biết đáp án rồi! Ông Kiên muốn bán rạp. Ông ấy có đủ mọi chìa khoá. Mà ông ấy còn bảo anh Quân: “Đừng chiếu phim!” Chính là ông ấy!'),
        say('me', 'But Phong, at eight o’clock Mr. Kien is on TV. Live.', 'Nhưng Phong ơi, lúc tám giờ ông Kiên đang ở trên TV. Trực tiếp hẳn hoi.'),
        say('phong', 'On TV? Hmm… Wait! Maybe it isn’t live. Some programmes are on tape. Then Mr. Kien can be here at eight!', 'Trên TV á? Hừm… Khoan đã! Có khi nó không phát trực tiếp. Có những chương trình được ghi hình từ trước mà. Thế thì lúc tám giờ ông Kiên vẫn có thể ở đây!'),
        nar('Phong nói có lý đấy. Chương trình phát trực tiếp (live) thì người trên TV đang ở trường quay đúng lúc ấy. Còn chương trình ghi hình từ trước thì người đó có thể đang ở bất cứ đâu. Phải tìm cách kiểm tra.'),
        write('fm_w_kien', 'Ghi vào sổ tay lời ông Kiên. Viết câu: “Lúc tám giờ, ông Kiên đang ở trên TV.”', 'At eight o’clock, Mr. Kien is on TV.', [
          '{At eight o’clock|At eight|At 8:00|At eight p.m.|At 8:00 p.m.}{| in the evening| on Friday| on Friday evening}{,|} {Mr. Kien|Kien|he} is on {TV|television}{| on Xu Dong TV| live}.',
          '{At eight o’clock|At eight|At 8:00|At eight p.m.|At 8:00 p.m.}{| in the evening| on Friday| on Friday evening}{,|} {Mr. Kien|Kien}’s on {TV|television}{| on Xu Dong TV| live}.',
          '{Mr. Kien|Kien|He} is on {TV|television} at {eight o’clock|eight|8:00|eight p.m.|8:00 p.m.}{| in the evening| on Friday| on Friday evening}.',
          '{Mr. Kien|Kien}’s on {TV|television} at {eight o’clock|eight|8:00|eight p.m.|8:00 p.m.}{| in the evening| on Friday| on Friday evening}.',
        ], { words: ['live'] }),
        say('phong', 'A fast detective asks fast questions. Who can tell us: live or not live?', 'Thám tử nhanh thì phải hỏi nhanh. Ai cho mình biết được đây: trực tiếp hay không trực tiếp?'),
      ] },
      { id: 'fm_phong_fit', when: ['ch>=2', 'beat:fm_khang_talk'], steps: [
        say('phong', 'Detective, wait! Look at Khang’s newspaper: Xu Dong News, Thursday. And there isn’t a page seven!', 'Thám tử, khoan đã! Nhìn tờ báo của Khang kìa: Xu Dong News, thứ Năm. Mà không có trang bảy!'),
        say('phong', 'And the wet page under the projector: Xu Dong News, Thursday, page seven!', 'Còn tờ giấy ướt dưới gầm máy chiếu: Xu Dong News, thứ Năm, trang bảy!'),
        nar('Nhanh như cắt, Phong lấy trang báo ướt trong sổ tay của bạn, áp vào mép rách trên tờ báo Khang đang cầm. Khang chưa kịp giật lại. Hai mép giấy rách khớp khít như hai mảnh ghép.'),
        mcq('fm_q_fit', 'Nhìn hai mép giấy rách. Câu nào đúng?', [
          ['The wet page comes from Khang’s newspaper.', 1],
          ['The wet page comes from Mr. Kien’s newspaper.', 'Ông Kiên nói ông không bao giờ đọc trang TV. Và mép rách của trang báo ướt khớp khít với tờ báo Khang đang cầm.'],
          ['The two papers are from different days.', 'Cả hai đều ghi THURSDAY (thứ Năm), cùng tờ Xu Dong News. Trang 7 bị xé ra từ chính tờ báo của Khang.'],
        ], { art: 'fm_fit' }),
        ['clue', 'fm_paper'],
        say('khang', 'So? Many people buy that newspaper. It’s a page. It’s nothing!', 'Thì sao? Bao nhiêu người mua tờ báo đó. Một trang giấy thôi mà. Chẳng là gì cả!'),
        say('phong', 'It’s from your newspaper! It’s… OK. A page isn’t enough. This time I want real proof, detective.', 'Nó là của tờ báo của anh! Nó… Thôi được. Một trang giấy thì chưa đủ. Lần này tớ muốn có bằng chứng thật sự, thám tử ạ.'),
        ['flag', 'fm_fit'],
      ] },
    ],
    idle: [say('phong', 'Fast ideas are fun. But proof is better. Don’t tell anybody, OK?', 'Ý tưởng nhanh thì vui thật. Nhưng bằng chứng thì tốt hơn. Đừng kể với ai nhé!')],
  };
  T.fm_poster = {
    room: 'fm_lobby', x: 14.0, y: 1.4, prop: 'film_poster', w: 1.4, h: 0.8, label: 'Áp phích phim',
    idle: [nar('Tấm áp phích lớn: “OUR OLD STREETS — a film by Quan”. Trong ảnh là một con phố cũ, có tiệm bánh mái hiên đỏ trắng của nhà Lan.')],
  };
  T.fm_khang = {
    room: 'fm_lobby', x: 12.4, y: 2.8, npc: 'khang', label: 'Khang (mũ đen)', when: ['ch>=2'],
    beats: [
      { id: 'fm_khang_talk', when: ['ch>=2'], steps: [
        nar('Khang đứng cạnh tấm áp phích phim, hai tay đút túi áo khoác tối màu, mũ lưỡi trai đen kéo thấp. Dưới nách hắn kẹp một tờ báo cuộn tròn. Hắn nhìn tấm áp phích, nhếch mép cười.'),
        say('khang', 'You again, little detective? I’m here for a meeting with Mr. Kien. Business.', 'Lại là nhóc thám tử à? Tôi đến đây họp với ông Kiên. Chuyện làm ăn.'),
        order('fm_ask_khang', 'Hỏi Khang: “Lúc tám giờ tối thứ Sáu anh ở đâu?”', 'Where are you at eight o’clock on Friday evening?',
          { also: ['At eight o’clock on Friday evening, where are you?', 'On Friday evening, where are you at eight o’clock?'], extra: ['when'] }),
        say('khang', 'On Friday evening? At home, of course. It’s raining, and I never go out in the rain.', 'Tối thứ Sáu à? Ở nhà chứ sao. Trời mưa, mà tôi chẳng bao giờ ra ngoài lúc mưa.'),
        say('khang', 'At eight o’clock I’m watching the football on Sport TV. It’s live! Hai Duong and Nam Dinh. Tien, number nine, scores two goals. What a match!', 'Lúc tám giờ tôi đang xem bóng đá trên kênh Sport TV. Trực tiếp hẳn hoi! Hải Dương gặp Nam Định. Tiến, số chín, ghi hai bàn. Trận đấu hay tuyệt!'),
        vocab('score'),
        ['stmt', 'khang_tv'],
        mcq('fm_khang_listen', 'Nghe Khang kể. Lúc tám giờ, hắn nói mình đang xem gì?', [
          ['A live football match on Sport TV.', 1],
          ['A cartoon on Kids TV.', 'Phim hoạt hình trên Kids TV là chương trình Phong thích. Khang nói “the football on Sport TV… It’s live!”: một trận bóng trực tiếp trên Sport TV.'],
          ['Mr. Kien on Xu Dong TV.', 'Ông Kiên lên kênh Xu Dong TV, nhưng Khang không nhắc tới. Hắn nói hắn xem bóng đá trên Sport TV.'],
        ], { listen: 'At eight o’clock I’m watching the football on Sport TV. It’s live!', speaker: 'khang', words: ['match', 'live', 'channel'] }),
        say('khang', 'Look, it’s in the newspaper. Football, eight o’clock, Sport TV…', 'Đây này, có ghi trong báo. Bóng đá, tám giờ, Sport TV…'),
        nar('Khang mở tờ báo cuộn tròn ra, lật tìm trang TV. Đó là tờ Xu Dong News số thứ Năm. Hắn lật qua lật lại… nhưng không có trang 7. Chỉ còn một mép giấy bị xé nham nhở.'),
        say('khang', 'Hmm. The TV page isn’t here. Never mind! I watch football every week. I know that match.', 'Hừm. Trang TV không có ở đây. Kệ nó! Tuần nào tôi cũng xem bóng đá. Tôi biết trận đó mà.'),
        say('khang', 'Now go away, kids. I’m busy.', 'Giờ thì đi chỗ khác chơi đi, mấy nhóc. Tôi bận.'),
      ] },
      { id: 'fm_khang_lie', when: ['ch>=2', 'clue:fm_schedule'], steps: [
        say('me', 'Khang, tell me about the match again. What time is it on? And what channel?', 'Khang, kể lại trận đấu cho em nghe xem. Nó chiếu lúc mấy giờ? Kênh nào?'),
        say('khang', 'Again? Eight o’clock, Sport TV, live. Tien scores two goals. Easy!', 'Lại nữa à? Tám giờ, Sport TV, trực tiếp. Tiến ghi hai bàn. Dễ ợt!'),
        ['ch', { id: 'fm_contra_tv', type: 'contra', q: 'Một lời khai không đúng sự thật. Chọn lời khai đó và chứng cứ bác bỏ nó.',
          stmts: ['quan_check', 'tuyet_eight', 'kien_tv', 'tram_bakery', 'khang_tv'], evid: ['fm_schedule', 'fm_cable', 'fm_wire', 'fm_page'],
          stmt: 'khang_tv', ev: ['fm_schedule'], words: ['schedule', 'score'],
          why: 'Khang nói lúc tám giờ hắn xem trực tiếp trận bóng trên Sport TV, còn kể Tiến ghi hai bàn. Nhưng lịch phát sóng thật ghi: trận đấu bị hoãn vì mưa to ở Nam Định (OFF), lúc 8:00 Sport TV chiếu bơi lội. Không có trận bóng nào để xem cả! Còn lời ông Kiên thì đúng: lịch ghi Xu Dong Tonight phát trực tiếp, có ông Kiên.' }],
        say('khang', 'Swimming? I… er… OK, OK. Maybe I’m not watching TV. Maybe I’m sleeping!', 'Bơi lội á? Tôi… ờ… Thôi được, thôi được. Có thể tôi không xem TV. Có thể tôi đang ngủ!'),
        nar('Khang lúng túng, mắt liếc về phía cửa bên trái, lối ra hẻm sau.'),
        ['flag', 'fm_khang_lie'],
      ] },
    ],
    idle: [say('khang', 'Where’s Mr. Kien? I don’t have all day.', 'Ông Kiên đâu rồi? Tôi không rảnh cả ngày đâu.')],
  };
  T.fm_thuha = {
    room: 'fm_lobby', x: 6.8, y: 5.4, npc: 'thuha', label: 'Chị Thu Hà', when: ['ch>=2'],
    beats: [
      { id: 'fm_thuha_talk', when: ['ch>=2', 'stmt:khang_tv'], steps: [
        nar('9 giờ 15. Chị Thu Hà vừa tới, máy ảnh đeo trước ngực, tay cầm một tập giấy.'),
        say('thuha', 'Hello, detective! I’m writing a story about Quan’s film. What’s happening here?', 'Chào em, thám tử! Chị đang viết bài về bộ phim của anh Quân. Ở đây có chuyện gì thế?'),
        say('me', 'Thu Ha, what programmes are on TV on Friday evening? The real programmes, please.', 'Chị Thu Hà, tối thứ Sáu trên TV có những chương trình gì ạ? Những chương trình thật sự ấy ạ.'),
        say('thuha', 'Easy! Every morning, the TV channels send our newspaper a list. It shows the real programmes of the evening before. Here’s Friday evening.', 'Dễ thôi! Sáng nào các kênh TV cũng gửi cho toà báo của chị một danh sách. Nó ghi những chương trình đã thật sự phát tối hôm trước. Đây là tối thứ Sáu.'),
        ['doc', 'fm_schedule'],
        vocab('schedule'),
        read('fm_read_schedule', 'fm_schedule', [
          q('fm_rs1', 'What’s on Sport TV at eight o’clock?', [
            ['swimming', 1],
            ['the football match, live', 'Dòng bóng đá ghi “OFF: heavy rain in Nam Dinh. No match tonight.”: trận đấu bị hoãn, tối đó không có trận nào.'],
            ['Robot Max', 'Robot Max chiếu trên Kids TV lúc 7:00. Lúc 8:00 Sport TV chiếu bơi lội (Swimming).'],
          ]),
          q('fm_rs2', 'Why is the football off?', [
            ['because of the heavy rain in Nam Dinh', 1],
            ['because Tien is ill', 'Lịch không nói gì về Tiến. Lịch ghi “OFF: heavy rain in Nam Dinh”: vì mưa to ở Nam Định.'],
            ['because Sport TV is closed on Friday', 'Sport TV vẫn phát cả tối: tin thể thao, bơi lội… Chỉ có trận bóng là bị hoãn vì mưa.'],
          ]),
          q('fm_rs3', 'Who is on Xu Dong Tonight from 8:00 to 8:30?', [
            ['Mr. Kien, live', 1],
            ['Ms. Tram', 'Cô Trâm xem Happy Kitchen ở nhà bà Hạnh. Khách mời của Xu Dong Tonight là ông Kiên (Guest: Mr. Kien).'],
            ['Khang', 'Không có tên Khang trên TV. Lịch ghi: Guest: Mr. Kien, Sao Mai Cinema.'],
          ]),
        ], { words: ['schedule', 'channel', 'match'] }),
        ['clue', 'fm_schedule'],
        say('thuha', 'And Mr. Kien? On Friday evening, I’m watching Xu Dong Tonight at the office. He’s in the studio from eight to half past eight, and people phone in with questions. He has a red tie!', 'Còn ông Kiên à? Tối thứ Sáu, chị xem Xu Dong Tonight ở toà báo. Ông ấy ở trường quay từ tám giờ đến tám rưỡi, khán giả còn gọi điện vào hỏi nữa. Ông ấy đeo cà vạt đỏ!'),
        say('phong', 'Live! Really live. OK, it isn’t Mr. Kien. I’m wrong again!', 'Trực tiếp! Trực tiếp thật. Thôi được, không phải ông Kiên. Tớ lại đoán sai rồi!'),
      ] },
    ],
    idle: [say('thuha', 'I love documentaries. And Quan’s film is about our street!', 'Chị mê phim tài liệu lắm. Mà phim của anh Quân lại kể về phố của chúng mình!')],
  };

  // ======== Cinema Hall ========
  T.fm_seat = {
    room: 'fm_hall', x: 16.0, y: 2.4, prop: 'film_crane', w: 0.8, h: 0.82, label: 'Con hạc trên ghế cuối hàng đầu', when: ['!clue:fm_crane'],
    beats: [
      { id: 'fm_seat_look', when: ['ch=1'], steps: [
        nar('Ở hàng ghế đầu, trên chiếc ghế cuối dãy bên phải, có một con hạc gấp bằng giấy trắng. Trên cánh hạc là mấy chữ in hoa viết bằng mực xanh.'),
        say('me', 'Another paper crane! There are three words on it: BACH DANG STREET.', 'Lại một con hạc giấy! Trên đó có ba chữ: BACH DANG STREET.'),
        say('lan', 'SAVE… THE… OLD… SHOPS… ON… BACH DANG STREET! Save the old shops on Bach Dang Street! That’s my street. That’s our bakery!', 'SAVE… THE… OLD… SHOPS… ON… BACH DANG STREET! Hãy cứu những cửa hàng cũ trên phố Bạch Đằng! Là phố nhà tớ. Là tiệm bánh nhà tớ!'),
        mcq('fm_q_crane', 'Where is the paper crane?', [
          ['It’s on a seat in the front row.', 1],
          ['It’s under the big screen.', 'Dưới màn ảnh không có gì. Con hạc nằm trên chiếc ghế cuối hàng đầu bên phải: on a seat in the front row.'],
          ['It’s on the projector.', 'Máy chiếu ở trên lầu, trong phòng máy chiếu. Con hạc nằm trên một chiếc ghế ở hàng đầu.'],
        ], { words: ['cinema'] }),
        ['clue', 'fm_crane'],
        say('mai', 'A crane? At half past eight, I’m the first person in this hall, and the front row is empty. I’m sure.', 'Một con hạc ư? Lúc tám rưỡi, cô là người đầu tiên vào phòng này, và hàng ghế đầu còn trống trơn. Cô chắc chắn.'),
        nar('Bây giờ là 8 giờ 45. Con hạc xuất hiện trong mười lăm phút vừa rồi, khi lớp 6A và 6B đã vào phòng chiếu: Lan, Nam, Minh, Vy và các bạn… Bạn cẩn thận kẹp con hạc vào sổ tay. Sáu con hạc, sáu mảnh ghép: câu đã đủ.'),
      ] },
    ],
    idle: [nar('Một con hạc giấy trắng trên lưng chiếc ghế nhung đỏ cuối hàng đầu.')],
  };
  T.fm_vy = {
    room: 'fm_hall', x: 2.4, y: 2.6, npc: 'vy', label: 'Vy',
    beats: [
      { id: 'fm_vy_hello', steps: [
        nar('Vy đứng một mình ở lối đi bên trái, sát đầu hàng ghế đầu, lặng lẽ vuốt phẳng một tờ giấy trắng. Thấy bạn, Vy ngẩng lên nhìn màn ảnh còn trống.'),
        say('me', 'Hi, Vy. Do you like documentaries?', 'Chào Vy. Cậu có thích phim tài liệu không?'),
        say('vy', 'Yes. I want to see the old streets… before they go.', 'Có. Tớ muốn xem những con phố cũ… trước khi chúng mất đi.'),
      ] },
    ],
    idle: [nar('Vy cúi đầu gấp giấy, không nói gì.')],
  };
  T.fm_lan = {
    room: 'fm_hall', x: 17.6, y: 3.2, npc: 'lan', label: 'Lan',
    beats: [
      { id: 'fm_lan_tram', when: ['ch>=2'], steps: [
        say('me', 'Lan, where is Ms. Tram on Friday evening? Is she at your house?', 'Lan, tối thứ Sáu cô Trâm ở đâu? Cô ấy có ở nhà cậu không?'),
        say('lan', 'Ms. Tram? Yes, she’s at my house! She comes at a quarter to eight, and she goes home at twenty-five to nine.', 'Cô Trâm á? Đúng rồi, cô ấy ở nhà tớ! Cô đến lúc tám giờ kém mười lăm, và về lúc chín giờ kém hai mươi lăm.'),
        say('lan', 'Grandma and Ms. Tram are watching Happy Kitchen. Grandma loves that programme. And I’m doing my homework next to them.', 'Bà tớ với cô Trâm xem Bếp Vui. Bà tớ mê chương trình ấy lắm. Còn tớ ngồi làm bài tập ngay bên cạnh.'),
        nar('Lan lục ba lô, lấy ra một tờ giấy nhỏ: giấy ghi tiền bà Hạnh viết cho cô Trâm. Bà dặn Lan mang theo để sáng nay đưa cô Trâm cùng hộp bánh thứ hai.'),
        ['doc', 'fm_receipt'],
        ['clue', 'fm_receipt'],
        write('fm_w_tram', 'Ghi vào sổ tay. Viết câu: “Lúc tám giờ, cô Trâm đang ở nhà Lan.”', 'At eight o’clock, Ms. Tram is at Lan’s house.', [
          '{At eight o’clock|At eight|At 8:00|At eight p.m.|At 8:00 p.m.}{| in the evening| on Friday| on Friday evening}{,|} {Ms. Tram|Tram|she} is {at|in} {Lan’s|Grandma Hanh’s} {house|home}{| with Grandma Hanh}.',
          '{At eight o’clock|At eight|At 8:00|At eight p.m.|At 8:00 p.m.}{| in the evening| on Friday| on Friday evening}{,|} {Ms. Tram|Tram}’s {at|in} {Lan’s|Grandma Hanh’s} {house|home}{| with Grandma Hanh}.',
          '{Ms. Tram|Tram|She} is {at|in} {Lan’s|Grandma Hanh’s} {house|home} at {eight o’clock|eight|8:00|eight p.m.|8:00 p.m.}{| in the evening| on Friday| on Friday evening}.',
          '{Ms. Tram|Tram}’s {at|in} {Lan’s|Grandma Hanh’s} {house|home} at {eight o’clock|eight|8:00|eight p.m.|8:00 p.m.}{| in the evening| on Friday| on Friday evening}.',
        ], { words: ['alibi'] }),
        say('lan', 'After Tet, our bakery is still very quiet. Ms. Tram is a good customer. She buys our cakes every week.', 'Sau Tết, tiệm bánh nhà tớ vẫn vắng lắm. Cô Trâm là khách quen tốt bụng. Tuần nào cô cũng mua bánh nhà tớ.'),
      ] },
    ],
    idle: [say('lan', 'Mum and Dad still want to sell the bakery. Grandma is so sad. But today Grandma is in a film!', 'Bố mẹ tớ vẫn muốn bán tiệm bánh. Bà buồn lắm. Nhưng hôm nay bà tớ được lên phim đấy!')],
  };
  T.fm_minh = {
    room: 'fm_hall', x: 17.6, y: 5.6, npc: 'minh', label: 'Minh',
    beats: [
      { id: 'fm_minh_match', when: ['ch>=2', 'stmt:khang_tv'], steps: [
        say('me', 'Minh, what do you watch on TV on Friday evening?', 'Minh, tối thứ Sáu cậu xem gì trên TV?'),
        say('minh', 'Nothing good! I always watch the football on Friday. But this Friday there isn’t a match. It’s off because of the heavy rain in Nam Dinh.', 'Chẳng có gì hay! Thứ Sáu nào tớ cũng xem bóng đá. Nhưng thứ Sáu này không có trận nào. Trận đấu bị hoãn vì mưa to ở Nam Định.'),
        say('minh', 'So I watch a cartoon with my little sister. Boring!', 'Thế là tớ xem phim hoạt hình với em gái. Chán ơi là chán!'),
        ['stmt', 'minh_match'],
        mcq('fm_minh_why', 'Why is there no match this Friday?', [
          ['Because of the heavy rain in Nam Dinh.', 1],
          ['Because Tien is ill.', 'Minh không nhắc gì tới Tiến. Minh nói “because of the heavy rain in Nam Dinh”: vì mưa to ở Nam Định.'],
          ['Because Minh’s TV is broken.', 'TV nhà Minh vẫn tốt: Minh xem phim hoạt hình với em gái. Trận đấu bị hoãn vì mưa.'],
        ], { listen: 'This Friday there isn’t a match. It’s off because of the heavy rain in Nam Dinh.', speaker: 'minh', words: ['match'] }),
        nar('Không có trận đấu nào? Vậy mà Khang lại kể rành rọt: tám giờ, trực tiếp, Tiến ghi hai bàn…'),
      ] },
    ],
    idle: [say('minh', 'I love sport, and I watch football every Friday. Usually!', 'Tớ mê thể thao, thứ Sáu nào tớ cũng xem bóng đá. Thường là vậy!')],
  };
  T.fm_nam = {
    room: 'fm_hall', x: 2.4, y: 5.0, npc: 'nam', label: 'Nam',
    idle: [say('nam', 'I’m making a film too, with my camera: robots in old streets!', 'Tớ cũng đang làm một bộ phim bằng máy ảnh của tớ: rô-bốt trên những con phố cũ!')],
  };
  T.fm_mai = {
    room: 'fm_hall', x: 9.8, y: 7.0, npc: 'mai', label: 'Cô Mai',
    idle: [say('mai', 'The film starts at ten now, children. Please sit down and wait.', 'Các em ơi, giờ mười giờ phim mới bắt đầu. Các em ngồi xuống chờ nhé.')],
  };

  // ======== Back Lane, chapter 2 ========
  T.fm_long = {
    room: 'fm_lane', x: 12.8, y: 2.4, npc: 'long', label: 'Bác Long', when: ['ch>=2'],
    beats: [
      { id: 'fm_long_wire', when: ['ch>=2'], steps: [
        nar('Bác Long đứng cạnh cửa sau, xem xét ổ khoá và sợi dây thép rất lâu.'),
        say('long', 'Detective, a good police officer always asks “why”. Why does the person cut the cable on Friday evening?', 'Thám tử, một người công an giỏi luôn hỏi “tại sao”. Tại sao người đó lại cắt dây vào tối thứ Sáu?'),
        mcq('fm_q_friday', 'Why does the person cut the cable on Friday evening?', [
          ['Because the cinema is closed, and the film is on Saturday morning.', 1],
          ['Because Quan is in the projection room on Friday evening.', 'Lúc 6 giờ anh Quân kiểm tra máy rồi khoá phòng ra về. Tối thứ Sáu rạp đóng cửa, không có ai.'],
          ['Because Mrs. Tuyet isn’t in the lane on Friday evening.', 'Bà Tuyết tối nào cũng ngồi bán chè ở hẻm sau, mưa cũng như nắng; chính bà nhìn thấy người mặc áo mưa. Kẻ gian chọn tối thứ Sáu vì rạp đóng cửa, không có ai, mà sáng hôm sau phim sẽ chiếu.'],
        ], { words: ['cinema', 'documentary'] }),
        say('long', 'Good. And this person knows the cinema well: the back door, the key hook, the projection room…', 'Tốt. Mà người này biết rõ rạp lắm: cửa sau, cái móc chìa khoá, phòng máy chiếu…'),
        say('long', 'When everything is clear, call everybody to the lobby. I can stay here, next to the back door.', 'Khi mọi chuyện đã rõ, cháu gọi mọi người ra sảnh nhé. Bác sẽ đứng ở đây, cạnh cửa sau.'),
      ] },
      { id: 'fm_long_time', when: ['ch>=2', 'flag:fm_khang_lie', 'clue:fm_receipt', 'clue:fm_paper', 'beat:fm_long_wire'], steps: [
        say('long', 'A good police officer puts the times in order. Let’s do it together, detective.', 'Người công an giỏi phải xếp các việc theo đúng giờ. Mình cùng làm nhé, thám tử.'),
        ['ch', { id: 'fm_time', type: 'timeline', items: [
          { t: 'Friday 6:00 p.m.', en: 'Quan checks the projector. The cable is OK.' },
          { t: 'Friday 7:45 p.m.', en: 'Ms. Tram arrives at Grandma Hanh’s house.' },
          { t: 'Friday 8:00 p.m.', en: 'Mr. Kien is on Xu Dong TV, live. A person in a dark raincoat opens the back door with a wire.' },
          { t: 'Friday 8:30 p.m.', en: 'The person in the raincoat runs away.' },
          { t: 'Friday 8:35 p.m.', en: 'Ms. Tram pays for sixty small cakes.' },
          { t: 'Saturday 8:10 a.m.', en: 'Quan touches the cable and gets an electric shock.' },
        ] }],
        say('long', 'Now everything is clear. Call everybody to the lobby, detective.', 'Giờ thì mọi chuyện đã rõ. Cháu gọi mọi người ra sảnh đi, thám tử.'),
        ['flag', 'fm_timeline'],
      ] },
    ],
    idle: [say('long', 'I’m a retired police officer. But today, I’m a police officer again!', 'Bác là công an đã nghỉ hưu. Nhưng hôm nay, bác lại làm công an một lần nữa!')],
  };

  // ---- chapters -----------------------------------------------------------------------------------
  C.chapters = [
    {
      title: 'Zap!', titleVi: 'Xẹt!',
      recap: 'Sáng thứ Bảy, rạp Sao Mai chiếu miễn phí bộ phim tài liệu “Our Old Streets” của anh Quân cho lớp 6A và 6B. Nhưng lúc 8 giờ 10, anh Quân bị điện giật nhẹ khi bật máy chiếu, ngất một lúc, bỏng nhẹ tay. Cấp cứu đã khám: anh không sao. Phim phải dời đến 10 giờ. Đó là tai nạn, hay có người cố ý? Việc đầu tiên: hỏi anh Quân, rồi lên phòng máy chiếu.',
      goals: [
        { text: 'Hỏi anh Quân', done: ['beat:fm_quan_talk'],
          hints: ['Anh Quân, kỹ thuật viên của rạp, đang nghỉ cạnh chiếc ghế dài trong sảnh, tay quấn băng trắng.', 'Ở sảnh, bấm vào anh Quân đứng bên phải chiếc ghế dài, phía dưới phòng.'] },
        { text: 'Lên phòng máy chiếu: xem dây điện, tờ giấy dưới gầm bàn, bảng kiểm tra; hỏi ông Kiên', done: ['clue:fm_cable', 'clue:fm_page', 'beat:fm_check_look', 'stmt:kien_tv'],
          hints: ['Phòng máy chiếu ở trên lầu: cửa ghi “Projection Room” ở tường trên của sảnh. Xem sợi dây điện trước, rồi mới xem những thứ khác.', 'Ở phòng máy chiếu, bấm vào sợi dây điện trên sàn, bên phải máy chiếu. Rồi bấm vào tờ giấy sát gầm bàn máy chiếu, bảng kiểm tra trên tường phía trên, và ông Kiên đứng bên phải phòng.'] },
        { text: 'Ra hẻm sau: hỏi bà Tuyết, rồi xem ổ khoá cửa sau', done: ['stmt:tuyet_eight', 'clue:fm_wire'],
          hints: ['Hẻm sau là cửa ghi “Back Lane” ở tường trái của sảnh. Hãy xem sợi dây điện trên lầu trước khi hỏi bà Tuyết.', 'Ở hẻm sau, bấm vào bà Tuyết đứng bên phải quán nước chè. Rồi bấm vào ổ khoá trên tường, ngay bên phải cửa sau (phía trên).'] },
        { text: 'Ở sảnh: hỏi cô Trâm, xem chiếc áo mưa, xem TV và nghe Phong', done: ['stmt:tram_bakery', 'beat:fm_coat_look', 'beat:fm_tv_look', 'beat:fm_phong_kien'],
          hints: ['Cô Trâm bán bỏng ngô ở quầy trong sảnh. Hỏi bà Tuyết trước khi xem áo mưa; hỏi ông Kiên trước khi nghe Phong.', 'Ở sảnh, bấm vào cô Trâm đứng sau quầy bên trái; bấm vào chiếc áo mưa vàng trên tường và chiếc TV trên tường phía trên quầy; rồi bấm vào Phong đứng bên phải sảnh.'] },
        { text: 'Vào phòng chiếu: xem hàng ghế đầu', done: ['clue:fm_crane'],
          hints: ['Phòng chiếu là cửa ghi “Cinema Hall” ở tường phải của sảnh. Hai lớp đang chờ trong đó.', 'Ở phòng chiếu, bấm vào con hạc giấy trên chiếc ghế cuối hàng ghế đầu, bên phải, gần chỗ Lan đứng.'] },
      ],
      end: [
        nar('9 giờ. Bác Long tới, xách hai thùng nước cho hai lớp. Bạn kể cho bác nghe mọi chuyện và đưa bác xem sợi dây thép trong sổ tay.'),
        say('long', 'A thin wire in the lock… I know this trick. At Mr. Tu’s restaurant, the storeroom lock opens with a thin wire too.', 'Một sợi dây thép trong ổ khoá… Bác biết mẹo này. Ở nhà hàng của bác Tư, ổ khoá kho cũng bị mở bằng một sợi dây thép nhỏ.'),
        nar('Đúng lúc ấy, cửa trước mở ra. Một người đàn ông bước vào: mũ lưỡi trai đen, áo khoác tối màu, dưới nách kẹp một tờ báo cuộn tròn.'),
        say('khang', 'Good morning, Mr. Kien! I hear there’s a problem with your projector. What a pity! Can we talk about your cinema now?', 'Chào ông Kiên! Nghe nói máy chiếu của ông có chuyện. Tiếc quá nhỉ! Giờ mình bàn chuyện cái rạp của ông được chưa?'),
        nar('Bạn nhận ra ngay khuôn mặt ấy: “anh giao rau” ở nhà hàng của bác Tư, người đánh rơi tấm danh thiếp QUACH PHAT COMPANY · Khang · Assistant. Ở chợ Tết, Lực cũng khai ra “anh Khang”. Nhưng lời của Lực chưa đủ làm bằng chứng, nên đến giờ Khang vẫn ung dung đi lại.'),
        say('phong', 'It’s him! The man from the restaurant! Mr. Long, catch him!', 'Là hắn! Người ở nhà hàng! Bác Long, bắt hắn đi!'),
        say('long', 'Not so fast, Phong. We think it’s him, but thinking isn’t enough. A good detective always needs proof.', 'Từ từ đã, Phong. Mình nghĩ là hắn, nhưng nghĩ thôi thì chưa đủ. Một thám tử giỏi luôn cần bằng chứng.'),
        vocab('alibi'),
        say('long', 'First, check everybody’s alibi. Where is everybody at eight o’clock on Friday evening?', 'Trước hết, kiểm tra chứng cứ ngoại phạm của mọi người. Tám giờ tối thứ Sáu, mỗi người ở đâu?'),
        ['doc', 'fm_alibi'],
        nar('Ông Kiên nói lúc ấy ông đang lên TV, nhưng Phong nghi chương trình có thể không phát trực tiếp. Cô Trâm nói cô ở nhà bà Hạnh. Còn người của Công ty Quách Phát, người đến rạp mỗi chiều thứ Sáu và biết chỗ treo chìa khoá… hắn sẽ nói gì?'),
        order('fm_order_proof', 'Xếp lại lời bác Long dặn: “Một thám tử giỏi luôn cần bằng chứng.”', 'A good detective always needs proof.', { extra: ['never'], words: ['alibi'] }),
        say('phong', 'OK, OK. Proof first. But I’m watching him!', 'Thôi được, thôi được. Bằng chứng trước đã. Nhưng tớ sẽ để mắt tới hắn!'),
        ['chapter'],
      ],
    },
    {
      title: 'No Match Tonight', titleVi: 'Tối nay không có trận đấu',
      recap: 'Dây điện máy chiếu bị cố ý cắt sau 6 giờ tối thứ Sáu. Bà Tuyết thấy một người mặc áo mưa dài màu tối mở cửa sau bằng một thứ nho nhỏ lúc 8 giờ, 8 giờ 30 thì chạy mất; trong ổ khoá còn sợi dây thép, đúng mẹo ở nhà hàng bác Tư. Dưới gầm bàn máy chiếu có trang TV ướt của tờ báo thứ Năm, dòng bóng đá được khoanh bút. Ông Kiên nói lúc 8 giờ ông lên TV trực tiếp; cô Trâm nói cô ở nhà bà Hạnh. Và Khang, người của Quách Phát, vừa bước vào rạp. Bác Long dặn: phải có bằng chứng.',
      goals: [
        { text: 'Hỏi Khang', done: ['stmt:khang_tv'],
          hints: ['Khang (mũ lưỡi trai đen) đang đứng chờ ông Kiên trong sảnh, cạnh tấm áp phích phim.', 'Ở sảnh, bấm vào Khang đứng bên trái tấm áp phích phim, phía trên.'] },
        { text: 'Cùng Phong xem lại trang báo ướt', done: ['clue:fm_paper'],
          hints: ['Phong để ý tờ báo Khang kẹp dưới nách. Hỏi Khang xong thì nói chuyện với Phong.', 'Ở sảnh, bấm vào Phong đứng bên phải sảnh.'] },
        { text: 'Vào phòng chiếu hỏi Lan về cô Trâm, và hỏi Minh', done: ['clue:fm_receipt', 'stmt:minh_match'],
          hints: ['Tối thứ Sáu Lan ở nhà. Minh mê bóng đá: hỏi Khang trước rồi hãy hỏi Minh.', 'Ở phòng chiếu, bấm vào Lan đứng ở lối bên phải, gần hàng ghế đầu. Rồi bấm vào Minh đứng ngay phía dưới Lan.'] },
        { text: 'Xem lịch phát sóng của chị Thu Hà', done: ['clue:fm_schedule'],
          hints: ['Chị Thu Hà vừa tới sảnh. Chị có danh sách các chương trình thật tối thứ Sáu. Hỏi Khang trước đã.', 'Ở sảnh, bấm vào chị Thu Hà đứng phía dưới, bên phải quầy bỏng ngô.'] },
        { text: 'Hỏi lại Khang về trận bóng', done: ['flag:fm_khang_lie'],
          hints: ['Có lịch phát sóng thật rồi, hãy hỏi lại Khang về trận bóng của hắn.', 'Ở sảnh, bấm vào Khang đứng bên trái tấm áp phích phim.'] },
        { text: 'Ra hẻm sau gặp bác Long, cùng xếp lại các việc theo giờ', done: ['beat:fm_long_wire', 'flag:fm_timeline'],
          hints: ['Bác Long đang đứng canh ở hẻm sau. Bác muốn cùng bạn xếp các việc từ tối thứ Sáu tới sáng thứ Bảy, khi sổ tay đã đủ manh mối.', 'Hẻm sau là cửa ghi “Back Lane” ở tường trái của sảnh. Ở đó, bấm vào bác Long đứng cạnh cửa sau, phía trên.'] },
      ],
      end: [
        nar('9 giờ 45. Mọi người tập trung ở sảnh: cô Mai, anh Quân, ông Kiên, cô Trâm, Khang, chị Thu Hà, Lan, Nam, Minh, Phong và Vy. Bác Long lặng lẽ ra đứng ở hẻm sau, ngay cạnh cửa sau.'),
        say('kien', 'The electrician is here, detective. But first: do you know the answer?', 'Thợ điện tới rồi, thám tử. Nhưng trước hết: cháu biết đáp án chưa?'),
        nar('Trước khi trả lời, hãy mở sổ tay vụ án và xem lại các manh mối: dây điện bị cắt, trang báo ướt dưới gầm bàn, sợi dây thép trong ổ khoá, con hạc giấy, giấy ghi tiền của bà Hạnh, lịch phát sóng thật, tờ báo của Khang. Rồi chọn người đã cắt dây điện và manh mối chứng minh điều đó.'),
        ['ch', { id: 'fm_who', type: 'accuse', q: 'Ai đã cắt dây điện của máy chiếu? Manh mối nào chứng minh?',
          who: ['kien', 'tram', 'khang'], culprit: 'khang', whoQ: '1. Người đó là ai?',
          evid: ['fm_cable', 'fm_page', 'fm_wire', 'fm_crane', 'fm_receipt', 'fm_schedule', 'fm_paper'], ev: ['fm_schedule', 'fm_paper'],
          whyWho: {
            kien: 'Lịch phát sóng ghi: 8:00–8:30, Xu Dong Tonight phát TRỰC TIẾP, khách mời là ông Kiên. Chị Thu Hà còn xem ông trên TV, khán giả gọi điện vào hỏi. Lúc người mặc áo mưa ở rạp, ông Kiên đang ở trường quay. Hơn nữa, ông có đủ mọi chìa khoá, đâu cần mở cửa sau bằng dây thép.',
            tram: 'Giấy ghi tiền của bà Hạnh và lời Lan: từ 7:45 đến 8:35, cô Trâm ở nhà bà Hạnh, xem Bếp Vui cùng bà. Áo mưa của cô màu vàng, còn người ở cửa sau mặc áo mưa màu tối.',
          },
          whyEv: 'Manh mối này chưa nối việc cắt dây với một người cụ thể. Hãy tìm manh mối phá được chứng cứ ngoại phạm của một người, hoặc cho thấy đồ của người đó nằm trong phòng máy chiếu.',
          whyE: {
            fm_cable: 'Vết cắt thẳng cho biết có người cố ý cắt dây, nhưng chưa cho biết là ai.',
            fm_page: 'Trang báo ướt cho biết kẻ gian mang theo trang TV có trận bóng được khoanh tròn. Nhưng chỉ riêng nó chưa cho biết là của ai: phải có tờ báo bị mất trang 7 của Khang mới thấy hai mép rách khớp nhau.',
            fm_wire: 'Sợi dây thép cho biết kẻ gian mở cửa không cần chìa khoá, giống mẹo ở nhà hàng. Đó là một gợi ý, nhưng chưa đủ: ai cũng có thể học mẹo ấy, và chỉ riêng nó không phá được chứng cứ ngoại phạm của ai.',
            fm_crane: 'Con hạc giấy là một bí ẩn khác. Nó không cho biết ai cắt dây điện.',
            fm_receipt: 'Giấy ghi tiền giúp loại cô Trâm, nhưng không cho biết ai là kẻ gian.',
          },
          why: 'Đúng rồi! Khang nói lúc 8 giờ tối thứ Sáu hắn ở nhà xem trực tiếp trận bóng trên Sport TV, còn kể Tiến ghi hai bàn. Nhưng lịch phát sóng thật ghi rõ: trận đấu bị hoãn vì mưa to ở Nam Định, lúc 8 giờ Sport TV chiếu bơi lội (bà Tuyết cũng xem bơi lội lúc ấy, còn Minh thì buồn vì không có bóng đá). Trận bóng ấy không hề có! Khang lấy tên Tiến, số 9, từ trang TV của tờ báo thứ Năm, và trang báo ấy lại nằm dưới gầm bàn máy chiếu, khớp khít với mép rách trên tờ báo của hắn. Người mặc áo mưa tối thứ Sáu chính là Khang!' }],
        say('khang', 'Proof? A newspaper page and a TV programme? Ha! I’m going.', 'Bằng chứng á? Một trang báo với một chương trình TV à? Ha! Tôi đi đây.'),
        nar('Khang quay người, chạy vụt qua cửa bên trái, lao ra hẻm sau… và suýt đâm sầm vào một người đang đứng chắn ngay giữa hẻm: bác Long.'),
        say('long', 'Not this time, Khang. The police are here.', 'Lần này thì không được đâu, Khang. Công an tới rồi.'),
        nar('Hai chú công an phường bước vào hẻm. Khang cúi đầu, rồi nhận hết. Tối thứ Năm, hắn đọc trang TV, thấy trận bóng tám giờ tối thứ Sáu, bèn xé trang báo nhét vào túi để nhớ mà bịa chứng cứ ngoại phạm. Năm giờ chiều thứ Sáu, tới rạp gặp ông Kiên, hắn thấy tấm áp phích phim và để ý chỗ treo chìa khoá. Tám giờ tối, giữa trời mưa, hắn mặc áo mưa dài, mở cửa sau bằng sợi dây thép, lấy chìa khoá lên phòng máy chiếu, cắt một đoạn vỏ dây điện để sáng hôm sau máy chiếu hỏng và rạp trông thật nguy hiểm. Lúc cúi xuống, trang báo rơi khỏi túi mà hắn không biết. Hắn đâu ngờ trận bóng bị hoãn vì mưa.'),
        say('me', 'Khang, who pays you? Quach Phat Company?', 'Khang, ai trả tiền cho anh? Công ty Quách Phát à?'),
        say('khang', 'I’m not saying anything. Nobody pays me. That’s all.', 'Tôi không nói gì hết. Chẳng ai trả tiền cho tôi cả. Hết.'),
        mcq('fm_q_why', 'Vì sao Khang cắt dây điện của máy chiếu?', [
          ['Because Quan’s film says “No” to the shopping centre, and Khang works for Quach Phat Company.', 1],
          ['Because Khang wants to watch the film for free.', 'Phim vốn đã chiếu miễn phí. Khang muốn bộ phim KHÔNG được chiếu, vì nó phản đối trung tâm thương mại của Quách Phát.'],
          ['Because Khang wants to work at the cinema.', 'Khang làm cho Công ty Quách Phát, công ty muốn mua rạp để xây trung tâm thương mại. Bộ phim nói “không” với kế hoạch đó.'],
        ], { words: ['documentary'] }),
        say('long', 'He isn’t talking now. But the police can find out. Well done, detective. And well done, Phong!', 'Bây giờ hắn không chịu nói. Nhưng công an sẽ tìm ra. Giỏi lắm, thám tử. Cả Phong nữa, giỏi lắm!'),
        nar('10 giờ, chú thợ điện thay xong sợi dây mới. Đèn trong phòng chiếu tắt dần, máy chiếu sáng lên, và bộ phim “Our Old Streets” bắt đầu. Trên màn ảnh, bà Hạnh đứng trong tiệm bánh, cười hiền: “Tiệm bánh này đã ở phố Bạch Đằng năm mươi năm.” Cả rạp vỗ tay. Anh Quân giơ bàn tay quấn băng lên vẫy, cười rạng rỡ. Ông Kiên lau nước mắt.'),
        say('quan', 'Thank you, detective. Thank you, Phong. My film is on the big screen!', 'Cảm ơn em, thám tử. Cảm ơn em, Phong. Phim của anh được chiếu trên màn ảnh lớn rồi!'),
        say('kien', 'Quan, I’m sorry. Your film is beautiful. My cinema isn’t for sale!', 'Quân, tôi xin lỗi. Phim của cậu đẹp lắm. Rạp của tôi không bán nữa!'),
        say('lan', 'Grandma is in the film! Now everybody knows our bakery. I hope Mum and Dad keep it.', 'Bà tớ được lên phim! Giờ thì ai cũng biết tiệm bánh nhà tớ. Tớ mong bố mẹ giữ tiệm lại.'),
        say('phong', 'Detective… in every case, we work together. Let’s be a real team. A team with a name!', 'Thám tử này… vụ nào chúng mình cũng làm cùng nhau. Mình lập một đội thật đi. Một đội có tên hẳn hoi!'),
        say('me', 'Good idea! What name?', 'Ý hay đấy! Tên gì?'),
        say('phong', 'The Xu Dong Detective Team! Because Hai Duong is Xu Dong, our old land!', 'Đội thám tử Xứ Đông! Vì Hải Dương là xứ Đông, vùng đất xưa của chúng mình!'),
        write('fm_w_team', 'Viết vào sổ tay tên đội mới. Viết câu: “Chúng mình là Đội thám tử Xứ Đông.”', 'We are the Xu Dong Detective Team.', [
          '{We are|We’re} the Xu Dong Detective Team{|, Phong}.',
          '{Phong, |}{we are|we’re} the Xu Dong Detective Team.',
        ]),
        say('long', 'A good name for a good team.', 'Một cái tên hay cho một đội giỏi.'),
        say('thuha', 'The Xu Dong Detective Team! That’s my next story!', 'Đội thám tử Xứ Đông! Đó sẽ là bài báo tiếp theo của chị!'),
        nar('Bạn mở sổ tay, xếp sáu con hạc thành một hàng: SAVE · THE · OLD · SHOPS · ON · BACH DANG STREET. “Hãy cứu những cửa hàng cũ trên phố Bạch Đằng.” Câu đã đủ. Nhưng ai là người gấp những con hạc ấy, và vì sao? Ở hàng ghế đầu, Vy ngồi im, mắt không rời những con phố cũ trên màn ảnh. Hãy xem Bảng điều tra ở nhà bạn.'),
        ['finish'],
      ],
    },
  ];
})();
