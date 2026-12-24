// Episode 1 of the film: "Hộp bút màu đỏ" (The Red Pencil Case), told from the case cases/pencil.
// Every voice speaks Vietnamese; the words on the picture are English (speak: 'vi'). What the people say is
// what they say in the game (cases/pencil/story.js): the Vietnamese is heard, the English is read. The English
// the narrator's words show, and the detective's few new lines, keep to the present simple of Unit 1.
// Only the English corner at the end is heard in English: how each new word sounds.
// The steps are explained at the top of phim/may-quay.js.
// Rooms are 20 x 9 tiles; a person stands where the feet are. Lan's desk is at (6, 4.6), Minh's at (15, 6.6).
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

  // The four words of "how often", shown one more at a time at the end of the episode.
  const LADDER = [
    { word: 'always', pct: 100, vi: 'luôn luôn', ex: 'I always put it on my desk.' },
    { word: 'usually', pct: 78, vi: 'thường thường', ex: 'Nam usually goes to the library.' },
    { word: 'sometimes', pct: 38, vi: 'thỉnh thoảng', ex: 'I sometimes put it under my desk.' },
    { word: 'never', pct: 0, vi: 'không bao giờ', ex: 'He never checks his school bag.' },
  ];
  const TEACHER = 'mai';                                // whose face stands beside the words of the English corner
  const ladder = on => card({ kind: 'ladder', title: 'How often?', rows: LADDER, on, who: TEACHER, still: on > 0 });
  const WORDS = [
    ['pencil_case', 'My pencil case is not on my desk!', 'Hộp bút của tớ không còn trên bàn!'],
    ['classmate', 'She is your classmate.', 'Bạn ấy là bạn cùng lớp của em.'],
    ['sticker', 'It has a cat sticker on it.', 'Trên đó có hình dán con mèo.'],
    ['calculator', 'My new calculator is in it.', 'Cái máy tính mới của tớ ở trong đó.'],
    ['timetable', 'The timetable is on the wall.', 'Thời khoá biểu ở trên tường.'],
    ['break_time', 'It is break time now.', 'Bây giờ là giờ ra chơi.'],
  ];

  TT.films['tap-01'] = {
    id: 'tap-01', case: 'pencil', hero: 'girl', heroName: HERO, speak: 'vi',
    title: 'Hộp bút màu đỏ', titleEn: 'The Red Pencil Case',
    // The episode as five short upright films (see shorts in phim/may-quay.js).
    shorts: [
      { from: 1, hook: 'Ai lấy|*hộp bút đỏ?*', name: 'Hộp bút đỏ biến mất giờ ra chơi!', face: ['lan', 'worried'], cover: 50 },
      { from: 4, hook: 'Nam hay Minh|*là thủ phạm?*', name: 'Hai nghi phạm: Nam hay Minh?', face: ['nam', 'neutral'], cover: 20 },
      { from: 7, hook: '*Hai* hộp bút đỏ|giống hệt nhau?!', name: 'Lại thêm một hộp bút đỏ nữa?!', face: ['minh', 'surprised'], cover: 28 },
      { from: 9, hook: 'Sự thật lúc|*9 giờ 15*', name: 'Sự thật về chiếc hộp bút đỏ', face: ['girl', 'happy'], cover: 16 },
      { from: 11, hook: 'Học *6 từ mới*|cùng cô Mai', name: '6 từ tiếng Anh lớp 6 từ vụ án hộp bút đỏ', face: ['mai', 'happy'], cover: 12 },
    ],
    scenes: [
      // 1. Before the title: break time, and somebody takes the red pencil case (the game's opening film).
      {
        // The first picture is the pencil case itself, close, with the question of the episode thrown over it;
        // then the camera draws back to the whole classroom.
        room: 'class6a', look: 'film', in: 0, when: ['Monday, 9:15 am', 'Thứ Hai, 9 giờ 15 sáng'], whenFrom: 3.1, cam: { x: 6.4, y: 4.4, w: 7.2 },
        cast: { lan: { x: 4.5, y: 5.4, dir: 'up' }, nam: { x: 12, y: 5.5, dir: 'up' }, culprit: { x: 16.2, y: 5.6, dir: 'left', hidden: true } },
        items: { box: { prop: 'redcase', x: 6.2, y: 4.75, w: 0.6, h: 0.3, lift: 0.5 } },
        steps: [
          ['music', 'tense'], ['sfx', 'chapter'],
          card({ kind: 'hook', text: 'Who takes the red pencil case?', hot: ['red', 'pencil', 'case'] }),
          cam({ x: 9, y: 4.5, w: 16 }, 3.4), wait(3.1), card(null),
          line('It is break time!', 'Đến giờ ra chơi rồi!'),
          both(walk('lan', [[3.5, 6.2], [3.5, 8.5]]), walk('nam', [[11, 5.6], [4.2, 5.6], [3.5, 6.4], [3.5, 8.5]])),
          ['hide', 'lan'], ['hide', 'nam'],
          line('The classroom is quiet now.', 'Lớp học vắng tanh.'),
          ['show', 'culprit'], ['sfx', 'tense'], cam({ x: 9.5, y: 4.9, w: 12.5 }, 3),
          line('But somebody is here…', 'Nhưng vẫn còn có người ở đây…'),
          both(walk('culprit', [[8, 5.6], [6.4, 5.5]], 2), cam({ x: 7.2, y: 4.7, w: 10 }, 3.2)),
          face('culprit', 'up'), wait(0.6),
          ['take', 'culprit', 'box'], ['sfx', 'click'],
          line('A red pencil case!', 'Một chiếc hộp bút màu đỏ!'),
          walk('culprit', [[4.2, 5.7], [3.5, 6.6], [3.5, 8.5]], 3.2),
          ['hide', 'culprit'], ['hide', 'box'],
          line('Where is it now?', 'Bây giờ nó ở đâu?'),
          wait(0.5),
        ],
      },
      // 2. The title.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'march'], ['sfx', 'chapter'],
          card({ kind: 'title', over: 'THÁM TỬ TIẾNG ANH', ep: 'Season 1 · Episode 1', title: 'The Red Pencil Case', hot: ['red'], sub: 'Hộp bút màu đỏ',
            who: 'me', pic: 'pc_found', other: ['lan', 'worried'], stay: true }),
          wait(4.8),
        ],
      },
      // 3. The classroom: Ms. Mai, Lan, the desk, the timetable.
      {
        room: 'class6a', via: 'wipe', cam: { x: 7, y: 4.5, w: 15 },
        cast: { mai: { x: 8.7, y: 3.2, dir: 'down' }, lan: { x: 6.3, y: 3.5, dir: 'right' }, me: { x: 3.5, y: 8.5, dir: 'up' } },
        steps: [
          ['music', 'calm'],
          both(walk('me', [[3.5, 5.75], [7.5, 5.75], [7.5, 4.05]]), cam(['mai', 'lan', 11.5], 4.2),
            nar('Sáng thứ Hai, tuần đầu tiên ở trường Trung học cơ sở Xứ Đông. ' + HERO + ' vừa vào Câu lạc bộ Thám tử. Giờ ra chơi mới bắt đầu được một lúc thì cô Mai gọi ' + HERO + ' vào lớp.', 'It is Monday morning at Xu Dong School. ' + HERO + ' is a new member of the Detective Club. At break time, Ms. Mai calls ' + HERO + ' to the classroom.')),
          face('me', 'up'), face('mai', 'down-left'),
          say('mai', 'Hello, detective! This is Lan. She is your classmate.', 'Chào em, thám tử! Đây là Lan. Bạn ấy là bạn cùng lớp của em.', { mood: 'happy' }),
          say('mai', 'Lan has a problem. Please help her.', 'Lan đang gặp rắc rối. Em giúp bạn nhé.'),
          face('lan', 'down-right'), face('me', 'up-left'),
          say('lan', 'My pencil case is not on my desk!', 'Hộp bút của tớ không còn trên bàn!', { mood: 'worried' }),
          ['emote', 'me', '?'],
          say('me', 'What colour is your pencil case?', 'Hộp bút của cậu màu gì?'),
          say('lan', 'It is red. It has a cat sticker on it.', 'Nó màu đỏ. Trên đó có hình dán con mèo.'),
          say('lan', 'My new calculator is in it. I need it for maths.', 'Cái máy tính mới của tớ ở trong đó. Tớ cần nó cho môn Toán.', { mood: 'worried' }),
          say('me', 'Where do you usually put it?', 'Cậu thường để nó ở đâu?'),
          say('lan', 'I always put it on my desk. Look at my desk, please.', 'Tớ luôn để nó trên bàn. Cậu xem bàn tớ đi.'),
          // Lan's desk
          both(walk('me', [[7.5, 5.75], [6, 5.75]]), cam({ x: 6.3, y: 4.5, w: 9.5 }, 2.4)),
          face('me', 'up'), face('lan', 'down'),
          nar('Trên bàn của Lan có sách vở và đồ dùng học tập, nhưng không thấy hộp bút đâu.', 'There are books and school things on Lan’s desk. But there is no pencil case.'),
          say('me', 'I see a notebook, a compass and a rubber.', 'Mình thấy một quyển vở, một cái com-pa và một cục tẩy.'),
          nar('Quyển vở của Lan dán rất nhiều hình con mèo.', 'Lan’s notebook has a lot of cat stickers.'),
          ['emote', 'me', '!'],
          say('me', 'Lan likes cats. She puts cat stickers on her things.', 'Lan thích mèo. Bạn ấy dán hình mèo lên đồ dùng của mình.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'pc_sticker' }), wait(4.6), card(null),
          // the timetable on the wall
          both(walk('me', [[13.5, 5.75], [13.5, 3.2], [14.4, 1.75]], 2.4), cam({ x: 13.6, y: 3, w: 11 }, 4),
            nar('Trên tường có thời khoá biểu thứ Hai của lớp sáu A.', 'The Monday timetable of class 6A is on the wall.')),
          face('me', 'up'), wait(0.3),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'pc_timetable', mark: [2] }),
          say('me', 'Break time is at 9:05. After break time, class 6A has PE.', 'Giờ ra chơi lúc 9 giờ 05. Sau giờ ra chơi, lớp 6A học Thể dục.'),
          wait(0.8), card(null),
          say('me', 'It is break time now. My classmates are not in the classroom.', 'Bây giờ là giờ ra chơi. Các bạn cùng lớp không ở trong lớp.'),
          // back to Ms. Mai
          both(walk('me', [[13.2, 3.65], [9.9, 3.75]], 2.4), cam(['mai', 'me', 10.5], 2.6)),
          face('me', 'up-left'), face('mai', 'down-right'),
          say('mai', 'Good work, detective!', 'Làm tốt lắm, thám tử!', { mood: 'happy' }),
          say('mai', 'Nam usually goes to the library. Minh always plays football in the playground.', 'Nam thường đến thư viện. Minh thì luôn đá bóng ở sân trường.'),
          say('mai', 'Go and ask them, please.', 'Em đi hỏi các bạn ấy nhé.'),
          // the first guess
          card({ kind: 'quiz', tag: 'DO YOU REMEMBER?', q: 'Where is Minh at break time?', count: 6.5, ok: 1,
            opts: [{ t: 'in the library' }, { t: 'in the playground' }, { t: 'in the classroom' }] }),
          nar('Bạn còn nhớ không? Giờ ra chơi, Minh ở đâu?', '', { quiet: true }), wait(4.4),
          ['sfx', 'ok'], nar('Đúng rồi, ở sân trường! Minh luôn luôn đá bóng ở đó.', 'That is right: in the playground! Minh always plays football there.'), wait(0.4), card(null),
          both(walk('me', [[7.5, 4.05], [7.5, 5.75], [3.5, 5.75], [3.5, 8.5]], 2.6), cam({ x: 7, y: 4.5, w: 15 }, 3)),
        ],
      },
      // 4. Along the corridor to the library.
      {
        room: 'corridor', via: 'wipe', cam: { x: 7, y: 3.2, w: 13 },
        cast: { me: { x: 3.5, y: 1.2, dir: 'down' } },
        steps: [
          both(walk('me', [[3.5, 3], [13.5, 3], [13.5, 1]], 2.7), cam({ x: 12, y: 3.2, w: 13 }, 4.6), nar(HERO + ' đi dọc hành lang, đến thư viện tìm bạn Nam trước.', HERO + ' goes to the library first. Nam is there.')),
        ],
      },
      // 5. The library: Nam.
      {
        room: 'library', via: 'wipe', cam: { x: 10, y: 4.6, w: 14 },
        cast: { nam: { x: 10.7, y: 3.9, dir: 'down' }, me: { x: 10.5, y: 8.4, dir: 'up' } },
        steps: [
          both(walk('me', [[10.5, 6.6], [9.2, 4.3]]), cam(['nam', 'me', 10], 2.8)),
          face('me', 'right'), face('nam', 'left'),
          say('nam', 'Hi. I am Nam. I am new here.', 'Chào cậu. Tớ là Nam. Tớ mới đến trường này.'),
          say('me', 'What do you do at break time?', 'Giờ ra chơi cậu làm gì?'),
          say('nam', 'I usually read books in the library. I sometimes draw robots.', 'Tớ thường đọc sách ở thư viện. Thỉnh thoảng tớ vẽ rô-bốt.', { mood: 'happy' }),
          say('me', 'Do you have a red pencil case?', 'Cậu có hộp bút màu đỏ không?'),
          say('nam', "No, I don't. My pencil case is blue. Look!", 'Không. Hộp bút của tớ màu xanh. Cậu xem này!'),
          say('nam', 'But Minh has a red pencil case too.', 'Nhưng Minh cũng có một hộp bút màu đỏ đấy.'),
          ['emote', 'me', '!'],
          say('nam', 'He never checks his school bag. He always runs to the playground.', 'Cậu ấy không bao giờ kiểm tra cặp. Cậu ấy lúc nào cũng chạy ngay ra sân.'),
          both(walk('me', [[10.5, 6.6], [10.5, 8.5]], 3.4), cam({ x: 10, y: 4.6, w: 14 }, 2),
            nar('Lại thêm một chiếc hộp bút màu đỏ nữa sao? ' + HERO + ' chạy ngay ra sân trường.', 'Another red pencil case? ' + HERO + ' runs to the playground.')),
        ],
      },
      // 6. The playground: Minh and his school bag.
      {
        room: 'playground', via: 'wipe', cam: { x: 10, y: 4.5, w: 15 },
        cast: { minh: { x: 8.5, y: 5.7, dir: 'down-left' }, me: { x: 10.5, y: 1, dir: 'down' } },
        items: { box: { prop: 'redcase', x: 13.6, y: 3.25, w: 0.6, h: 0.3, hidden: true } },
        steps: [
          both(walk('me', [[10.5, 4.5], [9.9, 5.6]]), cam(['minh', 'me', 10], 3)),
          face('me', 'left'), face('minh', 'right'),
          say('minh', 'Hi! I am Minh. I play football every day!', 'Chào! Tớ là Minh. Ngày nào tớ cũng đá bóng!', { mood: 'happy' }),
          say('me', 'Where is your school bag?', 'Cặp của cậu đâu?'),
          say('minh', 'It is next to the bench.', 'Nó ở cạnh cái ghế dài.'),
          say('me', 'Can I look in your bag?', 'Tớ xem trong cặp của cậu được không?'),
          say('minh', 'Sure!', 'Được chứ!', { mood: 'happy' }),
          both(walk('me', [[12.7, 4.1]], 2.8), walk('minh', [[9.6, 5], [14.6, 4.2]], 3.3), cam({ x: 13.4, y: 3.2, w: 9.5 }, 2.8)),
          face('me', 'up-right'), face('minh', 'up-left'),
          nar('Trong cặp của Minh có một chiếc hộp bút màu đỏ.', 'There is a red pencil case in Minh’s school bag.'),
          ['emote', 'me', '!'], wait(0.5), ['take', 'me', 'box'], ['sfx', 'click'], face('me', 'right'), face('minh', 'left'),
          say('me', 'Is this your pencil case?', 'Đây có phải hộp bút của cậu không?'),
          say('minh', 'Yes, it is. I have a red pencil case.', 'Đúng rồi. Tớ có một hộp bút màu đỏ mà.'),
          nar('Nhưng ' + HERO + ' nhìn kỹ hơn. Trên nắp hộp bút có một hình dán.', 'But ' + HERO + ' looks again. There is a sticker on the pencil case.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'pc_found' }), wait(4.4), card(null),
          say('me', 'Look, Minh! A cat sticker. And a new calculator.', 'Minh xem này! Một hình dán con mèo. Và một cái máy tính mới.'),
          ['emote', 'minh', '!'],
          say('minh', "Oh no! I don't have a calculator.", 'Ôi không! Tớ làm gì có máy tính.'),
          say('minh', 'This is not my pencil case.', 'Đây không phải hộp bút của tớ.', { mood: 'worried' }),
          say('minh', 'But where is my pencil case?', 'Nhưng hộp bút của tớ đâu nhỉ?', { mood: 'worried' }),
          say('minh', 'I sometimes put it under my desk.', 'Thỉnh thoảng tớ để nó dưới gầm bàn.'),
          both(walk('me', [[10.5, 4.3], [10.5, 1]], 3.4), walk('minh', [[11.2, 4.6], [10.5, 1.2]], 3.3), cam({ x: 10.5, y: 3.4, w: 13 }, 2.4),
            nar('Dưới gầm bàn ư? Hai bạn cùng chạy về lớp.', 'Under his desk? They run to the classroom.')),
        ],
      },
      // 7. The classroom again: under Minh's desk.
      {
        room: 'class6a', via: 'wipe', cam: { x: 9, y: 5, w: 15 },
        cast: { me: { x: 3.5, y: 8.5, dir: 'up' }, minh: { x: 3.5, y: 8.5, dir: 'up', hidden: true } },
        items: { mcase: { prop: 'redcase', x: 15.05, y: 7.2, w: 0.6, h: 0.3, hidden: true } },
        steps: [
          both(walk('me', [[3.5, 5.75], [13.5, 5.75], [13.5, 7.7], [14.5, 7.8]], 3), cam({ x: 14, y: 6, w: 10 }, 5.2)),
          ['show', 'minh'],
          both(walk('minh', [[3.5, 5.75], [16.7, 5.75], [16.7, 7.5]], 4), face('me', 'up-right'),
            nar('Dưới gầm bàn của Minh có một hộp bút màu đỏ nữa!', 'There is another red pencil case under Minh’s desk!')),
          face('minh', 'down-left'), ['show', 'mcase'], ['sfx', 'clue'], ['emote', 'minh', '!'],
          say('me', 'A red pencil case! It is under the desk.', 'Một hộp bút màu đỏ! Nó ở dưới gầm bàn.', { mood: 'surprised' }),
          nar('Trên nắp có ghi tên: Minh. Và không có hình dán nào.', 'It has a name on it: Minh. And it has no sticker.'),
          card({ kind: 'clue', id: 'pc_minh' }), wait(4.4), card(null),
          say('me', "This pencil case doesn't have a cat sticker.", 'Hộp bút này không có hình dán con mèo.'),
        ],
      },
      // 8. Everybody is back: whose school bag is it?
      {
        room: 'class6a', via: 'wipe', cam: { x: 10, y: 3.2, w: 12 },
        cast: {
          mai: { x: 8.3, y: 3, dir: 'down-right' }, me: { x: 10, y: 3.85, dir: 'up-left' }, lan: { x: 11.7, y: 3.5, dir: 'left' },
          minh: { x: 13, y: 3.75, dir: 'left' }, nam: { x: 6.9, y: 3.75, dir: 'right' },
        },
        items: {
          lcase: { prop: 'redcase', x: 9.6, y: 1.95, w: 0.6, h: 0.3, lift: 0.45 }, mcase: { prop: 'redcase', x: 10.5, y: 1.95, w: 0.6, h: 0.3, lift: 0.45 },
        },
        steps: [
          ['music', 'tense'],
          nar('Giờ ra chơi vừa hết. ' + HERO + ' đặt hai chiếc hộp bút màu đỏ lên bàn cô Mai.', 'Break time is over. ' + HERO + ' puts the two red pencil cases on Ms. Mai’s desk.'),
          say('mai', 'Detective, please tell us. Lan’s pencil case is in a school bag. Whose school bag is it?', 'Thám tử, em nói cho mọi người biết đi. Hộp bút của Lan nằm trong một chiếc cặp. Đó là cặp của ai?', { below: true }),
          card({ kind: 'quiz', tag: 'CAN YOU GUESS?', q: 'Whose school bag is it?', count: 7, ok: 1,
            opts: [{ t: 'Nam', who: 'nam' }, { t: 'Minh', who: 'minh' }, { t: 'Lan', who: 'lan' }] }),
          nar('Bạn đoán thử xem: hộp bút của Lan nằm trong cặp của ai?', '', { quiet: true }), wait(4.6),
          ['sfx', 'ok'], wait(1.6), card(null),
          face('me', 'up'),
          say('me', 'It is in Minh’s school bag.', 'Nó ở trong cặp của Minh.', { below: true }),
          ['emote', 'lan', '!'], face('lan', 'right'),
          say('me', 'Lan’s pencil case has a cat sticker. Minh’s pencil case doesn’t have a sticker.', 'Hộp bút của Lan có hình dán con mèo. Hộp bút của Minh không có hình dán.', { below: true }),
          say('me', 'Minh has a red pencil case too. It is a mistake.', 'Minh cũng có một hộp bút màu đỏ. Đây là một sự nhầm lẫn.', { below: true }),
        ],
      },
      // 9. What really happened at 9:15 (the opening film again, now with Minh's face).
      {
        room: 'class6a', look: 'memory', reveal: true, in: 0.6, out: 0.6, when: ['Break time, 9:15 am', 'Lúc 9 giờ 15, giờ ra chơi'], cam: { x: 9.5, y: 4.9, w: 12.5 },
        cast: { culprit: { x: 16.2, y: 5.6, dir: 'left' } },
        items: { box: { prop: 'redcase', x: 6.2, y: 4.75, w: 0.6, h: 0.3, lift: 0.5 } },
        steps: [
          both(walk('culprit', [[8, 5.6], [6.4, 5.5]], 3.4), cam({ x: 7.2, y: 4.7, w: 10 }, 3),
            nar('Đầu giờ ra chơi, Minh vội chạy ra sân đá bóng.', 'At break time, Minh is in a hurry. He wants to play football.')),
          face('culprit', 'up'), wait(0.3), ['take', 'culprit', 'box'], ['sfx', 'click'],
          both(walk('culprit', [[4.2, 5.7], [3.5, 6.6], [3.5, 8.5]], 3.6),
            nar('Cậu vơ luôn chiếc hộp bút màu đỏ trên bàn Lan, vì tưởng đó là hộp bút của mình.', 'He takes the red pencil case from Lan’s desk. He thinks it is his pencil case.')),
        ],
      },
      // 10. The case is closed; Lan's invitation; Phong at the door.
      {
        room: 'class6a', cam: { x: 10.6, y: 3.2, w: 11.5 }, in: 0.5,
        cast: {
          mai: { x: 8.3, y: 3, dir: 'down-right' }, me: { x: 10, y: 3.85, dir: 'right' }, lan: { x: 11.7, y: 3.5, dir: 'right' },
          minh: { x: 13, y: 3.75, dir: 'left' }, nam: { x: 6.9, y: 3.75, dir: 'right' }, phong: { x: 3.5, y: 8.5, dir: 'up', hidden: true },
        },
        items: { lcase: { prop: 'redcase', x: 12.6, y: 3.7, w: 0.6, h: 0.3, hidden: true }, mcase: { prop: 'redcase', x: 10.5, y: 1.95, w: 0.6, h: 0.3, lift: 0.45 } },
        steps: [
          ['music', 'march'], ['take', 'minh', 'lcase'],
          say('minh', 'I am sorry, Lan. Here is your pencil case.', 'Tớ xin lỗi, Lan. Hộp bút của cậu đây.', { mood: 'sad' }),
          ['take', 'lan', 'lcase'], ['sfx', 'click'], ['emote', 'lan', '♥'],
          say('lan', "Thank you! It's OK, Minh.", 'Cảm ơn cậu! Không sao đâu, Minh.', { mood: 'happy' }),
          say('lan', 'Minh, I have a star sticker for your pencil case!', 'Minh ơi, tớ có một hình dán ngôi sao cho hộp bút của cậu này!', { mood: 'happy' }),
          face('me', 'up-left'), cam({ x: 10, y: 3.2, w: 12 }, 1.6),
          say('mai', 'Well done, detective! The case is closed.', 'Giỏi lắm, thám tử! Vụ án đã khép lại.', { mood: 'happy' }),
          ['sfx', 'chapter'], card({ kind: 'stamp', en: 'CASE CLOSED' }), wait(2.8), card(null),
          nar('Hộp bút của Lan đã trở về với chủ. Hộp bút của Minh có thêm một ngôi sao, và từ nay Minh luôn kiểm tra cặp của mình.', 'Lan has her pencil case again. Minh’s pencil case has a star sticker now. And Minh always checks his school bag.'),
          face('lan', 'left'), face('me', 'right'), cam(['me', 'lan', 9.5], 1.6),
          say('lan', 'Detective, my family has a bakery in Bach Dang Street. Come to my house on Sunday!', 'Thám tử ơi, nhà tớ có một tiệm bánh trên phố Bạch Đằng. Chủ nhật cậu đến nhà tớ chơi nhé!', { mood: 'happy' }),
          // the rival
          ['show', 'phong'],
          both(walk('phong', [[3.5, 7.2], [4.4, 6.3]], 2), cam({ x: 6.4, y: 5.2, w: 11.5 }, 2.6),
            nar('Ngoài cửa lớp, một bạn nam đeo băng đô trắng khoanh tay đứng nhìn từ nãy đến giờ.', 'A boy with a white headband is at the door. He watches them.')),
          face('phong', 'up-right'), face('me', 'down-left'), face('lan', 'down-left'), ['emote', 'me', '?'],
          say('phong', 'I am Phong from class 6B. I am a detective too!', 'Tớ là Phong lớp 6B. Tớ cũng là thám tử đấy!'),
          say('phong', 'Next time, I want to find the answer first!', 'Lần sau tớ muốn tìm ra đáp án trước cậu!'),
          both(walk('phong', [[3.5, 7.2], [3.5, 8.5]], 2.6), nar('Có vẻ từ nay ' + HERO + ' có một đối thủ. Còn Chủ nhật này, ' + HERO + ' có hẹn ở tiệm bánh nhà Lan.', 'Now ' + HERO + ' has a rival. And on Sunday, ' + HERO + ' visits Lan’s bakery.')),
          ['hide', 'phong'], wait(0.4),
        ],
      },
      // 11. The English corner: six words and "how often".
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'soft'], card({ kind: 'head', title: 'English corner', sub: 'Words from this case', who: TEACHER, stay: true }), ['sfx', 'star'],
          nar('Góc tiếng Anh! Hôm nay chúng mình gặp những từ nào nhỉ?', 'English corner! What are the words of this case?'),
          ...WORDS.flatMap(([id, ex, exVi], i) => [
            card({ kind: 'word', id, ex, exVi, n: i + 1, of: WORDS.length, who: TEACHER, stay: true }), wait(0.4),
            nar(cap(TT.cases.pencil.vocab[id].vi) + ', tiếng Anh là:', '', { quiet: true }),
            line(TT.cases.pencil.vocab[id].en, '', ENGLISH), wait(1.1),              // time to say it after the voice
            line(ex, exVi, ENGLISH), wait(1),
          ]),
          ladder(0),
          nar('Và bốn từ cho biết một việc xảy ra thường xuyên đến mức nào.', 'And four words tell us how often.'),
          ...LADDER.flatMap((r, i) => [ladder(i + 1), nar(cap(r.vi) + ', tiếng Anh là:', '', { quiet: true }), line(r.word, '', ENGLISH), wait(0.7), line(r.ex, '', ENGLISH), wait(0.7)]),
          wait(0.8),
        ],
      },
      // 12. Next time.
      {
        room: null, via: 'wipe', out: 1.2,
        steps: [
          ['music', 'tense'], card({ kind: 'next', tag: 'Next episode', title: 'The Bracelet in the Locked Room', hot: ['bracelet'], sub: 'Chiếc vòng trong phòng khoá kín', stay: true }),
          nar('Tập sau: Chủ nhật ở tiệm bánh nhà Lan, chiếc vòng ngọc của bà biến mất khỏi căn phòng khoá kín. Ai đã vào được? Và con hạc giấy trên bậu cửa sổ là của ai?', 'Next time: Sunday at Lan’s bakery. The room is locked. Where is Grandma’s jade bracelet? And whose paper crane is it?'),
          wait(2.2),
        ],
      },
    ],
  };
})();
