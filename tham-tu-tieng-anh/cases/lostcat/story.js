// Side story "Muop at the Lake" — the story: who stands where in the lake park, what they say, the challenges.
// Present simple, there is / there are, should / shouldn't, some / any (Global Success 6, Unit 6). Nobody is hurt.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.lostcat;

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
    nar('Sáng mùng 5 Tết. Công viên bờ hồ Bạch Đằng vẫn rực rỡ cờ hoa, cây đào nở hồng, người đi chơi Tết đông vui. Bạn đang đi dạo thì nghe ai gọi mình thật to.'),
    say('lan', 'Detective! Detective! Help me, please!', 'Thám tử ơi! Thám tử ơi! Giúp tớ với!'),
    say('me', 'Happy New Year, Lan! What’s wrong?', 'Chúc mừng năm mới, Lan! Có chuyện gì thế?'),
    say('lan', 'Muop isn’t at home. I can’t find him!', 'Mướp không có ở nhà. Tớ tìm mãi không thấy!'),
    nar('Lan kể: sáng nay cả nhà mở toang cửa sau đón khách đến chúc Tết, thế là Mướp chuồn đi lúc nào không ai biết. Mấy hôm nay tiệm bánh vắng khách, Lan đã buồn, giờ lại thêm chuyện này.'),
    say('lan', 'He often comes to the lake. He loves the fish here!', 'Mướp hay ra hồ lắm. Nó mê cá ở đây!'),
    vocab('lake', 'fish'),
    say('lan', 'Grandma says: “You shouldn’t cry. You should look for him at the lake.”', 'Bà tớ bảo: “Cháu không nên khóc. Cháu nên ra hồ tìm nó.”'),
    ['lesson', 'should'],
    mcq('lc_what', 'Nghe lại lời bà Hạnh. Bà khuyên Lan điều gì?', [
      ['Đừng khóc nữa, ra hồ tìm Mướp đi.', 1],
      ['Cứ khóc đi, rồi ở nhà chờ Mướp về.', '“shouldn’t cry” là KHÔNG NÊN khóc. Bà khuyên Lan ra hồ tìm Mướp: “You should look for him”.'],
      ['Ra hồ câu cá cho Mướp ăn.', 'Bà không nói gì về câu cá. “look for him” là đi tìm nó, tức là tìm Mướp.'],
    ], { listen: 'You shouldn’t cry. You should look for him at the lake.', speaker: 'lan', words: ['lake'] }),
    say('me', 'Don’t worry, Lan. Let’s look for Muop together!', 'Đừng lo, Lan. Mình cùng tìm Mướp nào!'),
    say('lan', 'Thank you! I should wait here. Maybe Muop can see me!', 'Cảm ơn cậu! Tớ nên đợi ở đây. Biết đâu Mướp nhìn thấy tớ!'),
    nar('Hỏi những người trong công viên xem có ai thấy một chú mèo màu cam không. Bấm vào một người để nói chuyện. Việc cần làm luôn hiện ở thanh trên cùng.'),
    ['flag', 'intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};

  T.lc_lan = {
    room: 'lc_park', x: 3.6, y: 6.4, npc: 'lan', label: 'Lan',
    beats: [
      { id: 'lc_home', when: ['clue:lc_crane'], steps: [
        nar('Mướp chạy một mạch tới chỗ Lan, dụi đầu vào chân Lan kêu meo meo. Lan ôm chầm lấy nó, vừa cười vừa mếu.'),
        say('lan', 'Muop! You bad cat! I love you!', 'Mướp! Con mèo hư này! Tớ thương mày lắm!'),
        say('muop', 'Meow!', 'Meo!'),
        say('lan', 'Thank you, detective! You are a great detective!', 'Cảm ơn thám tử! Cậu đúng là thám tử giỏi!'),
        nar('Lan hỏi bạn tìm thấy Mướp ở đâu. Bạn kể chuyện chiếc thuyền nhỏ ở bờ hồ, và cả chuyện bạn gái lớp 6B mang cá cho Mướp.'),
        say('me', 'Muop loves the little boat. And Vy from class 6B gives him some fish!', 'Mướp khoái cái thuyền nhỏ lắm. Mà Vy lớp 6B còn cho nó ăn cá nữa cơ!'),
        say('lan', 'Vy? She is very shy. She often folds paper at break time.', 'Vy á? Bạn ấy nhút nhát lắm. Giờ ra chơi bạn ấy hay ngồi gấp giấy.'),
        say('lan', 'Muop shouldn’t go out alone again! What should I do, detective?', 'Mướp không nên đi lang thang một mình nữa! Tớ nên làm gì đây, thám tử?'),
        write('lc_w_door', 'Khuyên Lan. Viết câu: “Cậu nên đóng cửa sau.”', 'You should close the back door.',
          ['{|Lan, }you should {|always }{close|shut} {the|your} {back door|backdoor}{| every day| at home| at home every day}{|, Lan}.']),
        say('lan', 'Yes! I should close it every day. And Muop shouldn’t eat Vy’s fish!', 'Đúng rồi! Ngày nào tớ cũng nên đóng cửa. Còn Mướp thì không nên ăn cá của Vy nữa!'),
        say('muop', 'Meow! Meow!', 'Meo! Meo!'),
        nar('Mướp kêu hai tiếng, nghe như đang cãi lại. Cả hai bạn phá lên cười.'),
      ] },
    ],
    idle: [say('lan', 'I am waiting here. Please find Muop, detective!', 'Tớ đang đợi ở đây. Tìm Mướp giúp tớ nhé, thám tử!')],
  };

  T.lc_sau = {
    room: 'lc_park', x: 4.8, y: 3.3, npc: 'cosau', label: 'Cô bán cá',
    beats: [
      { id: 'lc_sau', when: ['flag:intro'], steps: [
        say('me', 'Happy New Year! Excuse me. Is there an orange cat here?', 'Chúc mừng năm mới cô ạ! Cho cháu hỏi, ở đây có con mèo màu cam nào không ạ?'),
        say('cosau', 'Happy New Year! A cat? Hmm… Cats always come to my fish!', 'Chúc mừng năm mới! Mèo à? Ừm… Mèo lúc nào cũng mò tới chỗ cá của cô!'),
        nar('Bạn nhìn quanh mấy chậu cá. Biết đâu Mướp lại tha mất miếng cá nào? Bạn hỏi cô Sáu xem có miếng cá nào rơi xuống đất không. Cô lắc đầu.'),
        fill('lc_f_any', 'No, there isn’t ___ fish on the ground.', ['any'], ['any', 'some', 'many'],
          'Câu phủ định (isn’t) thì dùng “any”: There isn’t any fish on the ground. (Trên đất chẳng có tí cá nào.) “some” dùng trong câu khẳng định. “many” đi với danh từ đếm được số nhiều và “are”: There aren’t many fish.', { words: ['fish'] }),
        say('cosau', 'Right, no fish. But look! There are some small footprints here.', 'Đúng thế, chẳng có tí cá nào. Nhưng nhìn này! Ở đây có mấy dấu chân nhỏ.'),
        vocab('footprint'),
        ['clue', 'lc_prints'],
        say('cosau', 'They go to the bridge. You should ask Mr. Vui. He sells balloons near the bridge.', 'Chúng đi về phía cây cầu. Cháu nên hỏi chú Vui. Chú ấy bán bóng bay gần cây cầu.'),
        vocab('bridge'),
        mcq('lc_m_prints', 'Nhìn hình và đọc manh mối. Chọn câu đúng về những dấu chân.', [
          ['They go to the bridge.', 1],
          ['They go to Lan.', 'Lan đứng ở góc dưới công viên. Dấu chân đi từ mấy chậu cá về phía cây cầu đỏ (the bridge).'],
          ['They are a dog’s footprints.', 'Manh mối nói “They are a cat’s footprints”: dấu chân MÈO, nhỏ xíu, không phải dấu chân chó (dog).'],
        ], { art: 'lc_prints', words: ['footprint', 'bridge'] }),
      ] },
    ],
    idle: [say('cosau', 'Fresh fish! Fresh fish for Tet!', 'Cá tươi đây! Cá tươi ăn Tết đây!')],
  };

  T.lc_vui = {
    room: 'lc_park', x: 10.2, y: 2.3, npc: 'chuvui', label: 'Chú bán bóng bay',
    beats: [
      { id: 'lc_vui', when: ['beat:lc_sau'], steps: [
        say('chuvui', 'Happy New Year! A red balloon for you? Red is lucky at Tet!', 'Chúc mừng năm mới! Lấy một quả bóng bay đỏ nhé? Ngày Tết, màu đỏ là màu may mắn đấy!'),
        vocab('balloon'),
        say('me', 'Thank you, but we are looking for a cat. He is orange and white.', 'Cháu cảm ơn, nhưng bọn cháu đang tìm một con mèo. Nó màu cam và trắng.'),
        say('chuvui', 'An orange cat? Hmm… Cats like quiet places. You should look under the bridge.', 'Mèo màu cam à? Hừm… Mèo thích chỗ yên tĩnh. Cháu nên tìm dưới gầm cầu.'),
        order('lc_o_bridge', 'Chú Vui khuyên bạn. Xếp thành câu: “Cháu nên tìm dưới gầm cầu.”', 'You should look under the bridge.', { words: ['bridge'] }),
        say('chuvui', 'But you shouldn’t run near the lake. The ground is wet!', 'Nhưng cháu không nên chạy gần hồ. Đất ướt lắm!'),
        mcq('lc_m_run', 'Chú Vui dặn: “You shouldn’t run near the lake.” Chú dặn gì?', [
          ['Không nên chạy gần hồ.', 1],
          ['Nên chạy thật nhanh ra hồ.', '“shouldn’t” là KHÔNG NÊN, không phải “nên”. Chú dặn đừng chạy gần hồ vì đất ướt, dễ trượt ngã.'],
          ['Không nên đứng gần cây cầu.', 'Chú không nói gì về đứng gần cầu. “run near the lake” là chạy gần hồ.'],
        ], { words: ['lake'] }),
      ] },
    ],
    idle: [say('chuvui', 'Balloons! Red balloons, yellow balloons!', 'Bóng bay đây! Bóng bay đỏ, bóng bay vàng đây!')],
  };

  T.lc_bridge = {
    room: 'lc_park', x: 6.5, y: 0.6, prop: 'lostcat_bridge', w: 2.2, h: 0.8, flat: true, label: 'Cây cầu đỏ',
    beats: [
      { id: 'lc_bridge', when: ['beat:lc_vui'], steps: [
        nar('Bạn đi chầm chậm tới chân cây cầu gỗ sơn đỏ, cúi xuống nhìn vào gầm cầu. Không có Mướp! Chỉ có mấy sợi lông màu cam mắc trên cọc gỗ… và một mùi tanh tanh.'),
        say('me', 'Muop isn’t here. But there is some orange fur… and a fish smell!', 'Mướp không có ở đây. Nhưng có ít lông màu cam… và mùi cá!'),
        vocab('smell'),
        ['clue', 'lc_fur'],
        fill('lc_f_some', 'There is ___ orange fur under the bridge.', ['some'], ['some', 'any', 'many'],
          'Câu khẳng định thì dùng “some”: There is some orange fur. “any” dùng trong câu hỏi và câu phủ định. “many” đi với danh từ đếm được số nhiều, mà “fur” (lông) thì không đếm được.', { words: ['bridge', 'smell'] }),
        nar('Bạn hít hít. Mùi cá bay tới từ phía bên phải, chỗ mặt hồ lấn vào công viên. Trên lối đi giữa công viên có một bà cụ đang tập thể dục.'),
      ] },
    ],
    idle: [nar('Cây cầu gỗ nhỏ sơn đỏ, bắc từ bờ ra mặt hồ. Gió hồ thổi mát rượi.')],
  };

  T.lc_lien = {
    room: 'lc_park', x: 9.6, y: 5, npc: 'balien', label: 'Bà tập thể dục',
    beats: [
      { id: 'lc_lien', when: ['beat:lc_bridge'], steps: [
        say('balien', 'One, two, three, four! Good morning, child!', 'Một, hai, ba, bốn! Chào cháu!'),
        nar('Sốt ruột quá, bạn khum tay gọi thật to:'),
        say('me', 'MUOP! MUOP! WHERE ARE YOU?', 'MƯỚP ƠI! MƯỚP ƠI! MÀY Ở ĐÂU?'),
        say('balien', 'Shh! You shouldn’t shout, child. Cats are shy!', 'Suỵt! Cháu không nên hét to thế. Mèo nhút nhát lắm!'),
        say('balien', 'And at Tet, we should say nice words. One, two, three, four…', 'Mà ngày Tết thì nên nói lời hay ý đẹp. Một, hai, ba, bốn…'),
        say('me', 'Sorry! Is there an orange cat near here?', 'Cháu xin lỗi ạ! Gần đây có con mèo màu cam nào không ạ?'),
        say('balien', 'Yes, there is. There is a girl next to the little boat. She has some fish… and an orange cat is eating it!', 'Có đấy. Có một bạn gái đứng cạnh chiếc thuyền nhỏ. Bạn ấy có ít cá… và một con mèo màu cam đang ăn!'),
        vocab('boat'),
        mcq('lc_m_lien', 'Nghe lại lời bà Liên. Ở chỗ chiếc thuyền nhỏ có gì?', [
          ['Một bạn gái có ít cá.', 1],
          ['Một bạn trai đang câu cá.', '“a girl” là một bạn GÁI. Bà cũng không nói chuyện câu cá: “She has some fish” là bạn ấy CÓ ít cá.'],
          ['Cô bán cá với mấy chậu cá.', 'Cô bán cá đứng ở góc trên bên trái công viên. Ở chỗ thuyền là “a girl”: một bạn gái.'],
        ], { listen: 'There is a girl next to the little boat. She has some fish.', speaker: 'balien', words: ['boat', 'fish'] }),
        say('balien', 'You should go slowly and talk quietly. OK?', 'Cháu nên đi chầm chậm, nói khe khẽ thôi. Nhớ chưa?'),
      ] },
    ],
    idle: [say('balien', 'You should do exercise every morning, child!', 'Sáng nào cũng nên tập thể dục, cháu ạ!')],
  };

  T.lc_vy = {
    room: 'lc_park', x: 17.4, y: 3.8, npc: 'vy', label: 'Bạn gái tóc dài', when: ['beat:lc_lien', '!beat:lc_meet'],
    beats: [
      { id: 'lc_meet', when: ['beat:lc_lien'], steps: [
        nar('Bạn rón rén lại gần. Trong chiếc thuyền nhỏ buộc ở bờ hồ, Mướp đang ngồi chén cá ngon lành! Đứng cạnh thuyền là một bạn gái tóc dài, tay cầm túi cá nhỏ: Vy lớp 6B.'),
        say('me', 'Hi, Vy! That’s Muop, Lan’s cat!', 'Chào Vy! Đó là Mướp, mèo của Lan đấy!'),
        say('vy', 'Oh! Um… He is very hungry. I have some fish for him.', 'Ơ! Ừm… Nó đói lắm. Tớ có ít cá cho nó.'),
        say('me', 'Thank you, Vy. You are very kind!', 'Cảm ơn Vy nhé. Cậu tốt bụng quá!'),
        say('vy', 'Um… I… I should go now. Bye!', 'Ừm… tớ… tớ phải đi đây. Chào cậu!'),
        nar('Vy đỏ bừng mặt, cúi đầu đi thật nhanh rồi mất hút giữa dòng người đi chơi Tết. Trên bãi cỏ, chỗ Vy vừa đứng, có một vật gì đó trăng trắng.'),
      ] },
    ],
    idle: [say('vy', 'Um… hi.', 'Ừm… chào cậu.')],
  };

  T.lc_muop = {
    room: 'lc_park', x: 15.2, y: 2.55, npc: 'muop', label: 'Mèo Mướp', when: ['beat:lc_lien', '!clue:lc_crane'],
    idle: [nar('Mướp ngồi trong thuyền, đang mải chén cá, chẳng thèm nhìn bạn.'), say('muop', 'Meow!', 'Meo!')],
  };

  T.lc_crane = {
    room: 'lc_park', x: 16.6, y: 4.2, spot: 'lostcat_crane', label: 'Vật màu trắng', when: ['beat:lc_meet', '!clue:lc_crane'],
    beats: [
      { id: 'lc_crane_find', when: ['beat:lc_meet'], steps: [
        nar('Bạn nhặt lên: một con hạc giấy trắng, gấp rất khéo. Bạn lật đi lật lại hai cánh hạc… không có chữ nào cả!'),
        say('me', 'A white paper crane! But there aren’t any words on it.', 'Một con hạc giấy trắng! Nhưng trên đó chẳng có chữ nào.'),
        ['clue', 'lc_crane'],
        mcq('lc_m_crane', 'Con hạc này khác những con hạc giấy bạn tìm thấy trước đây ở điểm nào?', [
          ['Trên cánh chưa có chữ nào.', 1],
          ['Nó màu đỏ, không phải màu trắng.', 'Con hạc này cũng màu trắng như mọi con hạc khác: “a white paper crane”. Điểm khác là “There aren’t any words on it”: chưa có chữ nào.'],
          ['Trên cánh có chữ SAVE.', 'Chữ SAVE ở trên con hạc đầu tiên, ở nhà Lan. Con này thì “There aren’t any words on it”: không có chữ nào.'],
        ]),
        nar('Đúng lúc đó, Mướp ăn xong miếng cá cuối cùng, liếm mép, nhảy phốc lên bờ rồi chạy một mạch về phía Lan.'),
        say('me', 'Hey, Muop! Wait for me!', 'Ê, Mướp! Đợi tớ với!'),
      ] },
    ],
  };

  T.lc_muop2 = {
    room: 'lc_park', x: 4.5, y: 6.7, npc: 'muop', label: 'Mèo Mướp', when: ['clue:lc_crane'],
    idle: [say('muop', 'Meow! Meow!', 'Meo! Meo!'), nar('Mướp nằm dụi đầu vào chân Lan, bụng no căng.')],
  };

  // ---- the one chapter --------------------------------------------------------------------------------
  C.chapters = [
    {
      title: 'Muop at the Lake', titleVi: 'Mướp đi lạc ra hồ',
      recap: 'Sáng mùng 5 Tết, mèo Mướp nhà Lan chuồn ra ngoài. Lan đoán Mướp ra hồ Bạch Đằng vì mê cá. Bạn hỏi những người trong công viên bờ hồ và lần theo dấu vết để tìm Mướp.',
      goals: [
        { text: 'Hỏi cô bán cá xem có thấy mèo không', done: ['beat:lc_sau'],
          hints: ['Mèo mê cá. Ai trong công viên đang bán cá?', 'Bấm vào cô Sáu: cô áo xanh đeo tạp dề, đứng cạnh mấy chậu cá ở góc trên bên trái.'] },
        { text: 'Hỏi chú bán bóng bay', done: ['beat:lc_vui'],
          hints: ['Cô Sáu nói: “He sells balloons near the bridge.” Chú ấy bán bóng bay gần cây cầu.', 'Bấm vào chú Vui: chú đội mũ đỏ, áo vàng, đứng cạnh chùm bóng bay, bên phải cây cầu đỏ.'] },
        { text: 'Tìm dưới gầm cây cầu đỏ', done: ['beat:lc_bridge'],
          hints: ['Chú Vui khuyên: “You should look under the bridge.”', 'Bấm vào cây cầu đỏ ở mép hồ phía trên, giữa mấy chậu cá và chùm bóng bay.'] },
        { text: 'Hỏi bà đang tập thể dục', done: ['beat:lc_lien'],
          hints: ['Mùi cá bay tới từ phía bên phải. Trên lối đi giữa công viên có một bà cụ đang tập thể dục.', 'Bấm vào bà Liên: bà mặc áo hồng, tóc bạc, đứng trên lối đi giữa công viên.'] },
        { text: 'Tới chỗ chiếc thuyền nhỏ, nói chuyện với người ở đó', done: ['beat:lc_meet'],
          hints: ['Bà Liên nói: “There is a girl next to the little boat.” Chiếc thuyền buộc ở chỗ mặt hồ lấn vào công viên, bên phải.', 'Bấm vào bạn gái tóc dài đứng bên phải chiếc thuyền nhỏ, ở góc trên bên phải công viên.'] },
        { text: 'Xem vật màu trắng trên bãi cỏ', done: ['clue:lc_crane'],
          hints: ['Vy vừa đi, chỗ bạn ấy đứng có một vật gì đó trăng trắng.', 'Bấm vào vật màu trắng trên bãi cỏ, ngay dưới chiếc thuyền nhỏ, chỗ Vy vừa đứng.'] },
        { text: 'Quay về với Lan', done: ['beat:lc_home'],
          hints: ['Mướp chạy về phía Lan rồi. Lan vẫn đang đợi ở chỗ cũ, góc dưới bên trái công viên.', 'Bấm vào Lan: bạn gái buộc tóc đuôi ngựa đứng ở góc dưới bên trái, trên lối đi nhỏ, cạnh Mướp.'] },
      ],
      end: [
        nar('Chú Vui đi ngang qua, buộc một quả bóng bay đỏ vào cổ tay Lan.'),
        say('chuvui', 'A red balloon for Lan and Muop. Happy New Year!', 'Một quả bóng bay đỏ cho Lan và Mướp. Chúc mừng năm mới!'),
        nar('Lan bế Mướp về nhà, cười tươi như hoa đào. Còn bạn vẫn cầm con hạc giấy trắng trên tay. Con hạc nào trước đây cũng có một chữ màu xanh. Sao con này lại chưa có chữ? Và Vy có liên quan gì tới những con hạc giấy không nhỉ? Hãy xem Bảng điều tra ở nhà bạn.'),
        ['finish'],
      ],
    },
  ];
})();
