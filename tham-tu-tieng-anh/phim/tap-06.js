// Episode 6 of the film: "Dấu chân trong bột" (Footprints in the Rice Flour), told from the case cases/tet.
// As in the other episodes every voice speaks Vietnamese and the words on the picture are English
// (speak: 'vi'); what the people say is what they say in the game (cases/tet/story.js). The English keeps
// to Unit 6: the present simple and continuous, should / shouldn't, some / any, the words of Tet. No past tense.
// Vy is very quiet and Grandma Hanh and Mr. Tho only stand by: the narrator tells what they say.
// The steps are explained at the top of phim/may-quay.js.
// Rooms are 20 x 9 tiles. Market lane: Hanh's bakery stall at (3.8, 1.9), the banh chung stall at (9.4, 2),
// the curtain to the back at (13, 0), the crane on the roof at (11.95, 0.6), the sweets stall at (16.4, 1.9),
// the calligraphy table at (4.2, 6.6), the bench at (15, 6.9), the way to the flower market at (19, 4).
// Behind the stall: the door from the lane at (10, 8), the stool at (7.8, 5.3), the shelf at (14.6, 2), the
// flour from x 14.3 to 18.5 and y 2.6 to 4.2, the nail at (17.4, 0.55), the back door at (19, 3).
// Back alley: the door from the stall at (0, 3), the tap and its bucket at (8.6, 1.5), the big pot at
// (14.2, 1.8), the way to the flower market at (19, 4). Flower market: the way from the alley at (10, 0),
// peach trees on the left, apricot trees on the right, the way to the lane at (0, 4).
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
  const V = TT.cases.tet.vocab;
  const TEACHER = 'lan';                                // whose face stands beside the words of the English corner

  // Four small words, each with a small picture: a tick, a cross, some footprints, not any footprints.
  const pic = inner => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 84">' + inner + '</svg>';
  const print = (x, y, on) => '<rect x="' + (x - 20) + '" y="' + (y - 9) + '" width="40" height="18" rx="9" fill="' + (on ? '#8d8473' : 'none') + '" stroke="#6b6355" stroke-width="3"' + (on ? '' : ' stroke-dasharray="5 5"') + '/>' +
    (on ? '<path d="M' + (x - 11) + ' ' + (y - 5) + ' l4 5 l-4 5 M' + (x - 2) + ' ' + (y - 5) + ' l4 5 l-4 5 M' + (x + 7) + ' ' + (y - 5) + ' l4 5 l-4 5" fill="none" stroke="#f4efe2" stroke-width="2.4"/>' : '');
  const SMALL = [
    { word: 'should', vi: 'nên', tell: 'Khuyên nên làm gì, ta dùng:', ex: 'You should visit your relatives at Tet.',
      pic: pic('<circle cx="150" cy="42" r="34" fill="#dff5e1" stroke="#2f9e44" stroke-width="5"/><path d="M132 43 l13 14 l24 -29" fill="none" stroke="#2f9e44" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>') },
    { word: 'shouldn’t', vi: 'không nên', tell: 'Khuyên không nên, ta dùng:', ex: V.trouble.ex,
      pic: pic('<circle cx="150" cy="42" r="34" fill="#ffe3e0" stroke="#e9382f" stroke-width="5"/><path d="M134 26 l32 32 M166 26 l-32 32" fill="none" stroke="#e9382f" stroke-width="9" stroke-linecap="round"/>') },
    { word: 'some', vi: 'một vài, một ít', tell: 'Câu khẳng định, ta dùng:', ex: 'There are some footprints in the rice flour.',
      pic: pic(print(92, 52, true) + print(150, 30, true) + print(208, 52, true)) },
    { word: 'any', vi: 'nào (câu hỏi, câu “không”)', tell: 'Câu phủ định, câu hỏi, ta dùng:', ex: 'There aren’t any footprints near the front.',
      pic: pic(print(92, 52, false) + print(150, 30, false) + print(208, 52, false) + '<path d="M74 74 L226 10" stroke="#e9382f" stroke-width="8" stroke-linecap="round"/>') },
  ];
  const small = on => card({ kind: 'ladder', title: 'Four small words', rows: SMALL, on, who: TEACHER, still: on > 0 });
  const WORDS = ['banh_chung', 'lucky_money', 'rope', 'scissors', 'rice_flour', 'footprint'];

  // Behind the stall at 9:40: the box on the top of the shelf, the red money bag on its nail, and the flour
  // that is only there after the fall.
  const BEFORE = () => ({
    box: { prop: 'tet_box', x: 13.8, y: 1.7, w: 0.8, h: 0.6, lift: 1 },
    bag: { prop: 'tet_moneybag', x: 17.4, y: 1.2, w: 0.45, h: 0.5, lift: 0.9 },
    flour: { prop: 'tet_flour', x: 16.4, y: 3.4, w: 4.2, h: 1.6, hidden: true },
  });

  TT.films['tap-06'] = {
    id: 'tap-06', case: 'tet', hero: 'girl', heroName: HERO, speak: 'vi',
    title: 'Dấu chân trong bột', titleEn: 'Footprints in the Rice Flour',
    // The episode as six short upright films (see shorts in phim/may-quay.js).
    shorts: [
      { from: 1, hook: 'Ai cắt|*sợi dây thừng?*', name: 'Thùng hàng rơi trúng bà Năm giữa chợ Tết!', face: ['lan', 'worried'], cover: 18 },
      { from: 4, hook: 'Dấu chân|*trong bột gạo*', name: 'Sợi dây bị cắt và một hàng dấu chân trong bột', face: ['phong', 'surprised'], cover: 55 },
      { from: 5, hook: 'Cái kéo|*trong xô nước!*', name: 'Con hạc giấy trên mái và cái kéo trong xô nước', face: ['phong', 'happy'], cover: 41 },
      { from: 7, hook: 'Tấm ảnh|*lúc 9 giờ 40*', name: 'Tấm ảnh lúc 9 giờ 40 và đôi giày ướt', face: ['girl', 'surprised'], cover: 14 },
      { from: 9, hook: 'Sự thật về|*hàng dấu chân*', name: 'Sự thật về hàng dấu chân trong bột', face: ['girl', 'happy'], cover: 96 },
      { from: 12, hook: 'Học *6 từ mới*|về ngày Tết', name: '6 từ tiếng Anh về Tết và should / shouldn’t', face: ['lan', 'happy'], cover: 12 },
    ],
    scenes: [
      // 1. Before the title: behind the banh chung stall at 9:40 (the game's opening film).
      {
        room: 'tt_back', look: 'film', in: 0, light: 0.15, when: ['Saturday, 9:40 am', 'Thứ Bảy, 9 giờ 40 sáng'], whenFrom: 3.1, cam: { x: 15, y: 2.6, w: 8 },
        hide: ['tt_flour'],
        cast: { banam: { x: 10, y: 7.9, dir: 'up', hidden: true }, culprit: { x: 16.5, y: 2.2, dir: 'left', hidden: true } },
        items: BEFORE(),
        steps: [
          ['music', 'tense'], ['sfx', 'chapter'],
          card({ kind: 'hook', text: 'Who cuts the rope?', hot: ['rope'] }),
          cam({ x: 12.6, y: 4, w: 14 }, 3.4), wait(3.1), card(null),
          line('Two days before Tet. The old market is very busy.', 'Hai ngày trước Tết. Chợ cũ đông vui tấp nập.'),
          ['show', 'banam'],
          both(walk('banam', [[10, 5], [13.2, 3.1]], 1.7), line('Mrs. Nam needs a box of banh chung from the back.', 'Bà Năm vào phía sau sạp lấy một thùng bánh chưng.')),
          face('banam', 'up'), ['sfx', 'tense'], ['show', 'culprit'], cam({ x: 15, y: 2.5, w: 9.6 }, 2),
          line('Someone is behind the shelf, with a pair of scissors…', 'Có ai đó nấp sau kệ hàng, tay cầm cái kéo…'),
          ['sfx', 'snap'], wait(0.3),
          both(['fall', 'box', 13.6, 3.3], walk('banam', [[12.3, 3.9]], 5), ['sfx', 'thud'], ['shake', 0.6]),
          ['show', 'flour'],
          line('A box falls! Mrs. Nam falls down.', 'Một thùng hàng rơi xuống! Bà Năm ngã.'),
          walk('culprit', [[17.2, 1.9]], 2), ['take', 'culprit', 'bag'],
          line('The red money bag…', 'Cái túi tiền màu đỏ…'),
          both(walk('culprit', [[17.3, 3.6], [19, 3.5]], 2.4), cam({ x: 15.6, y: 3.3, w: 9 }, 1.6)), ['hide', 'culprit'], ['hide', 'bag'],
          line('Footprints in the white flour… only one way.', 'Dấu chân trên lớp bột trắng… chỉ đi một chiều.'),
          wait(0.5),
        ],
      },
      // 2. The title.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'march'], ['sfx', 'chapter'],
          card({ kind: 'title', over: 'THÁM TỬ TIẾNG ANH', ep: 'Season 1 · Episode 6', title: 'Footprints in the Rice Flour', hot: ['footprints'], sub: 'Dấu chân trong bột',
            who: 'me', pic: 'tt_flour', other: ['lan', 'worried'], stay: true }),
          wait(4.8),
        ],
      },
      // 3. The market lane: nobody buys Grandma Hanh's cakes, and Luc runs in with his story of a man in a black cap.
      {
        room: 'tt_lane', via: 'wipe', when: ['Saturday, 9:45 am', 'Thứ Bảy, 9 giờ 45 sáng'], cam: { x: 5.6, y: 3.6, w: 10.5 },
        cast: {
          hanh: { x: 3, y: 3.2, dir: 'down' }, lan: { x: 4.8, y: 3.6, dir: 'right' }, me: { x: 6.6, y: 3.9, dir: 'left' }, phong: { x: 7.8, y: 5, dir: 'left' },
          baxuan: { x: 16.4, y: 3.2, dir: 'down' }, ongtho: { x: 2, y: 6.4, dir: 'right' }, khoa: { x: 6.6, y: 6.9, dir: 'left' },
          luc: { x: 19.4, y: 4, dir: 'left', hidden: true },
        },
        steps: [
          ['music', 'calm'],
          nar('Hai ngày trước Tết, ' + HERO + ' ra chợ cũ phụ bà Hạnh và Lan bán bánh. Chợ đông nghịt, vậy mà chẳng ai dừng lại ở sạp bánh nhỏ của bà.', 'Two days before Tet, ' + HERO + ' is helping at Hanh’s bakery stall. The market is busy. But nobody stops at the stall.'),
          say('lan', 'Some people say our cakes are bad. It isn’t true!', 'Có người đồn bánh nhà tớ bị hỏng. Không đúng sự thật!', { mood: 'sad' }),
          say('lan', 'Dad says maybe we should sell the shop…', 'Bố tớ bảo có khi nhà mình nên bán tiệm…', { mood: 'sad' }),
          ['music', 'tense'], ['show', 'luc'],
          both(walk('luc', [[9.6, 4.4]], 4.2), cam({ x: 8.6, y: 4.3, w: 13 }, 1.8)),
          ['emote', 'me', '!'], face('me', 'right'), face('phong', 'right'),
          say('luc', 'Help! Help!', 'Cứu với! Cứu với!', { mood: 'worried' }),
          cam({ x: 7.4, y: 4.2, w: 10.5 }, 1.6),
          say('luc', 'I’m Luc, Mrs. Nam’s helper. At 9:40 I’m at the front of the stall. Then, BOOM! A big noise from the back!', 'Anh là Lực, phụ bán cho bà Năm. 9 giờ 40 anh đang đứng trước sạp. Rồi ẦM! Phía sau có tiếng động lớn!', { mood: 'worried' }),
          say('luc', 'I run in. Mrs. Nam is on the floor. And a man runs out of the back door with her money bag!', 'Anh chạy vào thì bà Năm nằm trên sàn. Còn một gã đàn ông cầm túi tiền của bà chạy ra cửa sau!', { mood: 'worried' }),
          say('me', 'What does he look like?', 'Hắn trông thế nào ạ?'),
          say('luc', 'He’s tall. He’s wearing a black cap and a dark jacket.', 'Hắn cao. Hắn đội mũ lưỡi trai đen, mặc áo khoác tối màu.'),
          ['emote', 'phong', '!'],
          say('phong', 'A black cap and a dark jacket? Like Khang!', 'Mũ đen, áo khoác tối màu? Giống hệt gã Khang!', { mood: 'surprised' }),
          nar('Khang, kẻ làm thuê cho Công ty Quách Phát ở vụ cầu thang tối ư?', 'Khang works for Quach Phat Company. Is it him again?'),
          say('me', 'Maybe. But let’s look at the back of the stall first.', 'Có thể. Nhưng mình xem phía sau sạp trước đã.'),
          both(walk('me', [[11.6, 4.2], [13, 1.2]], 3.2), walk('phong', [[11.4, 5], [12.6, 1.8]], 3.4), walk('lan', [[10.8, 4.6], [13.4, 2.2]], 3.4), cam({ x: 11.4, y: 3.6, w: 13 }, 2.2)),
        ],
      },
      // 4. Behind the stall: Mrs. Nam's watch, the cut rope, and one line of footprints in the flour.
      {
        room: 'tt_back', via: 'wipe', cam: { x: 9.6, y: 4.3, w: 11.5 },
        cast: {
          banam: { x: 8.9, y: 4.7, dir: 'right' },
          me: { x: 10.2, y: 8.2, dir: 'up' }, phong: { x: 11.2, y: 8.5, dir: 'up' }, lan: { x: 9.2, y: 8.6, dir: 'up' },
        },
        items: { box: { prop: 'tet_box', x: 13.6, y: 3.3, w: 0.8, h: 0.6 } },
        steps: [
          ['music', 'tense'],
          both(walk('me', [[10.6, 5.2]], 2.6), walk('phong', [[12.2, 5.3]], 2.6), walk('lan', [[6.4, 5.9]], 2.8),
            nar('Sau tấm rèm, bà Năm đã tỉnh, cổ tay quấn băng trắng.', 'Behind the stall, Mrs. Nam is OK now.')),
          face('me', 'left'), face('phong', 'left'), face('lan', 'right'),
          say('banam', 'I’m OK, children. Only my wrist hurts a little.', 'Bà không sao, các cháu ạ. Chỉ hơi đau cổ tay thôi.'),
          say('banam', 'Look at my watch. It stops at 9:40.', 'Nhìn đồng hồ của bà này. Nó dừng ở 9 giờ 40.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'tt_watch' }),
          wait(2.6), card(null),
          cam({ x: 13.4, y: 3.6, w: 12.5 }, 2),
          say('banam', 'A box falls on me. And now… my lucky money bag isn’t on its nail!', 'Một thùng hàng rơi trúng bà. Giờ thì… túi tiền lì xì của bà không còn trên cái đinh nữa!', { mood: 'worried' }),
          say('banam', 'An accident? No! I tie the rope every morning, and it’s a new rope.', 'Tai nạn á? Không đời nào! Sáng nào bà cũng buộc dây, mà dây còn mới.'),
          say('phong', 'Accident or on purpose… Let’s look at the shelf and the floor!', 'Tai nạn hay cố ý… Mình xem kệ hàng và sàn nhà đi!'),
          both(walk('me', [[12.5, 4.2]], 2.4), walk('phong', [[11.1, 5.4]], 2.2), cam({ x: 14.6, y: 3, w: 9.6 }, 2.2)),
          face('me', 'right'), face('phong', 'right'),
          say('me', 'Look at the end of the rope. It’s straight and clean.', 'Nhìn đầu sợi dây này. Nó thẳng và gọn.'),
          // the first guess
          card({ kind: 'quiz', tag: 'CAN YOU GUESS?', q: 'The end of the rope is straight and clean. So…', count: 6, ok: 1,
            opts: [{ t: 'it is a very old rope' }, { t: 'someone cuts the rope' }, { t: 'the box is too heavy' }] }),
          nar('Bạn đoán thử xem: đầu dây thẳng và gọn thì nghĩa là sao?', '', { quiet: true }), wait(3.8),
          ['sfx', 'ok'], wait(1.5), card(null),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'tt_rope' }),
          nar('Dây cũ tự đứt thì đầu dây xơ ra. Đầu dây này phẳng tắp: có người cắt nó bằng kéo!', 'This is a new rope. The end is straight and clean: someone cuts it with scissors!'),
          wait(0.8), card(null),
          cam({ x: 15.6, y: 3.6, w: 9 }, 1.8),
          say('me', 'There are some footprints in the rice flour. They go from the shelf to the back door.', 'Có mấy dấu chân trên lớp bột gạo. Chúng đi từ chân kệ ra tới cửa sau.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'tt_flour' }),
          nar('Chỉ có một hàng dấu chân: giày to, đế răng cưa, đi thẳng ra cửa sau. Phía trước không có dấu nào.', 'There is only one line of footprints: big shoes with zigzag lines. There aren’t any footprints near the front.'),
          wait(0.8), card(null),
        ],
      },
      // 5. The lane again: Mrs. Xuan and her little scissors, the notice, the crane on the roof, Khoa and his lucky money.
      {
        room: 'tt_lane', via: 'wipe', cam: { x: 14.4, y: 2.8, w: 10.5 },
        hide: ['tt_cranething'],
        cast: {
          me: { x: 13.2, y: 1.6, dir: 'down' }, phong: { x: 12.5, y: 2.3, dir: 'down' }, lan: { x: 13.9, y: 2.5, dir: 'down' },
          baxuan: { x: 16.6, y: 3.4, dir: 'down-left' }, luc: { x: 8.4, y: 3.4, dir: 'down' }, hanh: { x: 3, y: 3.2, dir: 'down' },
          ongtho: { x: 2, y: 6.4, dir: 'right' }, khoa: { x: 6.6, y: 6.6, dir: 'right' },
        },
        items: { crane: { prop: 'tet_crane', x: 11.95, y: 2.7, w: 0.4, h: 0.4, lift: 2.1 } },
        steps: [
          ['music', 'calm'],
          both(walk('me', [[14.9, 4.1]], 2.2), walk('phong', [[13.4, 4.3]], 2.4), walk('lan', [[11.9, 4.1]], 2),
            nar('Sạp bên cạnh bán mứt Tết. Bà Xuân chủ sạp đang cầm một cái kéo nhỏ buộc ruy băng đỏ.', 'Mrs. Xuan sells sweets for Tet at the next stall. She has a pair of small scissors.')),
          face('me', 'right'), face('phong', 'right'), face('lan', 'right'),
          say('baxuan', 'Oh, poor Nam! We argue every day, you know. Her stall is bigger than my stall!', 'Ôi, tội nghiệp bà Năm! Ngày nào bọn bà cũng cãi nhau đấy. Sạp của bà ấy to hơn sạp của bà!'),
          ['emote', 'phong', '!'],
          say('phong', 'Scissors! She has scissors! It’s her!', 'Kéo! Bà ấy cầm kéo! Chính là bà ấy!', { mood: 'surprised' }),
          say('baxuan', 'These? They’re my little scissors. I cut red ribbons for my boxes.', 'Cái này á? Kéo nhỏ của bà đấy. Bà cắt ruy băng đỏ cho mấy hộp mứt.', { mood: 'happy' }),
          say('baxuan', 'Some people want us to go. Look at this notice!', 'Có người muốn bọn bà dọn đi. Cháu xem tờ thông báo này!', { mood: 'worried' }),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'tt_notice', mark: [1, 2] }),
          nar('Công ty Quách Phát muốn xây trung tâm thương mại ở đây. Các sạp nên dọn đi trước tháng Ba.', 'Quach Phat Company wants to build a shopping centre here. All the stalls should move before March.'),
          wait(0.8), card(null),
          say('lan', 'Quach Phat again! They want our bakery too.', 'Lại là Quách Phát! Họ cũng muốn mua tiệm bánh nhà tớ.', { mood: 'worried' }),
          ['emote', 'phong', '!'], face('phong', 'up-left'),
          both(cam({ x: 12.9, y: 2.6, w: 9.6 }, 1.8), say('phong', 'Detective! Look up! There’s a paper crane on the roof!', 'Thám tử! Nhìn lên kìa! Có một con hạc giấy trên mái!', { mood: 'surprised' })),
          say('baxuan', 'Wait! I have a long pole.', 'Đợi đã! Bà có cây sào dài đây.'),
          both(['fall', 'crane', 14.2, 3.5], ['sfx', 'click']), face('me', 'left'), wait(0.3),
          ['take', 'me', 'crane'], face('me', 'down'),
          say('me', 'The word on it is ON.', 'Chữ trên cánh hạc là ON.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'tt_crane' }),
          wait(2.6), card(null), ['hide', 'crane'],
          say('lan', 'SAVE… THE… OLD… SHOPS… ON… It’s a sentence!', 'SAVE… THE… OLD… SHOPS… ON… Đó là một câu!', { mood: 'surprised' }),
          // Khoa, next to the calligraphy table
          both(walk('me', [[8.6, 6.6]], 3.2), walk('phong', [[10.3, 6.7]], 3.2), cam({ x: 7.8, y: 5.3, w: 10.5 }, 2.4)),
          face('me', 'left'), face('phong', 'left'),
          say('khoa', 'Mrs. Nam is my grandma. At 9:20 I ask her for my lucky money. I want a guitar. She says no.', 'Bà Năm là bà nội anh. Lúc 9 giờ 20 anh xin bà tiền lì xì để mua đàn ghi-ta. Bà bảo không.', { mood: 'sad' }),
          say('phong', 'Aha! He wants the money! And look, he’s tall, and he has big trainers!', 'A ha! Anh ấy cần tiền! Lại cao, đi giày thể thao to nữa!', { mood: 'surprised' }),
          say('khoa', 'Hey! After that, I sit with Mr. Tho. He’s writing a word for me.', 'Này! Sau đó anh ngồi với ông đồ Thọ. Ông đang viết chữ cho anh mà.'),
          face('me', 'down'),
          say('me', 'Maybe. But the footprints go out of the back door. Let’s go!', 'Có thể. Nhưng hàng dấu chân kia đi ra cửa sau. Đi thôi!'),
        ],
      },
      // 6. The back alley: the white water under the tap, the big scissors in the bucket.
      {
        room: 'tt_alley', via: 'wipe', cam: { x: 6.4, y: 3.2, w: 11 },
        cast: { phong: { x: 1.4, y: 3, dir: 'right' }, me: { x: 0.4, y: 3.4, dir: 'right' } },
        steps: [
          ['music', 'tense'],
          both(walk('phong', [[10.4, 3]], 2.9), walk('me', [[6.9, 3.2]], 2.3), cam({ x: 8.6, y: 3, w: 10 }, 3),
            nar('Ngoài ngõ sau, vệt bột trắng dừng lại ở vòi nước. Dưới vòi là một vũng nước trắng đục.', 'In the back alley, the white footprints stop at the tap. The water under the tap is white.')),
          face('phong', 'left'),
          ['emote', 'phong', '!'],
          say('phong', 'Detective! Look in the bucket! There’s something in the water!', 'Thám tử! Nhìn trong xô kìa! Có cái gì trong nước!', { mood: 'surprised', below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'tt_scissors' }),
          nar('Một cái kéo to, quai buộc dây xanh lá, lưỡi còn dính bột gạo ướt.', 'The big scissors with a green string! There is some wet rice flour on them.'),
          wait(0.8), card(null),
          say('phong', 'They’re from Mrs. Nam’s stall! The thief knows the stall very well!', 'Kéo của chính sạp bà Năm! Kẻ gian biết rất rõ cái sạp này!', { below: true }),
          say('me', 'And the wet footprints go to the flower market. Let’s go!', 'Còn dấu giày ướt thì đi về phía chợ hoa. Đi thôi!'),
          both(walk('me', [[18.9, 4]], 3.6), walk('phong', [[18.9, 4.4]], 3.4), cam({ x: 13, y: 3.6, w: 13 }, 2.2)),
        ],
      },
      // 7. The flower market: what Vy sees at 9:45, and Thu Ha's photo of 9:40.
      {
        room: 'tt_flowers', via: 'wipe', cam: { x: 10.6, y: 4.2, w: 12 },
        cast: {
          vy: { x: 13.2, y: 5, dir: 'left' }, thuha: { x: 5.2, y: 4.6, dir: 'right' },
          me: { x: 10, y: 1, dir: 'down' }, phong: { x: 10.8, y: 0.6, dir: 'down' },
        },
        steps: [
          ['music', 'calm'],
          both(walk('me', [[11.4, 4.8]], 2.6), walk('phong', [[9.9, 5.6]], 2.8),
            nar('Ở chợ hoa, Vy lớp 6B nói rất khẽ: khoảng 9 giờ 45, có một anh cao chạy qua hàng đào về phía dãy hàng. Giày anh ấy ướt. Vy không thấy mặt.',
              'Vy says: “At about 9:45 a tall boy runs past the peach trees, to the lane. His shoes are wet. I can’t see his face.”')),
          face('me', 'right'), face('phong', 'right'),
          say('phong', 'Thank you, Vy!', 'Cảm ơn Vy nhé!', { mood: 'happy', below: true }),
          both(walk('thuha', [[8.2, 4.9]], 2.4), cam({ x: 10, y: 4.4, w: 11 }, 1.6)), face('me', 'left'), face('phong', 'left'),
          say('thuha', 'At 9:40 I want some banh chung. But there isn’t anybody at the stall. I take a photo. Then, BOOM!', '9 giờ 40 chị định mua bánh chưng, nhưng ở sạp chẳng có ai. Chị chụp một tấm ảnh. Rồi ẦM!', { mood: 'happy' }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'tt_photo' }),
          nar('Ảnh lúc 9 giờ 40: trước sạp bánh chưng không có ai. Bà Xuân bận bán hàng, anh Khoa ngồi với ông đồ Thọ.',
            'The photo, 9:40 am. Nobody is at the front of the stall. Mrs. Xuan is busy. Khoa is sitting with Mr. Tho.'),
          wait(0.8), card(null),
          // the second guess
          card({ kind: 'quiz', tag: 'CAN YOU GUESS?', q: 'So who cuts the rope?', count: 7, ok: 2,
            opts: [{ t: 'Mrs. Xuan', who: 'baxuan' }, { t: 'Khoa', who: 'khoa' }, { t: 'Luc', who: 'luc' }] }),
          nar('Bạn đoán thử xem: ai đã cắt sợi dây?', '', { quiet: true }), wait(4.2),
          ['sfx', 'ok'], wait(1.5), card(null),
          ['emote', 'me', '!'], face('me', 'down'),
          say('me', 'Luc says: “At 9:40 I’m at the front of the stall.” But nobody is there!', 'Anh Lực nói: “9 giờ 40 anh đứng bán trước sạp.” Nhưng trong ảnh đâu có ai!'),
          say('phong', 'And a tall boy with wet shoes… Let’s find Luc!', 'Lại còn một anh cao đi giày ướt… Đi tìm anh Lực thôi!', { mood: 'surprised', below: true }),
          both(walk('me', [[8.4, 6.4], [0.6, 4.4]], 3.8), walk('phong', [[7.4, 7], [0.4, 5]], 3.8), cam({ x: 7, y: 4.4, w: 13 }, 2.2)),
        ],
      },
      // 8. The end of the lane: Luc's wet trainers, and two people who leave only one line of footprints.
      {
        room: 'tt_lane', via: 'wipe', cam: { x: 13.4, y: 5.6, w: 11 },
        hide: ['tt_cranething'],
        cast: {
          luc: { x: 13.1, y: 6.3, dir: 'right' }, me: { x: 19.2, y: 4, dir: 'left' }, phong: { x: 19.6, y: 4.5, dir: 'left' },
          banam: { x: 13, y: 1.2, dir: 'down', hidden: true }, long: { x: 0.6, y: 5, dir: 'right', hidden: true },
          lan: { x: 4.8, y: 3.6, dir: 'right' }, hanh: { x: 3, y: 3.2, dir: 'down' }, baxuan: { x: 16.6, y: 3.4, dir: 'down' },
          ongtho: { x: 2, y: 6.4, dir: 'right' }, khoa: { x: 6.6, y: 6.6, dir: 'left' },
        },
        steps: [
          ['music', 'tense'],
          both(walk('me', [[17, 5.2], [11.4, 5.7]], 3), walk('phong', [[17.4, 5.9], [9.8, 5.9]], 3.2), face('luc', 'left'),
            nar('Anh Lực đứng ở cuối dãy hàng. Trời nắng ráo, vậy mà đôi giày trắng của anh ướt sũng.', 'It is a sunny day. But Luc’s big white trainers are wet.')),
          face('me', 'right'), face('phong', 'right'), face('luc', 'left'),
          say('me', 'Your shoes are wet, Luc.', 'Giày của anh ướt nhẹp kìa, anh Lực.'),
          say('luc', 'Er… yes. I… I wash them. There’s some mud on them.', 'Ờ… ừ. Anh… anh rửa giày. Giày dính ít bùn.', { mood: 'worried' }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'tt_shoes' }),
          nar('Đế giày anh Lực có những đường răng cưa. Trong rãnh còn dính mấy vệt bột trắng.', 'Luc’s trainers have zigzag lines under them. There is some white flour in the lines.'),
          wait(0.8), card(null),
          ['emote', 'phong', '!'],
          say('phong', 'Zigzag lines! Like the footprints in the flour!', 'Đường răng cưa! Giống hệt dấu chân trên bột!', { mood: 'surprised' }),
          say('luc', 'Flour? Yes! I run after the man, out of the back door. That’s all!', 'Bột á? Đúng rồi! Anh đuổi theo gã kia, chạy ra cửa sau. Thế thôi!', { mood: 'worried' }),
          ['show', 'banam'], ['show', 'long'],
          both(walk('banam', [[14.2, 3.6], [16.3, 5.3]], 2.8), walk('long', [[8.6, 6.7]], 4), cam({ x: 12.4, y: 5.3, w: 12.5 }, 2)),
          face('banam', 'left'),
          say('me', 'Two people run out of the back door? But there is only one line of footprints!', 'Hai người cùng chạy ra cửa sau ư? Nhưng trên bột chỉ có một hàng dấu chân!'),
          say('phong', 'One line of footprints, wet shoes, nobody at the front… It’s all one person!', 'Một hàng dấu chân, đôi giày ướt, trước sạp không có ai… Tất cả chỉ là một người!'),
          say('me', 'There isn’t a man in a black cap, Luc.', 'Chẳng có gã đội mũ đen nào cả, anh Lực ạ.'),
          face('luc', 'right'),
          say('luc', 'Yes… it’s me. I’m so sorry, Mrs. Nam.', 'Vâng… là cháu. Cháu xin lỗi bà Năm nhiều lắm.', { mood: 'sad' }),
        ],
      },
      // 9. What really happens at 9:40 (the opening film again, and now the shadow has a face).
      {
        room: 'tt_back', look: 'memory', reveal: true, in: 0.6, out: 0.4, when: ['This morning, 9:40 am', 'Sáng nay, 9 giờ 40'], cam: { x: 13.6, y: 3.8, w: 12.5 },
        hide: ['tt_flour'],
        cast: { culprit: { x: 10, y: 7.8, dir: 'up' }, banam: { x: 10, y: 7.9, dir: 'up', hidden: true } },
        items: BEFORE(),
        steps: [
          both(walk('culprit', [[12, 5], [16.5, 2.2]], 1.5),
            nar('Nhà Lực nghèo. Có người trả tiền để Lực phá sạp bà Năm. Sáng nay, Lực cầm cái kéo to lẻn ra phía sau, định cắt dây cho mấy thùng bánh rơi hỏng.',
              'Luc’s family is poor. Someone pays him money. This morning he takes the big scissors. He wants to cut the rope.')),
          face('culprit', 'left'), ['show', 'banam'],
          both(walk('banam', [[10, 5], [13.2, 3.1]], 1.5),
            nar('Đúng lúc ấy, bà Năm bước vào. Lực nấp sau kệ, tay run quá, cắt đứt hẳn sợi dây.', 'But Mrs. Nam comes in. Luc is behind the shelf. His hands shake… Snap!')),
          ['sfx', 'snap'], wait(0.3),
          both(['fall', 'box', 13.6, 3.3], walk('banam', [[12.3, 3.9]], 5), ['sfx', 'thud'], ['shake', 0.6]),
          ['show', 'flour'], wait(0.4),
          both(walk('culprit', [[17.2, 1.9]], 0.5),
            nar('Lực hoảng quá, chộp lấy túi tiền cho giống một vụ trộm.', 'The box falls on Mrs. Nam. Luc is afraid. He takes the money bag.')),
          ['take', 'culprit', 'bag'],
          both(walk('culprit', [[17.3, 3.6], [19, 3.5]], 1.5),
            nar('Rồi Lực chạy qua lớp bột, ra cửa sau.', 'Then he runs out of the back door, over the flour.')),
          ['hide', 'culprit'], ['hide', 'bag'], wait(0.3),
        ],
      },
      // 10. And in the alley: the shoes, the scissors, the bag.
      {
        room: 'tt_alley', look: 'memory', reveal: true, in: 0.4, out: 0.6, cam: { x: 7.6, y: 3.2, w: 11.5 },
        cast: { culprit: { x: 0.6, y: 3.1, dir: 'right' } },
        items: { bag: { prop: 'tet_moneybag', x: 0.9, y: 3.1, w: 0.45, h: 0.5 } },
        steps: [
          ['take', 'culprit', 'bag'],
          both(walk('culprit', [[8.7, 2.8]], 3),
            nar('Ra đến ngõ, Lực rửa sạch bột trên giày ở vòi nước, rồi ném cái kéo vào xô.', 'In the alley, Luc washes his shoes at the tap. The scissors go into the bucket.')),
          both(walk('culprit', [[14.2, 3.1]], 2.6), cam({ x: 12.6, y: 3.4, w: 11.5 }, 2),
            nar('Túi tiền thì giấu trong cái nồi luộc bánh to.', 'The money bag goes into the big pot.')),
          ['sfx', 'click'], ['hide', 'bag'], wait(0.4),
          both(walk('culprit', [[18.9, 4]], 3.2),
            nar('Rồi Lực chạy vòng qua chợ hoa, hét “Cứu với!” và bịa ra một gã đội mũ đen.', 'Then he runs to the lane and shouts: “Help!” There isn’t a man in a black cap.')),
        ],
      },
      // 11. The case is closed: the bag comes out of the pot, Luc names Khang; what stays open.
      {
        room: 'tt_alley', cam: { x: 12.2, y: 3.5, w: 12.5 }, in: 0.5,
        cast: {
          lan: { x: 7.4, y: 4.1, dir: 'right' }, phong: { x: 8.9, y: 3.9, dir: 'right' }, me: { x: 10.4, y: 4.1, dir: 'right' },
          banam: { x: 12, y: 3.8, dir: 'right' }, luc: { x: 13.7, y: 3.6, dir: 'left' }, long: { x: 15.4, y: 3.9, dir: 'left' }, thuha: { x: 17, y: 4.1, dir: 'left' },
        },
        items: { bag: { prop: 'tet_moneybag', x: 14.2, y: 2.4, w: 0.45, h: 0.5, hidden: true } },
        steps: [
          ['music', 'calm'],
          both(['take', 'luc', 'bag'], ['sfx', 'click'],
            nar('Lực dẫn mọi người ra ngõ sau, mở cái nồi luộc bánh to và lấy ra túi tiền đỏ. Lì xì vẫn còn nguyên.', 'Luc opens the big pot. The red money bag is there!')),
          ['take', 'banam', 'bag'],
          say('luc', 'Khang pays me money. He says: make trouble for the shops that don’t want to go.', 'Anh Khang trả tiền cho cháu. Anh ấy bảo: gây chuyện ở các sạp không chịu dọn đi.', { mood: 'sad' }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'tt_luc' }), wait(2.4), card(null),
          say('luc', 'He says: tell people the cakes at Hanh’s stall are bad. I’m sorry, Lan.', 'Anh ấy còn bảo: đi nói với mọi người là bánh ở sạp bà Hạnh bị hỏng. Anh xin lỗi em, Lan.', { mood: 'sad' }),
          say('banam', 'Luc, you can’t take people’s things. And you shouldn’t make trouble at the market.', 'Lực, cháu không được lấy đồ của người khác. Và cháu không nên gây chuyện ở chợ.'),
          say('banam', 'But at Tet, everybody should have a new start.', 'Nhưng Tết đến, ai cũng nên được bắt đầu lại.', { mood: 'happy' }),
          say('long', 'Luc, come with me. Tell the police about this Khang.', 'Lực, đi với bác. Kể với công an về cái anh Khang này.'),
          say('long', 'Khang again… Be careful, detective.', 'Lại là Khang… Cẩn thận đấy, thám tử.', { mood: 'worried' }),
          both(walk('long', [[16.2, 5], [18.9, 4.5]], 2), walk('luc', [[14.6, 5], [18.9, 4.7]], 2.2)), ['hide', 'long'], ['hide', 'luc'],
          both(walk('thuha', [[14, 4]], 2.2), cam({ x: 10.8, y: 3.5, w: 11 }, 1.8)), face('me', 'down'),
          say('phong', 'We’re a good team, you know. Maybe we need a team name!', 'Bọn mình là một đội ăn ý đấy. Có khi phải đặt tên cho đội thôi!', { mood: 'happy' }),
          ['sfx', 'chapter'], card({ kind: 'stamp', en: 'CASE CLOSED' }), wait(2.8), card(null),
          // what stays open
          ['music', 'tense'], cam({ x: 10.6, y: 3.6, w: 10 }, 2.2),
          say('lan', 'Now the story about our cakes is everywhere. Dad still wants to sell the shop.', 'Giờ thì tin đồn về bánh nhà tớ lan khắp nơi rồi. Bố tớ vẫn muốn bán tiệm.', { mood: 'sad' }),
          say('thuha', 'Then let’s write the true story! People should know the truth about Hanh’s cakes.', 'Vậy thì mình viết sự thật đi! Mọi người nên biết sự thật về bánh của bà Hạnh.'),
          nar('Con hạc thứ năm mang chữ ON. SAVE… THE… OLD… SHOPS… ON… Câu ấy vẫn chưa xong. Còn Khang thì vẫn ở đâu đó ngoài kia.', 'SAVE THE OLD SHOPS ON… What is the next word? And where is Khang now?'),
          wait(0.4),
        ],
      },
      // 12. The English corner: six words and four small words.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'soft'], card({ kind: 'head', title: 'English corner', sub: 'Words from this case', who: TEACHER, stay: true }), ['sfx', 'star'],
          nar('Góc tiếng Anh! Hôm nay chúng mình gặp những từ nào nhỉ?', 'English corner! What are the words of this case?'),
          ...WORDS.flatMap((id, i) => [
            card({ kind: 'word', id, ex: V[id].ex, exVi: V[id].exVi, n: i + 1, of: WORDS.length, who: TEACHER, stay: true }), wait(0.4),
            nar(cap(V[id].vi.split(',')[0]) + ', tiếng Anh là:', '', { quiet: true }),
            line(V[id].en, '', ENGLISH), wait(0.6),              // time to say it after the voice
            line(V[id].ex, V[id].exVi, ENGLISH), wait(0.4),
          ]),
          small(0),
          nar('Và bốn từ nhỏ mà rất hay dùng.', 'And four small words.'),
          ...SMALL.flatMap((r, i) => [small(i + 1), nar(r.tell, '', { quiet: true }), line(r.ex, '', ENGLISH), wait(0.6)]),
          wait(0.8),
        ],
      },
      // 13. Next time.
      {
        room: null, via: 'wipe', out: 1.2,
        steps: [
          ['music', 'tense'], card({ kind: 'next', tag: 'Next episode', title: 'The Match That Never Was', hot: ['match'], sub: 'Trận bóng không có thật', stay: true }),
          nar('Tập sau: rạp Sao Mai chiếu phim cho lớp 6A và 6B. Nhưng anh kỹ thuật viên bị điện giật khi bật máy chiếu! Và có một trận bóng… không hề có thật.',
            'Next time: a free film at the old cinema. But something is wrong with the projector! And somebody talks about a football match… Is it true?'),
          wait(2.2),
        ],
      },
    ],
  };
})();
