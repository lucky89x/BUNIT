// Episode 5 of the film: "Viên đá trong tủ kính" (The Stone in the Glass Case), told from the case cases/stone.
// As in the other episodes every voice speaks Vietnamese and the words on the picture are English
// (speak: 'vi'); what the people say is what they say in the game (cases/stone/story.js). The English keeps
// to Unit 5: the present simple and continuous, must / mustn't, there is / there are, how many. No past tense.
// The steps are explained at the top of phim/may-quay.js.
// Rooms are 20 x 9 tiles. Ha Long Bay Room: the door to the hall at (0, 4), the glass case at (10, 2.6), the
// paper crane at its left foot (9, 3.15), the guard's chair at (12.2, 2.5), the model of the bay at (10, 6)
// (4.4 wide: 7.8 to 12.2; the green "island" at (11.41, 6.15)), the bench at (4.2, 6.9). Hall: the rules on the
// wall at (6.2, 0.7), the shop desk at (6.8, 5.6) with Ms. Hien behind it, the doors to the bay room (19, 4),
// the cave room (0, 4) and the dunes room (10, 0). Dunes room: the door at (10, 8), the sand box at (6.4, 2.4),
// the waterfall at (14.6, 1.8), the bench at (4.6, 6.9). Cave room: the door at (19, 4), the mirror wall along
// the top (8 to 14), the clock at (11, 6.9), the sign at (9, 7).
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
  const V = TT.cases.stone.vocab;
  const TEACHER = 'mai';                                // whose face stands beside the words of the English corner

  // The rules of the museum, each with a small picture: what you must do in green, what you mustn't in red.
  const pic = inner => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 84">' + inner + '</svg>';
  const yes = '<circle cx="214" cy="42" r="17" fill="#2fa36b"/><path d="M205 42 l7 8 l12 -15" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
  const no = '<circle cx="150" cy="42" r="36" fill="none" stroke="#e9382f" stroke-width="8"/><path d="M125 67 L175 17" stroke="#e9382f" stroke-width="8" stroke-linecap="round"/>';
  const RULES = [
    { word: 'must', vi: 'phải', tell: 'Việc phải làm, ta dùng must:', ex: 'Visitors must buy a ticket.',
      pic: pic('<rect x="96" y="22" width="84" height="40" rx="7" fill="#ffd45e" stroke="#8a5a1c" stroke-width="4"/><path d="M152 24 V60" stroke="#8a5a1c" stroke-width="3" stroke-dasharray="5 5"/><path d="M108 36 h32 M108 48 h22" stroke="#8a5a1c" stroke-width="4" stroke-linecap="round"/>' + yes) },
    { word: 'must', vi: 'phải', tell: 'Thêm một câu với must:', ex: 'Staff must wear their name badges.',
      pic: pic('<rect x="100" y="24" width="76" height="40" rx="6" fill="#fff" stroke="#2f8f8a" stroke-width="4"/><rect x="100" y="24" width="76" height="12" rx="6" fill="#2f8f8a"/><path d="M112 48 h52 M112 57 h30" stroke="#2f5a58" stroke-width="4" stroke-linecap="round"/>' + yes) },
    { word: 'mustn’t', vi: 'không được', tell: 'Việc không được làm, ta dùng mustn’t:', ex: 'You mustn’t touch the glass cases.',
      pic: pic('<rect x="126" y="20" width="48" height="44" rx="4" fill="#cfe9f5" stroke="#5a7d92" stroke-width="4"/><path d="M134 54 q16 -22 32 0 Z" fill="#3fae6a"/><path d="M120 64 h60" stroke="#8a5a3a" stroke-width="7" stroke-linecap="round"/>' + no) },
    { word: 'mustn’t', vi: 'không được', tell: 'Thêm một câu với mustn’t:', ex: 'You mustn’t run.',
      pic: pic('<circle cx="156" cy="24" r="8" fill="#3a2a1a"/><path d="M152 34 L142 52 L128 60 M142 52 L156 62 L154 76 M150 38 L136 40 M152 38 L166 46" fill="none" stroke="#3a2a1a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' + no) },
  ];
  const rules = on => card({ kind: 'ladder', title: 'Museum rules', rows: RULES, on, who: TEACHER, still: on > 0 });
  const WORDS = ['stone', 'glass_case', 'fake', 'guard', 'mirror', 'backwards'];

  // The Ha Long Bay Room before anybody is hurt: the real stone in the case, no green island in the model yet.
  const BEFORE = () => ({
    gem: { prop: 'stone_gem', x: 10, y: 2.5, w: 0.4, h: 0.3, lift: 1.27 },
    fake: { prop: 'stone_gem', x: 10, y: 2.5, w: 0.4, h: 0.3, lift: 1.27, hidden: true },
    badge: { prop: 'stone_badge', x: 11.4, y: 3.6, w: 0.3, h: 0.2, hidden: true },
    patch: { prop: 'stone_patch', x: 11.41, y: 6.15, w: 0.34, h: 0.34, lift: 0.75 },
  });
  // The name badge on the floor, next to the guard's chair (nobody sees it for a long time).
  const BADGE = () => ({ badge: { prop: 'stone_badge', x: 12.1, y: 3.15, w: 0.3, h: 0.2 } });

  TT.films['tap-05'] = {
    id: 'tap-05', case: 'stone', hero: 'girl', heroName: HERO, speak: 'vi',
    title: 'Viên đá trong tủ kính', titleEn: 'The Stone in the Glass Case',
    // The episode as six short upright films (see shorts in phim/may-quay.js).
    shorts: [
      { from: 1, hook: 'Viên đá xanh|*bị tráo?!*', name: 'Viên đá quý trong tủ kính bị tráo bằng đá giả!', face: ['lan', 'surprised'], cover: 75.5 },
      { from: 4, hook: 'Đá giả|*từ đâu ra?*', name: 'Viên đá nhẹ bẫng và con hạc giấy thứ tư', face: ['phong', 'happy'], cover: 53 },
      { from: 6, hook: 'Bí mật|*của bác Long*', name: 'Tấm ảnh chụp đồng hồ và bí mật của bác Long', face: ['long', 'neutral'], cover: 59.5 },
      { from: 8, hook: 'Sự thật|*trong gương*', name: 'Chiếc đồng hồ trong gương nói gì?', face: ['phong', 'surprised'], cover: 39.5 },
      { from: 11, hook: 'Ai gấp|*hạc giấy?*', name: 'Phá án ở bảo tàng và con hạc mang chữ SHOPS', face: ['girl', 'happy'], cover: 31.5 },
      { from: 12, hook: 'Học *must*|và *mustn’t*', name: '6 từ mới và cách nói must, mustn’t', face: ['mai', 'happy'], cover: 12 },
    ],
    scenes: [
      // 1. Before the title: 12:15 in the Ha Long Bay Room (the game's opening film).
      {
        room: 'st_bay', look: 'film', in: 0, light: 0.12, when: ['Friday, 12:15 p.m.', 'Thứ Sáu, 12 giờ 15 trưa'], whenFrom: 3.1, cam: { x: 10.4, y: 3.2, w: 7.6 },
        hide: ['st_cranething'],
        cast: { hung: { x: 11.6, y: 3.8, dir: 'up' }, culprit: { x: 0.8, y: 4.4, dir: 'right', hidden: true } },
        items: BEFORE(),
        steps: [
          ['music', 'tense'], ['sfx', 'chapter'],
          card({ kind: 'hook', text: 'Who takes the green stone?', hot: ['green', 'stone'] }),
          cam({ x: 9.4, y: 3.8, w: 13 }, 3.4), wait(3.1), card(null),
          both(walk('hung', [[10.9, 3.7]], 1.4), line('Every day at 12:15, Mr. Hung checks the green stone.', 'Ngày nào cũng vậy, lúc 12 giờ 15, chú bảo vệ Hùng kiểm tra viên đá xanh.')),
          ['sfx', 'steps'], ['show', 'culprit'],
          both(walk('culprit', [[5.5, 4.4], [10.2, 4.4]], 2.6), cam({ x: 8.6, y: 3.9, w: 12 }, 2.4), line('Someone is coming… from behind.', 'Có ai đó đang đến… từ phía sau.')),
          both(['sfx', 'thud'], ['shake', 0.6], walk('hung', [[11.8, 4]], 3), ['show', 'badge'], ['fall', 'badge', 12.1, 3.15]),
          face('hung', 'down'),
          line('A push! Mr. Hung falls. His hand holds the person’s shirt.', 'Một cú xô! Chú Hùng ngã. Tay chú túm được áo người đó.'),
          both(walk('culprit', [[10, 3.5]], 1.6), cam({ x: 10.2, y: 3.4, w: 8.6 }, 1.6)), ['take', 'culprit', 'gem'], ['sfx', 'click'],
          line('Click! The glass case opens. The green stone goes out…', 'Cạch! Tủ kính mở ra. Viên đá xanh bị lấy ra…'),
          ['show', 'fake'],
          line('…and a green stone goes in. Is it the same stone?', '…và một viên đá xanh được đặt vào. Có phải cùng một viên không?'),
          both(walk('culprit', [[9, 4.6], [10.6, 5]], 2), cam({ x: 10.2, y: 4.6, w: 10 }, 1.8)),
          both(['put', 'gem', 11.41, 6.15, 0.75], ['hide', 'patch']),
          line('The figure stops next to the island model…', 'Cái bóng dừng lại cạnh mô hình những hòn đảo…'),
          both(walk('culprit', [[5.5, 4.4], [0.8, 4.4]], 3.4), cam({ x: 8.6, y: 4, w: 14 }, 2.6)), ['hide', 'culprit'], ['sfx', 'tense'],
          wait(0.5),
        ],
      },
      // 2. The title.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'march'], ['sfx', 'chapter'],
          card({ kind: 'title', over: 'THÁM TỬ TIẾNG ANH', ep: 'Season 1 · Episode 5', title: 'The Stone in the Glass Case', hot: ['stone'], sub: 'Viên đá trong tủ kính',
            who: 'me', pic: 'st_fake', other: ['phong', 'surprised'], stay: true }),
          wait(4.4),
        ],
      },
      // 3. The Ha Long Bay Room at 12:20: Mr. Hung on his feet again, and a visitor with a big bag.
      {
        room: 'st_bay', via: 'wipe', cam: { x: 5.4, y: 4.4, w: 11 }, hide: ['st_cranething'],
        cast: {
          hung: { x: 3.6, y: 5.4, dir: 'right' }, mai: { x: 2.4, y: 5.8, dir: 'right' }, lan: { x: 5.6, y: 5, dir: 'left' }, nam: { x: 14.4, y: 3.9, dir: 'left' },
          me: { x: 0.6, y: 4.3, dir: 'right' }, toan: { x: 0.6, y: 4.2, dir: 'right', hidden: true }, phong: { x: 0.6, y: 4.4, dir: 'right', hidden: true },
        },
        items: BADGE(),
        steps: [
          ['music', 'calm'],
          both(walk('me', [[4.6, 4.2], [7, 5.2]], 3.4),
            nar('Thứ Sáu, lớp 6A và 6B đi tham quan bảo tàng. Giờ nghỉ, Lan bỗng gọi thất thanh từ Phòng Vịnh Hạ Long!', 'Friday. Classes 6A and 6B are at the city museum. At 12:20, Lan calls from the Ha Long Bay Room!')),
          face('me', 'left'),
          say('lan', 'I come back to see the stone again, and Mr. Hung is on the floor!', 'Tớ quay lại ngắm viên đá lần nữa, thế mà chú Hùng đang nằm dưới sàn!', { mood: 'worried' }),
          say('hung', 'Ooh… my head. I’m OK, children. I’m OK.', 'Ôi… cái đầu của chú. Chú không sao, các cháu ạ.'),
          say('hung', 'Today, at 12:15, I’m looking at the stone. Then someone pushes me from behind! I can’t see a face.', 'Hôm nay, lúc 12 giờ 15, chú đang nhìn viên đá. Rồi có người xô chú từ phía sau! Chú không thấy mặt.', { mood: 'worried' }),
          // a man with a big bag walks straight to the glass case
          ['show', 'toan'],
          both(walk('toan', [[5, 3.6], [8.9, 3.7]], 3), cam({ x: 7.4, y: 4.2, w: 12 }, 2.8),
            nar('Viên đá xanh vẫn nằm trong tủ. Rồi một ông khách đeo ba lô to bước vào, dí kính lúp sát mặt kính.', 'The green stone is in the glass case. Then a man with a big bag comes in and looks at it.')),
          face('toan', 'up-right'), wait(0.5), ['emote', 'toan', '!'], face('toan', 'down'),
          say('toan', 'Oh no! Look at it! This stone isn’t real. It’s a fake!', 'Ôi không! Nhìn kìa! Viên đá này không phải đá thật. Nó là đá giả!', { mood: 'surprised' }),
          ['emote', 'lan', '!'],
          say('lan', 'A fake? Then where is the real stone?', 'Đá giả á? Thế viên đá thật ở đâu?', { mood: 'surprised' }),
          // the first guess
          card({ kind: 'quiz', tag: 'DO YOU REMEMBER?', q: 'What time does Mr. Hung check the stone?', count: 6, ok: 1,
            opts: [{ t: 'at 11:45' }, { t: 'at 12:15' }, { t: 'at 12:50' }] }),
          nar('Bạn còn nhớ không? Ngày nào chú Hùng cũng kiểm tra viên đá lúc mấy giờ?', '', { quiet: true }), wait(3.8),
          ['sfx', 'ok'], wait(1.5), card(null),
          ['show', 'phong'], both(walk('phong', [[4.6, 4], [8.3, 4.1], [8.4, 5]], 6), cam({ x: 6.6, y: 4.6, w: 11 }, 1.4)), face('phong', 'left'),
          say('hung', 'Phong! You mustn’t run in the museum!', 'Phong! Cháu không được chạy trong bảo tàng!'),
          say('phong', 'Sorry! Detective, I know the answer! The man with the big bag loves stones. It’s him!', 'Cháu xin lỗi! Thám tử, tớ biết đáp án rồi! Ông khách đeo ba lô to mê đá lắm. Chính là ông ấy!', { mood: 'happy', below: true }),
        ],
      },
      // 4. At the glass case: a stone that is too light, Nam's photo, Mr. Toan's ticket, and a paper crane.
      {
        room: 'st_bay', via: 'wipe', cam: { x: 10.4, y: 3.8, w: 10.8 },
        cast: {
          hung: { x: 11.4, y: 4.2, dir: 'left' }, me: { x: 9.6, y: 4.6, dir: 'up' }, toan: { x: 7.3, y: 4.2, dir: 'right' }, nam: { x: 14.3, y: 4.1, dir: 'left' },
          lan: { x: 13, y: 4.4, dir: 'left' },
        },
        items: BADGE(),
        steps: [
          ['music', 'tense'], ['sfx', 'click'],
          nar('Chú Hùng mở tủ kính. ' + HERO + ' cầm viên đá xanh lên tay.', 'Mr. Hung opens the glass case. ' + HERO + ' holds the green stone.'),
          face('me', 'right'), ['emote', 'me', '!'],
          say('me', 'This stone is very light. There is a small sticker under it: MUSEUM SHOP.', 'Viên đá này rất nhẹ. Dưới đáy có một mẩu giấy dán nhỏ: MUSEUM SHOP.', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'st_fake' }), wait(3.9), card(null),
          ['emote', 'nam', '!'],
          ['sfx', 'clue'], card({ kind: 'clue', id: 'st_namphoto' }),
          nar('Nam giơ máy ảnh ra. Ảnh chụp lúc 12 giờ 10: viên đá trong tủ có một đường trắng như chiếc thuyền nhỏ. Đó mới là đá thật!', 'Nam’s photo, 12:10: the stone has a white line like a little boat. It is the real stone!'),
          wait(0.5), card(null),
          face('me', 'left'), face('hung', 'left'), cam({ x: 9.2, y: 3.8, w: 10 }, 1.6),
          say('toan', 'I’m Toan. I love stones. I have many stones at home! I want this stone too.', 'Tôi là Toàn. Tôi mê đá lắm. Ở nhà tôi có rất nhiều đá! Tôi muốn có cả viên này.', { mood: 'happy' }),
          say('hung', 'Mr. Toan! You mustn’t touch the glass. And you must leave your big bag in the lockers!', 'Ông Toàn! Ông không được chạm vào mặt kính. Và ông phải để ba lô to vào tủ gửi đồ!', { below: true }),
          say('me', 'Mr. Toan, where are you at 12:15?', 'Ông Toàn, lúc 12 giờ 15 ông ở đâu ạ?', { below: true }),
          say('toan', 'At 12:15? I’m in the café opposite the museum. I come in at 12:25. Here’s my ticket.', 'Lúc 12 giờ 15 à? Tôi ở quán cà phê đối diện bảo tàng. 12 giờ 25 tôi mới vào. Vé của tôi đây.'),
          // on the floor, at the left foot of the case
          both(walk('me', [[9.1, 4.3]], 2), cam({ x: 9.6, y: 3.6, w: 8.4 }, 1.6)), face('me', 'up'), ['emote', 'me', '!'], face('me', 'right'),
          say('me', 'A paper crane! There is a word on it: SHOPS.', 'Một con hạc giấy! Trên đó có một chữ: SHOPS.', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'st_crane' }), wait(3.9), card(null),
          cam({ x: 11.4, y: 4, w: 9.4 }, 1.2),
          say('lan', 'SAVE… THE… OLD… and now SHOPS. Save the old shops! Our bakery is an old shop!', 'SAVE… THE… OLD… giờ là SHOPS. Hãy cứu những cửa hàng cũ! Tiệm bánh nhà tớ cũng là một cửa hàng cũ!', { mood: 'surprised', below: true }),
        ],
      },
      // 5. The hall: the museum rules, Ms. Hien's shop book, and Phong, who is somebody's alibi.
      {
        room: 'st_hall', via: 'wipe', cam: { x: 11, y: 3.4, w: 13 },
        cast: { hien: { x: 9.2, y: 5.3, dir: 'down' }, me: { x: 18.4, y: 4.2, dir: 'left' }, phong: { x: 19, y: 4.6, dir: 'left' } },
        steps: [
          ['music', 'calm'],
          both(walk('me', [[10, 3], [7.6, 2.1]], 3.6), walk('phong', [[11.4, 3.8], [9.4, 2.9]], 3.6), cam({ x: 7.6, y: 2.8, w: 10 }, 3)),
          face('me', 'up'), face('phong', 'up-left'),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'st_rules', mark: [3, 5, 7] }),
          nar('Bảng nội quy ở sảnh: không được chạm vào tủ kính, không được chạy… và nhân viên phải đeo bảng tên.', 'The museum rules: you mustn’t touch the glass cases, you mustn’t run… and staff must wear their name badges.'),
          wait(0.6), card(null),
          both(walk('me', [[9.8, 3.6], [10.8, 5.2]], 2.6), walk('phong', [[11.6, 3.8], [12.2, 5.3]], 2.6), cam({ x: 10.2, y: 4.6, w: 9.6 }, 2)),
          face('me', 'left'), face('phong', 'left'), face('hien', 'right'),
          say('me', 'Ms. Hien, the stone in the glass case is a copy stone from your shop!', 'Chị Hiền ơi, viên đá trong tủ kính là đá mô phỏng của cửa hàng chị!'),
          say('hien', 'From my shop? Oh no! Let’s look at my book.', 'Của cửa hàng chị á? Ôi không! Mình xem sổ của chị đi.', { mood: 'surprised' }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'st_book' }),
          say('hien', 'At 10:50 somebody takes a copy stone and puts the money on my desk, with a note: STAFF. I can’t see who.', 'Lúc 10 giờ 50, có người lấy một viên đá mô phỏng, để tiền lên quầy kèm tờ giấy ghi STAFF: nhân viên. Chị không thấy là ai.'),
          wait(0.5), card(null),
          say('hien', 'There are three staff members here: Mr. Hung, Binh and me.', 'Ở đây có ba nhân viên: chú Hùng, Bình và chị.'),
          ['emote', 'phong', '!'],
          say('phong', 'Ms. Hien has many copy stones. It’s her!', 'Chị Hiền có rất nhiều đá mô phỏng. Chính là chị ấy!', { mood: 'happy' }),
          say('me', 'Phong, where are you at 12:15?', 'Phong, lúc 12 giờ 15 cậu ở đâu?'),
          say('phong', 'Me? I’m at the shop desk. I’m buying a postcard from… Ms. Hien. Oh.', 'Tớ á? Tớ ở quầy. Tớ đang mua bưu thiếp của… chị Hiền. Ơ.', { mood: 'surprised' }),
          say('phong', 'OK, OK. I’m her alibi. It isn’t Ms. Hien.', 'Thôi được. Tớ chính là chứng cứ ngoại phạm của chị ấy. Không phải chị Hiền.', { mood: 'sad' }),
        ],
      },
      // 6. The Sand Dunes Room: Binh, the guide, and his photo of a clock. Vy with a sheet of white paper.
      {
        room: 'st_dunes', via: 'wipe', cam: { x: 10.6, y: 4.4, w: 11.5 },
        cast: {
          binh: { x: 11.6, y: 4.8, dir: 'down' }, vy: { x: 6.6, y: 6.4, dir: 'down' },
          me: { x: 10, y: 7.8, dir: 'up' }, phong: { x: 10.6, y: 8.2, dir: 'up' },
        },
        steps: [
          both(walk('me', [[9.6, 6.2], [9.6, 4.9]], 3), walk('phong', [[12.6, 6.6], [13.3, 5]], 3),
            nar('Ở Phòng Đồi Cát, anh hướng dẫn viên Bình đang chờ lớp 6B. Trên túi áo anh có hai lỗ kim nhỏ.', 'In the Sand Dunes Room, Binh, the guide, is waiting for 6B. There are two small holes in his shirt.')),
          face('me', 'right'), face('binh', 'left'), face('phong', 'left'),
          say('binh', 'Hello, detective! I’m Binh, the guide. This is the Sand Dunes Room.', 'Chào em, thám tử! Anh là Bình, hướng dẫn viên. Đây là Phòng Đồi Cát.', { mood: 'happy' }),
          say('me', 'Binh, where are you at a quarter past twelve?', 'Anh Bình, lúc mười hai giờ mười lăm anh ở đâu ạ?'),
          say('binh', 'At 12:15? I’m in the Cave Room. I’m checking the lights. Look, I always take a photo for my boss.', 'Lúc 12 giờ 15 à? Anh ở Phòng Động. Anh đang kiểm tra đèn. Xem này, anh luôn chụp một tấm ảnh gửi sếp.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'st_selfie' }),
          nar('Trong ảnh, anh Bình đứng ở Phòng Động, áo có đeo bảng tên. Phía sau anh, đồng hồ chỉ 12 giờ 15.', 'In the photo, Binh is in the Cave Room. He is wearing his name badge. Behind him, the clock says 12:15.'),
          wait(0.5), card(null),
          say('binh', 'See? It isn’t me. Sorry, I’m busy now. Class 6B is waiting for me!', 'Thấy chưa? Không phải anh đâu. Xin lỗi em, giờ anh bận. Lớp 6B đang đợi anh!', { mood: 'happy' }),
          cam({ x: 6.8, y: 5.6, w: 8.6 }, 2.2),
          nar('Bên chiếc ghế dài, Vy lớp 6B lặng lẽ gấp một tờ giấy trắng.', 'Next to the bench, Vy from 6B is folding white paper.'),
          wait(0.3),
        ],
      },
      // 7. 12:40, the Ha Long Bay Room: Mr. Long's secret, a name badge under the chair, and a green island.
      {
        room: 'st_bay', via: 'wipe', cam: { x: 5.6, y: 4.8, w: 10.5 }, hide: ['st_cranething'],
        cast: {
          hung: { x: 5.2, y: 5.3, dir: 'left' }, long: { x: 0.6, y: 4.3, dir: 'right' }, me: { x: 6.8, y: 5.1, dir: 'left' }, lan: { x: 9.3, y: 5, dir: 'left' },
          phong: { x: 8.1, y: 4.9, dir: 'left' },
        },
        items: Object.assign(BADGE(), { patch: { prop: 'stone_patch', x: 11.41, y: 6.15, w: 0.34, h: 0.34, lift: 0.75, hidden: true } }),
        steps: [
          ['music', 'calm'],
          both(walk('long', [[3.4, 5.2]], 2.6),
            nar('12 giờ 40. Bác Long, bác bảo vệ trường, mang cơm trưa tới cho hai lớp, tiện thăm ông bạn cũ là chú Hùng.', '12:40. Mr. Long from school brings lunch for the children. Mr. Hung is his old friend.')),
          say('long', 'Hung, my old friend! Are you OK?', 'Hùng, ông bạn cũ! Cậu có sao không?', { mood: 'worried' }),
          say('hung', 'Long! I’m OK. Don’t worry.', 'Anh Long! Tôi không sao. Anh đừng lo.', { mood: 'happy' }),
          face('long', 'right'), face('me', 'left'),
          say('long', 'Detective, I have a secret. I’m a retired police officer. Hung and I are old friends.', 'Thám tử, bác có một bí mật. Bác là công an đã nghỉ hưu. Bác và chú Hùng là bạn cũ.'),
          ['emote', 'phong', '!'], ['emote', 'me', '!'],
          say('long', 'A good detective must check every alibi. And a good detective mustn’t believe everything.', 'Thám tử giỏi phải kiểm tra mọi chứng cứ ngoại phạm, và không được tin tất cả mọi điều.'),
          // under the guard's chair
          both(walk('me', [[7.4, 4], [13.2, 3.6]], 3.6), cam({ x: 12, y: 3.4, w: 8.6 }, 2.6),
            nar(HERO + ' xem lại căn phòng. Dưới gầm ghế của chú bảo vệ có cái gì đó.', HERO + ' looks at the room again. There is something under the guard’s chair.')),
          face('me', 'left'), ['emote', 'me', '!'],
          say('me', 'A name badge! It says: BINH — GUIDE.', 'Một tấm bảng tên! Trên đó ghi: BINH — GUIDE.', { below: true }),
          ['take', 'me', 'badge'],
          ['sfx', 'clue'], card({ kind: 'clue', id: 'st_badge' }), wait(3.9), card(null),
          both(walk('hung', [[7, 4], [11.6, 4.2]], 3.4), cam({ x: 12, y: 3.8, w: 9.4 }, 1.6)), face('hung', 'right'),
          say('hung', 'Wait… now I remember! When I fall, my hand holds a shirt. A white shirt!', 'Khoan… chú nhớ ra rồi! Lúc chú ngã, tay chú túm được một cái áo. Một cái áo sơ mi trắng!', { mood: 'surprised' }),
          // the model of the bay
          both(walk('me', [[13.2, 5.4], [12.9, 6.4]], 2.6), cam({ x: 10.8, y: 5.4, w: 9 }, 2.4),
            nar('Tấm biển ghi: mô hình vịnh có 20 hòn đảo. ' + HERO + ' đếm: hai mươi mốt! Có một hòn màu xanh lục.', 'The model has twenty islands. But ' + HERO + ' counts twenty-one! One island is green…')),
          face('me', 'left'), ['show', 'patch'], ['sfx', 'click'],
          say('me', 'It’s heavy, and it has a white line like a little boat!', 'Nó nặng, và có một đường trắng như chiếc thuyền nhỏ!', { mood: 'happy', below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'st_real' }), wait(3.9), card(null),
          face('hung', 'down-right'),
          say('hung', 'My stone! Thank you, detective!', 'Viên đá của chú! Cảm ơn cháu, thám tử!', { mood: 'happy' }),
        ],
      },
      // 8. The Phong Nha Cave Room: Binh's story about his badge, and letters that are backwards.
      {
        room: 'st_cave', via: 'wipe', cam: { x: 12.6, y: 4.2, w: 11 },
        cast: {
          binh: { x: 15.2, y: 4.9, dir: 'up-right' }, phong: { x: 9.4, y: 3.6, dir: 'right' },
          me: { x: 18.4, y: 4.2, dir: 'left' },
        },
        steps: [
          ['music', 'tense'],
          both(walk('me', [[17, 5.6], [13.4, 5.2]], 3),
            nar('Trong Phòng Động Phong Nha tối mờ, anh Bình đang chỉnh mấy ngọn đèn. Phong khoanh tay đứng nhìn.', 'The Cave Room is dark. Binh is checking the lights. Phong is watching him.')),
          face('me', 'right'), face('binh', 'left'),
          say('me', 'Binh, is this your name badge? It’s under Mr. Hung’s chair.', 'Anh Bình, đây có phải bảng tên của anh không? Nó nằm dưới ghế của chú Hùng.'),
          say('binh', 'My badge! Thank you! I lose it at eleven o’clock, on the tour. We’re all in the Ha Long Bay Room at eleven.', 'Bảng tên của anh! Cảm ơn em! Anh đánh rơi nó lúc 11 giờ, lúc dẫn đoàn ở Phòng Vịnh Hạ Long.', { mood: 'happy' }),
          say('me', 'But in your photo, you’re in the Cave Room, and you’re wearing your badge. The tour is here at 11:30!', 'Nhưng trong ảnh, anh ở Phòng Động và vẫn đeo bảng tên. Đoàn tới đây lúc 11 giờ 30 cơ mà!'),
          say('binh', 'OK, OK… maybe not at eleven. But at 12:15 I’m here! Look at the clock in my photo!', 'Thôi được… có thể không phải lúc 11 giờ. Nhưng lúc 12 giờ 15 anh ở đây! Cứ nhìn đồng hồ trong ảnh mà xem!', { mood: 'worried' }),
          // the second guess
          card({ kind: 'quiz', tag: 'CAN YOU GUESS?', q: 'Who takes the green stone?', count: 7, ok: 2,
            opts: [{ t: 'Mr. Toan', who: 'toan' }, { t: 'Ms. Hien', who: 'hien' }, { t: 'Binh', who: 'binh' }] }),
          nar('Bạn đoán thử xem: ai đã tráo viên đá xanh?', '', { quiet: true }), wait(4.2),
          ['sfx', 'ok'], wait(1.5), card(null),
          ['emote', 'phong', '!'],
          card({ kind: 'pic', id: 'st_selfie' }),
          say('phong', 'Look at his badge in the photo! H… N… I… B! The letters are backwards!', 'Nhìn bảng tên trong ảnh kìa! H… N… I… B! Chữ bị ngược!', { mood: 'surprised' }),
          say('phong', 'And the sign behind him: EVAC… It’s CAVE, backwards! A photo in a mirror!', 'Còn tấm biển phía sau: EVAC… Là chữ CAVE viết ngược! Ảnh chụp vào gương!', { mood: 'surprised' }),
          wait(0.3), card(null),
          both(walk('me', [[11.6, 3.4], [11.4, 2.5]], 3), walk('phong', [[10, 2.9]], 2), cam({ x: 11, y: 2.9, w: 8.6 }, 2.4)), face('me', 'up'), face('phong', 'up-right'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'st_backwards' }),
          nar(HERO + ' giơ tấm ảnh lên trước bức tường gương. Chữ quay lại đúng chiều. Còn chiếc đồng hồ không có số chỉ… 11 giờ 45!', HERO + ' holds the photo in front of the mirror wall. Now the letters are right. And the clock says… 11:45!'),
          wait(0.6), card(null),
          face('me', 'down'), face('phong', 'right'), ['emote', 'me', '!'],
          say('me', 'It isn’t 12:15 in the photo. It’s 11:45! At 12:15, Binh has no alibi!', 'Trong ảnh không phải 12 giờ 15, mà là 11 giờ 45! Lúc 12 giờ 15, anh Bình không có chứng cứ ngoại phạm!', { mood: 'happy' }),
          say('phong', 'The letters are my idea, and the mirror is your idea. We are a great team!', 'Chữ ngược là tớ thấy, còn cái gương là cậu nghĩ ra. Chúng mình là một đội cừ khôi!', { mood: 'happy' }),
        ],
      },
      // 9. What really happened at 11:45: a photo in the mirror wall.
      {
        room: 'st_cave', look: 'memory', reveal: true, in: 0.6, when: ['Today, 11:45 a.m.', 'Hôm nay, 11 giờ 45'], cam: { x: 11.4, y: 3.4, w: 10 },
        cast: { culprit: { x: 16.6, y: 4.2, dir: 'left' } },
        steps: [
          both(walk('culprit', [[12.6, 3.6], [11.2, 2.8]], 2.4), cam({ x: 11.2, y: 3, w: 8.6 }, 3.4),
            nar('11 giờ 45, cả đoàn sang Phòng Đồi Cát. Anh Bình ở lại, đứng trước bức tường gương và tự chụp một tấm ảnh.', 'At 11:45, the classes go to the Sand Dunes Room. Binh takes a photo in the mirror wall.')),
          face('culprit', 'up'), ['flash'], ['sfx', 'click'], wait(0.5), face('culprit', 'down'),
          nar('Anh biết: trong gương, bên trái thành bên phải. 11 giờ 45 trông y như 12 giờ 15.', 'In a mirror, left is right: 11:45 looks like 12:15.'),
          wait(0.3),
        ],
      },
      // 10. What really happened at 12:15 (the opening film again, now with the man himself).
      {
        room: 'st_bay', look: 'memory', reveal: true, out: 0.6, light: 0.12, when: ['Today, 12:15 p.m.', 'Hôm nay, 12 giờ 15'], cam: { x: 9.6, y: 3.8, w: 12 },
        hide: ['st_cranething'],
        cast: { hung: { x: 10.9, y: 3.7, dir: 'up' }, culprit: { x: 0.8, y: 4.4, dir: 'right' } },
        items: BEFORE(),
        steps: [
          both(walk('culprit', [[5.5, 4.4], [10.2, 4.4]], 3),
            nar('12 giờ 15, giữa giờ nghỉ, chẳng ai để ý một anh hướng dẫn viên. Anh xô chú Hùng từ phía sau, mở tủ và đặt viên đá giả vào.', 'At 12:15 he pushes Mr. Hung from behind and puts the fake stone in the glass case.')),
          both(['sfx', 'thud'], ['shake', 0.5], walk('hung', [[11.8, 4]], 3), ['show', 'badge'], ['fall', 'badge', 12.1, 3.15]), face('hung', 'down'),
          walk('culprit', [[10, 3.5]], 2.4), ['take', 'culprit', 'gem'], ['show', 'fake'],
          both(walk('culprit', [[9, 4.6], [10.6, 5]], 2.2), cam({ x: 10.2, y: 4.6, w: 10.5 }, 2),
            nar('Viên đá thật, anh giấu giữa những hòn đảo của mô hình, định tối quay lại lấy. Nhưng chú Hùng đã túm được áo anh, và tấm bảng tên rơi xuống.', 'He hides the real stone in the island model. But Mr. Hung’s hand holds his shirt, and the name badge falls.')),
          both(['put', 'gem', 11.41, 6.15, 0.75], ['hide', 'patch']), face('culprit', 'down'), wait(0.8),
        ],
      },
      // 11. The case is closed; the stone goes back, and somebody folds white paper in the corner.
      {
        room: 'st_bay', cam: { x: 8.4, y: 4.4, w: 12.5 }, in: 0.5, hide: ['st_cranething'],
        cast: {
          binh: { x: 8.2, y: 4.6, dir: 'right' }, hung: { x: 10, y: 4.5, dir: 'left' }, long: { x: 6.6, y: 4.4, dir: 'right' }, me: { x: 11.6, y: 4.7, dir: 'left' },
          phong: { x: 12.9, y: 4.5, dir: 'left' }, lan: { x: 14.2, y: 4.7, dir: 'left' }, mai: { x: 5.2, y: 3.8, dir: 'right' }, nam: { x: 15.5, y: 4.4, dir: 'left' },
          toan: { x: 3.9, y: 3.6, dir: 'right' }, hien: { x: 2.8, y: 3.9, dir: 'right' }, vy: { x: 17.6, y: 6.9, dir: 'down' },
        },
        items: { patch: { prop: 'stone_patch', x: 11.41, y: 6.15, w: 0.34, h: 0.34, lift: 0.75 } },
        steps: [
          ['music', 'calm'],
          say('binh', 'Yes… it’s me. I need money. I’m so sorry, Mr. Hung.', 'Vâng… là em. Em cần tiền. Em xin lỗi chú Hùng nhiều lắm.', { mood: 'sad' }),
          say('hung', 'Binh, you mustn’t take things from the museum. It’s wrong. Now you must tell the police everything.', 'Bình, cháu không được lấy đồ của bảo tàng. Như thế là sai. Giờ cháu phải kể hết với công an.'),
          both(walk('binh', [[6, 5.4], [2, 5.2], [0.8, 4.4]], 2.4), walk('long', [[6.6, 5.2], [3.2, 5.2], [1.6, 4.4]], 2.2),
            nar('Bác Long gọi công an phường. Chú Hùng tự tay đặt viên đá thật trở lại tủ kính.', 'Mr. Long calls the police. Mr. Hung puts the real stone in the glass case again.')),
          ['hide', 'binh'], ['music', 'march'], face('me', 'right'), cam({ x: 13.2, y: 4.5, w: 9.6 }, 1.6),
          say('phong', 'Detective… the backwards letters are MY idea, right?', 'Thám tử… vụ chữ ngược là ý của TỚ, đúng không?'),
          say('me', 'Yes, Phong. It’s your idea. You’re a good detective.', 'Đúng rồi, Phong. Là ý của cậu. Cậu là một thám tử giỏi.', { mood: 'happy' }),
          say('phong', 'No. We’re good detectives. Together!', 'Không. Chúng mình là những thám tử giỏi. Cùng nhau!', { mood: 'happy' }),
          ['sfx', 'chapter'], card({ kind: 'stamp', en: 'CASE CLOSED' }), wait(2.8), card(null),
          ['music', 'tense'],
          say('lan', 'And the paper crane… SAVE THE OLD SHOPS. Who folds these cranes?', 'Còn con hạc giấy… SAVE THE OLD SHOPS. Ai gấp những con hạc này nhỉ?', { mood: 'worried' }),
          cam({ x: 16, y: 5.8, w: 9 }, 2.4),
          nar('Ở góc phòng, Vy lặng lẽ gấp một tờ giấy trắng rồi cất vội vào ba lô. Hãy cứu những cửa hàng cũ… nhưng ở đâu?', 'In the corner, Vy folds white paper and puts it in her bag. Save the old shops… but where? And who folds the cranes?'),
          wait(0.4),
        ],
      },
      // 12. The English corner: six words, and the rules of the museum with must and mustn't.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'soft'], card({ kind: 'head', title: 'English corner', sub: 'Words from this case', who: TEACHER, stay: true }), ['sfx', 'star'],
          nar('Góc tiếng Anh! Hôm nay chúng mình gặp những từ nào nhỉ?', 'English corner! What are the words of this case?'),
          ...WORDS.flatMap((id, i) => [
            card({ kind: 'word', id, ex: V[id].ex, exVi: V[id].exVi, n: i + 1, of: WORDS.length, who: TEACHER, stay: true }), wait(0.4),
            nar(cap(V[id].vi) + ', tiếng Anh là:', '', { quiet: true }),
            line(V[id].en, '', ENGLISH), wait(0.8),              // time to say it after the voice
            line(V[id].ex, V[id].exVi, ENGLISH), wait(0.6),
          ]),
          rules(0),
          nar('Và nội quy của bảo tàng, với must và mustn’t.', 'And the museum rules, with must and mustn’t.'),
          ...RULES.flatMap((r, i) => [rules(i + 1), nar(r.tell, '', { quiet: true }), line(r.ex, '', ENGLISH), wait(0.7)]),
          wait(0.8),
        ],
      },
      // 13. Next time.
      {
        room: null, via: 'wipe', out: 1.2,
        steps: [
          ['music', 'tense'], card({ kind: 'next', tag: 'Next episode', title: 'Footprints in the Rice Flour', hot: ['footprints'], sub: 'Dấu chân trong bột', stay: true }),
          nar('Tập sau: Tết đến rồi! Ở chợ Tết, một thùng hàng rơi xuống sạp bánh chưng, túi tiền lì xì biến mất. Và trên lớp bột gạo có những dấu chân…', 'Next time: Tet is here! At the Tet market, a big box falls, and a bag of money is not there. And there are footprints in the rice flour…'),
          wait(2.2),
        ],
      },
    ],
  };
})();
