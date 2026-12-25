// Episode 7 of the film: "Trận bóng không có thật" (The Match That Never Was), told from the case cases/film.
// As in the other episodes every voice speaks Vietnamese and the words on the picture are English
// (speak: 'vi'); what the people say is what they say in the game (cases/film/story.js). The English keeps
// to Unit 7: the present simple and continuous, TV words (programme, channel, live), Wh- questions and
// and / but / so / because. No past tense: the only "Was" is in the fixed title of the case; Friday evening is
// told in the present, as the case tells it.
// The steps are explained at the top of phim/may-quay.js.
// Rooms are 20 x 9 tiles. Lobby: the snack bar at (4.6, 3.4) with Ms. Tram behind it, the TV (2.6, 0.7) and the
// yellow raincoat (6.8, 0.7) on the wall over it, the stairs to the projection room in the top wall at x 10, the
// poster at (14, 1.4), the bench at (8, 6.9), the front door at (12.8, 7.6), the back lane through the left wall
// and the hall through the right wall at y 4. Projection room: the projector at (9, 2.6), its cable at (11.4, 3),
// the wet page at (9, 3), the door at the bottom (10, 8). Back lane: the back door at the top (10, 0), its lock
// at (11.4, 0.7), the tea stall at (5, 4). Hall: the seat with the crane at (16, 2.4), the screen along the top.
var TT = globalThis.TT = globalThis.TT || {};
TT.films = TT.films || {};

(function () {
  const say = (who, en, vi, o) => ['say', who, en, vi, o];
  const nar = (vi, en, o) => ['nar', vi, en, o];
  const line = (en, vi, o) => ['line', en, vi, o];
  const cam = (to, s) => ['cam', to, s];
  const walk = (who, pts, speed) => ['walk', who, pts, speed];
  const face = (who, dir) => ['face', who, dir];
  const wait = s => ['wait', s];
  const both = (...s) => ['together', ...s];
  const card = c => ['card', c];
  const HERO = 'An';                                    // what the narrator calls the detective
  const ENGLISH = { quiet: true, speak: 'en' };         // the English corner: the word is heard in English
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const C = TT.cases.film, V = C.vocab;
  const TEACHER = 'lan';                                // whose face stands beside the words of the English corner
  // Khang on Friday evening: a long dark raincoat over everything.
  const RAINCOAT = Object.assign({}, C.people.khang.look, { hat: '#232a36', shirt: '#232a36', pants: '#232a36' });

  // The question words, each with a small picture.
  const pic = inner => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 84">' + inner + '</svg>';
  const INK = 'stroke="#3a2a1a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  const ASK = [
    { word: 'What', vi: 'cái gì', tell: 'Hỏi cái gì, ta dùng What:', ex: 'What is on TV?',
      pic: pic('<rect x="112" y="14" width="76" height="50" rx="6" fill="#8fd3ff" ' + INK + '/><path d="M134 76 h32 M150 64 v12" fill="none" ' + INK + '/><text x="150" y="52" text-anchor="middle" font-family="sans-serif" font-size="36" font-weight="800" fill="#1f3a5f">?</text>') },
    { word: 'When', vi: 'khi nào', tell: 'Hỏi khi nào, ta dùng When:', ex: 'When is the match on?',
      pic: pic('<circle cx="150" cy="42" r="32" fill="#fff8e6" ' + INK + '/><path d="M150 42 V20 M150 42 L166 52" fill="none" ' + INK + '/><circle cx="150" cy="42" r="4" fill="#e9382f"/>') },
    { word: 'Who', vi: 'ai', tell: 'Hỏi ai, ta dùng Who:', ex: 'Who scores the goals?',
      pic: pic('<path d="M116 84 q0 -30 34 -30 q34 0 34 30 Z" fill="#20242c"/><circle cx="150" cy="32" r="22" fill="#20242c"/><text x="150" y="44" text-anchor="middle" font-family="sans-serif" font-size="32" font-weight="800" fill="#f4c430">?</text>') },
    { word: 'Why', vi: 'tại sao', tell: 'Hỏi tại sao, ta dùng Why:', ex: 'Why is the match off? Because it is raining.',
      pic: pic('<path d="M108 40 a20 16 0 0 1 30 -14 a24 20 0 0 1 46 4 a16 14 0 0 1 4 30 h-70 a16 16 0 0 1 -10 -20 Z" fill="#aab4c2" ' + INK + '/><path d="M126 70 l-6 12 M150 70 l-6 12 M174 70 l-6 12" fill="none" stroke="#3f7fd6" stroke-width="5" stroke-linecap="round"/>') },
  ];
  const ask = on => card({ kind: 'ladder', title: 'Ask the right question!', rows: ASK, on, who: TEACHER, still: on > 0 });
  const WORDS = ['cinema', 'projector', 'cable', 'channel', 'live', 'match'];

  TT.films['tap-07'] = {
    id: 'tap-07', case: 'film', hero: 'girl', heroName: HERO, speak: 'vi',
    title: 'Trận bóng không có thật', titleEn: 'The Match That Never Was',
    // The episode as six short upright films (see shorts in phim/may-quay.js).
    shorts: [
      { from: 1, hook: 'Ai cắt|*dây máy chiếu?*', name: 'Điện giật ở rạp chiếu phim cũ: tai nạn hay cố ý?', face: ['lan', 'worried'], cover: 56.5 },
      { from: 4, hook: '*Trang báo ướt*|dưới gầm bàn', name: 'Dây điện bị cắt và trang báo ướt dưới gầm bàn', face: ['phong', 'surprised'], cover: 27 },
      { from: 6, hook: 'Áo mưa vàng|*của ai?*', name: 'Chiếc áo mưa còn ướt và con hạc giấy cuối cùng', face: ['phong', 'happy'], cover: 20 },
      { from: 8, hook: 'Tối thứ Sáu|*anh ở đâu?*', name: 'Tám giờ tối thứ Sáu, anh ở đâu?', face: ['long', 'neutral'], cover: 21 },
      { from: 9, hook: 'Trận bóng|*không có thật!*', name: 'Lịch phát sóng thật và trận bóng không có thật', face: ['girl', 'surprised'], cover: 16 },
      { from: 12, hook: 'Đội thám tử|*Xứ Đông*', name: 'Đội thám tử Xứ Đông ra đời và 4 từ để hỏi', face: ['girl', 'happy'], cover: 29 },
    ],
    scenes: [
      // 1. Before the title: Friday evening in the projection room, and Quan's shock on Saturday morning (the
      //    game's opening film).
      {
        room: 'fm_booth', look: 'film', in: 0, light: 0.6, when: ['Friday, 8:00 pm', 'Thứ Sáu, 8 giờ tối'], whenFrom: 3.1, cam: { x: 10.4, y: 3.4, w: 8 },
        hide: ['fm_page'],
        cast: { culprit: { x: 10, y: 8.4, dir: 'up', hidden: true }, quan: { x: 10, y: 8.4, dir: 'up', hidden: true } },
        items: { page: { prop: 'film_page', x: 9, y: 3, w: 0.5, h: 0.3, hidden: true } },
        steps: [
          ['music', 'tense'], ['sfx', 'chapter'],
          card({ kind: 'hook', text: 'Who cuts the cable?', hot: ['cuts', 'cable'] }),
          cam({ x: 10.2, y: 4.2, w: 13 }, 3.4), wait(3.1), card(null),
          line('Friday evening. It’s raining, and the old cinema is closed.', 'Tối thứ Sáu. Trời đang mưa, rạp chiếu phim cũ đóng cửa.'),
          ['sfx', 'creak'], ['show', 'culprit'], ['sfx', 'tense'],
          both(walk('culprit', [[10, 6.2], [10.6, 3.9]], 1.3), cam({ x: 10.4, y: 3.6, w: 10.5 }, 3),
            line('Someone in a long raincoat is in the projection room.', 'Có ai đó mặc áo mưa dài đang ở trong phòng máy chiếu.')),
          face('culprit', 'up'), ['sfx', 'click'], wait(0.5),
          line('Snip! Something happens to the projector cable…', 'Tách! Có chuyện gì đó với dây điện của máy chiếu…'),
          ['show', 'page'], ['fall', 'page', 9, 3.1],
          line('A piece of paper falls under the table. The figure doesn’t see it.', 'Một mẩu giấy rơi xuống gầm bàn. Cái bóng không nhìn thấy.'),
          walk('culprit', [[10, 6.2], [10, 8.4]], 3), ['hide', 'culprit'], ['sfx', 'creak'],
          ['light', 0.1],
          ['show', 'quan'],
          both(walk('quan', [[10, 6.2], [10.6, 3.9]], 1.5),
            line('Saturday morning, ten past eight. Quan, the technician, turns on the projector.', 'Sáng thứ Bảy, 8 giờ 10. Anh Quân, kỹ thuật viên, bật máy chiếu.')),
          face('quan', 'up'),
          both(['flash'], ['shake', 0.7], ['sfx', 'thud']),
          line('Zap! A small electric shock! Quan falls down.', 'Xẹt! Điện giật! Anh Quân ngã xuống.'),
          wait(0.5),
        ],
      },
      // 2. The title.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'march'], ['sfx', 'chapter'],
          card({ kind: 'title', over: 'THÁM TỬ TIẾNG ANH', ep: 'Season 1 · Episode 7', title: 'The Match That Never Was', hot: ['match'], sub: 'Trận bóng không có thật',
            who: 'me', pic: 'fm_cable', other: ['phong', 'surprised'], stay: true }),
          wait(4.5),
        ],
      },
      // 3. The lobby of Sao Mai Cinema on Saturday morning: Quan with his hand in a bandage.
      {
        room: 'fm_lobby', via: 'wipe', cam: { x: 11, y: 6, w: 13 },
        cast: {
          quan: { x: 9.9, y: 6.4, dir: 'right' }, tram: { x: 5.6, y: 2.6, dir: 'down' },
          me: { x: 13.6, y: 8.3, dir: 'up' }, lan: { x: 14.4, y: 8.4, dir: 'up' }, phong: { x: 15, y: 8.5, dir: 'up' },
        },
        steps: [
          ['music', 'calm'],
          both(walk('me', [[12.4, 7], [11.6, 6.7]]), walk('lan', [[13.6, 7.2], [13, 6.2]]), walk('phong', [[14.6, 7.6], [14.2, 7.2]]), cam({ x: 11.6, y: 5.5, w: 10.4 }, 3.2),
            nar('Sáng thứ Bảy, rạp Sao Mai chiếu bộ phim tài liệu của anh Quân cho lớp 6A và 6B. Nhưng trong sảnh, tay anh Quân quấn băng trắng.', 'Saturday morning at Sao Mai Cinema. Classes 6A and 6B are here for Quan’s documentary. But Quan’s hand hurts.')),
          face('me', 'left'), face('lan', 'left'), face('phong', 'left'),
          say('quan', 'I’m OK, children. Only my hand hurts a little.', 'Anh không sao đâu các em. Chỉ hơi đau tay một chút thôi.', { mood: 'happy' }),
          say('quan', 'But my film! It’s on at nine o’clock!', 'Nhưng còn bộ phim của anh! Chín giờ là chiếu rồi!', { mood: 'worried' }),
          ['emote', 'lan', '?'],
          say('lan', 'An electric shock? Is it an accident, detective?', 'Điện giật á? Có phải tai nạn không, thám tử?', { mood: 'worried' }),
          say('me', 'I don’t know. Quan, can I ask you some questions?', 'Tớ chưa biết. Anh Quân, em hỏi anh mấy câu được không ạ?', { below: true }),
          say('quan', 'On Friday, at six o’clock in the evening, I check everything. The projector is OK, and the cable is OK. Then I lock the room.', 'Thứ Sáu, lúc sáu giờ tối, anh kiểm tra mọi thứ. Máy chiếu ổn, dây điện cũng ổn. Rồi anh khoá phòng lại.'),
          // the first guess
          card({ kind: 'quiz', tag: 'DO YOU REMEMBER?', q: 'When does Quan check the projector?', count: 6, ok: 0,
            opts: [{ t: 'on Friday at six' }, { t: 'on Saturday at nine' }, { t: 'on Sunday at ten' }] }),
          nar('Bạn còn nhớ không? Anh Quân kiểm tra máy chiếu lúc nào?', '', { quiet: true }), wait(3.8),
          ['sfx', 'ok'], wait(1.5), card(null),
          say('me', 'Come on, Phong. The projection room is upstairs!', 'Đi nào, Phong. Phòng máy chiếu ở trên lầu!', { below: true }),
          both(walk('me', [[10.4, 4.6], [10, 1.2]], 3.8), walk('phong', [[12, 5.4], [10.2, 1.6]], 4.4), cam({ x: 10.4, y: 3.6, w: 13 }, 2.2)),
        ],
      },
      // 4. The projection room: a clean cut in the cable, a wet page under the table, and Mr. Kien.
      {
        room: 'fm_booth', via: 'wipe', cam: { x: 11.2, y: 3.4, w: 9.6 },
        cast: { kien: { x: 14.2, y: 3.9, dir: 'left' }, me: { x: 12, y: 4.5, dir: 'up-left' }, phong: { x: 8.4, y: 4.7, dir: 'up-right' } },
        steps: [
          ['music', 'tense'],
          nar('Trên lầu, ông Kiên, chủ rạp, đã ngắt điện. Giữa sợi dây điện đen, lớp vỏ nhựa mất một đoạn ngắn.', 'Mr. Kien, the cinema owner, is upstairs. A short piece of the cable’s cover isn’t there.'),
          say('kien', 'Don’t touch it, children! Mice, I think. This cinema is very old.', 'Đừng chạm vào, các cháu! Chuột đấy, tôi nghĩ thế. Rạp này cũ lắm rồi.', { mood: 'worried' }),
          ['emote', 'me', '!'],
          say('me', 'Mr. Kien, it isn’t mice. The cut is straight and clean. Someone cuts the cable on purpose!', 'Ông Kiên ơi, không phải chuột đâu ạ. Vết cắt thẳng và gọn. Có người cố ý cắt dây!', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'fm_cable' }), wait(3.5), card(null),
          say('kien', 'On purpose? In my cinema? But why?', 'Cố ý ư? Trong rạp của tôi? Nhưng tại sao?', { mood: 'surprised' }),
          ['emote', 'phong', '!'], cam({ x: 10.2, y: 3.6, w: 8.6 }, 1.6),
          say('phong', 'Detective! There is a wet page under the table!', 'Thám tử! Dưới gầm bàn có một trang báo ướt!', { mood: 'surprised', below: true }),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'fm_guide', wide: true, only: [1, 2, 3], mark: [3] }),
          nar('Đó là trang TV của tờ báo thứ Năm. Có người khoanh bút một dòng: tám giờ tối thứ Sáu, kênh Sport TV, bóng đá trực tiếp.', 'It is the TV page of Thursday’s newspaper. Someone circles “Sport TV: Football LIVE”.'),
          wait(0.8), card(null),
          say('me', 'This room is dry, but the page is wet. Someone brings it in from the rain!', 'Phòng này khô ráo, mà trang báo lại ướt. Có người mang nó từ ngoài mưa vào!', { below: true }),
          cam(['kien', 'me', 9], 1.8), face('me', 'right'), face('phong', 'right'),
          say('kien', 'A man from Quach Phat Company comes here every Friday at five. He wants to buy my cinema.', 'Thứ Sáu nào, lúc năm giờ chiều, cũng có một người của Công ty Quách Phát tới đây. Anh ta muốn mua rạp của tôi.'),
          say('me', 'Mr. Kien, where are you at eight o’clock on Friday evening?', 'Ông Kiên, lúc tám giờ tối thứ Sáu ông ở đâu ạ?', { below: true }),
          say('kien', 'At eight? I’m on TV! Xu Dong Tonight is a live programme, from eight to half past eight.', 'Lúc tám giờ à? Tôi đang ở trên TV! Xu Dong Tonight là chương trình trực tiếp, từ tám giờ đến tám rưỡi.'),
          wait(0.2),
        ],
      },
      // 5. The back lane: what Mrs. Tuyet sees at eight, and a thin wire in the lock.
      {
        room: 'fm_lane', via: 'wipe', cam: { x: 8, y: 5, w: 10.5 },
        cast: { tuyet: { x: 7.6, y: 5.4, dir: 'right' }, me: { x: 9.6, y: 5.7, dir: 'left' }, lan: { x: 10.6, y: 6.5, dir: 'left' } },
        steps: [
          ['music', 'calm'],
          nar('Trong hẻm sau rạp có quán nước chè của bà Tuyết. Tối nào bà cũng ngồi đây, bên chiếc TV nhỏ.', 'Mrs. Tuyet sells tea in the back lane. She is here every evening, with her small TV.'),
          say('tuyet', 'At eight o’clock, a person in a long dark raincoat comes to the back door. I can’t see the face.', 'Lúc tám giờ, một người mặc áo mưa dài màu tối đi tới cửa sau. Bà không nhìn thấy mặt.'),
          say('tuyet', 'Something small goes into the lock… and the door opens! At half past eight, the person runs away.', 'Có thứ gì nho nhỏ được đưa vào ổ khoá… thế là cửa mở! Đến tám rưỡi, người đó chạy mất.', { mood: 'surprised' }),
          say('me', 'How do you know the time, Mrs. Tuyet?', 'Sao bà biết giờ ạ, bà Tuyết?', { below: true }),
          say('tuyet', 'My TV! At eight o’clock, my programme starts: swimming.', 'Nhờ cái TV! Đúng tám giờ, chương trình của bà bắt đầu: bơi lội.', { mood: 'happy' }),
          // the lock of the back door
          both(walk('me', [[10.8, 3.6], [10.4, 2.2]], 3), walk('lan', [[12.8, 4.4], [12.6, 2.6]], 3), cam({ x: 11.4, y: 2.6, w: 8.6 }, 2.4)),
          face('me', 'up-right'), face('lan', 'left'), ['emote', 'me', '!'], wait(0.5), face('me', 'right'),
          say('me', 'A thin wire in the lock! Someone opens the door with it.', 'Một sợi dây thép nhỏ trong ổ khoá! Có người mở cửa bằng nó.', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'fm_wire' }), wait(3.5), card(null),
          wait(0.3),
        ],
      },
      // 6. The lobby: Ms. Tram, her wet yellow raincoat, and Phong's idea about Mr. Kien.
      {
        room: 'fm_lobby', via: 'wipe', cam: { x: 7.6, y: 3.4, w: 10.4 },
        cast: {
          tram: { x: 5.6, y: 2.6, dir: 'right' },
          me: { x: 9.7, y: 3.4, dir: 'left' }, phong: { x: 10.7, y: 4.5, dir: 'left' }, lan: { x: 11.9, y: 3.5, dir: 'left' },
        },
        steps: [
          nar('Trong sảnh, cô Trâm bán bỏng ngô. Chìa khoá phòng máy chiếu treo ngay cạnh quầy của cô.', 'Ms. Tram sells popcorn in the lobby. The key of the projection room hangs next to her snack bar.'),
          say('me', 'Ms. Tram, where are you at eight o’clock on Friday evening?', 'Cô Trâm, lúc tám giờ tối thứ Sáu cô ở đâu ạ?'),
          say('tram', 'At eight? I’m at Grandma Hanh’s house. I’m buying sixty small cakes, and we’re watching Happy Kitchen.', 'Lúc tám giờ à? Cô ở nhà bà Hạnh. Cô mua sáu mươi cái bánh nhỏ, và cô với bà đang xem Bếp Vui.', { mood: 'happy' }),
          ['emote', 'phong', '!'],
          say('phong', 'A long raincoat! And it’s wet! Ms. Tram, is it yours?', 'Một cái áo mưa dài! Mà còn ướt nữa! Cô Trâm, của cô ạ?', { mood: 'surprised', below: true }),
          say('tram', 'Yes, it’s mine. It’s raining this morning too!', 'Ừ, của cô. Sáng nay trời cũng mưa mà!'),
          say('phong', 'Yellow… A yellow raincoat isn’t a dark raincoat.', 'Màu vàng… Áo mưa vàng thì không phải áo mưa màu tối.', { below: true }),
          face('me', 'down-right'),
          say('phong', 'Then it’s Mr. Kien! Maybe his programme isn’t live!', 'Vậy thì là ông Kiên! Biết đâu chương trình của ông ấy không phát trực tiếp!', { mood: 'happy', below: true }),
          say('me', 'Live or not live? We must check it.', 'Trực tiếp hay không trực tiếp? Mình phải kiểm tra đã.'),
          both(walk('lan', [[14, 3.8], [18.8, 4.1]], 4), walk('me', [[12, 4.2], [17.6, 4.2]], 4), walk('phong', [[12.6, 4.9], [16.4, 4.6]], 3.6), cam({ x: 12.4, y: 4, w: 13 }, 2)),
        ],
      },
      // 7. The cinema hall: the last paper crane.
      {
        room: 'fm_hall', via: 'wipe', cam: { x: 14.4, y: 3.3, w: 9.4 },
        cast: {
          mai: { x: 9.8, y: 7.2, dir: 'up' }, vy: { x: 2.4, y: 2.8, dir: 'right' }, nam: { x: 2.4, y: 5.2, dir: 'right' }, minh: { x: 2.6, y: 6.8, dir: 'right' },
          me: { x: 17.3, y: 4.2, dir: 'left' }, lan: { x: 18.3, y: 3.6, dir: 'left' },
        },
        steps: [
          ['music', 'tense'],
          both(walk('me', [[17.2, 2.9]], 1.6),
            nar('Trong phòng chiếu, hai lớp đang chờ. Trên chiếc ghế cuối hàng đầu có một thứ gì trăng trắng.', 'In the cinema hall, the classes are waiting. There is something white on a seat in the front row.')),
          face('me', 'left'), ['emote', 'me', '!'],
          say('me', 'Another paper crane! There are three words on it: BACH DANG STREET.', 'Lại một con hạc giấy! Trên đó có ba chữ: BACH DANG STREET.', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'fm_crane' }), wait(3.5), card(null),
          say('lan', 'SAVE THE OLD SHOPS ON BACH DANG STREET! That’s my street. That’s our bakery!', 'SAVE THE OLD SHOPS ON BACH DANG STREET! Hãy cứu những cửa hàng cũ trên phố Bạch Đằng! Là phố nhà tớ. Là tiệm bánh nhà tớ!', { mood: 'surprised', below: true }),
          cam({ x: 5.6, y: 3.8, w: 9.4 }, 2.6),
          nar('Sáu con hạc, câu đã đủ. Ở lối đi bên kia, Vy lớp 6B lặng lẽ vuốt phẳng một tờ giấy trắng.', 'Six cranes, and the sentence is complete. On the other side, Vy from class 6B has a piece of white paper.'),
          wait(0.3),
        ],
      },
      // 8. Nine o'clock in the lobby: Mr. Long, and a man in a black cap with a newspaper.
      {
        room: 'fm_lobby', via: 'wipe', when: ['9:00 am', '9 giờ sáng'], cam: { x: 12.4, y: 5, w: 12.5 },
        cast: {
          long: { x: 16.4, y: 3.9, dir: 'left' }, kien: { x: 11.1, y: 4.3, dir: 'down' }, tram: { x: 5.6, y: 2.6, dir: 'down' },
          khang: { x: 13.6, y: 8.4, dir: 'up', hidden: true },
          me: { x: 9.6, y: 5.5, dir: 'right' }, phong: { x: 14.6, y: 5.6, dir: 'left' }, lan: { x: 8.4, y: 5.9, dir: 'right' },
        },
        steps: [
          ['music', 'tense'], ['sfx', 'creak'], ['show', 'khang'],
          both(walk('khang', [[13.4, 7], [13.2, 4.5]], 1.2), cam({ x: 12.4, y: 4.1, w: 12 }, 2.6),
            nar('Chín giờ, bác Long vừa mang nước tới thì một người đàn ông đội mũ lưỡi trai đen bước vào, nách kẹp một tờ báo.', 'At nine, Mr. Long is here with water. Then a man in a black cap comes in, with a newspaper under his arm.')),
          face('khang', 'left'), face('kien', 'right'),
          say('khang', 'Good morning, Mr. Kien! I hear there’s a problem with your projector.', 'Chào ông Kiên! Nghe nói máy chiếu của ông có chuyện.', { mood: 'happy' }),
          say('khang', 'What a pity! Can we talk about your cinema now?', 'Tiếc quá nhỉ! Giờ mình bàn chuyện cái rạp được chưa?', { mood: 'happy' }),
          ['emote', 'phong', '!'],
          say('phong', 'It’s him! The man from the restaurant!', 'Là hắn! Người ở nhà hàng!', { mood: 'surprised', below: true }),
          say('long', 'Not so fast, Phong. A good detective always needs proof.', 'Từ từ đã, Phong. Một thám tử giỏi luôn cần bằng chứng.'),
          both(walk('me', [[11.5, 5.7]], 2.4), face('khang', 'down-left')), face('me', 'right'),
          say('me', 'Khang, where are you at eight o’clock on Friday evening?', 'Anh Khang, lúc tám giờ tối thứ Sáu anh ở đâu?', { below: true }),
          say('khang', 'At home, of course. I never go out in the rain.', 'Ở nhà chứ sao. Tôi chẳng bao giờ ra ngoài lúc mưa.'),
          say('khang', 'At eight o’clock I’m watching the football on Sport TV. It’s live!', 'Lúc tám giờ tôi đang xem bóng đá trên kênh Sport TV. Trực tiếp hẳn hoi!', { mood: 'happy' }),
          say('khang', 'Tien, number nine, scores two goals. What a match!', 'Tiến, số chín, ghi hai bàn. Trận đấu hay tuyệt!', { mood: 'happy' }),
          ['emote', 'phong', '!'],
          both(walk('phong', [[14.8, 4.8]], 2), face('khang', 'down-right')), face('phong', 'left'),
          nar('Khang mở tờ báo tìm trang TV. Tờ báo thứ Năm… nhưng thiếu trang 7. Phong áp trang báo ướt vào mép rách: khít như hai mảnh ghép!', 'Khang opens his newspaper: Thursday’s Xu Dong News. But page 7 isn’t there. The wet page fits its torn edge!'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'fm_paper' }), wait(3.5), card(null),
          say('khang', 'So? Many people buy that newspaper. It’s nothing!', 'Thì sao? Bao nhiêu người mua tờ báo đó. Chẳng là gì cả!'),
        ],
      },
      // 9. A quarter past nine: Thu Ha's list of the real programmes, and the question again.
      {
        room: 'fm_lobby', via: 'wipe', when: ['9:15 am', '9 giờ 15'], cam: { x: 10.8, y: 4.6, w: 12.5 },
        cast: {
          thuha: { x: 9.2, y: 5.1, dir: 'right' }, khang: { x: 14.6, y: 4.4, dir: 'down' }, kien: { x: 6.1, y: 5, dir: 'right' }, tram: { x: 5.6, y: 2.6, dir: 'down' },
          me: { x: 11, y: 5.1, dir: 'left' }, phong: { x: 12.4, y: 6, dir: 'left' }, lan: { x: 7.7, y: 6, dir: 'right' },
        },
        steps: [
          ['music', 'calm'],
          nar('Chín giờ mười lăm, chị phóng viên Thu Hà tới.', 'At a quarter past nine, Thu Ha, the reporter, comes.'),
          say('thuha', 'Every morning, the TV channels send our newspaper a list of the real programmes. Here’s Friday evening.', 'Sáng nào các kênh TV cũng gửi cho toà báo danh sách những chương trình thật sự phát tối hôm trước. Đây là tối thứ Sáu.', { mood: 'happy' }),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'fm_schedule', wide: true, only: [2, 3, 4], mark: [3, 4] }),
          nar('Lịch phát sóng thật đây. Tám giờ, kênh Sport TV: trận bóng bị hoãn vì mưa to ở Nam Định. Thay vào đó là… bơi lội!', 'Look at Sport TV at eight. The football match is off because of the heavy rain. So there is swimming!'),
          wait(0.8), card(null),
          say('thuha', 'And Mr. Kien is in the studio from eight to half past eight. Really live!', 'Còn ông Kiên thì ở trường quay từ tám giờ đến tám rưỡi. Trực tiếp thật!'),
          say('lan', 'And Ms. Tram is at my house at eight. Grandma’s note says so.', 'Còn cô Trâm ở nhà tớ lúc tám giờ. Giấy ghi tiền của bà tớ viết rõ thế.', { below: true }),
          // the second guess, before the truth
          card({ kind: 'quiz', tag: 'CAN YOU GUESS?', q: 'Who is not telling the truth?', count: 7, ok: 2,
            opts: [{ t: 'Mr. Kien', who: 'kien' }, { t: 'Ms. Tram', who: 'tram' }, { t: 'Khang', who: 'khang' }] }),
          nar('Bạn đoán thử xem: ai đang nói dối?', '', { quiet: true }), wait(4.2),
          ['sfx', 'ok'], wait(1.5), card(null),
          ['music', 'tense'],
          both(walk('me', [[12.6, 4.6]], 2.6), walk('phong', [[11.2, 5.3]], 2.2), cam({ x: 13, y: 3.85, w: 10.5 }, 2)), face('me', 'right'), face('phong', 'right'), face('khang', 'left'),
          say('me', 'Khang, tell me about the match again. What time is it on? And what channel?', 'Anh Khang, kể lại trận đấu cho em nghe xem. Nó chiếu lúc mấy giờ? Kênh nào?'),
          say('khang', 'Again? Eight o’clock, Sport TV, live. Tien scores two goals. Easy!', 'Lại nữa à? Tám giờ, Sport TV, trực tiếp. Tiến ghi hai bàn. Dễ ợt!'),
          ['emote', 'me', '!'],
          say('me', 'But there isn’t a match on Friday! It’s off because of the rain. At eight, Sport TV shows swimming!', 'Nhưng thứ Sáu làm gì có trận đấu nào! Trận đấu bị hoãn vì mưa. Lúc tám giờ, Sport TV chiếu bơi lội!', { mood: 'happy' }),
          ['emote', 'khang', '!'],
          say('khang', 'Swimming? I… er… A newspaper page and a TV programme? Ha! I’m going.', 'Bơi lội á? Tôi… ờ… Một trang báo với một chương trình TV à? Ha! Tôi đi đây.', { mood: 'worried' }),
          both(walk('khang', [[13.6, 3.4], [10.4, 3.8], [0.6, 4.1]], 6.5), cam({ x: 7, y: 4.2, w: 13 }, 1.6)),
          ['hide', 'khang'], wait(0.2),
        ],
      },
      // 10. The back lane: Mr. Long is there before him.
      {
        room: 'fm_lane', cam: { x: 10.8, y: 3.4, w: 10.5 }, in: 0.3,
        cast: {
          long: { x: 12.6, y: 3.9, dir: 'left' }, khang: { x: 10, y: 0.9, dir: 'down', hidden: true }, tuyet: { x: 7, y: 5.5, dir: 'up-right' },
          me: { x: 10, y: 0.9, dir: 'down', hidden: true }, phong: { x: 10, y: 0.9, dir: 'down', hidden: true },
        },
        steps: [
          ['sfx', 'creak'], ['show', 'khang'],
          both(walk('khang', [[10.1, 2.2], [10.3, 3.7]], 5),
            nar('Khang lao ra cửa sau… và suýt đâm sầm vào bác Long đang đứng chắn giữa hẻm.', 'Khang runs out of the back door… but Mr. Long is in the lane!')),
          face('khang', 'right'), ['emote', 'khang', '!'],
          say('long', 'Not this time, Khang. The police are here.', 'Lần này thì không được đâu, Khang. Công an tới rồi.'),
          walk('khang', [[8.7, 4.2]], 2), face('khang', 'right'),
          ['show', 'me'], ['show', 'phong'],
          both(walk('me', [[10.2, 2.2], [10.7, 4.5]], 3), walk('phong', [[10.8, 1.9], [13.8, 2.6], [14.7, 4.4]], 3.6)), face('me', 'left'), face('phong', 'left'),
          say('me', 'Khang, who pays you? Quach Phat Company?', 'Anh Khang, ai trả tiền cho anh? Công ty Quách Phát à?', { below: true }),
          say('khang', 'I’m not saying anything. Nobody pays me. That’s all.', 'Tôi không nói gì hết. Chẳng ai trả tiền cho tôi cả. Hết.', { mood: 'worried' }),
          say('long', 'He isn’t talking now. But the police can find out. Well done, detective. And well done, Phong!', 'Giờ hắn không chịu nói. Nhưng công an sẽ tìm ra. Giỏi lắm, thám tử. Cả Phong nữa!', { mood: 'happy' }),
        ],
      },
      // 11. What really happened on Friday evening (the opening film again, now with the man himself).
      {
        room: 'fm_booth', look: 'memory', reveal: true, in: 0.6, out: 0.6, light: 0.5, when: ['Friday, 8:00 pm', 'Thứ Sáu, 8 giờ tối'], cam: { x: 10.4, y: 4.2, w: 12 },
        hide: ['fm_page'],
        cast: { culprit: { x: 10, y: 8.4, dir: 'up', look: RAINCOAT } },
        items: { page: { prop: 'film_page', x: 9, y: 3, w: 0.5, h: 0.3, hidden: true } },
        steps: [
          both(walk('culprit', [[10, 6.2], [10.6, 3.9]], 0.62),
            nar('Tối thứ Năm, Khang xé trang TV để bịa ra một chứng cứ ngoại phạm. Tối thứ Sáu, giữa trời mưa, hắn mặc áo mưa dài, mở cửa sau bằng sợi dây thép, lấy chìa khoá trên móc và cắt dây điện máy chiếu.', 'On Friday evening, Khang opens the back door with a thin wire, takes the key from the hook and cuts the projector cable.')),
          face('culprit', 'up'), ['sfx', 'click'], ['show', 'page'], ['fall', 'page', 9, 3.1],
          both(walk('culprit', [[10, 6.2], [10, 8.4]], 0.5), cam({ x: 9.8, y: 3.6, w: 8.6 }, 5),
            nar('Hắn không muốn ai được xem bộ phim về những con phố cũ. Nhưng trang báo ướt rơi khỏi túi áo. Và hắn không hề biết: trận bóng ấy đã bị hoãn!', 'He doesn’t want people to see the film. But the wet page falls out of his pocket. And he doesn’t know: the match is off!')),
          wait(0.5),
        ],
      },
      // 12. Ten o'clock: the film is on, a team gets its name, and the questions left open.
      {
        room: 'fm_hall', cam: { x: 11.4, y: 3, w: 12.5 }, in: 0.5, hide: ['fm_seat'],
        // everybody stands under the big screen; the classes sit in the red seats, seen from behind
        cast: {
          kien: { x: 8.2, y: 1.8, dir: 'right' }, quan: { x: 9.8, y: 1.7, dir: 'right' }, me: { x: 11.8, y: 1.7, dir: 'left' }, phong: { x: 13.2, y: 1.8, dir: 'left' },
          lan: { x: 14.6, y: 1.7, dir: 'left' }, long: { x: 16.2, y: 1.8, dir: 'left' }, thuha: { x: 6.6, y: 1.8, dir: 'right' },
          vy: { x: 2.6, y: 2.9, dir: 'right' }, mai: { x: 17.8, y: 4.4, dir: 'left' }, minh: { x: 14.4, y: 6, dir: 'up' }, nam: { x: 6.4, y: 6, dir: 'up' },
        },
        steps: [
          ['music', 'march'],
          nar('Mười giờ, máy chiếu sáng lên. Trên màn ảnh, bà của Lan cười trong tiệm bánh. Cả rạp vỗ tay.', 'At ten, the film is on the big screen. Lan’s grandma is in it, and everybody claps.'),
          ['emote', 'quan', '♥'],
          say('quan', 'Thank you, detective. Thank you, Phong. My film is on the big screen!', 'Cảm ơn em, thám tử. Cảm ơn em, Phong. Phim của anh được chiếu trên màn ảnh lớn rồi!', { mood: 'happy' }),
          face('quan', 'left'),
          say('kien', 'Quan, I’m sorry. Your film is beautiful. My cinema isn’t for sale!', 'Quân, tôi xin lỗi. Phim của cậu đẹp lắm. Rạp của tôi không bán nữa!', { mood: 'happy' }),
          face('me', 'right'),
          say('phong', 'Detective… in every case, we work together. Let’s be a real team. A team with a name!', 'Thám tử này… vụ nào chúng mình cũng làm cùng nhau. Mình lập một đội thật đi. Một đội có tên hẳn hoi!'),
          say('me', 'Good idea! What name?', 'Ý hay đấy! Tên gì?', { mood: 'happy' }),
          ['emote', 'phong', '!'],
          say('phong', 'The Xu Dong Detective Team! Because Hai Duong is Xu Dong, our old land!', 'Đội thám tử Xứ Đông! Vì Hải Dương là xứ Đông, vùng đất xưa của chúng mình!', { mood: 'happy' }),
          ['sfx', 'chapter'], card({ kind: 'stamp', en: 'CASE CLOSED' }), wait(2.8), card(null),
          // the front row
          ['music', 'tense'], cam({ x: 5, y: 2.8, w: 9 }, 2.6),
          nar('Khang đã bị bắt, nhưng không chịu nói ai thuê mình. Sáu con hạc ghép thành một câu: hãy cứu những cửa hàng cũ trên phố Bạch Đằng. Ai đã gấp chúng? Ở đầu hàng ghế, Vy đứng im lặng.', 'The police have Khang, but he isn’t talking. Six cranes say: SAVE THE OLD SHOPS ON BACH DANG STREET. Who makes them? Next to the front row, Vy is very quiet.'),
          wait(0.4),
        ],
      },
      // 13. The English corner: six words and four question words.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'soft'], card({ kind: 'head', title: 'English corner', sub: 'Words from this case', who: TEACHER, stay: true }), ['sfx', 'star'],
          nar('Góc tiếng Anh! Hôm nay chúng mình gặp những từ nào nhỉ?', 'English corner! What are the words of this case?'),
          ...WORDS.flatMap((id, i) => [
            card({ kind: 'word', id, ex: V[id].ex, exVi: V[id].exVi, n: i + 1, of: WORDS.length, who: TEACHER, stay: true }), wait(0.3),
            nar(cap(V[id].vi.split(/[,;(]/)[0].trim()) + ', tiếng Anh là:', '', { quiet: true }),
            line(V[id].en, '', ENGLISH), wait(0.8),              // time to say it after the voice
            line(V[id].ex, V[id].exVi, ENGLISH), wait(0.5),
          ]),
          ask(0),
          nar('Thám tử giỏi thì phải biết hỏi. Đây là bốn từ để hỏi.', 'A good detective asks good questions.'),
          ...ASK.flatMap((r, i) => [ask(i + 1), nar(r.tell, '', { quiet: true }), line(r.ex, '', ENGLISH), wait(0.6)]),
          wait(0.5),
        ],
      },
      // 14. Next time: the last case of the season.
      {
        room: null, via: 'wipe', out: 1.2,
        steps: [
          ['music', 'tense'], card({ kind: 'next', tag: 'Next episode', title: 'The Meeting at the Town Hall', hot: ['meeting'], sub: 'Phiên họp ở Uỷ ban', stay: true }),
          nar('Tập sau, tập cuối mùa: Uỷ ban họp bàn việc xây trung tâm thương mại trên phố Bạch Đằng. Ai đứng sau mọi chuyện? Và ai gấp những con hạc giấy?', 'Next time, the last case of the season: a big meeting at the Town Hall. Who is behind everything? And who makes the paper cranes?'),
          wait(1.6),
        ],
      },
    ],
  };
})();
