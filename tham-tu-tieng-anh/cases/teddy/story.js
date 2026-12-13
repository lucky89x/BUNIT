// Case "The Girl in the Red Cap" — the story: who stands where, what they say, the challenges, the two chapters.
// Present simple and present continuous only (Global Success 6, Unit 3). Dung is pushed, twists his ankle and
// faints for a moment; he wakes up at once, his ankle is bandaged, and he is fine.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.teddy;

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
  // The film before the case (js/core/opening.js): a "girl" in a red cap takes the big bear and pushes Dung.
  C.opening = {
    room: 'td_games', when: ['Saturday, 10:15 a.m.', 'Thứ Bảy, 10 giờ 15 sáng'], light: 0,
    cast: {
      dung: { x: 8.0, y: 3.0, dir: 'down' },
      thoa: { x: 17.6, y: 3.2, dir: 'left' },        // the balloon seller sees everything (a witness)
      vy: { x: 5.1, y: 5.95, dir: 'left' },          // Vy is at the bench all morning, as Mrs. Thoa says (beside it: nobody is drawn sitting)
      // in the truth replay: Dat in his disguise, as the witnesses describe the "girl"
      culprit: { x: 18.5, y: 4.5, dir: 'left', hidden: true, look: Object.assign({}, TT.cast.looks.dat, { style: 'long', hat: '#d8382e', shirt: '#f4c430', pic: 'dat-toc-gia' }) },
    },
    items: { bear: { prop: 'teddy_bigbear', x: 13.8, y: 1.4, w: 0.56, h: 0.56, lift: 1.0 } },   // small enough to sit on the top shelf below the top of the picture
    steps: [
      ['line', 'Saturday morning at the fun park.', 'Sáng thứ Bảy ở khu vui chơi.'],
      ['line', 'The big teddy bear is the first prize. Nobody can win it!', 'Con gấu bông to là giải nhất. Chưa ai thắng được nó!'],
      ['walk', 'dung', [[10.6, 3.2]], 1.2],
      ['sfx', 'steps'], ['show', 'culprit'],
      ['walk', 'culprit', [[15.6, 3.6]], 1.6],
      ['line', 'Someone is coming. Long hair… a red cap…', 'Có ai đó đang đi tới. Tóc dài… mũ lưỡi trai đỏ…'],
      ['walk', 'culprit', [[13.8, 2.5]], 1.4],
      ['take', 'culprit', 'bear'],
      ['line', 'Hey! Stop! That’s my bear!', 'Này! Đứng lại! Con gấu của tôi!'],
      ['walk', 'dung', [[12.6, 2.9]], 2.0],
      ['together', ['sfx', 'thud'], ['shake', 0.6], ['walk', 'dung', [[11.6, 3.6]], 3]],
      ['face', 'dung', 'down'],
      ['line', 'A push! Dung falls. Ouch, his ankle!', 'Một cú xô! Anh Dũng ngã. Ôi, mắt cá chân của anh!'],
      ['walk', 'culprit', [[16.5, 4.4], [18.6, 4.4]], 4.5],
      ['hide', 'culprit'], ['hide', 'bear'],
      ['line', 'The “girl” runs away very, very fast…', '“Cô gái” chạy đi rất, rất nhanh…'],
      ['sfx', 'tense'],
      ['line', 'Dung closes his eyes for a moment. Then he opens them. He is OK.', 'Anh Dũng ngất đi một lúc. Rồi anh mở mắt ra. Anh không sao.'],
      ['wait', 0.5], ['clear'],
    ],
  };

  C.intro = [
    nar('Thứ Bảy. Nhóm bạn lớp 6A rủ nhau đi khu vui chơi: bạn, Lan, Minh và Nam (Nam mang theo máy ảnh). Phong lớp 6B nghe thấy, cũng đòi đi cùng.'),
    say('lan', 'Tuan can’t come today. He’s helping at the bakery all day.', 'Hôm nay anh Tuấn không đi được. Anh ấy phụ tiệm bánh cả ngày.'),
    nar('Khoảng 10 giờ 15, cả nhóm đang ở khu đu quay: Lan và Phong mua kem, Nam chụp ảnh, bạn và Minh đứng xem đu quay. Bỗng có tiếng hét từ dãy gian trò chơi bên cạnh. Bạn quay lại, chỉ kịp thấy một vệt áo vàng, mũ đỏ chạy vụt qua sau đu quay. Minh lập tức đuổi theo. Bạn và Lan chạy về phía tiếng hét.'),
    nar('Ở gian ném lon, anh Dũng nằm dưới đất, mắt nhắm. Anh bị ngất một lúc, rồi từ từ mở mắt. Cô y tá của khu vui chơi chạy tới băng chân cho anh.'),
    say('dung', 'Ouch… my ankle! I’m OK, I’m OK. Don’t worry.', 'Ui… mắt cá chân của anh! Anh không sao, không sao. Đừng lo.'),
    vocab('ankle'),
    nar('Anh Dũng bị trẹo mắt cá chân nhưng không sao cả. Chân anh đã được băng gọn gàng.'),
    say('dung', 'But look! The big teddy bear isn’t on the prize shelf!', 'Nhưng nhìn kìa! Con gấu bông to không còn trên kệ phần thưởng!'),
    vocab('teddy_bear', 'prize'),
    mcq('td_missing', 'Anh Dũng nói: “The big teddy bear isn’t on the prize shelf!” Chuyện gì đã xảy ra?', [
      ['Con gấu bông to không còn trên kệ phần thưởng.', 1],
      ['Anh Dũng muốn mua một con gấu bông to.', 'Anh không nói “want” (muốn). “isn’t on the prize shelf” là không còn ở trên kệ phần thưởng.'],
      ['Con gấu bông to vẫn ở trên kệ phần thưởng.', '“isn’t” là KHÔNG: con gấu KHÔNG còn ở trên kệ nữa.'],
    ], { words: ['teddy_bear', 'prize'] }),
    say('phong', 'A case! This time, I’m first!', 'Có vụ án! Lần này tớ sẽ là người đầu tiên!'),
    say('lan', 'Phong, it isn’t a race. Dung is hurt.', 'Phong, đây đâu phải cuộc thi chạy. Anh Dũng đang đau mà.'),
    say('lan', 'Detective, talk to Dung first. He’s next to his stall.', 'Thám tử, cậu hỏi anh Dũng trước đi. Anh ấy ở cạnh gian trò chơi của mình.'),
    ['flag', 'intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};

  // Game Stalls
  T.td_dung = {
    room: 'td_games', x: 6.0, y: 3.2, npc: 'dung', label: 'Anh Dũng',
    beats: [
      { id: 'dung_talk', when: ['ch=1'], steps: [
        say('dung', 'This is my stall. Please help me, detective.', 'Đây là gian trò chơi của anh. Giúp anh với, thám tử.'),
        vocab('stall'),
        order('td_ask_look', 'Hỏi anh Dũng: “Cô ấy trông như thế nào ạ?”', 'What does she look like?'),
        say('dung', 'She’s a girl. She has long black hair. She’s wearing a red cap.', 'Đó là một cô gái. Cô ấy có mái tóc dài màu đen. Cô ấy đội một chiếc mũ lưỡi trai đỏ.'),
        vocab('long_hair'),
        ['lesson', 'looks'],
        say('dung', 'She takes the bear. I hold her arm, and she pushes me. I fall… and then I don’t know.', 'Cô ấy lấy con gấu. Anh nắm tay cô ấy lại, thế là cô ấy xô anh. Anh ngã… rồi sau đó anh không biết gì nữa.'),
        vocab('push'),
        nar('Anh Dũng ngã xuống đất và ngất đi một lúc. Bây giờ anh đã tỉnh hẳn, chỉ còn đau chân.'),
        mcq('td_push', 'Nghe anh Dũng kể. Chuyện gì đã xảy ra với anh?', [
          ['Cô gái xô anh. Anh ngã và bị đau mắt cá chân.', 1],
          ['Cô gái giúp anh đứng dậy.', '“push” là xô, đẩy, không phải giúp đỡ.'],
          ['Anh Dũng xô cô gái.', 'Ngược rồi. Anh Dũng nắm tay cô gái (“I hold her arm”), còn cô gái xô anh (“she pushes me”).'],
        ], { listen: 'I hold her arm, and she pushes me.', speaker: 'dung', words: ['push', 'ankle'] }),
        say('dung', 'That bear is the first prize. Nobody wins it. It’s very difficult!', 'Con gấu đó là giải nhất. Chưa ai thắng được nó. Khó lắm!'),
        say('dung', 'Please find my bear, detective.', 'Thám tử, tìm giúp anh con gấu nhé.'),
        nar('Bà bán bóng bay đứng gần đó chắc đã thấy hết mọi chuyện. Còn trên quầy ném lon hình như có thứ gì đó…'),
      ] },
    ],
    idle: [say('dung', 'My ankle is OK now. Thank you, detective.', 'Chân anh đỡ rồi. Cảm ơn em, thám tử.')],
  };
  T.td_stall = {
    room: 'td_games', x: 9.4, y: 1.7, prop: 'teddy_stall', w: 4.4, h: 1.2, label: 'Quầy ném lon',
    beats: [
      { id: 'stall_look', when: ['ch=1', 'beat:dung_talk'], steps: [
        nar('Quầy ném lon sơn sọc đỏ trắng. Trên quầy có một tháp lon và một rổ bóng. Trên mái bạt treo tấm biển.'),
        ['doc', 'td_sign'],
        nar('Cạnh tháp lon có mấy sợi tóc dài màu đen.'),
        say('me', 'There are some long black hairs on the counter.', 'Có mấy sợi tóc dài màu đen ở trên quầy.'),
        nar('Bạn nhặt một sợi lên xem. Sợi tóc bóng loáng và cứng như sợi nhựa, không mềm như tóc thật.'),
        say('dung', 'My hair is short. They aren’t my hairs.', 'Tóc anh ngắn mà. Đó không phải tóc của anh.'),
        mcq('td_q_hair', 'Sợi tóc dài, bóng loáng và cứng như nhựa. Điều đó cho thám tử biết gì?', [
          ['It isn’t real hair.', 1],
          ['It’s Dung’s hair.', 'Anh Dũng tóc ngắn (“My hair is short”). Sợi tóc này thì dài.'],
          ['It’s a cat’s hair.', 'Lông mèo ngắn và mềm. Sợi này dài, bóng và cứng như nhựa: không phải tóc thật.'],
        ], { words: ['stall', 'long_hair'] }),
        ['clue', 'td_hair'],
      ] },
    ],
    idle: [nar('Quầy ném lon của anh Dũng. Tháp lon vẫn đứng nguyên, chưa ai ném đổ hết được.')],
  };
  T.td_shelf = {
    room: 'td_games', x: 13.8, y: 1.5, prop: 'teddy_prizes', w: 2.2, h: 1.2, label: 'Kệ phần thưởng',
    beats: [
      { id: 'shelf_look', when: ['ch=1', 'beat:dung_talk'], steps: [
        nar('Kệ phần thưởng có ba tầng. Hai tầng dưới đầy gấu bông nhỏ. Tầng trên cùng, chỗ con gấu to, giờ trống trơn.'),
        nar('Giữa đám gấu nhỏ có một con hạc gấp bằng giấy trắng. Trên cánh hạc có một chữ viết bằng mực xanh.'),
        say('me', 'A paper crane! There is a word on it: THE.', 'Một con hạc giấy! Trên đó có một chữ: THE.'),
        say('lan', 'Another paper crane! Like the crane at my house!', 'Lại một con hạc giấy! Giống con hạc ở nhà tớ!'),
        mcq('td_q_crane', 'Where is the paper crane?', [
          ['It’s on the prize shelf, between the small teddy bears.', 1],
          ['It’s under the counter.', 'Con hạc không ở dưới quầy (under the counter). Nó nằm trên kệ phần thưởng, giữa các con gấu nhỏ.'],
          ['It’s in Dung’s hand.', 'Anh Dũng không cầm con hạc. Nó nằm trên kệ phần thưởng, giữa các con gấu nhỏ.'],
        ], { words: ['prize', 'teddy_bear'] }),
        nar('SAVE… rồi THE… Ai đã đặt con hạc ở đây, và từ lúc nào? Không ai để ý cả. Bạn nhớ kỹ chỗ con hạc nằm, và để nó yên trên kệ cho tới khi xem xét xong gian hàng.'),
      ] },
    ],
    idle: [nar('Kệ phần thưởng. Tầng trên cùng vẫn trống trơn.')],
  };
  // The crane on the middle shelf, drawn as a small thing of its own (prop teddy_crane rises up to the shelf):
  // it is gone once the detective takes it, at the end of chapter 1.
  T.td_paper = {
    room: 'td_games', x: 13.9, y: 1.95, prop: 'teddy_crane', w: 0.24, h: 0.4, label: 'Con hạc giấy', when: ['!clue:td_crane'],
    idle: [nar('Một con hạc giấy trắng nằm giữa đám gấu bông nhỏ trên kệ phần thưởng. Khoan cầm nó đi: cứ để nó yên trên kệ, xem kỹ cả kệ và gian hàng đã.')],
  };
  T.td_thoa = {
    room: 'td_games', x: 17.0, y: 3.8, npc: 'thoa', label: 'Bà Thoa bán bóng bay',
    beats: [
      { id: 'thoa_talk', when: ['ch=1', 'beat:dung_talk'], steps: [
        say('thoa', 'Hello, children. I’m Mrs. Thoa. I sell balloons here every day.', 'Chào các cháu. Bà là bà Thoa. Ngày nào bà cũng bán bóng bay ở đây.'),
        say('me', 'Mrs. Thoa, you’re a witness. What does the girl look like?', 'Bà Thoa ơi, bà là nhân chứng. Cô gái ấy trông như thế nào ạ?'),
        vocab('witness'),
        say('thoa', 'She’s tall. She has long black hair. She’s wearing a red cap and a yellow T-shirt. She isn’t wearing glasses.', 'Cô ấy cao. Cô ấy có mái tóc dài màu đen. Cô ấy đội mũ lưỡi trai đỏ và mặc áo phông vàng. Cô ấy không đeo kính.'),
        vocab('tall', 'cap', 't_shirt'),
        ['stmt', 'thoa_girl'],
        ['lesson', 'cont'],
        mcq('td_thoa_shirt', 'Nghe bà Thoa tả. Cô gái mặc áo phông màu gì?', [
          ['Màu vàng (yellow).', 1],
          ['Màu đỏ (red).', 'Màu đỏ là cái mũ (a red cap). Áo phông thì màu vàng: a yellow T-shirt.'],
          ['Màu trắng (white).', 'Bà Thoa nói “a yellow T-shirt”: áo phông màu vàng.'],
        ], { listen: 'She’s wearing a red cap and a yellow T-shirt.', speaker: 'thoa', words: ['t_shirt', 'cap', 'witness'] }),
        fill('td_fill_is', 'She ___ wearing a red cap.', ['is'], ['is', 'are', 'am'], '“She” (cô ấy) đi với “is”: She is wearing… “are” đi với you, we, they; “am” chỉ đi với I.', { words: ['cap'] }),
        say('thoa', 'She runs to the carousel, very fast.', 'Cô ấy chạy về phía đu quay, nhanh lắm.'),
        say('phong', 'Long hair! Look, that girl on the bench has long hair! It’s her!', 'Tóc dài! Nhìn kìa, bạn nữ ở ghế đá kia tóc dài kìa! Chính là bạn ấy!'),
        say('thoa', 'No, no. That girl is on the bench all morning. She’s folding paper. She’s a quiet girl.', 'Không, không. Cô bé ấy ngồi ở ghế đá cả buổi sáng. Cô bé đang gấp giấy. Một cô bé rất ít nói.'),
        ['stmt', 'thoa_vy'],
        say('phong', 'Oh…', 'Ơ…'),
      ] },
    ],
    idle: [say('thoa', 'Do you want a balloon? A red one or a yellow one?', 'Cháu có muốn một quả bóng bay không? Quả đỏ hay quả vàng?')],
  };
  T.td_vy = {
    room: 'td_games', x: 5.1, y: 5.95, npc: 'vy', label: 'Bạn nữ ở ghế đá', when: ['!flag:td_vy_home'],
    beats: [
      { id: 'vy_talk', when: ['ch=1', 'beat:thoa_talk'], steps: [
        nar('Bạn nữ ở ghế đá nhỏ người, tóc dài buông qua vai, mặc áo xanh ngọc, đeo ba lô hồng, đi đôi giày hồng nhỏ. Bạn ấy không đội mũ. Trên tay là một xấp giấy trắng và mấy hình gấp dở.'),
        say('me', 'Hi! What’s your name?', 'Chào bạn! Bạn tên là gì?'),
        say('vy', '…Vy. I’m in 6B.', '…Vy. Tớ học lớp 6B.'),
        say('phong', 'Vy? She’s in my class. She’s very shy. She never talks in class!', 'Vy à? Bạn ấy học lớp tớ đấy. Bạn ấy nhút nhát lắm. Trong lớp chẳng bao giờ nói câu nào!'),
        vocab('shy'),
        ['lesson', 'character'],
        say('vy', 'I’m folding paper. I like it.', 'Tớ đang gấp giấy. Tớ thích gấp giấy.'),
        say('me', 'Are you here all morning?', 'Bạn ở đây cả buổi sáng à?'),
        say('vy', 'Yes.', 'Ừ.'),
        vocab('short'),
        mcq('td_vy_short', 'Nhìn Vy và nhớ lại lời bà Thoa. Điều gì cho thấy Vy KHÔNG phải cô gái kia?', [
          ['Vy is short. The girl is tall.', 1],
          ['Vy has short hair.', 'Vy có tóc dài (long hair) giống cô gái kia. Điểm khác là Vy thấp (short), còn cô gái thì cao (tall).'],
          ['Vy is wearing a red cap.', 'Vy không đội mũ. Và Vy thấp (short), còn cô gái thì cao (tall).'],
        ], { words: ['tall', 'short'] }),
        write('td_w_vy', 'Ghi vào sổ tay. Viết câu: “Vy không đội mũ lưỡi trai.”', 'Vy isn’t wearing a cap.', [
          '{Vy|She} {is not|isn’t} wearing a {|red }cap{| today}.',
          '{Vy|She}’s not wearing a {|red }cap{| today}.',
          '{Vy|She} {does not|doesn’t} {have|wear} a {|red }cap.',
          '{Vy|She} has no {|red }cap.',
        ], { words: ['cap'] }),
        say('phong', 'OK, OK. It isn’t Vy.', 'Thôi được, thôi được. Không phải Vy.'),
      ] },
    ],
    idle: [nar('Vy cúi đầu gấp giấy, mấy ngón tay thoăn thoắt. Bạn ấy chỉ mỉm cười, không nói gì.')],
  };
  T.td_dat1 = {
    room: 'td_games', x: 8.6, y: 3.5, npc: 'dat', label: 'Anh áo xám', when: ['ch=1'],
    beats: [
      { id: 'dat_talk', when: ['ch=1', 'beat:dung_talk'], steps: [
        nar('Một anh cao, tóc ngắn, mặc áo phông xám đang đưa chai nước cho anh Dũng. Áo anh ướt mồ hôi, anh thở hơi gấp.'),
        say('dat', 'Here’s some water, Dung. Are you OK?', 'Nước đây anh Dũng. Anh có sao không?'),
        say('dung', 'Thank you, Dat. You’re very kind.', 'Cảm ơn em, Đạt. Em tốt bụng quá.'),
        vocab('kind'),
        say('dung', 'Dat plays my game every day. But he never wins.', 'Ngày nào Đạt cũng chơi trò của anh. Nhưng chưa thắng lần nào.'),
        say('dat', 'I want the big bear. It’s for my little sister, Ngan. She’s ill.', 'Anh muốn có con gấu to. Để tặng em gái anh, bé Ngân. Em ấy đang ốm.'),
        mcq('td_dat_kind', 'Anh Đạt mang nước đến cho anh Dũng. Anh Dũng nói: “You’re very kind.” Từ “kind” nghĩa là gì?', [
          ['tốt bụng', 1],
          ['nhút nhát', '“nhút nhát” là “shy”. “kind” là tốt bụng.'],
          ['tự tin', '“tự tin” là “confident”. “kind” là tốt bụng.'],
        ], { words: ['kind'] }),
        say('dat', 'I don’t see the girl. I’m at the ice-cream kiosk then. I’m buying an ice cream.', 'Anh không thấy cô gái đó. Lúc đó anh ở quầy kem. Anh đang mua kem.'),
        ['stmt', 'dat_kiosk'],
        say('phong', 'The thief is a girl. Dat is a boy. Easy! Next!', 'Kẻ trộm là con gái. Anh Đạt là con trai. Dễ ợt! Người tiếp theo!'),
        nar('Anh Đạt cúi đầu, không nói gì thêm.'),
      ] },
    ],
    idle: [say('dat', 'Poor Dung. His ankle…', 'Tội anh Dũng. Cái chân của anh ấy…')],
  };
  T.td_lan = {
    room: 'td_games', x: 11.6, y: 5.6, npc: 'lan', label: 'Lan',
    idle: [say('lan', 'The carousel is next to the game stalls. Minh, Nam and a little boy are there.', 'Khu đu quay ở ngay cạnh dãy gian trò chơi. Minh, Nam và một cậu bé đang ở đó.')],
  };
  T.td_phong1 = {
    room: 'td_games', x: 14.4, y: 5.8, npc: 'phong', label: 'Phong', when: ['ch=1'],
    idle: [say('phong', 'I’m a very fast detective, you know!', 'Tớ là thám tử rất nhanh nhạy đấy, biết chưa!')],
  };

  // Carousel
  T.td_ti = {
    room: 'td_carousel', x: 3.4, y: 6.4, npc: 'ti', label: 'Bé Ti',
    beats: [
      { id: 'ti_talk', when: ['ch=1', 'beat:dung_talk'], steps: [
        nar('Một cậu bé khoảng sáu tuổi đứng cạnh đu quay, tay cầm que kem, mắt tròn xoe.'),
        say('ti', 'I’m Ti. I’m six. The girl runs past me! Very fast!', 'Em là Ti. Em sáu tuổi. Chị ấy chạy vụt qua em! Nhanh lắm!'),
        say('ti', 'She has long hair. She’s wearing a yellow T-shirt.', 'Chị ấy tóc dài. Chị ấy mặc áo phông vàng.'),
        say('ti', 'I’m small, so I look at her shoes. Her shoes are very big! Blue trainers with white lines. Like my dad’s shoes!', 'Em nhỏ nên em nhìn xuống giày. Giày của chị ấy to lắm! Giày thể thao màu xanh có sọc trắng. Giống giày của bố em!'),
        vocab('trainers'),
        ['stmt', 'ti_shoes'],
        mcq('td_ti_shoes', 'Nghe bé Ti kể. Giày của cô gái trông thế nào?', [
          ['Giày thể thao rất to, màu xanh, có sọc trắng.', 1],
          ['Giày nhỏ màu hồng.', 'Bé Ti nói “very big” (rất to) và “blue” (màu xanh dương).'],
          ['Dép xăng-đan màu trắng.', 'Bé Ti nói “trainers”: giày thể thao, màu xanh có sọc trắng (blue with white lines).'],
        ], { listen: 'Her shoes are very big. Blue trainers with white lines.', speaker: 'ti', words: ['trainers'] }),
        say('phong', 'Big shoes? Maybe she has big feet. Girls can have big feet too!', 'Giày to á? Có khi chân chị ấy to. Con gái cũng có thể chân to mà!'),
        say('me', 'That’s true. But let’s remember it.', 'Đúng vậy. Nhưng mình cứ ghi nhớ điều này đã.'),
      ] },
    ],
    idle: [say('ti', 'My ice cream is very good!', 'Kem của em ngon lắm!')],
  };
  T.td_minh = {
    room: 'td_carousel', x: 7.0, y: 6.9, npc: 'minh', label: 'Minh',
    beats: [
      { id: 'minh_talk', when: ['ch=1', 'beat:dung_talk'], steps: [
        nar('Minh đứng ở lối xuống cổng, mồ hôi nhễ nhại, thở hổn hển.'),
        say('minh', 'I run after her. I’m a fast runner, but I can’t catch her!', 'Tớ đuổi theo chị ấy. Tớ chạy nhanh lắm, thế mà không đuổi kịp!'),
        say('minh', 'She runs very, very fast. She’s tall, and she has long black hair and a red cap. No glasses.', 'Chị ấy chạy rất, rất nhanh. Chị ấy cao, tóc dài màu đen, đội mũ đỏ. Không đeo kính.'),
        ['stmt', 'minh_fast'],
        mcq('td_minh_fast', 'Nghe Minh nói. Minh nói gì về cô gái?', [
          ['Cô ấy chạy rất, rất nhanh. Minh không đuổi kịp.', 1],
          ['Cô ấy chạy chậm. Minh bắt được cô ấy.', '“very fast” là rất nhanh. “I can’t catch her” là tớ không bắt kịp cô ấy.'],
          ['Cô ấy đi bộ cùng Minh ra cổng.', 'Minh đuổi theo nhưng không bắt kịp (“I can’t catch her”).'],
        ], { listen: 'She runs very, very fast. I can’t catch her.', speaker: 'minh' }),
        say('minh', 'She runs to the park gate. Then I can’t see her.', 'Chị ấy chạy xuống cổng khu vui chơi. Rồi tớ không thấy chị ấy đâu nữa.'),
        say('minh', 'I always win at Sports Day. But not today!', 'Ngày hội thể thao nào tớ cũng thắng. Thế mà hôm nay thua!'),
      ] },
    ],
    idle: [say('minh', 'That girl is a very fast runner!', 'Chị ấy chạy nhanh thật!')],
  };
  T.td_chi = {
    room: 'td_carousel', x: 15.6, y: 3.0, npc: 'chi', label: 'Chị bán kem',
    beats: [
      { id: 'chi_talk', when: ['ch=1', 'beat:thoa_talk'], steps: [
        nar('Quầy kem sơn màu vàng tươi. Một chị cao, tóc dài đen, mặc áo phông vàng in chữ ICE CREAM đang bán kem. Trên cái móc cạnh quầy treo một chiếc mũ lưỡi trai đỏ. Chị đi đôi dép xăng-đan trắng nhỏ.'),
        say('phong', 'Tall! Long black hair! A yellow T-shirt! And a red cap! It’s her! I’m sure!', 'Cao! Tóc dài màu đen! Áo phông vàng! Lại có mũ đỏ nữa! Chính là chị ấy! Tớ chắc chắn!'),
        vocab('confident'),
        mcq('td_phong_conf', 'Phong chưa hỏi câu nào đã nói ngay: “It’s her! I’m sure!” Phong là người thế nào?', [
          ['confident (tự tin)', 1],
          ['shy (nhút nhát)', 'Người nhút nhát thì ít nói. Phong nói to, nói chắc nịch: bạn ấy rất tự tin (confident), có khi tự tin quá!'],
          ['quiet (ít nói)', 'Phong nói rất nhiều! Bạn ấy nói chắc nịch, chưa cần hỏi: đó là tự tin (confident).'],
        ], { words: ['confident'] }),
        say('chi', 'Me? I’m Chi. I sell ice cream here. This yellow T-shirt is my uniform.', 'Chị á? Chị là Chi. Chị bán kem ở đây. Áo phông vàng này là đồng phục của chị.'),
        say('chi', 'I’m in my kiosk all morning. I never leave it.', 'Cả buổi sáng chị ở trong quầy. Chị không bao giờ rời quầy.'),
        ['stmt', 'chi_kiosk'],
        say('chi', 'Your friend with the camera takes photos here all morning. Look at his photos!', 'Bạn đeo máy ảnh của các em chụp ảnh ở đây cả buổi sáng. Xem ảnh của bạn ấy đi!'),
      ] },
    ],
    idle: [say('chi', 'Ice cream! Ice cream! Ten thousand dong!', 'Kem đây! Kem đây! Mười nghìn đồng!')],
  };
  T.td_nam = {
    room: 'td_carousel', x: 12.6, y: 5.8, npc: 'nam', label: 'Nam',
    beats: [
      { id: 'nam_talk', when: ['ch=1', 'beat:chi_talk'], steps: [
        say('nam', 'Hi, detective. I wear glasses, and I love my camera!', 'Chào thám tử. Tớ đeo kính, và tớ mê cái máy ảnh của tớ!'),
        vocab('glasses'),
        say('nam', 'My camera always shows the time. Look, this photo is from 10:15.', 'Máy ảnh của tớ luôn ghi giờ. Xem này, bức ảnh này chụp lúc 10:15.'),
        mcq('td_q_photo', 'Nhìn kỹ bức ảnh Nam chụp lúc 10:15. Câu nào đúng?', [
          ['Chi is in her kiosk. She’s giving an ice cream to Lan.', 1],
          ['Chi is running behind the carousel.', 'Người chạy sau đu quay là “cô gái” đội mũ đỏ. Chị Chi đang đứng trong quầy kem, đưa kem cho Lan.'],
          ['Chi is wearing a red cap.', 'Trong ảnh, mũ đỏ của chị Chi vẫn treo trên móc. Chị không đội mũ.'],
        ], { art: 'td_photo', words: ['cap'] }),
        say('me', 'Look! Behind the carousel, a girl in a red cap is running. And Chi is in her kiosk!', 'Nhìn này! Sau đu quay có một cô gái đội mũ đỏ đang chạy. Còn chị Chi thì đang ở trong quầy kem!'),
        fill('td_fill_run', 'The girl ___ running behind the carousel.', ['is'], ['is', 'are', 'do'], '“The girl” là một người (số ít) nên dùng “is”: The girl is running. Không dùng “do” với động từ thêm -ing.'),
        ['clue', 'td_photo'],
        say('phong', 'Two girls in yellow T-shirts? … Hmm. OK. It isn’t Chi.', 'Hai cô gái áo vàng á? … Hừm. Thôi được. Không phải chị Chi.'),
      ] },
    ],
    idle: [say('nam', 'I have a lot of photos of the fun park today.', 'Hôm nay tớ chụp được nhiều ảnh khu vui chơi lắm.')],
  };

  // Park Gate (the people are here in chapter 2)
  T.td_bin = {
    room: 'td_gate', x: 13.2, y: 1.7, prop: 'teddy_bin', w: 0.8, h: 0.9, label: 'Thùng rác',
    beats: [
      { id: 'bin_look', when: ['ch>=2'], steps: [
        say('phong', 'Detective! Look! There’s something yellow in the bin!', 'Thám tử! Nhìn kìa! Có cái gì màu vàng trong thùng rác!'),
        nar('Trong thùng rác cạnh bụi cây có một chiếc áo phông vàng bị nhét vội.'),
        say('phong', 'A yellow T-shirt! It’s very big. Look: size L.', 'Một cái áo phông vàng! To lắm. Nhìn này: cỡ L.'),
        mcq('td_q_tshirt', 'Chiếc áo phông vàng cỡ L, rất to. Điều đó cho biết gì?', [
          ['It’s for a tall person.', 1],
          ['It’s Ti’s T-shirt.', 'Bé Ti mới sáu tuổi, nhỏ xíu. Áo cỡ L là áo của người cao lớn.'],
          ['It’s Vy’s T-shirt.', 'Vy nhỏ người, và Vy đang mặc áo xanh ngọc. Áo cỡ L là áo của người cao lớn.'],
        ], { words: ['t_shirt', 'tall'] }),
        ['clue', 'td_tshirt'],
        nar('Dưới chiếc áo có một tờ giấy nhỏ gấp đôi: một tờ hoá đơn.'),
        vocab('receipt'),
        ['doc', 'td_receipt'],
        read('td_read_receipt', 'td_receipt', [
          q('td_rc1', 'What is on the receipt?', [
            ['a long black wig and a red cap', 1],
            ['a big teddy bear', 'Hoá đơn không có gấu bông. Trên đó ghi “1 long black wig” (một bộ tóc giả dài màu đen) và “1 red cap”.'],
            ['a yellow T-shirt', 'Áo vàng nằm trong thùng rác, nhưng hoá đơn ghi tóc giả dài màu đen và mũ đỏ.'],
          ]),
          q('td_rc2', 'What time is on the receipt?', [
            ['9:30 a.m.', 1],
            ['10:15 a.m.', '10:15 là lúc anh Dũng bị xô ngã. Hoá đơn ghi 9:30 a.m.'],
            ['5:00 p.m.', '5:00 p.m. là giờ phải mang đồ trả lại (bring them back before 5:00 p.m.). Hoá đơn ghi 9:30 a.m.'],
          ]),
          q('td_rc3', 'Is there a name on the receipt?', [
            ['No, there isn’t.', 1],
            ['Yes, there is.', 'Nhìn lại tờ hoá đơn: không có dòng nào ghi tên. Phải tìm thêm manh mối khác.'],
          ]),
        ], { words: ['receipt', 'wig'] }),
        ['clue', 'td_receipt'],
        say('phong', 'A long wig! Your idea is right, detective. The “girl” is in a wig!', 'Tóc giả dài! Cậu nghĩ đúng rồi, thám tử. “Cô gái” đội tóc giả!'),
        say('phong', 'Sao Mai Costumes… That shop is next to the gate!', 'Tiệm Sao Mai… Cái tiệm ấy ở ngay cạnh cổng!'),
      ] },
    ],
    idle: [nar('Một thùng rác màu xanh lá cạnh bụi cây. Ruồi bay vo ve quanh mấy que kem.')],
  };
  T.td_phong2 = {
    room: 'td_gate', x: 11.6, y: 3.0, npc: 'phong', label: 'Phong', when: ['ch>=2'],
    beats: [
      { id: 'phong_time', when: ['ch>=2', 'flag:dat_lie'], steps: [
        say('phong', 'Wait, detective. Let’s put the morning in order. Together!', 'Khoan đã, thám tử. Mình cùng xếp lại các việc buổi sáng theo thứ tự nhé. Cùng nhau!'),
        ['ch', { id: 'td_time', type: 'timeline', items: [
          { t: '9:30', en: 'A tall boy rents a long black wig and a red cap.' },
          { t: '10:15', en: 'A “girl” in a red cap takes the big teddy bear.' },
          { t: '10:30', en: 'Thu Ha is at the fun park with her camera.' },
          { t: '12:00', en: 'The tall boy is coming back for his bag.' },
        ] }],
        say('phong', 'A boy with short hair, in a long wig… and he’s coming back at twelve!', 'Một cậu tóc ngắn đội tóc giả dài… và cậu ta sẽ quay lại lúc mười hai giờ!'),
        say('me', 'Let’s call everybody, Phong. We’re a good team.', 'Mình gọi mọi người đi, Phong. Tụi mình là một đội giỏi đấy.'),
        ['flag', 'timeline'],
      ] },
    ],
    idle: [say('phong', 'Don’t tell everybody, but… your ideas are good.', 'Đừng kể với ai nhé, nhưng… ý của cậu hay đấy.')],
  };
  T.td_thuha = {
    room: 'td_gate', x: 6.4, y: 4.0, npc: 'thuha', label: 'Chị Thu Hà', when: ['ch>=2'],
    beats: [
      { id: 'thuha_talk', when: ['ch>=2'], steps: [
        say('thuha', 'Hi again! I’m writing a story about the fun park. What’s happening, detective?', 'Lại gặp em rồi! Chị đang viết bài về khu vui chơi. Có chuyện gì thế, thám tử?'),
        order('td_order_wig', 'Kể với chị Thu Hà. Xếp thành câu: “Có người đang đội tóc giả.”', 'Someone is wearing a wig.', { words: ['wig'] }),
        say('thuha', 'A wig! Very clever. The costume shop is right there. Ask Mrs. Yen.', 'Tóc giả! Thông minh đấy. Tiệm đồ hoá trang ở ngay kia. Hỏi cô Yến xem.'),
        say('phong', 'Thu Ha, how do you know about the bear? You’re here very fast!', 'Chị Thu Hà, sao chị biết chuyện con gấu? Chị đến nhanh quá!'),
        say('thuha', 'A good reporter always hears the news first!', 'Phóng viên giỏi thì luôn nghe tin đầu tiên mà!'),
        nar('Chị cười, rồi giơ máy ảnh lên chụp cổng khu vui chơi. Phong ghé tai bạn thì thầm.'),
        say('phong', 'Strange… very strange.', 'Lạ thật… lạ thật đấy.'),
      ] },
    ],
    idle: [say('thuha', 'People in Hai Duong love this old fun park.', 'Người Hải Dương ai cũng quý khu vui chơi cũ này.')],
  };
  T.td_dat2 = {
    room: 'td_gate', x: 13.7, y: 5.85, npc: 'dat', label: 'Anh Đạt', when: ['ch>=2'],
    beats: [
      { id: 'dat_shoes', when: ['ch>=2', 'stmt:yen_boy'], steps: [
        nar('Anh Đạt đứng cạnh ghế đá gần cửa tiệm Sao Mai, cứ nhìn đồng hồ mãi.'),
        say('dat', 'Oh… hi again. I’m waiting for my friend.', 'Ồ… lại là em à. Anh đang đợi bạn.'),
        nar('Bạn nhìn xuống chân anh Đạt.'),
        mcq('td_dat_shoes', 'Nhìn chân anh Đạt. Anh ấy đang đi giày gì?', [
          ['He’s wearing big blue trainers with white lines.', 1],
          ['He’s wearing small white sandals.', 'Dép xăng-đan trắng nhỏ là của chị Chi. Anh Đạt đi giày thể thao to màu xanh, sọc trắng.'],
          ['He isn’t wearing shoes.', 'Anh Đạt có đi giày: giày thể thao to màu xanh, sọc trắng (big blue trainers with white lines).'],
        ], { words: ['trainers'] }),
        ['clue', 'td_trainers'],
        say('phong', 'Big blue trainers with white lines… Like Ti’s words! Like Nam’s photo!', 'Giày thể thao to màu xanh sọc trắng… Giống lời bé Ti! Giống trong ảnh của Nam!'),
        ['ch', { id: 'td_contra_dat', type: 'contra', q: 'Một lời khai không đúng sự thật. Chọn lời khai đó và chứng cứ bác bỏ nó.',
          stmts: ['chi_kiosk', 'thoa_vy', 'dat_kiosk'], evid: ['td_photo', 'td_receipt', 'td_hair', 'td_tshirt'],
          stmt: 'dat_kiosk', ev: ['td_photo'],
          why: 'Anh Đạt nói lúc đó anh ở quầy kem, đang mua kem. Nhưng trong ảnh Nam chụp lúc 10:15, ở quầy kem chỉ có chị Chi, Lan và Phong. Không có anh Đạt!' }],
        say('dat', 'I… I…', 'Anh… anh…'),
        nar('Anh Đạt đỏ mặt, cúi gằm xuống, hai tay nắm chặt.'),
        ['flag', 'dat_lie'],
      ] },
    ],
    idle: [say('dat', 'Please… wait. I can tell you everything.', 'Khoan… đợi đã. Anh sẽ kể hết.')],
  };

  // Sao Mai Costumes
  T.td_yen = {
    room: 'td_costume', x: 7.0, y: 3.4, npc: 'yen', label: 'Cô Yến',
    beats: [
      { id: 'yen_talk', when: ['ch>=2', 'clue:td_receipt'], steps: [
        say('yen', 'Welcome to Sao Mai Costumes! Princess dresses, superhero clothes, wigs…', 'Chào mừng đến tiệm Sao Mai! Váy công chúa, đồ siêu nhân, tóc giả…'),
        say('me', 'Is this your receipt, Mrs. Yen?', 'Đây có phải hoá đơn của tiệm cô không ạ?'),
        say('yen', 'Yes, it is. A long black wig and a red cap. A boy rents them at 9:30.', 'Đúng rồi. Một bộ tóc giả dài màu đen và một mũ đỏ. Một cậu con trai thuê lúc 9 giờ 30.'),
        order('td_ask_yen', 'Hỏi cô Yến: “Cậu ấy trông như thế nào ạ?”', 'What does he look like?'),
        say('yen', 'He’s tall. He has short black hair. He’s wearing big blue trainers.', 'Cậu ấy cao. Tóc ngắn màu đen. Đi đôi giày thể thao to màu xanh.'),
        mcq('td_yen_boy', 'Nghe cô Yến tả. Người thuê tóc giả trông thế nào?', [
          ['Một cậu con trai cao, tóc ngắn màu đen.', 1],
          ['Một cô gái thấp, tóc dài.', 'Cô Yến nói “He” (cậu ấy, con trai), “tall” (cao), “short black hair” (tóc ngắn màu đen).'],
          ['Một người đàn ông đeo kính.', 'Cô Yến không nói gì về kính. Cô nói: cao (tall), tóc ngắn màu đen (short black hair).'],
        ], { listen: 'He’s tall. He has short black hair.', speaker: 'yen', words: ['tall', 'short'] }),
        say('yen', 'His big bag is here, behind my counter. He’s coming back for it at twelve o’clock.', 'Cái túi to của cậu ấy đang ở đây, sau quầy của cô. Mười hai giờ cậu ấy sẽ quay lại lấy.'),
        ['stmt', 'yen_boy'],
        say('me', 'A boy with short hair… in a long wig!', 'Một cậu con trai tóc ngắn… đội tóc giả dài!'),
        say('phong', 'So the “girl” is a boy!', 'Vậy “cô gái” là con trai!'),
      ] },
    ],
    idle: [say('yen', 'Do you want a superhero costume, detective?', 'Thám tử có muốn thuê bộ đồ siêu nhân không?')],
  };
  T.td_wigs = {
    room: 'td_costume', x: 14.8, y: 1.6, prop: 'teddy_wigs', w: 2.4, h: 0.9, label: 'Kệ tóc giả',
    beats: [
      { id: 'wigs_look', when: ['ch>=2', 'beat:yen_talk'], steps: [
        nar('Trên kệ có năm cái đầu ma-nơ-canh. Bốn cái đội tóc giả: tóc vàng, tóc xoăn đỏ, tóc bạc, tóc ngắn nâu. Một cái đầu để trống. Tấm thẻ bên dưới ghi: LONG BLACK WIG — NOT HERE TODAY.'),
        say('me', 'The long black wig isn’t here today.', 'Hôm nay bộ tóc giả dài màu đen không có ở đây.'),
        write('td_w_wig', 'Bạn đã đoán ra mẹo của kẻ gian. Viết câu: “Cậu ấy đang đội một bộ tóc giả dài.”', 'He is wearing a long wig.', [
          '{He|The boy|Dat|The thief}{ is|’s} wearing a long {|black }wig{| today}.',
          '{He|The boy|Dat|The thief}{ is|’s} wearing a {|black }wig{| today}.',
        ], { words: ['wig'] }),
      ] },
    ],
    idle: [nar('Kệ tóc giả của tiệm Sao Mai. Một cái đầu ma-nơ-canh vẫn để trống.')],
  };

  // ---- chapters -----------------------------------------------------------------------------------
  C.chapters = [
    {
      title: 'The Girl in the Red Cap', titleVi: 'Cô gái đội mũ đỏ',
      recap: 'Sáng thứ Bảy, nhóm bạn 6A đi khu vui chơi, Phong lớp 6B đi cùng. Lúc 10 giờ 15, anh Dũng ở gian ném lon bị một cô gái tóc dài đội mũ đỏ xô ngã: anh trẹo chân, ngất một lúc rồi tỉnh, giờ đã không sao. Con gấu bông giải nhất biến mất. Việc đầu tiên: hỏi anh Dũng và các nhân chứng.',
      goals: [
        { text: 'Hỏi anh Dũng, rồi xem quầy ném lon và kệ phần thưởng', done: ['beat:dung_talk', 'clue:td_hair', 'beat:shelf_look'],
          hints: ['Anh Dũng đứng ở bên trái gian ném lon. Sau khi hỏi anh, hãy nhìn thật kỹ quầy và kệ đựng gấu bông.', 'Bấm vào anh Dũng (đội mũ đỏ, bên trái quầy sọc đỏ trắng). Rồi bấm vào quầy ném lon ở giữa phía trên, sau đó bấm vào kệ gấu bông ngay bên phải quầy.'] },
        { text: 'Hỏi bà Thoa bán bóng bay, rồi nói chuyện với bạn nữ ở ghế đá', done: ['stmt:thoa_girl', 'beat:vy_talk'],
          hints: ['Bà Thoa đứng cạnh xe bóng bay. Bạn nữ tóc dài ở ghế đá phía dưới.', 'Bấm vào bà Thoa trước xe bóng bay ở bên phải. Rồi bấm vào bạn nữ đứng ngay bên phải ghế đá, góc dưới bên trái.'] },
        { text: 'Nói chuyện với anh áo xám đang mang nước cho anh Dũng', done: ['beat:dat_talk'],
          hints: ['Có một anh cao, mặc áo xám, đứng cạnh anh Dũng. Hãy hỏi anh Dũng trước đã.', 'Bấm vào anh áo xám đứng trước quầy ném lon, ngay bên phải anh Dũng.'] },
        { text: 'Sang khu đu quay: hỏi bé Ti, Minh, chị bán kem và xem ảnh của Nam', done: ['stmt:ti_shoes', 'stmt:minh_fast', 'clue:td_photo'],
          hints: ['Khu đu quay là cửa ghi “Carousel” ở bên phải dãy gian trò chơi. Nhớ hỏi bà Thoa trước khi gặp chị bán kem.', 'Ở khu đu quay: bấm vào bé Ti (góc dưới bên trái, cạnh đu quay), Minh (phía dưới, bên trái lối xuống cổng), chị bán kem trước quầy kem vàng (góc trên bên phải), rồi bấm vào Nam đeo kính (bên phải, phía dưới).'] },
      ],
      end: [
        nar('Mọi người quay về gian ném lon. Phong gãi đầu: đoán hai lần, sai cả hai.'),
        say('me', 'Let’s look at our notes on the three witnesses.', 'Mình cùng xem lại ghi chép về ba nhân chứng nhé.'),
        ['doc', 'td_witness'],
        read('td_read_witness', 'td_witness', [
          q('td_rw1', 'What do all three witnesses say?', [
            ['The girl has long hair.', 1],
            ['The girl is short.', 'Bà Thoa và Minh đều nói “tall” (cao). Không ai nói “short”.'],
            ['The girl is wearing glasses.', 'Bà Thoa và Minh đều ghi “no glasses”: cô gái không đeo kính.'],
          ]),
          q('td_rw2', 'Who talks about the shoes?', [
            ['Ti', 1],
            ['Mrs. Thoa', 'Ở cột Shoes, bà Thoa có dấu “?”: bà không thấy giày. Chỉ bé Ti nói về giày.'],
            ['Minh', 'Ở cột Shoes, Minh có dấu “?”. Chỉ bé Ti nói về giày (vì bé nhỏ nên nhìn xuống chân).'],
          ]),
          q('td_rw3', 'How is the girl running?', [
            ['very fast', 1],
            ['very slowly', 'Cả ba nhân chứng đều nói “very fast”: rất nhanh. Minh còn không đuổi kịp.'],
            ['with Minh', 'Minh chạy ĐUỔI THEO cô gái, nhưng không kịp. Cô gái chạy “very fast”.'],
          ]),
        ], { words: ['witness', 'glasses'] }),
        nar('Bạn lấy sợi tóc trong sổ tay ra xem lại. Tóc bóng và cứng như nhựa. “Cô gái” chạy nhanh đến mức Minh không đuổi kịp. Lại đi giày thể thao to như giày của bố bé Ti…'),
        say('me', 'This hair isn’t real. Maybe it’s a wig!', 'Mái tóc này không phải thật. Có khi là tóc giả!'),
        vocab('wig'),
        mcq('td_think', 'Tóc nhựa, chạy rất nhanh, giày thể thao rất to. Bạn nghĩ gì về “cô gái” này?', [
          ['Maybe the “girl” is a boy in a wig.', 1],
          ['The girl is Vy. She has long hair.', 'Vy thấp (short), còn cả bà Thoa và Minh đều nói cô gái cao (tall). Bà Thoa còn thấy Vy ngồi ở ghế đá cả buổi sáng.'],
          ['The girl is Chi. She has a yellow T-shirt.', 'Ảnh của Nam lúc 10:15: chị Chi đang ở trong quầy kem, còn “cô gái” thì đang chạy sau đu quay.'],
        ], { words: ['wig'] }),
        say('phong', 'A boy? In a wig? Hmm… maybe.', 'Con trai á? Đội tóc giả á? Hừm… cũng có thể.'),
        nar('Đúng lúc ấy, một người cầm máy ảnh chạy tới. Là chị Thu Hà!'),
        say('thuha', 'Hello, everyone! Is everybody OK?', 'Chào các em! Mọi người có sao không?'),
        say('thuha', 'It’s 10:30. I’m here for a story about the fun park.', 'Bây giờ là 10:30. Chị đến để viết bài về khu vui chơi.'),
        ['stmt', 'thuha_time'],
        say('nam', '10:30? Only fifteen minutes! You’re very fast, Thu Ha.', '10:30 á? Mới có mười lăm phút! Chị đến nhanh quá, chị Thu Hà.'),
        say('thuha', 'Reporters are always fast!', 'Phóng viên thì lúc nào chẳng nhanh!'),
        nar('Chị Thu Hà đứng nhìn con hạc giấy trên kệ phần thưởng rất lâu, rồi chụp liền mấy tấm ảnh.'),
        say('phong', 'How does she know about the bear? Strange…', 'Sao chị ấy biết chuyện con gấu nhỉ? Lạ thật…'),
        nar('Gian ném lon đã xem xét xong, chị Thu Hà cũng chụp ảnh xong. Bạn cẩn thận lấy con hạc THE trên kệ, kẹp vào sổ tay cạnh con hạc SAVE.'),
        ['clue', 'td_crane'],
        say('dung', 'Detectives, please work together. Find my bear!', 'Hai thám tử ơi, làm cùng nhau đi. Tìm giúp anh con gấu!'),
        say('lan', 'Phong, work with the detective today. Please?', 'Phong, hôm nay cậu làm cùng thám tử nhé. Đi mà?'),
        say('phong', 'Hmm… OK. Just today! The girl runs to the gate. Let’s go, detective!', 'Hừm… Được thôi. Chỉ hôm nay thôi đấy! Cô gái chạy xuống cổng. Đi nào, thám tử!'),
        ['chapter'],
      ],
    },
    {
      title: 'Big Blue Trainers', titleVi: 'Đôi giày thể thao to màu xanh',
      recap: 'Ba nhân chứng đều nói “cô gái” cao, tóc dài, đội mũ đỏ, mặc áo vàng. Nhưng tóc của “cô” cứng như nhựa, “cô” chạy nhanh đến mức Minh không đuổi kịp, và đi giày thể thao rất to. Vy thấp và ngồi ở ghế đá cả buổi sáng. Ảnh của Nam lúc 10:15 cho thấy chị Chi ở trong quầy kem. Chị Thu Hà đến chỉ 15 phút sau. Giờ Phong làm cùng bạn: ra cổng thôi!',
      goals: [
        { text: 'Cùng Phong ra cổng khu vui chơi, xem thùng rác', done: ['clue:td_tshirt', 'clue:td_receipt'],
          hints: ['Từ khu đu quay, đi qua cửa ghi “Park gate” ở phía dưới. Phong đang đứng cạnh một thùng rác.', 'Ở cổng khu vui chơi, bấm vào thùng rác màu xanh lá ở phía trên, ngay bên trái bụi cây bên phải.'] },
        { text: 'Hỏi chị Thu Hà ở cổng', done: ['beat:thuha_talk'],
          hints: ['Chị Thu Hà cầm máy ảnh, đứng ở bên trái khu cổng.', 'Ở cổng khu vui chơi, bấm vào chị Thu Hà đứng gần chòi bán vé ở bên trái.'] },
        { text: 'Vào tiệm Sao Mai: hỏi cô Yến, rồi xem kệ tóc giả', done: ['stmt:yen_boy', 'beat:wigs_look'],
          hints: ['Tiệm Sao Mai là cửa ghi “Sao Mai Costumes” ở bên phải khu cổng. Mang theo hoá đơn tìm thấy trong thùng rác.', 'Trong tiệm: bấm vào cô Yến đứng bên trái quầy thu tiền. Rồi bấm vào kệ đầu ma-nơ-canh đội tóc giả ở phía trên, bên phải quầy.'] },
        { text: 'Nói chuyện lại với anh Đạt ở ghế đá gần cổng', done: ['clue:td_trainers', 'flag:dat_lie'],
          hints: ['Hỏi cô Yến xong, hãy quay ra cổng. Anh Đạt đang đứng đợi ai đó.', 'Ở cổng khu vui chơi, bấm vào anh Đạt đứng bên trái ghế đá ở góc dưới bên phải, gần cửa tiệm Sao Mai.'] },
        { text: 'Cùng Phong xếp lại các việc buổi sáng', done: ['flag:timeline'],
          hints: ['Phong muốn cùng bạn xếp các việc theo giờ. Sổ tay đã có đủ giờ giấc.', 'Ở cổng khu vui chơi, bấm vào Phong đứng bên trái thùng rác, phía trên ở giữa.'] },
      ],
      end: [
        nar('Bạn và Phong gọi mọi người ra cổng: Lan, Minh, Nam, anh Dũng (đi tập tễnh, bà Thoa dìu), chị Chi, cô Yến và cả chị Thu Hà. Anh Đạt vẫn đứng cạnh ghế đá, mặt cúi gằm.'),
        say('dung', 'Detective, do you know the answer?', 'Thám tử, em biết đáp án rồi à?'),
        nar('Trước khi trả lời, hãy mở sổ tay vụ án và xem lại các manh mối: sợi tóc nhựa trên quầy, con hạc giấy, ảnh của Nam lúc 10:15, áo phông vàng cỡ L, hoá đơn thuê tóc giả, đôi giày của anh Đạt. Rồi chọn người đã lấy con gấu bông và manh mối chứng minh điều đó.'),
        ['ch', { id: 'td_who', type: 'accuse', q: 'Ai là “cô gái đội mũ đỏ” đã lấy con gấu bông? Manh mối nào chứng minh?',
          who: ['dat', 'vy', 'chi'], culprit: 'dat', whoQ: '1. Ai là “cô gái” đó?',
          evid: ['td_hair', 'td_crane', 'td_photo', 'td_tshirt', 'td_receipt', 'td_trainers'], ev: ['td_trainers', 'td_photo'],
          whyWho: {
            vy: 'Vy thấp (short), còn bà Thoa và Minh đều nói “cô gái” cao (tall). Bà Thoa còn thấy Vy ngồi gấp giấy ở ghế đá suốt buổi sáng.',
            chi: 'Ảnh của Nam lúc 10:15 cho thấy chị Chi đang ở trong quầy kem, đưa kem cho Lan, đúng lúc “cô gái” chạy qua sau đu quay. Chị Chi lại đi dép xăng-đan trắng nhỏ, không phải giày thể thao to.',
          },
          whyEv: 'Manh mối này chưa nối “cô gái” với một người cụ thể. Hãy tìm manh mối cho thấy “cô gái” và người đó giống nhau ở một thứ không thay được.',
          whyE: {
            td_hair: 'Tóc nhựa cho biết “cô gái” đội tóc giả, nhưng chưa cho biết ai đội.',
            td_crane: 'Con hạc giấy là một bí ẩn khác. Nó không cho biết ai lấy con gấu.',
            td_tshirt: 'Áo cỡ L cho biết người đó cao lớn. Nhưng có nhiều người cao lắm; nó chưa chỉ ra là ai.',
            td_receipt: 'Hoá đơn cho biết có người thuê tóc giả dài lúc 9:30, nhưng trên đó không ghi tên.',
          },
          why: 'Đúng rồi! “Cô gái” trong ảnh của Nam đi giày thể thao to màu xanh có sọc trắng, đúng như bé Ti kể. Anh Đạt đang đi đúng đôi giày ấy: tóc giả và áo thì bỏ được ngay, còn giày thì không kịp thay. Anh nói lúc đó mình ở quầy kem, nhưng trong ảnh không có anh. “Cô gái tóc dài” chính là anh Đạt đội tóc giả!' }],
        say('dat', 'Yes… it’s me. I’m so sorry, Dung.', 'Vâng… là em. Em xin lỗi anh Dũng nhiều lắm.'),
        nar('Đạt kể hết. Em gái Ngân của Đạt ốm cả tuần nay, chỉ nằm ở nhà. Ngân rất thích con gấu to ở gian ném lon. Ngày nào Đạt cũng ra chơi mà không thắng nổi. Sáng nay Đạt thuê tóc giả và mũ đỏ ở tiệm Sao Mai, mặc thêm cái áo vàng cũ ra ngoài áo xám, để anh Dũng không nhận ra mình. Lúc anh Dũng nắm tay giữ lại, Đạt hoảng quá, xô anh ra rồi bỏ chạy. Đạt không hề muốn anh bị đau. Chạy xuống cổng, Đạt nhét áo vàng vào thùng rác, cho con gấu, bộ tóc giả và cái mũ vào một cái túi to, gửi ở tiệm Sao Mai, rồi vội quay lại xem anh Dũng có sao không.'),
        say('dat', 'I never want to hurt you. I’m really sorry.', 'Em không bao giờ muốn làm anh đau. Em thật sự xin lỗi.'),
        mcq('td_why_wig', 'Vì sao anh Đạt phải đội tóc giả và mặc áo vàng?', [
          ['Để anh Dũng không nhận ra: ngày nào Đạt cũng chơi ở gian ném lon.', 1],
          ['Để đi diễn kịch ở khu vui chơi.', 'Đạt không đi diễn. Đạt cải trang để anh Dũng không nhận ra mình, vì ngày nào anh Dũng cũng gặp Đạt ở gian trò chơi.'],
          ['Vì trời nắng quá.', 'Mũ thì che nắng được, nhưng tóc giả dài thì không. Đạt cải trang để anh Dũng không nhận ra mình.'],
        ]),
        say('dat', 'The bear is in my bag, at the costume shop.', 'Con gấu ở trong túi của em, ở tiệm hoá trang ạ.'),
        say('yen', 'Here’s your bag, Dat. And my wig, please!', 'Túi của cháu đây, Đạt. Còn bộ tóc giả thì trả cô nhé!'),
        nar('Đạt mở túi, lấy con gấu bông to ra, hai tay trao lại cho anh Dũng. Rồi Đạt lấy bộ tóc giả và cái mũ đỏ trong túi ra, trả cô Yến.'),
        say('dung', 'Dat, you can’t take other people’s things. It’s wrong. But I understand.', 'Đạt, em không được lấy đồ của người khác. Như thế là sai. Nhưng anh hiểu mà.'),
        say('dung', 'Here. This small bear is for Ngan. And when she’s well, come and play. I can teach you to win!', 'Này. Con gấu nhỏ này tặng bé Ngân. Khi nào em ấy khoẻ, hai anh em ra chơi nhé. Anh sẽ dạy em cách thắng!'),
        nar('Đạt gọi video cho em gái. Trên màn hình điện thoại hiện ra một cô bé buộc tóc đuôi ngựa, má còn hơi đỏ vì sốt.'),
        say('ngan', 'Wow! A teddy bear for me? Thank you, Dung! Thank you, Dat!', 'Oa! Gấu bông cho em ạ? Em cảm ơn anh Dũng! Em cảm ơn anh Đạt!'),
        write('td_w_kind', 'Viết vào sổ tay: “Anh Dũng rất tốt bụng.”', 'Dung is very kind.', [
          '{Dung|He} is {very |so |really |}kind{| to Dat| to Ngan}.',
          '{Dung|He}’s {very |so |really |}kind{| to Dat| to Ngan}.',
          'Dung is a {very |}kind {man|person}.',
        ], { words: ['kind'] }),
        say('phong', 'Detective… you’re good. Really good.', 'Thám tử… cậu giỏi đấy. Giỏi thật sự.'),
        say('phong', 'Don’t tell everybody! Next time, I’m first. Or… maybe we can work together again.', 'Đừng kể với ai nhé! Lần sau tớ sẽ là người đầu tiên. Hoặc là… có khi mình lại làm cùng nhau.'),
        say('lan', 'Two detectives, one team!', 'Hai thám tử, một đội!'),
        say('lan', 'Let’s take some bread to Ngan. Our bakery is very quiet these days. We need customers.', 'Mình mang ít bánh mì đến cho bé Ngân đi. Dạo này tiệm bánh nhà tớ vắng lắm. Nhà tớ đang cần khách.'),
        say('thuha', 'Can I write a story about this? I don’t want to write Dat’s name.', 'Chị viết bài về chuyện này được không? Chị sẽ không viết tên Đạt đâu.'),
        say('me', 'Yes, please!', 'Dạ, chị viết đi ạ!'),
        say('phong', 'And the paper crane? Who puts it on the shelf?', 'Còn con hạc giấy? Ai đặt nó lên kệ nhỉ?'),
        ['flag', 'td_vy_home'],
        nar('Bạn nhìn về phía ghế đá cạnh gian ném lon. Vy đã về từ lúc nào. Bạn mở sổ tay: con hạc THE nằm cạnh con hạc SAVE. SAVE… THE… Câu ấy còn dài. Hãy xem Bảng điều tra ở nhà bạn.'),
        ['finish'],
      ],
    },
  ];
})();
