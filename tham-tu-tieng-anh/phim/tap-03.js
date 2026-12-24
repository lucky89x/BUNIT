// Episode 3 of the film: "Cô gái đội mũ đỏ" (The Girl in the Red Cap), told from the case cases/teddy.
// As in the other episodes every voice speaks Vietnamese and the words on the picture are English (speak: 'vi');
// what the people say is what they say in the game (cases/teddy/story.js). The English keeps to Unit 3: the
// present simple and the present continuous, be / have / is wearing for how somebody looks.
// The steps are explained at the top of phim/may-quay.js.
// Rooms are 20 x 9 tiles. Game stalls: the throwing stall at (9.4, 1.7), the prize shelf at (13.8, 1.5), the
// balloon cart at (17.4, 2), the bench at (3.4, 5.8), the way to the carousel at the right (19, 4).
// Carousel: the carousel at (7.6, 3.2), the ice-cream kiosk at (15.6, 1.5), the way down to the gate at (10, 8).
// Park gate: the bin at (13.2, 1.7), the bench at (15.6, 5.7), the costume shop at the right (19, 4).
// Costume shop: the counter at (9.8, 2), the bag behind it at (12.2, 1.5), the wigs at (14.8, 1.6).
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
  const V = TT.cases.teddy.vocab;
  const TEACHER = 'lan';                                // whose face stands beside the words of the English corner
  // The "girl": Dat in the long wig, the red cap and the yellow T-shirt, as the witnesses see him.
  const GIRL = Object.assign({}, TT.cast.looks.dat, { style: 'long', hat: '#d8382e', shirt: '#f4c430' });

  // How somebody looks, each way of saying it with a small picture.
  const pic = inner => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 84">' + inner + '</svg>';
  const body = (x, h, shirt) => '<circle cx="' + x + '" cy="' + (76 - h) + '" r="10" fill="#f1c8a0" stroke="#6b4a2f" stroke-width="3"/>' +
    '<rect x="' + (x - 11) + '" y="' + (88 - h) + '" width="22" height="' + (h - 14) + '" rx="7" fill="' + shirt + '" stroke="#6b4a2f" stroke-width="3"/>';
  const head = x => '<circle cx="' + x + '" cy="44" r="22" fill="#f1c8a0" stroke="#6b4a2f" stroke-width="4"/>' +
    '<circle cx="' + (x - 8) + '" cy="46" r="2.6" fill="#3a2a1a"/><circle cx="' + (x + 8) + '" cy="46" r="2.6" fill="#3a2a1a"/><path d="M' + (x - 7) + ' 55 q7 6 14 0" fill="none" stroke="#3a2a1a" stroke-width="3" stroke-linecap="round"/>';
  const LOOKS = [
    { word: 'is', vi: 'cao, thấp', tell: 'Tả dáng người, ta dùng is:', ex: 'She is tall.', pic: pic(body(120, 70, '#f4c430') + body(180, 44, '#7ec8c0')) },
    { word: 'has', vi: 'mái tóc', tell: 'Tả mái tóc, ta dùng has:', ex: 'She has long black hair.',
      pic: pic('<path d="M124 84 V40 a26 26 0 0 1 52 0 V84 h-12 V44 h-28 V84 Z" fill="#14100d"/>' + head(150)) },
    { word: 'is wearing', vi: 'đang đội, mặc', tell: 'Đồ đang đội, đang mặc, ta dùng is wearing:', ex: 'She is wearing a red cap.',
      pic: pic(head(150) + '<path d="M127 36 a23 23 0 0 1 46 0 Z" fill="#d8382e" stroke="#7d1712" stroke-width="4"/><path d="M171 34 h26 q4 0 2 5 h-28 Z" fill="#d8382e" stroke="#7d1712" stroke-width="4"/>') },
    { word: 'isn’t wearing', vi: 'không đeo, mặc', tell: 'Không đeo, không mặc, ta dùng isn’t wearing:', ex: 'She isn’t wearing glasses.',
      pic: pic('<g fill="none" stroke="#3a2a1a" stroke-width="5"><circle cx="128" cy="44" r="17"/><circle cx="172" cy="44" r="17"/><path d="M145 44 h10 M111 40 l-12 -6 M189 40 l12 -6"/></g><path d="M104 74 L196 12" stroke="#e9382f" stroke-width="8" stroke-linecap="round"/>') },
  ];
  const looks = on => card({ kind: 'ladder', title: 'What does she look like?', rows: LOOKS, on, who: TEACHER, still: on > 0 });
  const WORDS = ['teddy_bear', 'cap', 'trainers', 'wig', 'tall', 'shy'];

  TT.films['tap-03'] = {
    id: 'tap-03', case: 'teddy', hero: 'girl', heroName: HERO, speak: 'vi',
    title: 'Cô gái đội mũ đỏ', titleEn: 'The Girl in the Red Cap',
    // The episode as six short upright films (see shorts in phim/may-quay.js).
    shorts: [
      { from: 1, hook: 'Ai lấy|*gấu bông giải nhất?*', name: 'Cô gái đội mũ đỏ lấy mất gấu bông giải nhất!', face: ['lan', 'surprised'], cover: 62 },
      { from: 4, hook: 'Cô gái *tóc dài*|ở ghế đá?', name: 'Sợi tóc lạ và bạn nữ tóc dài ở ghế đá', face: ['phong', 'happy'], cover: 76 },
      { from: 5, hook: '*Đôi giày to*|của ai?', name: 'Bé Ti chỉ nhìn thấy… đôi giày rất to', face: ['minh', 'surprised'], cover: 18 },
      { from: 7, hook: 'Áo vàng|*trong thùng rác!*', name: 'Chiếc áo vàng trong thùng rác và tờ hoá đơn', face: ['phong', 'surprised'], cover: 12 },
      { from: 9, hook: 'Sự thật về|*cô gái mũ đỏ*', name: 'Sự thật về cô gái đội mũ đỏ', face: ['girl', 'happy'], cover: 14 },
      { from: 13, hook: 'Học *6 từ mới*|tả người', name: '6 từ tiếng Anh và 4 mẫu câu tả người', face: ['lan', 'happy'], cover: 12 },
    ],
    scenes: [
      // 1. Before the title: a "girl" in a red cap takes the big bear and pushes Dung (the game's opening film).
      {
        room: 'td_games', look: 'film', in: 0, when: ['Saturday, 10:15 am', 'Thứ Bảy, 10 giờ 15 sáng'], whenFrom: 3.1, cam: { x: 13.6, y: 2.2, w: 7.6 },
        cast: {
          dung: { x: 8.0, y: 3.0, dir: 'down' }, thoa: { x: 17.6, y: 3.2, dir: 'left' }, vy: { x: 5.1, y: 5.95, dir: 'left' },
          culprit: { x: 18.6, y: 4.5, dir: 'left', hidden: true, look: GIRL },
        },
        items: { bear: { prop: 'teddy_bigbear', x: 13.8, y: 1.4, w: 0.56, h: 0.56, lift: 1.0 } },
        steps: [
          ['music', 'tense'], ['sfx', 'chapter'],
          card({ kind: 'hook', text: 'Who is the girl in the red cap?', hot: ['red', 'cap'] }),
          cam({ x: 11.6, y: 3.6, w: 15 }, 3.4), wait(3.1), card(null),
          line('The big teddy bear is the first prize. Nobody can win it!', 'Con gấu bông to là giải nhất. Chưa ai thắng được nó!'),
          walk('dung', [[10.6, 3.2]], 1.2),
          ['sfx', 'steps'], ['show', 'culprit'],
          both(walk('culprit', [[15.6, 3.6]], 1.6), cam({ x: 13.6, y: 3.2, w: 11 }, 2.4),
            line('Someone is coming. Long hair… a red cap…', 'Có ai đó đang đi tới. Tóc dài… mũ lưỡi trai đỏ…')),
          walk('culprit', [[13.8, 2.5]], 1.4),
          ['take', 'culprit', 'bear'],
          both(walk('dung', [[12.6, 2.9]], 2.0), line('Hey! Stop! That’s my bear!', 'Này! Đứng lại! Con gấu của tôi!')),
          both(['sfx', 'thud'], ['shake', 0.6], walk('dung', [[11.6, 3.6]], 3)),
          face('dung', 'down'),
          line('A push! Dung falls. Ouch, his ankle!', 'Một cú xô! Anh Dũng ngã. Ôi, mắt cá chân của anh!'),
          both(walk('culprit', [[16.5, 4.4], [18.8, 4.4]], 4.5), cam({ x: 13.6, y: 3.8, w: 13 }, 1.6)),
          ['hide', 'culprit'], ['hide', 'bear'],
          line('The “girl” runs away very, very fast…', '“Cô gái” chạy đi rất, rất nhanh…'),
          wait(0.5),
        ],
      },
      // 2. The title.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'march'], ['sfx', 'chapter'],
          card({ kind: 'title', over: 'THÁM TỬ TIẾNG ANH', ep: 'Season 1 · Episode 3', title: 'The Girl in the Red Cap', hot: ['red', 'cap'], sub: 'Cô gái đội mũ đỏ',
            who: 'me', pic: 'td_hair', other: ['phong', 'happy'], stay: true }),
          wait(4.8),
        ],
      },
      // 3. The game stalls: Dung and his ankle, and Dat with a bottle of water.
      {
        room: 'td_games', via: 'wipe', cam: { x: 12.4, y: 4.2, w: 14 },
        cast: {
          dung: { x: 10.4, y: 3.5, dir: 'down' }, thoa: { x: 17.0, y: 3.8, dir: 'left' }, vy: { x: 5.1, y: 5.95, dir: 'left' },
          me: { x: 18.6, y: 4.4, dir: 'left' }, lan: { x: 19.2, y: 4.9, dir: 'left' }, phong: { x: 19.4, y: 4.1, dir: 'left' },
          dat: { x: 0.6, y: 4.5, dir: 'right', hidden: true },
        },
        steps: [
          ['music', 'calm'],
          both(walk('me', [[12.2, 4.7]], 3.2), walk('lan', [[13.6, 5.3]], 3.2), walk('phong', [[14.6, 4.3]], 3.2), cam(['dung', 'me', 10.5], 3.4),
            nar('Thứ Bảy, ' + HERO + ' cùng Lan, Minh và Nam đi khu vui chơi. Phong lớp 6B cũng đòi đi theo. Bỗng có tiếng hét ở dãy gian trò chơi!', 'It is Saturday. ' + HERO + ' is at the fun park with Lan, Minh and Nam. Phong is here too. Then… a shout from the game stalls!')),
          face('me', 'up-left'), face('lan', 'up-left'), face('phong', 'left'), face('dung', 'down-right'),
          say('dung', 'Ouch… my ankle! I’m OK, I’m OK. Don’t worry.', 'Ui… mắt cá chân của anh! Anh không sao, không sao. Đừng lo.', { mood: 'worried' }),
          nar('Anh Dũng bị trẹo mắt cá chân, nhưng đã được băng lại gọn gàng.', 'Dung’s ankle hurts, but he is OK.'),
          cam({ x: 12.6, y: 2.8, w: 10 }, 1.8),
          say('dung', 'But look! The big teddy bear isn’t on the prize shelf!', 'Nhưng nhìn kìa! Con gấu bông to không còn trên kệ phần thưởng!', { mood: 'worried', below: true }),
          ['emote', 'phong', '!'],
          say('phong', 'A case! This time, I’m first!', 'Có vụ án! Lần này tớ sẽ là người đầu tiên!', { mood: 'happy' }),
          say('lan', 'Phong, it isn’t a race. Dung is hurt.', 'Phong, đây đâu phải cuộc thi chạy. Anh Dũng đang đau mà.'),
          cam(['dung', 'me', 9.5], 1.6),
          say('me', 'What does she look like?', 'Cô ấy trông như thế nào ạ?'),
          say('dung', 'She’s a girl. She has long black hair. She’s wearing a red cap.', 'Đó là một cô gái. Cô ấy có mái tóc dài màu đen. Cô ấy đội một chiếc mũ lưỡi trai đỏ.'),
          say('dung', 'She takes the bear. I hold her arm, and she pushes me.', 'Cô ấy lấy con gấu. Anh nắm tay cô ấy lại, thế là cô ấy xô anh.'),
          // Dat, with some water
          ['show', 'dat'],
          both(walk('dat', [[6, 4.5], [8.9, 3.9]], 3.4), cam({ x: 10.6, y: 4, w: 10.5 }, 2.6),
            nar('Một anh cao, tóc ngắn, mặc áo xám chạy tới đưa chai nước cho anh Dũng. Anh thở gấp, áo ướt mồ hôi.', 'A tall boy in a grey T-shirt has some water for Dung.')),
          face('dung', 'down-left'), face('dat', 'right'),
          say('dat', 'Here’s some water, Dung. Are you OK?', 'Nước đây anh Dũng. Anh có sao không?', { mood: 'worried' }),
          say('dung', 'Thank you, Dat. You’re very kind.', 'Cảm ơn em, Đạt. Em tốt bụng quá.', { mood: 'happy' }),
          say('dung', 'Dat plays my game every day. But he never wins.', 'Ngày nào Đạt cũng chơi trò của anh. Nhưng chưa thắng lần nào.'),
          say('dat', 'I want the big bear. It’s for my little sister, Ngan. She’s ill.', 'Anh muốn có con gấu to. Để tặng em gái anh, bé Ngân. Em ấy đang ốm.', { mood: 'sad' }),
          say('dat', 'I don’t see the girl. I’m at the ice-cream kiosk then. I’m buying an ice cream.', 'Anh không thấy cô gái đó. Lúc đó anh ở quầy kem. Anh đang mua kem.'),
          say('phong', 'The thief is a girl. Dat is a boy. Easy! Next!', 'Kẻ trộm là con gái. Anh Đạt là con trai. Dễ ợt! Người tiếp theo!', { mood: 'happy' }),
          wait(0.3),
        ],
      },
      // 4. The stall and the shelf: the hairs, the paper crane, Mrs. Thoa, and the girl on the bench.
      {
        room: 'td_games', via: 'wipe', cam: { x: 10.4, y: 2.8, w: 9.5 },
        cast: {
          dung: { x: 6.6, y: 3.4, dir: 'right' }, thoa: { x: 17.0, y: 3.8, dir: 'left' }, vy: { x: 5.1, y: 5.95, dir: 'left' },
          me: { x: 10.2, y: 3.1, dir: 'up' }, lan: { x: 12.2, y: 3.6, dir: 'up-left' }, phong: { x: 14.6, y: 4.6, dir: 'up-left' },
        },
        steps: [
          nar(HERO + ' xem kỹ quầy ném lon. Cạnh tháp lon có mấy sợi tóc dài màu đen.', HERO + ' looks at the counter of the stall.'),
          say('me', 'There are some long black hairs on the counter.', 'Có mấy sợi tóc dài màu đen ở trên quầy.', { below: true }),
          nar(HERO + ' nhặt một sợi lên xem. Sợi tóc bóng loáng và cứng như sợi nhựa.', 'The hairs are very shiny and hard.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'td_hair' }), wait(4.6), card(null),
          // the prize shelf
          both(walk('me', [[13.2, 3.1]], 2.2), cam({ x: 13.6, y: 2.6, w: 9 }, 2.4),
            nar('Trên kệ phần thưởng, giữa đám gấu nhỏ, có một con hạc gấp bằng giấy trắng.', 'There is a white paper crane on the prize shelf, between the small teddy bears.')),
          face('me', 'up'), ['emote', 'me', '!'],
          say('me', 'A paper crane! There is a word on it: THE.', 'Một con hạc giấy! Trên đó có một chữ: THE.', { below: true }),
          say('lan', 'Another paper crane! Like the crane at my house!', 'Lại một con hạc giấy! Giống con hạc ở nhà tớ!', { mood: 'surprised', below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'td_crane' }), wait(4.6), card(null),
          // the balloon seller
          both(walk('me', [[15.4, 4.3]], 2.6), walk('lan', [[14.4, 5.3]], 2.6), cam(['thoa', 'me', 9.5], 2.4)), face('me', 'right'), face('lan', 'right'), face('phong', 'right'),
          say('thoa', 'Hello, children. I’m Mrs. Thoa. I sell balloons here every day.', 'Chào các cháu. Bà là bà Thoa. Ngày nào bà cũng bán bóng bay ở đây.', { mood: 'happy' }),
          say('me', 'Mrs. Thoa, you’re a witness. What does the girl look like?', 'Bà Thoa ơi, bà là nhân chứng. Cô gái ấy trông như thế nào ạ?'),
          say('thoa', 'She’s tall. She has long black hair. She’s wearing a red cap and a yellow T-shirt. She isn’t wearing glasses.', 'Cô ấy cao. Cô ấy có mái tóc dài màu đen. Cô ấy đội mũ lưỡi trai đỏ và mặc áo phông vàng. Cô ấy không đeo kính.'),
          say('thoa', 'She runs to the carousel, very fast.', 'Cô ấy chạy về phía đu quay, nhanh lắm.'),
          ['emote', 'phong', '!'], face('phong', 'left'), cam({ x: 9.6, y: 5, w: 13.5 }, 1.8),
          say('phong', 'Long hair! Look, that girl on the bench has long hair! It’s her!', 'Tóc dài! Nhìn kìa, bạn nữ ở ghế đá kia tóc dài kìa! Chính là bạn ấy!', { mood: 'happy' }),
          say('thoa', 'No, no. That girl is on the bench all morning. She’s folding paper.', 'Không, không. Cô bé ấy ngồi ở ghế đá cả buổi sáng. Cô bé đang gấp giấy.'),
          both(walk('me', [[7.2, 5.4]], 3.4), walk('phong', [[8.6, 4.6]], 3.4), cam(['vy', 'me', 9], 2.8),
            nar('Bạn nữ ấy là Vy, học lớp 6B cùng Phong. Vy nhỏ người, rất nhút nhát, chẳng mấy khi nói câu nào.', 'The girl is Vy from class 6B. She is short, and she is very shy.')),
          face('me', 'left'), face('vy', 'right'), ['emote', 'vy', '…'],
          say('me', 'Vy is short. The girl is tall. And Vy isn’t wearing a cap.', 'Vy thấp. Cô gái kia thì cao. Và Vy không đội mũ.'),
          say('phong', 'OK, OK. It isn’t Vy.', 'Thôi được, thôi được. Không phải Vy.', { mood: 'sad' }),
          // the first guess
          card({ kind: 'quiz', tag: 'DO YOU REMEMBER?', q: 'What is the girl wearing?', count: 6.5, ok: 0,
            opts: [{ t: 'a red cap and a yellow T-shirt' }, { t: 'a yellow cap and a red T-shirt' }, { t: 'a blue cap and glasses' }] }),
          nar('Bạn còn nhớ không? Cô gái ấy đội gì, mặc gì?', '', { quiet: true }), wait(4.4),
          ['sfx', 'ok'], nar('Đúng rồi: mũ đỏ và áo phông vàng!', 'That is right: a red cap and a yellow T-shirt!'), wait(0.4), card(null),
          both(walk('me', [[12, 4.6], [18.8, 4.4]], 3.4), walk('phong', [[13, 4.4], [19.2, 4.2]], 3.6), cam({ x: 12, y: 4.4, w: 14 }, 2.4)),
        ],
      },
      // 5. The carousel: little Ti and the very big shoes; Minh, who can't catch her.
      {
        room: 'td_carousel', via: 'wipe', cam: { x: 6.4, y: 5, w: 13 },
        cast: {
          ti: { x: 3.4, y: 6.4, dir: 'right' }, minh: { x: 9.2, y: 7.3, dir: 'left' }, chi: { x: 15.6, y: 3.0, dir: 'down' }, nam: { x: 12.6, y: 5.8, dir: 'left' },
          me: { x: 0.6, y: 4.2, dir: 'right' }, phong: { x: 0.4, y: 4.8, dir: 'right' }, lan: { x: 0.3, y: 3.8, dir: 'right' },
        },
        steps: [
          both(walk('me', [[2.4, 4.6], [4.9, 5.9]], 2.8), walk('phong', [[2.2, 5.2], [3.2, 7.6]], 2.8), walk('lan', [[2.4, 4.2], [6.3, 5.4]], 2.8), cam(['ti', 'me', 9], 3),
            nar('Ở khu đu quay có một cậu bé đứng tròn mắt, tay cầm que kem.', 'Next to the carousel, there is a little boy with an ice cream.')),
          face('me', 'down-left'), face('phong', 'up'), face('lan', 'down-left'),
          // (Ti has no voice of his own, see tools/phim/long-tieng.js: the narrator tells what he says)
          ['emote', 'ti', '!'],
          nar('Cậu bé tên là Ti, mới sáu tuổi. Ti kể: “chị ấy” chạy vụt qua ngay trước mặt Ti, nhanh lắm!', 'The boy is Ti. He is six. The girl runs past him, very fast!'),
          nar('Ti nhỏ xíu nên chỉ nhìn thấy đôi giày của “chị ấy”: giày thể thao rất to, màu xanh, có sọc trắng. Giống hệt giày của bố Ti!', 'Ti is small, so he looks at her shoes. They are very big: blue trainers with white lines. Like his dad’s shoes!'),
          ['emote', 'me', '!'],
          say('phong', 'Big shoes? Maybe she has big feet.', 'Giày to á? Có khi chân chị ấy to.', { below: true }),
          say('me', 'That’s true. But let’s remember it.', 'Đúng vậy. Nhưng mình cứ ghi nhớ điều này đã.'),
          // Minh
          cam(['minh', 'me', 9.5], 2), face('me', 'down-right'), ['emote', 'minh', '…'],
          nar('Minh đứng ở lối xuống cổng, thở hổn hển. Minh chạy nhanh nhất lớp, vậy mà đuổi không kịp cô gái ấy.', 'Minh runs after the girl. He is a very fast runner, but he can’t catch her. She runs to the park gate.'),
          both(walk('me', [[9, 5.6], [13.6, 4.5]], 3), walk('phong', [[7, 6.2], [12.2, 4.4]], 3.2), walk('lan', [[10, 5.4], [14.2, 5.4]], 3), cam({ x: 12.4, y: 4, w: 13 }, 2.6)),
        ],
      },
      // 6. The ice-cream kiosk: Chi in her yellow uniform, and Nam's photo of 10:15.
      {
        room: 'td_carousel', cam: { x: 14, y: 3.6, w: 11.5 }, in: 0.3,
        cast: {
          ti: { x: 3.4, y: 6.4, dir: 'right' }, minh: { x: 9.2, y: 7.3, dir: 'right' }, chi: { x: 15.6, y: 3.0, dir: 'down-left' }, nam: { x: 12.6, y: 5.8, dir: 'up-right' },
          me: { x: 13.6, y: 4.5, dir: 'up-right' }, phong: { x: 12.2, y: 4.4, dir: 'right' }, lan: { x: 14.2, y: 5.4, dir: 'up' },
        },
        steps: [
          nar('Chị bán kem cao, tóc dài đen, mặc áo phông vàng. Cạnh quầy còn treo một chiếc mũ đỏ!', 'The girl in the ice-cream kiosk is tall. She has long black hair and a yellow T-shirt. And there is a red cap next to the kiosk!'),
          ['emote', 'phong', '!'],
          say('phong', 'Tall! Long black hair! A yellow T-shirt! And a red cap! It’s her! I’m sure!', 'Cao! Tóc dài màu đen! Áo phông vàng! Lại có mũ đỏ nữa! Chính là chị ấy! Tớ chắc chắn!', { mood: 'happy', below: true }),
          say('chi', 'Me? I’m Chi. I sell ice cream here. This yellow T-shirt is my uniform.', 'Chị á? Chị là Chi. Chị bán kem ở đây. Áo phông vàng này là đồng phục của chị.', { mood: 'surprised' }),
          say('chi', 'I’m in my kiosk all morning. I never leave it.', 'Cả buổi sáng chị ở trong quầy. Chị không bao giờ rời quầy.'),
          say('chi', 'Your friend with the camera takes photos here all morning. Look at his photos!', 'Bạn đeo máy ảnh của các em chụp ảnh ở đây cả buổi sáng. Xem ảnh của bạn ấy đi!', { mood: 'happy' }),
          face('me', 'down-left'), face('phong', 'down'), cam(['nam', 'me', 9], 1.6),
          ['emote', 'nam', '!'],
          say('lan', 'Nam’s camera always shows the time. Look, this photo is from 10:15.', 'Máy ảnh của Nam luôn ghi giờ. Xem này, bức ảnh này chụp lúc 10 giờ 15.', { mood: 'happy', below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'td_photo' }), wait(5.4), card(null),
          ['emote', 'me', '!'],
          say('me', 'Look! Behind the carousel, a girl in a red cap is running. And Chi is in her kiosk!', 'Nhìn này! Sau đu quay có một cô gái đội mũ đỏ đang chạy. Còn chị Chi thì đang ở trong quầy kem!', { mood: 'surprised' }),
          say('phong', 'Two girls in yellow T-shirts? … Hmm. OK. It isn’t Chi.', 'Hai cô gái áo vàng á? … Hừm. Thôi được. Không phải chị Chi.', { mood: 'sad', below: true }),
          ['music', 'tense'], cam(['me', 9], 1.8),
          nar(HERO + ' nghĩ mãi: tóc thì cứng như nhựa, chạy thì nhanh hơn cả Minh, giày lại to như giày của bố bé Ti…', 'The hair is hard. The girl runs very fast. And her shoes are very big…'),
          ['emote', 'me', '!'],
          say('me', 'This hair isn’t real. Maybe it’s a wig!', 'Mái tóc này không phải thật. Có khi là tóc giả!', { mood: 'happy' }),
          face('lan', 'left'), cam({ x: 13.2, y: 4.6, w: 10 }, 1.4),
          say('lan', 'Phong, work with the detective today. Please?', 'Phong, hôm nay cậu làm cùng thám tử nhé. Đi mà?', { below: true }),
          say('phong', 'Hmm… OK. Just today! The girl runs to the gate. Let’s go, detective!', 'Hừm… Được thôi. Chỉ hôm nay thôi đấy! Cô gái chạy xuống cổng. Đi nào, thám tử!', { mood: 'happy', below: true }),
          both(walk('phong', [[10.4, 6.4], [10, 8.6]], 3.8), walk('me', [[11, 6.2], [10, 8.6]], 3.4), cam({ x: 11, y: 5.4, w: 13 }, 2.2)),
        ],
      },
      // 7. The park gate: a yellow T-shirt in the bin, and a receipt under it.
      {
        room: 'td_gate', via: 'wipe', cam: { x: 11.4, y: 3.2, w: 12.5 },
        cast: { phong: { x: 10, y: 0.9, dir: 'down' }, me: { x: 10, y: 0.6, dir: 'down', hidden: true } },
        steps: [
          ['music', 'calm'],
          both(walk('phong', [[10.4, 2.6], [12.3, 2.9]], 3.4), cam({ x: 12.4, y: 2.8, w: 9.5 }, 3),
            nar('Phong chạy ra cổng khu vui chơi trước, rồi dừng lại bên một thùng rác màu xanh.', 'Phong is first at the park gate. He stops next to a green bin.')),
          face('phong', 'up-right'), ['show', 'me'], both(walk('me', [[10.2, 2.4], [11.2, 3.7]], 2.8), ['emote', 'phong', '!']), face('me', 'up-right'),
          say('phong', 'Detective! Look! There’s something yellow in the bin!', 'Thám tử! Nhìn kìa! Có cái gì màu vàng trong thùng rác!', { mood: 'surprised', below: true }),
          say('phong', 'A yellow T-shirt! It’s very big. Look: size L.', 'Một cái áo phông vàng! To lắm. Nhìn này: cỡ L.', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'td_tshirt' }), wait(4.6), card(null),
          nar('Dưới chiếc áo có một tờ giấy nhỏ gấp đôi: một tờ hoá đơn.', 'There is a receipt under the T-shirt.'),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'td_receipt', mark: [1, 2] }),
          nar('Hoá đơn của tiệm hoá trang Sao Mai: chín giờ ba mươi sáng nay, có người thuê một bộ tóc giả dài màu đen và một chiếc mũ đỏ. Không ghi tên.', 'It is from Sao Mai Costumes: one long black wig and one red cap, at 9:30. There is no name on it.'),
          wait(0.8), card(null),
          ['emote', 'phong', '!'], face('phong', 'down-left'),
          say('phong', 'A long wig! Your idea is right, detective!', 'Tóc giả dài! Cậu nghĩ đúng rồi, thám tử!', { mood: 'happy', below: true }),
          say('phong', 'Sao Mai Costumes… That shop is next to the gate!', 'Tiệm Sao Mai… Cái tiệm ấy ở ngay cạnh cổng!', { below: true }),
          both(walk('phong', [[14, 4], [19.2, 4]], 3.6), walk('me', [[13, 4.2], [19.2, 4.2]], 3.4), cam({ x: 13.4, y: 3.8, w: 12.5 }, 2.2)),
        ],
      },
      // 8. Sao Mai Costumes: who rents the wig and the cap.
      {
        room: 'td_costume', via: 'wipe', cam: { x: 7.6, y: 3.8, w: 13 },
        cast: { yen: { x: 7.0, y: 3.4, dir: 'left' }, me: { x: 0.6, y: 4, dir: 'right' }, phong: { x: 0.4, y: 4.6, dir: 'right' } },
        steps: [
          both(walk('me', [[4.9, 4.1]], 3), walk('phong', [[4.2, 5.1]], 3), cam(['yen', 'me', 9.5], 2.6)),
          face('me', 'up-right'), face('phong', 'up-right'), face('yen', 'down-left'),
          say('yen', 'Welcome to Sao Mai Costumes! Princess dresses, superhero clothes, wigs…', 'Chào mừng đến tiệm Sao Mai! Váy công chúa, đồ siêu nhân, tóc giả…', { mood: 'happy' }),
          say('me', 'Is this your receipt, Mrs. Yen?', 'Đây có phải hoá đơn của tiệm cô không ạ?'),
          say('yen', 'Yes, it is. A long black wig and a red cap. A boy rents them at 9:30.', 'Đúng rồi. Một bộ tóc giả dài màu đen và một mũ đỏ. Một cậu con trai thuê lúc 9 giờ 30.'),
          ['emote', 'phong', '!'],
          say('me', 'What does he look like?', 'Cậu ấy trông như thế nào ạ?'),
          say('yen', 'He’s tall. He has short black hair. He’s wearing big blue trainers.', 'Cậu ấy cao. Tóc ngắn màu đen. Đi đôi giày thể thao to màu xanh.'),
          cam({ x: 10.4, y: 3, w: 10.5 }, 1.8), face('yen', 'right'),
          say('yen', 'His big bag is here, behind my counter. He’s coming back for it at twelve o’clock.', 'Cái túi to của cậu ấy đang ở đây, sau quầy của cô. Mười hai giờ cậu ấy sẽ quay lại lấy.'),
          ['emote', 'me', '!'], ['music', 'tense'], cam(['me', 'phong', 9], 1.4),
          say('me', 'A boy with short hair… in a long wig!', 'Một cậu con trai tóc ngắn… đội tóc giả dài!', { mood: 'surprised' }),
          say('phong', 'So the “girl” is a boy!', 'Vậy “cô gái” là con trai!', { mood: 'surprised', below: true }),
          card({ kind: 'quiz', tag: 'CAN YOU GUESS?', q: 'Who is the “girl” in the red cap?', count: 7, ok: 2,
            opts: [{ t: 'Chi', who: 'chi' }, { t: 'Vy', who: 'vy' }, { t: 'Dat', who: 'dat' }] }),
          nar('Bạn đoán thử xem: “cô gái đội mũ đỏ” thật ra là ai?', '', { quiet: true }), wait(4.6),
          ['sfx', 'ok'], wait(1.6), card(null),
          nar('Sắp mười hai giờ rồi. ' + HERO + ' và Phong chạy vội ra cổng.', 'It is nearly twelve o’clock. ' + HERO + ' and Phong run to the gate.'),
        ],
      },
      // 9. The gate again: Dat is waiting, in his big blue trainers.
      {
        room: 'td_gate', via: 'wipe', cam: { x: 14.4, y: 4.8, w: 11 },
        cast: { dat: { x: 13.7, y: 5.85, dir: 'down' }, me: { x: 19.2, y: 4.1, dir: 'left' }, phong: { x: 19.4, y: 4.5, dir: 'left' } },
        steps: [
          both(walk('me', [[16, 4.2], [12.3, 4.6], [12.2, 6.6]], 3), walk('phong', [[16.4, 4.4], [11.2, 5], [10.9, 7]], 3.2),
            nar('Anh Đạt đang đứng cạnh ghế đá gần cửa tiệm Sao Mai, cứ nhìn đồng hồ mãi.', 'Dat is next to the bench. He is looking at his watch.')),
          face('me', 'up-right'), face('phong', 'up-right'), face('dat', 'down-left'), cam(['dat', 'me', 9], 1.4),
          say('dat', 'Oh… hi again. I’m waiting for my friend.', 'Ồ… lại là em à. Anh đang đợi bạn.', { mood: 'worried' }),
          nar(HERO + ' nhìn xuống chân anh Đạt.', HERO + ' looks at Dat’s feet.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'td_trainers' }), wait(4.6), card(null),
          ['emote', 'phong', '!'],
          say('phong', 'Big blue trainers with white lines… Like Ti’s words! Like Nam’s photo!', 'Giày thể thao to màu xanh sọc trắng… Giống lời bé Ti! Giống trong ảnh của Nam!', { mood: 'surprised', below: true }),
          say('me', 'Dat, you aren’t at the kiosk at 10:15. There are only three people in Nam’s photo: Chi, Lan and Phong.', 'Anh Đạt, lúc 10 giờ 15 anh không ở quầy kem. Trong ảnh của Nam chỉ có ba người: chị Chi, Lan và Phong.'),
          ['emote', 'dat', '…'],
          nar('Anh Đạt đỏ mặt, cúi gằm xuống, hai tay nắm chặt.', 'Dat’s face is red. He looks down.'),
          say('dat', 'Yes… it’s me. I’m so sorry.', 'Vâng… là anh. Anh xin lỗi nhiều lắm.', { mood: 'sad' }),
        ],
      },
      // 10. What really happened at 10:15 (the opening film again).
      {
        room: 'td_games', look: 'memory', reveal: true, in: 0.6, out: 0.4, when: ['This morning, 10:15 am', 'Sáng nay, 10 giờ 15'], cam: { x: 13.4, y: 3.2, w: 11 },
        cast: { dung: { x: 10.6, y: 3.2, dir: 'down' }, culprit: { x: 18.6, y: 4.5, dir: 'left', look: GIRL } },
        items: { bear: { prop: 'teddy_bigbear', x: 13.8, y: 1.4, w: 0.56, h: 0.56, lift: 1.0 } },
        steps: [
          both(walk('culprit', [[15.6, 3.6], [13.8, 2.5]], 0.9),
            nar('Bé Ngân, em gái Đạt, đang ốm và rất thích con gấu to. Đạt chơi ném lon mãi mà không thắng. Sáng nay, Đạt thuê tóc giả và mũ đỏ để anh Dũng không nhận ra mình.', 'Ngan, Dat’s little sister, is ill. She loves the big bear. Dat plays every day, but he never wins. So this morning he rents a wig and a cap.')),
          ['take', 'culprit', 'bear'], walk('dung', [[12.6, 2.9]], 1.6),
          both(['sfx', 'thud'], walk('dung', [[11.6, 3.6]], 2.4), walk('culprit', [[16.5, 4.4], [18.8, 4.4]], 2.6),
            nar('Lúc anh Dũng nắm tay giữ lại, Đạt hoảng quá, xô anh ra rồi bỏ chạy. Đạt không hề muốn anh bị đau.', 'Dung holds his arm. Dat is scared. He pushes Dung and runs. He doesn’t want to hurt him.')),
        ],
      },
      // 11. And at the gate: the wig and the T-shirt come off, the trainers stay.
      {
        room: 'td_gate', look: 'memory', reveal: true, in: 0.4, out: 0.6, cam: { x: 13, y: 3.4, w: 11.5 },
        cast: { culprit: { x: 10, y: 0.8, dir: 'down', look: GIRL }, dat: { x: 12.4, y: 2.8, dir: 'down', hidden: true } },
        steps: [
          both(walk('culprit', [[10.4, 2.4], [12.4, 2.8]], 0.75),
            nar('Chạy xuống cổng, Đạt nhét áo vàng vào thùng rác, cất tóc giả và mũ vào túi rồi gửi ở tiệm Sao Mai.', 'At the gate, Dat puts the T-shirt in the bin. The wig and the cap go into his bag.')),
          ['sfx', 'click'], ['hide', 'culprit'], ['show', 'dat'], ['flash'], wait(0.5),
          both(walk('dat', [[14, 4], [18.8, 4.1]], 1.3),
            nar('Tóc giả và áo thì cởi ra được ngay. Chỉ có đôi giày to màu xanh là không kịp thay!', 'But he is still wearing his big blue trainers!')),
        ],
      },
      // 12. The case is closed; the bear goes back, a small bear goes to Ngan; the questions left open.
      {
        room: 'td_gate', cam: { x: 11.6, y: 4.4, w: 13 }, in: 0.5,
        cast: {
          dung: { x: 9.4, y: 4.2, dir: 'right' }, dat: { x: 11.4, y: 4.6, dir: 'left' }, me: { x: 13, y: 5.3, dir: 'up-left' }, phong: { x: 14.6, y: 4.6, dir: 'left' },
          lan: { x: 12.6, y: 3.4, dir: 'down-left' }, yen: { x: 16.4, y: 3.9, dir: 'left' }, nam: { x: 7.6, y: 5.4, dir: 'right' }, minh: { x: 8.2, y: 3.2, dir: 'right' },
          thuha: { x: 5.4, y: 4.2, dir: 'right' },
        },
        items: { bear: { prop: 'teddy_bigbear', x: 10.3, y: 4.5, w: 0.56, h: 0.56, hidden: true } },
        steps: [
          ['music', 'calm'],
          nar('Mọi người cùng ra cổng. Anh Dũng đi tập tễnh, chân đã băng gọn gàng.', 'Everybody is at the gate now.'),
          say('dat', 'I never want to hurt you, Dung. I’m really sorry.', 'Em không bao giờ muốn làm anh đau, anh Dũng ạ. Em thật sự xin lỗi.', { mood: 'sad' }),
          say('dat', 'The bear is in my bag, at the costume shop.', 'Con gấu ở trong túi của em, ở tiệm hoá trang ạ.', { mood: 'sad' }),
          say('yen', 'Here’s your bag, Dat. And my wig, please!', 'Túi của cháu đây, Đạt. Còn bộ tóc giả thì trả cô nhé!', { mood: 'happy' }),
          both(['show', 'bear'], ['sfx', 'click'],
            nar('Đạt lấy con gấu bông to trong túi ra, hai tay trao lại cho anh Dũng.', 'Dat gives the big bear back to Dung.')),
          say('dung', 'Dat, you can’t take other people’s things. It’s wrong. But I understand.', 'Đạt, em không được lấy đồ của người khác. Như thế là sai. Nhưng anh hiểu mà.'),
          say('dung', 'Here. This small bear is for Ngan. And when she’s well, come and play. I can teach you to win!', 'Này. Con gấu nhỏ này tặng bé Ngân. Khi nào em ấy khoẻ, hai anh em ra chơi nhé. Anh sẽ dạy em cách thắng!', { mood: 'happy' }),
          ['emote', 'dat', '♥'],
          ['music', 'march'], ['sfx', 'chapter'], card({ kind: 'stamp', en: 'CASE CLOSED' }), wait(2.8), card(null),
          face('phong', 'down-left'), face('me', 'right'), cam(['me', 'phong', 'lan', 9.5], 1.6),
          say('phong', 'Detective… you’re good. Really good.', 'Thám tử… cậu giỏi đấy. Giỏi thật sự.', { below: true }),
          say('phong', 'Next time, I’m first. Or… maybe we can work together again.', 'Lần sau tớ sẽ là người đầu tiên. Hoặc là… có khi mình lại làm cùng nhau.', { mood: 'happy', below: true }),
          say('lan', 'Two detectives, one team!', 'Hai thám tử, một đội!', { mood: 'happy' }),
          say('lan', 'Let’s take some bread to Ngan. Our bakery is very quiet these days. We need customers.', 'Mình mang ít bánh mì đến cho bé Ngân đi. Dạo này tiệm bánh nhà tớ vắng lắm. Nhà tớ đang cần khách.', { mood: 'worried' }),
          ['music', 'tense'], cam({ x: 9.6, y: 4.4, w: 13.5 }, 2.2),
          nar('Con gấu đã về với anh Dũng. Nhưng ai đã đặt con hạc giấy lên kệ? Còn chị phóng viên Thu Hà: anh Dũng ngã lúc 10 giờ 15, mới 10 giờ 30 chị đã có mặt. SAVE… THE… rồi gì nữa?', 'The bear is back. But who puts the paper crane on the shelf? And Thu Ha is at the park at 10:30. How does she know about the bear? SAVE… THE… what?'),
          wait(0.4),
        ],
      },
      // 13. The English corner: six words and four ways to say how somebody looks.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'soft'], card({ kind: 'head', title: 'English corner', sub: 'Words from this case', who: TEACHER, stay: true }), ['sfx', 'star'],
          nar('Góc tiếng Anh! Hôm nay chúng mình gặp những từ nào nhỉ?', 'English corner! What are the words of this case?'),
          ...WORDS.flatMap((id, i) => [
            card({ kind: 'word', id, ex: V[id].ex, exVi: V[id].exVi, n: i + 1, of: WORDS.length, who: TEACHER, stay: true }), wait(0.4),
            nar(cap(V[id].vi.split(/[,;]/)[0]) + ', tiếng Anh là:', '', { quiet: true }),
            line(V[id].en, '', ENGLISH), wait(1.1),              // time to say it after the voice
            line(V[id].ex, V[id].exVi, ENGLISH), wait(1),
          ]),
          looks(0),
          nar('Muốn tả một người trông thế nào, chúng mình có bốn cách nói.', 'What does she look like? There are four ways to say it.'),
          ...LOOKS.flatMap((r, i) => [looks(i + 1), nar(r.tell, '', { quiet: true }), line(r.ex, '', ENGLISH), wait(0.9)]),
          wait(0.8),
        ],
      },
      // 14. Next time.
      {
        room: null, via: 'wipe', out: 1.2,
        steps: [
          ['music', 'tense'], card({ kind: 'next', tag: 'Next episode', title: 'The Dark Stairs', hot: ['dark'], sub: 'Cầu thang tối trong kho', stay: true }),
          nar('Tập sau: trưa thứ Bảy ở nhà hàng Bếp nhà Tư, bác đầu bếp ngã ở cầu thang kho tối om, cuốn sổ công thức gia truyền biến mất. Tai nạn, hay có người cố ý?', 'Next time: Saturday at a restaurant. The cook falls on the dark stairs, and the recipe book is not there. Is it an accident?'),
          wait(2.2),
        ],
      },
    ],
  };
})();
