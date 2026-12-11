// Side story "Phong's Riddles" — the story: who stands where at the school gate, Phong's five riddles, the challenges.
// The present simple and the present continuous only (Global Success 6, Unit 3). Nobody is hurt; nothing is stolen.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.riddle;

  // ---- short builders (the same as in the other cases) ----------------------------------------------
  const say = (who, en, vi) => ['say', who, en, vi];
  const nar = vi => ['nar', vi];
  const vocab = (...ids) => ['vocab', ...ids];
  const opts = list => list.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] }));
  const q = (id, question, list, extra) => Object.assign({ id, type: 'mcq', q: question, opts: opts(list) }, extra);
  const mcq = (id, question, list, extra) => ['ch', q(id, question, list, extra)];
  const order = (id, vi, answer, extra) => ['ch', Object.assign({ id, type: 'order', vi, answer }, extra)];
  const fill = (id, text, answer, options, why, extra) => ['ch', Object.assign({ id, type: 'fill', text, answer: [].concat(answer), opts: options, why }, extra)];
  const write = (id, vi, model, accepted, extra) => ['ch', Object.assign({ id, type: 'write', vi, model, accepted }, extra)];

  // No opening film: a side story may start without one.
  C.intro = [
    nar('Chiều thứ Hai, mấy hôm sau vụ con gấu bông ở khu vui chơi. Trống tan học vừa điểm. Bạn vừa ra tới cổng trường thì Phong chạy tới, tay vẫy vẫy một tấm thẻ giấy.'),
    say('phong', 'Detective! Wait! Are you busy?', 'Thám tử! Đợi đã! Cậu có bận không?'),
    say('me', 'No, I’m not. What’s that?', 'Không bận. Cái gì thế?'),
    say('phong', 'It’s my riddle card. I have five riddles for you!', 'Thẻ câu đố của tớ. Tớ có năm câu đố dành cho cậu!'),
    vocab('riddle'),
    ['clue', 'rd_card'],
    say('phong', 'I describe a person. You find the person. Everyone is here at the gate!', 'Tớ tả một người. Cậu tìm ra người đó. Mọi người đều đang ở cổng trường đây này!'),
    mcq('rd_what', 'Nghe Phong nói. Trò chơi của Phong là gì?', [
      ['Phong tả một người, bạn tìm ra người đó.', 1],
      ['Bạn tả một người, Phong đoán xem đó là ai.', 'Ngược rồi! “I describe” là PHONG tả, còn “You find” là BẠN tìm.'],
      ['Hai bạn thi chạy ra cổng trường.', 'Phong không nói gì về chạy. “describe” là tả, “find” là tìm ra.'],
    ], { listen: 'I have five riddles for you. I describe a person. You find the person.', speaker: 'phong', words: ['riddle'] }),
    nar('Quanh cổng trường lúc này có rất nhiều người quen: bác Long, cô Mai, cô Hoa, Lan, Minh, Nam và cả Vy lớp 6B.'),
    say('phong', 'Riddle one! He is tall. He has short black hair.', 'Câu đố số một! Bạn ấy cao. Bạn ấy có mái tóc đen ngắn.'),
    say('phong', 'He is wearing a red shirt. Right now, he is playing with a ball. He is active. Who is he?', 'Bạn ấy đang mặc áo đỏ. Ngay lúc này, bạn ấy đang chơi với một quả bóng. Bạn ấy rất năng động. Bạn ấy là ai?'),
    vocab('wear'),
    say('phong', 'Find him, detective. Go!', 'Tìm bạn ấy đi, thám tử. Đi nào!'),
    nar('Nghe kỹ câu đố, nhìn quanh cổng trường, rồi bấm vào đúng người. Câu đố đang giải luôn hiện ở thanh trên cùng. Bấm nhầm cũng không sao: người đó sẽ nói vì sao không phải mình.'),
    ['flag', 'intro'],
  ];

  // ---- the riddles ----------------------------------------------------------------------------------
  // Riddle k is open after `open` and solved by the beat `solved` (on the right person).
  const RIDDLES = [
    { open: 'flag:intro', solved: 'rd_minh', who: 'minh' },
    { open: 'beat:rd_minh', solved: 'rd_lan', who: 'lan' },
    { open: 'beat:rd_lan', solved: 'rd_mai', who: 'mai' },
    { open: 'beat:rd_mai', solved: 'rd_vy', who: 'vy' },
    { open: 'beat:rd_vy', solved: 'rd_me', who: 'me' },
  ];
  // What each person says when clicked for a riddle that is not about them: why it is not them.
  // Everybody has something to say while a riddle is open, so the "!" over people never gives the answer away.
  const NOT_ME = {
    long: [
      ['Not me! I have grey hair, and I am wearing a blue cap.', 'Không phải bác! Bác tóc bạc, lại đang đội mũ xanh.'],
      ['Me? I am not painting. I am watching the gate!', 'Bác á? Bác không vẽ tranh. Bác đang trông cổng!'],
      ['Not me! I don’t have long hair. Ha ha!', 'Không phải bác! Bác làm gì có tóc dài. Ha ha!'],
      ['Not me. I am not in class 6B, ha ha!', 'Không phải bác. Bác đâu có học lớp 6B, ha ha!'],
      ['Me? I am not listening to Phong. I am watching the gate!', 'Bác á? Bác có nghe Phong đố đâu. Bác đang trông cổng!'],
    ],
    hoa: [
      ['Not me! I am not a boy, and I am holding a book, not a ball.', 'Không phải cô! Cô đâu phải bạn nam, mà cô đang cầm sách, không phải bóng.'],
      ['Not me. I am not wearing an apron.', 'Không phải cô. Cô không đeo tạp dề.'],
      ['I am holding a book, but my shirt is green, not purple. And I am wearing glasses.', 'Cô đang cầm sách thật, nhưng áo cô màu xanh lá, không phải màu tím. Mà cô còn đeo kính nữa.'],
      ['Not me. I am not folding paper.', 'Không phải cô. Cô có gấp giấy đâu.'],
      ['Not me! Think, detective. Who is listening to Phong?', 'Không phải cô! Nghĩ đi nào, thám tử. Ai đang nghe Phong đố?'],
    ],
    nam: [
      ['I have short black hair, but I am not tall. And my shirt is white!', 'Tớ tóc đen ngắn thật, nhưng tớ không cao. Mà áo tớ màu trắng!'],
      ['A ponytail? Me? No, no!', 'Tóc đuôi ngựa? Tớ á? Không, không!'],
      ['Not me! I am a boy, and my shirt is white.', 'Không phải tớ! Tớ là con trai, áo tớ lại màu trắng.'],
      ['Not me! I am in class 6A, and I am not shy!', 'Không phải tớ! Tớ học lớp 6A, mà tớ cũng không nhút nhát!'],
      ['I am clever, but I am waiting for my mum. I am not listening to Phong.', 'Tớ thông minh thật, nhưng tớ đang đợi mẹ. Tớ có nghe Phong đố đâu.'],
    ],
    minh: [
      null,
      ['Not me! I am playing with my ball, not painting.', 'Không phải tớ! Tớ đang chơi bóng, chứ có vẽ đâu.'],
      ['Not me! My shirt is red, not purple.', 'Không phải tớ! Áo tớ màu đỏ, không phải màu tím.'],
      ['Shy? Me? No! I am very confident!', 'Nhút nhát? Tớ á? Không đâu! Tớ tự tin lắm!'],
      ['Brave? Yes! But I don’t have a notebook.', 'Dũng cảm á? Có! Nhưng tớ không có sổ tay.'],
    ],
    lan: [
      ['Not me! I am a girl, and I am painting.', 'Không phải tớ! Tớ là con gái, mà tớ đang vẽ tranh.'],
      null,
      ['Not me! My hair is in a ponytail.', 'Không phải tớ! Tóc tớ buộc đuôi ngựa mà.'],
      ['Not me! I am in class 6A.', 'Không phải tớ! Tớ học lớp 6A.'],
      ['Ha ha! Not me. It’s easy, detective!', 'Ha ha! Không phải tớ. Dễ mà, thám tử!'],
    ],
    mai: [
      ['Not me, detective. I am a teacher, and I have long hair.', 'Không phải cô đâu, thám tử. Cô là cô giáo, mà cô tóc dài.'],
      ['I have long hair, but I don’t have a ponytail.', 'Cô tóc dài, nhưng cô không buộc đuôi ngựa.'],
      null,
      ['I have long black hair, but I am a teacher, not a student in 6B.', 'Cô có tóc đen dài, nhưng cô là cô giáo, đâu phải học sinh lớp 6B.'],
      ['Not me. The answer is very near, detective.', 'Không phải cô. Đáp án ở rất gần thôi, thám tử.'],
    ],
    vy: [
      ['Um… not me. I have long hair.', 'Ừm… không phải tớ. Tớ tóc dài mà.'],
      ['Not me… I am folding paper, not painting.', 'Không phải tớ… Tớ đang gấp giấy, chứ không vẽ.'],
      ['I have long black hair… but I am not holding a book.', 'Tớ có tóc đen dài… nhưng tớ đâu có cầm sách.'],
      null,
      ['Not me… Maybe it’s you?', 'Không phải tớ… Hay là cậu?'],
    ],
  };
  const notMe = who => NOT_ME[who].map((line, k) => line && { id: 'rd_no_' + who + (k + 1), when: [RIDDLES[k].open, '!beat:' + RIDDLES[k].solved], steps: [say(who, line[0], line[1])] }).filter(Boolean);

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};

  T.rd_phong = {
    room: 'rd_gate', x: 10, y: 2.9, npc: 'phong', label: 'Phong',
    beats: [
      { id: 'rd_me', when: ['beat:rd_vy'], steps: [
        say('phong', 'So, detective? Who is it?', 'Sao, thám tử? Đó là ai?'),
        mcq('rd_who', 'Phong đố: “This person is clever and brave… Right now, this person is listening to my riddles!” Đó là ai?', [
          ['Chính bạn, thám tử!', 1],
          ['Nam', 'Nam thông minh thật, nhưng Nam đang đợi mẹ, không đứng nghe Phong đố. Người “is listening to my riddles right now” là người đang nghe Phong: chính bạn!'],
          ['Phong', 'Phong là người ĐỐ, không phải người NGHE câu đố. “This person is listening to my riddles” là bạn đấy!'],
        ], { words: ['riddle', 'clever'] }),
        write('rd_w_me', 'Trả lời Phong. Viết câu: “Đó là tớ!”', 'It’s me!',
          ['{|Phong, }{It|That}{ is|’s} me{|, Phong|, the detective}.', '{|Phong, }it{ is|’s} me{|, Phong}{|. I am the detective}.', 'I am the detective{|, Phong}.']),
        say('phong', 'Yes… it’s you. OK, OK. You are a good detective.', 'Ừ… là cậu. Thôi được, thôi được. Cậu là một thám tử giỏi.'),
        say('phong', 'Well… sometimes! Only sometimes!', 'Ừm… thỉnh thoảng thôi! Chỉ thỉnh thoảng thôi nhé!'),
        say('phong', 'This is for you. I am not good at drawing, but… it’s a detective badge!', 'Cái này tặng cậu. Tớ vẽ không đẹp lắm, nhưng… đây là huy hiệu thám tử!'),
        vocab('badge'),
        ['clue', 'rd_badge'],
        nar('Huy hiệu cắt từ giấy bìa, tô bút màu: một ngôi sao vàng hơi méo, chữ “GOOD DETECTIVE” to đùng, bên dưới là chữ ký ngoằn ngoèo của Phong.'),
        say('me', 'Thank you, Phong! Now I have a riddle for you.', 'Cảm ơn Phong! Giờ tớ có một câu đố cho cậu.'),
        write('rd_w_phong', 'Đố lại Phong. Viết câu: “Cậu ấy đang mặc một chiếc áo màu vàng.”', 'He is wearing a yellow shirt.',
          ['{He|Phong}{ is|’s} wearing a yellow {shirt|T-shirt|tshirt}{| now| right now| today}.', '{Right now|Now|Today}{|,} {he|Phong}{ is|’s} wearing a yellow {shirt|T-shirt|tshirt}.'], { words: ['wear'] }),
        say('me', 'He has a white headband. He is funny, and he loves riddles. Who is he?', 'Cậu ấy đeo băng đô trắng. Cậu ấy vui tính, và cậu ấy mê câu đố. Cậu ấy là ai?'),
        say('phong', 'Hey! That’s me!', 'Ê! Là tớ mà!'),
        say('phong', 'Ha ha! OK, you win today. But I am making ten new riddles tomorrow!', 'Ha ha! Được rồi, hôm nay cậu thắng. Nhưng ngày mai tớ sẽ làm mười câu đố mới!'),
        order('rd_o_plan', 'Phong kể kế hoạch đã định sẵn. Xếp thành câu: “Ngày mai tớ sẽ làm những câu đố mới.”', 'I am making new riddles tomorrow.',
          { also: ['Tomorrow I am making new riddles.'], words: ['riddle'] }),
      ] },
    ],
    idle: [say('phong', 'Find the person! Don’t look at me!', 'Tìm người đi! Đừng nhìn tớ!')],
  };

  T.rd_minh = {
    room: 'rd_gate', x: 3.4, y: 6.0, npc: 'minh', label: 'Minh',
    beats: [
      { id: 'rd_minh', when: ['flag:intro'], steps: [
        say('minh', 'Yes, it’s me! I am playing with my new ball.', 'Đúng là tớ! Tớ đang chơi với quả bóng mới của tớ.'),
        ['lesson', 'now'],
        order('rd_o_minh', 'Xếp thành câu: “Minh đang chơi với một quả bóng.”', 'Minh is playing with a ball.'),
        say('phong', 'Lucky! OK, riddle two is very difficult.', 'Ăn may thôi! Được rồi, câu đố số hai khó lắm đấy.'),
        say('phong', 'Riddle two! She has a ponytail. She is wearing an apron.', 'Câu đố số hai! Bạn ấy buộc tóc đuôi ngựa. Bạn ấy đang đeo tạp dề.'),
        vocab('ponytail'),
        say('phong', 'She is painting a picture right now. She is creative. Who is she?', 'Ngay lúc này bạn ấy đang vẽ một bức tranh. Bạn ấy rất sáng tạo. Bạn ấy là ai?'),
        vocab('creative'),
      ] },
    ].concat(notMe('minh')),
    idle: [say('minh', 'Do you want to play football with me?', 'Cậu có muốn đá bóng với tớ không?')],
  };

  T.rd_lan = {
    room: 'rd_gate', x: 15.9, y: 6.2, npc: 'lan', label: 'Lan',
    beats: [
      { id: 'rd_lan', when: ['beat:rd_minh'], steps: [
        say('lan', 'Hi, detective! Yes, it’s me. I am painting our school gate.', 'Chào thám tử! Đúng là tớ đây. Tớ đang vẽ cổng trường mình.'),
        mcq('rd_creative', 'Phong tả Lan: “She has a ponytail. She is creative.” Câu nào nói đúng về Lan?', [
          ['Lan buộc tóc đuôi ngựa và rất sáng tạo.', 1],
          ['Lan tóc ngắn và rất nhút nhát.', '“ponytail” là tóc buộc đuôi ngựa, không phải tóc ngắn. Còn “nhút nhát” là “shy”; “creative” là sáng tạo, hay nghĩ ra cái mới.'],
          ['Lan buộc tóc đuôi ngựa và chạy rất nhanh.', 'Đúng là “ponytail” = tóc đuôi ngựa. Nhưng chạy nhanh là “fast”; “creative” là sáng tạo: Lan hay vẽ, hay nghĩ ra cái mới.'],
        ], { words: ['creative', 'ponytail'] }),
        say('phong', 'Two riddles, two answers. Hmm. Riddle three!', 'Hai câu đố, hai đáp án. Hừm. Câu đố số ba!'),
        say('phong', 'She has long black hair. She is holding a book.', 'Người này có mái tóc đen dài. Người này đang cầm một quyển sách.'),
        say('phong', 'She is wearing a purple shirt. She is kind and clever. Everyone in class 6A knows her!', 'Người này đang mặc áo tím. Người này tốt bụng và thông minh. Cả lớp 6A đều biết người này!'),
        vocab('clever'),
      ] },
    ].concat(notMe('lan')),
    idle: [say('lan', 'I am painting the school gate. Do you like it?', 'Tớ đang vẽ cổng trường. Cậu thấy đẹp không?')],
  };

  T.rd_mai = {
    room: 'rd_gate', x: 13.0, y: 1.9, npc: 'mai', label: 'Cô Mai',
    beats: [
      { id: 'rd_mai', when: ['beat:rd_lan'], steps: [
        say('mai', 'Yes, it’s me! I am holding my English book. Well done, detective!', 'Đúng là cô! Cô đang cầm quyển sách tiếng Anh. Giỏi lắm, thám tử!'),
        fill('rd_f_mai', 'Ms. Mai is ___ a purple shirt.', ['wearing'], ['wearing', 'wear', 'wears'], 'Sau “is” phải là động từ thêm -ing: is wearing (đang mặc). “wear” và “wears” không đứng ngay sau “is”.', { words: ['wear', 'clever'] }),
        say('mai', 'Mrs. Hoa has a book too. But she is wearing a green shirt and glasses.', 'Cô Hoa cũng cầm sách. Nhưng cô Hoa mặc áo xanh lá và đeo kính.'),
        say('phong', 'Riddle four! She has long black hair too. She is folding paper right now.', 'Câu đố số bốn! Bạn ấy cũng có mái tóc đen dài. Ngay lúc này bạn ấy đang gấp giấy.'),
        say('phong', 'She is shy and quiet. She is in class 6B, like me. Who is she?', 'Bạn ấy nhút nhát và ít nói. Bạn ấy học lớp 6B, giống tớ. Bạn ấy là ai?'),
        vocab('shy'),
      ] },
    ].concat(notMe('mai')),
    idle: [say('mai', 'Phong’s riddles are good English practice!', 'Câu đố của Phong là bài luyện tiếng Anh hay đấy!')],
  };

  T.rd_vy = {
    room: 'rd_gate', x: 12.2, y: 6.5, npc: 'vy', label: 'Vy',
    beats: [
      { id: 'rd_vy', when: ['beat:rd_mai'], steps: [
        nar('Vy ngẩng lên, hơi đỏ mặt. Trên ghế đá cạnh bạn ấy có mấy ngôi sao giấy trắng bé xíu.'),
        say('vy', 'Oh! Yes… it’s me. I am folding paper stars.', 'Ơ! Ừ… là tớ. Tớ đang gấp sao giấy.'),
        mcq('rd_shy', 'Phong nói Vy “is shy”. Chọn nghĩa đúng của “shy”.', [
          ['nhút nhát', 1],
          ['vui tính', '“vui tính” là “funny”. “shy” là nhút nhát: Vy nói nhỏ, hay đỏ mặt.'],
          ['tự tin', '“tự tin” là “confident”, ngược hẳn với “shy” (nhút nhát).'],
        ], { words: ['shy'] }),
        say('phong', 'Good! And now… the last riddle. It is very, very difficult!', 'Giỏi! Và bây giờ… câu đố cuối cùng. Khó lắm, khó lắm luôn!'),
        say('phong', 'This person is clever and brave. This person always has a notebook.', 'Người này thông minh và dũng cảm. Người này lúc nào cũng có một cuốn sổ tay.'),
        say('phong', 'And right now, this person is listening to my riddles! Who is it? Come and tell me.', 'Và ngay lúc này, người này đang nghe câu đố của tớ! Đó là ai? Lại đây nói cho tớ biết.'),
      ] },
    ].concat(notMe('vy')),
    idle: [say('vy', 'I like paper stars. They are small and pretty.', 'Tớ thích sao giấy. Nhỏ nhỏ, xinh xinh.')],
  };

  T.rd_long = {
    room: 'rd_gate', x: 7.2, y: 1.9, npc: 'long', label: 'Bác Long',
    beats: notMe('long'),
    idle: [say('long', 'Go home safely, children!', 'Các cháu về nhà cẩn thận nhé!')],
  };
  T.rd_hoa = {
    room: 'rd_gate', x: 14.7, y: 2.1, npc: 'hoa', label: 'Cô Hoa',
    beats: notMe('hoa'),
    idle: [say('hoa', 'Do you like riddles? There are riddle books in the library.', 'Cháu thích câu đố không? Thư viện có sách câu đố đấy.')],
  };
  T.rd_nam = {
    room: 'rd_gate', x: 4.6, y: 3.4, npc: 'nam', label: 'Nam',
    beats: notMe('nam'),
    idle: [say('nam', 'I am waiting for my mum. She is always late!', 'Tớ đang đợi mẹ. Mẹ tớ lúc nào cũng đến muộn!')],
  };

  // ---- the one chapter --------------------------------------------------------------------------------
  C.chapters = [
    {
      title: 'Five Riddles at the Gate', titleVi: 'Năm câu đố trước cổng trường',
      recap: 'Tan học, Phong chờ bạn ở cổng trường với năm câu đố. Phong tả một người bằng tiếng Anh: trông thế nào, đang làm gì, tính tình ra sao. Bạn phải bấm vào đúng người.',
      goals: [
        { text: 'Câu đố 1: tìm người “tall, short black hair, red shirt, playing with a ball”', done: ['beat:rd_minh'],
          hints: ['tall = cao, short black hair = tóc đen ngắn, red shirt = áo đỏ, playing with a ball = đang chơi bóng. Ai đang đứng cạnh một quả bóng?', 'Bấm vào Minh: bạn cao mặc áo đỏ đứng ở góc dưới bên trái, cạnh quả bóng.'] },
        { text: 'Câu đố 2: tìm người “ponytail, apron, painting a picture, creative”', done: ['beat:rd_lan'],
          hints: ['ponytail = tóc buộc đuôi ngựa, apron = tạp dề, painting a picture = đang vẽ tranh. Ai đang đứng cạnh giá vẽ?', 'Bấm vào Lan: bạn gái buộc tóc đuôi ngựa đứng ở góc dưới bên phải, ngay bên trái giá vẽ.'] },
        { text: 'Câu đố 3: tìm người “long black hair, holding a book, purple shirt, kind and clever”', done: ['beat:rd_mai'],
          hints: ['Vy cũng tóc đen dài, cô Hoa cũng cầm sách. Phải ghép đủ các ý: tóc đen dài, cầm sách VÀ mặc áo tím (purple = màu tím). Nhìn màu áo là nhanh nhất!', 'Bấm vào cô Mai: cô tóc dài mặc áo tím, tay cầm sách, đứng bên phải cổng trường (bên trái cô Hoa).'] },
        { text: 'Câu đố 4: tìm người “long black hair, folding paper, shy, class 6B”', done: ['beat:rd_vy'],
          hints: ['folding paper = đang gấp giấy, shy = nhút nhát, class 6B = lớp 6B. Ai đang gấp giấy cạnh ghế đá?', 'Bấm vào Vy: bạn gái tóc dài đứng trước ghế đá ở phía dưới, giữa sân, bên phải chỗ bạn đứng lúc đầu.'] },
        { text: 'Câu đố cuối: “clever, brave, always has a notebook, listening to my riddles right now”: trả lời Phong', done: ['beat:rd_me'],
          hints: ['Ai đang đứng nghe Phong đố từ nãy tới giờ? Nhìn… chính mình đi! Rồi quay lại trả lời Phong.', 'Bấm vào Phong: bạn đeo băng đô trắng, áo vàng, đứng ngay trước cổng trường.'] },
      ],
      end: [
        nar('Cô Mai đi ngang qua, mỉm cười khi thấy chiếc huy hiệu trên tay bạn.'),
        say('mai', 'Phong and the detective are friends now. That’s nice!', 'Phong và thám tử giờ là bạn rồi. Hay quá!'),
        say('phong', 'Friends? Maybe… But I am a good detective too!', 'Bạn á? Có lẽ… Nhưng tớ cũng là thám tử giỏi đấy nhé!'),
        nar('Bạn gắn chiếc huy hiệu lên cặp. Nó hơi méo, nhưng là món quà đầu tiên của Phong. Hãy xem Bảng điều tra ở nhà bạn.'),
        ['finish'],
      ],
    },
  ];
})();
