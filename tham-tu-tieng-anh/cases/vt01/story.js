// Add-on case VT01 "The Fish on the Hook" — the story: who stands where, what they say, the challenges, two chapters.
// English of Units 1–4 only (present simple and continuous, there is / are, prepositions, have / has for looks,
// comparatives). No past tense, no must. Nobody is hurt; the girl who takes the fish says sorry.
// Written for "Tự điều tra" from the start: nobody says where to go, the narrator says only what the eye sees,
// thinking questions (deduce) have no lead-in, the child shows a card to Bong ("Đưa ra…"), and the decision
// takes two cards of different kinds. As the practice case it also tells how the new tools work (never where).
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.vt01;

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
  // The film before the case (js/core/opening.js): early on Sunday Grandma Lua goes out to the front of her shop;
  // a black figure comes in by the back door, pulls the stool to the hook, climbs up and goes off with the fish.
  // Every black figure has the same shape, so nothing shows that it is a child.
  C.opening = {
    room: 'vt_shop', when: ['Sunday, 6:30 am', 'Chủ nhật, 6 giờ 30 sáng'], light: 0.12,
    cast: {
      lua: { x: 9.6, y: 4.0, dir: 'down' },
      culprit: { x: 18.4, y: 2, dir: 'left', hidden: true },
    },
    items: {
      hook: { prop: 'vt_hook', x: 16.4, y: 0.55, w: 0.9, h: 0.8 },
      fish: { prop: 'vt_fish', x: 16.4, y: 0.7, w: 0.5, h: 0.7, lift: 0.4 },
      stool: { prop: 'stool', x: 12.0, y: 3.4, w: 0.7, h: 0.7 },
    },
    steps: [
      ['line', 'Sunday morning. Grandma Lua opens her shop.', 'Sáng Chủ nhật. Bà Lụa mở cửa tiệm.'],
      ['walk', 'lua', [[9.4, 6.2], [9.2, 8.4]], 1.6],
      ['hide', 'lua'], ['sfx', 'door'],
      ['line', 'The dried fish is on the hook, next to the back door.', 'Con cá khô treo trên móc, cạnh cửa sau.'],
      ['line', 'The back door is open…', 'Cửa sau đang mở…'],
      ['sfx', 'tense'], ['show', 'culprit'],
      ['line', 'Somebody comes in!', 'Có ai đó đi vào!'],
      ['walk', 'culprit', [[15.0, 3.4], [12.6, 3.6]], 1.6],
      ['take', 'culprit', 'stool'],
      ['walk', 'culprit', [[16.9, 2.5]], 1.4],
      ['put', 'stool', 17.3, 1.8],
      ['line', 'Up on the stool…', 'Trèo lên ghế…'],
      ['wobble', 'fish'], ['sfx', 'creak'],
      ['take', 'culprit', 'fish'],
      ['line', 'The fish is not on the hook now!', 'Giờ con cá không còn trên móc nữa!'],
      ['walk', 'culprit', [[18.4, 2]], 1.8],
      ['hide', 'culprit'], ['sfx', 'steps'],
      ['line', 'And the stool stays under the hook.', 'Còn chiếc ghế đẩu thì nằm lại dưới cái móc.'],
      ['wait', 0.5], ['clear'],
    ],
  };

  C.intro = [
    nar('Sáng Chủ nhật, bác Nga, công an phường, rủ bạn đi cùng tới tiệm tạp hoá của bà Lụa, ở cuối một con phố nhỏ có cây cầu bắc qua con mương.'),
    say('nga', 'Hello, detective! I am Mrs. Nga. I am a police officer.', 'Chào cháu, thám tử! Bác là Nga. Bác là công an.'),
    ['flag', 'vt01_met_nga'],
    say('nga', 'We have some cases for the young detectives. Here is your first case!', 'Bác có mấy vụ án dành cho các thám tử nhí. Đây là vụ đầu tiên của cháu!'),
    vocab('grocery'),
    say('lua', 'Oh, detective! My dried fish! It is not on the hook!', 'Ôi, thám tử! Con cá khô của bà! Nó không còn trên móc nữa!'),
    vocab('dried_fish', 'hook'),
    mcq('vt_q_missing', 'Nghe bà Lụa nói. Thứ gì không còn trên móc?', [
      ['Con cá khô.', 1],
      ['Cái ghế đẩu.', '“stool” mới là cái ghế đẩu. Bà nói “My dried fish”: con cá khô của bà.'],
      ['Chiếc dép của bà.', '“sandal” mới là chiếc dép. Bà nói “My dried fish”: con cá khô của bà.'],
    ], { listen: 'My dried fish! It is not on the hook!', speaker: 'lua', words: ['dried_fish', 'hook'] }),
    say('lua', 'Everybody in the street says: it is Vang, the dog next door!', 'Cả phố đều bảo: là con Vàng, con chó nhà bên!'),
    ['stmt', 'lua_vang'],
    // How the new tools work (never where to look): the practice case says it once.
    say('nga', 'Detectives look at everything. Little things are important!', 'Thám tử thì nhìn mọi thứ. Những thứ nhỏ rất quan trọng!'),
    nar('Bác Nga dặn: dấu vết không tự kêu “ở đây này”. Cháu cứ đi khắp nơi, bấm vào mọi thứ: người, đồ đạc, bức tường, cả sàn nhà, rồi tự so, tự nghĩ. Không ai chỉ đường cho cháu cả.'),
    nar('Bí quá thì bấm nút gợi ý ở dưới màn hình (phím H): bác Nga sẽ giúp từng chút một, nhưng mỗi lần hỏi có thể bị trừ vài sao của vụ. Thẻ trong sổ tay cũng dùng được: đứng cạnh một người, bấm “📤 Đưa ra…” (phím F) rồi chọn một thẻ để đưa cho người đó xem.'),
    ['flag', 'intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};
  // Things that are part of the room from the start but are not in the film (the film has its own hook, fish
  // and stool, which move): they show once the case has begun.
  const BEGUN = ['flag:intro'];

  // ---- inside the grocery ----
  T.vt_lua = {
    room: 'vt_shop', x: 9.6, y: 4.0, npc: 'lua', label: 'Bà Lụa',
    beats: [
      { id: 'vt_lua_talk', when: ['ch=1'], steps: [
        say('lua', 'Every day I sell rice, fish sauce, sweets… and my dried fish.', 'Ngày nào bà cũng bán gạo, nước mắm, bánh kẹo… và cả cá khô nữa.'),
        order('vt_ask_where', 'Hỏi bà: “Bà thường để con cá ở đâu ạ?”', 'Where do you usually put the fish?', { words: ['dried_fish'] }),
        say('lua', 'I always put it on the hook, next to the back door. It is very high, so the cats can’t get it.', 'Bà luôn treo nó trên cái móc cạnh cửa sau. Móc ở rất cao, nên lũ mèo không lấy được.'),
        vocab('high'),
        mcq('vt_q_hook', 'Nghe bà Lụa nói. Cái móc treo cá ở đâu?', [
          ['next to the back door', 1],
          ['behind the counter', '“behind the counter” (sau quầy) là chỗ bà để cái ghế đẩu. Cái móc ở “next to the back door”: cạnh cửa sau.'],
          ['under the window', 'Bà không nói gì về cửa sổ. Cái móc ở “next to the back door”: cạnh cửa sau.'],
        ], { listen: 'I always put it on the hook, next to the back door.', speaker: 'lua', words: ['hook'] }),
        say('lua', 'I open the shop at six. I am at the front with my vegetables. At seven, the fish is not there!', 'Bà mở cửa tiệm lúc sáu giờ, rồi ra phía trước bày rau. Đến bảy giờ thì con cá không còn nữa!'),
        say('lua', 'And look! My stool is always behind the counter. Now it is under the hook!', 'Mà cháu xem! Cái ghế đẩu của bà lúc nào cũng ở sau quầy. Giờ nó lại ở dưới cái móc!'),
        vocab('stool'),
        ['stmt', 'lua_stool'],
        ['lesson', 'vt_prep'],
      ] },
    ],
    idle: [say('lua', 'My poor fish! It is my lunch for Sunday.', 'Con cá tội nghiệp của bà! Đó là bữa trưa Chủ nhật của bà đấy.')],
  };
  T.vt_nga = {
    room: 'vt_shop', x: 5.4, y: 4.6, npc: 'nga', label: 'Bác Nga',
    idle: [say('nga', 'Look at everything, detective. Then think!', 'Nhìn mọi thứ đi cháu. Rồi nghĩ!')],
  };
  T.vt_chart = {
    room: 'vt_shop', x: 14.4, y: 0.55, prop: 'vt_chart', w: 1, h: 0.8, flat: true, label: 'Thước đo trên tường', when: BEGUN,
    beats: [
      { id: 'vt_chart_look', steps: [
        nar('Trên tường có một cái thước đo chiều cao bằng giấy, kẻ vạch bằng bút đỏ, chữ của bà Lụa.'),
        read('vt_read_chart', 'vt_heights', [
          q('vt_rc1', 'How tall is Tun?', [
            ['1 metre', 1],
            ['1.3 metres', '1,3 mét là chiều cao của Bống. Dòng của Tũn ghi “1 metre”: 1 mét.'],
            ['1.5 metres', '1,5 mét là cái móc treo cá. Dòng của Tũn ghi “1 metre”: 1 mét.'],
          ]),
          q('vt_rc2', 'Who is taller, Tun or Bong?', [
            ['Bong is taller than Tun.', 1],
            ['Tun is taller than Bong.', 'Tũn 1 mét, Bống 1,3 mét: Bống cao hơn. “Bong is taller than Tun.”'],
            ['Tun and Bong are the same.', 'Hai bạn không cao bằng nhau: 1 mét và 1,3 mét. Bống cao hơn.'],
          ]),
          q('vt_rc3', 'Is the hook higher than Bong?', [
            ['Yes, it is.', 1],
            ['No, it isn’t.', 'Cái móc ở 1,5 mét, Bống cao 1,3 mét: cái móc cao hơn. “Yes, it is.”'],
            ['Yes, she is.', 'Câu hỏi nói về cái móc (it), nên trả lời “Yes, it is.”'],
          ]),
        ], { words: ['high', 'smaller'] }),
      ] },
    ],
    idle: [nar('Thước đo chiều cao trên tường: Tũn 1 mét, Bống 1,3 mét, cái móc treo cá 1,5 mét.')],
  };
  T.vt_hook = {
    room: 'vt_shop', x: 16.4, y: 0.55, prop: 'vt_hook', w: 0.9, h: 0.8, flat: true, label: 'Cái móc', when: BEGUN,
    beats: [
      { id: 'vt_hook_look', steps: [
        nar('Một chiếc móc sắt gắn trên tường, cạnh cửa sau. Trên móc chỉ còn một đoạn dây ngắn. Bạn kiễng chân, giơ tay lên: vẫn còn thiếu một đoạn mới với tới.'),
        fill('vt_fill_next', 'The hook is ___ the back door.', ['next to'], ['next to', 'under', 'behind'],
          'Cái móc ở ngay cạnh cửa sau: “next to”. “under” là ở dưới, “behind” là ở đằng sau.', { words: ['hook'] }),
        ['clue', 'vf_hook'],
      ] },
    ],
    idle: [nar('Chiếc móc trống, cao 1,5 mét, cạnh cửa sau. Chỉ còn một đoạn dây ngắn.')],
  };
  T.vt_stool = {
    room: 'vt_shop', x: 17.3, y: 1.8, prop: 'stool', w: 0.7, h: 0.7, label: 'Ghế đẩu', when: BEGUN,
    beats: [
      { id: 'vt_stool_look', steps: [
        nar('Chiếc ghế đẩu gỗ đứng ngay dưới cái móc. Trên mặt ghế có một dấu dép ướt, nhỏ xíu. Giữa dấu dép có hình một bông hoa.'),
        nar('Bà Lụa tháo một chiếc dép của bà, đặt cạnh dấu dép.'),
        say('lua', 'Look! My sandal is bigger.', 'Cháu xem! Dép của bà to hơn.'),
        vocab('sandal', 'print'),
        ['lesson', 'vt_compare'],
        fill('vt_fill_smaller', 'The print is ___ than Grandma Lua’s sandal.', ['smaller'], ['smaller', 'bigger', 'taller'],
          'Dấu dép nhỏ hơn dép của bà Lụa: “smaller than”. “bigger” là to hơn, “taller” là cao hơn (nói về người, cây, nhà…).', { words: ['print', 'sandal', 'smaller'] }),
        ['clue', 'vf_print'],
        think('vt_q_stand', 'Đặt chiếc móc cạnh chiếc ghế đẩu. Câu nào đúng?', [
          ['Somebody stands on the stool and takes the fish.', 1],
          ['The fish falls from the hook.', 'Con cá rơi thì phải nằm dưới sàn, mà sàn không có con cá nào. Lại còn cái ghế bị kéo tới và dấu dép trên mặt ghế.'],
          ['Grandma Lua puts the stool there in the morning.', 'Bà Lụa nói ghế lúc nào cũng ở sau quầy, và dấu dép trên ghế nhỏ hơn dép của bà.'],
        ], { words: ['stool', 'hook'] }),
        say('nga', 'Good! Now you have cards in your notebook. You can show a card to people. Look at their faces!', 'Tốt lắm! Giờ cháu đã có thẻ trong sổ tay. Cháu có thể đưa thẻ cho mọi người xem. Nhìn nét mặt họ nhé!'),
      ] },
    ],
    idle: [nar('Chiếc ghế đẩu dưới cái móc. Dấu dép nhỏ có hình bông hoa vẫn còn trên mặt ghế.')],
  };
  T.vt_drops = {
    room: 'vt_shop', x: 17.9, y: 2.9, prop: 'vt_drops', w: 1.4, h: 0.6, flat: true, label: 'Nền nhà cạnh cửa sau', when: BEGUN,
    beats: [
      { id: 'vt_drops_look', steps: [
        nar('Trên nền xi măng có những giọt nước nhỏ, đã gần khô. Bạn cúi xuống ngửi: tanh mùi cá! Các giọt nước nối nhau từ chân ghế đẩu tới cửa sau.'),
        fill('vt_fill_between', 'There are small drops ___ the stool and the back door.', ['between'], ['between', 'on', 'behind'],
          '“between A and B” là ở giữa A và B. Các giọt nước nằm giữa cái ghế và cửa sau.', { words: ['stool'] }),
        ['clue', 'vf_drops'],
      ] },
    ],
    idle: [nar('Những giọt nước tanh mùi cá, từ chân ghế đẩu tới cửa sau.')],
  };

  // ---- the street in front of the shop ----
  T.vt_tun = {
    room: 'vt_street', x: 6.4, y: 4.6, npc: 'tun', label: 'Bé Tũn',
    beats: [
      { id: 'vt_tun_talk', when: ['ch>=2'], steps: [
        say('tun', 'Hello! I am Tun. I am five. Grandma Lua is my grandma!', 'Chào anh chị! Em là Tũn. Em năm tuổi. Bà Lụa là bà của em!'),
        order('vt_ask_tun', 'Hỏi Tũn: “Sáng nay em có ở trong tiệm của bà không?”', 'Are you in your grandma’s shop this morning?'),
        say('tun', 'No! I am here with Vang. Look at my new sandals! They are blue, and there is a red car on them.', 'Không ạ! Em ở ngoài này với con Vàng. Nhìn đôi dép mới của em này! Dép màu xanh, trên đó có một chiếc ô tô màu đỏ.'),
        ['stmt', 'tun_sandals'],
        nar('Bé Tũn giơ chân lên khoe đôi dép xanh bé xíu.'),
        mcq('vt_q_tun', 'Nhìn đôi dép của Tũn. Câu nào đúng?', [
          ['They are blue, with a red car on them.', 1],
          ['They are pink, with a flower on them.', 'Tũn nói dép của em “blue”: màu xanh, và có hình “a red car”: một chiếc ô tô đỏ.'],
          ['They are big and black.', 'Dép của Tũn bé xíu, màu xanh (“blue”), có hình chiếc ô tô đỏ.'],
        ], { listen: 'They are blue, and there is a red car on them.', speaker: 'tun', words: ['sandal'] }),
      ] },
    ],
    idle: [say('tun', 'Vroom! Vroom! My car is very fast!', 'Brừm! Brừm! Ô tô của em nhanh lắm!')],
  };
  T.vt_vang = {
    room: 'vt_street', x: 15.8, y: 3.0, npc: 'vang', label: 'Con Vàng',
    beats: [
      { id: 'vt_vang_look', steps: [
        nar('Con Vàng nằm trước cổng nhà bên, cạnh cái chuồng gỗ nhỏ. Thấy bé Tũn, nó đứng phắt dậy, ngoe nguẩy đuôi.'),
        say('vang', 'Woof! Woof!', 'Gâu! Gâu!'),
        say('tun', 'This is Vang, my friend. He is a good dog!', 'Đây là con Vàng, bạn của em. Nó ngoan lắm!'),
        nar('Con Vàng đứng lên hai chân sau, tì hai chân trước lên vai bé Tũn. Đầu nó mới tới cằm Tũn.'),
        mcq('vt_q_vang_size', 'Nhìn con Vàng đứng cạnh bé Tũn. Câu nào đúng?', [
          ['Vang is smaller than Tun.', 1],
          ['Vang is bigger than Tun.', 'Đứng lên hai chân sau, đầu con Vàng mới tới cằm Tũn: nó nhỏ hơn Tũn, “smaller than”.'],
          ['Vang is taller than Grandma Lua.', 'Bà Lụa là người lớn, cao hơn cả Tũn. Con Vàng còn nhỏ hơn Tũn: “Vang is smaller than Tun.”'],
        ], { words: ['smaller'] }),
      ] },
    ],
    idle: [say('vang', 'Woof!', 'Gâu!')],
  };
  T.vt_paws = {
    room: 'vt_street', x: 9.0, y: 1.6, prop: 'vt_paws', w: 1.2, h: 0.6, flat: true, label: 'Bậc cửa tiệm',
    idle: [nar('Trên bậc cửa tiệm có mấy dấu chân chó lấm bùn, nhỏ và tròn.')],
  };
  T.vt_bong = {
    room: 'vt_street', x: 12.4, y: 6.4, npc: 'bong', label: 'Bé Bống', when: ['!shown:vf_print@vt_bong'],
    beats: [
      { id: 'vt_bong_talk', when: ['ch>=2'], steps: [
        nar('Bé Bống đang ngồi vẽ phấn trên vỉa hè. Cô bé có hai bím tóc ngắn, nhưng chỉ một bên có dây buộc tóc màu vàng. Chân Bống đi đôi dép nhựa màu hồng, nhỏ xíu.'),
        say('bong', 'Hi! I am Bong. I am eight. I live in that green house.', 'Chào anh chị! Em là Bống. Em tám tuổi. Nhà em là ngôi nhà màu xanh kia.'),
        mcq('vt_q_bong_look', 'Bé Bống trông thế nào? Chọn câu đúng.', [
          ['She has two short pigtails.', 1],
          ['She has long straight hair.', 'Tóc Bống không dài: cô bé buộc hai bím tóc ngắn, “two short pigtails”.'],
          ['She has a red cap.', 'Bống không đội mũ. Cô bé buộc hai bím tóc ngắn: “She has two short pigtails.”'],
        ], { words: ['sandal'] }),
        order('vt_ask_bong', 'Hỏi Bống: “Sáng nay em ở đâu?”', 'Where are you this morning?'),
        say('bong', 'I am at home all morning. I am not in Grandma Lua’s shop.', 'Cả buổi sáng em ở nhà. Em không vào tiệm của bà Lụa.'),
        ['stmt', 'bong_home'],
      ] },
    ],
    // "Đưa ra…": the small sandal print, once she says where she is.
    show: {
      vf_print: { when: ['stmt:bong_home'], steps: [
        nar('Bạn mở sổ tay, đưa cho Bống xem tấm thẻ dấu dép nhỏ trên mặt ghế đẩu.'),
        nar('Bống nhìn dấu dép. Rồi cô bé nhìn xuống chân mình và vội giấu chân ra sau. Trên quai mỗi chiếc dép hồng của Bống có một bông hoa nhỏ.'),
        think('vt_q_same', 'Đặt tấm thẻ dấu dép cạnh đôi dép của Bống. Câu nào đúng?', [
          ['The print and Bong’s sandals are the same: small, with a flower.', 1],
          ['The print is bigger than Bong’s sandals.', 'Dấu dép không to hơn: nó nhỏ, có hình bông hoa, giống hệt dép của Bống.'],
          ['The print is the same as Tun’s sandals.', 'Dép của Tũn có hình chiếc ô tô đỏ, không phải bông hoa.'],
        ], { words: ['print', 'sandal'] }),
        say('bong', 'I… I am busy now! Bye!', 'Em… em bận rồi! Chào anh chị!'),
        nar('Bống đứng bật dậy, chạy biến mất.'),
      ] },
      '*': [say('bong', 'What is that? I don’t know.', 'Cái gì thế ạ? Em không biết.')],
    },
    idle: [say('bong', 'I am busy. I am drawing a big fish… no, a big flower!', 'Em đang bận. Em đang vẽ một con cá to… à không, một bông hoa to!')],
  };

  // ---- under the bridge ----
  T.vt_box = {
    room: 'vt_bridge', x: 11.4, y: 2.4, prop: 'vt_kittens', w: 1.4, h: 1, label: 'Cái hộp các-tông',
    beats: [
      { id: 'vt_box_look', steps: [
        nar('Dưới gầm cầu, sát chân tường, có một cái hộp các-tông cũ lót khăn. Trong hộp có tiếng kêu rất khẽ.'),
        say('me', 'There are four small kittens in the box!', 'Có bốn chú mèo con trong hộp!'),
        vocab('kitten', 'bridge'),
        mcq('vt_q_kittens', 'Nghe thám tử nói. Có mấy chú mèo con trong hộp?', [
          ['four', 1],
          ['three', '“four” là bốn, không phải ba (three).'],
          ['five', '“four” là bốn, không phải năm (five).'],
        ], { listen: 'There are four small kittens in the box!', words: ['kitten'] }),
        nar('Cạnh lũ mèo con có một cái đầu cá khô đã gặm gần hết. Trên mép hộp vướng một sợi dây buộc tóc màu vàng.'),
        ['clue', 'vf_nest'],
      ] },
    ],
    idle: [nar('Bốn chú mèo con rúc vào nhau ngủ trong cái hộp cũ, cạnh một cái đầu cá khô.')],
  };
  T.vt_bong2 = {
    room: 'vt_bridge', x: 9.4, y: 3.6, npc: 'bong', label: 'Bé Bống', when: ['shown:vf_print@vt_bong'],
    idle: [nar('Bống ngồi thu lu cạnh cái hộp, mắt đỏ hoe, không nói gì.'), say('bong', 'Please go away…', 'Thám tử đi đi mà…')],
  };
  T.vt_wet = {
    room: 'vt_bridge', x: 3.4, y: 4.4, prop: 'vt_drops', w: 1.2, h: 0.6, flat: true, label: 'Mấy hòn đá ướt',
    idle: [nar('Trên mấy hòn đá ven bờ cũng có những giọt nước nhỏ, tanh mùi cá.')],
  };

  // ---- the two chapters ----------------------------------------------------------------------------
  // From level 1 the top bar shows the question (q, qVi); the goals stay hidden conditions that end the chapter.
  // hints2 = the three rungs of "Hỏi bác Nga" for each goal (a place, two cards, one piece); hints = level 0.
  C.chapters = [
    {
      title: 'The Empty Hook', titleVi: 'Chiếc móc trống',
      q: 'Where is the dried fish? Can Vang take it from the hook?',
      qVi: 'Con cá khô đâu rồi? Con Vàng có lấy được nó trên móc không?',
      recap: 'Sáng Chủ nhật, con cá khô treo trên móc cao ở tiệm tạp hoá của bà Lụa biến mất. Cả phố đổ cho con Vàng, con chó nhà bên. Bác Nga đưa bạn tới tiệm: đây là vụ đầu tiên trong Tủ vụ án của bác.',
      goals: [
        { text: 'Hỏi chuyện bà Lụa', done: ['beat:vt_lua_talk'],
          hints: ['Bà Lụa đứng trước quầy hàng trong tiệm.', 'Bấm vào bà Lụa, đứng trước quầy hàng ở giữa tiệm.'],
          hints2: [{ where: 'Chủ tiệm còn nhiều điều muốn kể với cháu.' }, { reveal: 'Nói chuyện với bà Lụa trước quầy hàng.' }] },
        { text: 'Xem cái móc và cái ghế đẩu', done: ['clue:vf_hook', 'clue:vf_print'],
          hints: ['Cái móc ở trên tường, cạnh cửa sau, phía bên phải tiệm. Cái ghế đẩu ở ngay dưới nó.', 'Bấm vào cái móc trên tường bên phải (cạnh cửa sau), rồi bấm vào cái ghế đẩu ngay bên dưới.'],
          hints2: [{ where: 'Ở góc tiệm cạnh cửa sau còn hai thứ cháu chưa xem kỹ.' }, { compare: ['lua_stool', 'vf_hook'] }, { reveal: 'Xem cái móc trên tường cạnh cửa sau, rồi xem cái ghế đẩu ngay dưới nó.' }] },
        { text: 'Ra phố xem con Vàng', done: ['beat:vt_vang_look'],
          hints: ['Con Vàng ở ngoài phố, trước cổng nhà bên cạnh tiệm.', 'Ra cửa trước của tiệm, bấm vào con Vàng ở bên phải, cạnh cái chuồng gỗ.'],
          hints2: [{ where: 'Cả phố đổ cho một con vật. Cháu đã nhìn nó tận mắt chưa?' }, { compare: ['vf_hook', 'lua_vang'] }, { reveal: 'Ra phố, bấm vào con Vàng ở trước cổng nhà bên.' }] },
      ],
      end: [
        nar('Bác Nga, bà Lụa và bạn đứng dưới chiếc móc trống. Ngoài cửa, con Vàng vẫn ngoe nguẩy đuôi.'),
        say('nga', 'Well, detective? Can Vang take the fish?', 'Thế nào, thám tử? Con Vàng có lấy được con cá không?'),
        think('vt_q_vang', 'Con Vàng có lấy được con cá trên móc không?', [
          ['No. The hook is very high, and Vang is smaller than Tun.', 1],
          ['Yes. Vang can stand up and take it.', 'Con Vàng đứng lên hai chân sau, đầu mới tới cằm Tũn (Tũn cao 1 mét). Cái móc cao 1,5 mét.'],
          ['Yes. Vang can stand on the stool.', 'Trên mặt ghế là dấu dép, không phải dấu chân chó.'],
        ], { words: ['high', 'smaller'] }),
        write('vt_w_vang', 'Ghi vào sổ tay. Viết câu: “Con Vàng không lấy con cá.”', 'Vang does not take the fish.', [
          '{Vang|The dog|Vang the dog} {does not|doesn’t} take the fish{| from the hook}{|, Grandma Lua|, Grandma}.',
          'It {is not|isn’t} Vang{|, Grandma Lua|, Grandma}.',
          '{Vang|The dog} {is not|isn’t} the {thief|one}.',
        ], { words: ['dried_fish'] }),
        say('lua', 'Oh, poor Vang! Sorry, Vang!', 'Ôi, con Vàng tội nghiệp! Xin lỗi mày nhé, Vàng!'),
        say('vang', 'Woof!', 'Gâu!'),
        ['chapter'],
      ],
    },
    {
      title: 'Small Sandals', titleVi: 'Đôi dép nhỏ',
      q: 'Who takes the fish? Where is it now?',
      qVi: 'Ai đã lấy con cá? Bây giờ con cá ở đâu?',
      recap: 'Cái móc treo cá cao 1,5 mét, con Vàng không với tới. Ai đó đã kéo ghế đẩu tới dưới cái móc và trèo lên: trên mặt ghế có một dấu dép ướt, nhỏ hơn dép của bà Lụa, giữa dấu dép có hình bông hoa.',
      goals: [
        { text: 'Hỏi chuyện bé Tũn và bé Bống ngoài phố', done: ['beat:vt_tun_talk', 'beat:vt_bong_talk'],
          hints: ['Bé Tũn chơi ô tô ở bên trái vỉa hè. Bé Bống ngồi vẽ phấn ở phía dưới, bên phải.', 'Ra phố, bấm vào bé Tũn (bên trái), rồi bấm vào bé Bống (đang vẽ phấn, phía dưới bên phải).'],
          hints2: [{ where: 'Ngoài phố có hai bạn nhỏ cháu chưa hỏi chuyện.' }, { reveal: 'Ra phố, hỏi chuyện bé Tũn và bé Bống.' }] },
        { text: 'Đưa tấm thẻ dấu dép nhỏ cho Bống xem', done: ['shown:vf_print@vt_bong'],
          hints: ['Bống nói cả sáng em ở nhà. Đưa tấm thẻ dấu dép nhỏ cho Bống xem.', 'Đứng cạnh bé Bống, bấm “📤 Đưa ra…” (phím F) rồi chọn tấm thẻ dấu dép nhỏ.'],
          hints2: [{ where: 'Một bạn nhỏ ngoài phố vừa kể cả sáng ở đâu. Thẻ nào trong sổ tay có thể làm bạn ấy giật mình?' }, { compare: ['vf_print', 'bong_home'] }, { reveal: 'Đưa tấm thẻ dấu dép nhỏ cho Bống xem.' }] },
        { text: 'Tìm xem con cá đã đi đâu', done: ['clue:vf_drops', 'clue:vf_nest'],
          hints: ['Nhìn kỹ nền nhà cạnh cửa sau của tiệm, rồi đi qua cửa sau ra gầm cầu.', 'Bấm vào nền nhà ngay cạnh cửa sau (bên phải tiệm). Rồi ra cửa sau, bấm vào cái hộp các-tông dưới gầm cầu.'],
          hints2: [{ where: 'Trong tiệm, gần cửa sau, nền nhà có gì đó. Rồi cửa sau dẫn đi đâu?' }, { compare: ['vf_drops', 'vf_hook'] }, { reveal: 'Xem nền nhà cạnh cửa sau, rồi qua cửa sau xem cái hộp dưới gầm cầu.' }] },
      ],
      end: [
        nar('Bà Lụa, bác Nga, bé Tũn và con Vàng cùng ra gầm cầu. Bống đứng cạnh cái hộp mèo con, cúi gằm mặt.'),
        say('lua', 'Detective, who takes my fish?', 'Thám tử ơi, ai đã lấy con cá của bà?'),
        // Accuse v2 with two kinds: the small sandal print with a flower (look) and the box under the bridge (place,
        // with the fish head and her yellow hair tie). The hook and the drops are true but show nobody: weak.
        ['ch', { id: 'vt_who', type: 'accuse', q: 'Ai đã lấy con cá khô trên móc? Chọn một người và những tấm thẻ chứng minh điều đó.',
          who: ['vang', 'tun', 'bong'], culprit: 'bong', whoQ: '1. Ai đã lấy con cá?',
          evid: ['vf_hook', 'vf_print', 'vf_drops', 'vf_nest'],
          groups: { object: ['vf_hook'], look: ['vf_print'], place: ['vf_drops', 'vf_nest'] },
          ev: ['vf_print', 'vf_nest'], weak: ['vf_hook', 'vf_drops'], need: 2,
          excludes: { vf_hook: ['vang'], vf_print: ['vang', 'tun'] },
          whyWho: {
            vang: ['Look at the hook again. How high is it?', 'Nhìn lại cái móc xem. Nó cao bao nhiêu?'],
            tun: ['Look at Tun’s sandals again.', 'Nhìn lại đôi dép của bé Tũn xem.'],
          },
          why: 'Đúng rồi! Dấu dép trên ghế nhỏ, có hình bông hoa, giống hệt đôi dép hồng của Bống (dép của Tũn có hình ô tô). Cái hộp dưới gầm cầu có cái đầu cá khô và sợi dây buộc tóc màu vàng, đúng chiếc Bống bị mất. Con Vàng thì không với tới cái móc cao 1,5 mét.' }],
        say('bong', 'Yes… it is me. I am sorry, Grandma Lua.', 'Vâng… là em ạ. Cháu xin lỗi bà Lụa.'),
        say('bong', 'The kittens are very hungry. Their mother is not here. I take the fish for them.', 'Lũ mèo con đói lắm. Mẹ chúng không ở đây. Cháu lấy con cá cho chúng ăn.'),
        nar('Bống kể: mấy hôm nay mèo mẹ không về. Bống lén mang sữa, mang cơm ra cho lũ mèo con. Sáng nay hết cơm, Bống nhìn thấy con cá trên móc, bèn kéo ghế trèo lên lấy.'),
        write('vt_w_sorry', 'Giúp Bống nói lời xin lỗi. Viết câu: “Cháu xin lỗi bà Lụa.”', 'I am sorry, Grandma Lua.', [
          '{I am|I’m} {|very |so }sorry{|, Grandma Lua|, Grandma|, Mrs. Lua}.',
          '{Grandma Lua|Grandma}, {I am|I’m} {|very |so }sorry.',
        ]),
        say('lua', 'Oh, Bong! You are a kind girl. But please ask me first!', 'Ôi, Bống! Cháu là đứa trẻ tốt bụng. Nhưng lần sau hỏi bà trước đã nhé!'),
        say('bong', 'Can I help you in the shop? I can sweep the floor every day!', 'Cháu phụ bà trông tiệm được không ạ? Ngày nào cháu cũng quét nhà được!'),
        say('lua', 'OK! Every day for one week. And the kittens… they can live in my shop!', 'Được! Mỗi ngày, trong một tuần. Còn lũ mèo con… chúng ở trong tiệm của bà được!'),
        say('tun', 'Kittens in our shop? Yay!', 'Mèo con ở trong tiệm nhà mình á? Hoan hô!'),
        say('vang', 'Woof! Woof!', 'Gâu! Gâu!'),
        say('nga', 'Good work, detective! You look, you think, and you find the answer. There are more cases in my cabinet at the police station.', 'Giỏi lắm, thám tử! Cháu tự nhìn, tự nghĩ, và tự tìm ra câu trả lời. Trong tủ ở đồn công an, bác còn nhiều vụ nữa đấy.'),
        nar('Từ hôm đó, tiệm tạp hoá có thêm bốn chú mèo con. Bống quét tiệm mỗi sáng, còn bé Tũn thì ngày nào cũng ngồi chơi với lũ mèo.'),
        ['finish'],
      ],
    },
  ];
})();
