// Case 1 — The Missing Trophy. The story: who stands where, what they say, the challenges, the chapters.
// Shapes are described in docs/superpowers/plans/2026-12-05-tham-tu-tieng-anh.md ("Shared Data Shapes").
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.trophy;

  // ---- short builders ------------------------------------------------------------------------------
  const say = (who, en, vi) => ['say', who, en, vi];
  const nar = vi => ['nar', vi];
  const vocab = (...ids) => ['vocab', ...ids];
  // options: [text, 1] is the right one; [text, 'vì sao sai'] is a wrong one with its explanation
  const opts = list => list.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] }));
  const q = (id, question, list, extra) => Object.assign({ id, type: 'mcq', q: question, opts: opts(list) }, extra);
  const mcq = (id, question, list, extra) => ['ch', q(id, question, list, extra)];
  const order = (id, vi, answer, extra) => ['ch', Object.assign({ id, type: 'order', vi, answer }, extra)];
  const fill = (id, text, answer, options, why, extra) => ['ch', Object.assign({ id, type: 'fill', text, answer: [].concat(answer), opts: options, why }, extra)];
  const read = (id, doc, qs, extra) => ['ch', Object.assign({ id, type: 'read', doc, qs }, extra)];
  const write = (id, vi, model, accepted, extra) => ['ch', Object.assign({ id, type: 'write', vi, model, accepted }, extra)];

  // ---- opening -------------------------------------------------------------------------------------
  // The film before the case (js/core/opening.js): Thursday afternoon in the empty trophy room.
  C.opening = {
    room: 'trophy', when: ['Thursday, 4:43 pm', 'Thứ Năm, 4 giờ 43 chiều'], light: 0.28,
    cast: { culprit: { x: 10.5, y: 8.4, dir: 'up', hidden: true } },
    items: { cup: { prop: 'goldcup', x: 10, y: 1.75, w: 0.7, h: 0.5, lift: 0.55 } },
    steps: [
      ['line', 'The school is quiet. Tomorrow is Sports Day.', 'Trường đã vắng. Ngày mai là Ngày hội thể thao.'],
      ['sfx', 'creak'], ['show', 'culprit'], ['sfx', 'tense'],
      ['line', 'Somebody comes into the trophy room.', 'Có ai đó bước vào phòng truyền thống.'],
      ['walk', 'culprit', [[10.5, 5.8], [10, 2.7]]],
      ['face', 'culprit', 'up'], ['sfx', 'creak'],
      ['line', 'The glass cabinet is not locked!', 'Tủ kính không khoá!'],
      ['sfx', 'snap'], ['flash'],
      ['line', 'Click! A photo of the trophy in the cabinet.', 'Tách! Một bức ảnh chụp chiếc cúp trong tủ.'],
      ['take', 'culprit', 'cup'],
      ['walk', 'culprit', [[8, 3.8], [6.4, 4.5]]],
      ['face', 'culprit', 'left'],
      ['put', 'cup', 5, 4.35, 0.5],
      ['wait', 0.5],
      ['sfx', 'snap'], ['flash'],
      ['line', 'Click! A photo of the gold trophy.', 'Tách! Một bức ảnh chụp chiếc cúp vàng.'],
      ['take', 'culprit', 'cup'],
      ['walk', 'culprit', [[9, 3.6], [11, 3.1]]],
      ['fall', 'cup', 11.6, 3.05], ['sfx', 'clang'], ['shake', 0.5],
      ['swap', 'cup', 'goldcupbroken'],
      ['line', 'CLANG! The trophy is on the floor. The handle is broken!', 'Choang! Chiếc cúp rơi xuống sàn. Quai cúp bị gãy!'],
      ['face', 'culprit', 'down'], ['wait', 0.8],
      ['take', 'culprit', 'cup'],
      ['walk', 'culprit', [[12.3, 6.4], [11, 7.6], [10.5, 8.5]], 3.4],
      ['hide', 'culprit'], ['hide', 'cup'],
      ['line', 'The cabinet is empty now. Who is it?', 'Tủ kính giờ trống trơn. Đó là ai?'],
      ['wait', 0.5], ['clear'],
    ],
  };

  C.intro = [
    nar('Chiều thứ Năm ở trường THCS Xứ Đông. Ngày mai là Ngày hội thể thao. Bạn là thành viên Câu lạc bộ Thám tử, và cô Mai vừa gọi bạn lên lớp 6A.'),
    nar('Mẹo: bấm vào bất kỳ từ tiếng Anh nào để xem nghĩa. Bấm “Dịch” để xem nghĩa cả câu, bấm 🔊 để nghe đọc.'),
    say('mai', 'Good afternoon, detective! We have a big problem.', 'Chào em, thám tử! Chúng ta có một rắc rối lớn.'),
    say('mai', 'The gold trophy is missing!', 'Chiếc cúp vàng đã biến mất!'),
    vocab('trophy', 'missing', 'detective', 'gold'),
    mcq('c1_missing', 'Cô Mai nói: “The gold trophy is missing!” Chuyện gì đã xảy ra?', [
      ['Chiếc cúp vàng đã biến mất.', 1],
      ['Chiếc cúp vàng bị vỡ.', '“missing” là biến mất, không thấy đâu nữa. Bị vỡ là “broken”.'],
      ['Chiếc cúp vàng rất đẹp.', '“missing” không tả vẻ đẹp. Nó nghĩa là biến mất.'],
    ], { words: ['missing'] }),
    say('mai', 'Tomorrow is Sports Day. We need the trophy!', 'Ngày mai là Ngày hội thể thao. Chúng ta cần chiếc cúp!'),
    say('mai', 'It is always in the trophy room.', 'Nó luôn ở trong phòng truyền thống.'),
    ['lesson', 'wh'],
    order('c1_where', 'Hỏi cô Mai: “Phòng truyền thống ở đâu ạ?”', 'Where is the trophy room?'),
    say('mai', 'It is next to our classroom. Mr. Long is there. He is the school guard.', 'Nó ở ngay cạnh lớp mình. Bác Long đang ở đó. Bác là bảo vệ của trường.'),
    vocab('next_to', 'guard'),
    say('mai', 'Please talk to him and look for clues.', 'Em hãy nói chuyện với bác và tìm manh mối nhé.'),
    vocab('clue'),
    nar('Đi bằng phím mũi tên hoặc W A S D. Đến gần người hay đồ vật rồi nhấn E (hoặc phím cách) để tương tác. Cửa lớp ở góc dưới bên trái.'),
    ['flag', 'intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};

  // Classroom 6A
  T.mai = {
    room: 'class6a', x: 8, y: 3.3, npc: 'mai', label: 'Ms. Mai',
    beats: [
      { id: 'm_timeline', title: 'Put everything in order', when: ['ch>=4', 'flag:lan_truth', 'flag:minh_truth', 'stmt:hoa_closed'], steps: [
        say('mai', "Let's put everything in order, detective.", 'Chúng ta hãy sắp xếp mọi việc theo thứ tự nhé, thám tử.'),
        ['ch', { id: 'c4_time', type: 'timeline', items: [
          { t: '4:00', en: 'Lan borrowed the cabinet key.' },
          { t: '4:20', en: 'Lan returned the key. The cabinet was not locked.' },
          { t: '4:30', en: 'Mr. Long saw the trophy. The library closed.' },
          { t: '4:47', en: 'Somebody took a photo of the trophy on the table.' },
          { t: '4:55', en: 'Lan bought a milk tea at the canteen.' },
          { t: '5:00', en: 'Mr. Long saw a short student near the art room.' },
          { t: '5:30', en: 'The cabinet was empty.' },
        ] }],
        mcq('c4_short', 'Lúc 5:00 bác Long thấy một học sinh thấp, đeo ba lô xanh gần phòng mỹ thuật. Lúc đó Lan ở căng tin. Vậy học sinh ấy là ai?', [
          ['Nam', 1],
          ['Minh', 'Minh cao (tall), và lúc đó đang ở sân trường với Phong.'],
          ['Phong', 'Phong cao (tall), và lúc đó đang đá bóng ở sân trường.'],
        ]),
        ['ch', { id: 'c4_nam', type: 'contra', q: 'Vẫn còn một lời khai sai. Hãy chọn lời khai đó và chứng cứ bác bỏ nó.',
          stmts: ['nam_library', 'lan_truth', 'minh_truth'], evid: ['notice', 'hoa_closed', 'receipt', 'key_log'],
          stmt: 'nam_library', ev: ['notice', 'hoa_closed'],
          why: 'Nam nói lúc 5 giờ mình ở thư viện. Nhưng thứ Năm thư viện đóng cửa lúc 4:30, và cô Hoa nói lúc 5 giờ không có ai ở đó.' }],
        ['flag', 'timeline'],
      ] },
      { id: 'm_accuse', title: 'Name the person', when: ['ch>=5'], steps: [
        say('mai', 'Everybody is here. Detective, who took the trophy?', 'Mọi người đã có mặt. Thám tử, ai đã lấy chiếc cúp?'),
        nar('Trước khi kết luận, hãy mở sổ tay vụ án và xem lại các manh mối và lời khai: dấu giày có hình ngôi sao, nắp ống kính, máy ảnh của lớp, sổ mượn chìa khoá, thông báo của thư viện, hoá đơn căng tin… Rồi chọn người đã lấy chiếc cúp và manh mối chứng minh điều đó.'),
        ['ch', { id: 'c5_who', type: 'accuse', q: 'Ai đã lấy chiếc cúp ra khỏi tủ? Manh mối nào chứng minh?',
          who: ['lan', 'minh', 'phong', 'nam'], culprit: 'nam',
          evid: ['cabinet', 'chip', 'footprint', 'lens_cap', 'key_log', 'notice', 'poster', 'glue', 'gold_paint', 'star_shoes', 'camera', 'receipt'], ev: ['camera', 'star_shoes'],
          whyWho: {
            lan: 'Lan quên khoá tủ, nhưng lúc 4:55 bạn ấy ở căng tin (có hoá đơn), và bạn ấy đi dép xăng đan.',
            minh: 'Minh ở sân trường với Phong từ 4:30 đến 5:30. Giày của Minh to và có sọc.',
            phong: 'Phong đá bóng với Minh suốt lúc đó. Đế giày của Phong có hình tròn.',
          },
          whyEv: 'Manh mối này chưa cho biết ai đã ở phòng truyền thống với chiếc cúp. Hãy tìm manh mối gắn với đúng một người.',
          whyE: {
            cabinet: 'Tủ mở mà khoá không bị phá: có người quên khoá tủ. Nhưng nó chưa cho biết ai lấy cúp.',
            chip: 'Mảnh vàng cho biết chiếc cúp bị hỏng, nhưng chưa cho biết ai làm.',
            footprint: 'Dấu giày nhỏ có hình ngôi sao rất quan trọng! Nhưng nó là giày của ai? Hãy chọn manh mối cho biết ai đi đôi giày đó.',
            lens_cap: 'Nắp ống kính cho biết có máy ảnh ở đây. Nhưng máy ảnh do ai mượn? Hãy chọn manh mối nói điều đó.',
            key_log: 'Sổ chìa khoá chỉ cho biết Lan mượn chìa khoá lúc 4:00 và trả lúc 4:20, trước khi chiếc cúp biến mất.',
            notice: 'Thông báo cho biết lời khai của Nam là sai (thư viện đóng cửa lúc 4:30), nhưng chưa chứng minh Nam ở phòng truyền thống.',
            poster: 'Áp phích cho biết LÝ DO (cuộc thi ảnh), nhưng chưa chứng minh ai đã ở đó.',
            glue: 'Keo dính sơn vàng cho biết có người đã dán chiếc cúp, nhưng chưa cho biết là ai.',
            gold_paint: 'Lan dùng sơn vàng để vẽ băng rôn: nó không chỉ ra ai lấy cúp.',
            receipt: 'Hoá đơn căng tin cho thấy lúc 4:55 Lan ở căng tin: nó giúp Lan, không chỉ ra người lấy cúp.',
          },
          why: 'Đúng rồi! Nam mượn máy ảnh lúc 4:40 và ảnh cuối lúc 4:47 chụp chiếc cúp trên bàn. Đế giày của Nam có hình ngôi sao, khớp với dấu giày cạnh cửa. Người lấy cúp là Nam.' }],
        say('nam', 'Me? No! I was in the library!', 'Tớ ư? Không! Tớ ở thư viện mà!'),
        mcq('c5_ev1', 'Nam nói mình ở thư viện lúc 5 giờ. Chứng cứ nào cho thấy điều đó sai?', [
          ['The library notice', 1],
          ['The canteen receipt', 'Hoá đơn căng tin là của Lan, không nói gì về Nam.'],
          ['The gold paint', 'Sơn vàng ở phòng mỹ thuật, không liên quan đến thư viện.'],
        ], { art: 'notice' }),
        mcq('c5_ev2', 'Chứng cứ nào cho thấy Nam đã ở phòng truyền thống với máy ảnh?', [
          ['The class camera and the lens cap', 1],
          ['The key book', 'Sổ mượn chìa khoá chỉ ghi tên Lan.'],
          ['The contest poster', 'Áp phích cho biết LÝ DO, nhưng không chứng minh Nam có mặt ở đó.'],
        ], { art: 'camera' }),
        mcq('c5_ev3', 'Dấu giày ở hiện trường khớp với giày của ai?', [
          ["Nam's trainers", 1],
          ["Minh's trainers", 'Giày của Minh to và có đường sọc (stripes).'],
          ["Phong's boots", 'Đế giày của Phong có hình tròn (circles).'],
        ], { art: 'footprint' }),
        nar('Cả lớp im lặng. Nam cúi đầu.'),
        say('nam', "I'm sorry. It's true. I took the trophy out of the cabinet.", 'Tớ xin lỗi. Đúng vậy. Tớ đã lấy chiếc cúp ra khỏi tủ.'),
        say('nam', 'I wanted a good photo for the contest. Then I dropped it! The handle broke.', 'Tớ muốn có một bức ảnh đẹp để dự thi. Rồi tớ làm rơi nó! Quai cúp bị gãy.'),
        vocab('drop', 'handle'),
        mcq('c5_listen', 'Nghe Nam kể. Chuyện gì đã xảy ra với chiếc cúp?', [
          ['Nam làm rơi chiếc cúp và quai cúp bị gãy.', 1],
          ['Nam làm mất chiếc cúp ở sân trường.', 'Nam nói “dropped” (làm rơi) và “the handle broke” (quai bị gãy), không nói làm mất ở sân.'],
          ['Nam cho bạn mượn chiếc cúp.', 'Mượn là “borrow”. Nam nói “dropped”: làm rơi.'],
        ], { listen: 'I dropped the trophy and the handle broke.', speaker: 'nam', words: ['drop', 'handle'] }),
        say('nam', 'I was scared. I took it to the art room. I used glue and gold paint.', 'Tớ sợ quá. Tớ mang nó sang phòng mỹ thuật. Tớ dùng keo dán và sơn vàng.'),
        say('nam', 'Then I hid it in the big box under the table.', 'Rồi tớ giấu nó trong chiếc hộp lớn dưới gầm bàn.'),
        vocab('hide'),
        fill('c5_dropped', 'Nam ___ the trophy. (drop)', ['dropped'], null, 'Quá khứ của “drop”: gấp đôi chữ p rồi thêm -ed → dropped.', { words: ['drop'] }),
        ['lesson', 'should'],
        say('mai', "Nam, you should tell the truth. You shouldn't hide things.", 'Nam, em nên nói sự thật. Em không nên giấu đồ.'),
        vocab('truth'),
        fill('c5_mustnt', 'Students ___ open the trophy cabinet.', ["mustn't"], ["mustn't", 'must', 'should'], 'Đây là điều bị cấm ở trường: “mustn’t” = không được phép.'),
        say('mai', 'Detective, please go to the art room and find the trophy.', 'Thám tử, em hãy sang phòng mỹ thuật tìm chiếc cúp nhé.'),
        ['flag', 'accused'],
      ] },
      { id: 'm_report', title: 'Write the report', when: ['clue:trophy'], steps: [
        say('mai', "You found it! Now let's write the report.", 'Em tìm thấy rồi! Giờ chúng ta viết báo cáo nhé.'),
        nar('BÁO CÁO VỤ ÁN — The Missing Trophy. Hãy hoàn thành từng câu.'),
        fill('c5_r1', 'At 4:30 the trophy ___ in the cabinet.', ['was'], ['was', 'were', 'is'], '“the trophy” là số ít và việc đã qua nên dùng “was”.'),
        order('c5_r2', 'Xếp thành câu: “Lan đã không khoá cái tủ.”', "Lan didn't lock the cabinet."),
        fill('c5_r3', 'At 4:47 Nam ___ a photo of the trophy. (take)', ['took'], null, '“take” là động từ bất quy tắc: take → took.'),
        fill('c5_r4', 'On Thursdays the library ___ at 4:30.', ['closes'], ['closes', 'close', 'closing'], 'Lịch cố định dùng hiện tại đơn; “the library” (it) nên động từ thêm -s.'),
        order('c5_r5', 'Xếp thành câu: “Nam đã giấu chiếc cúp trong phòng mỹ thuật.” (hid là quá khứ của hide: hide → hid)', 'Nam hid the trophy in the art room.', { words: ['hide'] }),
        write('c5_w', 'Viết một lời khuyên cho Nam bằng tiếng Anh: “Cậu nên nói sự thật.” (gợi ý: You should …)', 'You should tell the truth.',
          ['{|Nam, }You should {|always }tell {|me |us |everyone |everybody |people }the truth{|, Nam}.']),
        ['flag', 'report'],
      ] },
    ],
    idle: [say('mai', 'Good luck, detective! Look, listen and think.', 'Chúc em may mắn, thám tử! Hãy nhìn, nghe và suy nghĩ.')],
  };

  T.nam = {
    room: 'class6a', x: 15.6, y: 3.2, npc: 'nam', label: 'Nam',
    beats: [
      { id: 'nam_talk', title: 'Ask where he was', when: ['ch>=2'], steps: [
        say('nam', "Oh… hi. I'm Nam. I'm new here.", 'Ơ… chào cậu. Tớ là Nam. Tớ mới chuyển đến.'),
        mcq('c2_nam_look', 'Nhìn Nam rồi chọn câu tả đúng.', [
          ['He is short. He has short black hair and glasses.', 1],
          ['He is tall. He has short black hair.', '“tall” là cao. Nam thấp: “short”.'],
          ['He is short. He has long hair.', 'Tóc Nam ngắn (short hair), không dài (long hair).'],
        ], { words: ['glasses'] }),
        nar('Nam đeo một chiếc ba lô màu xanh. Cậu ấy nói rất nhỏ và không nhìn thẳng vào bạn.'),
        mcq('c2_nam_char', 'Nam nói nhỏ và hay ngại. Từ nào tả Nam đúng nhất?', [
          ['shy', 1],
          ['confident', '“confident” là tự tin, trái nghĩa với cách Nam nói chuyện.'],
          ['angry', '“angry” là tức giận. Nam không giận, cậu ấy chỉ ngại.'],
        ], { words: ['shy'] }),
        order('c2_where_nam', 'Hỏi Nam: “Lúc 5 giờ cậu ở đâu?”', "Where were you at five o'clock?"),
        say('nam', "I was in the library at five o'clock. I read a book about robots.", 'Lúc 5 giờ tớ ở thư viện. Tớ đọc một cuốn sách về rô-bốt.'),
        ['stmt', 'nam_library'],
        write('c2_w_nam', 'Viết câu hỏi bằng tiếng Anh: “Cậu có thích thể thao không?”', 'Do you like sports?', ['{|Nam, }Do you like {|playing |doing }{sports|sport}{|, Nam}?']),
        say('nam', 'Not really. I like robots… and taking photos.', 'Không hẳn. Tớ thích rô-bốt… và chụp ảnh.'),
        nar('“Taking photos” là chụp ảnh. Bạn ghi nhanh chi tiết này vào sổ tay.'),
      ] },
      { id: 'nam_shoes', title: 'Look at his shoes', when: ['ch>=3', 'beat:nam_talk'], steps: [
        say('nam', 'My shoes? Er… why?', 'Giày của tớ á? Ờ… để làm gì?'),
        nar('Nam lưỡng lự một lúc rồi cũng nhấc chân lên cho bạn xem.'),
        mcq('c3_nam_shoes', 'Muốn hỏi “Nam đang đi giày gì?”, câu nào đúng?', [
          ['What is Nam wearing?', 1],
          ['What does Nam wearing?', 'Hiện tại tiếp diễn dùng “is”, không dùng “does”.'],
          ['What Nam is wearing?', 'Trong câu hỏi, “is” phải đứng trước chủ ngữ: What is Nam …?'],
        ], { words: ['trainers'] }),
        say('me', 'He is wearing blue trainers. They are small. There are stars on the bottom… and mud.', 'Cậu ấy đang đi giày thể thao xanh. Giày nhỏ. Dưới đế có hình ngôi sao… và bùn.'),
        mcq('c3_nam_cmp', 'So với dấu giày ở phòng truyền thống thì sao?', [
          ['They are the same: small, with stars and mud.', 1],
          ['They are not the same: the shoe print has stripes.', 'Dấu giày có hình ngôi sao (stars), không phải đường sọc (stripes).'],
          ['They are not the same: the shoe print is big.', 'Dấu giày ở hiện trường nhỏ (small).'],
        ], { words: ['star', 'mud'] }),
        say('nam', 'A lot of students have these trainers!', 'Nhiều bạn cũng có đôi giày này mà!'),
        ['clue', 'star_shoes'],
      ] },
    ],
    idle: [say('nam', "Sorry, I'm reading.", 'Xin lỗi, tớ đang đọc sách.')],
  };

  T.cam_shelf = {
    room: 'class6a', x: 18.3, y: 2.6, prop: 'cshelf', w: 1, h: 2, label: 'Kệ lớp',
    beats: [
      { id: 'cam_look', when: ['ch>=3'], steps: [
        nar('Trên kệ có chiếc máy ảnh dùng chung của lớp 6A và một tấm thẻ ghi tên người mượn.'),
        say('me', 'This is the class camera. The lens cap is missing!', 'Đây là máy ảnh của lớp. Nắp ống kính bị mất rồi!'),
        ['doc', 'camera_card'],
        read('c3_cam', 'camera_card', [
          q('c3_cam1', 'Who borrowed the camera on Thursday?', [['Nam', 1], ['Minh', 'Minh mượn máy hôm thứ Tư (Wednesday).'], ['Mai Anh', 'Mai Anh mượn máy hôm thứ Hai (Monday).']]),
          q('c3_cam2', 'What time was the last photo?', [['At 4:47 p.m.', 1], ['At 4:40 p.m.', '4:40 là giờ Nam mượn máy, chưa phải giờ chụp ảnh.'], ['At 4:44 p.m.', 'Sau ảnh lúc 4:44 vẫn còn một ảnh nữa.']]),
          q('c3_cam3', 'Where was the trophy in the last photo?', [['On the table', 1], ['In the cabinet', 'Đó là ảnh lúc 4:44. Ảnh cuối chụp chiếc cúp “on the table”.'], ['Under the table', 'Thẻ ghi “on the table”: ở trên bàn.']]),
        ], { words: ['camera'] }),
        mcq('c3_cam_mean', 'Ảnh lúc 4:47 chụp chiếc cúp ở trên bàn. Điều đó cho thấy gì?', [
          ['Somebody took the trophy out of the cabinet.', 1],
          ['The trophy was always on the table.', 'Lúc 4:44 chiếc cúp vẫn ở trong tủ (in the cabinet).'],
          ['Mr. Long took the photo.', 'Thẻ mượn ghi người mượn máy hôm thứ Năm là Nam.'],
        ]),
        ['clue', 'camera'],
      ] },
    ],
    idle: [nar('Kệ đồ dùng chung của lớp 6A: sách, hộp phấn và một chiếc máy ảnh.')],
  };

  // In chapter 5 everybody comes to the classroom.
  const gathered = (who, x, en, vi) => ({ room: 'class6a', x, y: 3.2, npc: who, label: C.people[who].name, when: ['ch>=5'], idle: [say(who, en, vi)] });
  T.long5 = gathered('long', 4.6, 'I hope you know the answer, detective.', 'Bác mong là cháu đã có câu trả lời, thám tử ạ.');
  T.lan5 = gathered('lan', 11.7, "I didn't take it. Please believe me!", 'Tớ không lấy nó. Hãy tin tớ!');
  T.minh5 = gathered('minh', 13, 'Who took the trophy? Tell us, detective!', 'Ai đã lấy chiếc cúp? Nói đi, thám tử!');
  T.phong5 = gathered('phong', 14.3, 'We want our trophy back!', 'Chúng tớ muốn lấy lại chiếc cúp!');

  // Corridor
  T.board = {
    room: 'corridor', x: 10.5, y: 0.5, prop: 'noticeboard', w: 2.4, h: 0.8, flat: true, label: 'Bảng tin',
    beats: [
      { id: 'board_poster', when: ['ch>=3'], steps: [
        nar('Trên bảng tin có một tấm áp phích mới.'),
        ['doc', 'poster'],
        vocab('contest', 'prize', 'treasure'),
        read('c3_poster', 'poster', [
          q('c3_poster1', 'What is the topic of the contest?', [['The treasures of our school', 1], ['Sports Day', 'Áp phích ghi “Topic: The treasures of our school”.'], ['Robots', 'Rô-bốt là giải thưởng, không phải chủ đề.']]),
          q('c3_poster2', 'What is the first prize?', [['A robot kit', 1], ['A camera', 'Áp phích ghi “First prize: a robot kit”.'], ['A trophy', 'Chiếc cúp là thứ để chụp, không phải giải thưởng.']]),
          q('c3_poster3', 'When must students send their photos?', [['Before Friday', 1], ['On Monday', 'Áp phích ghi “before Friday”: trước thứ Sáu.'], ['Every Thursday', 'Áp phích ghi “before Friday”: trước thứ Sáu.']]),
        ], { words: ['contest', 'prize', 'treasure'] }),
        say('me', 'Who likes robots and taking photos?', 'Ai thích rô-bốt và chụp ảnh nhỉ?'),
        ['clue', 'poster'],
      ] },
    ],
    idle: [nar('Bảng tin của trường. Lúc này chưa có gì liên quan đến vụ án.')],
  };
  T.lib_notice = {
    room: 'corridor', x: 14.4, y: 0.5, prop: 'paper', w: 0.7, h: 0.7, flat: true, label: 'Thông báo',
    beats: [
      { id: 'notice_read', when: ['ch>=3'], steps: [
        nar('Cạnh cửa thư viện có dán một tờ thông báo.'),
        ['doc', 'notice'],
        vocab('notice'),
        ['lesson', 'pres_simple'],
        read('c3_notice', 'notice', [
          q('c3_notice1', 'What time does the library close on Thursdays?', [['At 4:30 p.m.', 1], ['At 5:30 p.m.', '5:30 là giờ đóng cửa của các ngày khác.'], ['At 7:30 a.m.', '7:30 sáng là giờ MỞ cửa.']]),
          q('c3_notice2', 'Why does the library close early on Thursdays?', [["Because there is a teachers' meeting.", 1], ['Because it is Sports Day.', 'Thông báo ghi “Teachers’ meeting every Thursday”.'], ['Because the library is old.', 'Thông báo không nói gì về việc thư viện cũ.']]),
          q('c3_notice3', "Today is Thursday. Is the library open at five o'clock?", [["No, it isn't.", 1], ['Yes, it is.', 'Thứ Năm thư viện đóng cửa lúc 4:30, nên lúc 5 giờ đã đóng.'], ['Yes, it does.', 'Câu hỏi dùng “Is …?” nên trả lời bằng “is / isn’t”. Và lúc 5 giờ thư viện đã đóng.']]),
        ], { words: ['library', 'meeting'] }),
        fill('c3_mustnt', 'You ___ eat or drink in the library.', ["mustn't"], ["mustn't", 'must', 'should'], 'Thông báo cấm ăn uống trong thư viện: “mustn’t” = không được phép.'),
        ['clue', 'notice'],
      ] },
    ],
    idle: [nar('Một tờ thông báo của thư viện. Bạn sẽ đọc kỹ khi cần đến nó.')],
  };
  T.lockers = {
    room: 'corridor', x: 5.6, y: 1.5, prop: 'lockers', w: 2.6, h: 1, label: 'Tủ đồ',
    idle: [say('me', "These are the students' lockers. My locker is next to Nam's locker.", 'Đây là tủ đồ của học sinh. Tủ của mình ở cạnh tủ của Nam.'), vocab('locker')],
  };

  // Trophy room
  T.long1 = {
    room: 'trophy', x: 7, y: 3.6, npc: 'long', label: 'Mr. Long', when: ['ch=1'],
    beats: [
      { id: 'long_scene', steps: [
        say('long', 'Hello. I am Mr. Long. I am the school guard.', 'Chào cháu. Bác là Long, bảo vệ của trường.'),
        say('long', 'Look! The trophy is always in this cabinet. Now the cabinet is empty.', 'Nhìn kìa! Chiếc cúp luôn ở trong tủ kính này. Giờ thì tủ trống rỗng.'),
        vocab('cabinet', 'empty'),
        mcq('c1_empty', 'Bác Long nói: “Now the cabinet is empty.” Câu này nghĩa là gì?', [
          ['Bây giờ tủ kính trống rỗng.', 1],
          ['Bây giờ tủ kính đã bị khoá.', 'Bị khoá là “locked”. “empty” là trống rỗng.'],
          ['Bây giờ tủ kính rất sạch.', 'Sạch là “clean”. “empty” là trống rỗng, không còn gì bên trong.'],
        ], { words: ['empty', 'cabinet'] }),
        mcq('c1_whokey', 'Bạn muốn hỏi: “Ai giữ chìa khoá ạ?” Chọn câu đúng.', [
          ['Who has the key?', 1],
          ['Who have the key?', 'Khi “Who” làm chủ ngữ, động từ chia như ngôi thứ ba số ít: has.'],
          ['Who is the key?', 'Câu này nghĩa là “Chìa khoá là ai?”, không đúng ý muốn hỏi.'],
        ], { words: ['key'] }),
        say('me', 'Who has the key?', 'Ai giữ chìa khoá ạ?'),
        say('long', 'I have all the keys. They are in my room.', 'Bác giữ tất cả chìa khoá. Chúng ở trong phòng bác.'),
        say('long', 'Please look in, on, under and behind things in this room.', 'Cháu hãy xem bên trong, bên trên, bên dưới và phía sau các đồ vật trong phòng này.'),
        ['lesson', 'prep'],
        vocab('under', 'behind', 'in_front_of', 'between'),
        say('long', 'Find some clues, detective! Then come to my room.', 'Hãy tìm vài manh mối đi, thám tử! Rồi sang phòng bác nhé.'),
      ] },
    ],
    idle: [say('long', 'Look in, on, under and behind things, detective.', 'Hãy xem bên trong, bên trên, bên dưới và phía sau các đồ vật, thám tử ạ.')],
  };
  T.cabinet = {
    room: 'trophy', x: 10, y: 1.55, prop: 'cabinet', w: 3.2, h: 1.1, label: 'Tủ kính',
    beats: [
      { id: 'cab_look', steps: [
        nar('Bạn xem xét tủ kính. Cánh tủ mở toang, bên trong chỉ còn chiếc đế gỗ.'),
        say('me', 'The cabinet is open. The lock is not broken.', 'Tủ đang mở. Ổ khoá không bị hỏng.'),
        vocab('lock', 'broken'),
        mcq('c1_lock', '“The lock is not broken.” Điều này cho thấy gì?', [
          ['Ai đó mở tủ bằng chìa khoá, hoặc tủ đã không được khoá.', 1],
          ['Ai đó đã phá ổ khoá.', '“not broken” là KHÔNG bị hỏng. Ổ khoá vẫn còn nguyên.'],
          ['Tủ chưa hề được mở.', 'Câu trước nói “The cabinet is open”: tủ đang mở.'],
        ], { words: ['lock', 'broken'] }),
        ['clue', 'cabinet'],
      ] },
    ],
    idle: [nar('Tủ kính trống rỗng. Ổ khoá vẫn còn nguyên.')],
  };
  T.chip = {
    room: 'trophy', x: 11.6, y: 3, spot: 'chip', label: 'Vật lấp lánh',
    beats: [
      { id: 'chip_look', steps: [
        nar('Có thứ gì đó lấp lánh trên tấm thảm.'),
        say('me', 'There is a small gold piece on the floor.', 'Có một mảnh vàng nhỏ trên sàn.'),
        vocab('piece', 'floor'),
        fill('c1_infront', 'The gold piece is ___ the cabinet.', ['in front of'], ['in front of', 'behind', 'between'],
          'Mảnh vàng nằm ngay phía trước tủ: “in front of”. “behind” là phía sau, “between” là ở giữa hai vật.', { words: ['in_front_of', 'piece'] }),
        say('me', 'Is it a piece of the trophy?', 'Có phải là một mảnh của chiếc cúp không nhỉ?'),
        ['clue', 'chip'],
      ] },
    ],
  };
  T.footprint = {
    room: 'trophy', x: 12.3, y: 7.1, spot: 'print', label: 'Vết bẩn',
    beats: [
      { id: 'print_look', steps: [
        nar('Gần cửa ra vào có một vết bẩn trên thảm.'),
        say('me', 'It is a shoe print! There is mud on it.', 'Là một dấu giày! Trên đó có bùn.'),
        vocab('shoe_print', 'mud'),
        fill('c1_nextdoor', 'The shoe print is ___ the door.', ['next to'], ['next to', 'under', 'in'],
          'Dấu giày nằm bên cạnh cửa: “next to”. “under” là ở dưới, “in” là ở trong.', { words: ['next_to', 'shoe_print'] }),
        mcq('c1_stars', 'Nhìn kỹ dấu giày trong hình. Trên đó có gì?', [
          ['There are stars on it.', 1],
          ['There are stripes on it.', '“stripes” là các đường sọc. Trong hình là những ngôi sao: “stars”.'],
          ['There are circles on it.', '“circles” là hình tròn. Trong hình là những ngôi sao: “stars”.'],
        ], { art: 'footprint', words: ['star'] }),
        say('me', "The shoe print is small. Is it a student's shoe?", 'Dấu giày nhỏ. Có phải giày của một học sinh không?'),
        ['clue', 'footprint'],
      ] },
    ],
  };
  T.table = {
    room: 'trophy', x: 4.5, y: 4.6, prop: 'phototable', w: 2.6, h: 1.3, label: 'Cái bàn',
    beats: [
      { id: 'table_look', steps: [
        nar('Trên bàn là những cuốn album ảnh của trường. Bạn cúi xuống nhìn gầm bàn.'),
        say('me', 'There is something under the table!', 'Có thứ gì đó dưới gầm bàn!'),
        order('c1_cap', 'Xếp thành câu: “Nắp ống kính ở dưới gầm bàn.”', 'The lens cap is under the table.', { words: ['lens_cap', 'under'] }),
        vocab('lens_cap', 'camera'),
        mcq('c1_camera', 'A lens cap is a part of a ___.', [
          ['camera', 1],
          ['cabinet', '“cabinet” là tủ trưng bày. Nắp ống kính là bộ phận của máy ảnh: “camera”.'],
          ['key', '“key” là chìa khoá. Nắp ống kính là bộ phận của máy ảnh: “camera”.'],
        ], { art: 'lens_cap', words: ['camera', 'lens_cap'] }),
        say('me', 'Somebody was here with a camera.', 'Ai đó đã ở đây với một chiếc máy ảnh.'),
        ['clue', 'lens_cap'],
      ] },
    ],
    idle: [nar('Chiếc bàn bày album ảnh của trường. Gầm bàn giờ không còn gì.')],
  };
  T.window = {
    room: 'trophy', x: 4.5, y: 0.5, prop: 'window', w: 2, h: 0.7, flat: true, label: 'Cửa sổ',
    idle: [say('me', 'The window is closed and locked. So somebody came in at the door.', 'Cửa sổ đóng và khoá. Vậy là ai đó đã vào bằng cửa chính.')],
  };
  T.photos = {
    room: 'trophy', x: 15.3, y: 0.5, prop: 'photos', w: 2.6, h: 0.7, flat: true, label: 'Ảnh các đội',
    idle: [say('me', 'The football team is between the basketball team and the art club.', 'Ảnh đội bóng đá nằm giữa ảnh đội bóng rổ và ảnh câu lạc bộ mỹ thuật.'), vocab('between', 'team')],
  };

  // Library
  T.hoa = {
    room: 'library', x: 5.8, y: 3.2, npc: 'hoa', label: 'Ms. Hoa',
    beats: [
      { id: 'hoa_talk', title: 'Ask where she was', when: ['ch>=2'], steps: [
        say('hoa', 'Hello, detective. Please be quiet. This is a library.', 'Chào em, thám tử. Em giữ yên lặng nhé. Đây là thư viện.'),
        vocab('library', 'quiet'),
        say('me', 'Where were you this afternoon?', 'Chiều nay cô ở đâu ạ?'),
        mcq('c2_listen_hoa', 'Nghe cô Hoa trả lời. Từ 4:30 đến 5:30 cô ở đâu?', [
          ['Ở cuộc họp giáo viên', 1],
          ['Ở trong thư viện', 'Cô nói “at a teachers’ meeting”: ở cuộc họp giáo viên, không phải ở thư viện.'],
          ['Ở căng tin', 'Căng tin là “canteen”. Cô nói “a teachers’ meeting”.'],
        ], { listen: "I was at a teachers' meeting from four thirty to five thirty.", speaker: 'hoa', words: ['meeting'] }),
        say('hoa', "I was at a teachers' meeting from 4:30 to 5:30.", 'Cô đi họp giáo viên từ 4:30 đến 5:30.'),
        ['stmt', 'hoa_meeting'],
        order('c2_knownam', 'Hỏi cô Hoa: “Cô có biết bạn Nam không ạ?”', 'Do you know Nam?'),
        say('hoa', 'Yes, I do. Nam is a new student. He is quiet and clever.', 'Có chứ. Nam là học sinh mới. Em ấy ít nói và thông minh.'),
        say('hoa', 'He often reads books about robots here.', 'Em ấy thường đọc sách về rô-bốt ở đây.'),
        mcq('c2_quiet', '“Nam is quiet and clever.” Nam là người thế nào?', [
          ['Ít nói và thông minh', 1],
          ['Tự tin và thân thiện', 'Tự tin là “confident”, thân thiện là “friendly”.'],
          ['Nhút nhát và cao', 'Nhút nhát là “shy”, cao là “tall”.'],
        ], { words: ['quiet', 'clever'] }),
      ] },
      { id: 'hoa_again', title: 'Ask about five o’clock', when: ['ch>=4', 'beat:hoa_talk'], steps: [
        write('c4_w_hoa', 'Viết câu hỏi bằng tiếng Anh: “Lúc 5 giờ có ai ở trong thư viện không?” (gợi ý: Was anybody …?)', "Was anybody in the library at five o'clock?",
          ["Was {|there }{anybody|anyone|somebody|someone} in the library at {five|5|5:00}{ o'clock| p.m.|}?", "At {five|5|5:00}{ o'clock| p.m.|}, was {|there }{anybody|anyone|somebody|someone} in the library?"]),
        say('hoa', "No. I closed the library at 4:30. Nobody was in the library at five o'clock.", 'Không. Cô đóng cửa thư viện lúc 4:30. Lúc 5 giờ không có ai trong thư viện cả.'),
        ['stmt', 'hoa_closed'],
        mcq('c4_nobody', '“Nobody was in the library.” Câu này nghĩa là gì?', [
          ['Không có ai trong thư viện.', 1],
          ['Có ai đó trong thư viện.', 'Có ai đó là “somebody”. “Nobody” là không ai cả.'],
          ['Mọi người đều ở trong thư viện.', 'Mọi người là “everybody”. “Nobody” là không ai cả.'],
        ]),
      ] },
    ],
    idle: [say('hoa', 'Please be quiet in the library.', 'Em giữ yên lặng trong thư viện nhé.')],
  };

  // Art room
  T.lan = {
    room: 'art', x: 4.2, y: 3.3, npc: 'lan', label: 'Lan', when: ['!ch>=5'],
    beats: [
      { id: 'lan_talk', title: 'Ask where she was', when: ['ch>=2'], steps: [
        say('lan', "Hi. I'm Lan. I'm in the art club.", 'Chào cậu. Tớ là Lan. Tớ ở câu lạc bộ mỹ thuật.'),
        say('lan', "I'm painting a banner for Sports Day.", 'Tớ đang vẽ băng rôn cho Ngày hội thể thao.'),
        vocab('art_room', 'banner', 'paint'),
        nar('Bạn để ý: Lan nhỏ người, tóc đen dài, và trên lưng là một chiếc ba lô màu xanh.'),
        vocab('backpack'),
        order('c2_where_lan', 'Hỏi Lan: “Chiều nay cậu ở đâu?”', 'Where were you this afternoon?'),
        say('lan', 'I was in the art room all afternoon.', 'Tớ ở phòng mỹ thuật cả buổi chiều.'),
        ['stmt', 'lan_art'],
        mcq('c2_did_lan', 'Hỏi Lan: “Hôm nay cậu có vào phòng truyền thống không?” Chọn câu đúng.', [
          ['Did you go into the trophy room today?', 1],
          ['Did you went into the trophy room today?', 'Sau “Did” là động từ nguyên mẫu: go, không phải went.'],
          ['Do you went into the trophy room today?', 'Hỏi việc đã qua phải dùng “Did”, và sau đó là động từ nguyên mẫu “go”.'],
        ]),
        say('lan', "No, I didn't. I didn't go into the trophy room today.", 'Không. Hôm nay tớ không vào phòng truyền thống.'),
        ['stmt', 'lan_notroom'],
      ] },
      { id: 'lan_shoes', title: 'Look at her shoes', when: ['ch>=3', 'beat:lan_talk'], steps: [
        say('lan', "My shoes? I'm wearing sandals today.", 'Giày của tớ á? Hôm nay tớ đi dép xăng đan.'),
        order('c3_lan_sandals', 'Xếp thành câu: “Hôm nay bạn ấy đi dép xăng đan.”', 'She is wearing sandals today.', { also: ['Today she is wearing sandals.'] }),
        say('me', "There are no stars on her sandals. The shoe print is not Lan's.", 'Dép của bạn ấy không có hình ngôi sao. Dấu giày không phải của Lan.'),
        ['flag', 'shoes_lan'],
      ] },
      { id: 'lan_confront', title: 'Show her the key book', when: ['ch>=4', 'clue:key_log', 'beat:lan_talk'], steps: [
        say('lan', 'Hi again. Do you have more questions?', 'Lại là cậu à. Cậu còn câu hỏi nào nữa không?'),
        ['ch', { id: 'c4_lan', type: 'contra', q: 'Lời khai nào của Lan trái với chứng cứ? Chọn một lời khai và một chứng cứ.',
          stmts: ['lan_art', 'lan_notroom'], evid: ['key_log', 'gold_paint', 'footprint'], stmt: ['lan_notroom', 'lan_art'], ev: ['key_log'],
          why: 'Sổ mượn chìa khoá ghi Lan mượn chìa khoá tủ cúp lúc 4:00 và trả lúc 4:20. Vậy Lan đã rời phòng mỹ thuật và đã vào phòng truyền thống: cả hai lời khai của Lan đều không đúng.' }],
        say('lan', "OK… I'm sorry. I borrowed the key at four o'clock.", 'Thôi được… Tớ xin lỗi. Tớ đã mượn chìa khoá lúc 4 giờ.'),
        say('lan', 'I drew the trophy for my banner. Then I returned the key at 4:20.', 'Tớ vẽ lại chiếc cúp cho băng rôn. Rồi tớ trả chìa khoá lúc 4:20.'),
        say('lan', "Oh no! I didn't lock the cabinet!", 'Ôi không! Tớ đã không khoá tủ!'),
        fill('c4_didnt', 'Lan ___ lock the cabinet.', ["didn't"], ["didn't", "doesn't", "wasn't"], 'Việc đã qua + động từ thường → phủ định dùng “didn’t” + động từ nguyên mẫu.'),
        say('lan', "But I didn't take the trophy! At five o'clock I was at the canteen. Here is my receipt.", 'Nhưng tớ không lấy chiếc cúp! Lúc 5 giờ tớ ở căng tin. Hoá đơn của tớ đây.'),
        vocab('canteen', 'receipt'),
        ['doc', 'receipt'],
        read('c4_receipt', 'receipt', [
          q('c4_receipt1', 'What did Lan buy?', [['A milk tea', 1], ['A robot kit', 'Hoá đơn ghi “1 milk tea”: một ly trà sữa.'], ['A tube of glue', 'Hoá đơn ghi “1 milk tea”: một ly trà sữa.']]),
          q('c4_receipt2', 'What time was Lan at the canteen?', [['At 4:55 p.m.', 1], ['At 4:20 p.m.', '4:20 là giờ Lan trả chìa khoá. Hoá đơn ghi 4:55.'], ['At 5:30 p.m.', 'Hoá đơn ghi 4:55 p.m.']]),
        ], { words: ['receipt', 'canteen'] }),
        ['clue', 'receipt'], ['stmt', 'lan_truth'], ['flag', 'lan_truth'],
        say('me', "So Lan wasn't near the art room at five o'clock.", 'Vậy là lúc 5 giờ Lan không ở gần phòng mỹ thuật.'),
      ] },
    ],
    idle: [say('lan', "Sorry, I'm painting.", 'Xin lỗi, tớ đang vẽ.')],
  };
  T.glue_table = {
    room: 'art', x: 13.4, y: 3.2, prop: 'arttable', w: 2.8, h: 1.2, label: 'Bàn vẽ',
    beats: [
      { id: 'glue_look', when: ['ch>=3'], steps: [
        say('me', 'There is a tube of glue on the table. It is open.', 'Có một tuýp keo dán trên bàn. Nó đang mở.'),
        vocab('glue'),
        fill('c3_onglue', 'There is gold paint ___ the tube.', ['on'], ['on', 'under', 'between'], 'Sơn dính trên bề mặt tuýp keo nên dùng “on”.'),
        mcq('c3_strong', 'Trên tuýp ghi “STRONG GLUE”. Người ta dùng loại keo này để làm gì?', [
          ['To fix broken things', 1],
          ['To paint a banner', 'Vẽ băng rôn thì dùng sơn (paint), không dùng keo.'],
          ['To clean the floor', '“clean the floor” là lau sàn. Keo không dùng để lau sàn.'],
        ], { words: ['glue', 'broken'] }),
        nar('Keo dán sắt, dính sơn vàng. Ai đó đã cố dán lại một thứ gì đó màu vàng.'),
        ['clue', 'glue'],
      ] },
    ],
    idle: [nar('Chiếc bàn vẽ bừa bộn giấy, bút và một tuýp keo.')],
  };
  T.paints = {
    room: 'art', x: 16.4, y: 1.55, prop: 'paints', w: 2.4, h: 1, label: 'Kệ sơn',
    beats: [
      { id: 'paint_look', when: ['ch>=3'], steps: [
        say('me', 'Red, blue, white… and gold paint.', 'Đỏ, xanh, trắng… và sơn vàng kim.'),
        ['lesson', 'pres_cont'],
        fill('c3_painting', 'Look! Lan ___ a banner now.', ['is painting'], ['is painting', 'paints', 'painting'], 'Có “Look!” và “now”: việc đang diễn ra, dùng is + V-ing.', { words: ['paint', 'banner'] }),
        mcq('c3_samegold', 'Sơn vàng dính trên tuýp keo giống hệt sơn vàng trên kệ. Điều này cho thấy gì?', [
          ['Ai đó đã dùng cả keo và sơn vàng ngay trong phòng này.', 1],
          ['Lan chắc chắn là người lấy cúp.', 'Chưa đủ chứng cứ. Ai vào phòng mỹ thuật cũng dùng được sơn và keo.'],
          ['Keo dán vốn có màu vàng.', 'Keo trong suốt. Màu vàng trên tuýp là do sơn dính vào.'],
        ], { words: ['gold'] }),
        ['clue', 'gold_paint'],
      ] },
    ],
    idle: [nar('Kệ để sơn và cọ vẽ của câu lạc bộ mỹ thuật.')],
  };
  T.box = {
    room: 'art', x: 13.4, y: 5.4, prop: 'box', w: 1.7, h: 1.1, label: 'Chiếc hộp lớn',
    beats: [
      { id: 'box_open', when: ['flag:accused'], steps: [
        nar('Bạn mở chiếc hộp lớn. Dưới lớp quần áo cũ là…'),
        say('me', 'The trophy! It is here!', 'Chiếc cúp! Nó ở đây!'),
        mcq('c5_handle', 'Nhìn chiếc cúp trong hình. Câu nào tả đúng?', [
          ['The handle is broken.', 1],
          ['The trophy is empty.', '“empty” là trống rỗng, dùng cho tủ hay hộp. Trong hình, quai cúp bị gãy.'],
          ['The trophy is behind the box.', 'Chiếc cúp ở TRONG hộp (in the box), không phải phía sau hộp.'],
        ], { art: 'trophy', words: ['handle', 'broken'] }),
        ['clue', 'trophy'],
        say('me', 'I must take it back to Ms. Mai.', 'Mình phải mang nó về cho cô Mai.'),
      ] },
    ],
    idle: [nar('Một chiếc hộp lớn ghi “OLD CLOTHES — Drama Club” (quần áo cũ của câu lạc bộ kịch). Chưa có lý do gì để lục nó.')],
  };

  // Playground
  T.phong = {
    room: 'playground', x: 6.3, y: 5.5, npc: 'phong', label: 'Phong', when: ['!ch>=5'],
    beats: [
      { id: 'phong_talk', title: 'Ask where he was', when: ['ch>=2'], steps: [
        say('phong', "Hey! I'm Phong from 6B. We are the champions!", 'Này! Tớ là Phong lớp 6B. Bọn tớ là nhà vô địch!'),
        say('phong', "Is the trophy really missing? Oh no! That's our trophy!", 'Chiếc cúp mất thật à? Ôi không! Đó là cúp của bọn tớ mà!'),
        say('me', 'Where were you this afternoon?', 'Chiều nay cậu ở đâu?'),
        mcq('c2_listen_phong', 'Nghe Phong trả lời. Chiều nay Phong đã làm gì?', [
          ['Đá bóng ở sân trường', 1],
          ['Chơi bóng rổ trong nhà thể chất', 'Phong nói “football” (bóng đá) và “in the playground” (ở sân trường).'],
          ['Đọc sách ở thư viện', 'Phong nói “I played football”: tớ đã đá bóng.'],
        ], { listen: 'I was here in the playground. I played football from four thirty to five thirty.', speaker: 'phong', words: ['playground'] }),
        say('phong', 'I was here in the playground. I played football from 4:30 to 5:30.', 'Tớ ở ngay sân trường này. Tớ đá bóng từ 4:30 đến 5:30.'),
        ['stmt', 'phong_yard'],
        fill('c2_played', 'Phong ___ football this afternoon.', ['played'], ['played', 'plays', 'play'], 'Việc đã xong trong chiều nay: quá khứ đơn, play → played.'),
        say('phong', 'Look at my boots. There is a lot of mud in the playground today!', 'Nhìn giày tớ này. Hôm nay sân trường nhiều bùn lắm!'),
        mcq('c2_friendly', 'Phong hay cười và thích nói chuyện với mọi người. Phong là người…', [
          ['friendly', 1],
          ['shy', '“shy” là nhút nhát, trái với tính Phong.'],
          ['quiet', '“quiet” là ít nói. Phong nói rất nhiều.'],
        ], { words: ['friendly'] }),
      ] },
      { id: 'phong_shoes', title: 'Look at his shoes', when: ['ch>=3', 'beat:phong_talk'], steps: [
        say('phong', 'My boots? OK! Look.', 'Giày của tớ á? Được thôi! Xem đi.'),
        fill('c3_phong_is', 'Phong ___ wearing football boots.', ['is'], ['is', 'are', 'am'], '“Phong” là một người (he) nên dùng “is”.'),
        say('me', 'They are big. There are circles on the bottom, not stars.', 'Giày to. Dưới đế có hình tròn, không phải ngôi sao.'),
        ['flag', 'shoes_phong'],
      ] },
      { id: 'phong_again', title: 'Ask about football', when: ['ch>=4', 'beat:phong_talk'], steps: [
        order('c4_who_with', 'Hỏi Phong: “Cậu đã đá bóng với ai?”', 'Who did you play football with?'),
        say('phong', "Er… with Minh. But it's a secret! Please don't tell his team.", 'Ờ… với Minh. Nhưng đó là bí mật! Đừng nói với đội của cậu ấy nhé.'),
        ['stmt', 'phong_minh'],
      ] },
    ],
    idle: [say('phong', 'Do you want to play football?', 'Cậu có muốn đá bóng không?')],
  };

  // Gym
  T.minh = {
    room: 'gym', x: 9.5, y: 4.2, npc: 'minh', label: 'Minh', when: ['!ch>=5'],
    beats: [
      { id: 'minh_talk', title: 'Ask where he was', when: ['ch>=2'], steps: [
        say('minh', "Hi! I'm Minh. I'm the captain of the 6A football team.", 'Chào! Tớ là Minh. Tớ là đội trưởng đội bóng lớp 6A.'),
        vocab('captain', 'team', 'gym'),
        say('minh', 'We are a great team. We can win tomorrow!', 'Bọn tớ là một đội tuyệt vời. Ngày mai bọn tớ có thể thắng!'),
        mcq('c2_minh_char', 'Minh nói về đội mình rất mạnh dạn. Từ nào tả Minh đúng nhất?', [
          ['confident', 1],
          ['shy', '“shy” là nhút nhát. Minh nói rất mạnh dạn.'],
          ['quiet', '“quiet” là ít nói. Minh nói to và nhiều.'],
        ], { words: ['confident'] }),
        say('me', 'Where were you from 4:30 to 5:30?', 'Từ 4:30 đến 5:30 cậu ở đâu?'),
        say('minh', 'I was in the gym from 4:30 to 5:30. I was alone.', 'Tớ ở nhà thể chất từ 4:30 đến 5:30. Tớ ở một mình.'),
        ['stmt', 'minh_gym'],
        vocab('alone'),
        say('me', 'Do you like the trophy?', 'Cậu có thích chiếc cúp không?'),
        say('minh', "No, I don't! The name of 6B is on it. We lost the final last month.", 'Không! Trên đó ghi tên lớp 6B. Tháng trước bọn tớ thua trận chung kết.'),
        vocab('final'),
        mcq('c2_lost', 'Vì sao Minh không thích chiếc cúp?', [
          ['Because 6A lost the final last month.', 1],
          ['Because the trophy is old.', 'Minh không nói chiếc cúp cũ. Cậu ấy nói “We lost the final”.'],
          ["Because he doesn't like football.", 'Minh là đội trưởng đội bóng, cậu ấy rất thích bóng đá.'],
        ], { words: ['final'] }),
        say('minh', "But I didn't take it!", 'Nhưng tớ không lấy nó!'),
      ] },
      { id: 'minh_shoes', title: 'Look at his shoes', when: ['ch>=3', 'beat:minh_talk'], steps: [
        order('c3_shoes_ask', 'Hỏi Minh: “Tớ xem giày của cậu được không?”', 'Can I see your shoes?'),
        say('minh', 'My shoes? OK. Look.', 'Giày của tớ á? Được. Xem đi.'),
        mcq('c3_minh_shoes', 'Minh đang đi giày thể thao trắng. Câu nào đúng?', [
          ['Minh is wearing white trainers.', 1],
          ['Minh wearing white trainers.', 'Câu này thiếu “is”.'],
          ['Minh are wearing white trainers.', '“Minh” là một người (he) nên dùng “is”, không dùng “are”.'],
        ], { words: ['trainers'] }),
        say('minh', 'They are size 39. There are stripes on the bottom.', 'Giày cỡ 39. Dưới đế có các đường sọc.'),
        vocab('stripe'),
        nar('Giày của Minh to và có sọc. Dấu giày ở hiện trường thì nhỏ và có hình ngôi sao.'),
        ['flag', 'shoes_minh'],
      ] },
      { id: 'minh_confront', title: 'Tell him what Phong said', when: ['ch>=4', 'stmt:phong_minh', 'beat:minh_talk'], steps: [
        ['ch', { id: 'c4_minh', type: 'contra', q: 'Lời khai của Minh trái với điều gì? Chọn lời khai và điều bác bỏ nó.',
          stmts: ['minh_gym'], evid: ['phong_minh', 'key_log', 'hoa_meeting'], stmt: 'minh_gym', ev: ['phong_minh'],
          why: 'Minh nói mình ở nhà thể chất một mình, nhưng Phong nói hai bạn đá bóng cùng nhau ở sân trường.' }],
        say('minh', "OK, OK! I wasn't in the gym. I was in the playground with Phong.", 'Thôi được rồi! Tớ không ở nhà thể chất. Tớ ở sân trường với Phong.'),
        say('minh', "He is very good at football. He helped me. I didn't want my team to know.", 'Cậu ấy đá bóng rất giỏi. Cậu ấy giúp tớ tập. Tớ không muốn đội tớ biết.'),
        ['stmt', 'minh_truth'],
        write('c4_w_minh', 'Viết bằng tiếng Anh: “Minh đã không ở trong nhà thể chất.”', "Minh wasn't in the gym.", ["Minh {wasn't|was not} {in|at} the gym."]),
        ['flag', 'minh_truth'],
      ] },
    ],
    idle: [say('minh', 'I must practise for tomorrow.', 'Tớ phải tập cho ngày mai.')],
  };

  // Guard's room
  T.long2 = {
    room: 'guard', x: 6.5, y: 3.6, npc: 'long', label: 'Mr. Long', when: ['ch>=2', '!ch>=5'],
    beats: [
      { id: 'long_talk', title: 'Ask what he saw', steps: [
        say('long', 'Come in, detective.', 'Vào đi, thám tử.'),
        mcq('c2_where_long', 'Hỏi bác Long: “Lúc 4:30 bác ở đâu ạ?” Chọn câu đúng.', [
          ['Where were you at 4:30?', 1],
          ['Where was you at 4:30?', '“you” luôn đi với “were”, không đi với “was”.'],
          ['Where are you at 4:30?', '“are” là hiện tại. Lúc 4:30 đã qua nên dùng quá khứ “were”.'],
        ]),
        say('long', 'I was in the trophy room. I saw the trophy in the cabinet at 4:30.', 'Bác ở phòng truyền thống. Bác thấy chiếc cúp trong tủ lúc 4:30.'),
        ['stmt', 'long_430'],
        ['lesson', 'past'],
        say('long', 'At 5:30 I went back to lock the door. The cabinet was empty!', 'Lúc 5:30 bác quay lại để khoá cửa. Tủ kính trống không!'),
        ['stmt', 'long_530'],
        order('c2_didsee', 'Hỏi bác Long: “Bác có thấy ai không ạ?”', 'Did you see anybody?'),
        say('long', "Yes! At about five o'clock I saw a student near the art room.", 'Có! Khoảng 5 giờ bác thấy một học sinh gần phòng mỹ thuật.'),
        say('long', "The student was short and had a blue backpack. I didn't see the face.", 'Bạn ấy thấp và đeo ba lô xanh. Bác không nhìn thấy mặt.'),
        ['stmt', 'long_student'],
        mcq('c2_student', 'Học sinh mà bác Long nhìn thấy trông thế nào?', [
          ['Short, with a blue backpack', 1],
          ['Tall, with a blue backpack', '“tall” là cao. Bác Long nói “short”: thấp.'],
          ['Short, with a red backpack', '“red” là màu đỏ. Bác Long nói “blue”: màu xanh.'],
        ], { words: ['backpack'] }),
        write('c2_w_where', 'Viết câu hỏi bằng tiếng Anh: “Lúc 5 giờ bác ở đâu?”', "Where were you at five o'clock?",
          ["Where were you at {five|5|5:00}{ o'clock| p.m.|}{|, Mr. Long|, sir}?", "At {five|5|5:00}{ o'clock| p.m.|}, where were you{|, Mr. Long|, sir}?", "{Mr. Long|Sir}, where were you at {five|5|5:00}{ o'clock| p.m.|}?"]),
        say('long', 'I was in the playground. I watered the plants.', 'Bác ở sân trường. Bác tưới cây.'),
      ] },
    ],
    idle: [say('long', 'Be careful, detective. And good luck!', 'Cẩn thận nhé, thám tử. Chúc cháu may mắn!')],
  };
  T.logbook = {
    room: 'guard', x: 10.5, y: 1.9, prop: 'gdesk', w: 3, h: 1, label: 'Bàn làm việc',
    beats: [
      { id: 'log_read', when: ['ch>=3'], steps: [
        say('long', 'This is the key book. Students write their names here.', 'Đây là sổ mượn chìa khoá. Học sinh ghi tên mình vào đây.'),
        ['doc', 'key_log'],
        vocab('borrow', 'return', 'key'),
        read('c3_log', 'key_log', [
          q('c3_log1', 'Who borrowed the trophy cabinet key?', [['Lan', 1], ['Minh', 'Minh mượn chìa khoá “gym” (nhà thể chất).'], ['Ms. Hoa', 'Cô Hoa mượn chìa khoá “library” (thư viện).']]),
          q('c3_log2', 'What time did Lan return the key?', [['At 4:20 p.m.', 1], ['At 4:00 p.m.', '4:00 là giờ MƯỢN (cột Time). Giờ TRẢ nằm ở cột “Returned”.'], ['At 1:35 p.m.', '1:35 là giờ Minh trả chìa khoá nhà thể chất.']]),
          q('c3_log3', 'Lúc 4:30 chiếc cúp vẫn còn trong tủ. Vậy điều nào đúng?', [['Lan trả chìa khoá trước khi chiếc cúp biến mất.', 1], ['Lan giữ chìa khoá đến 5:30.', 'Sổ ghi Lan trả chìa khoá lúc 4:20.'], ['Hôm nay không ai mượn chìa khoá tủ cúp.', 'Sổ ghi Lan mượn chìa khoá “trophy cabinet” lúc 4:00.']]),
        ], { words: ['borrow', 'return'] }),
        say('long', 'Lan often borrows keys for the art club. She is a careful girl.', 'Lan hay mượn chìa khoá cho câu lạc bộ mỹ thuật. Con bé cẩn thận lắm.'),
        ['clue', 'key_log'],
      ] },
    ],
    idle: [nar('Trên bàn có một cuốn sổ và một màn hình ghi “CAMERA 2 — NO SIGNAL”. Camera hành lang hỏng từ tuần trước.')],
  };
  T.keys = {
    room: 'guard', x: 14.5, y: 0.5, prop: 'keyboard', w: 2, h: 0.7, flat: true, label: 'Bảng chìa khoá',
    idle: [say('me', 'There are a lot of keys here. The cabinet key is between the gym key and the library key.', 'Ở đây có rất nhiều chìa khoá. Chìa khoá tủ nằm giữa chìa khoá nhà thể chất và chìa khoá thư viện.')],
  };
  T.rack = {
    room: 'gym', x: 16, y: 6.2, prop: 'rack', w: 2, h: 1, label: 'Giá để bóng',
    idle: [say('me', 'There are a lot of footballs and basketballs here.', 'Ở đây có rất nhiều bóng đá và bóng rổ.')],
  };
  T.robot_books = {
    room: 'library', x: 14.5, y: 4.4, prop: 'shelf', w: 3, h: 0.9, label: 'Kệ sách',
    idle: [say('me', 'Books about robots! There is a photo of a robot kit in this book.', 'Sách về rô-bốt! Trong cuốn này có ảnh một bộ lắp ráp rô-bốt.')],
  };

  // ---- chapters ------------------------------------------------------------------------------------
  C.chapters = [
    {
      title: 'The Crime Scene', titleVi: 'Hiện trường',
      recap: 'Chiều thứ Năm, ngay trước Ngày hội thể thao, chiếc cúp vàng biến mất khỏi tủ kính ở phòng truyền thống. Cô Mai nhờ bạn điều tra. Việc đầu tiên là xem xét hiện trường.',
      goals: [
        { text: 'Đến phòng truyền thống và nói chuyện với bác Long', done: ['beat:long_scene'],
          hints: ['Ra khỏi lớp 6A bằng cửa ở góc dưới bên trái. Phòng truyền thống (Trophy Room) nằm ngay cạnh lớp.', 'Ở hành lang, đi sang phải đến cánh cửa ghi “Trophy Room” rồi đi vào. Bác Long đứng giữa phòng, nhấn E để nói chuyện.'] },
        { text: 'Tìm 4 manh mối trong phòng truyền thống', done: ['clue:cabinet', 'clue:chip', 'clue:footprint', 'clue:lens_cap'],
          hints: ['Bác Long dặn: hãy xem bên trong, bên trên, bên dưới và phía sau đồ vật. Thử tủ kính, sàn nhà, cái bàn và khu vực gần cửa.', 'Bốn chỗ cần soi: tủ kính sát tường trên; vật lấp lánh trước tủ; cái bàn bên trái; vết bẩn cạnh cửa ra vào.'] },
      ],
      end: [
        nar('📱 Điện thoại rung. Cô Mai gọi.'),
        say('mai', 'Well done, detective! You found four clues.', 'Giỏi lắm, thám tử! Em đã tìm được bốn manh mối.'),
        mcq('c1_sum', 'Theo các manh mối ở hiện trường, điều nào đúng?', [
          ['Somebody was in the trophy room with a camera.', 1],
          ['Somebody broke the lock.', 'Ổ khoá không bị hỏng: “The lock is not broken.”'],
          ['The trophy is under the table.', 'Dưới gầm bàn là nắp ống kính (lens cap), không phải chiếc cúp.'],
        ]),
        say('mai', 'Now we need to talk to people. Where were they this afternoon?', 'Giờ chúng ta cần nói chuyện với mọi người. Chiều nay họ đã ở đâu?'),
        ['lesson', 'was_were'],
        say('mai', "First, go to Mr. Long's room. It is next to the playground.", 'Trước tiên, em hãy đến phòng bác Long. Phòng đó ở cạnh sân trường.'),
        vocab('playground'),
        ['chapter'],
      ],
    },
    {
      title: 'The Witnesses', titleVi: 'Thẩm vấn',
      recap: 'Ở hiện trường bạn tìm thấy: tủ kính mở nhưng ổ khoá còn nguyên, một mảnh vàng, một dấu giày nhỏ hình ngôi sao dính bùn, và một nắp ống kính máy ảnh. Giờ là lúc hỏi xem chiều nay mỗi người đã ở đâu.',
      goals: [
        { text: 'Hỏi bác Long ở phòng bảo vệ', done: ['stmt:long_student'],
          hints: ['Phòng bảo vệ nằm cạnh sân trường. Từ hành lang, đi xuống cửa dưới để ra sân.', 'Ra sân trường (Playground), đi hết sang bên phải và vào cửa “Guard”.'] },
        { text: 'Hỏi cô Hoa ở thư viện', done: ['stmt:hoa_meeting'],
          hints: ['Thư viện (Library) nằm trên hành lang, giữa phòng truyền thống và phòng mỹ thuật.', 'Ở hành lang, vào cánh cửa thứ ba từ trái sang, ghi “Library”. Cô Hoa đứng gần quầy.'] },
        { text: 'Hỏi Minh ở nhà thể chất và Phong ở sân trường', done: ['stmt:minh_gym', 'stmt:phong_yard'],
          hints: ['Phong đang ở sân trường. Nhà thể chất (Gym) nằm bên trái sân trường.', 'Ra sân trường: Phong đứng gần khung thành. Đi hết sang trái, vào cửa “Gym” để gặp Minh.'] },
        { text: 'Hỏi Lan ở phòng mỹ thuật và Nam ở lớp 6A', done: ['stmt:lan_notroom', 'stmt:nam_library'],
          hints: ['Phòng mỹ thuật (Art Room) là cánh cửa ngoài cùng bên phải hành lang. Nam ở trong lớp 6A.', 'Lan đứng cạnh tấm băng rôn trong phòng mỹ thuật. Nam đứng ở phía bên phải lớp 6A.'] },
      ],
      end: [
        nar('📱 Cô Mai gọi.'),
        say('mai', 'Good work! Now we have four suspects and two witnesses.', 'Làm tốt lắm! Giờ chúng ta có bốn nghi phạm và hai nhân chứng.'),
        vocab('suspect', 'witness'),
        mcq('c2_witness', '“Witness” là ai?', [
          ['Người nhìn thấy hoặc biết điều gì đó về vụ việc', 1],
          ['Người bị nghi là đã gây ra vụ việc', 'Đó là “suspect” (nghi phạm).'],
          ['Người đi điều tra vụ việc', 'Đó là “detective” (thám tử).'],
        ], { words: ['witness', 'suspect'] }),
        mcq('c2_who2', 'Bác Long thấy một học sinh thấp, đeo ba lô xanh. Trong bốn nghi phạm, ai như vậy?', [
          ['Lan and Nam', 1],
          ['Minh and Phong', 'Minh và Phong đều cao (tall).'],
          ['Lan and Minh', 'Lan thì đúng, nhưng Minh cao (tall) và không đeo ba lô xanh.'],
        ]),
        say('mai', 'But we need evidence. Look at books, notices and shoes.', 'Nhưng chúng ta cần chứng cứ. Em hãy xem sổ sách, thông báo và giày dép.'),
        vocab('evidence'),
        ['chapter'],
      ],
    },
    {
      title: 'The Evidence', titleVi: 'Chứng cứ',
      recap: 'Bác Long thấy chiếc cúp lúc 4:30; lúc 5:30 thì tủ đã trống. Khoảng 5 giờ bác thấy một học sinh thấp, đeo ba lô xanh gần phòng mỹ thuật. Lan và Nam đều thấp và có ba lô xanh. Minh nói ở nhà thể chất một mình, Phong đá bóng ở sân, Lan nói ở phòng mỹ thuật cả chiều, Nam nói ở thư viện lúc 5 giờ. Lời nói thì chưa đủ: cần chứng cứ.',
      goals: [
        { text: 'Xem sổ mượn chìa khoá ở phòng bảo vệ', done: ['clue:key_log'],
          hints: ['Bác Long giữ một cuốn sổ ghi ai mượn chìa khoá nào.', 'Vào phòng bảo vệ, soi chiếc bàn làm việc sát tường trên.'] },
        { text: 'Đọc bảng tin và tờ thông báo ở hành lang', done: ['clue:notice', 'clue:poster'],
          hints: ['Trên tường hành lang có một bảng tin lớn và một tờ giấy dán cạnh cửa thư viện.', 'Bảng tin nằm giữa hành lang, phía trên. Tờ thông báo nằm ngay bên phải cửa “Library”.'] },
        { text: 'Tìm chứng cứ trong phòng mỹ thuật', done: ['clue:glue', 'clue:gold_paint'],
          hints: ['Hãy xem kỹ những gì đặt trên bàn và trên kệ trong phòng mỹ thuật.', 'Soi chiếc bàn vẽ ở giữa phòng (có tuýp keo) và kệ sơn sát tường trên, bên phải.'] },
        { text: 'Xem giày của bốn bạn: Minh, Phong, Lan, Nam', done: ['flag:shoes_minh', 'flag:shoes_phong', 'flag:shoes_lan', 'clue:star_shoes'],
          hints: ['Dấu giày ở hiện trường nhỏ và có hình ngôi sao. Hãy nói chuyện lại với từng bạn.', 'Minh ở nhà thể chất, Phong ở sân trường, Lan ở phòng mỹ thuật, Nam ở lớp 6A. Chọn “Look at his/her shoes”.'] },
        { text: 'Kiểm tra máy ảnh của lớp 6A', done: ['clue:camera'],
          hints: ['Nắp ống kính ở hiện trường là của một chiếc máy ảnh. Lớp 6A có một chiếc máy ảnh dùng chung.', 'Vào lớp 6A, soi chiếc kệ sát tường bên phải.'] },
      ],
      end: [
        nar('📱 Cô Mai gọi.'),
        say('mai', 'Wow! You found a lot of evidence.', 'Ồ! Em đã tìm được rất nhiều chứng cứ.'),
        say('mai', "But some people didn't tell the truth. Let's find the lies.", 'Nhưng có vài người đã không nói thật. Chúng ta hãy tìm ra những lời nói dối.'),
        ['lesson', 'past_neg'],
        say('mai', 'Talk to Lan, Phong and Minh again. And ask Ms. Hoa about the library.', 'Em hãy nói chuyện lại với Lan, Phong và Minh. Và hỏi cô Hoa về thư viện nữa.'),
        ['chapter'],
      ],
    },
    {
      title: 'The Deduction', titleVi: 'Lập luận',
      recap: 'Chứng cứ đã có: sổ ghi Lan mượn chìa khoá tủ lúc 4:00 và trả lúc 4:20; thứ Năm thư viện đóng cửa lúc 4:30; có cuộc thi ảnh với giải thưởng là bộ rô-bốt; tuýp keo dính sơn vàng trong phòng mỹ thuật; giày của Nam nhỏ, có hình ngôi sao; máy ảnh lớp do Nam mượn, ảnh cuối lúc 4:47 chụp chiếc cúp trên bàn. Giờ hãy đối chiếu lời khai với chứng cứ.',
      goals: [
        { text: 'Đối chất với Lan về sổ mượn chìa khoá', done: ['flag:lan_truth'],
          hints: ['Lan nói hôm nay không vào phòng truyền thống. Có chứng cứ nào nói khác không?', 'Vào phòng mỹ thuật, chọn “Show her the key book”. Ghép lời khai “I didn’t go into the trophy room today” với “key book”.'] },
        { text: 'Hỏi lại Phong, rồi đối chất với Minh', done: ['flag:minh_truth'],
          hints: ['Phong đá bóng ở sân từ 4:30 đến 5:30. Cậu ấy đá với ai?', 'Hỏi Phong ở sân trường trước (“Ask about football”), sau đó vào nhà thể chất gặp Minh.'] },
        { text: 'Hỏi cô Hoa: lúc 5 giờ có ai trong thư viện không', done: ['stmt:hoa_closed'],
          hints: ['Nam nói lúc 5 giờ mình ở thư viện. Cô Hoa là người biết rõ nhất.', 'Vào thư viện, nói chuyện với cô Hoa và chọn “Ask about five o’clock”.'] },
        { text: 'Về lớp 6A, cùng cô Mai xếp lại dòng thời gian', done: ['flag:timeline'],
          hints: ['Khi đã xong ba việc trên, cô Mai sẽ giúp bạn sắp xếp mọi sự kiện.', 'Về lớp 6A và nói chuyện với cô Mai.'] },
      ],
      end: [
        say('mai', 'I think we know the answer now.', 'Cô nghĩ giờ chúng ta đã biết câu trả lời.'),
        say('mai', 'Everybody is coming to our classroom. Come back, detective!', 'Mọi người đang đến lớp mình. Em quay về nhé, thám tử!'),
        ['chapter'],
      ],
    },
    {
      title: 'The Truth', titleVi: 'Sự thật',
      recap: 'Lan thừa nhận đã mượn chìa khoá và quên khoá tủ, nhưng lúc 4:55 bạn ấy ở căng tin. Minh và Phong đá bóng cùng nhau ở sân trường. Chỉ còn lời khai của Nam là sai: lúc 5 giờ thư viện đã đóng cửa. Mọi người đang tập trung ở lớp 6A để nghe kết luận của bạn.',
      goals: [
        { text: 'Về lớp 6A và chỉ ra ai đã lấy chiếc cúp', done: ['flag:accused'],
          hints: ['Ai có lời khai sai, có đôi giày khớp với dấu giày, và đã mượn máy ảnh?', 'Nói chuyện với cô Mai ở lớp 6A.'] },
        { text: 'Tìm chiếc cúp', done: ['clue:trophy'],
          hints: ['Nam nói đã giấu chiếc cúp trong một chiếc hộp lớn ở phòng mỹ thuật.', 'Vào phòng mỹ thuật, soi chiếc hộp lớn nằm phía dưới bàn vẽ.'] },
        { text: 'Viết báo cáo vụ án cùng cô Mai', done: ['flag:report'],
          hints: ['Mang chiếc cúp về cho cô Mai.', 'Về lớp 6A và nói chuyện với cô Mai.'] },
      ],
      end: [
        say('nam', "I'm really sorry, everybody.", 'Tớ thật sự xin lỗi mọi người.'),
        say('long', 'I can fix the handle. The trophy will be ready for Sports Day.', 'Bác sửa được cái quai. Chiếc cúp sẽ kịp cho Ngày hội thể thao.'),
        say('minh', "It's OK, Nam. You can take photos of our team tomorrow!", 'Không sao đâu Nam. Ngày mai cậu chụp ảnh cho đội bọn tớ nhé!'),
        say('mai', 'Well done, detective. You found the truth!', 'Giỏi lắm, thám tử. Em đã tìm ra sự thật!'),
        nar('Chiếc cúp được dán lại cẩn thận và trở về tủ kính, lần này được khoá kỹ. Ngày hội thể thao diễn ra đúng hẹn. Còn Nam thì hiểu rằng nói thật ngay từ đầu bao giờ cũng dễ hơn.'),
        ['finish'],
      ],
    },
  ];
})();
