// Side story "Mr. Long's Old Notebook" — the story: who stands where in the police station, what they say,
// the challenges, one chapter. Present simple, must / mustn't, some / many / much (Global Success 6, Units 1–5).
// No past tense: the old days are told in Vietnamese narration. Nobody is hurt; there is no culprit to find.
// Rewritten for "Tự điều tra" (rev 1): nobody points at the next place, thinking questions (deduce) have no
// lead-in, and the old file comes out when the child shows Mrs. Nga the old page.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.oldbook;

  // ---- short builders (the same as in the other cases) ----------------------------------------------
  const say = (who, en, vi) => ['say', who, en, vi];
  const nar = vi => ['nar', vi];
  const vocab = (...ids) => ['vocab', ...ids];
  const opts = list => list.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] }));
  const q = (id, question, list, extra) => Object.assign({ id, type: 'mcq', q: question, opts: opts(list) }, extra);
  const mcq = (id, question, list, extra) => ['ch', q(id, question, list, extra)];
  // A thinking question: from level 1 no explanation and no answer shown (state.thinking).
  const think = (id, question, list, extra) => mcq(id, question, list, Object.assign({ deduce: true }, extra));
  // A say or nar line played only when `when` holds (state.stepOn).
  const only = (when, step) => step.concat([{ when }]);
  const MET = 'flag:vt01_met_nga';   // the child met Mrs. Nga in VT01 (state.carry, C.carry)
  const order = (id, vi, answer, extra) => ['ch', Object.assign({ id, type: 'order', vi, answer }, extra)];
  const fill = (id, text, answer, options, why, extra) => ['ch', Object.assign({ id, type: 'fill', text, answer: [].concat(answer), opts: options, why }, extra)];
  const read = (id, doc, qs, extra) => ['ch', Object.assign({ id, type: 'read', doc, qs }, extra)];
  const write = (id, vi, model, accepted, extra) => ['ch', Object.assign({ id, type: 'write', vi, model, accepted }, extra)];

  // No opening film: a visit to an old friend, not a crime.
  C.intro = [
    nar('Chiều Chủ nhật, mấy hôm sau vụ viên đá ở bảo tàng. Bác Long rủ bạn đi cùng tới đồn công an phường. Bác bảo: “Bác muốn cháu gặp một người bạn cũ.”'),
    say('long', 'This is the police station. I know every room here!', 'Đây là đồn công an. Bác thuộc từng căn phòng ở đây!'),
    vocab('police_station'),
    nar('Cạnh cái bàn chất đầy hồ sơ là một bác công an đội mũ, tóc búi gọn gàng. Vừa thấy bác Long, bác ấy bật dậy, cười tươi rói.'),
    say('nga', 'Long! Is that you? Come in, come in!', 'Anh Long! Anh đấy à? Vào đi, vào đi!'),
    ['flag', 'ob_intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};

  T.ob_thoa = {
    room: 'ob_station', x: 8.6, y: 3.4, npc: 'nga', label: 'Bác Nga',
    beats: [
      { id: 'ob_hello', when: ['ch=1'], steps: [
        only(['!' + MET], say('long', 'Detective, this is Mrs. Nga. She is a police officer. We are old friends.', 'Thám tử, đây là bác Nga. Bác ấy là công an. Hai bác là bạn cũ.')),
        vocab('police_officer'),
        only(['!' + MET], say('nga', 'Nice to meet you, detective! Long talks about you a lot.', 'Rất vui được gặp cháu, thám tử! Anh Long kể về cháu suốt.')),
        // the one greeting for a child who already knows her from her case box (VT01)
        only([MET], say('nga', 'Hello again, detective! Long, this young detective helps me with my cases. Very good!', 'Lại gặp cháu rồi, thám tử! Anh Long, thám tử nhỏ này vẫn giúp em giải các vụ trong tủ đấy. Giỏi lắm!')),
        nar('Bác Nga kể: ngày trước hai bác làm chung một phòng ở đây suốt mười năm. Sáng nào bác Long cũng pha một ấm cà phê thật đặc, đặc đến mức cả phòng không ai buồn ngủ nổi.'),
        say('nga', 'Long, do you drink much coffee now?', 'Anh Long, giờ anh còn uống nhiều cà phê không?'),
        say('long', 'No, not much. I drink a lot of tea now. Tea is good for old police officers!', 'Không, không nhiều đâu. Giờ anh uống nhiều trà. Trà tốt cho mấy ông công an già!'),
        fill('ob_much', 'How ___ tea do you drink every day, Mr. Long?', ['much'], ['much', 'many', 'a'],
          '“tea” (trà) là danh từ không đếm được, nên hỏi “How much…?”. “How many” chỉ đi với thứ đếm được, ví dụ “How many cups…?”; còn “a” thì không đứng sau “How”.'),
        say('long', 'Five cups! Small cups…', 'Năm chén! Chén nhỏ thôi…'),
        say('nga', 'Five cups is a lot, Long!', 'Năm chén là nhiều đấy, anh Long!'),
      ] },
    ],
    // "Đưa ra…": the old page. Mrs. Nga remembers the case and opens the locked drawer of the grey cabinet.
    show: {
      ob_page: [
        say('me', 'Mrs. Nga, look at this old page. A young man opens a lock with a thin wire.', 'Bác Nga ơi, bác xem trang sổ cũ này. Một thanh niên mở ổ khoá bằng một sợi dây thép mỏng.'),
        say('nga', 'The bike shop! I remember this case. There is an old file. Wait a minute…', 'Vụ tiệm xe đạp! Bác nhớ vụ này. Có một tập hồ sơ cũ. Chờ bác một lát…'),
        nar('Bác Nga lấy chìa khoá mở ngăn dưới cùng của cái tủ sắt màu xám, lục một lúc rồi lôi ra một tập giấy cũ phủ đầy bụi.'),
        say('nga', 'Here it is: the bike shop case. But there isn’t much information in it.', 'Đây rồi: vụ tiệm xe đạp. Nhưng trong này không có nhiều thông tin lắm.'),
        fill('ob_info', 'There isn’t ___ information about the young man.', ['much'], ['much', 'many', 'a'],
          '“information” (thông tin) là danh từ không đếm được, nên dùng “much”. “many” đi với thứ đếm được số nhiều; “a” chỉ đi với MỘT vật đếm được.'),
        say('nga', 'There is no name and no address. There is only one photo.', 'Không có tên, không có địa chỉ. Chỉ có đúng một tấm ảnh.'),
        ['clue', 'ob_photo'],
        nar('Tấm ảnh đen trắng, vừa tối vừa nhoè. Một thanh niên đứng trước tiệm xe đạp, mũ lưỡi trai đen kéo sụp xuống. Trên tay hắn là một sợi dây thép mỏng.'),
        say('me', 'I can’t see his face. But I can see his black cap and the wire.', 'Cháu không nhìn rõ mặt hắn. Nhưng cháu thấy cái mũ lưỡi trai đen và sợi dây thép.'),
        write('ob_w_wire', 'Ghi vào sổ tay. Viết câu: “Người thanh niên mở ổ khoá bằng một sợi dây thép mỏng.”', 'The young man opens the lock with a thin wire.', [
          '{The|A} young man {|in a black cap }{opens|picks} the {|door |shop |shop’s }lock with a {|thin |small |little }{|metal }wire.',
          '{The|A} young man {|in a black cap }{opens|picks} the lock {of|on} the {door|shop|bike shop} with a {|thin |small |little }{|metal }wire.',
          'With a {|thin |small |little }{|metal }wire{|,} {the|a} young man {|in a black cap }{opens|picks} the lock.',
          '{The|A} young man {|in a black cap }{opens|picks} a lock with a {|thin |small |little }{|metal }wire.',
        ], { words: ['lock', 'wire'] }),
        say('nga', 'Long, is it the same man?', 'Anh Long, có phải cùng một người không?'),
        think('ob_who', 'Ai có thể là gã thanh niên trong tấm ảnh cũ?', [
          ['Khang, người giả làm người giao rau ở nhà hàng.', 1],
          ['Bác Ba, người giao rau thật của nhà hàng.', 'Bác Ba giao rau thật vào thứ Hai và thứ Năm. Người đội mũ lưỡi trai đen ở nhà hàng, cũng mẹo mở khoá bằng dây thép, là kẻ giả làm người giao rau: Khang.'],
          ['Ông Tâm, chủ tiệm xe đạp.', 'Ông Tâm là người bị mất xe: tối hôm ấy ông khoá cửa tiệm rồi về nhà, sáng hôm sau mới thấy cửa mở.'],
        ]),
        say('long', 'Maybe, Nga. Maybe.', 'Có thể lắm, Nga ạ. Có thể lắm.'),
      ],
    },
    idle: [say('nga', 'Long is a good police officer. But his coffee is terrible!', 'Anh Long là công an giỏi. Nhưng cà phê anh ấy pha thì dở tệ!')],
  };

  T.ob_long = {
    room: 'ob_station', x: 15.4, y: 5.6, npc: 'long', label: 'Bác Long',
    beats: [
      { id: 'ob_book', when: ['beat:ob_hello'], steps: [
        nar('Bác Long đứng cạnh bàn trà, rút từ túi áo ra một cuốn sổ nhỏ bìa nâu. Mép giấy đã ngả vàng, góc sổ quăn cả lại.'),
        say('long', 'This is my old notebook. I always write short notes about my cases.', 'Đây là cuốn sổ cũ của bác. Bác luôn ghi chép ngắn về các vụ án của mình.'),
        vocab('notebook'),
        say('long', 'And I write them in English. I love English, like you!', 'Mà bác viết bằng tiếng Anh đấy. Bác mê tiếng Anh, giống cháu!'),
        ['clue', 'ob_book'],
        say('long', 'Read this page, detective.', 'Cháu đọc trang này đi, thám tử.'),
        read('ob_read', 'ob_page1', [
          q('ob_read1', 'What is on the floor of the rice shop?', [
            ['some rice', 1],
            ['some fish', 'Cá là ở vụ chợ cá. Sổ viết “There is some rice on the floor”: trên sàn tiệm gạo có một ít gạo.'],
            ['many cats', 'Sổ không nhắc tới con mèo nào ở tiệm gạo. Sổ viết “There is some rice on the floor”: trên sàn có một ít gạo.'],
          ]),
          q('ob_read2', 'Who is the thief at the fish market?', [
            ['Mrs. Ba’s cat', 1],
            ['a big rat', 'Con chuột to là “kẻ trộm” ở tiệm gạo, không phải ở chợ cá.'],
            ['a young man', 'Sổ viết “The thief is Mrs. Ba’s cat”: kẻ trộm là con mèo của bà Ba!'],
          ]),
          q('ob_read3', 'How much money is in the bag?', [
            ['Not much: only 20,000 dong.', 1],
            ['A lot of money.', 'Sổ viết “Not much”: không nhiều, chỉ 20.000 đồng thôi.'],
            ['Many small footprints.', 'Dấu chân là ở vụ tiệm gạo. Câu hỏi “How much money” hỏi về TIỀN: chỉ 20.000 đồng.'],
          ]),
        ], { words: ['notebook'] }),
        say('me', 'A rat and a cat? Your cases are funny, Mr. Long!', 'Một con chuột với một con mèo ạ? Các vụ án của bác vui thật đấy, bác Long!'),
        say('long', 'Not all of them. Some cases are not funny…', 'Không phải vụ nào cũng thế đâu. Có những vụ chẳng vui chút nào…'),
        nar('Bác Long lật sang trang sau. Bỗng một tờ giấy cũ tuột ra khỏi cuốn sổ. Giấy giòn quá, rách thành năm mảnh nhỏ, rơi lả tả xuống bàn trà.'),
        say('long', 'Oh no! My old page!', 'Ôi không! Trang sổ cũ của bác!'),
      ] },
    ],
    idle: [say('long', 'My notebook is old, but my eyes are good!', 'Sổ của bác thì cũ, nhưng mắt bác vẫn tinh lắm!')],
  };

  T.ob_table = {
    room: 'ob_station', x: 13, y: 5.7, prop: 'oldbook_table', w: 2.4, h: 1.1, label: 'Bàn trà',
    beats: [
      { id: 'ob_order', when: ['clue:ob_book'], steps: [
        nar('Trên bàn trà, cạnh ấm trà của bác Long, là năm mảnh giấy nhỏ. Mảnh nào cũng có một giờ và một dòng chữ. Đây là một đêm ở tiệm xe đạp của ông Tâm.'),
        ['ch', { id: 'ob_time', type: 'timeline', items: [
          { t: '20:00', en: 'Mr. Tam locks his bike shop and goes home.' },
          { t: '23:00', en: 'A young man in a black cap is in front of the shop.' },
          { t: '23:10', en: 'He opens the lock with a thin wire.' },
          { t: '23:15', en: 'He takes two bikes and runs away.' },
          { t: '6:00', en: 'In the morning, Mr. Tam finds the door open. Two bikes are not there.' },
        ] }],
        ['clue', 'ob_page'],
        say('long', 'Thank you, detective. This case is not funny. Nobody knows the young man’s name.', 'Cảm ơn cháu, thám tử. Vụ này thì chẳng vui chút nào. Không ai biết tên gã thanh niên ấy.'),
        vocab('lock', 'wire'),
        mcq('ob_wire', 'Trang sổ viết: “He opens the lock with a thin wire.” Nghĩa là gì?', [
          ['Hắn mở ổ khoá bằng một sợi dây thép mỏng.', 1],
          ['Hắn khoá cửa bằng một sợi dây thép mỏng.', '“opens” là mở, không phải khoá. “the lock” ở đây là cái ổ khoá.'],
          ['Hắn mở cửa bằng chìa khoá.', 'Hắn không có chìa khoá. “a thin wire” là một sợi dây thép mỏng.'],
        ], { words: ['lock', 'wire'] }),
        think('ob_same', 'Mẹo mở khoá bằng sợi dây thép mỏng giống hệt trong vụ nào bạn đã phá?', [
          ['Vụ cầu thang tối: cửa kho của nhà hàng.', 1],
          ['Vụ viên đá: tủ kính trong bảo tàng.', 'Ở bảo tàng, viên đá bị tráo bằng đá giả, không ai mở khoá bằng dây thép. Mẹo dây thép là ở cửa kho của nhà hàng.'],
          ['Vụ chiếc vòng: phòng ngủ của bà Hạnh.', 'Phòng của bà chẳng ai mở khoá cả: chính mèo Mướp làm chiếc vòng rơi vào lọ hoa! Mẹo dây thép là ở cửa kho nhà hàng.'],
        ], { words: ['lock', 'wire'] }),
        say('me', 'Mr. Long! The storeroom of the restaurant! It is the same trick!', 'Bác Long! Cái kho của nhà hàng! Cùng một mẹo!'),
        say('long', 'Yes. A thin wire and a black cap. I remember this young man.', 'Đúng thế. Một sợi dây thép mỏng và một cái mũ lưỡi trai đen. Bác vẫn nhớ gã thanh niên này.'),
        say('long', 'The police have an old file about this case, too.', 'Công an cũng có một tập hồ sơ cũ về vụ này.'),
      ] },
    ],
    idle: [nar('Bàn trà thấp: một ấm trà nóng, năm cái chén con (đúng năm chén của bác Long) và cuốn sổ cũ bìa nâu.')],
  };

  // The grey cabinet: its bottom drawer (cases nobody solves) is locked. Mrs. Nga has the key: the file comes
  // out when the child shows her the old page (her "show" above).
  T.ob_files = {
    room: 'ob_station', x: 12.4, y: 1.6, prop: 'oldbook_files', w: 2.2, h: 0.9, label: 'Tủ hồ sơ',
    idle: [nar('Tủ hồ sơ bằng sắt màu xám, mỗi ngăn dán một tấm thẻ nhỏ. Ngăn dưới cùng là của những vụ chưa giải được. Ngăn ấy đang khoá.')],
  };

  // ---- the one chapter -----------------------------------------------------------------------------
  C.chapters = [
    {
      title: 'The Old Notebook', titleVi: 'Cuốn sổ cũ',
      q: 'What is on Mr. Long’s old page? Who is the young man in the black cap?',
      qVi: 'Trang sổ cũ của bác Long kể chuyện gì? Gã thanh niên đội mũ đen là ai?',
      recap: 'Chiều Chủ nhật, bác Long đưa bạn tới đồn công an phường gặp bác Nga, đồng nghiệp cũ của bác. Bác Long mang theo cuốn sổ ghi chép các vụ án ngày bác còn làm công an.',
      goals: [
        { text: 'Chào bác Nga, bạn cũ của bác Long', done: ['beat:ob_hello'],
          hints: ['Bác Nga là bác công an đội mũ, đứng cạnh cái bàn chất đầy hồ sơ.', 'Bấm vào bác Nga, người đội mũ xanh rêu đứng ngay trước cái bàn làm việc ở giữa phòng, phía trên.'],
          hints2: [{ where: 'Trong phòng này có một người bạn cũ của bác đang chờ cháu.' }, { reveal: 'Bác Nga đứng ngay trước bàn làm việc ở giữa phòng.' }] },
        { text: 'Xem cuốn sổ cũ của bác Long', done: ['clue:ob_book'],
          hints: ['Bác Long đang đứng cạnh bàn trà, tay cầm cuốn sổ.', 'Bấm vào bác Long, người đội mũ xanh đứng bên phải cái bàn trà, ở phía dưới bên phải căn phòng.'],
          hints2: [{ where: 'Bác đang đứng cạnh bàn trà. Cuốn sổ cũ ở trong túi áo bác.' }, { reveal: 'Nói chuyện với bác Long ở cạnh bàn trà.' }] },
        { text: 'Xếp lại trang sổ cũ bị rách', done: ['clue:ob_page'],
          hints: ['Năm mảnh giấy rơi trên bàn trà, cạnh ấm trà.', 'Bấm vào cái bàn trà thấp có ấm trà và các mảnh giấy, ở phía dưới bên phải, ngay bên trái bác Long.'],
          hints2: [{ where: 'Mấy mảnh giấy rách vẫn nằm trên bàn trà.' }, { reveal: 'Bấm vào bàn trà rồi xếp năm mảnh giấy theo giờ.' }] },
        { text: 'Đưa trang sổ cho bác Nga xem, rồi xem tập hồ sơ cũ về vụ tiệm xe đạp', done: ['clue:ob_photo'],
          hints: ['Tập hồ sơ cũ nằm trong ngăn tủ có khoá, và bác Nga giữ chìa. Đưa trang sổ về tiệm xe đạp cho bác xem.', 'Đứng cạnh bác Nga, bấm “📤 Đưa ra…” (phím F) rồi chọn trang sổ về vụ tiệm xe đạp.'],
          hints2: [{ where: 'Ở đồn này, ai giữ chìa khoá ngăn tủ của những vụ chưa giải được?' }, { reveal: 'Đưa trang sổ về tiệm xe đạp cho bác Nga xem.' }] },
      ],
      end: [
        nar('Trời đã về chiều. Bác Long gấp cuốn sổ cũ lại, cất vào túi áo. Bác nhìn bạn, giọng nghiêm hơn mọi ngày.'),
        say('long', 'Detective, listen to me. This young man is not a rat or a cat.', 'Thám tử, nghe bác này. Gã thanh niên này không phải con chuột hay con mèo đâu.'),
        say('long', 'You must be careful. You mustn’t go alone.', 'Cháu phải cẩn thận. Cháu không được đi một mình.'),
        vocab('careful', 'alone'),
        ['lesson', 'ob_must'],
        mcq('ob_mean', 'Nghe lại lời bác Long dặn. Bác muốn nói gì?', [
          ['Cháu phải cẩn thận và không được đi một mình.', 1],
          ['Cháu không cần cẩn thận, cứ đi một mình.', '“must” là PHẢI, “mustn’t” là KHÔNG ĐƯỢC. Bác dặn phải cẩn thận và không được đi một mình.'],
          ['Cháu phải đi một mình cho nhanh.', '“mustn’t go alone” là KHÔNG ĐƯỢC đi một mình. Bác lo cho cháu đấy!'],
        ], { listen: 'You must be careful. You mustn’t go alone.', speaker: 'long', words: ['careful', 'alone'] }),
        say('nga', 'Long is right. Call us, detective. The police station is always open.', 'Anh Long nói đúng đấy. Có chuyện gì cứ gọi cho các bác nhé, thám tử. Đồn công an lúc nào cũng mở cửa.'),
        order('ob_careful', 'Ghi vào sổ tay điều bạn phải nhớ. Xếp thành câu: “Mình phải cẩn thận với người đàn ông đội mũ lưỡi trai đen.”', 'I must be careful with the man in the black cap.', { words: ['careful'] }),
        say('me', 'OK, Mr. Long. I promise.', 'Vâng, bác Long. Cháu hứa ạ.'),
        say('long', 'Good. Remember, detective: you must be careful. You mustn’t go alone.', 'Tốt lắm. Nhớ nhé, thám tử: cháu phải cẩn thận. Cháu không được đi một mình.'),
        nar('Trên đường về, bác Long đi chậm hơn mọi ngày, tay cứ đặt lên túi áo có cuốn sổ. Bạn ghim chuyện này lên Bảng điều tra ở nhà: một sợi dây thép mỏng, một cái mũ lưỡi trai đen, và cái tên trên tấm danh thiếp rơi ở nhà hàng: Khang. Có phải cùng một người không nhỉ?'),
        ['finish'],
      ],
    },
  ];
})();
