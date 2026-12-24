// Episode 2 of the film: "Chiếc vòng trong phòng khoá kín" (The Bracelet in the Locked Room), told from the
// case cases/bracelet. As in Episode 1 every voice speaks Vietnamese and the words on the picture are English
// (speak: 'vi'); what the people say is what they say in the game (cases/bracelet/story.js). The English keeps
// to Unit 2: the present simple, there is / there are, the words of place, the possessive 's.
// The steps are explained at the top of phim/may-quay.js.
// Rooms are 20 x 9 tiles. Living room: the sofa at (10, 1.9), the cat in front of it at (10.1, 3).
// Grandma's bedroom: the window at (12.2, 0.6), the table with the vase at (14.3, 1.9). Kitchen: the sink at
// (5, 1.6), the cupboard at (12.6, 1.5), the flour at (11.9, 6.9). Garden: the window sill at (15.4, 0.6).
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
  const V = TT.cases.bracelet.vocab;
  const TEACHER = 'lan';                                // whose face stands beside the words of the English corner

  // The words of place, each with a small picture: a red ball and a box (or two).
  const pic = inner => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 84">' + inner + '</svg>';
  const box = x => '<rect x="' + x + '" y="20" width="62" height="54" rx="6" fill="#c98f4e" stroke="#6b4a2f" stroke-width="4"/><path d="M' + x + ' 38 H' + (x + 62) + '" stroke="#6b4a2f" stroke-width="3"/>';
  const ball = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="19" fill="#e9382f" stroke="#7d1712" stroke-width="4"/><circle cx="' + (x - 6) + '" cy="' + (y - 7) + '" r="5" fill="rgba(255,255,255,.75)"/>';
  const PLACES = [
    { word: 'next to', vi: 'bên cạnh', ex: 'The table is next to the window.', pic: pic(box(96) + ball(190, 54)) },
    { word: 'behind', vi: 'đằng sau', ex: 'The key is behind the cups.', pic: pic(ball(150, 30) + box(108)) },
    { word: 'between', vi: 'ở giữa', ex: 'Muop is between the bars.', pic: pic(box(52) + ball(150, 54) + box(186)) },
    { word: 'in front of', vi: 'đằng trước', ex: 'Muop is in front of the sofa.', pic: pic(box(108) + ball(150, 60)) },
  ];
  const places = on => card({ kind: 'ladder', title: 'Where is it?', rows: PLACES, on, who: TEACHER, still: on > 0 });
  const WORDS = ['bracelet', 'bedroom', 'kitchen', 'vase', 'key', 'footprint'];

  TT.films['tap-02'] = {
    id: 'tap-02', case: 'bracelet', hero: 'girl', heroName: HERO, speak: 'vi',
    title: 'Chiếc vòng trong phòng khoá kín', titleEn: 'The Bracelet in the Locked Room',
    // The episode as five short upright films (see shorts in phim/may-quay.js).
    shorts: [
      { from: 1, hook: 'Ai vào được|*phòng khoá kín?*', name: 'Chiếc vòng biến mất khỏi căn phòng khoá kín!', face: ['lan', 'worried'], cover: 60 },
      { from: 4, hook: 'Chìa khoá|*thứ hai* ở đâu?', name: 'Anh Tuấn có lấy chiếc vòng không?', face: ['phong', 'happy'], cover: 30 },
      { from: 6, hook: '*Dấu chân trắng*|của ai?', name: 'Bức ảnh bí mật và dấu chân trắng', face: ['girl', 'surprised'], cover: 56.5 },
      { from: 8, hook: 'Thủ phạm|*bốn chân?!*', name: 'Thủ phạm bất ngờ trong phòng khoá kín', face: ['girl', 'happy'], cover: 35 },
      { from: 12, hook: 'Học *6 từ mới*|về ngôi nhà', name: '6 từ tiếng Anh về ngôi nhà và 4 giới từ chỉ vị trí', face: ['lan', 'happy'], cover: 12 },
    ],
    scenes: [
      // 1. Before the title: Grandma locks her room, and something comes in at the window (the game's opening film).
      {
        // The first picture is the bracelet itself on the table, with the question of the episode over it.
        room: 'bedroom', look: 'film', in: 0, when: ['Sunday, 7:30 am', 'Chủ nhật, 7 giờ 30 sáng'], whenFrom: 3.1, cam: { x: 13.8, y: 2.2, w: 7.2 },
        cast: { hanh: { x: 6.2, y: 4.4, dir: 'down' }, culprit: { x: 12.2, y: 1.25, dir: 'right', hidden: true, shadow: 'big' } },
        items: { ring: { prop: 'ring', x: 13.75, y: 1.9, w: 0.4, h: 0.25, lift: 0.72 } },
        steps: [
          ['music', 'tense'], ['sfx', 'chapter'],
          card({ kind: 'hook', text: 'Who is in the locked room?', hot: ['locked', 'room'] }),
          cam({ x: 10, y: 4.3, w: 16 }, 3.4), wait(3.1), card(null),
          line('Grandma goes to the bakery. She locks her door.', 'Bà ra tiệm bánh. Bà khoá cửa phòng.'),
          walk('hanh', [[4.4, 6], [4.4, 8.5]], 1.9),
          ['hide', 'hanh'], ['sfx', 'click'], cam({ x: 13.2, y: 2.6, w: 9.5 }, 2.6),
          line('The bracelet is on the table, next to the vase.', 'Chiếc vòng nằm trên bàn, cạnh lọ hoa.'),
          line('The window is open…', 'Cửa sổ đang mở…'),
          ['sfx', 'tense'], ['show', 'culprit'],
          line('A big black shadow!', 'Một cái bóng đen thật to!'),
          walk('culprit', [[13.5, 1.6]], 1.2),
          ['wobble', 'ring'], ['sfx', 'plop'], ['hide', 'ring'],
          line('Plop! Something falls into the water.', 'Tõm! Có thứ gì đó rơi xuống nước.'),
          walk('culprit', [[12.2, 1.25]], 1.6),
          ['hide', 'culprit'],
          line('The bracelet is not on the table now. And the door is locked!', 'Giờ chiếc vòng không còn trên bàn. Mà cửa thì vẫn khoá!'),
          wait(0.5),
        ],
      },
      // 2. The title.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'march'], ['sfx', 'chapter'],
          card({ kind: 'title', over: 'THÁM TỬ TIẾNG ANH', ep: 'Season 1 · Episode 2', title: 'The Bracelet in the Locked Room', hot: ['locked'], sub: 'Chiếc vòng trong phòng khoá kín',
            who: 'me', pic: 'br_window', other: ['lan', 'worried'], stay: true }),
          wait(4.8),
        ],
      },
      // 3. The living room: Lan, Grandma, Phong, and a sleeping cat.
      {
        room: 'living', via: 'wipe', cam: { x: 10, y: 4.6, w: 15 },
        cast: { hanh: { x: 8.5, y: 3.7, dir: 'down' }, lan: { x: 11.9, y: 4.5, dir: 'down-left' }, phong: { x: 14.6, y: 4.9, dir: 'left' }, me: { x: 10, y: 8.5, dir: 'up' } },
        steps: [
          ['music', 'calm'],
          both(walk('me', [[10, 6.4], [10.4, 5.6]]), cam(['lan', 'me', 11], 3.6),
            nar('Sáng Chủ nhật, ' + HERO + ' đến nhà Lan chơi. Nhà Lan ở phố Bạch Đằng: tiệm bánh ở phía trước, cả gia đình sống ở phía sau.', 'It is Sunday morning. ' + HERO + ' visits Lan’s house in Bach Dang Street. The bakery is at the front. The family lives at the back.')),
          face('me', 'up-right'),
          say('lan', 'Welcome to my house, detective! This is the living room.', 'Chào mừng cậu đến nhà tớ, thám tử! Đây là phòng khách.', { mood: 'happy' }),
          say('lan', 'This is my grandma. And this is Phong from class 6B. His house is next to my house.', 'Đây là bà tớ. Còn đây là Phong lớp 6B. Nhà bạn ấy ở cạnh nhà tớ.'),
          cam(['hanh', 'me', 10.5], 1.8), face('me', 'up-left'),
          nar('Bà của Lan đứng trước ghế sofa, vẻ mặt rất lo lắng.', 'Lan’s grandma is in front of the sofa. She is very worried.'),
          say('hanh', 'Oh dear! My bracelet! It is not in my bedroom!', 'Ôi trời ơi! Chiếc vòng tay của bà! Nó không còn trong phòng ngủ của bà nữa!', { mood: 'worried' }),
          ['emote', 'me', '!'],
          say('phong', 'A case! I am a detective too. This time, I want to find the answer first!', 'Có vụ án! Tớ cũng là thám tử đấy. Lần này tớ muốn tìm ra đáp án trước!', { mood: 'happy' }),
          say('lan', 'Please help my grandma, detective.', 'Thám tử ơi, giúp bà tớ với.', { mood: 'worried' }),
          both(walk('me', [[9.7, 4.9]]), cam(['hanh', 'me', 9.5], 1.6)), face('me', 'up-left'), face('hanh', 'down-right'),
          say('me', 'Where do you usually put your bracelet?', 'Bà thường để chiếc vòng ở đâu ạ?'),
          say('hanh', 'Every morning I put it on the table next to the window.', 'Sáng nào bà cũng để nó trên cái bàn cạnh cửa sổ.'),
          say('hanh', 'Then I lock the door and go to the bakery. The key is always in my pocket.', 'Rồi bà khoá cửa và ra tiệm bánh. Chìa khoá lúc nào cũng ở trong túi áo bà.'),
          ['emote', 'me', '?'],
          say('me', 'Is there a second key?', 'Có chiếc chìa khoá thứ hai không ạ?'),
          say('hanh', 'Yes, there is. It is in the kitchen, in the cupboard.', 'Có cháu ạ. Nó ở trong bếp, trong cái tủ bếp.'),
          ['emote', 'phong', '!'], cam({ x: 11.4, y: 3.8, w: 12 }, 1.6),
          say('phong', 'Aha! Tuan is in the kitchen every Sunday. He knows about that key!', 'A ha! Chủ nhật nào anh Tuấn cũng ở trong bếp. Anh ấy biết chỗ để chiếc chìa khoá đó!'),
          say('lan', 'Tuan is my cousin. He is fifteen. He helps in the bakery on Sundays.', 'Anh Tuấn là anh họ tớ. Anh ấy mười lăm tuổi. Chủ nhật nào anh cũng sang phụ tiệm bánh.'),
          // the cat in front of the sofa
          cam({ x: 10.2, y: 3.2, w: 9 }, 2), face('me', 'up'),
          nar('Trước ghế sofa, một con mèo mướp màu cam đang nằm ngủ ngon lành.', 'An orange cat sleeps in front of the sofa.'),
          say('lan', 'This is Muop, my cat. Muop likes fish. And Muop likes quiet rooms.', 'Đây là Mướp, con mèo của tớ. Mướp thích cá. Và Mướp thích những căn phòng yên tĩnh.', { mood: 'happy' }),
          // the first guess
          card({ kind: 'quiz', tag: 'DO YOU REMEMBER?', q: 'Where does Grandma put her bracelet?', count: 6.5, ok: 1,
            opts: [{ t: 'in her pocket' }, { t: 'on the table' }, { t: 'in the cupboard' }] }),
          nar('Bạn còn nhớ không? Sáng nào bà cũng để chiếc vòng ở đâu?', '', { quiet: true }), wait(4.4),
          ['sfx', 'ok'], nar('Đúng rồi, trên cái bàn cạnh cửa sổ!', 'That is right: on the table next to the window!'), wait(0.4), card(null),
          both(walk('me', [[6, 4.6], [4, 2.6], [4, 1.2]], 3), cam({ x: 8, y: 4.2, w: 15 }, 2.6)),
        ],
      },
      // 4. Grandma's bedroom: the table, the vase, the window with bars.
      {
        room: 'bedroom', via: 'wipe', cam: { x: 11, y: 4.2, w: 15 },
        cast: { lan: { x: 15.9, y: 3.6, dir: 'left' }, phong: { x: 10.8, y: 3.9, dir: 'right' }, me: { x: 4.4, y: 8.4, dir: 'up' } },
        steps: [
          both(walk('me', [[4.4, 6.4], [9, 4.8], [13.6, 3.3]], 3), cam({ x: 13.4, y: 2.8, w: 10.5 }, 3.6),
            nar('Phòng ngủ của bà nhỏ và rất gọn gàng.', 'This is Grandma’s bedroom. It is small and tidy.')),
          face('me', 'up-right'),
          say('me', 'There is a table next to the window. There is a vase on the table.', 'Có một cái bàn cạnh cửa sổ. Có một lọ hoa trên bàn.'),
          say('lan', 'Maybe the bracelet is under the table? Or behind the vase?', 'Hay là chiếc vòng ở dưới gầm bàn? Hay ở đằng sau lọ hoa?'),
          nar(HERO + ' cúi xuống nhìn gầm bàn, rồi ngó ra sau lọ hoa. Không có gì cả.', HERO + ' looks under the table. Then ' + HERO + ' looks behind the vase.'),
          say('me', 'No. It is not under the table. It is not behind the vase.', 'Không. Nó không ở dưới gầm bàn. Nó cũng không ở sau lọ hoa.'),
          // the window
          both(walk('me', [[12.3, 2.5]], 2.2), cam({ x: 12.4, y: 2.3, w: 9.2 }, 2.4),
            nar('Cửa sổ mở hé để đón gió. Bên ngoài là khu vườn nhỏ sau nhà.', 'The window is open. The garden is behind the house.')),
          face('me', 'up'), ['emote', 'me', '!'],
          say('me', 'But there are bars on the window.', 'Nhưng cửa sổ có song sắt.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'br_window' }), wait(4.6), card(null),
          face('me', 'down-left'), cam(['phong', 'me', 9.5], 1.6),
          say('phong', 'A person can’t go between the bars. So it is the key. So it is Tuan!', 'Người thì không chui qua giữa các song sắt được. Vậy là dùng chìa khoá. Vậy là anh Tuấn!', { mood: 'happy' }),
          ['emote', 'lan', '?'],
          both(walk('me', [[9, 4.8], [4.4, 6.4], [4.4, 8.5]], 3.2), walk('phong', [[6, 5.4], [4.4, 7], [4.4, 8.5]], 3.4), cam({ x: 9, y: 4.6, w: 14 }, 2.6),
            nar('Có thật là anh Tuấn không? Cả nhóm xuống bếp.', 'Is it Tuan? They go to the kitchen.')),
        ],
      },
      // 5. The kitchen: Tuan, and the second key in the cupboard.
      {
        room: 'kitchen', via: 'wipe', cam: { x: 8, y: 4, w: 15 },
        cast: { tuan: { x: 5.3, y: 2.8, dir: 'up' }, me: { x: 1.6, y: 4, dir: 'right' }, phong: { x: 0.8, y: 4.6, dir: 'right' }, lan: { x: 0.7, y: 3.5, dir: 'right' } },
        steps: [
          both(walk('me', [[7, 3.9]]), walk('phong', [[8.3, 4.6]]), walk('lan', [[4.4, 4.6]]), cam(['tuan', 'me', 10], 2.8)),
          face('tuan', 'down-right'), face('me', 'up-left'), face('phong', 'up-left'), face('lan', 'up-right'),
          say('tuan', 'Hi. I am Tuan. I am Lan’s cousin.', 'Chào em. Anh là Tuấn. Anh là anh họ của Lan.', { mood: 'happy' }),
          say('tuan', 'I wash the dishes in the kitchen. Then I carry the bread to the shop.', 'Anh rửa bát trong bếp. Sau đó anh bê bánh mì ra cửa hàng.'),
          say('phong', 'You want a new phone, Tuan! And there is a key in this kitchen!', 'Anh đang muốn có điện thoại mới, anh Tuấn! Mà trong bếp này lại có một chiếc chìa khoá!'),
          ['emote', 'tuan', '!'],
          say('tuan', 'I don’t go into Grandma’s bedroom. I never take her things!', 'Anh không vào phòng ngủ của bà. Anh không bao giờ lấy đồ của bà!', { mood: 'worried' }),
          say('tuan', 'The second key is in the cupboard, behind the cups. Look at it, detective.', 'Chiếc chìa khoá thứ hai ở trong tủ bếp, sau mấy cái cốc. Em xem đi, thám tử.'),
          // the cupboard
          both(walk('me', [[12.6, 3.1]], 2.6), cam({ x: 12.2, y: 2.6, w: 9.5 }, 2.6),
            nar(HERO + ' mở tủ bếp. Sau mấy cái cốc có một chiếc chìa khoá nhỏ, phủ một lớp bụi dày.', HERO + ' opens the cupboard. There is a small key behind the cups.')),
          face('me', 'up'),
          say('me', 'The key is in the cupboard, behind the cups. There is a lot of dust on it.', 'Chìa khoá ở trong tủ bếp, sau mấy cái cốc. Trên đó có rất nhiều bụi.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'br_key' }), wait(4.6), card(null),
          ['emote', 'me', '!'], face('me', 'down-left'), cam({ x: 9.4, y: 3.6, w: 12.5 }, 1.8),
          say('me', 'Nobody uses this key. Tuan is not the thief.', 'Không ai dùng chiếc chìa khoá này cả. Anh Tuấn không phải là kẻ trộm.'),
          say('tuan', 'Thank you, detective!', 'Cảm ơn em, thám tử!', { mood: 'happy' }),
          say('phong', 'Hmm… Then who?', 'Hừm… Thế thì là ai?', { mood: 'worried' }),
          // through the kitchen window
          face('lan', 'up'), ['emote', 'lan', '!'],
          say('lan', 'Look! There is a woman in the garden. She has a camera.', 'Nhìn kìa! Có một người phụ nữ ở ngoài vườn. Cô ấy cầm máy ảnh.', { mood: 'surprised' }),
          say('phong', 'A stranger next to Grandma’s window! It is her!', 'Một người lạ ngay cạnh cửa sổ phòng bà! Chính là cô ta!', { mood: 'happy' }),
          both(walk('phong', [[4, 4.2], [0.6, 4.2]], 3.6), walk('me', [[7, 4], [0.8, 4]], 3.4), cam({ x: 7, y: 4, w: 14 }, 2.4)),
        ],
      },
      // 6. The garden: Thu Ha's photo, and the paper crane on the window sill.
      {
        room: 'garden', via: 'wipe', cam: { x: 11, y: 3.6, w: 15 },
        cast: { thuha: { x: 13.4, y: 3, dir: 'up' }, me: { x: 10, y: 1.1, dir: 'down' }, phong: { x: 10, y: 1, dir: 'down', hidden: true } },
        steps: [
          both(walk('me', [[10, 2.8], [11.9, 3.4]]), cam(['thuha', 'me', 10], 2.8),
            nar('Ngoài vườn, một người phụ nữ đang chụp ảnh ngôi nhà.', 'In the garden, a woman takes photos of the house.')),
          ['show', 'phong'], both(walk('phong', [[10, 3], [10.6, 4.3]], 3), face('thuha', 'left'), face('me', 'right')), face('phong', 'right'),
          say('thuha', 'Hello! I am Thu Ha. I am a reporter.', 'Chào các em! Chị là Thu Hà. Chị là phóng viên.', { mood: 'happy' }),
          say('thuha', 'I take photos of the old houses in Bach Dang Street.', 'Chị đang chụp ảnh những ngôi nhà cũ trên phố Bạch Đằng.'),
          say('me', 'Do you have a photo of this window?', 'Chị có bức ảnh nào chụp cái cửa sổ này không ạ?'),
          say('thuha', 'Yes, I do. Look at this photo. It is from this morning.', 'Có chứ. Em xem bức ảnh này đi. Chị chụp sáng nay đấy.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'br_photo' }), wait(4.6), card(null),
          ['emote', 'me', '!'],
          say('me', 'It is Muop! Muop goes into the bedroom through the window!', 'Là Mướp! Mướp chui vào phòng ngủ qua cửa sổ!', { mood: 'surprised' }),
          ['emote', 'phong', '?'],
          say('thuha', 'There is a paper bird next to the window too. It is not my bird.', 'Cạnh cửa sổ còn có một con chim giấy nữa. Không phải của chị đâu.'),
          // the window sill
          both(walk('me', [[14.9, 2.1]], 2.4), cam({ x: 15, y: 1.9, w: 8.8 }, 2.6),
            nar('Trên bậu cửa sổ phòng bà có một con hạc gấp bằng giấy trắng. Trên cánh hạc có một chữ viết bằng mực xanh.', 'There is a white paper crane next to the window. There is a blue word on it.')),
          face('me', 'up'),
          say('me', 'A paper crane! There is a word on it: SAVE.', 'Một con hạc giấy! Trên đó có một chữ: SAVE.', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'br_crane' }), wait(4.6), card(null),
          nar('Ai đã đặt con hạc ở đây? Trên bậu cửa còn có mấy dấu chân nhỏ xíu màu trắng, dẫn vào trong phòng.', 'Whose crane is it? And there are small white footprints next to it. They go into the bedroom.'),
          ['emote', 'me', '?'],
          say('me', 'White footprints… Why are they white?', 'Dấu chân màu trắng… Sao chúng lại màu trắng nhỉ?', { below: true }),
          both(walk('me', [[11.6, 2.6], [10, 2.4], [10, 1]], 3.2), cam({ x: 11, y: 3.2, w: 14 }, 2.4),
            nar(HERO + ' chợt nhớ ra: trong bếp có một thứ màu trắng.', HERO + ' remembers: there is something white in the kitchen.')),
        ],
      },
      // 7. The kitchen again: the flour on the floor.
      {
        room: 'kitchen', via: 'wipe', cam: { x: 11, y: 5, w: 14 },
        cast: { tuan: { x: 14.2, y: 5.3, dir: 'left' }, me: { x: 6.6, y: 4.2, dir: 'right' }, phong: { x: 5.4, y: 4.6, dir: 'right' } },
        steps: [
          ['music', 'tense'],
          both(walk('me', [[11.6, 4.4], [13, 6.2]], 2.8), walk('phong', [[10.6, 4.4], [10.9, 7.6]], 2.8), cam({ x: 12, y: 6, w: 9.5 }, 3),
            nar('Cạnh chân bàn bếp có một túi bột mì bị đổ từ sáng. Bột trắng vương đầy sàn.', 'There is a bag of flour next to the kitchen table. There is flour on the floor.')),
          face('me', 'down-left'), face('phong', 'right'), face('tuan', 'down-left'),
          say('tuan', 'Oh, the flour! It is on the floor. Sorry, it is my mistake.', 'Ôi, túi bột! Nó đổ ra sàn. Xin lỗi, là do anh bất cẩn từ sáng.', { mood: 'sad' }),
          ['emote', 'me', '!'],
          say('me', 'Look! There are small footprints in the flour.', 'Nhìn này! Có những dấu chân nhỏ trong đám bột.', { mood: 'surprised' }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'br_flour' }), wait(4.6), card(null),
          card({ kind: 'quiz', tag: 'CAN YOU GUESS?', q: 'Whose footprints are they?', count: 7, ok: 2,
            opts: [{ t: 'Tuan', who: 'tuan' }, { t: 'Thu Ha', who: 'thuha' }, { t: 'Muop', who: 'muop' }] }),
          nar('Bạn đoán thử xem: những dấu chân nhỏ này là của ai?', '', { quiet: true }), wait(4.6),
          ['sfx', 'ok'], wait(1.6), card(null),
          say('me', 'They are a cat’s footprints! Where is Muop?', 'Đây là dấu chân mèo! Mướp đâu rồi?'),
        ],
      },
      // 8. The living room: the cat's white feet.
      {
        room: 'living', via: 'wipe', cam: { x: 10.2, y: 3.6, w: 9.5 }, hide: ['b_cat'],
        cast: { muop: { x: 10.1, y: 3.2, dir: 'down' }, me: { x: 10.9, y: 4.2, dir: 'up-left' }, lan: { x: 12.3, y: 3.8, dir: 'left' }, phong: { x: 8.3, y: 4.3, dir: 'right' } },
        steps: [
          nar(HERO + ' nhẹ nhàng nhấc một chân của Mướp lên xem. Bàn chân dính đầy bột trắng!', HERO + ' looks at Muop’s feet. There is flour on them!'),
          say('me', 'Look at Muop’s feet. They are white!', 'Nhìn chân của Mướp này. Chúng trắng xoá!', { mood: 'happy', below: true }),
          ['emote', 'muop', '?'], say('muop', 'Meow?', 'Meo?', { mute: 'meow' }),
          ['emote', 'lan', '!'],
          say('me', 'Now I know! Come to Grandma’s bedroom, please.', 'Tớ biết rồi! Mọi người vào phòng ngủ của bà đi.', { mood: 'happy', below: true }),
        ],
      },
      // 9. The bedroom again: white footprints on the table, and what is in the vase.
      {
        room: 'bedroom', via: 'wipe', cam: { x: 13.6, y: 2.8, w: 10.5 },
        cast: { me: { x: 13.5, y: 3.2, dir: 'up-right' }, lan: { x: 15.9, y: 3.6, dir: 'up-left' }, hanh: { x: 11.5, y: 3.7, dir: 'right' }, phong: { x: 12.5, y: 4.7, dir: 'up-right' } },
        items: { ring: { prop: 'ring', x: 14.1, y: 2.2, w: 0.4, h: 0.25, hidden: true } },
        steps: [
          nar(HERO + ' quay lại cái bàn cạnh cửa sổ và nhìn thật kỹ mặt bàn.', HERO + ' looks at the table next to the window again.'),
          ['emote', 'me', '!'],
          say('me', 'There are small white footprints on the table! They go to the vase.', 'Có những dấu chân nhỏ màu trắng trên bàn! Chúng dẫn tới chỗ lọ hoa.', { below: true }),
          nar(HERO + ' nhẹ nhàng nhấc bó hoa lên. Dưới đáy lọ có một vật màu xanh ngọc lấp lánh trong nước.', HERO + ' takes the flowers out of the vase. There is something green in the water.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'br_bracelet' }), wait(4.6), card(null),
          ['take', 'me', 'ring'], ['sfx', 'click'], face('me', 'left'), cam(['hanh', 'me', 9.5], 1.6),
          say('me', 'The bracelet is in the vase!', 'Chiếc vòng ở trong lọ hoa!', { mood: 'happy' }),
          ['emote', 'hanh', '♥'],
          say('hanh', 'My bracelet! Thank you, detective! But the door is locked. Who…?', 'Chiếc vòng của bà! Cảm ơn cháu, thám tử! Nhưng cửa khoá cơ mà. Ai…?', { mood: 'happy' }),
          say('me', 'It is Muop, Grandma!', 'Là Mướp đấy bà ạ!', { mood: 'happy' }),
        ],
      },
      // 10. What really happened at 7:30 (the opening film again, now with the cat itself).
      {
        room: 'bedroom', look: 'memory', reveal: true, in: 0.6, out: 0.6, when: ['This morning, 7:30 am', 'Sáng nay, 7 giờ 30'], cam: { x: 12.8, y: 2.6, w: 10 },
        cast: { culprit: { x: 12.2, y: 1.25, dir: 'right' } },
        items: { ring: { prop: 'ring', x: 13.75, y: 1.9, w: 0.4, h: 0.25, lift: 0.72 } },
        steps: [
          both(walk('culprit', [[13.5, 1.6]], 0.45),
            nar('Sáng nay, Mướp giẫm vào bột mì trong bếp, rồi chui qua song cửa sổ vào phòng bà tìm một chỗ yên tĩnh.', 'This morning, Muop walks in the flour in the kitchen. Then Muop goes between the bars of the window.')),
          ['wobble', 'ring'], ['sfx', 'plop'], ['hide', 'ring'],
          both(walk('culprit', [[12.2, 1.25]], 0.5),
            nar('Mướp nhảy lên bàn và hất chiếc vòng rơi tõm vào lọ hoa.', 'Muop jumps on the table. Plop! The bracelet falls into the vase.')),
        ],
      },
      // 11. The case is closed; the letter from the company; the questions left open.
      {
        room: 'living', cam: { x: 10.8, y: 3.9, w: 13 }, in: 0.5, hide: ['b_cat'],
        cast: {
          hanh: { x: 8.5, y: 3.7, dir: 'down-right' }, muop: { x: 10.1, y: 3.2, dir: 'down' }, me: { x: 10.4, y: 4.9, dir: 'up' }, lan: { x: 12.1, y: 4, dir: 'left' },
          phong: { x: 13.8, y: 4.9, dir: 'left' }, tuan: { x: 6.5, y: 4.6, dir: 'right' }, thuha: { x: 15.4, y: 4.2, dir: 'left' },
        },
        steps: [
          ['music', 'march'],
          ['emote', 'muop', '♥'], say('muop', 'Meow!', 'Meo!', { mute: 'meow' }),
          face('phong', 'left'),
          say('phong', 'I am sorry, Tuan. I am sorry, Thu Ha.', 'Em xin lỗi anh Tuấn. Em xin lỗi chị Thu Hà.', { mood: 'sad', below: true }),
          say('tuan', 'It’s OK, Phong.', 'Không sao đâu, Phong.', { mood: 'happy', below: true }),
          face('me', 'right'),
          say('phong', 'You are lucky this time, detective. Next time, I want to win!', 'Lần này cậu gặp may thôi, thám tử. Lần sau tớ muốn thắng!', { below: true }),
          face('me', 'up-left'),
          say('hanh', 'Well done, detective! The case is closed. Now, bread for everyone!', 'Giỏi lắm, thám tử! Vụ án đã khép lại. Nào, bánh mì cho tất cả mọi người!', { mood: 'happy' }),
          ['sfx', 'chapter'], card({ kind: 'stamp', en: 'CASE CLOSED' }), wait(2.8), card(null),
          // the letter
          ['music', 'tense'], face('lan', 'down-left'), face('me', 'up-right'), cam(['me', 'lan', 9.5], 1.6),
          nar('Lan chạy ra tiệm bánh rồi quay lại, tay cầm một lá thư. Bố Lan vừa nhận được nó sáng nay.', 'Lan has a letter from the bakery. It is from this morning.'),
          say('lan', 'Detective, look at this letter. It is from a big company.', 'Thám tử ơi, cậu xem lá thư này đi. Nó là của một công ty lớn.', { mood: 'worried' }),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'br_letter', mark: [1] }),
          nar('Công ty Quách Phát muốn mua ngôi nhà và tiệm bánh của nhà Lan, cùng tất cả các cửa hàng cũ trên phố Bạch Đằng.', 'Quach Phat Company wants to buy Lan’s house and bakery. It wants all the old shops in Bach Dang Street.'),
          wait(0.8), card(null),
          say('lan', 'My dad says no. This is our home.', 'Bố tớ nói không. Đây là nhà của chúng tớ.'),
          cam({ x: 12.4, y: 3.9, w: 12 }, 1.6), face('me', 'right'),
          say('thuha', 'Detective, can I write about you and Muop in my newspaper?', 'Thám tử ơi, chị viết về em và Mướp trên báo của chị được không?', { mood: 'happy' }),
          say('me', 'Yes, of course!', 'Dạ, được ạ!', { mood: 'happy', below: true }),
          cam({ x: 10.8, y: 3.9, w: 13 }, 2),
          nar('Chiếc vòng đã trở về với bà, Mướp được tha lỗi. Nhưng còn hai câu hỏi chưa có lời đáp: ai đã gấp con hạc giấy, và công ty kia định làm gì với phố Bạch Đằng?', 'Grandma has her bracelet again. But there are two questions. Whose paper crane is it? And what does the company want in Bach Dang Street?'),
          wait(0.4),
        ],
      },
      // 12. The English corner: six words and four words of place.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'soft'], card({ kind: 'head', title: 'English corner', sub: 'Words from this case', who: TEACHER, stay: true }), ['sfx', 'star'],
          nar('Góc tiếng Anh! Hôm nay chúng mình gặp những từ nào nhỉ?', 'English corner! What are the words of this case?'),
          ...WORDS.flatMap((id, i) => [
            card({ kind: 'word', id, ex: V[id].ex, exVi: V[id].exVi, n: i + 1, of: WORDS.length, who: TEACHER, stay: true }), wait(0.4),
            nar(cap(V[id].vi) + ', tiếng Anh là:', '', { quiet: true }),
            line(V[id].en, '', ENGLISH), wait(1.1),              // time to say it after the voice
            line(V[id].ex, V[id].exVi, ENGLISH), wait(1),
          ]),
          places(0),
          nar('Và bốn từ cho biết một vật ở đâu.', 'And four words tell us where a thing is.'),
          ...PLACES.flatMap((r, i) => [places(i + 1), nar(cap(r.vi) + ', tiếng Anh là:', '', { quiet: true }), line(r.word, '', ENGLISH), wait(0.7), line(r.ex, '', ENGLISH), wait(0.7)]),
          wait(0.8),
        ],
      },
      // 13. Next time.
      {
        room: null, via: 'wipe', out: 1.2,
        steps: [
          ['music', 'tense'], card({ kind: 'next', tag: 'Next episode', title: 'The Girl in the Red Cap', hot: ['red', 'cap'], sub: 'Cô gái đội mũ đỏ', stay: true }),
          nar('Tập sau: thứ Bảy ở khu vui chơi, một cô gái tóc dài đội mũ đỏ lấy mất con gấu bông giải nhất. Có tới ba người tóc dài. Ai mới thật sự là cô gái ấy?', 'Next time: Saturday at the fair. A girl in a red cap takes the big teddy bear. Three people have long hair. Who is the girl?'),
          wait(2.2),
        ],
      },
    ],
  };
})();
