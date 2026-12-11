// Case "The Red Pencil Case" — the story: who stands where, what they say, the challenges, the two chapters.
// Only the present simple is used (Global Success 6, Unit 1).
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.pencil;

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
  // The film before the case (js/core/opening.js): break time, and somebody takes the red pencil case.
  C.opening = {
    room: 'class6a', when: ['Monday, 9:15 am', 'Thứ Hai, 9 giờ 15 sáng'], light: 0,
    cast: {
      lan: { x: 4.5, y: 5.4, dir: 'up' }, nam: { x: 12, y: 5.5, dir: 'up' },
      culprit: { x: 16.2, y: 5.6, dir: 'left', hidden: true },
    },
    items: { box: { prop: 'redcase', x: 6.2, y: 4.75, w: 0.6, h: 0.3, lift: 0.5 } },
    steps: [
      ['sfx', 'chapter'],
      ['line', 'It is break time!', 'Đến giờ ra chơi rồi!'],
      ['together',
        ['walk', 'lan', [[3.5, 6.2], [3.5, 8.5]]],
        ['walk', 'nam', [[11, 5.6], [4.2, 5.6], [3.5, 6.4], [3.5, 8.5]]]],
      ['hide', 'lan'], ['hide', 'nam'],
      ['line', 'The classroom is quiet now.', 'Lớp học vắng tanh.'],
      ['show', 'culprit'], ['sfx', 'tense'],
      ['line', 'But somebody is here…', 'Nhưng vẫn còn có người ở đây…'],
      ['walk', 'culprit', [[8, 5.6], [6.4, 5.5]], 2.8],
      ['face', 'culprit', 'up'],
      ['wait', 0.6],
      ['take', 'culprit', 'box'], ['sfx', 'click'],
      ['line', 'A red pencil case!', 'Một chiếc hộp bút màu đỏ!'],
      ['walk', 'culprit', [[4.2, 5.7], [3.5, 6.6], [3.5, 8.5]], 3.2],
      ['hide', 'culprit'], ['hide', 'box'],
      ['line', 'Where is it now?', 'Bây giờ nó ở đâu?'],
      ['wait', 0.5], ['clear'],
    ],
  };

  C.intro = [
    nar('Sáng thứ Hai, tuần đầu tiên ở trường THCS Xứ Đông. Bạn vừa vào Câu lạc bộ Thám tử. Giờ ra chơi vừa bắt đầu được một lúc thì cô Mai gọi bạn.'),
    nar('Mẹo: bấm vào bất kỳ từ tiếng Anh nào để xem nghĩa. Bấm “Dịch” để xem nghĩa cả câu, bấm 🔊 để nghe lại.'),
    say('mai', 'Hello, detective! This is Lan. She is your classmate.', 'Chào em, thám tử! Đây là Lan. Bạn ấy là bạn cùng lớp của em.'),
    vocab('classmate'),
    say('mai', 'Lan has a problem. Please help her.', 'Lan đang gặp rắc rối. Em giúp bạn nhé.'),
    say('lan', 'My pencil case is not on my desk!', 'Hộp bút của tớ không còn trên bàn!'),
    vocab('pencil_case'),
    mcq('p_missing', 'Lan nói: “My pencil case is not on my desk!” Lan gặp chuyện gì?', [
      ['Hộp bút của Lan không còn trên bàn.', 1],
      ['Bàn của Lan không có trong lớp.', '“desk” là cái bàn, vẫn còn đó. Thứ không thấy đâu là “pencil case” (hộp bút).'],
      ['Lan không có bút chì.', '“pencil case” là hộp bút, không phải bút chì (pencil).'],
    ], { words: ['pencil_case'] }),
    say('mai', 'Talk to Lan. Then look at her desk and at the timetable.', 'Em hãy nói chuyện với Lan. Sau đó xem bàn của bạn ấy và thời khoá biểu.'),
    nar('Đi: bấm chuột vào chỗ muốn đến, hoặc dùng phím mũi tên. Bấm vào người hay đồ vật có dấu chấm than để nói chuyện hoặc xem xét.'),
    ['flag', 'intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};

  // Classroom 6A
  T.p_mai = {
    room: 'class6a', x: 8.2, y: 3.1, npc: 'mai', label: 'Ms. Mai',
    idle: [say('mai', 'Look, listen and think, detective!', 'Hãy nhìn, nghe và suy nghĩ nhé, thám tử!')],
  };
  T.p_lan = {
    room: 'class6a', x: 4.5, y: 5.1, npc: 'lan', label: 'Lan',
    beats: [
      { id: 'lan_talk', when: ['ch=1'], steps: [
        order('p_colour', 'Hỏi Lan: “Hộp bút của cậu màu gì?”', 'What colour is your pencil case?'),
        mcq('p_listen', 'Nghe Lan tả hộp bút. Hộp bút của Lan trông thế nào?', [
          ['Màu đỏ, có hình dán con mèo.', 1],
          ['Màu xanh, có hình dán con mèo.', 'Lan nói “red” (màu đỏ). Màu xanh dương là “blue”.'],
          ['Màu đỏ, có hình dán ngôi sao.', 'Lan nói “a cat sticker”: hình dán con mèo. Ngôi sao là “star”.'],
        ], { listen: 'It is red. It has a cat sticker on it.', speaker: 'lan', words: ['sticker'] }),
        vocab('sticker'),
        say('lan', 'My new calculator is in it. I need it for maths.', 'Cái máy tính mới của tớ ở trong đó. Tớ cần nó cho môn Toán.'),
        vocab('calculator'),
        ['lesson', 'pres'],
        fill('p_has', 'Lan ___ a red pencil case.', ['has'], ['has', 'have', 'having'], 'Chủ ngữ là Lan (she) nên dùng “has”. “have” đi với I / you / we / they.'),
        say('me', 'Where do you usually put it?', 'Cậu thường để nó ở đâu?'),
        say('lan', 'I always put it on my desk. Look at my desk, please.', 'Tớ luôn để nó trên bàn. Cậu xem bàn tớ đi.'),
      ] },
    ],
    idle: [say('lan', 'Please find my pencil case, detective!', 'Thám tử ơi, tìm hộp bút giúp tớ với!')],
  };
  T.p_desk = {
    room: 'class6a', x: 6, y: 4.6, prop: 'desk', w: 1.6, h: 0.9, label: 'Bàn của Lan',
    beats: [
      { id: 'desk_look', when: ['ch=1'], steps: [
        nar('Trên bàn của Lan có sách vở và đồ dùng học tập, nhưng không có hộp bút.'),
        say('me', 'I see a notebook, a compass and a rubber.', 'Mình thấy một quyển vở, một cái com-pa và một cục tẩy.'),
        vocab('notebook', 'compass', 'rubber'),
        mcq('p_compass', 'Muốn vẽ một hình tròn, bạn dùng đồ vật nào?', [
          ['a compass', 1],
          ['a rubber', '“rubber” là cục tẩy, dùng để xoá. Vẽ hình tròn thì dùng “compass” (com-pa).'],
          ['a calculator', '“calculator” là máy tính cầm tay, dùng để tính. Vẽ hình tròn thì dùng “compass”.'],
        ], { words: ['compass', 'rubber'] }),
        nar('Trên bìa quyển vở dán đầy hình mèo.'),
        say('me', 'Lan likes cats. She puts cat stickers on her things.', 'Lan thích mèo. Bạn ấy dán hình mèo lên đồ dùng của mình.'),
        fill('p_puts', 'Lan always ___ her pencil case on her desk.', ['puts'], ['puts', 'put', 'putting'], 'Chủ ngữ là Lan (she) và đây là thói quen, nên động từ thêm -s: puts.', { words: ['always'] }),
        ['clue', 'pc_sticker'],
      ] },
    ],
    idle: [nar('Bàn của Lan gọn gàng. Vở nào cũng dán hình mèo.')],
  };
  T.p_timetable = {
    room: 'class6a', x: 14.4, y: 0.5, prop: 'paper', w: 0.7, h: 0.7, flat: true, label: 'Thời khoá biểu',
    beats: [
      { id: 'tt_read', when: ['ch=1'], steps: [
        nar('Trên tường có thời khoá biểu thứ Hai của lớp 6A.'),
        vocab('timetable', 'break_time'),
        read('p_tt', 'pc_timetable', [
          q('p_tt1', 'What does class 6A have at 8:20?', [['English', 1], ['Maths', 'Maths (Toán) học lúc 7:30. Lúc 8:20 là English.'], ['Science', 'Science (Khoa học) học lúc 10:15. Lúc 8:20 là English.']]),
          q('p_tt2', 'When is break time?', [['At 9:05', 1], ['At 8:20', 'Lúc 8:20 là giờ English. “Break time” (giờ ra chơi) lúc 9:05.'], ['At 10:15', 'Lúc 10:15 là giờ Science. Giờ ra chơi lúc 9:05.']]),
          q('p_tt3', 'What does class 6A have after break time?', [['PE', 1], ['English', 'English học trước giờ ra chơi. Sau giờ ra chơi (lúc 9:25) là PE.'], ['Maths', 'Maths là tiết đầu tiên lúc 7:30. Sau giờ ra chơi là PE.']]),
        ], { words: ['timetable', 'break_time'] }),
        say('me', 'It is break time now. My classmates are not in the classroom.', 'Bây giờ là giờ ra chơi. Các bạn cùng lớp không ở trong lớp.'),
        ['clue', 'pc_timetable'],
      ] },
    ],
    idle: [nar('Thời khoá biểu thứ Hai của lớp 6A. Bạn có thể xem lại trong sổ tay.')],
  };
  T.p_mdesk = {
    room: 'class6a', x: 15, y: 6.6, prop: 'desk', w: 1.6, h: 0.9, label: 'Bàn của Minh',
    beats: [
      { id: 'mdesk_look', when: ['ch>=2', 'clue:pc_found'], steps: [
        nar('Dưới gầm bàn của Minh có một hộp bút màu đỏ nữa!'),
        say('me', 'A red pencil case! It is under the desk.', 'Một hộp bút màu đỏ! Nó ở dưới gầm bàn.'),
        nar('Bạn cầm lên xem. Trên nắp có ghi tên: MINH, nhưng không có hình dán nào.'),
        fill('p_doesnt', 'This pencil case ___ a cat sticker.', ["doesn't have"], ["doesn't have", "don't have", "doesn't has"],
          '“This pencil case” là số ít (it) nên phủ định dùng “doesn’t” + động từ nguyên mẫu “have”.', { words: ['sticker'] }),
        ['clue', 'pc_minh'],
      ] },
    ],
    idle: [nar('Bàn của Minh hơi bừa bộn.')],
  };

  // Library
  T.p_nam = {
    room: 'library', x: 10.6, y: 3.9, npc: 'nam', label: 'Nam',
    beats: [
      { id: 'nam_talk', when: ['ch>=2'], steps: [
        say('nam', 'Hi. I am Nam. I am new here.', 'Chào cậu. Tớ là Nam. Tớ mới đến trường này.'),
        order('p_break', 'Hỏi Nam: “Giờ ra chơi cậu làm gì?”', 'What do you do at break time?'),
        say('nam', 'I usually read books in the library. I sometimes draw robots.', 'Tớ thường đọc sách ở thư viện. Thỉnh thoảng tớ vẽ rô-bốt.'),
        mcq('p_nam_usually', 'Nam nói: “I usually read books in the library.” Câu này nghĩa là gì?', [
          ['Tớ thường đọc sách ở thư viện.', 1],
          ['Tớ không bao giờ đọc sách ở thư viện.', '“không bao giờ” là “never”. “usually” là thường thường.'],
          ['Thỉnh thoảng tớ đọc sách ở thư viện.', '“thỉnh thoảng” là “sometimes”. “usually” là thường thường, tức là hầu hết các lần.'],
        ], { words: ['usually', 'sometimes'] }),
        mcq('p_do', 'Muốn hỏi Nam: “Cậu có hộp bút màu đỏ không?”, câu nào đúng?', [
          ['Do you have a red pencil case?', 1],
          ['Does you have a red pencil case?', 'Với “you” ta dùng “Do”. “Does” chỉ đi với he / she / it.'],
          ['Do you has a red pencil case?', 'Sau “Do you” động từ ở dạng nguyên mẫu: have, không phải has.'],
        ]),
        say('nam', "No, I don't. My pencil case is blue. Look!", 'Không. Hộp bút của tớ màu xanh. Cậu xem này!'),
        say('nam', 'But Minh has a red pencil case too.', 'Nhưng Minh cũng có một hộp bút màu đỏ đấy.'),
        say('nam', 'He never checks his school bag. He always runs to the playground.', 'Cậu ấy không bao giờ kiểm tra cặp. Cậu ấy lúc nào cũng chạy ngay ra sân.'),
        fill('p_never', 'Minh ___ checks his school bag. (không lần nào cả)', ['never'], ['never', 'always', 'usually'],
          '“không lần nào cả” là “never”. “always” là luôn luôn, “usually” là thường thường.', { words: ['never'] }),
      ] },
    ],
    idle: [say('nam', 'I like this library. It is quiet.', 'Tớ thích thư viện này. Ở đây yên tĩnh.')],
  };

  // Playground
  T.p_minh = {
    room: 'playground', x: 8.6, y: 5.6, npc: 'minh', label: 'Minh',
    beats: [
      { id: 'minh_talk', when: ['ch>=2'], steps: [
        say('minh', 'Hi! I am Minh. I play football every day!', 'Chào! Tớ là Minh. Ngày nào tớ cũng đá bóng!'),
        say('me', 'Where is your school bag?', 'Cặp của cậu đâu?'),
        vocab('school_bag'),
        say('minh', 'It is next to the bench.', 'Nó ở cạnh cái ghế dài.'),
        say('me', 'Can I look in your bag?', 'Tớ xem trong cặp của cậu được không?'),
        say('minh', 'Sure!', 'Được chứ!'),
        ['flag', 'minh_ok'],
      ] },
    ],
    idle: [say('minh', 'Football is my favourite sport!', 'Bóng đá là môn thể thao tớ thích nhất!')],
  };
  T.p_bag = {
    room: 'playground', x: 13.6, y: 3.15, prop: 'schoolbag', w: 0.8, h: 0.6, label: 'Cặp của Minh', when: ['ch>=2'],
    beats: [
      { id: 'bag_look', when: ['ch>=2', 'flag:minh_ok'], steps: [
        nar('Trong cặp của Minh có một hộp bút màu đỏ. Minh chạy lại xem.'),
        order('p_isthis', 'Hỏi Minh: “Đây có phải hộp bút của cậu không?”', 'Is this your pencil case?'),
        say('minh', 'Yes, it is. I have a red pencil case.', 'Đúng rồi. Tớ có một hộp bút màu đỏ mà.'),
        nar('Bạn nhìn kỹ hơn. Trên nắp hộp bút có một hình dán.'),
        mcq('p_look', 'Nhìn kỹ hộp bút trong hình. Câu nào đúng?', [
          ['It has a cat sticker on it.', 1],
          ['It has a star sticker on it.', 'Trong hình là con mèo (cat), không phải ngôi sao (star).'],
          ['It is a blue pencil case.', 'Hộp bút trong hình màu đỏ (red). Màu xanh (blue) là hộp bút của Nam.'],
        ], { art: 'pc_found', words: ['sticker'] }),
        say('me', 'Look, Minh! A cat sticker. And a new calculator.', 'Minh xem này! Một hình dán con mèo. Và một cái máy tính mới.'),
        say('minh', "Oh no! I don't have a calculator.", 'Ôi không! Tớ làm gì có máy tính.'),
        write('p_w_not', 'Minh nhận ra rồi. Viết câu Minh nói: “Đây không phải hộp bút của tớ.”', 'This is not my pencil case.',
          ['This is not my pencil case.', 'It is not my pencil case.', 'That is not my pencil case.']),
        ['clue', 'pc_found'],
        say('minh', 'But where is my pencil case?', 'Nhưng hộp bút của tớ đâu nhỉ?'),
        say('minh', 'I sometimes put it under my desk.', 'Thỉnh thoảng tớ để nó dưới gầm bàn.'),
      ] },
    ],
    idle: [nar('Cặp của Minh. Hãy hỏi Minh trước khi mở cặp của bạn ấy.')],
  };

  // ---- chapters -----------------------------------------------------------------------------------
  C.chapters = [
    {
      title: 'Where Is It?', titleVi: 'Nó ở đâu rồi?',
      recap: 'Sáng thứ Hai, giờ ra chơi, hộp bút màu đỏ của Lan không còn trên bàn. Cô Mai nhờ bạn tìm giúp. Việc đầu tiên là hỏi Lan và xem quanh lớp.',
      goals: [
        { text: 'Nói chuyện với Lan', done: ['beat:lan_talk'],
          hints: ['Lan đứng ở bên trái lớp 6A, cạnh bàn của bạn ấy.', 'Bấm chuột vào Lan (bạn nữ áo hồng ở bên trái lớp), hoặc đi lại gần rồi nhấn E.'] },
        { text: 'Xem bàn của Lan', done: ['clue:pc_sticker'],
          hints: ['Bàn của Lan ở ngay cạnh chỗ Lan đứng, hàng bàn đầu.', 'Bấm chuột vào chiếc bàn đầu tiên bên trái (có dấu chấm than).'] },
        { text: 'Đọc thời khoá biểu trên tường', done: ['clue:pc_timetable'],
          hints: ['Thời khoá biểu là tờ giấy dán trên tường phía trên, bên phải cái bảng.', 'Đi lên sát tường trên, bên phải bảng đen, rồi bấm vào tờ giấy có dấu chấm than.'] },
      ],
      end: [
        say('mai', 'Good work, detective!', 'Làm tốt lắm, thám tử!'),
        say('mai', 'It is break time now. Your classmates are not here.', 'Bây giờ là giờ ra chơi. Các bạn cùng lớp em không ở đây.'),
        ['lesson', 'freq'],
        vocab('always', 'usually', 'sometimes', 'never'),
        say('mai', 'Nam usually goes to the library. Minh always plays football in the playground.', 'Nam thường đến thư viện. Minh thì luôn đá bóng ở sân trường.'),
        mcq('p_where_minh', 'Theo lời cô Mai, giờ ra chơi Minh ở đâu?', [
          ['Ở sân trường.', 1],
          ['Ở thư viện.', 'Bạn hay đến thư viện (library) là Nam. Minh đá bóng ở “playground” (sân trường).'],
          ['Ở trong lớp.', 'Cô Mai nói Minh đá bóng “in the playground”: ở sân trường.'],
        ]),
        say('mai', 'Go and ask them, please.', 'Em đi hỏi các bạn ấy nhé.'),
        ['chapter'],
      ],
    },
    {
      title: 'Two Red Pencil Cases', titleVi: 'Hai hộp bút màu đỏ',
      recap: 'Hộp bút của Lan màu đỏ, có hình dán con mèo, bên trong có máy tính mới. Lan luôn để nó trên bàn. Bây giờ là giờ ra chơi: Nam thường ở thư viện, Minh luôn đá bóng ở sân trường.',
      goals: [
        { text: 'Hỏi Nam ở thư viện', done: ['beat:nam_talk'],
          hints: ['Ra khỏi lớp bằng cửa ở góc dưới bên trái. Ở hành lang, thư viện là cửa ghi “Library”.', 'Ở hành lang, đi sang phải tới cửa “Library” ở tường trên rồi đi vào. Nam đứng giữa thư viện.'] },
        { text: 'Hỏi Minh ở sân trường, rồi xem cặp của Minh', done: ['clue:pc_found'],
          hints: ['Sân trường là cửa “Playground” ở phía dưới hành lang. Hỏi Minh trước, rồi xem chiếc cặp cạnh ghế dài.', 'Ở sân trường, bấm vào Minh (bạn áo đỏ). Sau đó bấm vào chiếc cặp ở cạnh ghế dài phía trên bên phải.'] },
        { text: 'Tìm hộp bút của Minh trong lớp 6A', done: ['clue:pc_minh'],
          hints: ['Minh nói thỉnh thoảng bạn ấy để hộp bút dưới gầm bàn. Hãy quay lại lớp 6A.', 'Trong lớp 6A, bàn của Minh ở hàng dưới, phía bên phải (có dấu chấm than). Bấm vào đó.'] },
      ],
      end: [
        nar('Giờ ra chơi vừa hết, mọi người đã về lớp. Bạn đặt hai chiếc hộp bút màu đỏ lên bàn cô Mai.'),
        say('mai', 'Detective, please tell us. Lan’s pencil case is in a school bag. Whose school bag is it?', 'Thám tử, em nói cho mọi người biết đi. Hộp bút của Lan nằm trong một chiếc cặp. Đó là cặp của ai?'),
        nar('Trước khi kết luận, hãy mở sổ tay vụ án và xem lại các manh mối: hình dán con mèo, thời khoá biểu, hai chiếc hộp bút màu đỏ. Rồi chọn xem hộp bút của Lan nằm trong cặp của ai, và manh mối chứng minh điều đó.'),
        ['ch', { id: 'p_accuse', type: 'accuse', q: 'Hộp bút của Lan nằm trong cặp của ai? Manh mối nào chứng minh?',
          who: ['nam', 'minh', 'lan'], culprit: 'minh',
          evid: ['pc_sticker', 'pc_timetable', 'pc_found', 'pc_minh'], ev: ['pc_found'],
          whyWho: {
            nam: 'Hộp bút của Nam màu xanh (blue), không phải màu đỏ. Giờ ra chơi Nam ở thư viện đọc sách.',
            lan: 'Hộp bút không nằm trong cặp của Lan: chính bạn ấy đang đi tìm nó khắp nơi.',
          },
          whyEv: 'Manh mối này chưa cho biết hộp bút có hình mèo đang ở chỗ ai. Tìm manh mối nói hộp bút có hình mèo được tìm thấy ở đâu.',
          whyE: {
            pc_minh: 'Hộp bút dưới gầm bàn là của chính Minh: nó không có hình dán. Hộp bút của Lan là chiếc có hình mèo.',
            pc_sticker: 'Hình dán con mèo cho biết hộp bút nào là của Lan, nhưng chưa cho biết nó đang ở chỗ ai.',
            pc_timetable: 'Thời khoá biểu cho biết các bạn học môn gì, lúc mấy giờ, nhưng không cho biết hộp bút của Lan đang ở chỗ ai.',
          },
          why: 'Đúng rồi! Hộp bút màu đỏ có hình dán con mèo nằm trong cặp của Minh (red pencil case, in Minh’s school bag). Đó là hộp bút của Lan.' }],
        vocab('mistake'),
        mcq('p_why', 'Vì sao hộp bút của Lan lại ở trong cặp của Minh?', [
          ['Minh has a red pencil case too. It is a mistake.', 1],
          ['Minh likes cat stickers.', 'Không ai nói Minh thích hình dán mèo. Minh cầm nhầm vì hai hộp bút cùng màu đỏ.'],
          ['Minh never has a pencil case.', 'Minh có hộp bút của mình: nó nằm dưới gầm bàn, trên nắp ghi tên MINH.'],
        ], { words: ['mistake'] }),
        say('minh', 'I am sorry, Lan. Here is your pencil case.', 'Tớ xin lỗi, Lan. Hộp bút của cậu đây.'),
        say('lan', "Thank you! It's OK, Minh.", 'Cảm ơn cậu! Không sao đâu, Minh.'),
        order('p_checks', 'Từ nay Minh sẽ cẩn thận hơn. Xếp thành câu: “Minh luôn kiểm tra cặp của mình.”', 'Minh always checks his school bag.', { words: ['always'] }),
        say('lan', 'Minh, I have a star sticker for your pencil case!', 'Minh ơi, tớ có một hình dán ngôi sao cho hộp bút của cậu này!'),
        say('mai', 'Well done, detective! The case is closed.', 'Giỏi lắm, thám tử! Vụ án đã khép lại.'),
        nar('Hộp bút của Lan trở về với chủ. Hộp bút của Minh giờ có thêm một ngôi sao, và Minh không bao giờ cầm nhầm nữa. Bạn đã phá vụ án đầu tiên!'),
        // The long story begins here (cases/mua-1.js): the invitation to the bakery, and the rival.
        say('lan', 'Detective, my family has a bakery in Bach Dang Street. Come to my house on Sunday!', 'Thám tử ơi, nhà tớ có một tiệm bánh trên phố Bạch Đằng. Chủ nhật cậu đến nhà tớ chơi nhé!'),
        nar('Ngoài cửa lớp, một bạn nam đeo băng đô trắng khoanh tay đứng nhìn từ nãy đến giờ.'),
        say('phong', 'I am Phong from class 6B. I am a detective too!', 'Tớ là Phong lớp 6B. Tớ cũng là thám tử đấy!'),
        say('phong', 'Next time, I want to find the answer first!', 'Lần sau tớ muốn tìm ra đáp án trước cậu!'),
        nar('Phong bỏ đi. Có vẻ từ nay bạn có một đối thủ. Còn Chủ nhật này, bạn có hẹn ở tiệm bánh nhà Lan.'),
        ['finish'],
      ],
    },
  ];
})();
