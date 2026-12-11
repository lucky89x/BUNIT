// Case "The Bracelet in the Locked Room" — the story: who stands where, what they say, the challenges, the two chapters.
// Only the present simple is used (Global Success 6, Unit 2). Nobody is hurt; the "thief" is a cat.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.bracelet;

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
  // The film before the case (js/core/opening.js): Grandma locks her room, and something comes in.
  // shadow 'big': the culprit is shown only as a long blurry shadow on the floor, in the morning sun.
  C.opening = {
    room: 'bedroom', when: ['Sunday, 7:30 am', 'Chủ nhật, 7 giờ 30 sáng'], light: 0.1,
    cast: {
      hanh: { x: 6.2, y: 4.4, dir: 'down' },
      culprit: { x: 12.2, y: 1.25, dir: 'right', hidden: true, shadow: 'big' },
    },
    items: { ring: { prop: 'ring', x: 13.75, y: 1.9, w: 0.4, h: 0.25, lift: 0.72 } },
    steps: [
      ['line', 'Grandma goes to the bakery. She locks her door.', 'Bà ra tiệm bánh. Bà khoá cửa phòng.'],
      ['walk', 'hanh', [[4.4, 6], [4.4, 8.5]], 1.6],
      ['hide', 'hanh'], ['sfx', 'click'],
      ['line', 'The bracelet is on the table, next to the vase.', 'Chiếc vòng nằm trên bàn, cạnh lọ hoa.'],
      ['line', 'The window is open…', 'Cửa sổ đang mở…'],
      ['sfx', 'tense'], ['show', 'culprit'],
      ['line', 'A big black shadow!', 'Một cái bóng đen thật to!'],
      ['walk', 'culprit', [[13.5, 1.6]], 1.2],
      ['wobble', 'ring'], ['sfx', 'plop'], ['hide', 'ring'],
      ['line', 'Plop! Something falls into the water.', 'Tõm! Có thứ gì đó rơi xuống nước.'],
      ['walk', 'culprit', [[12.2, 1.25]], 1.6],
      ['hide', 'culprit'],
      ['line', 'The bracelet is not on the table now. And the door is locked!', 'Giờ chiếc vòng không còn trên bàn. Mà cửa thì vẫn khoá!'],
      ['wait', 0.5], ['clear'],
    ],
  };

  C.intro = [
    nar('Sáng Chủ nhật. Lan mời bạn đến nhà chơi. Nhà Lan ở phố Bạch Đằng, ngay cạnh nhà bạn: tiệm bánh ở phía trước, cả gia đình sống ở phía sau.'),
    say('lan', 'Welcome to my house, detective! This is the living room.', 'Chào mừng cậu đến nhà tớ, thám tử! Đây là phòng khách.'),
    vocab('living_room'),
    say('lan', 'This is my grandma. And this is Phong from class 6B. His house is next to my house.', 'Đây là bà tớ. Còn đây là Phong lớp 6B. Nhà bạn ấy ở cạnh nhà tớ.'),
    nar('Bà của Lan đứng trước ghế sofa, vẻ mặt rất lo lắng.'),
    say('hanh', 'Oh dear! My bracelet! It is not in my bedroom!', 'Ôi trời ơi! Chiếc vòng tay của bà! Nó không còn trong phòng ngủ của bà nữa!'),
    vocab('bracelet', 'bedroom'),
    mcq('b_missing', 'Bà nói: “My bracelet! It is not in my bedroom!” Chuyện gì đã xảy ra?', [
      ['Chiếc vòng tay của bà không còn trong phòng ngủ.', 1],
      ['Bà không tìm thấy phòng ngủ của mình.', '“bedroom” (phòng ngủ) vẫn ở đó. Thứ không thấy đâu là “bracelet” (vòng tay).'],
      ['Chiếc vòng tay của bà đang ở trong phòng ngủ.', 'Bà nói “is NOT in my bedroom”: KHÔNG ở trong phòng ngủ.'],
    ], { words: ['bracelet', 'bedroom'] }),
    say('phong', 'A case! I am a detective too. This time, I want to find the answer first!', 'Có vụ án! Tớ cũng là thám tử đấy. Lần này tớ muốn tìm ra đáp án trước!'),
    say('lan', 'Please help my grandma, detective. Talk to her. Then look at her bedroom.', 'Thám tử ơi, giúp bà tớ với. Cậu hỏi chuyện bà đi. Sau đó xem phòng ngủ của bà.'),
    ['flag', 'intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};

  // Living room
  T.b_hanh = {
    room: 'living', x: 8.6, y: 3.4, npc: 'hanh', label: 'Bà của Lan',
    beats: [
      { id: 'hanh_talk', when: ['ch=1'], steps: [
        order('b_where', 'Hỏi bà: “Bà thường để chiếc vòng ở đâu ạ?”', 'Where do you usually put your bracelet?', { words: ['bracelet'] }),
        say('hanh', 'Every morning I put it on the table next to the window.', 'Sáng nào bà cũng để nó trên cái bàn cạnh cửa sổ.'),
        vocab('next_to'),
        ['lesson', 'place'],
        say('hanh', 'Then I lock the door and go to the bakery. The key is always in my pocket.', 'Rồi bà khoá cửa và ra tiệm bánh. Chìa khoá lúc nào cũng ở trong túi áo bà.'),
        vocab('key'),
        mcq('b_lock', 'Nghe bà nói. Chìa khoá phòng của bà luôn ở đâu?', [
          ['Trong túi áo của bà.', 1],
          ['Trên cái bàn cạnh cửa sổ.', 'Cái bàn cạnh cửa sổ là chỗ bà để chiếc vòng. Chìa khoá thì “in my pocket”: trong túi áo.'],
          ['Ở tiệm bánh.', 'Bà ra tiệm bánh, nhưng chìa khoá thì “in my pocket”: trong túi áo của bà.'],
        ], { listen: 'The key is always in my pocket.', speaker: 'hanh', words: ['key'] }),
        say('me', 'Is there a second key?', 'Có chiếc chìa khoá thứ hai không ạ?'),
        say('hanh', 'Yes, there is. It is in the kitchen, in the cupboard.', 'Có cháu ạ. Nó ở trong bếp, trong cái tủ bếp.'),
        vocab('kitchen', 'cupboard'),
        say('phong', 'Aha! Tuan is in the kitchen every Sunday. He knows about that key!', 'A ha! Chủ nhật nào anh Tuấn cũng ở trong bếp. Anh ấy biết chỗ để chiếc chìa khoá đó!'),
        say('lan', 'Tuan is my cousin. He is fifteen. He helps in the bakery on Sundays.', 'Anh Tuấn là anh họ tớ. Anh ấy mười lăm tuổi. Chủ nhật nào anh cũng sang phụ tiệm bánh.'),
      ] },
    ],
    idle: [say('hanh', 'My bracelet is very old. It is from Lan’s grandpa.', 'Chiếc vòng của bà cũ lắm rồi. Đó là quà của ông nội Lan đấy.')],
  };
  T.b_lan = {
    room: 'living', x: 11.6, y: 3.4, npc: 'lan', label: 'Lan',
    idle: [say('lan', 'Grandma’s bedroom is next to the living room. The kitchen is there too.', 'Phòng ngủ của bà ở cạnh phòng khách. Nhà bếp cũng ở đằng kia.')],
  };
  T.b_phong = {
    room: 'living', x: 14.8, y: 4.8, npc: 'phong', label: 'Phong',
    idle: [say('phong', 'I am fast. You are slow, detective!', 'Tớ nhanh lắm. Còn cậu thì chậm, thám tử ạ!')],
  };
  T.b_cat = {
    room: 'living', x: 10.1, y: 3, prop: 'cat', w: 0.9, h: 0.5, label: 'Mèo Mướp',
    beats: [
      { id: 'cat_look', when: ['ch=1'], steps: [
        nar('Một con mèo mướp màu cam đang nằm ngủ ngon lành.'),
        say('lan', 'This is Muop, my cat. Muop is in front of the sofa.', 'Đây là Mướp, con mèo của tớ. Mướp đang nằm trước ghế sofa.'),
        vocab('sofa', 'in_front_of'),
        mcq('b_infront', 'Nhìn phòng khách. Mướp đang nằm ở đâu?', [
          ['in front of the sofa', 1],
          ['behind the sofa', '“behind” là đằng sau. Mướp nằm phía trước ghế, nên là “in front of”.'],
          ['on the sofa', '“on” là ở trên ghế. Mướp nằm dưới sàn, phía trước ghế: “in front of”.'],
        ], { words: ['sofa', 'in_front_of'] }),
        say('lan', 'Muop likes fish. And Muop likes quiet rooms.', 'Mướp thích cá. Và Mướp thích những căn phòng yên tĩnh.'),
      ] },
      { id: 'cat_feet', when: ['ch>=2', 'clue:br_flour'], steps: [
        nar('Bạn nhẹ nhàng nhấc một chân của Mướp lên xem. Bàn chân dính đầy bột trắng!'),
        say('me', 'Look at Muop’s feet. They are white!', 'Nhìn chân của Mướp này. Chúng trắng xoá!'),
        say('muop', 'Meow?', 'Meo?'),
      ] },
    ],
    idle: [nar('Mướp vẫn ngủ. Thỉnh thoảng cái đuôi khẽ ve vẩy.')],
  };

  // Grandma's bedroom
  T.b_table = {
    room: 'bedroom', x: 14.3, y: 1.9, prop: 'vasetable', w: 1.6, h: 0.9, label: 'Cái bàn cạnh cửa sổ',
    beats: [
      { id: 'table_look', when: ['ch=1'], steps: [
        nar('Phòng ngủ của bà rất gọn gàng. Cạnh cửa sổ có một cái bàn nhỏ. Trên bàn là một lọ hoa to.'),
        say('me', 'There is a table next to the window. There is a vase on the table.', 'Có một cái bàn cạnh cửa sổ. Có một lọ hoa trên bàn.'),
        vocab('vase'),
        ['lesson', 'there'],
        fill('b_there_are', 'There ___ flowers in the vase.', ['are'], ['are', 'is', 'am'], '“flowers” là số nhiều (nhiều bông hoa) nên dùng “There are”. “There is” đi với một vật, hoặc thứ không đếm được như bột, bụi.', { words: ['vase'] }),
        say('lan', 'Maybe the bracelet is under the table? Or behind the vase?', 'Hay là chiếc vòng ở dưới gầm bàn? Hay ở đằng sau lọ hoa?'),
        vocab('behind'),
        mcq('b_behind', 'Lan đoán chiếc vòng ở “behind the vase”. Nghĩa là ở đâu?', [
          ['Ở đằng sau lọ hoa.', 1],
          ['Ở dưới lọ hoa.', '“ở dưới” là “under”. “behind” là đằng sau.'],
          ['Ở trong lọ hoa.', '“ở trong” là “in”. “behind” là đằng sau.'],
        ], { words: ['behind', 'vase'] }),
        nar('Bạn cúi xuống nhìn gầm bàn, rồi ngó ra sau lọ hoa. Không có gì cả.'),
        say('me', 'No. It is not under the table. It is not behind the vase.', 'Không. Nó không ở dưới gầm bàn. Nó cũng không ở sau lọ hoa.'),
      ] },
      { id: 'table_again', when: ['ch>=2', 'clue:br_photo', 'clue:br_flour'], steps: [
        nar('Bạn quay lại cái bàn cạnh cửa sổ và nhìn thật kỹ mặt bàn. Lần này bạn biết mình tìm gì.'),
        say('me', 'There are small white footprints on the table! They go to the vase.', 'Có những dấu chân nhỏ màu trắng trên bàn! Chúng dẫn tới chỗ lọ hoa.'),
        order('b_in_vase', 'Xếp thành câu: “Có cái gì đó ở trong lọ hoa.”', 'There is something in the vase.', { words: ['vase'] }),
        nar('Bạn nhẹ nhàng nhấc bó hoa lên. Dưới đáy lọ có một vật màu xanh ngọc lấp lánh trong nước.'),
        write('b_w_found', 'Bạn reo lên báo tin vui. Viết câu: “Chiếc vòng ở trong lọ hoa.”', 'The bracelet is in the vase.',
          ['The bracelet{ is|’s} {in|inside} the {|flower }vase.', '{Grandma’s|Her|Your} bracelet is {in|inside} the {|flower }vase.', 'It{ is|’s} {in|inside} the vase.']),
        ['clue', 'br_bracelet'],
      ] },
    ],
    idle: [nar('Cái bàn nhỏ cạnh cửa sổ. Trên bàn có một lọ hoa to.')],
  };
  T.b_window = {
    room: 'bedroom', x: 12.2, y: 0.6, prop: 'barwindow', w: 2, h: 0.8, flat: true, label: 'Cửa sổ',
    beats: [
      { id: 'window_look', when: ['ch=1', 'beat:hanh_talk', 'beat:table_look'], steps: [
        nar('Cửa sổ mở hé để đón gió. Bên ngoài là khu vườn nhỏ sau nhà. Cửa sổ có song sắt chắc chắn.'),
        write('b_w_open', 'Ghi vào sổ tay. Viết câu: “Cửa sổ đang mở.”', 'The window is open.',
          ['The {|bedroom }window{ is|’s} open{| now}.', 'Grandma’s {|bedroom }window is open.', '{Her|The} window is open.']),
        say('me', 'But there are bars on the window.', 'Nhưng cửa sổ có song sắt.'),
        say('phong', 'A person can’t go between the bars. So it is the key. So it is Tuan!', 'Người thì không chui qua giữa các song sắt được. Vậy là dùng chìa khoá. Vậy là anh Tuấn!'),
        vocab('between'),
        ['clue', 'br_window'],
      ] },
    ],
    idle: [nar('Cửa sổ có song sắt, đang mở hé. Bên ngoài là khu vườn.')],
  };
  T.b_wardrobe = {
    room: 'bedroom', x: 16.6, y: 1.7, prop: 'wardrobe', w: 2, h: 1.1, label: 'Tủ quần áo',
    beats: [
      { id: 'wardrobe_look', when: ['ch=1'], steps: [
        say('lan', 'Grandma’s clothes are in the wardrobe. Her books are on the chest of drawers.', 'Quần áo của bà ở trong tủ quần áo. Sách của bà ở trên tủ ngăn kéo.'),
        vocab('wardrobe', 'chest_of_drawers'),
        mcq('b_wardrobe', 'Where are Grandma’s clothes?', [
          ['in the wardrobe', 1],
          ['on the chest of drawers', 'Trên tủ ngăn kéo (chest of drawers) là sách của bà. Quần áo ở trong “wardrobe”.'],
          ['under the bed', 'Lan không nói gì về gầm giường. Quần áo của bà ở “in the wardrobe”.'],
        ], { words: ['wardrobe', 'chest_of_drawers'] }),
        nar('Bạn mở tủ quần áo, kéo từng ngăn tủ. Chỉ có quần áo và sách. Không có chiếc vòng.'),
      ] },
    ],
    idle: [nar('Tủ quần áo của bà. Bên trong chỉ có quần áo xếp ngay ngắn.')],
  };

  // Kitchen
  T.b_tuan = {
    room: 'kitchen', x: 5.6, y: 3.1, npc: 'tuan', label: 'Anh Tuấn',
    beats: [
      { id: 'tuan_talk', when: ['ch=1', 'beat:hanh_talk'], steps: [
        say('tuan', 'Hi. I am Tuan. I am Lan’s cousin.', 'Chào em. Anh là Tuấn. Anh là anh họ của Lan.'),
        ['lesson', 'poss'],
        order('b_ask_tuan', 'Hỏi anh Tuấn: “Sáng Chủ nhật anh làm gì ạ?”', 'What do you do on Sunday mornings?'),
        say('tuan', 'I wash the dishes in the kitchen. Then I carry the bread to the shop.', 'Anh rửa bát trong bếp. Sau đó anh bê bánh mì ra cửa hàng.'),
        say('phong', 'You want a new phone, Tuan! And there is a key in this kitchen!', 'Anh đang muốn có điện thoại mới, anh Tuấn! Mà trong bếp này lại có một chiếc chìa khoá!'),
        say('tuan', 'I don’t go into Grandma’s bedroom. I never take her things!', 'Anh không vào phòng ngủ của bà. Anh không bao giờ lấy đồ của bà!'),
        mcq('b_tuan_never', 'Anh Tuấn nói: “I never take her things!” Câu này nghĩa là gì?', [
          ['Anh không bao giờ lấy đồ của bà.', 1],
          ['Thỉnh thoảng anh lấy đồ của bà.', '“thỉnh thoảng” là “sometimes”. “never” là không bao giờ.'],
          ['Anh luôn lấy đồ của bà.', '“luôn luôn” là “always”. “never” là không bao giờ.'],
        ]),
        fill('b_poss', 'I don’t go into ___ bedroom. (phòng ngủ của bà)', ['Grandma’s'], ['Grandma’s', 'Grandma', 'Grandmas'], 'Muốn nói “của bà” phải thêm ’s: Grandma’s bedroom.'),
        say('tuan', 'The second key is in the cupboard, behind the cups. Look at it, detective.', 'Chiếc chìa khoá thứ hai ở trong tủ bếp, sau mấy cái cốc. Em xem đi, thám tử.'),
        ['flag', 'tuan_ok'],
      ] },
    ],
    idle: [say('tuan', 'There are a lot of dishes on Sundays!', 'Chủ nhật nào cũng nhiều bát đĩa lắm!')],
  };
  T.b_cupboard = {
    room: 'kitchen', x: 12.6, y: 1.5, prop: 'cupboard', w: 2.2, h: 1, label: 'Tủ bếp',
    beats: [
      { id: 'cupboard_look', when: ['ch=1', 'flag:tuan_ok'], steps: [
        nar('Bạn mở tủ bếp. Sau mấy cái cốc có một chiếc chìa khoá nhỏ. Trên chìa khoá phủ một lớp bụi dày.'),
        say('me', 'The key is in the cupboard, behind the cups. There is a lot of dust on it.', 'Chìa khoá ở trong tủ bếp, sau mấy cái cốc. Trên đó có rất nhiều bụi.'),
        mcq('b_dust', 'Trên chiếc chìa khoá có rất nhiều bụi. Điều đó cho thám tử biết gì?', [
          ['Nobody uses this key.', 1],
          ['Tuan uses this key every Sunday.', 'Nếu tuần nào cũng có người cầm thì chìa khoá không thể phủ đầy bụi được.'],
          ['This key is new.', 'Chìa khoá mới thì sạch bóng. Bụi dày cho thấy nó nằm yên ở đây rất lâu rồi.'],
        ], { words: ['key'] }),
        ['clue', 'br_key'],
      ] },
    ],
    idle: [nar('Tủ bếp đựng cốc chén. Anh Tuấn là người hay mở tủ này nhất.')],
  };
  T.b_bowl = {
    room: 'kitchen', x: 15, y: 2.1, prop: 'bowl', w: 0.7, h: 0.5, flat: true, label: 'Cái bát của Mướp',
    beats: [
      { id: 'bowl_look', when: ['ch=1'], steps: [
        say('lan', 'This is Muop’s bowl. There is fish in the fridge for Muop.', 'Đây là cái bát của Mướp. Trong tủ lạnh có cá cho Mướp đấy.'),
        vocab('fridge'),
        mcq('b_between', 'Nhìn căn bếp. Cái bát của Mướp ở đâu?', [
          ['It is between the fridge and the cupboard.', 1],
          ['It is behind the fridge.', '“behind” là đằng sau. Cái bát nằm ở khoảng giữa hai cái tủ: “between”.'],
          ['It is on the cupboard.', '“on” là ở trên. Cái bát nằm dưới sàn, giữa tủ lạnh và tủ bếp: “between”.'],
        ], { words: ['between', 'fridge', 'cupboard'] }),
      ] },
    ],
    idle: [nar('Cái bát của Mướp. Trống trơn: Mướp ăn hết cá rồi.')],
  };
  T.b_flour = {
    room: 'kitchen', x: 11.9, y: 6.9, prop: 'flour', w: 1.4, h: 0.8, flat: true, label: 'Túi bột mì',
    beats: [
      { id: 'flour_look', when: ['ch>=2'], steps: [
        nar('Cạnh chân bàn bếp có một túi bột mì bị đổ từ sáng. Bột trắng vương đầy sàn. Bạn cúi xuống nhìn thật kỹ.'),
        say('tuan', 'Oh, the flour! It is on the floor. Sorry, it is my mistake.', 'Ôi, túi bột! Nó đổ ra sàn. Xin lỗi, là do anh bất cẩn từ sáng.'),
        say('me', 'Look! There are small footprints in the flour.', 'Nhìn này! Có những dấu chân nhỏ trong đám bột.'),
        vocab('footprint'),
        mcq('b_whose', 'Dấu chân bé xíu, tròn tròn, có bốn ngón. Đó là dấu chân của ai?', [
          ['They are a cat’s footprints.', 1],
          ['They are Tuan’s footprints.', 'Anh Tuấn mười lăm tuổi, chân to hơn thế nhiều. Dấu chân bé xíu này là của một con mèo.'],
          ['They are Grandma’s footprints.', 'Chân người lớn không bé xíu và tròn như vậy. Đây là dấu chân của một con mèo.'],
        ], { words: ['footprint'] }),
        ['clue', 'br_flour'],
      ] },
    ],
    idle: [nar('Một túi bột mì của tiệm bánh bị đổ cạnh chân bàn. Bột vương ra sàn. Chắc anh Tuấn chưa kịp dọn.')],
  };

  // Garden
  T.b_thuha = {
    room: 'garden', x: 13.4, y: 2.8, npc: 'thuha', label: 'Người phụ nữ cầm máy ảnh', when: ['ch>=2'],
    beats: [
      { id: 'thuha_talk', when: ['ch>=2'], steps: [
        say('thuha', 'Hello! I am Thu Ha. I am a reporter.', 'Chào các em! Chị là Thu Hà. Chị là phóng viên.'),
        say('thuha', 'I take photos of the old houses in Bach Dang Street.', 'Chị đang chụp ảnh những ngôi nhà cũ trên phố Bạch Đằng.'),
        order('b_ask_ha', 'Hỏi chị Thu Hà: “Chị có ảnh của ngôi nhà này không ạ?”', 'Do you have a photo of this house?'),
        say('thuha', 'Yes, I do. Look at this photo. It is from this morning.', 'Có chứ. Em xem bức ảnh này đi. Chị chụp sáng nay đấy.'),
        mcq('b_photo', 'Nhìn kỹ bức ảnh của chị Thu Hà. Câu nào đúng?', [
          ['There is a cat between the bars of the window.', 1],
          ['There is a boy behind the window.', 'Trong ảnh không có bạn nam nào cả. Ở giữa các song cửa sổ là một con mèo.'],
          ['There are two cats on the bench.', 'Trong ảnh chỉ có một con mèo, và nó ở chỗ cửa sổ, không phải trên ghế dài.'],
        ], { art: 'br_photo', words: ['between'] }),
        say('me', 'It is Muop! Muop goes into the bedroom through the window!', 'Là Mướp! Mướp chui vào phòng ngủ qua cửa sổ!'),
        ['clue', 'br_photo'],
        say('thuha', 'There is a paper bird next to the window too. It is not my bird.', 'Cạnh cửa sổ còn có một con chim giấy nữa. Không phải của chị đâu.'),
      ] },
    ],
    idle: [say('thuha', 'I like this old street. The houses are beautiful.', 'Chị thích con phố cũ này. Những ngôi nhà ở đây đẹp lắm.')],
  };
  T.b_sill = {
    room: 'garden', x: 15.4, y: 0.6, prop: 'br_pawwindow', w: 2, h: 0.8, flat: true, label: 'Cửa sổ phòng bà',
    idle: [nar('Cửa sổ phòng ngủ của bà, nhìn từ ngoài vườn. Song sắt rất chắc: người không chui qua được.')],
  };
  // The crane on the sill: a small thing of its own, gone once it is in the notebook.
  T.b_crane = {
    room: 'garden', x: 15.0, y: 1.3, prop: 'br_crane', w: 0.6, h: 0.4, flat: true, label: 'Con hạc giấy', when: ['!clue:br_crane'],
    beats: [
      { id: 'sill_look', when: ['ch>=2', 'clue:br_photo'], steps: [
        nar('Đây là cửa sổ phòng ngủ của bà, nhìn từ ngoài vườn. Trên bậu cửa có một con hạc gấp bằng giấy trắng. Trên cánh hạc có một chữ viết bằng mực xanh.'),
        say('me', 'A paper crane! There is a word on it: SAVE.', 'Một con hạc giấy! Trên đó có một chữ: SAVE.'),
        mcq('b_save', 'Chữ “SAVE” trên cánh hạc nghĩa là gì?', [
          ['cứu, giữ gìn', 1],
          ['bán đi', '“bán” là “sell”. “save” là cứu, giữ gìn.'],
          ['lấy trộm', '“lấy trộm” là “steal”. “save” là cứu, giữ gìn.'],
        ]),
        nar('Ai đã đặt con hạc ở đây? Và “cứu” cái gì? Bạn cẩn thận cất con hạc vào sổ tay.'),
        nar('Trên bậu cửa còn có mấy dấu chân nhỏ xíu màu trắng, dẫn vào trong phòng.'),
        ['clue', 'br_crane'],
      ] },
    ],
    idle: [nar('Trên bậu cửa sổ phòng bà có cái gì trăng trắng…')],
  };

  // ---- chapters -----------------------------------------------------------------------------------
  C.chapters = [
    {
      title: 'The Locked Room', titleVi: 'Căn phòng khoá kín',
      recap: 'Sáng Chủ nhật ở nhà Lan trên phố Bạch Đằng. Chiếc vòng tay của bà không còn trong phòng ngủ, dù bà luôn khoá cửa. Phong, bạn lớp 6B, cũng đòi phá án. Việc đầu tiên là hỏi chuyện bà và xem phòng ngủ.',
      goals: [
        { text: 'Hỏi chuyện bà của Lan, rồi làm quen với mèo Mướp', done: ['beat:hanh_talk', 'beat:cat_look'],
          hints: ['Bà của Lan đứng trước ghế sofa trong phòng khách. Con mèo Mướp nằm ngay gần đó.', 'Bấm chuột vào bà (bên trái Lan, trước ghế sofa). Sau đó bấm vào con mèo màu cam nằm trước ghế sofa.'] },
        { text: 'Xem phòng ngủ của bà: cái bàn, cửa sổ và tủ quần áo', done: ['clue:br_window', 'beat:wardrobe_look'],
          hints: ['Phòng ngủ của bà là cửa ghi “Grandma’s bedroom” ở tường trên của phòng khách, phía bên trái.', 'Trong phòng ngủ: bấm vào cái bàn có lọ hoa trước, rồi bấm vào cửa sổ có song sắt ở bên trái cái bàn, rồi bấm vào tủ quần áo ở bên phải.'] },
        { text: 'Hỏi anh Tuấn ở trong bếp, rồi xem cái bát của Mướp', done: ['beat:tuan_talk', 'beat:bowl_look'],
          hints: ['Nhà bếp là cửa ghi “Kitchen” ở tường bên phải của phòng khách.', 'Vào bếp rồi bấm vào anh Tuấn, người đứng cạnh bồn rửa bát ở bên trái. Cái bát của Mướp nằm dưới sàn, giữa tủ bếp và tủ lạnh.'] },
        { text: 'Xem chiếc chìa khoá thứ hai trong tủ bếp', done: ['clue:br_key'],
          hints: ['Anh Tuấn nói chìa khoá ở trong tủ bếp (cupboard). Hãy hỏi anh ấy xong rồi mới mở tủ.', 'Trong bếp, bấm vào cái tủ bếp ở tường trên, bên trái tủ lạnh (có dấu chấm than).'] },
      ],
      end: [
        nar('Mọi người quay lại phòng khách. Phong khoanh tay, mặt đầy tự tin.'),
        say('phong', 'The door is locked. There are bars on the window. So Tuan takes the second key. Easy!', 'Cửa thì khoá. Cửa sổ thì có song sắt. Vậy là anh Tuấn lấy chiếc chìa khoá thứ hai. Dễ ợt!'),
        mcq('b_phong_wrong', 'Phong nói anh Tuấn dùng chiếc chìa khoá thứ hai. Manh mối nào cho thấy Phong đoán SAI?', [
          ['There is a lot of dust on the second key.', 1],
          ['The window is open.', 'Cửa sổ mở không nói gì về chiếc chìa khoá. Hãy nhớ lại chiếc chìa khoá trong tủ bếp trông thế nào.'],
          ['There are flowers in the vase.', 'Lọ hoa không liên quan đến chiếc chìa khoá. Hãy nhớ lại chiếc chìa khoá trong tủ bếp trông thế nào.'],
        ], { words: ['key'] }),
        say('me', 'No, Phong. Nobody uses that key. Tuan is not the thief.', 'Không đâu Phong. Không ai dùng chiếc chìa khoá đó cả. Anh Tuấn không phải là kẻ trộm.'),
        say('tuan', 'Thank you, detective!', 'Cảm ơn em, thám tử!'),
        say('phong', 'Hmm… Then who?', 'Hừm… Thế thì là ai?'),
        say('lan', 'Look! There is a woman in the garden. She has a camera.', 'Nhìn kìa! Có một người phụ nữ ở ngoài vườn. Cô ấy cầm máy ảnh.'),
        say('phong', 'A stranger next to Grandma’s window! It is her!', 'Một người lạ ngay cạnh cửa sổ phòng bà! Chính là cô ta!'),
        ['chapter'],
      ],
    },
    {
      title: 'Small White Footprints', titleVi: 'Những dấu chân nhỏ màu trắng',
      recap: 'Cửa phòng bà khoá, chìa khoá luôn trong túi bà. Chiếc chìa khoá thứ hai phủ đầy bụi: không ai dùng, vậy anh Tuấn vô can. Cửa sổ mở nhưng có song sắt, người không chui qua được. Ngoài vườn có một người phụ nữ lạ cầm máy ảnh.',
      goals: [
        { text: 'Hỏi người phụ nữ lạ ở ngoài vườn', done: ['clue:br_photo'],
          hints: ['Ra vườn bằng cửa ghi “Garden” ở phía dưới phòng khách.', 'Ở ngoài vườn, bấm vào người phụ nữ cầm máy ảnh đứng gần cửa sổ phòng bà, phía bên phải.'] },
        { text: 'Xem cửa sổ phòng bà từ ngoài vườn', done: ['clue:br_crane'],
          hints: ['Chị Thu Hà nói cạnh cửa sổ có một con chim giấy. Cửa sổ phòng bà nằm trên bức tường phía trên của khu vườn, bên phải.', 'Ở ngoài vườn, đi lên góc trên bên phải rồi bấm vào con hạc giấy trắng trên bậu cửa sổ (có dấu chấm than).'] },
        { text: 'Tìm xem dấu chân trắng từ đâu ra: xem túi bột trong bếp', done: ['clue:br_flour'],
          hints: ['Thứ gì trong nhà có màu trắng và dính vào chân được? Đây là nhà làm bánh mà. Hãy vào bếp.', 'Trong bếp, bấm vào túi bột mì bị đổ trên sàn, cạnh cái bàn ở phía dưới.'] },
        { text: 'Quay lại cái bàn trong phòng ngủ của bà', done: ['clue:br_bracelet'],
          hints: ['Con mèo đã vào phòng qua cửa sổ, mà cái bàn ở ngay cạnh cửa sổ. Hãy xem lại cái bàn thật kỹ.', 'Vào phòng ngủ của bà, bấm vào cái bàn có lọ hoa (có dấu chấm than).'] },
      ],
      end: [
        nar('Bạn mang chiếc vòng ra phòng khách. Bà ôm chiếc vòng vào lòng, mắt rưng rưng.'),
        say('hanh', 'My bracelet! Thank you, detective! But the door is locked. Who…?', 'Chiếc vòng của bà! Cảm ơn cháu, thám tử! Nhưng cửa khoá cơ mà. Ai…?'),
        nar('Trước khi trả lời bà, hãy mở sổ tay vụ án và xem lại các manh mối: cửa sổ có song sắt, chiếc chìa khoá phủ bụi, bức ảnh của chị Thu Hà, bột mì trong bếp, dấu chân trắng cạnh lọ hoa. Rồi chọn ai đã làm chiếc vòng rơi và manh mối chứng minh điều đó.'),
        ['ch', { id: 'b_who', type: 'accuse', q: 'Ai đã làm chiếc vòng rơi vào lọ hoa? Manh mối nào chứng minh?',
          who: ['tuan', 'thuha', 'muop'], culprit: 'muop',
          evid: ['br_window', 'br_key', 'br_photo', 'br_crane', 'br_flour', 'br_bracelet'], ev: ['br_photo', 'br_bracelet', 'br_flour', 'br_crane'], whoQ: '1. Ai (hay con gì) đã vào phòng bà?',
          whyWho: {
            tuan: 'Chiếc chìa khoá thứ hai phủ đầy bụi: không ai dùng nó. Anh Tuấn không vào được phòng bà.',
            thuha: 'Cửa sổ có song sắt, người không chui qua được. Chị Thu Hà chỉ đứng ngoài vườn chụp ảnh.',
          },
          whyEv: 'Manh mối này chưa cho biết ai đã vào phòng bà. Hãy tìm manh mối cho thấy ai chui qua cửa sổ, hoặc để lại dấu chân cạnh lọ hoa.',
          whyE: {
            br_window: 'Song cửa sổ cho biết NGƯỜI không chui qua được, nhưng chưa cho biết ai (hay con gì) đã vào phòng.',
            br_key: 'Chìa khoá phủ bụi cho biết không ai dùng nó, nên anh Tuấn vô can. Nhưng nó chưa chỉ ra ai đã vào phòng.',
          },
          why: 'Đúng rồi! Ảnh của chị Thu Hà có một con mèo màu cam giữa các song cửa sổ (an orange cat between the bars), và cạnh lọ hoa có dấu chân nhỏ màu trắng: dấu chân mèo dính bột mì. Dấu chân trắng ấy còn in trên bậu cửa sổ, cạnh con hạc giấy. Đó là Mướp!' }],
        mcq('b_how', 'Cửa khoá. Vậy Mướp vào phòng bằng cách nào?', [
          ['Muop goes between the bars of the window.', 1],
          ['Muop has the second key.', 'Mèo thì không dùng chìa khoá được. Chiếc chìa khoá thứ hai vẫn nằm trong tủ bếp, phủ đầy bụi.'],
          ['Muop opens the door.', 'Cửa khoá, Mướp không mở được. Hãy nhớ lại bức ảnh của chị Thu Hà.'],
        ], { words: ['between'] }),
        mcq('b_flour_why', 'Vì sao dấu chân của Mướp lại màu trắng?', [
          ['There is flour on Muop’s feet.', 1],
          ['Muop is a white cat.', 'Mướp là mèo màu cam. Chân nó trắng vì dính bột mì trong bếp.'],
          ['There is snow in the garden.', 'Ngoài vườn không có tuyết. Màu trắng là bột mì bị đổ trong bếp.'],
        ], { words: ['footprint'] }),
        nar('Thì ra Mướp giẫm vào bột mì trong bếp, chui qua song cửa sổ vào phòng bà tìm chỗ yên tĩnh, nhảy lên bàn và hất chiếc vòng rơi tõm vào lọ hoa.'),
        say('muop', 'Meow!', 'Meo!'),
        say('phong', 'I am sorry, Tuan. I am sorry, Thu Ha.', 'Em xin lỗi anh Tuấn. Em xin lỗi chị Thu Hà.'),
        say('tuan', 'It’s OK, Phong.', 'Không sao đâu, Phong.'),
        say('phong', 'You are lucky this time, detective. Next time, I want to win!', 'Lần này cậu gặp may thôi, thám tử. Lần sau tớ muốn thắng!'),
        nar('Lan chạy ra tiệm bánh rồi quay lại, tay cầm một lá thư. Bố Lan vừa nhận được nó sáng nay.'),
        say('lan', 'Detective, look at this letter. It is from a big company.', 'Thám tử ơi, cậu xem lá thư này đi. Nó là của một công ty lớn.'),
        read('b_letter', 'br_letter', [
          q('b_letter1', 'What does the company want to buy?', [['the old shops in Bach Dang Street', 1], ['Grandma’s bracelet', 'Lá thư không nói gì về chiếc vòng. Công ty muốn mua nhà, tiệm bánh và các cửa hàng cũ trên phố.'], ['Lan’s cat', 'Lá thư không nói gì về con mèo. Công ty muốn mua nhà, tiệm bánh và các cửa hàng cũ trên phố.']]),
          q('b_letter2', 'What is the company’s plan for the street?', [['a big shopping centre', 1], ['a new school', 'Trong thư viết “a big shopping centre”: một trung tâm thương mại lớn, không phải trường học.'], ['a small bakery', 'Công ty muốn MUA tiệm bánh để xây “a big shopping centre”: một trung tâm thương mại lớn.']]),
        ]),
        say('lan', 'My dad says no. This is our home.', 'Bố tớ nói không. Đây là nhà của chúng tớ.'),
        say('thuha', 'Detective, can I write about you and Muop in my newspaper?', 'Thám tử ơi, chị viết về em và Mướp trên báo của chị được không?'),
        say('me', 'Yes, of course!', 'Dạ, được ạ!'),
        say('hanh', 'Well done, detective! The case is closed. Now, bread for everyone!', 'Giỏi lắm, thám tử! Vụ án đã khép lại. Nào, bánh mì cho tất cả mọi người!'),
        nar('Chiếc vòng trở về với bà, Mướp được tha lỗi. Nhưng còn hai câu hỏi chưa có lời đáp: ai đã gấp con hạc giấy, và công ty kia định làm gì với phố Bạch Đằng? Hãy xem Bảng điều tra ở nhà bạn.'),
        ['finish'],
      ],
    },
  ];
})();
