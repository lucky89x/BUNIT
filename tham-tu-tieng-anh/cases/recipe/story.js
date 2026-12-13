// Case "The Dark Stairs" — the story: who stands where, what they say, the challenges, the two chapters.
// Grammar up to Unit 4 only (present simple and continuous, there is / are, prepositions, places in town,
// directions, comparatives, can / can't, imperatives, let's). No past tense: past events are told in Vietnamese.
// Mr. Tu breaks his leg on the dark stairs; a doctor puts it in a cast and he is fine (six weeks).
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const C = TT.cases.recipe;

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
  // The film before the case (js/core/opening.js): somebody opens the storeroom with a wire, takes the red
  // book, turns the bulb and moves the rug; then Mr. Tu comes down for rice noodles in the dark.
  C.opening = {
    room: 'rc_store', when: ['Saturday, 11:05 am', 'Thứ Bảy, 11 giờ 05 sáng'], light: 0.15,
    cast: {
      culprit: { x: 4.5, y: 1.0, dir: 'down', hidden: true },
      tu: { x: 4.5, y: 1.0, dir: 'down', hidden: true },
    },
    items: {
      book: { prop: 'recipe_redbook', x: 16.4, y: 1.55, w: 0.5, h: 0.3, lift: 0.6 },
      rug: { prop: 'recipe_flatrug', x: 6.3, y: 1.45, w: 1.2, h: 0.45 },
    },
    steps: [
      ['line', 'Saturday morning. Mr. Tu is in the dining room.', 'Sáng thứ Bảy. Bác Tư đang ngồi ngoài phòng ăn.'],
      ['sfx', 'click'],
      ['line', 'Click… click… A thin wire opens the storeroom door.', 'Cạch… cạch… Có người mở cửa kho bằng một sợi dây thép nhỏ.'],
      ['sfx', 'creak'], ['show', 'culprit'], ['sfx', 'tense'],
      ['walk', 'culprit', [[4.5, 3.2], [15.6, 2.4]], 4.5],
      ['take', 'culprit', 'book'],
      ['line', 'The red recipe book!', 'Cuốn sổ công thức màu đỏ!'],
      ['walk', 'culprit', [[4.5, 3.2], [5.4, 1.4]], 4.5],
      ['line', 'Then the light bulb…', 'Rồi tới bóng đèn…'],
      ['light', 0.8],
      ['line', 'Now the stairs are dark.', 'Giờ cầu thang tối om.'],
      ['put', 'rug', 4.5, 1.6], ['swap', 'rug', 'recipe_steprug'],
      ['line', 'And the rug… on the edge of the top step.', 'Còn tấm thảm… giờ nó nằm ngay mép bậc trên cùng.'],
      ['walk', 'culprit', [[4.5, 0.6]], 2], ['hide', 'culprit'], ['sfx', 'creak'], ['wait', 0.3],
      ['line', 'Half past eleven. Mr. Tu comes down.', 'Mười một rưỡi. Bác Tư đi xuống kho.'],
      ['show', 'tu'], ['walk', 'tu', [[4.5, 1.5]], 1.4], ['sfx', 'click'],
      ['line', '“The light? No light!”', '“Đèn đâu? Không sáng!”'],
      ['together', ['wobble', 'rug'], ['walk', 'tu', [[4.8, 4.4]], 6], ['shake', 0.6]], ['sfx', 'thud'],
      ['line', 'Boom! Mr. Tu falls down the stairs.', 'Rầm! Bác Tư ngã xuống chân cầu thang.'],
      ['line', 'His leg is in a cast, but he is OK.', 'Chân bác phải bó bột, nhưng bác không sao.'],
      ['wait', 0.5], ['clear'],
    ],
  };

  C.intro = [
    nar('Trưa thứ Bảy. Như mọi tuần, Lan mang bánh mì tới nhà hàng Bếp nhà Tư ở góc phố Bạch Đằng và phố Trần Hưng Đạo, đi bộ từ tiệm bánh nhà Lan chỉ một lát là tới. Bạn và Phong đi cùng. Vừa bước vào, cả ba đã biết có chuyện.'),
    say('lan', 'This is Tu’s Kitchen. It is my favourite restaurant!', 'Đây là Bếp nhà Tư. Đây là nhà hàng tớ thích nhất!'),
    vocab('restaurant'),
    nar('Bác Tư đứng tựa vào bàn, một chân bó bột trắng toát, cái mũ đầu bếp vẫn đội lệch trên đầu.'),
    say('phong', 'Mr. Tu! Your leg!', 'Bác Tư! Chân bác!'),
    say('tu', 'Ha! Don’t worry, kids. My leg is in a cast, but my mouth is OK!', 'Ha! Đừng lo, các cháu. Chân bác bó bột, chứ miệng bác có bó bột đâu!'),
    mcq('rc_q_cast', 'Nghe bác Tư nói. Bác muốn nói gì?', [
      ['Chân bác bị bó bột, nhưng bác vẫn khoẻ, vẫn nói đùa được.', 1],
      ['Miệng bác bị đau, bác không nói được.', 'Bác nói “my mouth is OK”: miệng bác vẫn ổn. Cái bị bó bột là cái chân (leg).'],
      ['Bác vừa đá bóng xong nên mỏi chân.', 'Bác không nói gì về đá bóng. “My leg is in a cast” là chân bác đang bó bột.'],
    ], { listen: 'My leg is in a cast, but my mouth is OK!', speaker: 'tu' }),
    say('lan', 'Mr. Tu is the chef here. His noodle soup is very famous.', 'Bác Tư là đầu bếp ở đây. Món bún cá của bác nổi tiếng lắm.'),
    vocab('chef'),
    say('tu', 'But I have a bigger problem, detective. Come here.', 'Nhưng bác có một chuyện còn lớn hơn, thám tử ạ. Lại đây nào.'),
    say('phong', 'A case! We are a team again, detective. But this time, I want to find the thief first!', 'Có vụ án! Lại làm chung nhé, thám tử. Nhưng lần này tớ muốn tìm ra kẻ gian trước!'),
    ['flag', 'intro'],
  ];

  // ---- things in the world ------------------------------------------------------------------------
  const T = C.things = {};

  // Dining room
  T.rc_tu = {
    room: 'rc_dining', x: 5.6, y: 6.6, npc: 'tu', label: 'Bác Tư',
    beats: [
      { id: 'tu_talk', when: ['ch=1'], steps: [
        order('rc_o_tell', 'Hỏi bác Tư: “Bác có thể kể cho cháu về cái cầu thang không ạ?”', 'Can you tell me about the stairs?'),
        say('tu', 'Every day at half past eleven, I go down to the storeroom for rice noodles.', 'Ngày nào cũng vậy, mười một rưỡi bác xuống kho lấy bún.'),
        say('tu', 'Today I switch on the light. Click, click… no light!', 'Hôm nay bác bật đèn. Tách, tách… không sáng!'),
        say('tu', 'My rug is always next to the door. But today my foot is on the rug, the rug moves, and… boom! I am at the foot of the stairs.', 'Tấm thảm của bác lúc nào cũng nằm cạnh cửa. Thế mà hôm nay chân bác giẫm lên thảm, thảm trượt, và… rầm! Bác nằm dưới chân cầu thang.'),
        nar('Anh Bảo nghe tiếng động chạy xuống. Bác sĩ ở phòng khám đầu phố tới ngay và bó bột cho bác. Chân bác bị gãy, nhưng sáu tuần nữa là lành.'),
        say('tu', 'The doctor says: no football for six weeks. But I never play football! Ha ha!', 'Bác sĩ bảo: sáu tuần không được đá bóng. Nhưng bác có bao giờ đá bóng đâu! Ha ha!'),
        say('tu', 'But my real problem is my recipe book. It is not in the storeroom!', 'Nhưng chuyện lớn nhất là cuốn sổ công thức của bác. Nó không còn trong kho nữa!'),
        vocab('recipe', 'storeroom'),
        say('tu', 'It is a red book. It is my grandmother’s book. The recipe for our noodle soup is in it.', 'Đó là một cuốn sổ màu đỏ, của bà bác để lại. Công thức món bún cá của nhà bác nằm trong đó.'),
        mcq('rc_q_book', 'What is in Mr. Tu’s red book?', [
          ['the recipe for his noodle soup', 1],
          ['photos of his grandmother', 'Cuốn sổ là của bà bác Tư, nhưng bên trong là công thức nấu ăn (recipe), không phải ảnh.'],
          ['the money of the restaurant', 'Bác Tư không nói gì về tiền. Trong sổ là “the recipe for our noodle soup”: công thức món bún.'],
        ], { words: ['recipe'] }),
        say('tu', 'And there is one more thing. A big company wants to buy my restaurant: Quach Phat Company.', 'Còn chuyện này nữa. Một công ty lớn muốn mua nhà hàng của bác: Công ty Quách Phát.'),
        say('lan', 'Quach Phat? They want our bakery too!', 'Quách Phát ạ? Họ cũng muốn mua tiệm bánh nhà cháu!'),
        say('tu', 'I say no. This restaurant is older than me! It is sixty years old.', 'Bác nói không. Nhà hàng này còn già hơn cả bác! Nó sáu mươi tuổi rồi.'),
        ['lesson', 'compare'],
        fill('rc_f_older', 'This restaurant is ___ than me.', 'older', ['older', 'old', 'more old'], 'old là tính từ ngắn: thêm -er rồi “than”: older than. Không nói “more old”.'),
        say('phong', 'Sixty years! Mr. Tu, you are a very old… I mean, a very cool chef!', 'Sáu mươi năm! Bác Tư, bác là một đầu bếp rất già… à nhầm, rất ngầu!'),
        say('tu', 'Ha ha! Go and look at the stairs, kids. The storeroom is under the kitchen.', 'Ha ha! Đi xem cầu thang đi, các cháu. Nhà kho ở dưới nhà bếp.'),
      ] },
      { id: 'tu_after', when: ['ch>=2'], steps: [
        say('tu', 'My leg is heavier than a bag of rice now! But my head is OK. Go, detective!', 'Giờ cái chân bác nặng hơn cả bao gạo! Nhưng đầu bác vẫn tỉnh. Đi đi, thám tử!'),
      ] },
    ],
    idle: [say('tu', 'I can’t walk, but I can talk!', 'Bác không đi được, nhưng nói thì vẫn được!')],
  };
  T.rc_lan = {
    room: 'rc_dining', x: 12.6, y: 6.4, npc: 'lan', label: 'Lan',
    beats: [
      { id: 'lan_talk', when: ['ch=1'], steps: [
        say('lan', 'Every Saturday I bring bread here. Mr. Tu is a good friend of my family.', 'Thứ Bảy nào tớ cũng mang bánh mì tới đây. Bác Tư là bạn thân của nhà tớ.'),
        say('lan', 'Our bakery is quieter than before. Not many people come now.', 'Tiệm bánh nhà tớ dạo này vắng hơn trước. Bây giờ không còn nhiều người tới mua.'),
        vocab('quiet'),
        fill('rc_f_quieter', 'Our bakery is ___ than before.', 'quieter', ['quieter', 'quiet', 'more quieter'], 'So sánh hơn của quiet là quieter (thêm -er). Đã có -er thì không thêm “more” nữa; còn “quiet” trơn thì chưa so sánh.', { words: ['quiet'] }),
        say('lan', 'And now Mr. Tu… Why do the old shops in our street have so many problems?', 'Giờ lại tới bác Tư… Sao các cửa hàng cũ trên phố mình lại gặp nhiều chuyện thế?'),
        say('phong', 'Don’t be sad, Lan. We are detectives! We can help.', 'Đừng buồn, Lan. Bọn mình là thám tử mà! Bọn mình giúp được.'),
      ] },
    ],
    idle: [say('lan', 'Mr. Tu’s noodle soup is my favourite.', 'Món bún cá của bác Tư là món tớ thích nhất.')],
  };
  T.rc_phong = {
    room: 'rc_dining', x: 14.4, y: 6.2, npc: 'phong', label: 'Phong', when: ['!flag:khang_ran'],
    idle: [say('phong', 'I am fast, detective. Very fast!', 'Tớ nhanh lắm, thám tử. Rất nhanh!')],
  };
  T.rc_long = {
    room: 'rc_dining', x: 10.6, y: 4.6, npc: 'long', label: 'Bác Long',
    beats: [
      { id: 'long_talk', when: ['ch=1'], steps: [
        say('long', 'Hello, detective! I’m having lunch. I often come here at eleven.', 'Chào thám tử! Bác đang ăn trưa. Bác hay tới đây lúc mười một giờ.'),
        say('long', 'At eleven the restaurant is quieter. At twelve it is more crowded.', 'Lúc mười một giờ nhà hàng yên tĩnh hơn. Đến mười hai giờ thì đông hơn.'),
        vocab('crowded'),
        write('rc_w_crowded', 'Viết câu: “Lúc mười hai giờ, nhà hàng đông hơn.”', 'At twelve the restaurant is more crowded.', [
          '{At twelve|At 12|At twelve o’clock|At 12:00}{|,} the restaurant{ is|’s} more crowded{| than at eleven}.',
          'The restaurant{ is|’s} more crowded at {twelve|12|twelve o’clock}{| than at eleven}.',
          '{At twelve|At 12}{|,} it{ is|’s} more crowded{| than at eleven}.',
          'It{ is|’s} more crowded at {twelve|12}{| o’clock}{| than at eleven}.',
        ], { words: ['crowded'] }),
        say('long', 'Today Tu sits with me from eleven to twenty past eleven. We talk about old Bach Dang Street.', 'Hôm nay ông Tư ngồi với bác từ mười một giờ đến mười một giờ hai mươi. Bọn bác nói chuyện phố Bạch Đằng ngày xưa.'),
        ['stmt', 'long_tu'],
        say('long', 'Bao is here in the dining room all the time. He brings me tea. And that woman at the counter sits there all the time. She writes in a little book.', 'Cậu Bảo ở trong phòng ăn suốt, cậu ấy mang trà cho bác. Còn bà ngồi ở quầy kia thì ngồi đó suốt. Bà ấy cứ viết vào một cuốn sổ nhỏ.'),
        ['stmt', 'long_room'],
        say('phong', 'A little book? Maybe it is the recipe book!', 'Một cuốn sổ nhỏ? Biết đâu đó là cuốn sổ công thức!'),
        say('long', 'I don’t think so, Phong. Her book is small and green.', 'Bác không nghĩ thế đâu, Phong. Sổ của bà ấy nhỏ và màu xanh lá.'),
      ] },
    ],
    idle: [say('long', 'The soup here is better than my soup at home.', 'Bún ở đây ngon hơn bún bác tự nấu ở nhà.')],
  };
  T.rc_oanh = {
    room: 'rc_dining', x: 15.6, y: 3.6, npc: 'oanh', label: 'Cô Oanh',
    beats: [
      { id: 'oanh_talk', when: ['ch=1'], steps: [
        say('oanh', 'Hello. I’m Oanh. I’m a cook too. My noodle shop is opposite this restaurant.', 'Chào cháu. Cô là Oanh. Cô cũng là đầu bếp. Quán bún của cô ở đối diện nhà hàng này.'),
        vocab('opposite'),
        fill('rc_f_opposite', 'Mrs. Oanh’s noodle shop is ___ Tu’s Kitchen. (đối diện)', 'opposite', ['opposite', 'between', 'next'], '“đối diện” (bên kia đường, ngay trước mặt) là opposite. between là ở giữa hai thứ; next phải đi với to: next to = sát bên cạnh.', { words: ['opposite'] }),
        say('oanh', 'My shop is bigger and newer than this restaurant. But his soup is more famous than my soup. Why?', 'Quán của cô to hơn, mới hơn nhà hàng này. Thế mà bún của ông ấy lại nổi tiếng hơn bún của cô. Tại sao chứ?'),
        mcq('rc_q_famous', 'Theo cô Oanh, nhà hàng của bác Tư hơn quán của cô ở điểm nào?', [
          ['Món bún của bác Tư nổi tiếng hơn.', 1],
          ['Nhà hàng của bác Tư to hơn.', 'Cô nói “My shop is bigger”: quán của CÔ mới to hơn. Bác Tư hơn ở chỗ bún “more famous”: nổi tiếng hơn.'],
          ['Nhà hàng của bác Tư mới hơn.', 'Quán của cô Oanh “newer” (mới hơn). Nhà hàng bác Tư sáu mươi tuổi rồi. Bác hơn ở chỗ bún nổi tiếng hơn.'],
        ], { listen: 'My shop is bigger and newer than this restaurant. But his soup is more famous than my soup.', speaker: 'oanh' }),
        say('oanh', 'I sit at the counter all morning. I drink tea and I taste the soup.', 'Cô ngồi ở quầy cả buổi sáng. Cô uống trà và nếm bún.'),
        ['stmt', 'oanh_counter'],
        say('phong', 'Psst, detective! She wants his recipe! It is her!', 'Suỵt, thám tử! Bà ấy muốn có công thức của bác Tư! Chính là bà ấy!'),
        say('oanh', 'I can hear you, young man.', 'Cô nghe thấy đấy, chàng trai trẻ.'),
      ] },
      { id: 'oanh_book', when: ['ch>=2'], steps: [
        say('oanh', 'Here. This is my notebook. Read it, young detective.', 'Đây. Sổ tay của cô đấy. Đọc đi, thám tử nhí.'),
        ['doc', 'rc_oanh'],
        read('rc_r_oanh', 'rc_oanh', [
          q('rc_r_oanh1', 'Does Mrs. Oanh know the recipe?', [
            ['No, she doesn’t. She has a lot of questions.', 1],
            ['Yes, she does. It is in her notebook.', 'Sổ của cô toàn câu hỏi: “how much?”, “what are they?”, “WHY?”. Ai đã có cuốn công thức thì đâu cần đoán nữa.'],
            ['Yes, she does. Mr. Tu tells her.', 'Nếu bác Tư đã kể cho cô thì cô đâu còn phải hỏi. Sổ của cô Oanh toàn những câu hỏi chưa có lời đáp.'],
          ]),
          q('rc_r_oanh2', 'What does she want to know?', [
            ['the name of the small green leaves', 1],
            ['the way to the bookshop', 'Sổ của cô không nói gì về hiệu sách. Cô hỏi “The small green leaves: what are they?”: mấy lá xanh nhỏ là lá gì.'],
            ['the price of the soup', 'Cô không hỏi giá. Cô muốn biết mấy lá xanh nhỏ trong bún là lá gì, và bao nhiêu nước mắm.'],
          ]),
        ]),
        say('me', 'Phong, look. Her notebook is full of questions. A person with the recipe book doesn’t have these questions.', 'Phong, nhìn này. Sổ của cô ấy đầy câu hỏi. Ai có cuốn sổ công thức trong tay thì đâu còn phải hỏi những câu này.'),
        say('phong', 'Oh… right. Sorry, Mrs. Oanh.', 'Ồ… đúng thật. Cháu xin lỗi cô Oanh.'),
        say('oanh', 'Hmph. His soup is better than my soup. I want to know why, that’s all.', 'Hừ. Bún của ông ấy ngon hơn bún của cô. Cô chỉ muốn biết tại sao thôi.'),
      ] },
    ],
    idle: [say('oanh', 'Ginger? Fish sauce? What is his secret?', 'Gừng à? Nước mắm à? Bí quyết của ông ấy là gì nhỉ?')],
  };
  T.rc_vy = {
    room: 'rc_dining', x: 2.1, y: 2.7, npc: 'vy', label: 'Vy',
    beats: [
      { id: 'vy_talk', when: ['ch=1'], steps: [
        say('phong', 'Hi, Vy! Detective, this is Vy. She is in my class, 6B.', 'Chào Vy! Thám tử, đây là Vy. Bạn ấy học lớp 6B với tớ.'),
        say('vy', 'Hi.', 'Chào cậu.'),
        say('vy', 'My dad likes this restaurant. The soup here is better than the soup in the big hotels.', 'Bố tớ thích nhà hàng này. Bún ở đây ngon hơn bún ở mấy khách sạn lớn.'),
        nar('Vy cúi xuống, gấp tiếp chiếc khăn giấy thành một con thuyền nhỏ. Người đàn ông mặc vest xám ngồi đối diện Vy vẫn đang nói điện thoại rất khẽ.'),
        say('phong', 'Vy is very quiet. She always folds paper: boats, frogs, stars…', 'Vy ít nói lắm. Bạn ấy lúc nào cũng gấp giấy: thuyền, ếch, ngôi sao…'),
      ] },
    ],
    idle: [nar('Vy mỉm cười ngại ngùng rồi lại cúi xuống gấp giấy.')],
  };
  T.rc_dad = {
    room: 'rc_dining', x: 5.2, y: 2.7, npc: 'greysuit', label: 'Người đàn ông mặc vest xám',
    idle: [nar('Một người đàn ông mặc vest xám đang ăn trưa với Vy ở bàn cạnh cửa sổ. Ông nói điện thoại rất khẽ, không để ý tới ai.')],
  };
  T.rc_wallmap = {
    room: 'rc_dining', x: 13, y: 0.55, prop: 'recipe_wallmap', w: 1.8, h: 0.8, flat: true, label: 'Bản đồ phố',
    beats: [
      { id: 'map_look', when: ['ch=1'], steps: [
        nar('Trên tường phòng ăn treo một tấm bản đồ phố nhỏ vẽ tay, đóng khung gỗ. Nhà hàng Bếp nhà Tư được đánh dấu bằng một ngôi sao đỏ.'),
        say('lan', 'Look, it is a map of our neighbourhood. Here is Tu’s Kitchen, with the red star.', 'Nhìn này, bản đồ khu phố mình đấy. Đây là Bếp nhà Tư, chỗ có ngôi sao đỏ.'),
        say('lan', 'There is a post office in Nguyen Du Street, and a café on the corner.', 'Bưu điện ở phố Nguyễn Du, còn quán cà phê thì ở góc phố.'),
        vocab('post_office', 'cafe'),
        say('lan', 'And here is our bakery, Hanh’s Bakery. The small yellow house is your house, detective!', 'Còn đây là tiệm bánh nhà tớ, tiệm bánh bà Hạnh. Ngôi nhà nhỏ màu vàng là nhà cậu đấy, thám tử!'),
        ['lesson', 'places'],
        mcq('rc_q_map1', 'Look at the map. Where is Lan’s bakery?', [
          ['It is next to my house.', 1],
          ['It is next to Tu’s Kitchen.', 'Giữa tiệm bánh và Bếp nhà Tư còn có hiệu sách nhỏ của ông Thanh, quán trà cô Kim và cả phố Trần Hưng Đạo. Tiệm bánh nhà Lan nằm sát bên cạnh ngôi nhà nhỏ màu vàng, nhà của bạn: next to my house.'],
          ['It is opposite Tu’s Kitchen.', 'Đối diện Bếp nhà Tư, bên kia phố Bạch Đằng, là quán bún của cô Oanh. Tiệm bánh nhà Lan ở cùng phía phố, sát bên cạnh nhà bạn: next to my house.'],
        ], { art: 'rc_map', words: ['opposite', 'post_office', 'cafe'] }),
        say('phong', 'I know this neighbourhood very well. I can read maps in the dark!', 'Khu này tớ thuộc như lòng bàn tay. Tớ đọc bản đồ trong bóng tối cũng được!'),
      ] },
      { id: 'map_follow', when: ['ch>=2', 'clue:rc_note'], steps: [
        nar('Bạn mang mảnh giấy ra phòng ăn, đặt cạnh tấm bản đồ phố trên tường. Mảnh giấy không nói chỗ đó là đâu, chỉ có đường đi. Đây là một mật mã!'),
        ['lesson', 'directions'],
        vocab('go_along', 'turn_left', 'turn_right'),
        say('me', 'We find the note in this restaurant. So we start here, at the red star.', 'Mình tìm thấy mảnh giấy ở nhà hàng này. Vậy mình bắt đầu từ đây, chỗ ngôi sao đỏ.'),
        say('phong', 'Easy! Go out of the door and turn left… this way, to Lan’s bakery!', 'Dễ ợt! Ra khỏi cửa rồi rẽ trái… lối này, về phía tiệm bánh nhà Lan!'),
        mcq('rc_q_door', 'Bạn bước ra khỏi cửa Bếp nhà Tư, mặt quay ra phố Bạch Đằng. “Turn left” là đi về phía nào?', [
          ['Towards the café and Nguyen Du Street.', 1],
          ['Towards Lan’s bakery and Tran Hung Dao Street.', 'Đó là bên trái của tấm bản đồ, không phải bên trái của bạn. Ra khỏi cửa, mặt bạn quay xuống phố: tay trái chỉ về phía quán cà phê và phố Nguyễn Du.'],
          ['Across the street to Mrs. Oanh’s shop.', 'Sang bên kia đường là đi thẳng, không phải rẽ trái.'],
        ], { art: 'rc_map', words: ['turn_left', 'turn_right', 'cafe'] }),
        say('lan', 'Phong! You are looking at the map, not at the street!', 'Phong! Cậu đang nhìn theo tấm bản đồ, chứ không phải theo hướng mình đi ngoài phố!'),
        say('phong', 'Oops. My left… your left… OK, OK!', 'Ối. Trái của tớ… trái của cậu… Rồi, rồi!'),
        vocab('bookshop'),
        mcq('rc_q_place', 'Đi theo cả mảnh giấy trên bản đồ. Nơi đó là đâu?', [
          ['the bookshop', 1],
          ['the flower shop', 'Cửa hàng hoa ở bên PHẢI phố Nguyễn Du, giữa ngân hàng và hiệu thuốc. Mảnh giấy nói “on your left, between the post office and the café”.'],
          ['the toy shop', 'Tới cửa hàng đồ chơi là bạn đã rẽ phải ở cửa nhà hàng. Làm lại từ đầu: ra cửa, rẽ trái, đi dọc phố Bạch Đằng.'],
          ['the café', 'Quán cà phê là một trong hai chỗ ở hai bên. Nơi cần tìm nằm GIỮA bưu điện và quán cà phê.'],
        ], { art: 'rc_map', words: ['bookshop', 'go_along', 'turn_left', 'post_office', 'cafe'] }),
        write('rc_w_dir', 'Chép lại một dòng của mật mã bằng tiếng Anh: “Rẽ trái vào phố Nguyễn Du.”', 'Turn left into Nguyen Du Street.', [
          'Turn left {into|onto|on|in|to|at} Nguyen Du{| Street| St}.',
          '{|Then }turn left {into|onto} Nguyen Du{| Street}.',
        ], { words: ['turn_left'] }),
        say('me', 'It is the bookshop. “Go behind it. Look in the green box. 2 pm.”', 'Là hiệu sách. “Đi ra phía sau. Tìm trong cái thùng xanh. 2 giờ chiều.”'),
        say('lan', 'It is almost two o’clock! But wait, I know this neighbourhood. The back lane goes from the kitchen door to the back of the bookshop.', 'Gần hai giờ rồi! Nhưng khoan, tớ thuộc khu này. Con hẻm sau đi thẳng từ cửa bếp tới phía sau hiệu sách.'),
        mcq('rc_q_shorter', 'Nhìn bản đồ. Đường nào ngắn hơn để tới phía sau hiệu sách?', [
          ['The way along the back lane is shorter.', 1],
          ['The way along Bach Dang Street and Nguyen Du Street is shorter.', 'Đi theo hai con phố là phải vòng qua góc phố. Con hẻm sau đi thẳng từ cửa sau nhà hàng tới sau hiệu sách: ngắn hơn.'],
          ['The way along Tran Hung Dao Street is shorter.', 'Phố Trần Hưng Đạo ở phía bên kia nhà hàng, ngược hướng với hiệu sách. Đi lối đó còn xa hơn.'],
        ], { art: 'rc_map', words: ['bookshop'] }),
        say('phong', 'Then let’s go! Run!', 'Thế thì đi thôi! Chạy!'),
        ['flag', 'map_done'],
      ] },
    ],
    idle: [nar('Tấm bản đồ khu phố vẽ tay: phố Bạch Đằng, phố Nguyễn Du, phố Trần Hưng Đạo và các cửa hàng. Bếp nhà Tư ở góc phố Trần Hưng Đạo, có ngôi sao đỏ. Xa xa bên trái là dãy nhà cũ: nhà bạn, tiệm bánh bà Hạnh, hiệu sách ông Thanh và quán trà cô Kim.')],
  };

  // Kitchen
  T.rc_bao = {
    room: 'rc_kitchen', x: 12.2, y: 5, npc: 'bao', label: 'Anh Bảo',
    beats: [
      { id: 'bao_talk', when: ['ch=1'], steps: [
        say('bao', 'Hi. I’m Bao. I’m the waiter here. Today I cook too, because Mr. Tu can’t.', 'Chào em. Anh là Bảo, phục vụ bàn ở đây. Hôm nay anh nấu bếp luôn, vì bác Tư không đứng bếp được.'),
        vocab('waiter'),
        order('rc_o_time', 'Hỏi anh Bảo: “Anh dọn nhà kho lúc mấy giờ?”', 'What time do you clean the storeroom?', { words: ['storeroom'] }),
        say('bao', 'I clean it at nine every morning. Today at nine, the light is OK and the rug is next to the door.', 'Sáng nào anh cũng dọn lúc chín giờ. Chín giờ hôm nay đèn vẫn sáng, thảm vẫn nằm cạnh cửa.'),
        ['stmt', 'bao_nine'],
        say('bao', 'I have the second key. Here it is, on my belt.', 'Anh giữ chiếc chìa khoá thứ hai. Nó đây, đeo ở thắt lưng anh.'),
        say('phong', 'Aha! He has a key! Bao is the thief!', 'A ha! Anh ấy có chìa khoá! Anh Bảo là kẻ trộm!'),
        say('bao', 'No! From eleven, I’m in the dining room all the time! Ask Mr. Long.', 'Không! Từ mười một giờ anh ở ngoài phòng ăn suốt! Em cứ hỏi bác Long.'),
        say('bao', 'And I don’t want Mr. Tu’s book. I want to learn from Mr. Tu. I want to be a chef one day.', 'Mà anh đâu cần cuốn sổ của bác Tư. Anh muốn được bác dạy. Anh muốn một ngày nào đó thành đầu bếp.'),
      ] },
      { id: 'bao_veg', when: ['ch>=2'], steps: [
        say('bao', 'Detective, that vegetable man… I don’t know him. Our vegetable man is Mr. Ba.', 'Thám tử ơi, cái người giao rau ấy… anh không quen. Người giao rau của nhà hàng là bác Ba cơ.'),
        say('bao', 'Mr. Ba comes on Monday and Thursday. Never on Saturday.', 'Bác Ba tới vào thứ Hai và thứ Năm. Không bao giờ vào thứ Bảy.'),
        ['ch', { id: 'rc_c_veg', type: 'contra', q: 'Có một lời khai trái với chứng cứ. Chọn lời khai đó và chứng cứ bác bỏ nó.',
          stmts: ['veg_saturday', 'bao_nine', 'oanh_counter'], evid: ['rc_days', 'rc_lock', 'rc_bulb', 'long_room'], stmt: 'veg_saturday', ev: ['rc_days'],
          why: 'Khang nói thứ Bảy nào cũng mang rau tới. Nhưng lịch giao hàng ghi: rau đến vào thứ Hai và thứ Năm, do bác Ba giao; thứ Bảy không ai giao hàng. Anh ta nói dối!' }],
        nar('Bạn chạy ra cửa sau. Không còn ai cả. Người giao rau đã đi mất từ lúc nào.'),
        nar('Bác Tư chống nạng ra tới cửa bếp.'),
        say('tu', 'Let me think. That man comes at a quarter to eleven. I say: wait, my money is in the dining room.', 'Để bác nghĩ xem. Người đó tới lúc mười giờ bốn lăm. Bác bảo: chờ chút, tiền để ngoài phòng ăn.'),
        say('tu', 'Then I sit with Long. At twenty past eleven, I pay the man and he goes out of the back door.', 'Rồi bác ngồi với ông Long. Mười một giờ hai mươi bác trả tiền, anh ta đi ra cửa sau.'),
        say('tu', 'At half past eleven, I go down the stairs… and boom.', 'Mười một rưỡi bác xuống cầu thang… và rầm.'),
        ['stmt', 'tu_time'],
        ['ch', { id: 'rc_t_time', type: 'timeline', items: [
          { t: '9:00', en: 'Bao cleans the storeroom. The light is OK.' },
          { t: '10:45', en: 'The vegetable man comes to the kitchen.' },
          { t: '11:00', en: 'Mr. Tu sits with Mr. Long. Nobody watches the kitchen.' },
          { t: '11:20', en: 'Mr. Tu pays the man. The man goes out of the back door.' },
          { t: '11:30', en: 'Mr. Tu goes down the stairs. There is no light.' },
          { t: '12:00', en: 'Lan, Phong and the detective come with bread.' },
        ] }],
        say('me', 'From eleven to twenty past eleven, nobody watches the kitchen. Only the vegetable man is there.', 'Từ mười một giờ đến mười một giờ hai mươi, không ai trông bếp. Chỉ có người giao rau ở đó.'),
        say('phong', 'So it is him! Let’s catch him!', 'Vậy là hắn! Đi bắt hắn thôi!'),
        say('me', 'Wait, Phong. A lie is not proof. Let’s look at the stairs again, with the light on this time.', 'Khoan đã, Phong. Nói dối chưa phải là bằng chứng. Mình xem lại cầu thang đi, lần này bật đèn lên.'),
      ] },
    ],
    idle: [say('bao', 'The kitchen is hotter than the dining room!', 'Trong bếp nóng hơn ngoài phòng ăn nhiều!')],
  };
  T.rc_khang = {
    room: 'rc_kitchen', x: 16.8, y: 5.8, npc: 'khang', label: 'Anh giao rau', when: ['ch=1'],
    beats: [
      { id: 'veg_talk', when: ['ch=1'], steps: [
        nar('Cạnh cửa sau có một người đàn ông đội mũ lưỡi trai đen, mặc áo khoác tối màu. Anh ta cúi xuống nhìn quanh gầm bàn, như đang tìm gì đó.'),
        say('me', 'Excuse me. Who are you?', 'Xin lỗi. Anh là ai ạ?'),
        say('khang', 'Me? I’m Khang. I’m the vegetable man. I bring vegetables here every Saturday.', 'Tôi á? Tôi là Khang. Tôi giao rau. Thứ Bảy nào tôi cũng mang rau tới đây.'),
        vocab('vegetables'),
        ['stmt', 'veg_saturday'],
        say('khang', 'I’m looking for my pen. Is it under the table? No…', 'Tôi đang tìm cái bút. Ở dưới gầm bàn à? Không có…'),
        order('rc_o_cap', 'Ghi vào sổ tay: “Anh ấy đang đội một chiếc mũ lưỡi trai đen.”', 'He is wearing a black cap.'),
        say('khang', 'That waiter has a key, you know. Ask him about it, kids.', 'Cái cậu phục vụ kia có chìa khoá đấy. Hỏi cậu ta đi, mấy đứa.'),
        say('khang', 'I’m busy. Go and play, kids.', 'Tôi bận lắm. Đi chơi đi, mấy đứa.'),
        say('phong', 'Play? We are detectives!', 'Chơi á? Bọn cháu là thám tử đấy!'),
      ] },
    ],
    idle: [say('khang', 'No pen here… Where is it?', 'Không thấy cái bút đâu… Nó ở đâu nhỉ?')],
  };
  T.rc_days = {
    room: 'rc_kitchen', x: 7.2, y: 0.55, prop: 'noticeboard', w: 1.4, h: 0.8, flat: true, label: 'Lịch giao hàng',
    beats: [
      { id: 'days_look', when: ['ch=1'], steps: [
        nar('Trên tường bếp ghim một tờ lịch giao hàng của nhà hàng.'),
        ['doc', 'rc_days'],
        read('rc_r_days', 'rc_days', [
          q('rc_r_days1', 'When does Mr. Ba bring vegetables?', [
            ['on Monday and Thursday', 1],
            ['on Saturday', 'Dòng Saturday chỉ có dấu gạch ngang: thứ Bảy không ai giao hàng cả.'],
            ['every day', 'Lịch chỉ ghi rau ở hai dòng: Monday và Thursday. Không phải ngày nào cũng có.'],
          ]),
          q('rc_r_days2', 'What comes on Friday?', [
            ['rice noodles', 1],
            ['fish', 'Cá (fish) đến vào thứ Ba (Tuesday), do cô Liên giao. Thứ Sáu là bún (rice noodles).'],
            ['vegetables', 'Rau đến vào thứ Hai và thứ Năm. Thứ Sáu là bún (rice noodles).'],
          ]),
        ], { words: ['vegetables'] }),
        say('me', 'Hmm. Nobody brings anything on Saturday.', 'Hừm. Thứ Bảy thì không ai giao gì cả.'),
        ['clue', 'rc_days'],
      ] },
    ],
    idle: [nar('Lịch giao hàng: thứ Hai và thứ Năm rau (bác Ba), thứ Ba cá, thứ Sáu bún. Thứ Bảy để trống.')],
  };
  T.rc_lock = {
    room: 'rc_kitchen', x: 5.4, y: 0.6, prop: 'recipe_padlock', w: 0.7, h: 0.7, flat: true, label: 'Ổ khoá cửa kho',
    beats: [
      { id: 'lock_look', when: ['ch=1', 'beat:long_talk'], steps: [
        nar('Bác Long đặt đũa xuống, đi theo bạn vào bếp. Bác cúi sát nhìn ổ khoá móc trên cửa kho.'),
        say('long', 'Look at these small lines on the lock. They are new. Somebody opens it with a thin wire.', 'Nhìn mấy vết xước nhỏ trên ổ khoá này. Vết còn mới. Có người mở nó bằng một sợi dây thép nhỏ.'),
        vocab('lock', 'wire'),
        say('long', 'I know this trick. I know it from my old job.', 'Bác biết mánh này. Bác từng thấy nó hồi còn làm việc cũ.'),
        mcq('rc_q_oldjob', 'Bác Long biết mánh mở khoá này từ đâu?', [
          ['Từ công việc cũ của bác.', 1],
          ['Từ một cuốn sách.', 'Bác không nói tới sách. “from my old job” là từ công việc cũ của bác.'],
          ['Từ một bộ phim trên TV.', 'Bác không nói tới phim. “my old job” là công việc cũ của bác.'],
        ], { listen: 'I know this trick. I know it from my old job.', speaker: 'long', words: ['lock', 'wire'] }),
        say('phong', 'Your old job? What is your old job, Mr. Long?', 'Việc cũ ạ? Việc cũ của bác là gì thế, bác Long?'),
        say('long', 'Oh… that is a long story, Phong.', 'Ồ… chuyện dài lắm, Phong ạ.'),
        nar('Bác Long mỉm cười rồi quay về bàn ăn. Bác không nói thêm gì nữa.'),
        ['clue', 'rc_lock'],
      ] },
    ],
    idle: [nar('Ổ khoá móc trên cửa kho. Quanh lỗ khoá có mấy vết xước nhỏ còn mới.')],
  };

  // Storeroom
  T.rc_bulb = {
    room: 'rc_store', x: 6.0, y: 0.5, prop: 'recipe_bulb', w: 0.8, h: 0.8, flat: true, label: 'Bóng đèn',
    beats: [
      { id: 'bulb_look', when: ['ch=1', 'beat:tu_talk'], steps: [
        nar('Cầu thang dẫn xuống tầng hầm tối om. Lan bật đèn pin điện thoại, soi lên bóng đèn trên tường.'),
        vocab('stairs', 'light_bulb'),
        say('me', 'Look at the light bulb. It is not broken.', 'Nhìn bóng đèn này. Nó không vỡ.'),
        say('lan', 'It is loose! Somebody turns it.', 'Nó bị lỏng! Có người vặn nó ra.'),
        mcq('rc_q_loose', 'Bóng đèn không vỡ, chỉ bị vặn lỏng. Điều đó cho thám tử biết gì?', [
          ['Somebody turns the bulb. Then there is no light on the stairs.', 1],
          ['The bulb is very old.', 'Bóng đèn cũ thì có thể cháy, nhưng không tự lỏng ra được. Phải có người vặn nó.'],
          ['Mr. Tu’s head breaks the bulb.', 'Bóng đèn không vỡ. Mà bác Tư ngã xuống dưới chứ không đụng lên trên.'],
        ], { words: ['light_bulb', 'stairs'] }),
        write('rc_w_bulb', 'Ghi vào sổ tay: “Bóng đèn bị lỏng.”', 'The light bulb is loose.', [
          'The {|light }bulb{ is|’s} loose{| now}.',
          'The {|light }bulb {on the wall|above the stairs|on the stairs} is loose.',
          '{The|This} light{ is|’s} loose.',
        ], { words: ['light_bulb'] }),
        ['clue', 'rc_bulb'],
      ] },
      { id: 'bulb_fix', when: ['ch>=2'], steps: [
        nar('Bạn kiễng chân, vặn chặt bóng đèn. Tách! Đèn bật sáng.'),
        order('rc_o_bright', 'Xếp thành câu: “Bây giờ cầu thang sáng hơn.”', 'Now the stairs are brighter.', { also: ['The stairs are brighter now.'], words: ['stairs'] }),
        say('lan', 'Look! There is a note next to the rug. And something white on the third step!', 'Nhìn kìa! Có một mảnh giấy cạnh tấm thảm. Còn trên bậc thứ ba có cái gì trắng trắng!'),
      ] },
    ],
    idle: [nar('Bóng đèn trên đầu cầu thang kho. Lúc nãy nó bị vặn lỏng nên không sáng.')],
  };
  T.rc_rug = {
    room: 'rc_store', x: 4.5, y: 1.55, prop: 'recipe_steprug', w: 1.4, h: 0.6, flat: true, label: 'Tấm thảm', when: ['flag:intro'],
    beats: [
      { id: 'rug_look', when: ['ch=1', 'beat:tu_talk'], steps: [
        nar('Ở đầu cầu thang có một tấm thảm nhỏ. Một nửa tấm thảm thò ra ngoài mép bậc trên cùng.'),
        vocab('rug'),
        say('lan', 'Mr. Tu says the rug is always next to the door. Now it is on the edge of the top step.', 'Bác Tư nói tấm thảm lúc nào cũng nằm cạnh cửa. Giờ nó lại nằm ở mép bậc trên cùng.'),
        mcq('rc_q_rug', 'Where is the rug now?', [
          ['on the edge of the top step', 1],
          ['next to the door', 'Đó là chỗ của tấm thảm mọi ngày. Bây giờ nó nằm ở mép bậc trên cùng.'],
          ['under the shelf', 'Cái kệ ở tận góc kho, xa cầu thang. Tấm thảm đang ở mép bậc trên cùng.'],
        ], { words: ['rug', 'stairs'] }),
        say('phong', 'In the dark, your foot is on the rug, and whoosh! Down the stairs!', 'Trong bóng tối, chân giẫm lên thảm thế là vèo! Lăn xuống cầu thang!'),
        ['clue', 'rc_rug'],
      ] },
    ],
    idle: [nar('Tấm thảm nhỏ ở đầu cầu thang. Nó vốn phải nằm cạnh cửa.')],
  };
  T.rc_box = {
    room: 'rc_store', x: 16.4, y: 1.6, prop: 'recipe_bookbox', w: 1.2, h: 0.8, label: 'Hộp gỗ',
    beats: [
      { id: 'box_look', when: ['ch=1'], steps: [
        nar('Trên chiếc tủ nhỏ ở góc kho có một hộp gỗ mở nắp. Bên trong trống trơn, chỉ còn một vệt sạch hình chữ nhật: chỗ cuốn sổ vẫn nằm.'),
        say('me', 'The recipe box is empty.', 'Hộp đựng sổ công thức trống không.'),
      ] },
    ],
    idle: [nar('Hộp gỗ trống. Cuốn sổ đỏ không còn ở đây.')],
  };
  T.rc_paper = {
    room: 'rc_store', x: 5.75, y: 1.95, prop: 'paper', w: 0.5, h: 0.4, flat: true, label: 'Mảnh giấy', when: ['beat:bulb_fix'],
    beats: [
      { id: 'note_look', when: ['ch>=2'], steps: [
        nar('Sát mép tấm thảm có một mảnh giấy gấp đôi. Chắc nó rơi ra khỏi túi ai đó lúc người ấy cúi xuống kéo tấm thảm. Lúc nãy tối quá, không ai thấy.'),
        ['doc', 'rc_note'],
        say('me', 'It is a note with directions. “Go out of the door. Turn left…”', 'Đây là một mảnh giấy chỉ đường. “Ra khỏi cửa. Rẽ trái…”'),
        say('lan', 'Look at the back of the paper.', 'Xem mặt sau tờ giấy đi.'),
        mcq('rc_q_noteback', 'Nhìn mặt sau mảnh giấy. Đây là giấy gì?', [
          ['A delivery note from GREEN FIELD VEGETABLES.', 1],
          ['A page of Mrs. Oanh’s notebook.', 'Sổ của cô Oanh màu xanh lá và toàn câu hỏi về món bún. Mặt sau tờ giấy này in chữ GREEN FIELD VEGETABLES: giấy giao rau.'],
          ['A bill from Lan’s bakery.', 'Tiệm bánh nhà Lan không in chữ GREEN FIELD VEGETABLES. Đây là giấy giao rau.'],
        ], { art: 'rc_note', words: ['vegetables'] }),
        say('phong', 'Vegetables! The vegetable man!', 'Rau! Người giao rau!'),
        say('me', 'And the paper is next to the rug. The person with this paper moves the rug, and the paper falls out of a pocket.', 'Mà tờ giấy lại nằm sát mép tấm thảm. Người mang tờ giấy này đã kéo tấm thảm, và tờ giấy rơi ra khỏi túi.'),
        ['clue', 'rc_note'],
      ] },
    ],
    idle: [nar('Chỗ mảnh giấy rơi, sát mép tấm thảm.')],
  };
  T.rc_crane = {
    room: 'rc_store', x: 3.9, y: 3.0, prop: 'recipe_crane', w: 0.6, h: 0.5, flat: true, label: 'Con hạc giấy', when: ['beat:bulb_fix', '!clue:rc_crane'],
    beats: [
      { id: 'crane_look', when: ['ch>=2'], steps: [
        nar('Trên bậc thứ ba có một con hạc gấp bằng giấy trắng. Trên cánh có một chữ in hoa viết bằng mực xanh.'),
        say('me', 'A paper crane! There is a word on it: OLD.', 'Một con hạc giấy! Trên đó có một chữ: OLD.'),
        say('lan', 'SAVE… THE… OLD. Save the old… what?', 'SAVE… THE… OLD. Cứu những… cái gì cũ?'),
        say('phong', 'The old restaurant? The old street? Who makes these cranes?', 'Nhà hàng cũ? Con phố cũ? Ai gấp mấy con hạc này nhỉ?'),
        nar('Lúc nãy cầu thang tối quá, chẳng ai nhìn thấy con hạc. Bạn cẩn thận cất nó vào sổ tay.'),
        ['clue', 'rc_crane'],
      ] },
    ],
    idle: [nar('Bậc thứ ba của cầu thang. Có một con hạc giấy trắng nằm ở đây.')],
  };

  // Back lane
  T.rc_greenbox = {
    room: 'rc_lane', x: 17.7, y: 1.9, prop: 'recipe_greenbox', w: 1.3, h: 0.9, label: 'Thùng màu xanh',
    beats: [
      { id: 'greenbox_look', when: ['ch>=2', 'flag:map_done'], steps: [
        nar('Cuối con hẻm, sau cửa sau hiệu sách, mấy thùng rau rỗng xếp chồng lên nhau. Cái trên cùng là một thùng nhựa xanh lá có nắp đậy.'),
        nar('Bạn vừa tới nơi thì một người đàn ông từ phố Nguyễn Du rẽ vào hẻm: mũ lưỡi trai đen, áo khoác tối màu. Hắn cúi xuống nhấc cái thùng xanh.'),
        say('me', 'Stop! That box is not yours!', 'Dừng lại! Cái thùng đó không phải của anh!'),
        nar('Người đàn ông giật mình, buông cái thùng rồi quay đầu chạy ra phố Nguyễn Du. Phong lao theo như một mũi tên.'),
        nar('Bạn mở nắp thùng. Bên trong, dưới mấy lá rau héo, là một cuốn sổ bìa đỏ đã sờn góc.'),
        say('lan', 'Mr. Tu’s recipe book! It is here!', 'Cuốn sổ công thức của bác Tư! Nó đây rồi!'),
        ['clue', 'rc_book'],
        ['flag', 'khang_ran'],
      ] },
    ],
    idle: [nar('Mấy thùng rau rỗng xếp chồng sau cửa sau hiệu sách. Cái trên cùng là một thùng nhựa xanh lá có nắp đậy.')],
  };
  T.rc_phong2 = {
    room: 'rc_lane', x: 15.4, y: 4.6, npc: 'phong', label: 'Phong', when: ['flag:khang_ran'],
    beats: [
      { id: 'card_look', when: ['beat:greenbox_look'], steps: [
        say('phong', 'Huff… huff… He is faster than me! He runs into the crowded street.', 'Hộc… hộc… Hắn chạy nhanh hơn tớ! Hắn lẩn vào phố đông người mất rồi.'),
        say('phong', 'But look. He drops this card.', 'Nhưng nhìn này. Hắn đánh rơi tấm thiếp này.'),
        mcq('rc_q_card', 'Read the card. Where does Khang work?', [
          ['at Quach Phat Company', 1],
          ['at Green Field Vegetables', 'Tấm thiếp ghi QUACH PHAT COMPANY. Hắn không phải người giao rau thật: lịch giao hàng ghi người giao rau là bác Ba.'],
          ['at the bookshop', 'Tấm thiếp không nói gì về hiệu sách. Trên đó ghi QUACH PHAT COMPANY · Khang · Assistant.'],
        ], { art: 'rc_card' }),
        say('me', 'Khang! So the man in the black cap is Khang, the vegetable man!', 'Khang! Vậy kẻ đội mũ đen chính là Khang, anh giao rau!'),
        say('lan', 'Quach Phat… the company that wants our bakery and Mr. Tu’s restaurant!', 'Quách Phát… chính là công ty muốn mua tiệm bánh nhà tớ và nhà hàng của bác Tư!'),
        write('rc_w_works', 'Ghi vào sổ tay: “Khang làm việc cho Công ty Quách Phát.”', 'Khang works for Quach Phat Company.', [
          '{Khang|He} works {for|at} {|the }Quach Phat{| Company}.',
          '{Khang|He} is an assistant {at|for} {|the }Quach Phat{| Company}.',
        ]),
        say('phong', 'Look, I have the card, detective! This time I am a big help. Right?', 'Tớ nhặt được tấm thiếp đấy, thám tử! Lần này tớ giúp được nhiều lắm. Đúng không?'),
        say('me', 'Right, Phong. Thank you!', 'Đúng thế, Phong. Cảm ơn cậu!'),
        ['clue', 'rc_card'],
      ] },
    ],
    idle: [say('phong', 'He is faster than me… but next time, I win!', 'Hắn nhanh hơn tớ… nhưng lần sau tớ thắng!')],
  };

  // ---- chapters -----------------------------------------------------------------------------------
  C.chapters = [
    {
      title: 'Accident or Not?', titleVi: 'Tai nạn hay cố ý?',
      recap: 'Trưa thứ Bảy ở nhà hàng Bếp nhà Tư trên phố Bạch Đằng. Bác đầu bếp Tư ngã ở cầu thang kho, gãy chân (bác sĩ đã bó bột, bác không sao). Cuốn sổ công thức gia truyền màu đỏ biến mất khỏi kho. Bạn đi cùng Lan và Phong. Việc đầu tiên: hỏi chuyện mọi người và xem cầu thang kho.',
      goals: [
        { text: 'Hỏi chuyện bác Tư và Lan', done: ['beat:tu_talk', 'beat:lan_talk'],
          hints: ['Bác Tư là người bị ngã. Bác đang ở ngay trong phòng ăn. Lan cũng ở đó.', 'Trong phòng ăn, bấm vào bác Tư (đội mũ đầu bếp trắng, đứng cạnh chiếc bàn ở góc dưới bên trái). Rồi bấm vào Lan (áo hồng, ở phía dưới, giữa phòng).'] },
        { text: 'Hỏi bác Long, cô Oanh và xem tấm bản đồ phố trên tường', done: ['beat:long_talk', 'beat:oanh_talk', 'beat:map_look'],
          hints: ['Lúc bác Tư ngã, ai đang ở trong phòng ăn? Hỏi những người ngồi ăn ở đây. Tấm bản đồ cũng sẽ có ích.', 'Bấm vào bác Long (mũ xanh, bên phải chiếc bàn giữa phòng), rồi cô Oanh (đứng trước quầy, góc trên bên phải), rồi tấm bản đồ khung gỗ trên tường trên, bên trái quầy.'] },
        { text: 'Xem cầu thang kho: bóng đèn và tấm thảm', done: ['clue:rc_bulb', 'clue:rc_rug'],
          hints: ['Nhà kho ở dưới nhà bếp. Vào bếp, rồi đi qua cửa “Storeroom”. Hỏi chuyện bác Tư trước đã.', 'Phòng ăn → cửa “Kitchen” ở tường bên phải → cửa “Storeroom” ở tường trên, bên trái. Trong kho, bấm vào bóng đèn trên tường bên phải cửa, rồi bấm vào tấm thảm ở bậc trên cùng.'] },
        { text: 'Trong bếp: hỏi anh Bảo, người giao rau, và đọc lịch giao hàng', done: ['beat:bao_talk', 'beat:veg_talk', 'clue:rc_days'],
          hints: ['Trong bếp có hai người: anh phục vụ và một người lạ đội mũ đen. Trên tường còn có tờ lịch giao hàng.', 'Trong bếp, bấm vào anh Bảo (tạp dề đen, bên phải bàn bếp), rồi người đội mũ đen gần cửa sau ở bên phải, rồi tờ giấy ghim trên tường trên, bên trái bếp lò.'] },
        { text: 'Cùng bác Long xem ổ khoá cửa kho', done: ['clue:rc_lock'],
          hints: ['Bác Long rất tinh mắt. Hỏi chuyện bác Long trong phòng ăn trước, rồi bác sẽ đi xem ổ khoá cùng bạn.', 'Trong bếp, bấm vào ổ khoá móc ngay bên phải cửa “Storeroom” (tường trên, bên trái).'] },
      ],
      end: [
        nar('Mọi người quay lại phòng ăn. Phong đứng giữa phòng, chống nạnh.'),
        say('phong', 'Easy! Bao has a key. He opens the storeroom and he takes the book. Bao is the thief!', 'Dễ ợt! Anh Bảo có chìa khoá. Anh ấy mở kho rồi lấy cuốn sổ. Anh Bảo là kẻ trộm!'),
        say('bao', 'No! Please, no!', 'Không! Không phải anh đâu!'),
        mcq('rc_q_phong1', 'Manh mối nào cho thấy Phong đoán SAI?', [
          ['There are small lines on the lock: somebody opens it with a thin wire.', 1],
          ['The light bulb is loose.', 'Bóng đèn lỏng cho biết có người cố ý làm tối cầu thang, nhưng không cho biết người đó có chìa khoá hay không.'],
          ['Nobody brings vegetables on Saturday.', 'Lịch giao hàng nói về người giao rau, không nói gì về anh Bảo và chiếc chìa khoá.'],
        ], { words: ['lock', 'wire'] }),
        say('me', 'Bao has a key, Phong. A person with a key doesn’t need a wire. And Mr. Long sees Bao in the dining room.', 'Anh Bảo có chìa khoá mà, Phong. Có chìa khoá thì cần gì dây thép. Với lại bác Long thấy anh Bảo ở phòng ăn suốt.'),
        say('phong', 'Hmm… OK. Sorry, Bao.', 'Hừm… Thôi được. Em xin lỗi anh Bảo.'),
        mcq('rc_q_accident', 'Vậy bác Tư ngã là tai nạn, hay có người cố ý?', [
          ['Có người cố ý: ai đó vặn lỏng bóng đèn và kéo tấm thảm ra mép bậc.', 1],
          ['Tai nạn: bóng đèn cũ tự hỏng.', 'Bóng đèn không hỏng, chỉ bị vặn lỏng. Anh Bảo nói lúc chín giờ đèn vẫn sáng.'],
          ['Tai nạn: bác Tư đi vội quá.', 'Ngày nào bác cũng đi cầu thang này. Hôm nay khác ở chỗ đèn bị vặn lỏng và tấm thảm bị dời khỏi chỗ cũ: có người làm.'],
        ], { words: ['light_bulb', 'rug'] }),
        say('tu', 'On purpose? Who wants my book? And who wants me at the foot of the stairs?', 'Cố ý ư? Ai muốn lấy sổ của bác? Mà ai lại muốn bác nằm dưới chân cầu thang?'),
        say('phong', 'I know! Mrs. Oanh! She wants your recipe!', 'Cháu biết rồi! Cô Oanh! Cô ấy muốn có công thức của bác!'),
        say('oanh', 'Me?! Then read my notebook, young man!', 'Cô á?! Thế thì đọc sổ của cô đi, chàng trai!'),
        nar('Lúc ấy không ai để ý: người giao rau đội mũ đen đã lặng lẽ đi mất qua cửa sau.'),
        ['chapter'],
      ],
    },
    {
      title: 'The Paper of Directions', titleVi: 'Mảnh giấy chỉ đường',
      recap: 'Bóng đèn cầu thang kho bị vặn lỏng, tấm thảm bị kéo ra mép bậc: có người cố ý làm bác Tư ngã. Ổ khoá kho bị mở bằng dây thép, nên không phải anh Bảo (anh có chìa khoá, và bác Long thấy anh ở phòng ăn). Phong lại nghi cô Oanh. Người giao rau tên Khang nói thứ Bảy nào cũng giao rau, và giờ anh ta đã biến mất qua cửa sau.',
      goals: [
        { text: 'Đọc sổ tay của cô Oanh, rồi hỏi anh Bảo về người giao rau', done: ['beat:oanh_book', 'beat:bao_veg'],
          hints: ['Cô Oanh đòi bạn đọc sổ tay của cô. Còn anh Bảo thì biết rõ ai là người giao rau của nhà hàng.', 'Trong phòng ăn, bấm vào cô Oanh (trước quầy, góc trên bên phải). Rồi vào bếp, bấm vào anh Bảo (bên phải bàn bếp).'] },
        { text: 'Bật lại đèn cầu thang kho và xem kỹ các bậc', done: ['clue:rc_note', 'clue:rc_crane'],
          hints: ['Lúc nãy cầu thang tối quá. Có đèn rồi, biết đâu bạn thấy điều mới.', 'Vào kho, bấm vào bóng đèn trên tường bên phải cửa để vặn chặt. Rồi bấm vào mảnh giấy cạnh tấm thảm và con hạc ở phía trái bậc thứ ba của cầu thang.'] },
        { text: 'Giải mật mã: đi theo mảnh giấy trên bản đồ phố', done: ['beat:map_follow'],
          hints: ['Mảnh giấy chỉ có đường đi. Bắt đầu từ nhà hàng (ngôi sao đỏ) và nhớ: trái phải tính theo hướng bạn đi.', 'Trong phòng ăn, bấm vào tấm bản đồ khung gỗ trên tường trên, bên trái quầy.'] },
        { text: 'Ra hẻm sau, tìm cái thùng xanh sau hiệu sách', done: ['clue:rc_book', 'clue:rc_card'],
          hints: ['Lan nói hẻm sau đi thẳng từ cửa bếp tới phía sau hiệu sách. Nhanh lên, gần 2 giờ rồi!', 'Trong bếp, đi qua cửa “Back door” ở tường bên phải. Ở hẻm, đi tới cuối bên phải, bấm vào thùng xanh lá cạnh cửa có biển BOOKSHOP. Sau đó bấm vào Phong.'] },
      ],
      end: [
        nar('Bạn ôm cuốn sổ đỏ chạy về phòng ăn. Bác Tư đỡ lấy cuốn sổ, tay run run.'),
        say('tu', 'My grandmother’s book! Thank you, kids!', 'Cuốn sổ của bà bác! Cảm ơn các cháu!'),
        say('tu', 'But tell me, detective. Who takes it? Who turns my bulb and moves my rug?', 'Nhưng nói bác nghe, thám tử. Ai lấy nó? Ai vặn bóng đèn và kéo tấm thảm của bác?'),
        nar('Trước khi trả lời bác Tư, hãy mở sổ tay vụ án và xem lại các manh mối: bóng đèn lỏng, tấm thảm, ổ khoá có vết dây thép, lịch giao hàng, mảnh giấy chỉ đường, con hạc giấy, cuốn sổ trong thùng xanh, tấm danh thiếp. Rồi chọn người đã làm và manh mối chứng minh điều đó.'),
        ['ch', { id: 'rc_who', type: 'accuse', q: 'Ai đã bày bẫy ở cầu thang và lấy cuốn sổ công thức? Manh mối nào chứng minh?',
          whoQ: '1. Ai đã bày bẫy ở cầu thang và lấy cuốn sổ?',
          who: ['bao', 'oanh', 'khang'], culprit: 'khang',
          evid: ['rc_bulb', 'rc_rug', 'rc_lock', 'rc_days', 'rc_note', 'rc_crane', 'rc_book', 'rc_card'], ev: ['rc_note', 'rc_book', 'rc_card'],
          whyWho: {
            bao: 'Anh Bảo có chìa khoá, đâu cần dây thép; thế mà ổ khoá có vết dây thép. Bác Long còn thấy anh Bảo ở phòng ăn suốt, khi bếp không có ai trông.',
            oanh: 'Cô Oanh ngồi ở quầy suốt buổi, bác Long nhìn thấy. Sổ tay của cô toàn câu hỏi về món bún: người đã có cuốn công thức thì không phải đoán nữa.',
          },
          whyEv: 'Manh mối này chưa nối thẳng một người với tấm thảm hay cuốn sổ. Hãy tìm manh mối cho thấy ai làm rơi tờ giấy cạnh tấm thảm, hoặc ai tới lấy cái thùng xanh.',
          whyE: {
            rc_bulb: 'Bóng đèn lỏng cho biết có người cố ý làm tối cầu thang, nhưng chưa cho biết người đó là ai.',
            rc_rug: 'Tấm thảm bị kéo ra mép bậc cho biết có người cố ý, nhưng chưa cho biết ai làm.',
            rc_lock: 'Vết dây thép cho biết người mở kho không có chìa (nên không phải anh Bảo), nhưng chưa chỉ ra là ai.',
            rc_days: 'Lịch giao hàng cho thấy Khang nói dối về ngày giao rau. Nói dối thì đáng ngờ, nhưng chưa chứng minh anh ta lấy cuốn sổ.',
            rc_crane: 'Con hạc giấy là của một người bí ẩn khác. Nó không cho biết ai lấy cuốn sổ.',
          },
          why: 'Đúng rồi! Mảnh giấy chỉ đường nằm cạnh tấm thảm bị kéo, và nó được viết trên mặt sau một phiếu giao rau GREEN FIELD: người kéo tấm thảm mang giấy giao rau. Mảnh giấy dẫn tới cái thùng xanh có cuốn sổ, và đúng 2 giờ, kẻ đội mũ đen tới lấy thùng, bỏ chạy, đánh rơi danh thiếp: QUACH PHAT COMPANY · Khang · Assistant. Đó là Khang, “người giao rau” giả!' }],
        mcq('rc_q_why', 'Vì sao Khang làm vậy?', [
          ['Quach Phat wants Mr. Tu’s restaurant. With no recipe and no chef, the restaurant can close.', 1],
          ['Khang wants to be a chef.', 'Người muốn làm đầu bếp là anh Bảo, và anh ấy muốn học bác Tư chứ không lấy trộm. Khang làm cho Công ty Quách Phát, công ty đang muốn mua nhà hàng.'],
          ['Khang wants to sell vegetables to Mr. Tu.', 'Khang không phải người giao rau thật: người giao rau của nhà hàng là bác Ba, vào thứ Hai và thứ Năm.'],
        ]),
        nar('Thì ra Khang giả làm người giao rau. Lúc bác Tư ra phòng ăn ngồi với bác Long, hắn dùng một sợi dây thép nhỏ mở ổ khoá kho, lấy cuốn sổ đỏ giấu vào một thùng rau rỗng. Rồi hắn vặn lỏng bóng đèn và kéo tấm thảm ra mép bậc, để bác Tư ngã, nhà hàng phải đóng cửa.'),
        nar('Khang không quen phố này nên chép đường đi ra mặt sau một tờ phiếu giao rau. Tờ giấy rơi khỏi túi lúc hắn cúi xuống kéo tấm thảm. Hắn đem thùng giấu sau hiệu sách, định đúng 2 giờ, lúc hẻm vắng, quay lại lấy. Trong lúc chờ, hắn lẻn về bếp “tìm cái bút”, thật ra là tìm tờ giấy, nhưng không thấy.'),
        say('long', 'I’m calling the police now. They can find this Khang.', 'Bác gọi công an ngay đây. Họ sẽ tìm ra cái anh Khang này.'),
        say('long', 'A thin wire, a black cap, a big company… I don’t like this, detective. Be careful.', 'Một sợi dây thép, một cái mũ đen, một công ty lớn… Bác không thích chuyện này chút nào, thám tử ạ. Cẩn thận đấy.'),
        say('oanh', 'Tu, I’m sorry. I’m very nosy, but I’m not a thief.', 'Ông Tư, tôi xin lỗi. Tôi tò mò quá thật, nhưng tôi không phải kẻ trộm.'),
        say('tu', 'It’s OK, Oanh. Come and cook with me on Monday. I can’t walk, but I can talk!', 'Không sao đâu, bà Oanh. Thứ Hai sang nấu với tôi. Tôi không đi được, nhưng nói thì được!'),
        say('bao', 'And me, Mr. Tu?', 'Còn cháu thì sao ạ, bác Tư?'),
        say('tu', 'You too, Bao. You are my legs now!', 'Cả cháu nữa, Bảo. Giờ cháu là đôi chân của bác!'),
        say('phong', 'He is faster than me, detective. But we are a good team. Right?', 'Hắn chạy nhanh hơn tớ, thám tử ạ. Nhưng bọn mình là một đội ăn ý. Đúng không?'),
        say('me', 'Right, Phong. A good team.', 'Đúng thế, Phong. Một đội ăn ý.'),
        nar('Ở bàn cạnh cửa sổ, Vy lặng lẽ gấp lại chiếc khăn giấy. Người đàn ông mặc vest xám đứng dậy ra quầy trả tiền, không nói một lời.'),
        say('lan', 'Mr. Tu’s restaurant is OK now. But Quach Phat wants our bakery too…', 'Nhà hàng của bác Tư ổn rồi. Nhưng Quách Phát cũng muốn mua tiệm bánh nhà tớ…'),
        nar('Cuốn sổ đã về với bác Tư, sáu tuần nữa chân bác sẽ lành. Nhưng Khang chạy thoát, và cái tên Quách Phát lại xuất hiện. Con hạc thứ ba ghi chữ OLD. Hãy xem Bảng điều tra ở nhà bạn.'),
        ['finish'],
      ],
    },
  ];
})();
