// Side story "The Bad Review" — the story: who stands where, what they say, the challenges, one chapter.
// Only grammar up to Global Success 6 Unit 5, no past tense. Nobody is hurt; the writer says sorry and writes a true review.
// Rewritten for "Tự điều tra" (rev 1): nobody points at the next place, the narrator says only what the eye sees,
// thinking questions (deduce) have no lead-in, the child shows the yellow card to Sang, and the decision takes
// two cards of different kinds (his notebook, and a card that shows the writer does not know the shop).
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.review;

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

  // No opening film: a side story starts on the pavement, with Lan and a mean little card.
  C.intro = [
    nar('Chiều thứ Ba, tan học. Bạn đi ngang tiệm bánh nhà Lan trên phố Bạch Đằng. Lan đứng trước cửa tiệm, mặt buồn thiu, tay chỉ vào tấm bảng nhận xét treo cạnh cửa.'),
    say('lan', 'Detective! Look at our board. There is a new review on it.', 'Thám tử! Cậu nhìn tấm bảng của tiệm tớ này. Trên đó có một lời nhận xét mới.'),
    vocab('review'),
    say('lan', 'Our customers write nice things here. But this review is very bad, and it is not true!', 'Khách của tiệm hay viết những lời khen ở đây. Nhưng lời nhận xét này tệ lắm, mà lại chẳng đúng sự thật!'),
    vocab('customer'),
    say('lan', 'Grandma is very sad. Please help us, detective!', 'Bà tớ buồn lắm. Giúp nhà tớ với, thám tử!'),
    ['flag', 'rv_intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};

  // The pavement in front of the bakery
  T.rv_board = {
    room: 'rv_street', x: 9.4, y: 0.6, prop: 'review_board', w: 1.8, h: 0.8, flat: true, label: 'Bảng nhận xét',
    beats: [
      { id: 'rv_card_look', when: ['ch=1'], steps: [
        nar('Tấm bảng gỗ cạnh cửa tiệm kín những tấm thiệp khen của khách: “Bánh ngon quá!”, “Bà Hạnh hiền quá!”. Ở giữa có một tấm thiệp vàng, chữ to, ghim chéo, trông rất hằn học.'),
        read('rv_read', 'rv_review', [
          q('rv_read1', 'What does the review say about the bread?', [
            ['It is old.', 1],
            ['It is hot and soft.', 'Đó là lời khen của những tấm thiệp khác. Tấm thiệp vàng viết “the bread is old”: bánh mì cũ.'],
            ['It is very cheap.', 'Tấm thiệp không nói gì về giá. Nó viết “the bread is old”: bánh mì cũ.'],
          ]),
          q('rv_read2', 'Where does the writer see the big dog?', [
            ['next to the bread', 1],
            ['under the table', '“under the table” là dưới gầm bàn. Tấm thiệp viết con chó ở “next to the bread”: ngay cạnh chỗ bánh mì.'],
            ['in the street', 'Tấm thiệp viết con chó ở TRONG tiệm, “next to the bread”: ngay cạnh chỗ bánh mì.'],
          ]),
          q('rv_read3', 'What is on the tables, the review says?', [
            ['a lot of dust', 1],
            ['a big dog', 'Con chó (trong lời chê) ở “next to the bread”: cạnh chỗ bánh mì, không phải trên bàn. Trên bàn là “a lot of dust”: rất nhiều bụi.'],
            ['many cakes', 'Tấm thiệp không nói bánh nằm trên bàn. Nó viết “There is a lot of dust on the tables”: trên bàn có rất nhiều bụi.'],
          ]),
        ], { words: ['review', 'dust'] }),
        say('me', 'A lot of dust, many flies, and a big dog! Hmm…', 'Rất nhiều bụi, rất nhiều ruồi, lại còn một con chó to! Hừm…'),
        vocab('dust', 'fly'),
        ['clue', 'rv_card'],
        say('lan', 'There are no dogs in our shop! And Grandma cleans it every day.', 'Tiệm tớ làm gì có chó! Mà ngày nào bà tớ cũng lau dọn.'),
        say('lan', 'Who is the writer?', 'Ai là người viết nhỉ?'),
      ] },
    ],
    idle: [nar('Tấm bảng nhận xét của tiệm. Toàn lời khen, trừ tấm thiệp vàng ở giữa.')],
  };
  T.rv_lan = {
    room: 'rv_street', x: 11.2, y: 2.6, npc: 'lan', label: 'Lan',
    idle: [say('lan', 'Grandma’s bread is hot and soft every morning!', 'Sáng nào bánh mì của bà tớ cũng nóng và mềm!')],
  };
  T.rv_tam = {
    room: 'rv_street', x: 13.4, y: 3.6, npc: 'ongtam', label: 'Ông Tâm',
    beats: [
      { id: 'rv_tam_talk', when: ['clue:rv_card'], steps: [
        nar('Ông Tâm ngồi bên bàn trà của cô Kim, tay cầm ổ bánh mì, mặt cau có như mọi ngày.'),
        say('ongtam', 'Hmph! This bread is too hot. I must wait five minutes!', 'Hừ! Bánh mì này nóng quá. Tôi phải đợi năm phút!'),
        nar('Lan thì thầm: ông Tâm khó tính nhất phố, ngày nào cũng chê. Có khi nào là ông ấy?'),
        say('me', 'Do you come to the bakery every morning, Mr. Tam?', 'Ông có đến tiệm bánh mỗi sáng không ạ?'),
        say('ongtam', 'Yes, I do. I buy two loaves of bread every morning. Too hot, always too hot!', 'Có. Sáng nào tôi cũng mua hai ổ bánh mì. Nóng quá, lúc nào cũng nóng quá!'),
        say('ongtam', 'But on Mondays I am sad. The bakery is closed. No bread for me!', 'Nhưng thứ Hai nào tôi cũng buồn. Tiệm bánh đóng cửa. Chẳng có bánh cho tôi!'),
        vocab('closed'),
        ['stmt', 'tam_monday'],
        mcq('rv_monday', 'Nghe ông Tâm nói. Vì sao thứ Hai nào ông cũng buồn?', [
          ['Vì thứ Hai tiệm bánh đóng cửa.', 1],
          ['Vì thứ Hai bánh mì nguội.', 'Ông không nói bánh nguội. “The bakery is closed” là tiệm bánh đóng cửa.'],
          ['Vì thứ Hai ông phải đi làm.', 'Ông không nói gì về đi làm. Ông buồn vì “the bakery is closed”: tiệm bánh đóng cửa.'],
        ], { listen: 'On Mondays I am sad. The bakery is closed.', speaker: 'ongtam', words: ['closed'] }),
      ] },
    ],
    idle: [say('ongtam', 'Too hot! Always too hot!', 'Nóng quá! Lúc nào cũng nóng quá!')],
  };
  T.rv_kim = {
    room: 'rv_street', x: 17.4, y: 2.4, npc: 'cokim', label: 'Cô Kim',
    beats: [
      { id: 'rv_kim_talk', when: ['clue:rv_card'], steps: [
        say('cokim', 'Hello, detective! I am Kim. My tea shop is near the bakery, next to the bookshop.', 'Chào cháu, thám tử! Cô là Kim. Quán trà của cô ở gần tiệm bánh, ngay cạnh hiệu sách.'),
        nar('Lan khẽ nói: quán trà của cô Kim cũng có bán bánh. Liệu cô có muốn khách của tiệm bánh sang quán mình không?'),
        say('cokim', 'My customers love tea with Grandma Hanh’s cakes. I buy a lot of cakes from her.', 'Khách của cô thích uống trà với bánh của bà Hạnh lắm. Cô mua rất nhiều bánh của bà.'),
        fill('rv_how_many', 'How ___ cakes do you buy for your customers every morning?', ['many'], ['many', 'much', 'a'],
          '“cakes” đếm được (một cái bánh, hai cái bánh…) nên hỏi “How many”. “How much” dùng cho thứ không đếm được như bread (bánh mì nói chung), tea (trà), dust (bụi). Còn “a” chỉ đi với MỘT thứ, không bao giờ đứng sau “How”.', { words: ['customer'] }),
        say('cokim', 'Thirty cakes, every morning! I never buy cakes from other shops.', 'Ba mươi cái, sáng nào cũng vậy! Cô không bao giờ mua bánh ở tiệm khác.'),
        say('cokim', 'That young man sits on the bench every day. He looks at the shops and writes in a notebook.', 'Anh thanh niên ấy ngày nào cũng ngồi ở ghế dài, nhìn các cửa hàng rồi viết vào một cuốn sổ.'),
        ['stmt', 'kim_bench'],
      ] },
    ],
    idle: [say('cokim', 'Tea and cakes: a nice afternoon!', 'Trà và bánh: một buổi chiều thật dễ chịu!')],
  };
  T.rv_sang = {
    room: 'rv_street', x: 11.6, y: 6.8, npc: 'sang', label: 'Anh đội mũ đen',
    beats: [
      { id: 'rv_sang_talk', when: ['clue:rv_card'], steps: [
        say('sang', 'What? I am busy. I am drawing the old shops.', 'Gì thế? Anh đang bận. Anh đang vẽ mấy cửa hàng cũ.'),
        say('me', 'What is your name?', 'Anh tên là gì ạ?'),
        say('sang', 'I am Sang. I am a student.', 'Anh là Sang. Anh là sinh viên.'),
        order('rv_ask_sang', 'Hỏi anh Sang: “Anh có mua bánh mì ở tiệm này không?”', 'Do you buy bread at this bakery?'),
        say('sang', 'No. I never go into that bakery. I don’t like bread.', 'Không. Anh chẳng bao giờ vào tiệm đó. Anh không thích bánh mì.'),
        ['stmt', 'sang_never'],
        nar('Anh Sang vội gập cuốn sổ lại, kẹp chặt dưới tay. Trong sổ thò ra một góc giấy màu vàng…'),
      ] },
    ],
    // "Đưa ra…": the yellow card, once he says he never goes into the bakery. Muop does the rest.
    show: {
      rv_card: { when: ['stmt:sang_never'], steps: [
        nar('Bạn giơ tấm thiệp vàng ra trước mặt anh Sang. Mặt anh đỏ bừng. Anh ôm chặt cuốn sổ vào người.'),
        say('sang', 'That card? I don’t know it. Go away, please!', 'Tấm thiệp đó á? Anh không biết. Em đi chỗ khác đi!'),
        nar('Đúng lúc ấy, mèo Mướp nhảy phốc lên ghế dài, nằm ườn ngay trên cuốn sổ của anh Sang. Cuốn sổ tuột khỏi tay anh, mấy tấm thiệp vàng rơi lả tả xuống vỉa hè.'),
        say('sang', 'Hey! Go away, cat!', 'Này! Đi ra, con mèo kia!'),
        say('muop', 'Meow!', 'Meo!'),
        nar('Bạn nhặt các tấm thiệp lên. Cuốn sổ nằm mở trên vỉa hè, ở một trang viết dở.'),
        say('sang', 'My notebook! Please give it to me!', 'Cuốn sổ của anh! Đưa nó cho anh đi mà!'),
        think('rv_note_q', 'Nhìn trang sổ của anh Sang. Câu nào đúng?', [
          ['There is a list of the old shops in Bach Dang Street.', 1],
          ['There is a drawing of the old shops.', 'Anh Sang nói anh đang vẽ các cửa hàng cũ, nhưng trong sổ chẳng có bức vẽ nào. Chỉ có lời chê viết nháp và một danh sách các cửa hàng.'],
          ['There are many photos of cakes.', 'Trong sổ không có ảnh bánh nào. Có một danh sách các cửa hàng cũ trên phố Bạch Đằng.'],
        ], { art: 'rv_note' }),
        ['clue', 'rv_note'],
      ] },
      '*': [say('sang', 'What is that? I am busy. Go away, please.', 'Cái gì thế? Anh đang bận. Em đi chỗ khác đi.')],
    },
    idle: [say('sang', 'I am busy. Go away, please.', 'Anh đang bận. Em đi chỗ khác đi.')],
  };

  // Inside the bakery
  T.rv_hanh = {
    room: 'rv_shop', x: 12.2, y: 2.5, npc: 'hanh', label: 'Bà Hạnh',
    beats: [
      { id: 'rv_hanh_talk', when: ['clue:rv_card'], steps: [
        say('hanh', 'Oh, detective! Dust and flies in my shop? Never! I clean the tables every hour.', 'Ôi, thám tử! Bụi với ruồi trong tiệm của bà á? Không bao giờ! Cứ mỗi tiếng bà lại lau bàn một lần.'),
        vocab('clean'),
        say('hanh', 'And pets mustn’t come into my shop. No dogs, no cats. Not even Muop!', 'Còn thú cưng thì không được vào tiệm của bà. Chó không, mèo không. Kể cả Mướp cũng không!'),
        vocab('pet'),
        ['lesson', 'rv_count'],
      ] },
    ],
    idle: [say('hanh', 'Have some bread, detective. It is hot!', 'Ăn bánh đi cháu. Bánh còn nóng đấy!')],
  };
  T.rv_rules = {
    room: 'rv_shop', x: 15.6, y: 0.55, prop: 'review_rules', w: 2.2, h: 0.8, flat: true, label: 'Bảng nội quy',
    beats: [
      { id: 'rv_rules_look', when: ['clue:rv_card'], steps: [
        nar('Trên tường có một tấm bảng gỗ, chữ viết tay rất nắn nót của bà Hạnh.'),
        read('rv_rules_read', 'rv_rules', [
          q('rv_rules1', 'When is the bakery closed?', [
            ['on Mondays', 1],
            ['on Sundays', 'Chủ nhật tiệm vẫn mở: “Tuesday to Sunday”. Ngày nghỉ là “Monday”: thứ Hai.'],
            ['on Saturdays', 'Thứ Bảy tiệm vẫn mở: “Tuesday to Sunday”. Ngày nghỉ là “Monday”: thứ Hai.'],
          ]),
          q('rv_rules2', 'What mustn’t you do in the shop?', [
            ['bring pets', 1],
            ['wash your hands', 'Rửa tay là việc PHẢI làm: “You must wash your hands”. Câu hỏi hỏi việc KHÔNG ĐƯỢC làm (mustn’t).'],
            ['buy cakes', 'Vào tiệm bánh thì ai cũng được mua bánh! Việc không được làm là “bring pets”: mang thú cưng vào.'],
          ]),
        ], { words: ['rule', 'pet', 'closed'] }),
        ['clue', 'rv_sign'],
        vocab('rule'),
        think('rv_lie', 'Đặt tấm thiệp vàng cạnh bảng nội quy. Câu nào đúng?', [
          ['The card is not true: the bakery is closed on Mondays.', 1],
          ['The card is true: the bakery is open on Mondays.', 'Bảng nội quy ghi “Closed on Mondays”: thứ Hai tiệm đóng cửa. Không ai mua bánh ở đây vào sáng thứ Hai được.'],
          ['The card is true: the cakes are cold on Mondays.', 'Bảng nội quy không nói gì về bánh nguội. Nó ghi thứ Hai tiệm đóng cửa, mà tấm thiệp lại kể sáng thứ Hai nào cũng mua bánh ở đây.'],
        ], { words: ['review', 'closed'] }),
        think('rv_q_dog', 'Còn câu nào trên tấm thiệp vàng trái với bảng nội quy?', [
          ['There is a big dog next to the bread!', 1],
          ['There is a lot of dust on the tables.', 'Bảng nội quy không nói gì về bụi: bụi thì phải tự nhìn bàn ghế. Nội quy ghi “You mustn’t bring pets into the shop”, nên không thể có con chó to cạnh chỗ bánh mì.'],
          ['The cakes are cold and the bread is old.', 'Nội quy không nói gì về bánh. Nó ghi không được mang thú cưng vào tiệm, nên không thể có con chó to cạnh chỗ bánh mì.'],
        ], { words: ['pet', 'rule'] }),
      ] },
    ],
    idle: [nar('Bảng nội quy: thứ Hai nghỉ; phải rửa tay; không được mang thú cưng vào; không được sờ vào bánh.')],
  };
  T.rv_till = {
    room: 'rv_shop', x: 16.6, y: 2.6, prop: 'review_till', w: 2.2, h: 1, label: 'Quầy thu ngân',
    beats: [
      { id: 'rv_book_look', steps: [
        nar('Trên quầy thu ngân, cạnh cái máy tính tiền cũ, có một cuốn sổ đang mở. Trên bìa ghi: REGULAR CUSTOMERS.'),
        ['doc', 'rv_book'],
        ['clue', 'rv_book'],
      ] },
    ],
    idle: [nar('Quầy thu ngân có cái máy tính tiền cũ kêu “keng” mỗi lần mở. Cuốn sổ khách quen nằm bên cạnh.')],
  };
  T.rv_table = {
    room: 'rv_shop', x: 6, y: 5, prop: 'review_cafetable', w: 2.2, h: 1, label: 'Bàn ghế của khách',
    beats: [
      { id: 'rv_table_look', when: ['clue:rv_card'], steps: [
        nar('Bạn cúi xuống nhìn kỹ mặt bàn, gầm bàn, rồi ngó lên tủ kính. Bàn sạch bóng. Không một hạt bụi. Không một con ruồi.'),
        write('rv_w_flies', 'Ghi vào sổ tay. Viết câu: “Trong tiệm không có con ruồi nào.”', 'There are no flies in the shop.', [
          '{|Grandma, }There are no flies {in the shop|in the bakery|in your shop|in this shop|in this bakery|here}{| now}{|, Grandma}.',
          '{|Grandma, }There aren’t {any |}flies {in the shop|in the bakery|in your shop|in this shop|in this bakery|here}{| now}{|, Grandma}.',
          '{|Grandma, }There is no fly {in the shop|in the bakery|in your shop|in this shop|in this bakery|here}{|, Grandma}.',
          '{The shop|The bakery|Your shop|This shop} has no flies{|, Grandma}.',
        ], { words: ['fly', 'clean'] }),
        say('hanh', 'You see? My shop is clean!', 'Cháu thấy chưa? Tiệm của bà sạch sẽ mà!'),
      ] },
    ],
    idle: [nar('Bàn ghế của khách, sạch bóng. Bà Hạnh lau mỗi tiếng một lần.')],
  };

  // ---- the one chapter -----------------------------------------------------------------------------
  // From level 1 the top bar shows the question (q, qVi); the goals stay hidden conditions that end the chapter.
  // hints2 = the three rungs of "Hỏi bà Hạnh" for each goal (a place, two cards, one piece).
  C.chapters = [
    {
      title: 'The Yellow Card', titleVi: 'Tấm thiệp vàng',
      q: 'Who writes the yellow card? Is the review true?',
      qVi: 'Ai đã viết tấm thiệp vàng? Lời chê trên đó có đúng không?',
      recap: 'Chiều thứ Ba, trên tấm bảng nhận xét trước tiệm bánh nhà Lan có một tấm thiệp vàng chê bai: bánh cũ, nhiều bụi, nhiều ruồi, có cả chó. Lan và bà Hạnh rất buồn. Ai đã viết nó?',
      goals: [
        { text: 'Đọc tấm thiệp vàng trên bảng nhận xét', done: ['clue:rv_card'],
          hints: ['Tấm bảng nhận xét treo trên tường tiệm bánh, bên phải cửa ra vào.', 'Bấm vào tấm bảng gỗ đầy thiệp ở tường trên, ngay bên phải cánh cửa tiệm bánh (bên trái Lan).'],
          hints2: [{ where: 'Ngoài vỉa hè, cạnh cửa tiệm có một thứ Lan muốn cháu đọc.' }, { reveal: 'Tấm thiệp vàng ghim giữa tấm bảng nhận xét, bên phải cửa tiệm.' }] },
        { text: 'Hỏi chuyện ông Tâm, cô Kim và anh đội mũ đen ngoài vỉa hè', done: ['beat:rv_tam_talk', 'beat:rv_kim_talk', 'beat:rv_sang_talk'],
          hints: ['Ông Tâm và cô Kim ở chỗ quán trà bên phải. Anh đội mũ đen ở gần ghế dài phía dưới.', 'Bấm vào ông Tâm (đứng bên trái bàn trà), cô Kim (đứng trước quán trà, bên phải), rồi anh đội mũ đen (đứng bên trái ghế dài ở phía dưới).'],
          hints2: [{ where: 'Ngoài vỉa hè còn mấy người cháu chưa hỏi chuyện.' }, { reveal: 'Hỏi ông Tâm ở bàn trà, cô Kim trước quán trà, và anh đội mũ đen gần ghế dài.' }] },
        { text: 'Vào tiệm: hỏi bà Hạnh, đọc nội quy, xem sổ khách quen và bàn ghế của khách', done: ['beat:rv_hanh_talk', 'clue:rv_sign', 'clue:rv_book', 'beat:rv_table_look'],
          hints: ['Cửa vào tiệm bánh là cửa ghi “Bakery” ở tường trên của vỉa hè. Trong tiệm có bà Hạnh, bảng nội quy, quầy thu ngân và bàn ghế của khách.', 'Trong tiệm: bấm vào bà Hạnh (bên phải tủ kính bánh), tấm bảng nội quy trên tường bên phải, quầy thu ngân ngay dưới nó, và cái bàn có ghế ở bên trái.'],
          hints2: [{ where: 'Trong tiệm của bà còn vài chỗ cháu chưa xem kỹ: bức tường, quầy thu ngân và bàn ghế của khách.' }, { compare: ['rv_card', 'rv_sign'] }, { reveal: 'Đọc bảng nội quy trên tường bên phải, xem sổ khách quen trên quầy thu ngân, và nhìn kỹ cái bàn có ghế.' }] },
        { text: 'Đưa tấm thiệp vàng cho anh đội mũ đen xem', done: ['clue:rv_note'],
          hints: ['Anh đội mũ đen nói chẳng bao giờ vào tiệm, mà trong sổ của anh thò ra một góc giấy vàng. Đưa tấm thiệp vàng cho anh ấy xem.', 'Ra vỉa hè, đứng cạnh anh đội mũ đen (bên trái ghế dài), bấm “📤 Đưa ra…” (phím F) rồi chọn tấm thiệp vàng.'],
          hints2: [{ where: 'Người ngồi ở ghế dài ngoài vỉa hè vẫn còn giấu một thứ.' }, { compare: ['rv_card', 'sang_never'] }, { reveal: 'Đưa tấm thiệp vàng cho anh đội mũ đen xem.' }] },
      ],
      end: [
        nar('Mọi người tụ lại trước cửa tiệm: bà Hạnh, Lan, ông Tâm, cô Kim. Anh Sang đứng cạnh, cúi gằm mặt, tay vẫn ôm cuốn sổ.'),
        say('lan', 'Detective, who is the writer of this bad review?', 'Thám tử ơi, ai là người viết lời chê này?'),
        // Accuse v2: the writer and two cards of different kinds. His notebook ties the card to him (object); the
        // rules or the book of regular customers show the writer does not know the shop (time). The yellow card
        // itself is true but proves nothing about who wrote it, so it is "weak".
        ['ch', { id: 'rv_who', type: 'accuse', q: 'Ai đã viết tấm thiệp vàng chê tiệm bánh? Thẻ nào chứng minh?',
          who: ['ongtam', 'cokim', 'sang'], culprit: 'sang', whoQ: '1. Ai đã viết lời chê bịa đặt?',
          evid: ['rv_card', 'rv_sign', 'rv_book', 'rv_note'],
          groups: { time: ['rv_sign', 'rv_book'], object: ['rv_card', 'rv_note'] },
          ev: ['rv_note', 'rv_sign', 'rv_book'], weak: ['rv_card'], need: 2,
          excludes: { rv_book: ['ongtam', 'cokim'] },
          whyWho: {
            ongtam: ['Look at the book of regular customers.', 'Xem lại sổ khách quen của bà đi.'],
            cokim: ['When does Mrs. Kim buy her cakes?', 'Cô Kim mua bánh vào lúc nào?'],
          },
          why: 'Đúng rồi! Trong sổ của anh Sang có những tấm thiệp vàng giống hệt tấm trên bảng, một trang nháp đúng những lời chê ấy, và danh sách các cửa hàng cũ trên phố Bạch Đằng. Anh Sang chưa bao giờ vào tiệm, nên anh không biết thứ Hai tiệm đóng cửa, cũng không biết thú cưng không được vào tiệm. Còn ông Tâm và cô Kim sáng nào cũng mua bánh, nên họ biết rõ điều đó.' }],
        say('sang', 'Yes… it is my card. I am sorry.', 'Vâng… tấm thiệp là của anh. Anh xin lỗi.'),
        say('sang', 'A man gives me money for every bad review. He wants bad reviews of the old shops in Bach Dang Street.', 'Có một người đàn ông trả tiền cho anh, cứ mỗi lời chê là một lần trả. Ông ta muốn có thật nhiều lời chê các cửa hàng cũ trên phố Bạch Đằng.'),
        say('me', 'Who is he?', 'Ông ta là ai?'),
        say('sang', 'I don’t know his name. He always wears a big helmet. I never see his face.', 'Anh không biết tên. Ông ta lúc nào cũng đội một cái mũ bảo hiểm to. Anh chưa bao giờ thấy mặt.'),
        nar('Bà Hạnh lặng im một lúc. Rồi bà vào tiệm, lấy ra một ổ bánh mì nóng hổi, đưa cho anh Sang.'),
        say('hanh', 'Here, Sang. Eat it. Then write a true review.', 'Đây, Sang. Ăn đi. Rồi viết một lời nhận xét thật lòng.'),
        say('sang', 'Mmm! The bread is hot and soft. It is very good!', 'Ừm! Bánh mì nóng và mềm. Ngon quá!'),
        write('rv_w_true', 'Giúp anh Sang viết tấm thiệp mới. Viết câu: “Bánh mì nóng và mềm.”', 'The bread is hot and soft.', [
          '{|The |This |Your |Grandma Hanh’s |Hanh’s }bread{ is|’s} {hot and soft|soft and hot}{| here}{|, Grandma}.',
        ], { words: ['review'] }),
        say('ongtam', 'Hmph. Too hot! You must wait five minutes!', 'Hừ. Nóng quá! Cậu phải đợi năm phút chứ!'),
        say('cokim', 'Mr. Tam! You eat two loaves every morning!', 'Ông Tâm! Sáng nào ông cũng ăn hai ổ còn gì!'),
        nar('Cả phố cười ồ. Anh Sang gỡ tấm thiệp vàng xuống, ghim lên một tấm thiệp mới: “The bread is hot and soft. The shop is very clean. You must come here!”'),
        say('lan', 'Thank you, detective! Look, Grandma is happy now.', 'Cảm ơn cậu, thám tử! Nhìn kìa, bà tớ vui rồi.'),
        nar('Nhưng người đàn ông đội mũ bảo hiểm là ai, và vì sao ông ta muốn các cửa hàng cũ trên phố Bạch Đằng mất khách? Bạn ghim chuyện này lên Bảng điều tra ở nhà.'),
        ['finish'],
      ],
    },
  ];
})();
