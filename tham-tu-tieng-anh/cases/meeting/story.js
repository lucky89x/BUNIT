// Case "The Meeting at the Town Hall" — the story: who stands where, what they say, the challenges, the four
// chapters. A review of Units 1–7, no past tense. Nobody is hurt in this case; Mr. Tu, Mrs. Nam and Quan (hurt in
// earlier cases) are well again, and the story says so. Vy is not a bad person: she folds the cranes because she
// loves her dad and the old street, and she is too shy to speak. The script is docs/kich-ban/meeting.md.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.meeting;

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
  // Saturday, 7:30, a little rain: a small figure in a long raincoat with a big hood writes something in the little
  // book at the bookshop door (the order book), puts a paper crane on the detective's step and goes away fast.
  // 8:10: Lan finds the crane. Fair for sharp eyes: the figure writes at the bookshop before it leaves the crane.
  C.opening = {
    room: 'mt_street', when: ['Saturday, 7:30 a.m.', 'Thứ Bảy, 7 giờ 30 sáng'], light: 0.7,
    cast: {
      culprit: { x: 0.8, y: 4.6, dir: 'right', hidden: true },
      lan: { x: 7.0, y: 1.8, dir: 'down', hidden: true },
    },
    items: { crane: { prop: 'meeting_crane', x: 0.8, y: 4.6, w: 0.5, h: 0.4, hidden: true } },
    steps: [
      ['sfx', 'tense'],
      ['line', 'Saturday morning, half past seven. It’s raining a little, and Bach Dang Street is very quiet.', 'Sáng thứ Bảy, bảy giờ rưỡi. Trời mưa lâm râm, phố Bạch Đằng còn rất vắng.'],
      ['sfx', 'steps'], ['show', 'culprit'], ['take', 'culprit', 'crane'],
      ['walk', 'culprit', [[6, 4.6], [10.8, 2.2]], 2.6],
      ['line', 'Someone in a long raincoat stops at the old bookshop. It’s closed.', 'Có ai đó mặc áo mưa dài dừng lại trước hiệu sách cũ. Hiệu sách còn đóng cửa.'],
      ['face', 'culprit', 'up'], ['wait', 0.5],
      ['line', 'The figure writes something in a small book at the door.', 'Cái bóng viết gì đó vào một cuốn sổ nhỏ treo ở cửa.'],
      ['walk', 'culprit', [[7, 3.2], [3.6, 2.2]], 2.6], ['face', 'culprit', 'up'],
      ['put', 'crane', 3.5, 1.3],
      ['line', 'At the detective’s door, the figure puts down a paper crane…', 'Trước cửa nhà thám tử, cái bóng đặt xuống một con hạc giấy…'],
      ['walk', 'culprit', [[3.6, 4.6], [0.6, 4.6]], 2.6], ['hide', 'culprit'],
      ['light', 0.2],
      ['line', 'Ten past eight. Lan runs to her neighbour’s house with the newspaper.', 'Tám giờ mười. Lan chạy sang nhà hàng xóm, tay cầm tờ báo.'],
      ['show', 'lan'], ['walk', 'lan', [[5.6, 2.6], [4.2, 2.2]], 2.4], ['face', 'lan', 'up'],
      ['line', 'There’s a paper crane on the step! What does it say?', 'Trên bậc cửa có một con hạc giấy! Trên đó viết gì vậy?'],
      ['wait', 0.5], ['clear'],
    ],
  };

  C.intro = [
    nar('Sáng thứ Bảy, 8 giờ 10. Bạn đang ăn sáng thì nghe tiếng gõ cửa dồn dập. Là Lan, nhà Lan ở ngay cạnh nhà bạn. Tay Lan cầm tờ Báo Phố Bạch Đằng số mới.'),
    say('lan', 'Detective! Look at the newspaper! The town hall meeting is today, at four o’clock!', 'Thám tử! Cậu xem báo này! Hôm nay Uỷ ban họp, lúc bốn giờ!'),
    vocab('meeting', 'town_hall'),
    ['doc', 'mt_notice'],
    vocab('committee', 'shopping_centre'),
    say('lan', 'And Mum and Dad are closing the bakery. There’s a sign on the door: FOR SALE.', 'Còn bố mẹ tớ thì đóng cửa tiệm bánh rồi. Trên cửa có tấm biển: BÁN TIỆM.'),
    nar('Lan cố cười mà mắt đỏ hoe. Tiệm bánh năm mươi năm của bà Hạnh, sau bao nhiêu tin đồn và lời chê bịa đặt, giờ thật sự sắp bị bán.'),
    mcq('mt_q_notice', 'When is the meeting?', [
      ['This afternoon, at four o’clock, at the town hall.', 1],
      ['This morning, at eight o’clock, at the bakery.', 'Tám giờ mười sáng là lúc Lan chạy sang nhà bạn. Tờ thông báo ghi “Saturday, 4:00 p.m., in the meeting room of the Town Hall”: bốn giờ chiều nay, ở Uỷ ban.'],
      ['On Sunday, at the cinema.', 'Cuộc họp không ở rạp chiếu phim. Tờ thông báo ghi thứ Bảy (hôm nay), 4 giờ chiều, ở Uỷ ban.'],
    ], { words: ['meeting', 'town_hall', 'committee'] }),
    say('me', 'Then we have one afternoon. Let’s look at my investigation board.', 'Vậy là mình chỉ có một buổi chiều. Cùng xem Bảng điều tra của tớ nào.'),
    say('lan', 'Wait. There’s something on your step. A paper crane!', 'Khoan. Có cái gì trên bậc cửa nhà cậu kìa. Một con hạc giấy!'),
    ['flag', 'mt_intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};

  // ======== Detective's Room (chapter 1) ========
  T.mt_lan1 = {
    room: 'mt_home', x: 7.4, y: 4.6, npc: 'lan', label: 'Lan', when: ['ch=1'],
    beats: [
      { id: 'mt_lan1_talk', when: ['ch=1'], steps: [
        say('lan', 'At ten past eight I come to your house with the newspaper. There’s a paper crane on your step, so I tell you.', 'Tám giờ mười tớ sang nhà cậu với tờ báo. Trên bậc cửa có một con hạc giấy, nên tớ bảo cậu.'),
        ['stmt', 'lan_morning'],
        say('lan', 'Our bakery is fifty years old. Grandma makes cakes there every morning. But now there aren’t any customers.', 'Tiệm bánh nhà tớ đã năm mươi năm. Sáng nào bà tớ cũng làm bánh ở đó. Nhưng giờ chẳng có khách nào.'),
        vocab('customer'),
        mcq('mt_q_lan', 'Nghe Lan nói. Bây giờ tiệm bánh thế nào?', [
          ['Không có khách nào.', 1],
          ['Rất đông khách.', 'Lan nói “there aren’t any customers”: không có khách nào cả.'],
          ['Bà Hạnh không làm bánh nữa.', 'Lan nói “Grandma makes cakes there every morning”: sáng nào bà cũng làm bánh. Chỉ là không có khách.'],
        ], { listen: 'Grandma makes cakes there every morning. But now there aren’t any customers.', speaker: 'lan', words: ['customer'] }),
        say('lan', 'People say bad things about it: old cakes, dust, flies… It isn’t true!', 'Người ta nói xấu tiệm tớ: bánh cũ, bụi bặm, ruồi bâu… Toàn chuyện không đúng!'),
        say('me', 'I know, Lan. Somebody pays people to say those things. Let’s find the proof.', 'Tớ biết mà, Lan. Có người trả tiền cho người khác nói những điều đó. Mình đi tìm bằng chứng nào.'),
        say('lan', 'Can we stop the shopping centre, detective? Please?', 'Mình ngăn được trung tâm thương mại không, thám tử? Đi mà?'),
      ] },
    ],
    idle: [say('lan', 'Grandma always says: “Good bread needs time.” Our street needs time too.', 'Bà tớ luôn nói: “Bánh ngon thì cần thời gian.” Phố tớ cũng cần thời gian.')],
  };
  T.mt_pin_card = {
    room: 'mt_home', x: 6.2, y: 0.8, prop: 'meeting_pin_card', w: 1.4, h: 0.9, flat: true, label: 'Danh thiếp trên Bảng điều tra',
    beats: [
      { id: 'mt_pin_card_look', when: ['ch=1'], steps: [
        nar('Bạn đứng trước Bảng điều tra. Ảnh, giấy tờ, những sợi chỉ đỏ… Mọi vụ án của mùa này đều ở đây. Góc trái là vụ nhà hàng Bếp nhà Tư.'),
        vocab('board'),
        ['lesson', 'mt_l_there'],
        nar('Ở đó ghim một tấm danh thiếp nhỏ. Bạn nhớ hẻm sau hiệu sách phố Nguyễn Du: người đàn ông đội mũ đen chạy thoát, còn Phong nhặt được tấm thiếp hắn đánh rơi.'),
        vocab('business_card', 'assistant'),
        say('me', 'I can make a copy of the card for the meeting.', 'Tớ có thể làm một bản sao tấm thiếp để mang tới cuộc họp.'),
        vocab('copy'),
        mcq('mt_q_card', 'Read the copy of the card. Who is Khang?', [
          ['He is an assistant at Quach Phat Company.', 1],
          ['He is a chef at Tu’s Kitchen.', 'Đầu bếp của nhà hàng là bác Tư. Tấm thiếp ghi QUACH PHAT COMPANY · Khang · Assistant: Khang là trợ lý của Công ty Quách Phát.'],
          ['He is a reporter at Bach Dang Street News.', 'Phóng viên là chị Thu Hà. Tấm thiếp ghi Khang là “Assistant” (trợ lý) của Công ty Quách Phát.'],
        ], { art: 'mt_card', words: ['business_card', 'assistant', 'copy'] }),
        ['clue', 'mt_card'],
        fill('mt_fill_there', 'There ___ three red strings on the board.', 'are', ['is', 'are', 'am'],
          '“strings” (những sợi chỉ) là số nhiều, nên dùng “There are”. “There is” đi với một thứ (số ít) hoặc thứ không đếm được; “am” chỉ đi với “I”.', { words: ['board'] }),
      ] },
    ],
    idle: [nar('Tấm danh thiếp của Khang, ghim dưới ảnh nhà hàng Bếp nhà Tư.')],
  };
  T.mt_pin_luc = {
    room: 'mt_home', x: 8.4, y: 0.8, prop: 'meeting_pin_luc', w: 1.4, h: 0.9, flat: true, label: 'Lời khai của Lực trên bảng',
    beats: [
      { id: 'mt_pin_luc_look', when: ['ch=1', 'beat:mt_pin_card_look'], steps: [
        nar('Bên phải là vụ chợ Tết. Tờ giấy kẻ dòng ghi lại lời khai của Lực, cậu phụ bán hàng của bà Năm, hôm hai ngày trước Tết.'),
        say('me', 'Luc says: “Khang pays me money. He says: make trouble for the shops that don’t want to go.”', 'Lực khai: “Anh Khang trả tiền cho em. Anh ấy bảo: gây chuyện ở các sạp không chịu dọn đi.”'),
        vocab('pay', 'trouble'),
        mcq('mt_q_luc', 'Why does Khang pay Luc?', [
          ['To make trouble for the shops that don’t want to go.', 1],
          ['To sell banh chung for Mrs. Nam.', 'Lực có phụ bà Năm bán hàng, nhưng tiền của Khang là để Lực gây chuyện (make trouble) ở các sạp không chịu dọn đi.'],
          ['To help the old shops.', 'Ngược lại! Khang trả tiền để Lực gây chuyện cho các cửa hàng cũ, để họ sợ mà dọn đi.'],
        ], { words: ['pay', 'trouble'] }),
        ['clue', 'mt_luc'],
        order('mt_ord_luc', 'Xếp lại: “Khang trả tiền cho Lực để gây chuyện.”', 'Khang pays Luc to make trouble.', { extra: ['pay'], words: ['pay', 'trouble'] }),
      ] },
    ],
    idle: [nar('Lời khai của Lực, ghim dưới ảnh chợ Tết.')],
  };
  T.mt_pin_tv = {
    room: 'mt_home', x: 10.6, y: 0.8, prop: 'meeting_pin_tv', w: 1.4, h: 0.9, flat: true, label: 'Lịch phát sóng trên bảng',
    beats: [
      { id: 'mt_pin_tv_look', when: ['ch=1', 'beat:mt_pin_luc_look'], steps: [
        nar('Tiếp theo là vụ rạp Sao Mai: tờ lịch phát sóng thật của tối thứ Sáu hôm ấy, chị Thu Hà đưa cho bạn.'),
        vocab('schedule', 'alibi'),
        say('me', 'Khang’s alibi: “At 8:00 on Friday evening, I’m at home. I’m watching the football on Sport TV.” But the match is off because of the rain!', 'Chứng cứ ngoại phạm của Khang: “8 giờ tối thứ Sáu, tôi ở nhà. Tôi đang xem bóng đá trên Sport TV.” Nhưng trận đấu bị hoãn vì mưa!'),
        ['doc', 'mt_tvdoc'],
        read('mt_read_tv', 'mt_tvdoc', [
          q('mt_rt1', 'What’s on Sport TV at eight o’clock?', [
            ['swimming', 1],
            ['the football match, live', 'Dòng bóng đá ghi “OFF: heavy rain in Nam Dinh. No match tonight.”: trận đấu bị hoãn, tối đó không có trận nào.'],
            ['Robot Max', 'Robot Max chiếu trên Kids TV lúc 7:00. Lúc 8:00 Sport TV chiếu bơi lội (Swimming).'],
          ]),
          q('mt_rt2', 'Why is the football off?', [
            ['because of the heavy rain in Nam Dinh', 1],
            ['because the players are ill', 'Lịch không nói gì về cầu thủ. Lịch ghi “OFF: heavy rain in Nam Dinh”: vì mưa to ở Nam Định.'],
            ['because the cinema is closed', 'Rạp đóng cửa tối thứ Sáu thì không liên quan tới trận bóng trên TV. Trận đấu bị hoãn vì mưa to ở Nam Định.'],
          ]),
        ], { words: ['schedule', 'alibi'] }),
        ['clue', 'mt_schedule'],
        write('mt_w_alibi', 'Ghi vào sổ tay. Viết câu: “Chứng cứ ngoại phạm của Khang là sai.”', 'Khang’s alibi is false.', [
          '{Khang’s|His} alibi {is false|is not true|is wrong|isn’t true|is a lie}{|, Lan}.',
          '{Lan, |}{Khang’s|his} alibi {is false|is not true|is wrong|isn’t true|is a lie}.',
        ], { words: ['alibi'] }),
      ] },
    ],
    idle: [nar('Lịch phát sóng thật của tối thứ Sáu, ghim dưới ảnh rạp Sao Mai.')],
  };
  T.mt_pin_cranes = {
    room: 'mt_home', x: 13.2, y: 0.7, prop: 'meeting_pin_cranes', w: 2.0, h: 0.7, flat: true, label: 'Hộp hạc giấy trên bảng', when: ['!beat:mt_pin_cranes_look'],
    beats: [
      { id: 'mt_pin_cranes_look', when: ['ch=1', 'beat:mt_step_look'], steps: [
        nar('Góc phải của bảng là chiếc hộp giấy trong đựng sáu con hạc, xếp thành một hàng: SAVE · THE · OLD · SHOPS · ON · BACH DANG STREET. Bạn đặt con hạc thứ bảy bên cạnh, rồi cẩn thận kẹp cả bảy con vào sổ tay để mang theo.'),
        say('lan', 'Seven cranes. All the words are in blue ink, and all the letters are capital letters.', 'Bảy con hạc. Chữ nào cũng viết bằng mực xanh, và toàn là chữ in hoa.'),
        vocab('ink', 'paper'),
        nar('Bạn soi thật kỹ từng chữ. Trên mọi con hạc, chữ A không có gạch ngang ở giữa. Thay vào đó là một dấu chấm nhỏ. SAVE, BACH, DANG… và cả TODAY, HALL trên con hạc thứ bảy.'),
        vocab('handwriting', 'dot'),
        mcq('mt_q_dot', 'Look at the letter A on the cranes. What is special about it?', [
          ['The A has a dot in the middle, not a line.', 1],
          ['The A is red.', 'Mọi chữ trên hạc đều viết bằng mực xanh. Điều đặc biệt là chữ A có một dấu chấm ở giữa, không có gạch ngang.'],
          ['There isn’t any letter A on the cranes.', 'Có chứ: SAVE, BACH, DANG, TODAY, HALL đều có chữ A. Và chữ A nào cũng có một dấu chấm nhỏ ở giữa.'],
        ], { art: 'mt_cranes', words: ['handwriting', 'dot'] }),
        ['clue', 'mt_cranes'],
        nar('Nét chữ ấy là của một người. Ai viết chữ A có chấm như thế, người đó gấp những con hạc.'),
      ] },
    ],
    idle: [nar('Chiếc hộp hạc giấy trên Bảng điều tra: sáu con hạc trắng xếp thành một hàng.')],
  };
  // Phong's four photos come onto the board with him; the crane box above them is empty by then.
  T.mt_pin_photos = {
    room: 'mt_home', x: 13.2, y: 1.15, prop: 'meeting_pin_photos', w: 2.0, h: 0.3, flat: true, label: 'Bốn tấm ảnh của Phong', when: ['beat:mt_phong_four'],
    idle: [nar('Bốn tấm ảnh Phong ghim dưới chiếc hộp hạc: anh Tuấn, chị Thu Hà, Nam và Vy. Chiếc hộp giờ đã trống, bảy con hạc nằm trong sổ tay của bạn.')],
  };
  T.mt_phong1 = {
    room: 'mt_home', x: 13.4, y: 4.6, npc: 'phong', label: 'Phong', when: ['ch=1', 'beat:mt_pin_cranes_look'],
    beats: [
      { id: 'mt_phong_four', when: ['ch=1'], steps: [
        nar('Phong chạy ào vào, thở hổn hển, tay cầm bốn tấm ảnh.'),
        say('phong', 'Detective! The meeting is today! The Xu Dong Detective Team is working today!', 'Thám tử! Hôm nay họp rồi! Đội thám tử Xứ Đông hôm nay vào việc!'),
        say('phong', 'And I have a list. Four people can fold the cranes: Tuan, Thu Ha, Nam and Vy!', 'Mà tớ có một danh sách. Bốn người có thể gấp hạc: anh Tuấn, chị Thu Hà, Nam và Vy!'),
        nar('Phong ghim bốn tấm ảnh lên Bảng điều tra, ngay dưới hộp hạc giấy.'),
        ['doc', 'mt_list'],
        read('mt_read_list', 'mt_list', [
          q('mt_rl1', 'Why is Tuan on Phong’s list?', [
            ['He folds white cake boxes every day.', 1],
            ['He has a blue pen.', 'Người có bút mực xanh trong danh sách là chị Thu Hà. Phong nghĩ tới anh Tuấn vì ngày nào anh cũng gấp hộp bánh bằng bìa trắng.'],
            ['He takes photos of the cranes.', 'Người hay chụp ảnh là Nam (và chị Thu Hà). Phong ghi anh Tuấn “folds white cake boxes every day”.'],
          ]),
          q('mt_rl2', 'What does Thu Ha always do?', [
            ['She takes photos of the cranes.', 1],
            ['She folds paper.', 'Danh sách ghi người “always folds paper” là Vy. Chị Thu Hà “always takes photos of the cranes”.'],
            ['She goes to the robot club.', 'Người đi câu lạc bộ rô-bốt là Nam.'],
          ]),
        ], { words: ['fold', 'always'] }),
        say('me', 'Phong, a list is good. But we need proof. Where is each person when a crane appears?', 'Phong, có danh sách là tốt. Nhưng mình cần bằng chứng. Mỗi người ở đâu khi một con hạc xuất hiện?'),
        vocab('proof'),
        say('phong', 'OK, OK. Proof first. I know, I know!', 'Thôi được, thôi được. Bằng chứng trước đã. Tớ biết rồi, tớ biết rồi!'),
        order('mt_ord_where', 'Xếp lại câu hỏi của bạn: “Mọi người ở đâu khi những con hạc xuất hiện?”', 'Where is everybody when the cranes appear?', { extra: ['what'], words: ['paper_crane'] }),
      ] },
    ],
    idle: [say('phong', 'Four photos, four names. And one of them folds the cranes!', 'Bốn tấm ảnh, bốn cái tên. Và một trong số đó gấp hạc!')],
  };
  T.mt_desk = {
    room: 'mt_home', x: 16.6, y: 2.5, prop: 'desk', w: 2.4, h: 1.0, label: 'Bàn học của bạn',
    idle: [nar('Bàn học của bạn: sổ tay thám tử, kính lúp, và tờ Báo Phố Bạch Đằng số 6 với dòng chữ “No Match on Friday!”.')],
  };

  // ======== Bach Dang Street ========
  T.mt_step = {
    room: 'mt_street', x: 3.5, y: 1.3, prop: 'meeting_stepcrane', w: 1.0, h: 0.6, flat: true, label: 'Bậc cửa nhà bạn', when: ['flag:mt_intro', '!clue:mt_crane7'],
    beats: [
      { id: 'mt_step_look', when: ['ch=1'], steps: [
        nar('Trên bậc cửa nhà bạn có một con hạc giấy. Nó hơi to hơn những con trước, giấy dày hơn và ngả màu kem. Trên cánh hạc có mấy chữ in hoa viết bằng mực xanh.'),
        say('me', 'There are words on it: “TODAY · 4 P.M. · TOWN HALL”.', 'Trên đó có chữ: “HÔM NAY · 4 GIỜ CHIỀU · UỶ BAN”.'),
        vocab('paper_crane', 'capital_letter'),
        say('lan', 'The seventh crane! And it knows about the meeting!', 'Con hạc thứ bảy! Mà nó còn biết cả chuyện cuộc họp!'),
        mcq('mt_q_crane7', 'Read the words on the crane. What do they tell the detective?', [
          ['Come to the town hall at four o’clock today.', 1],
          ['Buy some cakes at the bakery today.', 'Tiệm bánh đang đóng cửa. Con hạc ghi “TODAY · 4 P.M. · TOWN HALL”: hôm nay, 4 giờ chiều, ở Uỷ ban.'],
          ['Watch TV at four o’clock.', 'Con hạc không nói gì về TV. “TOWN HALL” là Uỷ ban, nơi có phiên họp lúc 4 giờ.'],
        ], { words: ['paper_crane', 'capital_letter'] }),
        ['clue', 'mt_crane7'],
        nar('Sáu con hạc trước ghép thành một câu: SAVE THE OLD SHOPS ON BACH DANG STREET. Con hạc thứ bảy không thêm chữ nào vào câu ấy. Nó chỉ nhắn: hôm nay, 4 giờ, Uỷ ban. Người gấp hạc muốn bạn có mặt ở phiên họp.'),
        say('lan', 'Who folds these cranes, detective? And who puts this one here, this morning?', 'Ai gấp những con hạc này hả thám tử? Và ai đặt con này ở đây, ngay sáng nay?'),
        vocab('fold'),
        write('mt_w_fold', 'Ghi vào sổ tay câu hỏi lớn của mùa. Viết câu: “Ai gấp những con hạc giấy?”', 'Who folds the paper cranes?', [
          'Who {folds|is folding} {the|these|all the|the white} {|paper }cranes{|, detective|, Lan}?',
        ], { words: ['fold', 'paper_crane'] }),
      ] },
    ],
    idle: [nar('Bậc cửa nhà bạn, nơi sáng nay có con hạc thứ bảy.')],
  };
  T.mt_tuan = {
    room: 'mt_street', x: 7.2, y: 3.0, npc: 'tuan', label: 'Anh Tuấn', when: ['ch=2'],
    beats: [
      { id: 'mt_tuan_talk', when: ['ch=2'], steps: [
        nar('Trước tiệm bánh đóng cửa, anh Tuấn đang gấp những tấm bìa trắng thành hộp đựng bánh, xếp thành chồng cao. Trên cửa cuốn treo tấm biển “FOR SALE”.'),
        say('tuan', 'Hi, detective. I’m folding cake boxes. Grandma wants to give cakes to everybody at the meeting.', 'Chào em, thám tử. Anh đang gấp hộp bánh. Bà muốn mang bánh tặng mọi người ở cuộc họp.'),
        say('tuan', 'I always fold the boxes. I can fold a box in ten seconds!', 'Lúc nào anh cũng là người gấp hộp. Anh gấp một cái hộp mất mười giây thôi!'),
        say('phong', 'He folds white paper very fast… Suspect number one!', 'Anh ấy gấp giấy trắng nhanh thế… Nghi phạm số một!'),
        say('me', 'Tuan, think about the teddy bear day at the fun park. Where are you that Saturday?', 'Anh Tuấn, anh nhớ lại hôm con gấu bông ở khu vui chơi nhé. Thứ Bảy hôm ấy anh ở đâu ạ?'),
        say('tuan', 'That Saturday? Here, at the bakery, all day. I usually help on Sundays, but that day I’m here from seven to six. Ask Grandma.', 'Thứ Bảy hôm ấy à? Ở đây, ở tiệm bánh, cả ngày. Anh thường phụ tiệm vào Chủ nhật, nhưng hôm đó anh ở đây từ bảy giờ sáng tới sáu giờ chiều. Em hỏi bà đi.'),
        ['stmt', 'tuan_bakery'],
        mcq('mt_q_tuan', 'Nghe anh Tuấn. Hôm khu vui chơi, anh ở đâu?', [
          ['Ở tiệm bánh, cả ngày.', 1],
          ['Ở khu vui chơi, cạnh gian ném lon.', 'Anh nói “Here, at the bakery, all day”: ở đây, ở tiệm bánh, cả ngày.'],
          ['Ở bệnh viện.', 'Anh Tuấn không nhắc gì tới bệnh viện. Anh ở tiệm bánh cả ngày, và bảo hỏi bà Hạnh.'],
        ], { listen: 'That Saturday? Here, at the bakery, all day. Ask Grandma.', speaker: 'tuan' }),
        ['lesson', 'mt_l_present'],
        vocab('always', 'never'),
        fill('mt_fill_always', 'Tuan ___ folds the cake boxes. He does it every day.', 'always', ['always', 'never', 'sometimes'],
          '“He does it every day” (ngày nào anh cũng làm) nên dùng “always” (luôn luôn). “never” là không bao giờ; “sometimes” là thỉnh thoảng.', { words: ['always', 'never'] }),
      ] },
    ],
    idle: [say('tuan', 'Ten seconds! Do you want to see? One, two, three…', 'Mười giây! Em muốn xem không? Một, hai, ba…')],
  };
  T.mt_menu = {
    room: 'mt_street', x: 5.4, y: 1.5, prop: 'meeting_menu', w: 1.0, h: 0.8, label: 'Bảng giá của tiệm bánh',
    beats: [
      { id: 'mt_menu_look', when: ['ch=2', 'beat:mt_tuan_talk'], steps: [
        nar('Cạnh cửa tiệm là tấm bảng giá anh Tuấn viết bằng phấn xanh, toàn chữ in hoa: “HANH’S BAKERY · CAKES 5,000 · BREAD 3,000 · CLOSED TODAY”.'),
        say('phong', 'Blue capital letters! Like the cranes!', 'Chữ in hoa màu xanh! Giống trên mấy con hạc!'),
        nar('Bạn lấy bảy con hạc trong sổ tay ra so. Chữ A trong HANH’S, CAKES, BREAD, TODAY của anh Tuấn đều có một gạch ngang thẳng tắp ở giữa. Không có chấm nào.'),
        mcq('mt_q_menu', 'Look at Tuan’s board and the cranes. What is different?', [
          ['On Tuan’s board, the A has a line, not a dot.', 1],
          ['Tuan’s letters aren’t capital letters.', 'Anh Tuấn cũng viết chữ in hoa. Điều khác là chữ A của anh có gạch ngang, còn chữ A trên hạc có dấu chấm.'],
          ['Tuan writes in red.', 'Anh Tuấn viết bằng phấn xanh, gần giống màu mực trên hạc. Khác nhau ở chữ A: có gạch ngang chứ không có chấm.'],
        ], { art: 'mt_menu_art', words: ['capital_letter', 'handwriting'] }),
        say('phong', 'Hmm. Tuan’s A isn’t the crane A.', 'Hừm. Chữ A của anh Tuấn không phải chữ A trên hạc.'),
      ] },
    ],
    idle: [nar('Tấm bảng giá viết phấn xanh: “HANH’S BAKERY · CAKES 5,000 · BREAD 3,000 · CLOSED TODAY”.')],
  };
  T.mt_hanh = {
    room: 'mt_street', x: 4.4, y: 2.8, npc: 'hanh', label: 'Bà Hạnh', when: ['ch=2'],
    beats: [
      { id: 'mt_hanh_talk', when: ['ch=2', 'beat:mt_tuan_talk'], steps: [
        nar('Bà Hạnh ngồi trên chiếc ghế đẩu nhỏ trước cửa tiệm, tay khẽ vuốt cánh cửa gỗ cũ.'),
        say('hanh', 'Fifty years, children. From Tuesday to Sunday, I open this door at six every morning. Today, it’s closed.', 'Năm mươi năm rồi, các cháu ạ. Từ thứ Ba đến Chủ nhật, sáng nào bà cũng mở cánh cửa này lúc sáu giờ. Hôm nay, nó đóng.'),
        say('hanh', 'Tuan? Yes, on that Saturday he’s here all day. Look at my helpers’ book.', 'Tuấn à? Ừ, thứ Bảy hôm ấy nó ở đây cả ngày. Cháu xem sổ phụ việc của bà này.'),
        ['doc', 'mt_workbook'],
        read('mt_read_work', 'mt_workbook', [
          q('mt_rw1', 'Where is Tuan on Saturday, from 7:00 a.m. to 6:00 p.m.?', [
            ['at the bakery', 1],
            ['at the fun park', 'Người đi khu vui chơi hôm ấy là Lan (cùng lớp). Sổ ghi anh Tuấn phụ tiệm từ 7:00 tới 6:00 chiều.'],
            ['at the museum', 'Sổ không nhắc tới bảo tàng. Thứ Bảy ấy anh Tuấn ở tiệm bánh cả ngày.'],
          ]),
          q('mt_rw2', 'Where is Lan on that Saturday?', [
            ['at the fun park with her class', 1],
            ['at the bakery', 'Bà ghi “Lan is at the fun park with her class”: Lan đi khu vui chơi cùng lớp.'],
            ['at the cinema', 'Sổ ghi Lan ở khu vui chơi với lớp, không phải rạp chiếu phim.'],
          ]),
        ], { words: ['alibi'] }),
        ['clue', 'mt_worklist'],
        say('hanh', 'We should keep this bakery. But there aren’t any customers now. What can we do?', 'Nhà mình nên giữ tiệm bánh này. Nhưng giờ chẳng còn khách nào. Biết làm sao đây?'),
        ['lesson', 'mt_l_should'],
        say('me', 'You shouldn’t be sad, Grandma. We have some proof, and we’re looking for more.', 'Bà đừng buồn ạ. Chúng cháu có một vài bằng chứng rồi, và đang tìm thêm.'),
        fill('mt_fill_any', 'There aren’t ___ customers at the bakery now.', 'any', ['some', 'any', 'a'],
          'Câu phủ định (aren’t) thì dùng “any”: There aren’t any customers. “some” dùng trong câu khẳng định; “a” chỉ đi với một thứ số ít, không đi với “customers”.', { words: ['customer'] }),
      ] },
    ],
    idle: [say('hanh', 'Tuan’s boxes are for the meeting. Every box has a cake in it.', 'Mấy cái hộp của Tuấn là để mang tới cuộc họp. Hộp nào cũng có một chiếc bánh.')],
  };
  T.mt_forsale = {
    room: 'mt_street', x: 7.6, y: 0.7, prop: 'meeting_forsale', w: 1.0, h: 0.7, flat: true, label: 'Biển FOR SALE',
    idle: [nar('Tấm biển “FOR SALE” (bán tiệm) treo lệch trên cửa cuốn tiệm bánh. Có ai đó đã vẽ một trái tim nhỏ bằng phấn ở góc biển.')],
  };
  T.mt_thuha = {
    room: 'mt_street', x: 12.4, y: 3.6, npc: 'thuha', label: 'Chị Thu Hà', when: ['ch=2'],
    beats: [
      { id: 'mt_thuha_talk', when: ['ch=2'], steps: [
        nar('Chị Thu Hà đang chụp ảnh dãy cửa hàng cũ. Cuốn sổ phóng viên kẹp dưới tay, cây bút mực xanh cài trên túi áo.'),
        say('thuha', 'Hello, detective! I’m writing a story for today’s meeting: “The Old Shops of Bach Dang Street”.', 'Chào em, thám tử! Chị đang viết bài cho cuộc họp hôm nay: “Những cửa hàng cũ trên phố Bạch Đằng”.'),
        say('phong', 'A blue pen… and she always takes photos of the cranes. Suspect number two!', 'Bút mực xanh… mà lúc nào chị ấy cũng chụp ảnh hạc giấy. Nghi phạm số hai!'),
        say('thuha', 'I can hear you, Phong! Yes, I love the cranes. They’re a good story. But I don’t fold them.', 'Chị nghe thấy đấy, Phong! Ừ, chị mê những con hạc. Chúng là đề tài hay. Nhưng chị không gấp chúng.'),
        say('me', 'Thu Ha, think about the museum day, when we find the crane SHOPS. Where are you?', 'Chị Thu Hà, chị nhớ lại hôm đi bảo tàng, lúc tụi em tìm thấy con hạc SHOPS nhé. Lúc ấy chị ở đâu ạ?'),
        say('thuha', 'At the hospital, all morning. I’m interviewing a doctor. I get to the museum at ten to one. Look, here’s my visitor card from the hospital.', 'Ở bệnh viện, cả buổi sáng. Chị phỏng vấn một bác sĩ. Một giờ kém mười chị mới tới bảo tàng. Đây, thẻ khách của bệnh viện đây.'),
        ['stmt', 'thuha_hosp'],
        vocab('hospital', 'visitor'),
        mcq('mt_q_pass', 'Read Thu Ha’s visitor card. When does she leave the hospital?', [
          ['At 12:40.', 1],
          ['At 9:00.', '9:00 là giờ chị VÀO bệnh viện (IN: 9:00). Giờ chị ra là OUT: 12:40.'],
          ['At 12:30.', '12:30 là lúc tìm thấy con hạc SHOPS ở bảo tàng. Lúc ấy chị vẫn ở bệnh viện, tới 12:40 mới ra.'],
        ], { art: 'mt_pass', words: ['hospital', 'visitor'] }),
        ['clue', 'mt_pass'],
        nar('Con hạc SHOPS được tìm thấy ở bảo tàng lúc 12 giờ 30. Lúc ấy chị Thu Hà vẫn còn ở bệnh viện. Còn ở rạp Sao Mai, chị tới lúc 9 giờ 15, sau khi con hạc BACH DANG STREET đã nằm trong sổ tay của bạn.'),
        nar('Chị Thu Hà mở sổ cho bạn xem trang bài viết. Tiêu đề viết tay bằng mực xanh: “THE OLD SHOPS OF BACH DANG STREET”. Chữ A trong DANG có một gạch ngang rõ ràng.'),
        order('mt_ord_thuha', 'Xếp lại: “Lúc mười hai giờ rưỡi, chị Thu Hà đang ở bệnh viện.”', 'At half past twelve Thu Ha is at the hospital.',
          { also: ['Thu Ha is at the hospital at half past twelve.'], words: ['hospital'] }),
        say('thuha', 'And the little crane on my draft in the library? Somebody draws it there. Not me!', 'Còn con hạc nhỏ trên bản nháp của chị ở thư viện ấy à? Ai đó vẽ vào đấy. Không phải chị!'),
      ] },
    ],
    idle: [say('thuha', 'Every old shop has a story. I want to write all of them.', 'Cửa hàng cũ nào cũng có một câu chuyện. Chị muốn viết hết.')],
  };
  T.mt_nam = {
    room: 'mt_street', x: 9.8, y: 5.4, npc: 'nam', label: 'Nam', when: ['ch=2'],
    beats: [
      { id: 'mt_nam_talk', when: ['ch=2'], steps: [
        nar('Nam đang ngồi xổm chụp tấm biển FOR SALE, máy ảnh của lớp đeo trước ngực.'),
        say('nam', 'Hi! I’m taking photos for my film: “Robots in Old Streets”. Do you want to see?', 'Chào! Tớ đang chụp ảnh cho phim của tớ: “Rô-bốt trên những con phố cũ”. Cậu muốn xem không?'),
        say('phong', 'Nam is always near the cranes with a camera! Suspect number three!', 'Chỗ nào có hạc là có Nam với cái máy ảnh! Nghi phạm số ba!'),
        say('nam', 'Me? Phong! On the day of the Tet market, I’m not at the market. I’m at the robot club. Look at my photo.', 'Tớ á? Phong! Sáng hôm chợ Tết tớ đâu có ở chợ. Tớ ở câu lạc bộ rô-bốt. Xem ảnh của tớ này.'),
        vocab('robot'),
        mcq('mt_q_robot', 'Look at Nam’s photo. What time is it, and where is Nam?', [
          ['It’s 9:50, and Nam is at the robot club.', 1],
          ['It’s 9:50, and Nam is at the Tet market.', 'Ảnh ghi “ROBOT CLUB · 9:50 a.m.”: Nam ở câu lạc bộ rô-bốt, cách chợ cả cây số.'],
          ['It’s 4:47, and Nam is at school.', '4:47 là giờ của một tấm ảnh khác. Ảnh đội rô-bốt ghi 9:50 sáng, ở câu lạc bộ.'],
        ], { art: 'mt_robot', words: ['robot'] }),
        ['stmt', 'nam_club'],
        ['clue', 'mt_robot'],
        nar('Con hạc ON được đặt lên mái lán sạp bánh chưng sau 9 giờ 40, lúc mọi người chạy vào đỡ bà Năm. Lúc 9 giờ 50 Nam đang ở câu lạc bộ rô-bốt, cách chợ cả cây số.'),
        say('nam', 'And look at this photo. It’s from the class camera, at school, one Thursday at 4:47. Look in the corner!', 'Còn xem tấm này nữa. Ảnh trong máy ảnh của lớp, ở trường, một chiều thứ Năm lúc 4 giờ 47. Nhìn vào góc ảnh ấy!'),
        vocab('corner'),
        nar('Trong ảnh, ở góc phòng truyền thống, một bạn gái tóc dài, mặc áo xanh ngọc, đang ngồi gấp một con hạc giấy trắng. Mặt bạn ấy cúi xuống, không rõ. Cạnh bạn ấy là một chiếc cặp màu hồng, treo một ngôi sao giấy trắng.'),
        ['lesson', 'mt_l_describe'],
        vocab('long_hair'),
        mcq('mt_q_photo', 'Look at the girl in the corner. Which sentence is right?', [
          ['She has long hair, and she’s folding a paper crane.', 1],
          ['She has short hair, and she’s taking a photo.', 'Bạn gái ấy có tóc dài (long hair), và đang gấp (folding) một con hạc giấy, không phải chụp ảnh.'],
          ['She’s wearing glasses, and she’s reading a book.', 'Trong ảnh bạn ấy không đeo kính, cũng không đọc sách. Bạn ấy đang gấp hạc giấy.'],
        ], { art: 'mt_photo447', words: ['long_hair', 'corner', 'paper_crane'] }),
        ['clue', 'mt_photo447'],
        write('mt_w_photo', 'Ghi vào sổ tay. Viết câu: “Bạn gái ấy có mái tóc dài.”', 'The girl has long hair.', [
          '{The|This|That} girl has long hair{| in the photo| in the corner}.',
          'She has long hair{| in the photo}.',
          '{The|This|That} girl in the {photo|corner} has long hair.',
        ], { words: ['long_hair'] }),
        say('nam', 'I take the photo, so I’m not in it. And it isn’t Thu Ha: her hair is short. It isn’t Lan: Lan’s bag is blue.', 'Tớ là người chụp, nên tớ không có trong ảnh. Cũng không phải chị Thu Hà: tóc chị ấy ngắn. Không phải Lan: cặp của Lan màu xanh.'),
      ] },
    ],
    idle: [say('nam', 'Robots in old streets! It’s a funny film, and a sad film too.', 'Rô-bốt trên những con phố cũ! Một bộ phim vui, mà cũng buồn nữa.')],
  };
  T.mt_kim = {
    room: 'mt_street', x: 16.8, y: 3.2, npc: 'cokim', label: 'Cô Kim quán trà', when: ['ch=2'],
    beats: [
      { id: 'mt_kim_talk', when: ['ch=2', 'beat:mt_step_look'], steps: [
        nar('Cô Kim đang lau bàn trước quán trà. Quán trà của cô mở cửa từ 7 giờ sáng.'),
        say('cokim', 'Good morning, detective! Is there a paper crane on your step this morning?', 'Chào cháu, thám tử! Sáng nay có con hạc giấy trên bậc cửa nhà cháu phải không?'),
        say('cokim', 'At half past seven, it’s raining a little. A small person in a long raincoat is at Mr. Thanh’s door. The person is writing something.', 'Lúc bảy giờ rưỡi, trời mưa lâm râm. Có một người nhỏ nhắn mặc áo mưa dài đứng ở cửa hiệu sách ông Thanh. Người đó đang viết gì đó.'),
        ['stmt', 'kim_bookshop'],
        say('cokim', 'At twenty to eight, the person is at your door. He or she puts something on your step and goes away, fast. I can’t see the face: the raincoat has a big hood.', 'Tám giờ kém hai mươi, người đó tới trước cửa nhà cháu. Người đó đặt thứ gì đó lên bậc cửa rồi đi thật nhanh. Cô không thấy mặt: áo mưa có mũ trùm to lắm.'),
        ['stmt', 'kim_step'],
        mcq('mt_q_kim', 'Nghe cô Kim. Lúc 7 giờ 40, người mặc áo mưa ở đâu?', [
          ['Ở trước cửa nhà thám tử.', 1],
          ['Ở trong tiệm bánh.', 'Tiệm bánh đang đóng cửa. Cô Kim nói “the person is at your door”: ở trước cửa nhà thám tử.'],
          ['Ở Uỷ ban.', 'Cô Kim không nhắc tới Uỷ ban. Lúc 7 giờ 40 người đó ở trước cửa nhà thám tử.'],
        ], { listen: 'At twenty to eight, the person is at your door. I can’t see the face.', speaker: 'cokim' }),
        say('phong', 'A small person… Tuan is very tall. Hmm!', 'Một người nhỏ nhắn… Anh Tuấn thì cao lêu nghêu. Hừm!'),
      ] },
    ],
    idle: [say('cokim', 'Tea, detective? My tea is good with Grandma Hanh’s cakes. I miss them!', 'Uống trà không cháu? Trà của cô uống với bánh bà Hạnh là ngon nhất. Cô nhớ bánh của bà quá!')],
  };
  T.mt_sang = {
    room: 'mt_street', x: 12.8, y: 6.6, npc: 'sang', label: 'Anh Sang', when: ['ch=2'],
    beats: [
      { id: 'mt_sang_talk', when: ['ch=2'], steps: [
        nar('Anh Sang ngồi ở ghế dài trước dãy cửa hàng, nhưng lần này không viết lời chê nào. Anh đang vẽ tiệm bánh, rất cẩn thận.'),
        say('sang', 'Hi, detective. I’m drawing the bakery. A true picture this time!', 'Chào em, thám tử. Anh đang vẽ tiệm bánh. Lần này là tranh vẽ thật!'),
        vocab('review'),
        say('me', 'Sang, think about the man in the big helmet. Do you remember anything about him?', 'Anh Sang, anh nhớ lại người đàn ông đội mũ bảo hiểm to nhé. Anh có nhớ gì về ông ta không?'),
        say('sang', 'His face? No. But his helmet is black, and there’s a red star sticker on it. I always see that star.', 'Mặt ông ta á? Không. Nhưng mũ bảo hiểm của ông ta màu đen, có một hình dán ngôi sao đỏ. Lần nào anh cũng thấy ngôi sao ấy.'),
        vocab('helmet', 'sticker'),
        ['stmt', 'sang_helmet'],
        mcq('mt_q_sang', 'Nghe anh Sang. Mũ bảo hiểm của người đàn ông thế nào?', [
          ['Màu đen, có hình dán ngôi sao đỏ.', 1],
          ['Màu đỏ, có hình dán ngôi sao đen.', 'Ngược rồi! Anh Sang nói “his helmet is black” (mũ màu đen) và “a red star sticker” (hình dán ngôi sao đỏ).'],
          ['Màu trắng, không có hình dán.', 'Anh Sang nói mũ màu đen (black) và có một hình dán (sticker) ngôi sao đỏ.'],
        ], { listen: 'His helmet is black, and there’s a red star sticker on it.', speaker: 'sang', words: ['helmet', 'sticker', 'review'] }),
      ] },
    ],
    idle: [say('sang', 'Hot and soft bread, and a true review. That’s my new rule.', 'Bánh mì nóng và mềm, và lời nhận xét thật lòng. Đó là quy tắc mới của anh.')],
  };
  T.mt_signpost = {
    room: 'mt_street', x: 17.8, y: 2.2, prop: 'meeting_signpost', w: 0.6, h: 0.9, label: 'Biển chỉ đường',
    idle: [nar('Tấm biển chỉ đường: “TOWN HALL →”. Uỷ ban phường ở cuối phố Bạch Đằng, đi qua cửa bên phải.')],
  };
  T.mt_lan3 = {
    room: 'mt_street', x: 17.6, y: 5.2, npc: 'lan', label: 'Lan', when: ['ch=3'],
    beats: [
      { id: 'mt_lan_way', when: ['ch=3'], steps: [
        say('lan', 'The town hall is at the end of our street. Go along Bach Dang Street, and it’s on your right, opposite the post office.', 'Uỷ ban ở cuối phố tớ thôi. Đi dọc phố Bạch Đằng, nó ở bên tay phải, đối diện bưu điện.'),
        vocab('opposite', 'between'),
        ['lesson', 'mt_l_compare'],
        say('lan', 'Mr. Quach always says: “A shopping centre is bigger and more modern than the old shops.”', 'Ông Quách lúc nào cũng nói: “Trung tâm thương mại to hơn và hiện đại hơn những cửa hàng cũ.”'),
        vocab('modern'),
        say('lan', 'Bigger, yes. But our street is older and friendlier!', 'To hơn thì đúng. Nhưng phố tớ lâu đời hơn và thân thiện hơn!'),
        fill('mt_fill_more', 'A shopping centre is ___ modern than the old shops.', 'more', ['more', 'most', 'much'],
          '“modern” là tính từ dài, so sánh hơn thì dùng “more modern than”. “most” là so sánh nhất (chưa học ở đây); “much modern” không đúng.', { words: ['modern', 'shopping_centre'] }),
        order('mt_ord_way', 'Xếp lại: “Uỷ ban ở đối diện bưu điện.”', 'The town hall is opposite the post office.', { also: ['The post office is opposite the town hall.'], extra: ['between'], words: ['opposite', 'town_hall'] }),
        mcq('mt_q_between', 'Where is Mr. Thanh’s bookshop?', [
          ['It’s between the bakery and the tea shop.', 1],
          ['It’s opposite the town hall.', 'Đối diện Uỷ ban là bưu điện (Lan vừa nói). Hiệu sách ông Thanh ở giữa tiệm bánh và quán trà cô Kim.'],
          ['It’s behind the cinema.', 'Hiệu sách không ở sau rạp chiếu phim. Nó nằm giữa tiệm bánh và quán trà: between the bakery and the tea shop.'],
        ], { words: ['between'] }),
        say('lan', 'Come on! Grandma and Tuan are at the town hall now, with all the cake boxes.', 'Đi nào! Bà với anh Tuấn đang ở Uỷ ban rồi, mang theo cả chồng hộp bánh.'),
      ] },
    ],
    idle: [say('lan', 'Go along the street. The town hall is on your right!', 'Đi dọc phố nhé. Uỷ ban ở bên tay phải!')],
  };

  // ======== Thanh's Bookshop (chapter 2) ========
  T.mt_thanh = {
    room: 'mt_bookshop', x: 13.8, y: 2.4, npc: 'thanh', label: 'Ông Thanh, chủ hiệu sách',
    beats: [
      { id: 'mt_thanh_talk', when: ['ch=2'], steps: [
        nar('Hiệu sách ông Thanh nhỏ xíu, cũ kỹ, sách xếp cao tới trần. Mùi giấy cũ thơm thơm. Ông Thanh, tóc bạc, đội mũ nồi, kính trễ xuống mũi, đứng sau quầy. Trên quầy có một con hạc giấy trắng nhỏ.'),
        say('thanh', 'Welcome, young detectives! This bookshop is seventy years old. It’s older than me!', 'Chào các thám tử nhỏ! Hiệu sách này bảy mươi năm tuổi rồi. Nó còn già hơn cả ông!'),
        say('me', 'Mr. Thanh, do you sell paper for paper cranes?', 'Ông Thanh ơi, ông có bán giấy gấp hạc không ạ?'),
        say('thanh', 'Yes! White Crane paper. It’s very special: there’s a tiny crane mark on every piece, in the corner. And only my shop sells it in Hai Duong.', 'Có chứ! Giấy White Crane (Hạc Trắng). Loại này đặc biệt lắm: tờ nào cũng có một dấu hình con hạc nhỏ xíu ở góc. Mà cả Hải Dương chỉ hiệu ông bán thôi.'),
        say('thanh', 'Only one customer buys it: a quiet girl with long hair. She always comes on Sunday mornings, at half past seven, and she always buys one pack. She never says her name.', 'Chỉ có một khách mua: một cô bé ít nói, tóc dài. Sáng Chủ nhật nào cô bé cũng đến lúc bảy giờ rưỡi, lần nào cũng mua một xấp. Cô bé chẳng bao giờ nói tên.'),
        vocab('pack'),
        ['stmt', 'thanh_girl'],
        mcq('mt_q_thanh', 'Nghe ông Thanh. Cô bé mua giấy White Crane khi nào?', [
          ['Sáng Chủ nhật nào cũng đến, lúc bảy giờ rưỡi.', 1],
          ['Chiều thứ Bảy, lúc bốn giờ.', 'Ông Thanh nói “on Sunday mornings, at half past seven”: sáng Chủ nhật, bảy giờ rưỡi.'],
          ['Thỉnh thoảng mới đến, không có giờ nào cố định.', 'Ông nói “She always comes…”: lúc nào cũng đến, đúng sáng Chủ nhật, bảy giờ rưỡi.'],
        ], { listen: 'She always comes on Sunday mornings, at half past seven, and she always buys one pack.', speaker: 'thanh', words: ['customer', 'pack', 'always'] }),
        say('thanh', 'I open at eight, so she waits at my door. Then she folds a little crane for me, every time. Look, here’s one!', 'Ông mở cửa lúc tám giờ, nên cô bé đứng chờ ở cửa. Rồi lần nào cô bé cũng gấp tặng ông một con hạc nhỏ. Xem này, một con đây!'),
        ['doc', 'mt_sales'],
        nar('Bạn sững lại. Hiệu sách ở ngay cạnh tiệm bánh nhà Lan. Con hạc đầu tiên, SAVE, xuất hiện ở bậu cửa sổ phòng bà Hạnh vào một sáng Chủ nhật…'),
        mcq('mt_q_sunday', 'Con hạc SAVE xuất hiện vào một sáng Chủ nhật, ở cửa sổ phòng bà Hạnh. Lời ông Thanh cho biết điều gì?', [
          ['The quiet girl is on Bach Dang Street every Sunday morning.', 1],
          ['The quiet girl is Lan.', 'Lan sống ngay cạnh hiệu sách, ông Thanh biết Lan từ bé. Ông nói cô bé mua giấy “never says her name”: một khách lạ, không phải Lan.'],
          ['Mr. Thanh folds all the cranes.', 'Ông Thanh chỉ bán giấy và được tặng một con hạc nhỏ. Sổ bán hàng cho thấy người mua giấy White Crane là cô bé ít nói.'],
        ], { words: ['customer'] }),
      ] },
    ],
    idle: [say('thanh', 'Books, paper, pens… and stories. An old shop is full of stories.', 'Sách, giấy, bút… và chuyện. Một cửa hàng cũ chứa đầy những câu chuyện.')],
  };
  T.mt_shelf = {
    room: 'mt_bookshop', x: 4.6, y: 1.6, prop: 'meeting_papershelf', w: 2.6, h: 1.0, label: 'Giá giấy màu',
    beats: [
      { id: 'mt_shelf_look', when: ['ch=2', 'beat:mt_thanh_talk'], steps: [
        nar('Trên giá giấy, ngăn “WHITE CRANE PAPER” trống trơn. Ông Thanh dán ở đó một mẩu giấy: “No White Crane paper today. Sorry!”'),
        say('thanh', 'There isn’t any White Crane paper today. The new packs come on Monday. Here’s my last piece: I keep it for my shop window. Hold it up to the light.', 'Hôm nay không còn tờ giấy White Crane nào. Thứ Hai mới có xấp mới. Đây là tờ cuối cùng: ông giữ để bày ở tủ kính. Cháu giơ nó lên chỗ sáng mà xem.'),
        ['lesson', 'mt_l_count'],
        vocab('mark'),
        nar('Bạn giơ tờ giấy lên trước ô cửa sổ. Ở góc tờ giấy hiện ra một con hạc nhỏ xíu, mờ mờ. Bạn soi tiếp sáu con hạc trong sổ tay: con nào cũng có con hạc nhỏ ấy ở một góc cánh. Đúng là giấy White Crane.'),
        ['clue', 'mt_paper'],
        fill('mt_fill_paper', 'How ___ White Crane paper is there today? — There isn’t any.', 'much', ['much', 'many', 'a'],
          '“paper” (giấy) là danh từ không đếm được, nên hỏi “How much paper”. “How many” dùng cho thứ đếm được (How many packs?); “a” không đứng sau “How”.', { words: ['paper'] }),
        nar('Rồi bạn soi con hạc thứ bảy. Không có con hạc nhỏ nào. Giấy của nó dày hơn, màu kem… Không phải giấy White Crane.'),
      ] },
    ],
    idle: [nar('Giá giấy màu của ông Thanh. Ngăn “WHITE CRANE PAPER” trống trơn.')],
  };
  T.mt_orderbook = {
    room: 'mt_bookshop', x: 8.0, y: 6.6, prop: 'meeting_orderstand', w: 0.8, h: 0.9, label: 'Sổ đặt hàng',
    beats: [
      { id: 'mt_orderbook_look', when: ['ch=2', 'beat:mt_shelf_look', 'stmt:kim_step'], steps: [
        nar('Trên giá gỗ cạnh cửa là cuốn sổ nhỏ buộc dây, bìa ghi “ORDER BOOK — Can’t find it? Write it here!”. Tối nào ông Thanh cũng treo nó ngoài cửa để khách viết khi tiệm đóng cửa.'),
        vocab('order'),
        say('thanh', 'I open at eight. At eight o’clock this morning, there’s a new line in my order book. No name, of course!', 'Ông mở cửa lúc tám giờ. Tám giờ sáng nay, trong sổ đặt hàng có thêm một dòng mới. Tất nhiên là không có tên!'),
        ['stmt', 'thanh_order'],
        ['doc', 'mt_orderdoc'],
        read('mt_read_order', 'mt_orderdoc', [
          q('mt_ro1', 'What does the new line ask for?', [
            ['two packs of White Crane paper', 1],
            ['five blue pens', 'Năm cây bút xanh là dòng của chị Thu Hà, từ thứ Năm. Dòng mới sáng nay đặt “WHITE CRANE PAPER · 2 PACKS”.'],
            ['a robot magazine', 'Tạp chí rô-bốt là dòng Nam viết hôm thứ Tư. Dòng mới đặt hai xấp giấy White Crane.'],
          ]),
          q('mt_ro2', 'What colour is the ink of the new line?', [
            ['blue', 1],
            ['black', 'Mực đen là dòng của Nam. Dòng mới viết bằng mực xanh, giống chữ trên những con hạc.'],
            ['red', 'Trong sổ không có dòng nào mực đỏ. Dòng mới viết bằng mực xanh.'],
          ]),
        ], { words: ['order', 'ink', 'pack'] }),
        mcq('mt_q_newline', 'Look at the new line. What do you see?', [
          ['Every A has a dot, like the A on the cranes.', 1],
          ['Every A has a line, like the A on Tuan’s board.', 'Nhìn lại nhé: chữ A trong CRANE, PAPER, PACKS có một dấu chấm ở giữa, không phải gạch ngang.'],
          ['There aren’t any capital letters.', 'Dòng mới viết toàn chữ in hoa: WHITE CRANE PAPER · 2 PACKS · PLEASE!'],
        ], { art: 'mt_order', words: ['dot', 'handwriting'] }),
        ['clue', 'mt_order'],
        say('phong', 'So the crane person writes this line! This morning, before eight!', 'Vậy người gấp hạc viết dòng này! Sáng nay, trước tám giờ!'),
        mcq('mt_q_seven', 'Why is the seventh crane on different paper, without the crane mark?', [
          ['Because there isn’t any White Crane paper today.', 1],
          ['Because the crane person doesn’t like white paper.', 'Sáu con trước đều gấp bằng giấy White Crane màu trắng. Hôm nay người gấp hạc hết giấy, tiệm cũng hết, nên phải đặt thêm hai xấp và gấp con thứ bảy bằng loại giấy khác.'],
          ['Because Mr. Thanh folds it.', 'Ông Thanh không gấp những con hạc có chữ. Ông chỉ bán giấy, và hôm nay giấy White Crane đã hết.'],
        ], { words: ['mark', 'paper'] }),
        say('phong', 'Let’s put this morning in order, detective!', 'Mình xếp lại sáng nay theo thứ tự đi, thám tử!'),
        ['ch', { id: 'mt_time_morning', type: 'timeline', items: [
          { t: '7:30 a.m.', en: 'Somebody writes a new line in Mr. Thanh’s order book.' },
          { t: '7:40 a.m.', en: 'Somebody puts a paper crane on the detective’s step.' },
          { t: '8:00 a.m.', en: 'Mr. Thanh opens the bookshop and sees the new line.' },
          { t: '8:10 a.m.', en: 'Lan comes to the detective’s house with the newspaper.' },
        ], words: ['order', 'paper_crane'] }],
        say('thanh', 'Two packs! She’s very busy with her cranes, I think.', 'Hai xấp cơ! Chắc cô bé đang bận gấp hạc lắm đây.'),
        ['flag', 'mt_morning'],
      ] },
    ],
    idle: [nar('Cuốn sổ đặt hàng của ông Thanh, có dòng mực xanh mới viết sáng nay.')],
  };

  // ======== Town Hall Lobby ========
  T.mt_ngoc = {
    room: 'mt_lobby', x: 4.4, y: 1.8, npc: 'ngoc', label: 'Cô Ngọc, cán bộ Uỷ ban',
    beats: [
      { id: 'mt_ngoc_talk', when: ['ch>=3'], steps: [
        nar('Sảnh Uỷ ban phường mát rượi, sàn đá sáng bóng, một dải thảm đỏ chạy dọc lối đi. Sau bàn tiếp đón, cô Ngọc, cán bộ Uỷ ban, mỉm cười.'),
        say('ngoc', 'Good afternoon! Are you here for the meeting? It starts at four o’clock in the meeting room.', 'Chào các cháu! Các cháu đến dự họp à? Bốn giờ bắt đầu, ở phòng họp.'),
        say('ngoc', 'Visitors must sign the visitor book. And in the meeting room, you mustn’t run or shout.', 'Khách phải ký tên vào sổ khách. Còn trong phòng họp thì không được chạy hay la hét.'),
        vocab('sign'),
        mcq('mt_q_rules', 'What must visitors do?', [
          ['They must sign the visitor book.', 1],
          ['They must run to the meeting room.', 'Ngược lại! Cô Ngọc nói “you mustn’t run or shout”: không được chạy hay la hét. Khách phải ký tên vào sổ khách.'],
          ['They mustn’t come to the meeting.', 'Cuộc họp mở cho mọi người dân phố Bạch Đằng. Khách chỉ cần ký tên vào sổ khách.'],
        ], { words: ['visitor', 'sign'] }),
        say('me', 'Ms. Ngoc, can we read Quach Phat’s plan for the meeting?', 'Cô Ngọc ơi, chúng cháu đọc kế hoạch của Quách Phát cho cuộc họp được không ạ?'),
        ['lesson', 'mt_l_wh'],
        vocab('plan'),
        order('mt_ord_ask', 'Hỏi cô Ngọc: “Kế hoạch của Quách Phát ở đâu ạ?”', 'Where is Quach Phat’s plan?', { extra: ['what'], words: ['plan'] }),
        say('ngoc', 'It’s in the records room, through that door. Everybody can read it. Mr. Long is there already.', 'Ở phòng lưu trữ, cháu đi qua cánh cửa phía trên kia. Ai cũng được đọc. Bác Long đang ở đó rồi.'),
      ] },
    ],
    idle: [say('ngoc', 'Please sign the visitor book, and please don’t run!', 'Các cháu nhớ ký sổ khách, và đừng chạy nhé!')],
  };
  T.mt_vbook = {
    room: 'mt_lobby', x: 6.9, y: 2.8, prop: 'meeting_visitorbook', w: 0.7, h: 0.8, label: 'Sổ khách',
    beats: [
      { id: 'mt_vbook_look', when: ['ch>=3', 'beat:mt_ngoc_talk'], steps: [
        nar('Cuốn sổ khách nằm mở trên giá. Bạn cầm bút ký tên.'),
        write('mt_w_sign', 'Viết vào sổ khách lý do bạn tới. Viết câu: “Tôi đến dự cuộc họp.”', 'I am here for the meeting.', [
          '{I am|I’m} here for the meeting{| at four| at four o’clock| today}.',
          '{I am|I’m} here for {the|this} {|town hall }meeting{|, Ms. Ngoc}.',
        ], { words: ['visitor', 'sign'] }),
        ['doc', 'mt_vdoc'],
        nar('Bạn đọc lướt những dòng phía trên. Dòng thứ tư viết bằng mực xanh, toàn chữ in hoa: QUACH TUONG VY. Chữ A trong QUACH có một dấu chấm nhỏ ở giữa, giống hệt chữ A trên những con hạc.'),
        vocab('family_name', 'daughter'),
        read('mt_read_visitors', 'mt_vdoc', [
          q('mt_rv1', 'Who is with Mr. Quach at 2:10?', [
            ['Quach Tuong Vy, from class 6B', 1],
            ['Thu Ha', 'Chị Thu Hà ký tên lúc 1:30, một mình, để viết bài. Lúc 2:10 người đi cùng ông Quách ghi “QUACH TUONG VY (6B) — with my dad”.'],
            ['Mr. Long', 'Bác Long ký lúc 1:00. Dòng 2:10 sau ông Quách là QUACH TUONG VY, lớp 6B, “with my dad” (đi cùng bố).'],
          ]),
          q('mt_rv2', 'What is Vy’s family name?', [
            ['Quach', 1],
            ['Tuong', 'Ở Việt Nam, họ đứng đầu tiên: QUACH Tuong Vy. “Tuong Vy” là tên (Tường Vy).'],
            ['Vy', 'Vy là tên gọi của bạn ấy. Họ đứng đầu tiên: QUACH.'],
          ]),
        ], { words: ['visitor', 'family_name'] }),
        ['clue', 'mt_visitors'],
        say('lan', 'Quach? Vy’s family name is Quach? “With my dad”… So Mr. Quach is Vy’s dad!', 'Quách? Họ của Vy là Quách à? “Đi cùng bố”… Vậy ông Quách là bố của Vy!'),
        fill('mt_fill_daughter', 'Vy is Mr. Quach’s ___.', 'daughter', ['daughter', 'son', 'sister'],
          'Vy là con gái của ông Quách: daughter. “son” là con trai, “sister” là chị hoặc em gái. Ở Việt Nam con thường mang họ của bố, nên Vy họ Quách.', { words: ['daughter', 'family_name'] }),
      ] },
    ],
    idle: [nar('Sổ khách của Uỷ ban. Dòng mực xanh: QUACH TUONG VY (6B) — with my dad.')],
  };
  T.mt_notice = {
    room: 'mt_lobby', x: 9.0, y: 0.7, prop: 'meeting_noticeboard', w: 2.0, h: 0.9, flat: true, label: 'Bảng tin',
    idle: [
      ['doc', 'mt_notice'],
      nar('Bên cạnh tờ thông báo là tờ nội quy: “Visitors must sign the visitor book. You mustn’t run or shout in the meeting room. Please turn off your phone.”'),
    ],
  };
  T.mt_quach = {
    room: 'mt_lobby', x: 11.0, y: 2.6, npc: 'quach', label: 'Ông Quách', when: ['ch=3'],
    beats: [
      { id: 'mt_quach_talk', when: ['ch=3', 'beat:mt_vbook_look'], steps: [
        nar('Một người đàn ông mặc vest xám, đeo kính, đứng dưới chiếc đồng hồ lớn, tay cầm tập tài liệu dày. Bạn nhận ra ngay: người ngồi ăn trưa với Vy ở nhà hàng bác Tư, người nghe điện thoại ở chợ hoa ngày Tết. Ông Quách.'),
        say('quach', 'Ah, the young detectives. I know you from the newspaper. You’re very clever.', 'À, các thám tử nhỏ. Tôi biết các cháu qua báo. Các cháu thông minh lắm.'),
        say('quach', 'A shopping centre is good for Bach Dang Street. It’s bigger, cleaner and more modern than the old shops. And there are more jobs too.', 'Trung tâm thương mại tốt cho phố Bạch Đằng. Nó to hơn, sạch hơn và hiện đại hơn những cửa hàng cũ. Lại có thêm nhiều việc làm nữa.'),
        ['stmt', 'quach_good'],
        say('me', 'Mr. Quach, what about Khang? He makes trouble for the old shops.', 'Ông Quách, còn Khang thì sao ạ? Anh ta gây chuyện cho những cửa hàng cũ.'),
        say('quach', 'Khang? He isn’t in my company. I don’t know him well. And my company never makes trouble for anybody.', 'Khang à? Cậu ta không làm cho công ty tôi. Tôi không biết rõ cậu ta. Và công ty tôi không bao giờ gây chuyện với ai cả.'),
        ['stmt', 'quach_khang'],
        mcq('mt_q_quach', 'Nghe ông Quách. Ông nói gì về Khang?', [
          ['Khang không làm cho công ty ông.', 1],
          ['Khang là trợ lý giỏi nhất của ông.', 'Ông Quách nói “He isn’t in my company”: Khang không làm cho công ty ông. (Lời ấy có đúng không thì phải kiểm tra.)'],
          ['Khang đang ở nhà xem bóng đá.', 'Ông Quách không nói về bóng đá. Ông nói Khang không làm cho công ty ông, và công ty ông không bao giờ gây chuyện.'],
        ], { listen: 'Khang? He isn’t in my company. And my company never makes trouble for anybody.', speaker: 'quach', words: ['never'] }),
        nar('Ông Quách liếc đồng hồ rồi quay đi. Ở góc sảnh, Vy ngồi im trên ghế dài, cúi đầu.'),
      ] },
    ],
    idle: [say('quach', 'The meeting starts at four. Please don’t be late, children.', 'Bốn giờ là họp. Các cháu đừng đến muộn nhé.')],
  };
  T.mt_vy = {
    room: 'mt_lobby', x: 16.0, y: 6.6, npc: 'vy', label: 'Vy', when: ['ch>=3'],
    beats: [
      { id: 'mt_vy_talk', when: ['ch=3', 'beat:mt_vbook_look'], steps: [
        nar('Vy ngồi một mình ở góc sảnh, tay gấp một ngôi sao giấy. Chiếc cặp màu hồng đặt bên cạnh, treo lủng lẳng một ngôi sao giấy trắng.'),
        say('me', 'Hi, Vy. Is Mr. Quach your dad?', 'Chào Vy. Ông Quách là bố cậu à?'),
        say('vy', '…Yes. He’s my dad. Please don’t be angry with him. He’s a good dad. He’s just very busy.', '…Ừ. Bố tớ đấy. Các cậu đừng giận bố tớ nhé. Bố tớ là một người bố tốt. Chỉ là bố rất bận.'),
        vocab('shy'),
        say('me', 'Vy, do you like the shopping centre plan?', 'Vy, cậu có thích kế hoạch trung tâm thương mại không?'),
        say('vy', 'No. I love the old shops: the bookshop, the bakery… But I can’t say it to my dad. I’m very shy.', 'Không. Tớ thương những cửa hàng cũ: hiệu sách, tiệm bánh… Nhưng tớ không nói được với bố. Tớ nhút nhát lắm.'),
        mcq('mt_q_vy', 'What does Vy think about the shopping centre plan?', [
          ['She doesn’t like it, but she can’t say it to her dad.', 1],
          ['She loves it because it’s modern.', 'Vy nói “No. I love the old shops”: bạn ấy không thích kế hoạch, bạn ấy thương những cửa hàng cũ.'],
          ['She doesn’t know about the plan.', 'Vy biết kế hoạch của bố. Bạn ấy không thích nó, nhưng “I can’t say it to my dad”: không nói được với bố.'],
        ], { words: ['shy', 'shopping_centre'] }),
        nar('Vy cúi xuống, vuốt phẳng ngôi sao giấy trên đầu gối. Bạn để ý chiếc cặp hồng, và ngôi sao giấy treo trên đó…'),
        say('vy', 'Detective… please go to the meeting at four. Please.', 'Thám tử… cậu nhớ đến cuộc họp lúc bốn giờ nhé. Nhớ nhé.'),
      ] },
    ],
    idle: [nar('Vy ngồi lặng lẽ gấp giấy, chiếc cặp hồng đặt bên cạnh.')],
  };
  T.mt_phong_l = {
    room: 'mt_lobby', x: 8.8, y: 5.6, npc: 'phong', label: 'Phong', when: ['ch>=3'],
    beats: [
      { id: 'mt_phong_vy', when: ['ch=3', 'beat:mt_vy_talk'], steps: [
        say('phong', 'Vy is Mr. Quach’s daughter! She’s in my class, and she never says anything!', 'Vy là con gái ông Quách! Bạn ấy học cùng lớp tớ, mà chẳng bao giờ nói gì!'),
        say('phong', 'Wait… Vy always folds paper. And her dad is Mr. Quach. And the seventh crane…', 'Khoan… Vy lúc nào cũng gấp giấy. Bố bạn ấy là ông Quách. Mà con hạc thứ bảy…'),
        say('me', 'Slow down, Phong. Thinking isn’t enough. Remember Mr. Long: a good detective always needs proof.', 'Từ từ đã, Phong. Nghĩ thôi chưa đủ. Nhớ lời bác Long không: thám tử giỏi luôn cần bằng chứng.'),
        say('phong', 'I know, I know. Proof first! Mr. Long is in the records room. Let’s go.', 'Biết rồi, biết rồi. Bằng chứng trước đã! Bác Long ở phòng lưu trữ. Đi thôi.'),
        fill('mt_fill_but', 'Vy is very quiet, ___ she notices everything.', 'but', ['but', 'so', 'because'],
          '“but” (nhưng) nối hai ý trái ngược: Vy rất ít nói, NHƯNG lại để ý mọi thứ. “so” đứng trước kết quả, “because” đứng trước lý do: ít nói đâu phải là lý do hay kết quả của việc để ý mọi thứ.', { words: ['shy'] }),
      ] },
      { id: 'mt_phong_table', when: ['ch>=4'], steps: [
        nar('Phong kéo bạn ra một góc sảnh, mở sổ tay. Hai bạn cùng lập bảng: con hạc nào, ở đâu, lúc ấy ai có mặt.'),
        ['doc', 'mt_cranetable'],
        read('mt_read_table', 'mt_cranetable', [
          q('mt_rtb1', 'Where is Tuan when the crane THE appears?', [
            ['at the bakery, all day', 1],
            ['at the fun park', 'Sổ phụ việc của bà Hạnh ghi hôm ấy anh Tuấn ở tiệm từ 7:00 tới 6:00 chiều.'],
            ['at the town hall', 'Hôm ấy chẳng có ai ở Uỷ ban cả. Anh Tuấn phụ tiệm bánh cả ngày.'],
          ]),
          q('mt_rtb2', 'Where is Thu Ha when you find the crane SHOPS?', [
            ['at the hospital', 1],
            ['at the museum', 'Thẻ khách ghi chị ở bệnh viện tới 12:40, mà con hạc SHOPS được tìm thấy lúc 12:30.'],
            ['at the bakery', 'Bảng ghi chị ở bệnh viện (thẻ khách của bệnh viện).'],
          ]),
          q('mt_rtb3', 'Where is Nam when the crane ON appears?', [
            ['at the robot club', 1],
            ['at the Tet market', 'Ảnh đội rô-bốt ghi 9:50: Nam ở câu lạc bộ, cách chợ cả cây số.'],
            ['at the cinema', 'Bảng ghi Nam ở câu lạc bộ rô-bốt sáng Tết.'],
          ]),
        ], { words: ['paper_crane'] }),
        say('phong', 'Three people have an alibi for one crane. Only one person has no alibi at all…', 'Ba người có chứng cứ ngoại phạm cho một con hạc. Chỉ có một người không có chứng cứ ngoại phạm nào…'),
        say('me', 'And the handwriting, the paper, the photo… Let’s talk to everybody, Phong.', 'Còn nét chữ, loại giấy, tấm ảnh nữa… Mình nói chuyện với mọi người đi, Phong.'),
      ] },
    ],
    idle: [say('phong', 'Proof first, proof first… It’s my new song!', 'Bằng chứng trước, bằng chứng trước… Đó là bài hát mới của tớ!')],
  };

  // ======== Records Room (chapter 3) ========
  T.mt_file = {
    room: 'mt_archive', x: 9.4, y: 3.6, prop: 'meeting_filetable', w: 4.4, h: 1.2, label: 'Hồ sơ của Quách Phát',
    beats: [
      { id: 'mt_file_look', when: ['ch>=3', 'beat:mt_ngoc_talk'], steps: [
        nar('Trên bàn dài giữa phòng lưu trữ là một tập hồ sơ dày, bìa xanh: “QUACH PHAT COMPANY — BACH DANG SHOPPING CENTRE — PLAN”. Bạn lật tới trang có bảng danh sách.'),
        ['doc', 'mt_plandoc'],
        read('mt_read_plan', 'mt_plandoc', [
          q('mt_rp1', 'What do the old shops say to Quach Phat?', [
            ['No', 1],
            ['Yes', 'Cột “Answer” ghi NO ở mọi dòng: cửa hàng nào cũng nói “không” với Quách Phát.'],
            ['Maybe', 'Không có dòng nào ghi “maybe” (có lẽ). Tất cả đều là NO.'],
          ]),
          q('mt_rp2', 'Who visits the old shops for Quach Phat?', [
            ['Khang, their assistant', 1],
            ['Mr. Quach', 'Cột “Who visits them?” ghi “Khang, our assistant” ở mọi dòng, không phải ông Quách.'],
            ['Thu Ha', 'Chị Thu Hà là phóng viên, không làm cho Quách Phát. Người tới các cửa hàng là “Khang, our assistant”.'],
          ]),
          q('mt_rp3', 'Which place is on the list?', [
            ['Sao Mai Cinema', 1],
            ['the museum', 'Bảo tàng (Vụ 5) không có trong danh sách: vụ ấy không dính tới Quách Phát.'],
            ['the fun park', 'Khu vui chơi (Vụ 3) không có trong danh sách: vụ ấy không dính tới Quách Phát.'],
          ]),
        ], { words: ['plan', 'assistant'] }),
        ['clue', 'mt_plan'],
        nar('Bạn lặng người. Nhà hàng bác Tư, sạp bánh chưng của bà Năm, rạp Sao Mai, tiệm bánh nhà Lan, hiệu sách, quán trà… Những nơi gặp chuyện xui chính là những nơi đã nói “không” với Quách Phát. Và người tới “nói chuyện” với họ luôn là Khang.'),
        ['ch', { id: 'mt_contra_khang', type: 'contra', q: 'Một lời khai không đúng sự thật. Chọn lời khai đó và chứng cứ bác bỏ nó.',
          stmts: ['tuan_bakery', 'thuha_hosp', 'nam_club', 'kim_step', 'quach_good', 'quach_khang'], evid: ['mt_card', 'mt_plan', 'mt_worklist', 'mt_pass', 'mt_robot'],
          stmt: 'quach_khang', ev: ['mt_plan', 'mt_card'], words: ['assistant', 'business_card'],
          why: 'Ông Quách nói Khang không làm cho công ty ông. Nhưng chính bản kế hoạch Quách Phát nộp cho Uỷ ban ghi “Khang, our assistant” (Khang, trợ lý của chúng tôi), và tấm danh thiếp Khang đánh rơi ở hẻm sau ghi QUACH PHAT COMPANY · Khang · Assistant. Khang làm cho Công ty Quách Phát. (Lời ông Quách “trung tâm thương mại to hơn, hiện đại hơn” thì không sai.)' }],
        say('me', 'Khang works for Quach Phat. It’s here, in their own plan!', 'Khang làm cho Quách Phát. Ghi ngay đây, trong chính bản kế hoạch của họ!'),
      ] },
    ],
    idle: [nar('Tập hồ sơ bìa xanh của Công ty Quách Phát, mở ở trang danh sách các cửa hàng cũ.')],
  };
  T.mt_oldphoto = {
    room: 'mt_archive', x: 4.2, y: 0.7, prop: 'meeting_oldphoto', w: 1.6, h: 0.9, flat: true, label: 'Ảnh phố cũ',
    idle: [nar('Một bức ảnh đen trắng lớn: phố Bạch Đằng năm mươi năm trước. Trước một tiệm bánh nhỏ có mái hiên sọc, một cô gái trẻ đang cười, tay bưng khay bánh. Dưới ảnh có dòng chữ nhỏ: “Hanh’s Bakery — the first day”. Bà Hạnh hồi trẻ!')],
  };
  T.mt_longa = {
    room: 'mt_archive', x: 13.4, y: 4.8, npc: 'long', label: 'Bác Long', when: ['ch=3'],
    beats: [
      { id: 'mt_long_photo', when: ['ch=3', 'beat:mt_file_look'], steps: [
        say('long', 'Detective, good news. My old friend at the police station sends me a photo. Look: Khang’s things.', 'Thám tử, có tin tốt. Một người bạn cũ của bác ở đồn công an vừa gửi cho bác một tấm ảnh. Xem này: đồ đạc của Khang.'),
        nar('Trên màn hình chiếc điện thoại cũ của bác Long là ảnh những đồ vật công an thu được trên xe máy của Khang: một chiếc mũ bảo hiểm to màu đen, dán một ngôi sao đỏ; một xấp thiệp vàng chưa viết; mấy phong bì, mỗi cái ghi “100,000”.'),
        mcq('mt_q_helmet', 'Look at Khang’s helmet and the yellow cards. What do they show?', [
          ['Khang is the man in the big helmet: he pays Sang for bad reviews.', 1],
          ['Khang sells helmets at the market.', 'Không ai nói Khang bán mũ bảo hiểm. Mũ đen có ngôi sao đỏ đúng như anh Sang tả, cùng xấp thiệp vàng và phong bì 100.000 đồng: Khang là người trả tiền cho anh Sang viết lời chê.'],
          ['Sang’s helmet is at the police station.', 'Anh Sang đội mũ lưỡi trai đen, không phải mũ bảo hiểm. Chiếc mũ bảo hiểm trong ảnh là của Khang.'],
        ], { art: 'mt_helmet', words: ['helmet', 'sticker', 'review'] }),
        ['clue', 'mt_helmet'],
        say('long', 'A black helmet with a red star sticker, and yellow cards, like the bad review on Grandma Hanh’s board.', 'Mũ bảo hiểm đen dán ngôi sao đỏ, lại thêm thiệp vàng, giống hệt tấm thiệp chê trên bảng nhận xét của bà Hạnh.'),
        say('long', 'The restaurant, the market, the cinema, the bad reviews: one man, every time.', 'Nhà hàng, chợ Tết, rạp chiếu phim, những lời chê bịa đặt: lần nào cũng là một người.'),
        write('mt_w_one', 'Ghi vào sổ tay. Viết câu: “Khang đứng sau mọi chuyện rắc rối.”', 'Khang is behind all the trouble.', [
          '{Khang is|Khang’s} behind {all the|all of the|the} trouble{| on Bach Dang Street|, Mr. Long}.',
          '{Mr. Long, |}{Khang is|Khang’s} behind {all the|all of the|the} trouble.',
        ], { words: ['trouble'] }),
        say('long', 'And Khang works for Quach Phat. Now we can show it at the meeting.', 'Và Khang làm cho Quách Phát. Giờ thì mình có thể chứng minh điều đó ở cuộc họp.'),
      ] },
    ],
    idle: [say('long', 'Proof on the table, and a calm voice. That’s how we talk at a meeting.', 'Bằng chứng đặt lên bàn, giọng nói bình tĩnh. Ở cuộc họp mình nói như thế.')],
  };

  // ======== Town Hall Lobby (chapter 4) ========
  T.mt_long4 = {
    room: 'mt_lobby', x: 12.4, y: 5.0, npc: 'long', label: 'Bác Long', when: ['ch>=4'],
    beats: [
      { id: 'mt_long_line', when: ['ch>=4'], steps: [
        say('long', 'The meeting is in half an hour. Let’s put Khang’s story in order, detective. At a meeting, a clear story is a strong story.', 'Nửa tiếng nữa là họp. Mình xếp lại câu chuyện về Khang cho có thứ tự nhé, thám tử. Ở cuộc họp, chuyện kể rõ ràng là chuyện kể có sức nặng.'),
        ['ch', { id: 'mt_time_khang', type: 'timeline', items: [
          { t: 'Vụ 4 · Nhà hàng Bếp nhà Tư', en: 'Khang drops his business card in the back lane.' },
          { t: 'Chuyện nhỏ · Tiệm bánh', en: 'A man in a big helmet pays Sang for bad reviews.' },
          { t: 'Vụ 6 · Chợ Tết', en: 'Luc says: “Khang pays me to make trouble.”' },
          { t: 'Vụ 7 · Rạp Sao Mai', en: 'Khang says he is watching the football, but the match is off.' },
          { t: 'Hôm nay · Uỷ ban', en: 'The plan says: “Khang, our assistant, visits the old shops.”' },
        ], words: ['trouble', 'schedule'] }],
        say('long', 'Good. One man, one company, every time. Now, the cranes. Somebody wants us here today. Is that person here now?', 'Tốt. Một người, một công ty, lần nào cũng vậy. Giờ đến những con hạc. Có người muốn chúng ta có mặt ở đây hôm nay. Người đó có đang ở đây không?'),
      ] },
    ],
    idle: [say('long', 'Calm, clear, and proof on the table.', 'Bình tĩnh, rõ ràng, và đặt bằng chứng lên bàn.')],
  };
  T.mt_tuan4 = {
    room: 'mt_lobby', x: 2.8, y: 6.2, npc: 'tuan', label: 'Anh Tuấn', when: ['ch>=4'],
    idle: [say('tuan', 'Forty cake boxes, all for the meeting! Grandma says: good cakes make people kind.', 'Bốn mươi hộp bánh, tất cả cho cuộc họp! Bà bảo: bánh ngon làm người ta hiền lại.')],
  };
  T.mt_thuha4 = {
    room: 'mt_lobby', x: 10.6, y: 6.8, npc: 'thuha', label: 'Chị Thu Hà', when: ['ch>=4'],
    idle: [say('thuha', 'My story is almost ready. I only need the last part: the truth!', 'Bài của chị gần xong rồi. Chỉ còn thiếu đoạn cuối: sự thật!')],
  };
  T.mt_nam4 = {
    room: 'mt_lobby', x: 13.8, y: 6.6, npc: 'nam', label: 'Nam', when: ['ch>=4'],
    idle: [say('nam', 'Can I take photos in the meeting room? Ms. Ngoc says yes, but no flash!', 'Tớ chụp ảnh trong phòng họp được không? Cô Ngọc bảo được, nhưng không được bật đèn flash!')],
  };
  T.mt_lan4 = {
    room: 'mt_lobby', x: 6.2, y: 5.6, npc: 'lan', label: 'Lan', when: ['ch>=4'],
    beats: [
      { id: 'mt_truth', when: ['ch>=4', 'beat:mt_phong_table', 'beat:mt_long_line'], steps: [
        nar('3 giờ 45. Ở sảnh Uỷ ban, mọi người đứng quanh bạn: Lan, Phong, bác Long, anh Tuấn, chị Thu Hà, Nam… và Vy, vẫn ngồi trên chiếc ghế dài ở góc, ôm chiếc cặp hồng.'),
        say('lan', 'Detective, the meeting starts in fifteen minutes. And the cranes? Do you know the answer?', 'Thám tử, mười lăm phút nữa là họp rồi. Còn những con hạc thì sao? Cậu biết đáp án chưa?'),
        nar('Trước khi trả lời, hãy mở sổ tay vụ án và xem lại các manh mối: bảy con hạc với chữ A có chấm, sổ phụ việc của bà Hạnh, thẻ khách bệnh viện của chị Thu Hà, ảnh đội rô-bốt và ảnh 4:47 của Nam, giấy White Crane, dòng đặt giấy trong sổ đặt hàng, mặt trong con hạc thứ bảy, sổ khách của Uỷ ban… Rồi chọn người gấp hạc và manh mối chứng minh điều đó.'),
        ['ch', { id: 'mt_who', type: 'accuse', q: 'Ai là người gấp những con hạc giấy? Manh mối nào chứng minh?',
          who: ['tuan', 'thuha', 'nam', 'vy'], culprit: 'vy', whoQ: '1. Người gấp hạc là ai?',
          evid: ['mt_crane7', 'mt_card', 'mt_luc', 'mt_schedule', 'mt_cranes', 'mt_worklist', 'mt_pass', 'mt_robot', 'mt_photo447', 'mt_paper', 'mt_order', 'mt_inside', 'mt_visitors', 'mt_plan', 'mt_helmet'],
          ev: ['mt_visitors', 'mt_photo447'],
          whyWho: {
            tuan: 'Sổ phụ việc của bà Hạnh ghi hôm khu vui chơi, anh Tuấn phụ tiệm từ 7 giờ sáng tới 6 giờ chiều: anh không thể đặt con hạc THE ở kệ phần thưởng. Chữ A trên bảng giá của anh có gạch ngang, không có chấm. Cô Kim còn thấy người đặt hạc sáng nay nhỏ nhắn, còn anh Tuấn thì rất cao.',
            thuha: 'Thẻ khách bệnh viện ghi chị Thu Hà ở bệnh viện tới 12:40, mà con hạc SHOPS được tìm thấy ở bảo tàng lúc 12:30. Ở rạp Sao Mai, chị tới lúc 9:15, sau khi con hạc đã được tìm thấy. Chữ A trong sổ của chị có gạch ngang. Tóc chị ngắn, không giống bạn gái tóc dài trong ảnh 4:47.',
            nam: 'Ảnh đội rô-bốt lúc 9:50: sáng Tết Nam ở câu lạc bộ rô-bốt, cách chợ cả cây số, nên không thể đặt con hạc ON lên mái lán. Ảnh 4:47 do chính Nam chụp. Chữ A trong dòng “NAM” ở sổ đặt hàng có gạch ngang.',
          },
          whyEv: 'Manh mối này chưa chỉ thẳng tới một người cụ thể. Hãy tìm manh mối cho thấy chính nét chữ của một người giống chữ trên hạc, hoặc cho thấy chính người đó đang gấp hạc.',
          whyE: {
            mt_crane7: 'Con hạc thứ bảy cho biết người gấp hạc muốn bạn tới phiên họp, nhưng chưa cho biết người đó là ai.',
            mt_card: 'Danh thiếp nói về Khang và Công ty Quách Phát, không nói về người gấp hạc.',
            mt_luc: 'Lời khai của Lực nói về Khang, không nói về người gấp hạc.',
            mt_schedule: 'Lịch phát sóng phá chứng cứ ngoại phạm của Khang, không nói về người gấp hạc.',
            mt_cranes: 'Bảy con hạc cho biết nét chữ đặc biệt (chữ A có chấm), nhưng phải so với chữ của một người cụ thể mới biết là ai.',
            mt_worklist: 'Sổ phụ việc giúp loại anh Tuấn, nhưng không cho biết ai là người gấp hạc.',
            mt_pass: 'Thẻ khách bệnh viện giúp loại chị Thu Hà, nhưng không cho biết ai là người gấp hạc.',
            mt_robot: 'Ảnh đội rô-bốt giúp loại Nam, nhưng không cho biết ai là người gấp hạc.',
            mt_paper: 'Giấy White Crane cho biết sáu con hạc được gấp bằng giấy của hiệu sách ông Thanh. Người mua là “một cô bé ít nói, tóc dài”, nhưng ông Thanh không biết tên.',
            mt_order: 'Dòng đặt giấy viết chữ A có chấm, nhưng không ký tên. Phải có một chữ viết có tên để so.',
            mt_inside: 'Mặt trong con hạc thứ bảy cho biết người gấp hạc lấy được giấy của Công ty Quách Phát. Một gợi ý mạnh, nhưng chưa nêu tên ai.',
            mt_plan: 'Bản kế hoạch nói về Khang và Quách Phát, không nói về người gấp hạc.',
            mt_helmet: 'Ảnh chiếc mũ bảo hiểm nói về Khang và những lời chê bịa đặt, không nói về người gấp hạc.',
          },
          why: 'Đúng rồi! Người gấp hạc là Vy. Trong sổ khách của Uỷ ban, Vy tự viết tên mình bằng mực xanh, chữ in hoa: QUACH TUONG VY. Chữ A có một dấu chấm nhỏ ở giữa, giống hệt chữ A trên bảy con hạc và trên dòng đặt giấy White Crane sáng nay. Trong ảnh 4:47 của Nam, bạn gái tóc dài đang gấp hạc có chiếc cặp hồng treo ngôi sao giấy, chính là cặp của Vy. Vy có mặt ở mọi nơi có hạc: khu vui chơi, nhà hàng, bảo tàng, chợ Tết, rạp chiếu phim, và sáng Chủ nhật nào cũng ở hiệu sách ngay cạnh nhà Lan. Vy là con gái ông Quách, nên con hạc thứ bảy mới được gấp bằng giấy của công ty bố bạn ấy.' }],
        nar('Cả sảnh im lặng. Vy từ từ đứng dậy, hai tay ôm chặt chiếc cặp hồng. Mắt bạn ấy đỏ hoe, nhưng lần đầu tiên, Vy nhìn thẳng vào bạn.'),
        say('vy', 'Yes. It’s me. I fold the cranes.', 'Ừ. Là tớ. Tớ gấp những con hạc.'),
        say('vy', 'Every evening, my dad talks on the phone with Khang. The bakery, the restaurant, the market, the cinema… I hear everything.', 'Dạo trước, tối nào bố tớ cũng nói chuyện điện thoại với Khang. Tiệm bánh, nhà hàng, chợ, rạp chiếu phim… Tớ nghe thấy hết.'),
        say('vy', 'I love my dad. But I love the old shops too. I want to tell him, but I can’t. I’m shy, and I’m afraid.', 'Tớ thương bố. Nhưng tớ cũng thương những cửa hàng cũ. Tớ muốn nói với bố, mà không nói được. Tớ nhút nhát, và tớ sợ.'),
        say('vy', 'So I write on cranes. You’re a good detective. I know you can find the truth.', 'Nên tớ viết lên những con hạc. Cậu là một thám tử giỏi. Tớ biết cậu tìm ra được sự thật.'),
        vocab('truth', 'brave'),
        say('vy', 'This morning, there isn’t any White Crane paper at home, and Mr. Thanh’s shop is closed. So I fold a page from my dad’s desk. I’m sorry.', 'Sáng nay ở nhà hết giấy White Crane, hiệu sách ông Thanh lại chưa mở cửa. Nên tớ gấp một tờ giấy trên bàn làm việc của bố. Tớ xin lỗi.'),
        say('tuan', 'And the first crane, SAVE, at Grandma’s window?', 'Còn con hạc đầu tiên, SAVE, ở cửa sổ phòng bà thì sao?'),
        say('vy', 'On Sundays I buy paper at Mr. Thanh’s bookshop. That morning, next to Grandma’s window, I hear: “Quach Phat wants our house.” I want to help.', 'Chủ nhật nào tớ cũng mua giấy ở hiệu sách ông Thanh. Sáng hôm ấy, đứng cạnh cửa sổ phòng bà, tớ nghe thấy: “Quách Phát muốn mua nhà mình.” Tớ muốn giúp.'),
        say('thuha', 'And the little crane on my draft in the library?', 'Thế còn con hạc nhỏ trên bản nháp của chị ở thư viện?'),
        say('vy', 'Sorry, Thu Ha. I’m at the next table, and I draw it. I want you to write about the old shops.', 'Em xin lỗi chị Thu Hà. Em ngồi ở bàn bên cạnh, và em vẽ nó. Em muốn chị viết về những cửa hàng cũ.'),
        say('me', 'And at Bach Dang Lake, at Tet, there’s a white crane with no words on it. Is it yours too?', 'Còn ở hồ Bạch Đằng hôm Tết, có một con hạc trắng chưa viết chữ. Cũng là của cậu à?'),
        say('vy', 'Yes. I want to write on it, but then I see you, and I’m very shy. So I go away fast!', 'Ừ. Tớ định viết lên đó, nhưng rồi tớ thấy cậu, mà tớ nhút nhát lắm. Thế là tớ đi thật nhanh!'),
        nar('Lan chạy tới ôm chầm lấy Vy. Phong gãi đầu, lần đầu tiên chẳng biết nói gì. Chị Thu Hà khẽ lau mắt.'),
        say('lan', 'Vy… thank you. You’re so brave.', 'Vy ơi… cảm ơn cậu. Cậu dũng cảm lắm.'),
        say('long', 'It isn’t easy to speak against your own family. Vy, you’re braver than many adults.', 'Dám nói ngược lại chính gia đình mình là điều không dễ. Vy, cháu còn dũng cảm hơn nhiều người lớn.'),
        write('mt_w_brave', 'Viết vào sổ tay điều cả đội nghĩ về Vy. Viết câu: “Vy rất dũng cảm.”', 'Vy is very brave.', [
          '{Vy is|Vy’s|She is|She’s} {very |really |so |}brave{|, Lan}.',
          '{Lan, |}{Vy is|Vy’s|she is|she’s} {very |really |so |}brave.',
        ], { words: ['brave'] }),
        say('vy', 'Detective… can you tell my dad? I can’t do it alone.', 'Thám tử… cậu nói với bố tớ được không? Một mình tớ không làm được.'),
        say('me', 'We can do it together, Vy. Let’s go to the meeting.', 'Mình cùng làm, Vy. Vào họp thôi.'),
        ['flag', 'mt_vy_truth'],
      ] },
    ],
    idle: [say('lan', 'The meeting starts at four. Are you ready, detective?', 'Bốn giờ là họp rồi. Cậu sẵn sàng chưa, thám tử?')],
  };

  // ======== Meeting Room (chapter 4) ========
  T.mt_diep = {
    room: 'mt_meeting', x: 10.4, y: 2.2, npc: 'diep', label: 'Bà Diệp, Chủ tịch Uỷ ban', when: ['ch>=4'],
    beats: [
      { id: 'mt_meeting_open', when: ['ch>=4', 'flag:mt_vy_truth'], steps: [
        nar('4 giờ đúng. Phòng họp chật kín người dân phố Bạch Đằng. Bà Diệp, Chủ tịch Uỷ ban phường, ngồi ở đầu bàn. Ông Quách ngồi bên phải bà, tập tài liệu trước mặt. Vy ngồi cạnh bạn, tay nắm chặt một con hạc giấy trắng.'),
        say('diep', 'Good afternoon, everybody. Today we have one question: can Quach Phat Company build a shopping centre on Bach Dang Street?', 'Xin chào mọi người. Hôm nay chúng ta có một câu hỏi: Công ty Quách Phát có được xây trung tâm thương mại trên phố Bạch Đằng không?'),
        say('quach', 'Thank you, Mrs. Diep. The old shops are dangerous. There are accidents every month: Mr. Tu’s stairs, Mrs. Nam’s box, the cinema’s cable.', 'Cảm ơn bà Diệp. Những cửa hàng cũ rất nguy hiểm. Tháng nào cũng có tai nạn: cầu thang của bác Tư, thùng hàng của bà Năm, dây điện của rạp chiếu phim.'),
        ['stmt', 'quach_accident'],
        say('quach', 'And customers don’t like the old shops. Look at all the bad reviews of the bakery!', 'Mà khách hàng cũng không thích những cửa hàng cũ. Cứ xem bao nhiêu lời chê tiệm bánh kia!'),
        ['stmt', 'quach_reviews'],
        say('diep', 'Thank you, Mr. Quach. Now, Mr. Long and the young detective have some questions, and some proof.', 'Cảm ơn ông Quách. Bây giờ, bác Long và thám tử nhỏ có vài câu hỏi, và vài bằng chứng.'),
        say('long', 'Detective, please show them.', 'Thám tử, cháu trình bày đi.'),
        ['ch', { id: 'mt_contra_accident', type: 'contra', q: 'Ông Quách nói một điều không đúng. Chọn lời khai đó và chứng cứ bác bỏ nó.',
          stmts: ['quach_good', 'quach_accident', 'tuan_bakery', 'thanh_girl'], evid: ['mt_luc', 'mt_card', 'mt_schedule', 'mt_paper', 'mt_worklist', 'mt_photo447'],
          stmt: 'quach_accident', ev: ['mt_luc', 'mt_card', 'mt_schedule'], words: ['schedule', 'pay'],
          why: 'Đó không phải tai nạn! Lời khai của Lực: Khang trả tiền để Lực gây chuyện ở các sạp không chịu dọn đi (dây buộc thùng hàng của bà Năm bị cắt). Tấm danh thiếp của Khang rơi ở hẻm sau khi hắn chạy trốn sau vụ nhà hàng bác Tư, nơi hắn bày bẫy ở cầu thang kho. Và ở rạp Sao Mai, Khang nói dối là ở nhà xem bóng đá, nhưng lịch phát sóng ghi trận đấu bị hoãn: hắn chính là người cắt dây điện. Những “tai nạn” ấy đều do một người cố ý gây ra. (Chọn một trong ba manh mối ấy đều đúng.)' }],
        say('tu', 'It isn’t an accident! My leg is OK now, but the trap on my stairs is real.', 'Không phải tai nạn đâu! Chân tôi giờ lành rồi, nhưng cái bẫy ở cầu thang nhà tôi là thật.'),
        ['ch', { id: 'mt_contra_reviews', type: 'contra', q: 'Còn một lời nữa của ông Quách không đúng. Chọn lời khai đó và chứng cứ bác bỏ nó.',
          stmts: ['quach_good', 'quach_reviews', 'kim_bookshop', 'nam_club'], evid: ['mt_helmet', 'mt_paper', 'mt_pass', 'mt_order'],
          stmt: 'quach_reviews', ev: ['mt_helmet'], words: ['review', 'helmet'],
          why: 'Những lời chê không phải của khách hàng! Anh Sang kể có một người đội mũ bảo hiểm to màu đen, dán ngôi sao đỏ, trả 100.000 đồng cho mỗi lời chê. Ảnh công an chụp đồ của Khang có đúng chiếc mũ ấy, cùng xấp thiệp vàng và phong bì “100,000”. Khang trả tiền để người ta chê bịa các cửa hàng cũ.' }],
        say('hanh', 'Bad reviews from a man in a helmet, not from my customers!', 'Lời chê là của một gã đội mũ bảo hiểm, đâu phải của khách nhà tôi!'),
        order('mt_ord_present', 'Xếp lại câu kết của bạn: “Khang gây chuyện, và anh ta làm cho Quách Phát.”', 'Khang makes trouble, and he works for Quach Phat.', { extra: ['but'], words: ['trouble'] }),
        say('diep', 'Mr. Quach? What do you say?', 'Ông Quách? Ông nói sao?'),
        nar('Ông Quách ngồi lặng một lúc lâu. Bạn đặt lên bàn tờ giấy màu kem của con hạc thứ bảy, mặt có chữ hướng lên: “Khang, please talk to the old shops again… Be polite! Don’t make any trouble. — Q.”'),
        say('quach', 'This is my note to Khang: “Be polite! Don’t make any trouble.” Where does it come from?', 'Đây là lời dặn của tôi gửi Khang: “Lịch sự! Đừng gây chuyện.” Sao nó lại ở đây?'),
        nar('Vy đứng dậy, đặt con hạc giấy trong tay lên bàn, ngay trước mặt bố.'),
        say('vy', 'From me, Dad. I fold the cranes. Please… save the old shops.', 'Từ con đấy, bố ạ. Con gấp những con hạc. Bố ơi… bố hãy cứu những cửa hàng cũ.'),
        mcq('mt_q_why', 'Why does Vy leave the cranes for the detective?', [
          ['Because she loves the old shops, and she knows the detective can find the truth.', 1],
          ['Because she wants a shopping centre.', 'Ngược lại! Vy thương những cửa hàng cũ và không thích kế hoạch trung tâm thương mại của bố.'],
          ['Because Khang pays her.', 'Không ai trả tiền cho Vy. Bạn ấy để lại hạc giấy vì thương phố cũ, và tin thám tử sẽ tìm ra sự thật.'],
        ], { words: ['daughter', 'truth'] }),
        ['flag', 'mt_meeting'],
      ] },
    ],
    idle: [say('diep', 'Please sit down, everybody. The meeting starts at four.', 'Mọi người ngồi xuống nhé. Bốn giờ cuộc họp bắt đầu.')],
  };
  T.mt_quach4 = {
    room: 'mt_meeting', x: 12.6, y: 2.3, npc: 'quach', label: 'Ông Quách', when: ['ch>=4'],
    idle: [nar('Ông Quách ngồi im, mắt nhìn con hạc giấy trên bàn.')],
  };
  T.mt_hanh4 = {
    room: 'mt_meeting', x: 7.6, y: 5.8, npc: 'hanh', label: 'Bà Hạnh', when: ['ch>=4'],
    idle: [say('hanh', 'I’m old, but I’m not afraid. My bakery has fifty years of stories.', 'Bà già rồi, nhưng bà không sợ. Tiệm bánh của bà có năm mươi năm chuyện kể.')],
  };
  T.mt_tu4 = {
    room: 'mt_meeting', x: 10.0, y: 5.8, npc: 'tu', label: 'Bác Tư', when: ['ch>=4'],
    idle: [say('tu', 'My leg is OK now. The stick is only for the stairs!', 'Chân bác lành rồi. Cây gậy chỉ để leo cầu thang thôi!')],
  };
  T.mt_banam4 = {
    room: 'mt_meeting', x: 13.0, y: 5.8, npc: 'banam', label: 'Bà Năm', when: ['ch>=4'],
    idle: [say('banam', 'My wrist is OK now, and my banh chung stall is still in the old market.', 'Cổ tay bà khỏi rồi, sạp bánh chưng của bà vẫn ở chợ cũ.')],
  };

  // ---- chapters -----------------------------------------------------------------------------------
  C.chapters = [
    {
      title: 'The Seventh Crane', titleVi: 'Con hạc thứ bảy',
      recap: 'Sáng thứ Bảy, 8 giờ 10. Chiều nay lúc 4 giờ, Uỷ ban phường họp để quyết định có cho Công ty Quách Phát xây trung tâm thương mại trên phố Bạch Đằng hay không. Tiệm bánh nhà Lan đã treo biển bán. Trên bậc cửa nhà bạn có một con hạc giấy thứ bảy. Việc đầu tiên: xem con hạc, rồi xem lại Bảng điều tra trong phòng bạn.',
      goals: [
        { text: 'Xem con hạc trên bậc cửa', done: ['clue:mt_crane7'],
          hints: ['Con hạc giấy nằm trên bậc cửa nhà bạn, ngoài phố Bạch Đằng.', 'Đi qua cửa ở tường dưới phòng bạn ra phố Bạch Đằng, rồi bấm vào bậc cửa nhà bạn ở góc trên bên trái của phố, ngay dưới cửa nhà.'] },
        { text: 'Nói chuyện với Lan', done: ['beat:mt_lan1_talk'],
          hints: ['Lan đang ở trong phòng bạn, tay cầm tờ báo.', 'Ở phòng của bạn, bấm vào Lan đứng giữa phòng, lệch về bên trái.'] },
        { text: 'Xem ba manh mối của ba vụ trên Bảng điều tra', done: ['clue:mt_card', 'clue:mt_luc', 'clue:mt_schedule'],
          hints: ['Bảng điều tra treo trên tường phòng bạn. Xem lần lượt từ trái sang phải: danh thiếp, lời khai của Lực, lịch phát sóng.', 'Ở phòng của bạn, bấm vào tấm danh thiếp nhỏ ở bên trái Bảng điều tra (tường phía trên), rồi tờ giấy kẻ dòng ngay bên phải nó, rồi tờ lịch phát sóng ở giữa bảng.'] },
        { text: 'So bảy con hạc và đọc danh sách của Phong', done: ['clue:mt_cranes', 'beat:mt_phong_four'],
          hints: ['Hộp hạc giấy ở góc phải Bảng điều tra. Hãy xem con hạc trên bậc cửa trước. Xem hộp hạc xong thì Phong sẽ tới.', 'Ở phòng của bạn, bấm vào hộp hạc giấy ở bên phải Bảng điều tra (tường phía trên), rồi bấm vào Phong đứng bên phải phòng.'] },
      ],
      end: [
        nar('10 giờ sáng. Bác Long gõ cửa, chiếc mũ cũ trên tay. Bác đứng rất lâu trước Bảng điều tra, nhìn từng sợi chỉ đỏ.'),
        say('long', 'Good morning, detectives. The restaurant, the Tet market, the cinema… Three cases. Today we must connect them.', 'Chào các thám tử. Nhà hàng, chợ Tết, rạp chiếu phim… Ba vụ án. Hôm nay chúng ta phải nối chúng lại với nhau.'),
        vocab('connect'),
        mcq('mt_q_two', 'What do the three clues on the board connect?', [
          ['Khang and all the trouble: the restaurant, the market and the cinema.', 1],
          ['Mr. Kien and the cinema.', 'Ông Kiên đã được loại ở vụ rạp Sao Mai: lúc ấy ông đang lên TV trực tiếp. Ba manh mối (danh thiếp, lời khai của Lực, lịch phát sóng) đều chỉ tới Khang.'],
          ['Luc and the bakery.', 'Lực có đi nói bánh nhà Lan bị hỏng, nhưng cũng là vì Khang trả tiền. Ba manh mối trên bảng (danh thiếp, lời khai của Lực, lịch phát sóng) đều chỉ tới Khang, ở cả nhà hàng, chợ Tết và rạp chiếu phim.'],
        ], { words: ['connect', 'trouble'] }),
        say('long', 'But at the meeting, ideas aren’t enough. We must have proof, on paper.', 'Nhưng ở cuộc họp, ý nghĩ thôi thì chưa đủ. Chúng ta phải có bằng chứng, trên giấy trắng mực đen.'),
        write('mt_w_must', 'Ghi vào sổ tay. Viết câu: “Ở cuộc họp, chúng ta phải có bằng chứng.”', 'At the meeting, we must have proof.', [
          '{|At the meeting, }we must have {|some }proof{| at the meeting}.',
          'We must have {|some }proof {at|for} the meeting{|, Mr. Long}.',
        ], { words: ['proof'] }),
        say('long', 'I can ask an old friend at the police station about Khang. You and Phong: ask about the cranes on Bach Dang Street. See you this afternoon.', 'Bác sẽ hỏi một người bạn cũ ở đồn công an về Khang. Cháu với Phong: đi hỏi chuyện những con hạc trên phố Bạch Đằng. Chiều nay gặp lại.'),
        say('phong', 'Proof first! Let’s go, detective!', 'Bằng chứng trước đã! Đi thôi, thám tử!'),
        ['chapter'],
      ],
    },
    {
      title: 'Paper and Ink', titleVi: 'Giấy và mực',
      recap: 'Bảy con hạc đều viết chữ in hoa mực xanh, và chữ A nào cũng có một dấu chấm nhỏ thay cho gạch ngang. Phong nghi bốn người: anh Tuấn, chị Thu Hà, Nam và Vy. Bác Long đi hỏi công an về Khang. Còn bạn ra phố Bạch Đằng: mỗi người ở đâu khi những con hạc xuất hiện? Ai viết chữ A có chấm? Và giấy gấp hạc mua ở đâu?',
      goals: [
        { text: 'Hỏi anh Tuấn và xem bảng giá', done: ['stmt:tuan_bakery', 'beat:mt_menu_look'],
          hints: ['Anh Tuấn đang gấp hộp bánh trước tiệm bánh nhà Lan, ngoài phố.', 'Ở phố Bạch Đằng, bấm vào anh Tuấn đứng bên trái chồng hộp bánh trắng (phía trên); rồi bấm vào tấm bảng giá chữ A cạnh cửa tiệm bánh, bên trái anh Tuấn.'] },
        { text: 'Hỏi bà Hạnh', done: ['clue:mt_worklist'],
          hints: ['Bà Hạnh ngồi trước cửa tiệm bánh. Hỏi anh Tuấn trước đã.', 'Ở phố Bạch Đằng, bấm vào bà Hạnh ngồi bên trái tấm bảng giá (phía trên), gần cửa nhà bạn.'] },
        { text: 'Hỏi chị Thu Hà', done: ['clue:mt_pass'],
          hints: ['Chị Thu Hà đang chụp ảnh dãy cửa hàng cũ, trước hiệu sách.', 'Ở phố Bạch Đằng, bấm vào chị Thu Hà đứng phía dưới cửa hiệu sách, giữa phố.'] },
        { text: 'Hỏi Nam', done: ['clue:mt_robot', 'clue:mt_photo447'],
          hints: ['Nam đang ngồi chụp ảnh ở giữa phố, máy ảnh của lớp đeo trước ngực.', 'Ở phố Bạch Đằng, bấm vào Nam ở giữa phố, phía dưới chồng hộp bánh.'] },
        { text: 'Hỏi cô Kim và anh Sang', done: ['stmt:kim_step', 'stmt:sang_helmet'],
          hints: ['Cô Kim ở quán trà bên phải phố; anh Sang ngồi vẽ ở ghế dài phía dưới.', 'Ở phố Bạch Đằng, bấm vào cô Kim đứng bên phải bàn trà (bên phải, phía trên), rồi bấm vào anh Sang đứng bên trái ghế dài (phía dưới).'] },
        { text: 'Vào hiệu sách: hỏi ông Thanh, xem giá giấy và sổ đặt hàng', done: ['stmt:thanh_girl', 'clue:mt_paper', 'flag:mt_morning'],
          hints: ['Hiệu sách là cửa có chữ BOOKS ở giữa tường trên của phố. Hỏi cô Kim trước khi xem sổ đặt hàng.', 'Ở hiệu sách, bấm vào ông Thanh đứng sau quầy bên phải; rồi bấm vào giá giấy màu ở góc trên bên trái, và cuốn sổ đặt hàng trên giá gỗ nhỏ ở phía dưới, bên trái cửa ra.'] },
      ],
      end: [
        nar('1 giờ 15 chiều. Cả đội ngồi trên ghế dài trước quán trà cô Kim, xem lại sổ tay. Phong cầm con hạc thứ bảy lên, soi trước nắng.'),
        say('phong', 'This paper isn’t White Crane paper. It’s thick, and it’s cream. Can we open the crane?', 'Giấy này không phải giấy White Crane. Nó dày, lại màu kem. Mình mở con hạc ra được không?'),
        say('me', 'OK. Very slowly, Phong.', 'Được. Thật chậm thôi, Phong.'),
        nar('Bạn khẽ mở từng nếp gấp. Tờ giấy đã cũ, mép hơi ngả màu. Mặt trong có in tên một công ty ở đầu trang, và mấy dòng viết tay: một lời dặn cũ, viết từ trước khi Khang bị bắt…'),
        ['doc', 'mt_insidedoc'],
        ['clue', 'mt_inside'],
        say('lan', 'Quach Phat Company paper! It’s an old note from Mr. Quach to Khang!', 'Giấy của Công ty Quách Phát! Đây là một lời dặn cũ của ông Quách gửi Khang!'),
        mcq('mt_q_inside', 'The seventh crane is on Quach Phat Company paper. What does it tell us?', [
          ['The crane person can get paper from Quach Phat Company.', 1],
          ['The crane person works at the bookshop.', 'Hiệu sách bán giấy White Crane, nhưng con hạc thứ bảy gấp bằng giấy viết thư của Công ty Quách Phát: người gấp hạc lấy được giấy của công ty ấy.'],
          ['Khang folds the cranes.', 'Khang đang bị công an giữ từ vụ rạp Sao Mai, còn lời dặn cũ này là gửi CHO Khang. Điều nó cho biết: người gấp hạc lấy được giấy của Công ty Quách Phát.'],
        ], { words: ['paper'] }),
        say('phong', '“Be polite! Don’t make any trouble”? So why does Khang make trouble?', '“Lịch sự! Đừng gây chuyện”? Vậy sao Khang lại gây chuyện?'),
        nar('Điện thoại của bạn rung lên: tin nhắn của bác Long. Bác đang ở Uỷ ban, có tin mới về Khang, hẹn cả đội ở phòng lưu trữ.'),
        say('lan', 'Grandma and Tuan are taking the cakes to the town hall. Let’s go too!', 'Bà với anh Tuấn đang mang bánh tới Uỷ ban. Mình cũng đi thôi!'),
        ['chapter'],
      ],
    },
    {
      title: 'At the Town Hall', titleVi: 'Ở Uỷ ban',
      recap: 'Bên trong con hạc thứ bảy là giấy viết thư của Công ty Quách Phát: lời dặn ông Quách gửi Khang, “Lịch sự! Đừng gây chuyện.” Người gấp hạc lấy được giấy của Quách Phát. Ba nghi phạm đã có chứng cứ ngoại phạm: anh Tuấn (sổ phụ việc), chị Thu Hà (thẻ khách bệnh viện), Nam (ảnh đội rô-bốt). Còn ảnh 4:47 và dòng đặt giấy chữ A có chấm thì chưa biết của ai. Bác Long đang đợi ở phòng lưu trữ của Uỷ ban.',
      goals: [
        { text: 'Hỏi Lan đường tới Uỷ ban', done: ['beat:mt_lan_way'],
          hints: ['Lan đang đợi bạn ở cuối phố Bạch Đằng, cạnh biển chỉ đường.', 'Ở phố Bạch Đằng, bấm vào Lan đứng phía dưới cột biển chỉ đường, bên phải phố.'] },
        { text: 'Vào sảnh Uỷ ban, hỏi cô Ngọc', done: ['beat:mt_ngoc_talk'],
          hints: ['Uỷ ban ở bên phải phố: đi qua cửa “Town Hall” ở tường phải.', 'Ở sảnh Uỷ ban, bấm vào cô Ngọc đứng sau bàn tiếp đón, bên trái, phía trên.'] },
        { text: 'Ký sổ khách', done: ['clue:mt_visitors'],
          hints: ['Cuốn sổ khách nằm trên giá nhỏ ngay cạnh bàn tiếp đón. Hỏi cô Ngọc trước.', 'Ở sảnh Uỷ ban, bấm vào cuốn sổ khách trên giá nhỏ, ngay bên phải bàn tiếp đón.'] },
        { text: 'Nói chuyện với ông Quách và Vy', done: ['stmt:quach_khang', 'beat:mt_vy_talk'],
          hints: ['Ông Quách đứng dưới chiếc đồng hồ lớn; Vy ngồi một mình ở góc sảnh. Ký sổ khách trước đã.', 'Ở sảnh Uỷ ban, bấm vào ông Quách đứng dưới đồng hồ tròn (giữa, phía trên), rồi bấm vào Vy ở góc dưới bên phải, cạnh ghế dài.'] },
        { text: 'Nghe Phong', done: ['beat:mt_phong_vy'],
          hints: ['Phong có điều muốn nói về Vy. Nói chuyện với Vy trước.', 'Ở sảnh Uỷ ban, bấm vào Phong đứng bên trái, ngay dưới dải thảm đỏ.'] },
        { text: 'Vào phòng lưu trữ: đọc kế hoạch, rồi nghe bác Long', done: ['clue:mt_plan', 'clue:mt_helmet'],
          hints: ['Phòng lưu trữ là cửa “Records Room” ở tường trên của sảnh. Hỏi cô Ngọc trước khi đọc hồ sơ.', 'Ở phòng lưu trữ, bấm vào tập hồ sơ bìa xanh trên bàn dài giữa phòng, rồi bấm vào bác Long đứng bên phải bàn.'] },
      ],
      end: [
        nar('3 giờ 30. Sảnh Uỷ ban đông dần. Bác Tư chống gậy đi vào, bà Năm đi cạnh. Ông Kiên và anh Quân của rạp Sao Mai, cô Kim, anh Sang, ông Thanh… Bà Hạnh và anh Tuấn bày bốn mươi hộp bánh lên bàn.'),
        say('long', 'Good work, detective. Now we can show the truth about Khang at the meeting.', 'Giỏi lắm, thám tử. Giờ chúng ta có thể nói sự thật về Khang ở cuộc họp.'),
        say('long', 'But one question is still open: who folds the cranes, and why? That person wants us here today.', 'Nhưng còn một câu hỏi chưa có lời đáp: ai gấp những con hạc, và vì sao? Người đó muốn chúng ta có mặt ở đây hôm nay.'),
        say('phong', 'The meeting starts at four. Hmm… how many minutes do we have?', 'Bốn giờ là họp. Hừm… mình còn bao nhiêu phút nhỉ?'),
        order('mt_ord_minutes', 'Xếp lại câu hỏi của Phong: “Mình còn bao nhiêu phút?”', 'How many minutes do we have?', { extra: ['much'] }),
        say('lan', 'Thirty minutes!', 'Ba mươi phút!'),
        nar('Ở góc sảnh, Vy vẫn ngồi một mình. Bạn ấy cúi đầu, lặng lẽ lau nước mắt, hai tay ôm chặt chiếc cặp hồng.'),
        ['chapter'],
      ],
    },
    {
      title: 'Save the Old Shops', titleVi: 'Hãy cứu những cửa hàng cũ',
      recap: 'Bản kế hoạch của Quách Phát ghi rõ: những cửa hàng nói “không” đều do “Khang, trợ lý của chúng tôi” tới gặp. Ảnh công an chụp chiếc mũ bảo hiểm đen dán ngôi sao đỏ của Khang: chính hắn trả tiền cho những lời chê. Còn ba mươi phút nữa là họp. Câu hỏi cuối cùng: ai gấp những con hạc, và vì sao?',
      goals: [
        { text: 'Lập bảng hạc giấy với Phong', done: ['beat:mt_phong_table'],
          hints: ['Phong đang đợi bạn ở sảnh Uỷ ban với cuốn sổ tay.', 'Ở sảnh Uỷ ban, bấm vào Phong đứng bên trái, ngay dưới dải thảm đỏ.'] },
        { text: 'Xếp lại câu chuyện về Khang với bác Long', done: ['beat:mt_long_line'],
          hints: ['Bác Long đang đợi bạn trong sảnh, muốn cùng bạn chuẩn bị cho cuộc họp.', 'Ở sảnh Uỷ ban, bấm vào bác Long đứng bên phải, ngay dưới dải thảm đỏ (phía dưới đồng hồ).'] },
        { text: 'Trả lời câu hỏi: ai gấp những con hạc?', done: ['flag:mt_vy_truth'],
          hints: ['Làm xong bảng với Phong và câu chuyện với bác Long, rồi tới chỗ Lan. Mở sổ tay xem lại nét chữ, ảnh và sổ khách trước khi chọn.', 'Ở sảnh Uỷ ban, bấm vào Lan đứng bên trái sảnh, phía dưới bàn tiếp đón.'] },
        { text: 'Vào phòng họp', done: ['flag:mt_meeting'],
          hints: ['Phòng họp là cửa “Meeting Room” ở tường phải của sảnh. Bà Diệp chủ trì cuộc họp.', 'Ở phòng họp, bấm vào bà Diệp ở đầu bàn họp, phía trên, chính giữa.'] },
      ],
      end: [
        nar('Ông Quách cầm con hạc giấy của Vy lên. Tay ông run run. Rất lâu, ông không nói gì.'),
        say('quach', 'Vy… my quiet little girl. You’re braver than your dad.', 'Vy… con gái bé nhỏ ít nói của bố. Con còn dũng cảm hơn bố.'),
        say('quach', 'I’m sorry, everybody. I never want to hurt anybody. Khang goes too far, and I don’t stop him. That’s my mistake.', 'Tôi xin lỗi mọi người. Tôi chưa bao giờ muốn làm ai bị thương. Khang làm quá tay, mà tôi không ngăn cậu ta. Đó là lỗi của tôi.'),
        say('quach', 'Quach Phat stops the shopping centre plan. And my company can pay to repair the old shops: Mr. Tu’s stairs, the market, the cinema.', 'Quách Phát dừng kế hoạch trung tâm thương mại. Và công ty tôi sẽ trả tiền sửa những cửa hàng cũ: cầu thang nhà bác Tư, khu chợ, rạp chiếu phim.'),
        vocab('repair'),
        say('diep', 'Thank you, Mr. Quach. Then the answer is NO to the shopping centre. The old shops stay on Bach Dang Street!', 'Cảm ơn ông Quách. Vậy câu trả lời là KHÔNG với trung tâm thương mại. Những cửa hàng cũ được ở lại trên phố Bạch Đằng!'),
        nar('Cả phòng họp vỗ tay rào rào. Bà Hạnh ôm chầm lấy Lan. Bác Tư giơ cao cây gậy.'),
        say('phong', 'YES! We win! The Xu Dong Detective Team wins!', 'Hoan hô! Thắng rồi! Đội thám tử Xứ Đông thắng rồi!'),
        say('ngoc', 'Phong! You mustn’t shout in the meeting room!', 'Phong! Không được la hét trong phòng họp!'),
        say('phong', 'Sorry, Ms. Ngoc… (very quietly) yes!', 'Cháu xin lỗi cô Ngọc… (thật khẽ) hoan hô!'),
        mcq('mt_q_end', 'What does Mr. Quach do now?', [
          ['He stops the plan, and he pays to repair the old shops.', 1],
          ['He builds the shopping centre next year.', 'Ông Quách nói “Quach Phat stops the shopping centre plan”: ông dừng hẳn kế hoạch, và trả tiền sửa những cửa hàng cũ.'],
          ['He buys Grandma Hanh’s bakery.', 'Không ai bán tiệm bánh nữa! Ông Quách dừng kế hoạch và trả tiền sửa (repair) những cửa hàng cũ.'],
        ], { words: ['repair', 'shopping_centre'] }),
        say('thuha', 'This is the best story of my life. And every word of it is true!', 'Đây là bài báo hay nhất đời chị. Mà từng chữ trong đó đều là sự thật!'),
        nar('Một tuần sau, sáng Chủ nhật. Tấm biển FOR SALE đã được gỡ xuống. Cánh cửa gỗ cũ của tiệm bánh mở toang, mùi bánh mì nóng bay khắp phố Bạch Đằng. Bà Hạnh mời cả phố ăn bánh miễn phí: bác Tư, bà Năm, ông Kiên, anh Quân, cô Kim, ông Thanh… Anh Sang mua hai ổ bánh mì và viết một lời nhận xét thật lòng: năm ngôi sao.'),
        say('hanh', 'Fifty years, and fifty more! Cakes for everybody, free today!', 'Năm mươi năm, và thêm năm mươi năm nữa! Hôm nay bánh mời mọi người, không lấy tiền!'),
        nar('Ông Quách đứng ngập ngừng ở cửa. Bà Hạnh cười, đưa cho ông một chiếc bánh còn nóng. Bên cạnh ông, Vy đang gấp những con hạc mới bằng giấy White Crane. Lần này, Vy viết lên cánh hạc thật to: THANK YOU.'),
        say('vy', 'No more secrets. These cranes say: THANK YOU.', 'Không còn bí mật nữa. Những con hạc này nói: CẢM ƠN.'),
        write('mt_w_save', 'Viết dòng cuối vào sổ tay vụ án. Viết câu: “Những cửa hàng cũ được ở lại trên phố Bạch Đằng.”', 'The old shops stay on Bach Dang Street.', [
          'The old shops stay on Bach Dang Street{|, Lan}.',
          '{All the|All of the|Our} old shops stay on Bach Dang Street.',
        ]),
        say('lan', 'Thank you, detective. Thank you, everybody. Our street is still our street.', 'Cảm ơn cậu, thám tử. Cảm ơn mọi người. Phố của chúng mình vẫn là phố của chúng mình.'),
        nar('Nam chạy tới, thở hổn hển, tay vẫy một phong bì dán tem lạ.'),
        say('nam', 'Detective! Phong! A letter for the Xu Dong Detective Team, from Tokyo!', 'Thám tử! Phong! Có thư gửi Đội thám tử Xứ Đông, từ Tokyo!'),
        ['doc', 'mt_letter'],
        say('nam', 'A robot contest in Tokyo! And strange things are happening to the robots at night!', 'Một cuộc thi rô-bốt ở Tokyo! Mà ban đêm lại có chuyện lạ xảy ra với những con rô-bốt!'),
        say('phong', 'A new case! In Japan! Proof first, Nam!', 'Một vụ án mới! Ở Nhật Bản! Bằng chứng trước đã nhé, Nam!'),
        say('long', 'Pack your bags, detectives. A new case is waiting.', 'Chuẩn bị hành lý đi, các thám tử. Một vụ án mới đang chờ.'),
        nar('Mùa 1 khép lại trên phố Bạch Đằng, trong mùi bánh mì nóng và những con hạc giấy trắng. Mùa 2: Tokyo, những con rô-bốt biết đi trong đêm… và Nam là nhân vật chính.'),
        ['finish'],
      ],
    },
  ];
})();
