// Side story "Thu Ha's Headlines" — the story: who stands where, what they say, the challenges, one chapter.
// Only the present simple (Global Success 6, Units 1–2). Nobody is hurt; the "culprit" of the mess is Muop the cat.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.headline;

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

  // No opening film: a side story starts with a smile, not with a crime.
  C.intro = [
    nar('Sáng thứ Bảy. Bạn đến thư viện thành phố để trả sách. Trong phòng đọc yên tĩnh đến mức nghe rõ cả tiếng lật trang.'),
    say('hoa', 'Good morning, detective. Shh! This is a library. People read here.', 'Chào cháu, thám tử. Suỵt! Đây là thư viện. Mọi người đọc sách ở đây.'),
    vocab('library'),
    nar('Cạnh cái bàn giữa phòng, chị Thu Hà đứng trước một đống giấy nháp, hai tay ôm đầu. Vừa thấy bạn, chị vẫy rối rít.'),
    say('thuha', 'Detective! Over here! Please help me!', 'Thám tử! Đằng này! Giúp chị với!'),
    say('hoa', 'Shh, Thu Ha!', 'Suỵt, Thu Hà!'),
    say('thuha', 'Sorry, Mrs. Hoa…', 'Em xin lỗi cô Hoa…'),
    ['flag', 'hl_intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};

  T.hl_thuha = {
    room: 'hl_library', x: 12.4, y: 5, npc: 'thuha', label: 'Chị Thu Hà',
    beats: [
      { id: 'hl_help', when: ['ch=1'], steps: [
        say('thuha', 'I am a reporter. I write for the Bach Dang Street News.', 'Chị là phóng viên. Chị viết cho Báo Phố Bạch Đằng.'),
        vocab('reporter', 'newspaper'),
        nar('Chị Thu Hà thì thầm kể: hôm qua chị ngồi viết bài ở tiệm bánh nhà Lan. Chị vừa quay đi lấy cốc trà thì mèo Mướp nhảy lên bàn, dẫm qua tập giấy nháp rồi nằm ườn trên bàn phím ngủ một giấc ngon lành. Thế là các tiêu đề nhảy lung tung hết cả.'),
        say('thuha', 'Muop loves my laptop. Look at my headlines now!', 'Mướp mê cái máy tính của chị lắm. Em xem các tiêu đề của chị bây giờ này!'),
        vocab('headline'),
        say('thuha', 'The newspaper has an English page and a Vietnamese page. This is the big headline.', 'Tờ báo có một trang tiếng Anh và một trang tiếng Việt. Đây là tiêu đề lớn.'),
        mcq('hl_title', 'Tiêu đề lớn: “THE OLD SHOPS OF BACH DANG STREET”. Dịch sang tiếng Việt thế nào cho đúng?', [
          ['Những cửa hàng cũ trên phố Bạch Đằng', 1],
          ['Những cửa hàng mới trên phố Bạch Đằng', '“old” là cũ. Mới là “new”.'],
          ['Những ngôi nhà cũ trên phố Bạch Đằng', '“shops” là các cửa hàng. Ngôi nhà là “houses”.'],
        ], { words: ['headline'] }),
        say('thuha', 'Good! Now this one. Look, Muop’s footprints are on it!', 'Giỏi! Giờ đến câu này. Nhìn xem, dấu chân của Mướp in cả lên đây này!'),
        nar('Trên tờ nháp, các chữ bị xáo tung: “shops street six There old our are in”.'),
        order('hl_six', 'Xếp lại tiêu đề cho đúng: “Phố mình có sáu cửa hàng cũ.”', 'There are six old shops in our street.', { also: ['In our street there are six old shops.'], words: ['headline'] }),
        say('thuha', 'This headline is about the trees. Something is wrong with it.', 'Tiêu đề này nói về mấy cái cây. Có chỗ nào đó sai sai.'),
        ['lesson', 'hl_rev'],
        fill('hl_there', 'There ___ two big trees in front of the shops.', ['are'], ['are', 'is', 'am'], '“two big trees” (hai cây to) là số nhiều nên dùng “There are”. Mướp gõ thành “There is”: sai mất rồi!'),
        say('thuha', 'Now listen to this headline. Can you say it in Vietnamese?', 'Giờ em nghe tiêu đề này nhé. Em nói được bằng tiếng Việt không?'),
        mcq('hl_bakery', 'Nghe chị Thu Hà đọc. Tiêu đề này nghĩa là gì?', [
          ['Tiệm bánh của bà Hạnh mở cửa lúc sáu giờ sáng, từ thứ Ba đến Chủ nhật.', 1],
          ['Tiệm bánh của bà Hạnh mở cửa lúc sáu giờ sáng, ngày nào cũng mở.', '“from Tuesday to Sunday” là từ thứ Ba đến Chủ nhật. Thứ Hai tiệm nghỉ, nên không phải ngày nào cũng mở.'],
          ['Tiệm bánh của bà Hạnh đóng cửa lúc sáu giờ, từ thứ Ba đến Chủ nhật.', '“opens” là mở cửa. Đóng cửa là “closes”.'],
          ['Bà Hạnh ăn sáng ở tiệm bánh lúc sáu giờ.', 'Tiêu đề không nói về bữa sáng. “Grandma Hanh’s bakery” là tiệm bánh CỦA bà Hạnh, “opens at six” là mở cửa lúc sáu giờ.'],
        ], { listen: 'Grandma Hanh’s bakery opens at six, from Tuesday to Sunday.', speaker: 'thuha', words: ['headline'] }),
        say('thuha', 'Great! This page is OK now.', 'Tuyệt! Trang này ổn rồi.'),
        ['clue', 'hl_draft'],
        say('thuha', 'There is one more page on my table. It has my photo of the old shops.', 'Trên bàn chị còn một trang nữa. Trang đó có bức ảnh các cửa hàng cũ chị chụp.'),
        vocab('photo'),
      ] },
    ],
    idle: [say('thuha', 'Shh… Mrs. Hoa hears everything in this library!', 'Suỵt… Cô Hoa nghe thấy hết mọi thứ trong thư viện này đấy!')],
  };

  T.hl_desk = {
    room: 'hl_library', x: 10, y: 5, prop: 'headline_desk', w: 3, h: 1.2, label: 'Bàn làm việc của chị Thu Hà',
    beats: [
      { id: 'hl_photo_look', when: ['beat:hl_help'], steps: [
        nar('Trên bàn, cạnh cái máy tính và cây bút mực xanh của chị Thu Hà, là trang nháp thứ hai. Giữa trang là một bức ảnh chụp dãy cửa hàng cũ.'),
        say('thuha', 'This headline is about the bookshop. One word is wrong. Look at the photo.', 'Tiêu đề này nói về hiệu sách. Có một chữ bị sai. Em nhìn ảnh nhé.'),
        mcq('hl_between', 'Trang nháp viết: “The bookshop is under the bakery and the tea shop.” Nhìn ảnh. Phải sửa “under” thành chữ nào?', [
          ['between', 1],
          ['in front of', '“in front of” là ở phía trước. Hiệu sách không đứng trước hai cửa hàng kia: nó ở GIỮA tiệm bánh và tiệm trà.'],
          ['on', '“on” là ở trên. Trong ảnh, hiệu sách nằm giữa tiệm bánh và tiệm trà: “between”.'],
        ], { art: 'hl_photo', words: ['photo'] }),
        nar('Bạn nhìn kỹ bức ảnh thêm lần nữa. Ở góc dưới bên phải có một hình vẽ nhỏ xíu bằng mực xanh: một con hạc giấy!'),
        vocab('corner', 'drawing'),
        say('me', 'Look! There is a small drawing in the corner. It is a paper crane!', 'Nhìn này! Có một hình vẽ nhỏ ở góc ảnh. Là một con hạc giấy!'),
        write('hl_w_crane', 'Ghi vào sổ tay. Viết câu: “Có một con hạc giấy nhỏ ở góc bức ảnh.”', 'There is a small paper crane in the corner of the photo.', [
          'There{ is|’s} a {|small |little }{|paper }crane in the corner of the {photo|picture}.',
          'There{ is|’s} a {|small |little }{|paper }crane in the {photo|picture}’s corner.',
          'A {|small |little }{|paper }crane is in the corner of the {photo|picture}.',
          'There{ is|’s} a {|small |little }drawing of a {|paper }crane in the corner of the {photo|picture}.',
          'In the corner of the {photo|picture}, there{ is|’s} a {|small |little }{|paper }crane.',
          'There{ is|’s} a {|small |little }{|paper }crane in the {photo|picture}, in the corner.',
        ], { words: ['corner', 'photo'] }),
        ['clue', 'hl_photo'],
        say('thuha', 'A crane? Oh! It is not my drawing. I never draw on my photos!', 'Hạc giấy á? Ơ! Không phải chị vẽ đâu. Chị không bao giờ vẽ lên ảnh của mình!'),
        mcq('hl_never', 'Chị Thu Hà nói: “I never draw on my photos.” Nghĩa là gì?', [
          ['Chị không bao giờ vẽ lên ảnh của mình.', 1],
          ['Chị luôn vẽ lên ảnh của mình.', '“luôn luôn” là “always”. “never” là không bao giờ.'],
          ['Chị không bao giờ chụp ảnh cửa hàng.', '“draw” là vẽ, không phải chụp ảnh. Chị nói chị không bao giờ VẼ lên ảnh.'],
        ], { words: ['photo'] }),
        nar('Bạn để ý: cây bút trên bàn của chị Thu Hà là bút mực xanh, giống hệt màu nét vẽ con hạc.'),
        say('me', 'Your pen is blue. The drawing is blue too.', 'Bút của chị màu xanh. Hình vẽ cũng màu xanh.'),
        say('thuha', 'Yes, but a lot of people have blue pens, detective!', 'Ừ, nhưng rất nhiều người có bút xanh mà, thám tử!'),
        say('thuha', 'Ask Mrs. Hoa. She knows everybody in this library.', 'Em hỏi cô Hoa xem. Cô biết hết mọi người trong thư viện này.'),
      ] },
    ],
    idle: [nar('Bàn làm việc của chị Thu Hà: một cái máy tính, một cây bút mực xanh và rất nhiều giấy nháp.')],
  };

  T.hl_hoa = {
    room: 'hl_library', x: 3.5, y: 3.6, npc: 'hoa', label: 'Cô Hoa',
    beats: [
      { id: 'hl_hoa_bag', when: ['clue:hl_photo'], steps: [
        say('me', 'Mrs. Hoa, is Thu Ha always at her table on Saturday mornings?', 'Cô Hoa ơi, sáng thứ Bảy chị Thu Hà có ngồi ở bàn suốt không ạ?'),
        say('hoa', 'No, she isn’t. She often looks for old books at the back. Her bag and her papers are on the table.', 'Không đâu. Chị ấy hay ra phía sau tìm sách cũ, còn cặp với giấy tờ thì để lại trên bàn.'),
        say('hoa', 'And there are a lot of people here on Saturdays. Students, old people, children…', 'Mà thứ Bảy thì ở đây đông người lắm. Học sinh, các cụ, trẻ con…'),
        order('hl_many', 'Xếp thành câu: “Thứ Bảy nào cũng có nhiều người đến thư viện.”', 'Many people come to the library on Saturdays.', { also: ['On Saturdays many people come to the library.'], words: ['library'] }),
        nar('Vậy thì ai cũng có thể vẽ lên trang nháp lúc chị Thu Hà đi tìm sách. Hoặc… chính chị Thu Hà? Bạn ghi hết vào sổ tay.'),
      ] },
    ],
    idle: [say('hoa', 'Shh! There are a lot of good books here. Read one!', 'Suỵt! Ở đây có rất nhiều sách hay. Cháu đọc một cuốn đi!')],
  };

  // ---- the one chapter -----------------------------------------------------------------------------
  C.chapters = [
    {
      title: 'Muop’s Headlines', titleVi: 'Những tiêu đề của Mướp',
      recap: 'Sáng thứ Bảy ở thư viện thành phố. Chị Thu Hà đang viết số Báo Phố Bạch Đằng mới, nhưng mèo Mướp nằm lên bàn phím làm các tiêu đề rối tung. Chị nhờ bạn sửa giúp.',
      goals: [
        { text: 'Giúp chị Thu Hà sửa các tiêu đề bị Mướp làm rối', done: ['beat:hl_help'],
          hints: ['Chị Thu Hà đứng cạnh cái bàn đầy giấy nháp ở giữa phòng.', 'Bấm vào chị Thu Hà, người cầm máy ảnh đứng bên phải cái bàn có máy tính.'] },
        { text: 'Xem trang nháp thứ hai, trang có bức ảnh', done: ['clue:hl_photo'],
          hints: ['Chị Thu Hà nói trang nháp thứ hai ở trên bàn làm việc của chị.', 'Bấm vào cái bàn có máy tính và giấy nháp ở giữa phòng, ngay bên trái chị Thu Hà.'] },
        { text: 'Hỏi cô Hoa xem chị Thu Hà có ngồi ở bàn suốt không', done: ['beat:hl_hoa_bag'],
          hints: ['Cô Hoa là cô thủ thư. Cô đứng ở quầy thư viện.', 'Bấm vào cô Hoa, người đeo kính đứng trước cái quầy có máy tính ở góc trên bên trái.'] },
      ],
      end: [
        nar('Bạn quay lại bàn của chị Thu Hà. Chị đã sửa xong mọi tiêu đề và in lại trang báo.'),
        say('thuha', 'My page is ready! Read it, detective. Is it OK now?', 'Trang báo của chị xong rồi! Em đọc thử đi, thám tử. Giờ ổn chưa?'),
        read('hl_page', 'hl_page', [
          q('hl_page1', 'Where is the old clock?', [
            ['on the wall of the tea shop', 1],
            ['in the bookshop', 'Bài báo viết “on the wall of the tea shop”: ở trên tường của tiệm trà.'],
            ['under the big trees', '“under” là ở dưới. Bài báo viết chiếc đồng hồ ở “on the wall of the tea shop”.'],
          ]),
          q('hl_page2', 'What does Quach Phat Company want?', [
            ['It wants to buy the street.', 1],
            ['It wants to save the old shops.', 'Cứu các cửa hàng cũ không phải là điều công ty muốn. Bài báo viết công ty muốn MUA cả con phố: “wants to buy the street”.'],
            ['It wants a new library.', 'Bài báo không nói gì về thư viện mới. Công ty muốn “buy the street”: mua cả con phố.'],
          ]),
        ]),
        say('thuha', 'Thank you, detective! You are a great helper!', 'Cảm ơn em, thám tử! Em giúp chị nhiều lắm!'),
        say('hoa', 'Shh!', 'Suỵt!'),
        say('thuha', 'Sorry, Mrs. Hoa… Thank you, detective.', 'Em xin lỗi cô Hoa… Cảm ơn em nhé, thám tử.'),
        nar('Chị Thu Hà gấp trang nháp có con hạc vẽ ở góc, cất vội vào cặp. Chị nói không phải chị vẽ. Thật không nhỉ? Bạn ghim chuyện này lên Bảng điều tra ở nhà. Còn Mướp thì chắc giờ này đang ngủ trên một cái bàn phím khác…'),
        ['finish'],
      ],
    },
  ];
})();
