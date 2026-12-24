// Episode 4 of the film: "Cầu thang tối trong kho" (The Dark Stairs), told from the case cases/recipe.
// As in the other episodes every voice speaks Vietnamese and the words on the picture are English
// (speak: 'vi'); what the people say is what they say in the game (cases/recipe/story.js). The English keeps
// to Unit 4: the present simple and continuous, places in town, directions (go along, turn left, on your left,
// between, opposite, behind) and comparatives (older, bigger, quieter, more famous than). No past tense.
// The steps are explained at the top of phim/may-quay.js.
// Rooms are 20 x 9 tiles. Dining room: Mr. Tu's table at (4, 5.9), Mr. Long's table at (9, 4.4), the table by
// the window at (3.6, 2.4), the counter at (16.4, 1.9), the street map on the wall at (13, 0.55). Kitchen: the
// storeroom door at (4, 0), its padlock at (5.4, 0.6), the delivery list at (7.2, 0.55), the kitchen table at
// (9.6, 5), the back door at (19, 5). Storeroom: the stairs come down from the door, x 3.5 to 5.5, y 1 to 4.3;
// the bulb at (6, 0.5), the rug on the top step at (4.5, 1.55), the note at (5.75, 1.95), the crane at (3.9, 3),
// the book box at (16.4, 1.6). Back lane: the bookshop's back door at (15.6, 0.55), the green box at (17.7, 1.9).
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
  const V = TT.cases.recipe.vocab;
  const TEACHER = 'lan';                                // whose face stands beside the words of the English corner

  // The words that show the way, each with a small picture: a grey street and a red arrow.
  const pic = inner => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 84">' + inner + '</svg>';
  const road = d => '<path d="' + d + '" fill="none" stroke="#9aa0a8" stroke-width="26" stroke-linejoin="round"/>';
  const arrow = (d, tip) => '<path d="' + d + '" fill="none" stroke="#e9382f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="' + tip + '" fill="#e9382f"/>';
  const WAYS = [
    { word: 'go along', vi: 'đi dọc theo', ex: V.go_along.ex, pic: pic(road('M70 50 H240') + arrow('M84 50 H214', 'M232 50 L210 38 V62 Z')) },
    { word: 'turn left', vi: 'rẽ trái', ex: V.turn_left.ex, pic: pic(road('M70 62 H190 V0') + arrow('M84 62 H190 V28', 'M190 8 L178 30 H202 Z')) },
    { word: 'turn right', vi: 'rẽ phải', ex: V.turn_right.ex, pic: pic(road('M70 22 H190 V84') + arrow('M84 22 H190 V56', 'M190 76 L178 54 H202 Z')) },
  ];
  const ways = on => card({ kind: 'ladder', title: 'Which way?', rows: WAYS, on, who: TEACHER, still: on > 0 });
  const WORDS = ['restaurant', 'chef', 'recipe', 'stairs', 'light_bulb', 'bookshop'];
  // The way of the note on the street map: out of Tu's Kitchen, left along Bach Dang Street, left into
  // Nguyen Du Street, and the bookshop on the left.
  const ROUTE = 'M201 151 V163 H267 V79 H259 M263 73 L253 79 L263 85';

  // The storeroom before anybody is hurt: the red book on its box, the rug next to the door.
  const BEFORE = () => ({
    book: { prop: 'recipe_redbook', x: 16.4, y: 1.55, w: 0.5, h: 0.3, lift: 0.6 },
    rug: { prop: 'recipe_flatrug', x: 6.3, y: 1.45, w: 1.2, h: 0.45 },
  });

  TT.films['tap-04'] = {
    id: 'tap-04', case: 'recipe', hero: 'girl', heroName: HERO, speak: 'vi',
    title: 'Cầu thang tối trong kho', titleEn: 'The Dark Stairs',
    // The episode as five short upright films (see shorts in phim/may-quay.js).
    shorts: [
      { from: 1, hook: 'Ai làm|*cầu thang tối om?*', name: 'Bác đầu bếp ngã ở cầu thang tối om!', face: ['lan', 'worried'], cover: 52 },
      { from: 4, hook: 'Bóng đèn|*bị vặn lỏng?!*', name: 'Bóng đèn lỏng và ổ khoá có vết xước', face: ['long', 'neutral'], cover: 48 },
      { from: 6, hook: 'Ai đang|*nói dối?*', name: 'Ba nghi phạm, ai đang nói dối?', face: ['phong', 'surprised'], cover: 12 },
      { from: 9, hook: 'Giải mã|*mảnh giấy chỉ đường*', name: 'Mật mã chỉ đường tới chiếc thùng xanh', face: ['girl', 'surprised'], cover: 51 },
      { from: 13, hook: 'Học *chỉ đường*|bằng tiếng Anh', name: '6 từ mới và cách chỉ đường bằng tiếng Anh', face: ['lan', 'happy'], cover: 12 },
    ],
    scenes: [
      // 1. Before the title: somebody in the storeroom, and Mr. Tu on the dark stairs (the game's opening film).
      {
        room: 'rc_store', look: 'film', in: 0, light: 0.15, when: ['Saturday, 11:05 am', 'Thứ Bảy, 11 giờ 05 sáng'], whenFrom: 3.1, cam: { x: 15.6, y: 2.2, w: 7.4 },
        hide: ['rc_rug', 'rc_paper', 'rc_crane'],
        cast: { culprit: { x: 4.5, y: 1.0, dir: 'down', hidden: true }, tu: { x: 4.5, y: 1.0, dir: 'down', hidden: true } },
        items: BEFORE(),
        steps: [
          ['music', 'tense'], ['sfx', 'chapter'],
          card({ kind: 'hook', text: 'Who makes the stairs dark?', hot: ['stairs', 'dark'] }),
          cam({ x: 10, y: 3.4, w: 16 }, 3.4), wait(3.1), card(null),
          ['sfx', 'click'],
          line('Click… click… A thin wire opens the storeroom door.', 'Cạch… cạch… Có người mở cửa kho bằng một sợi dây thép nhỏ.'),
          ['sfx', 'creak'], ['show', 'culprit'], ['sfx', 'tense'],
          both(walk('culprit', [[4.5, 3.2], [15.6, 2.4]], 4.5), cam({ x: 12, y: 3, w: 12 }, 2.6)),
          ['take', 'culprit', 'book'],
          line('The red recipe book!', 'Cuốn sổ công thức màu đỏ!'),
          both(walk('culprit', [[4.5, 3.2], [5.4, 1.4]], 4.5), cam({ x: 6, y: 2.5, w: 9.6 }, 2.8)),
          both(['light', 0.6], line('Then the light bulb… Now the stairs are dark.', 'Rồi tới bóng đèn… Giờ cầu thang tối om.')),
          ['put', 'rug', 4.5, 1.6], ['swap', 'rug', 'recipe_steprug'],
          line('And the rug… on the edge of the top step.', 'Còn tấm thảm… giờ nó nằm ngay mép bậc trên cùng.'),
          walk('culprit', [[4.5, 0.6]], 2), ['hide', 'culprit'], ['sfx', 'creak'], wait(0.3),
          ['show', 'tu'],
          both(walk('tu', [[4.5, 1.5]], 1.4), line('Half past eleven. Mr. Tu, the chef, comes down. No light!', 'Mười một rưỡi. Bác đầu bếp Tư đi xuống kho. Đèn không sáng!')),
          ['sfx', 'click'],
          both(['wobble', 'rug'], walk('tu', [[4.8, 4.4]], 6), ['shake', 0.6]), ['sfx', 'thud'],
          line('Boom! Mr. Tu falls down the stairs.', 'Rầm! Bác Tư ngã xuống chân cầu thang.'),
          wait(0.5),
        ],
      },
      // 2. The title.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'march'], ['sfx', 'chapter'],
          card({ kind: 'title', over: 'THÁM TỬ TIẾNG ANH', ep: 'Season 1 · Episode 4', title: 'The Dark Stairs', hot: ['dark'], sub: 'Cầu thang tối trong kho',
            who: 'me', pic: 'rc_bulb', other: ['lan', 'worried'], stay: true }),
          wait(4.8),
        ],
      },
      // 3. The dining room of Tu's Kitchen: Mr. Tu with his leg in a cast, and the book that is gone.
      {
        room: 'rc_dining', via: 'wipe', cam: { x: 8.4, y: 5.4, w: 14 },
        cast: {
          tu: { x: 5.6, y: 6.6, dir: 'right' }, long: { x: 10.6, y: 4.6, dir: 'left' }, oanh: { x: 15.6, y: 3.6, dir: 'up' },
          vy: { x: 2.1, y: 2.7, dir: 'right' }, greysuit: { x: 5.2, y: 2.7, dir: 'left' },
          me: { x: 10, y: 8.6, dir: 'up' }, lan: { x: 11, y: 8.7, dir: 'up' }, phong: { x: 9, y: 8.8, dir: 'up' },
        },
        steps: [
          ['music', 'calm'],
          both(walk('me', [[8.8, 7.3], [7.5, 6.9]]), walk('lan', [[9.9, 7.7], [8.9, 7.7]]), walk('phong', [[8, 8.1], [7.1, 8]]), cam(['tu', 'me', 10.5], 3.4),
            nar('Trưa thứ Bảy, Lan mang bánh mì tới nhà hàng Bếp nhà Tư trên phố Bạch Đằng. ' + HERO + ' và Phong đi cùng.', 'It is Saturday. Lan brings bread to Tu’s Kitchen in Bach Dang Street. ' + HERO + ' and Phong come too.')),
          face('me', 'left'), face('lan', 'left'), face('phong', 'up-left'),
          say('lan', 'This is Tu’s Kitchen. It is my favourite restaurant!', 'Đây là Bếp nhà Tư, nhà hàng tớ thích nhất!', { mood: 'happy' }),
          ['emote', 'phong', '!'],
          say('phong', 'Mr. Tu! Your leg!', 'Bác Tư! Chân bác!', { mood: 'surprised', below: true }),
          say('tu', 'Ha! Don’t worry, kids. My leg is in a cast, but my mouth is OK!', 'Ha! Đừng lo, các cháu. Chân bác bó bột, chứ miệng bác có bó bột đâu!', { mood: 'happy' }),
          say('tu', 'Today there is no light on the stairs. My foot is on the rug, the rug moves, and… boom!', 'Hôm nay cầu thang kho không có đèn. Chân bác giẫm lên tấm thảm, thảm trượt, và… rầm!'),
          say('tu', 'But I have a bigger problem. My recipe book is not in the storeroom!', 'Nhưng bác có chuyện còn lớn hơn. Cuốn sổ công thức của bác không còn trong kho nữa!', { mood: 'worried' }),
          say('tu', 'It is my grandmother’s red book. The recipe for our noodle soup is in it.', 'Đó là cuốn sổ màu đỏ của bà bác. Công thức món bún cá của nhà bác nằm trong đó.'),
          say('tu', 'And a big company wants to buy my restaurant: Quach Phat.', 'Còn nữa, một công ty lớn đang muốn mua nhà hàng của bác: Quách Phát.'),
          ['emote', 'lan', '!'],
          say('lan', 'Quach Phat? They want our bakery too!', 'Quách Phát ạ? Họ cũng muốn mua tiệm bánh nhà cháu!', { mood: 'surprised' }),
          say('tu', 'I say no. This restaurant is older than me!', 'Bác nói không. Nhà hàng này còn già hơn cả bác!'),
          // the first guess
          card({ kind: 'quiz', tag: 'DO YOU REMEMBER?', q: 'What is in Mr. Tu’s red book?', count: 6, ok: 1,
            opts: [{ t: 'photos of his grandmother' }, { t: 'the recipe for his soup' }, { t: 'the money of the restaurant' }] }),
          nar('Bạn còn nhớ không? Trong cuốn sổ đỏ của bác Tư có gì?', '', { quiet: true }), wait(3.8),
          ['sfx', 'ok'], wait(1.5), card(null),
          say('phong', 'A case! This time, I want to find the thief first!', 'Có vụ án! Lần này tớ muốn tìm ra kẻ gian trước!', { mood: 'happy', below: true }),
          both(walk('me', [[12, 6.2], [18.6, 4.1]], 3.4), walk('phong', [[11, 6.8], [18.6, 4.4]], 3.6), walk('lan', [[12.6, 7], [17.4, 4.6]], 3.2), cam({ x: 11, y: 5, w: 15 }, 2.4)),
        ],
      },
      // 4. The storeroom in the dark: the loose bulb, the rug on the edge of the top step, the empty box.
      {
        room: 'rc_store', via: 'wipe', light: 0.46, cam: { x: 5.6, y: 2.6, w: 9.6 }, hide: ['rc_paper', 'rc_crane'],
        cast: { me: { x: 7, y: 2.4, dir: 'up-left' }, lan: { x: 2.9, y: 2.7, dir: 'up-right' }, phong: { x: 5.3, y: 4.3, dir: 'up' } },
        steps: [
          ['music', 'tense'],
          nar('Nhà kho ở dưới nhà bếp. Cầu thang tối om, Lan phải bật đèn pin điện thoại soi lên bóng đèn.', 'The storeroom is under the kitchen. The stairs are dark. They look at the light bulb.'),
          ['emote', 'me', '!'],
          say('me', 'Look at the light bulb. It is not broken.', 'Nhìn bóng đèn này. Nó không vỡ.', { below: true }),
          say('lan', 'It is loose! Somebody turns it.', 'Nó bị lỏng! Có người vặn nó ra.', { mood: 'surprised', below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'rc_bulb' }), wait(3.9), card(null),
          face('me', 'left'), cam({ x: 4.8, y: 2.6, w: 8.6 }, 1.8),
          say('lan', 'Mr. Tu says the rug is always next to the door. Now it is on the edge of the top step.', 'Bác Tư nói tấm thảm lúc nào cũng nằm cạnh cửa. Giờ nó lại nằm ở mép bậc trên cùng.', { below: true }),
          say('phong', 'In the dark, your foot is on the rug, and whoosh! Down the stairs!', 'Trong bóng tối, chân giẫm lên thảm thế là vèo! Lăn xuống cầu thang!', { below: true }),
          ['emote', 'me', '!'],
          say('me', 'This is not an accident!', 'Đây không phải là tai nạn!', { below: true }),
          cam({ x: 14.6, y: 2.6, w: 9.6 }, 2.4),
          nar('Ở góc kho, chiếc hộp gỗ đựng cuốn sổ trống trơn. Ai đã mở được cửa kho?', 'The recipe box is empty. Who can open the storeroom door?'),
          wait(0.3),
        ],
      },
      // 5. The kitchen: the lock with small lines, Bao and his key, and a man in a black cap.
      {
        room: 'rc_kitchen', via: 'wipe', cam: { x: 5.4, y: 2.4, w: 9.4 },
        cast: {
          long: { x: 6.5, y: 2, dir: 'up-left' }, bao: { x: 12.2, y: 5, dir: 'left' }, khang: { x: 16.8, y: 5.8, dir: 'down' },
          me: { x: 4.3, y: 2.9, dir: 'up-right' }, lan: { x: 2.9, y: 3.5, dir: 'up-right' }, phong: { x: 5.6, y: 3.9, dir: 'up' },
        },
        steps: [
          ['music', 'calm'],
          nar('Bác Long, bác bảo vệ của trường, cũng đang ăn trưa ở đây. Bác cúi sát nhìn ổ khoá cửa kho.', 'Mr. Long from school is here too. He looks at the lock of the storeroom door.'),
          say('long', 'Look at these small lines on the lock. They are new. Somebody opens it with a thin wire.', 'Nhìn mấy vết xước nhỏ trên ổ khoá này. Vết còn mới. Có người mở nó bằng một sợi dây thép nhỏ.', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'rc_lock' }), wait(3.9), card(null),
          face('long', 'down'),
          say('long', 'I know this trick from my old job. But that is a long story.', 'Bác biết mánh này từ hồi còn làm việc cũ. Nhưng chuyện đó dài lắm.'),
          ['emote', 'phong', '?'],
          // Bao at the kitchen table
          both(walk('me', [[7, 3.6], [7, 6.7], [11.2, 6.8]], 3.8), walk('phong', [[8.2, 3.6], [14.2, 3.8], [14.2, 6.3]], 4), cam({ x: 12.4, y: 5.1, w: 11.2 }, 3.2)),
          face('me', 'up-right'), face('phong', 'up-left'), face('bao', 'down'),
          say('bao', 'I’m Bao, the waiter. I have the second key. Here it is, on my belt.', 'Anh là Bảo, phục vụ bàn. Anh giữ chiếc chìa khoá thứ hai, đeo ở thắt lưng đây.', { mood: 'happy' }),
          ['emote', 'phong', '!'],
          say('phong', 'Aha! He has a key! Bao is the thief!', 'A ha! Anh ấy có chìa khoá! Anh Bảo là kẻ trộm!', { mood: 'happy', below: true }),
          say('bao', 'No! From eleven, I’m in the dining room all the time!', 'Không! Từ mười một giờ anh ở ngoài phòng ăn suốt!', { mood: 'worried' }),
          say('me', 'Bao has a key, Phong. A person with a key doesn’t need a wire.', 'Anh Bảo có chìa khoá mà, Phong. Có chìa khoá thì cần gì dây thép.', { below: true }),
          // the man next to the back door
          both(walk('me', [[13.1, 7.3]], 2.2), cam({ x: 15, y: 5.2, w: 10.6 }, 2.6),
            nar('Cạnh cửa sau có một người đàn ông đội mũ lưỡi trai đen, như đang tìm thứ gì đó.', 'There is a man in a black cap next to the back door. He is looking for something.')),
          face('me', 'up-right'),
          say('me', 'Excuse me. Who are you?', 'Xin lỗi. Anh là ai ạ?', { below: true }),
          face('khang', 'down-left'),
          say('khang', 'I’m Khang, the vegetable man. I bring vegetables here every Saturday. Now go and play, kids.', 'Tôi là Khang, người giao rau. Thứ Bảy nào tôi cũng mang rau tới đây. Giờ thì đi chơi đi, mấy đứa.'),
          wait(0.2),
        ],
      },
      // 6. The dining room: Mrs. Oanh and her green notebook; what Mr. Long sees from his table.
      {
        room: 'rc_dining', via: 'wipe', cam: { x: 14.2, y: 4.2, w: 9.6 },
        cast: {
          oanh: { x: 15.6, y: 3.6, dir: 'down-left' }, long: { x: 10.6, y: 4.6, dir: 'right' }, tu: { x: 5.6, y: 6.6, dir: 'right' },
          vy: { x: 2.1, y: 2.7, dir: 'right' }, greysuit: { x: 5.2, y: 2.7, dir: 'left' },
          me: { x: 13.8, y: 4.9, dir: 'up-right' }, phong: { x: 12.6, y: 5.7, dir: 'up-right' }, lan: { x: 15.3, y: 5.9, dir: 'up' },
        },
        steps: [
          nar('Ở quầy là cô Oanh, chủ quán bún bên kia đường.', 'Mrs. Oanh is at the counter. Her noodle shop is opposite this restaurant.'),
          say('oanh', 'My shop is bigger and newer. But his soup is more famous than my soup. Why?', 'Quán của cô to hơn, mới hơn. Thế mà bún của ông ấy lại nổi tiếng hơn bún của cô. Tại sao chứ?', { mood: 'worried' }),
          ['emote', 'phong', '!'],
          say('phong', 'Psst, detective! She wants his recipe! It is her!', 'Suỵt, thám tử! Cô ấy muốn có công thức của bác Tư! Chính là cô ấy!', { below: true }),
          say('oanh', 'I can hear you, young man. Here. Read my notebook!', 'Cô nghe thấy đấy, chàng trai trẻ. Đây. Đọc sổ của cô đi!'),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'rc_oanh', mark: [4] }),
          nar('Cuốn sổ của cô Oanh toàn là câu hỏi về món bún của bác Tư.', 'Mrs. Oanh’s notebook is full of questions about Mr. Tu’s soup.'),
          wait(0.6), card(null),
          say('me', 'A person with the recipe book doesn’t have these questions.', 'Ai có cuốn sổ công thức trong tay thì đâu còn phải hỏi những câu này.'),
          // Mr. Long at his table
          both(walk('me', [[12.4, 5.2]], 2.4), cam(['long', 'me', 9.4], 2)), face('me', 'left'), face('phong', 'left'),
          say('long', 'Bao and Mrs. Oanh are here all the time. And from eleven, Tu sits with me.', 'Cậu Bảo và cô Oanh ở ngoài này suốt. Còn từ mười một giờ, ông Tư ngồi với bác.'),
          ['emote', 'me', '!'],
          say('me', 'So nobody watches the kitchen then. Only the vegetable man is there!', 'Vậy là lúc đó không ai trông bếp. Chỉ có người giao rau ở trong đó!', { mood: 'surprised', below: true }),
          both(walk('me', [[15, 4.6], [18.6, 4.1]], 3.6), walk('phong', [[15, 5.2], [18.6, 4.5]], 3.8), cam({ x: 13.6, y: 4.4, w: 12 }, 2)),
        ],
      },
      // 7. The kitchen again: the delivery list, and a man who is not there now.
      {
        room: 'rc_kitchen', via: 'wipe', cam: { x: 8.6, y: 3.2, w: 12.5 },
        cast: { bao: { x: 12.2, y: 5, dir: 'left' }, me: { x: 1.2, y: 4, dir: 'right' }, phong: { x: 0.6, y: 4.5, dir: 'right' } },
        steps: [
          ['music', 'tense'],
          both(walk('me', [[5.6, 3.6], [7.3, 2]], 3), walk('phong', [[5, 4.2], [8.9, 2.9]], 3.2), cam({ x: 8.4, y: 2.8, w: 10.5 }, 2.8),
            nar('Trong bếp chỉ còn anh Bảo. Người giao rau đội mũ đen đã đi đâu mất.', 'Only Bao is in the kitchen now. The vegetable man is not there.')),
          face('me', 'down-right'), face('phong', 'right'),
          face('me', 'up'),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'rc_days', mark: [4] }),
          nar('Lịch giao hàng trên tường ghi: bác Ba giao rau vào thứ Hai và thứ Năm. Thứ Bảy không ai giao gì cả.', 'This is the delivery list. Mr. Ba brings vegetables on Monday and Thursday. Nobody brings anything on Saturday.'),
          wait(0.8), card(null),
          card({ kind: 'quiz', tag: 'CAN YOU GUESS?', q: 'Who is not telling the truth?', count: 7, ok: 2,
            opts: [{ t: 'Bao', who: 'bao' }, { t: 'Mrs. Oanh', who: 'oanh' }, { t: 'Khang', who: 'khang' }] }),
          nar('Bạn đoán thử xem: ai đang nói dối?', '', { quiet: true }), wait(4.2),
          ['sfx', 'ok'], wait(1.5), card(null),
          ['emote', 'me', '!'], face('me', 'down-right'),
          say('me', 'Khang says “every Saturday”. But nobody brings vegetables on Saturday!', 'Anh Khang nói “thứ Bảy nào cũng giao”. Nhưng thứ Bảy đâu có ai giao rau!'),
          say('phong', 'So it is him! Let’s catch him!', 'Vậy là hắn! Đi bắt hắn thôi!', { mood: 'happy' }),
          say('me', 'Wait, Phong. A lie is not proof. Let’s look at the stairs again.', 'Khoan đã, Phong. Nói dối chưa phải là bằng chứng. Mình xem lại cầu thang đã.'),
        ],
      },
      // 8. The storeroom with the light on: the note of directions, and the third paper crane.
      {
        room: 'rc_store', via: 'wipe', light: 0.46, cam: { x: 5.6, y: 2.5, w: 9.4 },
        cast: { me: { x: 7, y: 2.4, dir: 'up-left' }, lan: { x: 2.8, y: 2.4, dir: 'right' }, phong: { x: 5.4, y: 4.5, dir: 'up' } },
        steps: [
          ['sfx', 'click'],
          both(['light', 0], nar(HERO + ' kiễng chân, vặn chặt bóng đèn. Tách! Cầu thang sáng trưng.', HERO + ' turns the light bulb. Click! Now the stairs are brighter.')),
          ['emote', 'lan', '!'],
          say('lan', 'Look! There is a note next to the rug. And something white on the third step!', 'Nhìn kìa! Có một mảnh giấy cạnh tấm thảm. Còn trên bậc thứ ba có cái gì trắng trắng!', { mood: 'surprised', below: true }),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'rc_note', mark: [6] }),
          say('me', 'It is a note with directions. “Go out of the door. Turn left…”', 'Đây là một mảnh giấy chỉ đường. “Ra khỏi cửa. Rẽ trái…”'),
          nar('Mặt sau tờ giấy in sẵn một dòng chữ: Green Field Vegetables, phiếu giao rau.', 'Look at the back of the note: GREEN FIELD VEGETABLES.'),
          wait(0.5), card(null),
          say('phong', 'Vegetables! The vegetable man!', 'Rau! Người giao rau!', { mood: 'surprised', below: true }),
          say('me', 'He moves the rug, and the note falls out of his pocket!', 'Hắn kéo tấm thảm, và tờ giấy rơi ra khỏi túi!', { below: true }),
          // the third step
          both(walk('me', [[6.2, 3.5]], 2.2), cam({ x: 4.6, y: 3.1, w: 8.2 }, 2.2)), face('me', 'left'), face('lan', 'down-right'),
          say('me', 'A paper crane! There is a word on it: OLD.', 'Một con hạc giấy! Trên đó có một chữ: OLD.', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'rc_crane' }), wait(3.9), card(null),
          say('lan', 'SAVE… THE… OLD. Save the old… what?', 'SAVE… THE… OLD. Cứu những… cái gì cũ?', { below: true }),
        ],
      },
      // 9. The street map on the wall: the note is a code.
      {
        room: 'rc_dining', via: 'wipe', cam: { x: 13, y: 2.8, w: 9.4 },
        cast: {
          me: { x: 13, y: 2.3, dir: 'up' }, phong: { x: 11.5, y: 2.8, dir: 'up-right' }, lan: { x: 14.2, y: 3.4, dir: 'up-left' },
          oanh: { x: 16.6, y: 3.5, dir: 'up' }, long: { x: 10.6, y: 4.6, dir: 'left' },
        },
        steps: [
          ['music', 'calm'],
          nar(HERO + ' đặt mảnh giấy cạnh tấm bản đồ phố trên tường phòng ăn. Mảnh giấy chỉ có đường đi, không có tên nơi nào. Một mật mã!', HERO + ' looks at the street map on the wall. The note has directions, but no names. It is a code!'),
          card({ kind: 'pic', id: 'rc_map' }),
          say('phong', 'Easy! We start at the red star. Turn left… this way, to Lan’s bakery!', 'Dễ ợt! Bắt đầu từ ngôi sao đỏ. Rẽ trái… lối này, về phía tiệm bánh nhà Lan!', { mood: 'happy' }),
          say('lan', 'Phong! You are looking at the map, not at the street!', 'Phong! Cậu đang nhìn theo tấm bản đồ, chứ không phải theo hướng mình đi ngoài phố!'),
          ['sfx', 'star'], card({ kind: 'pic', id: 'rc_map', route: ROUTE, still: true }),
          nar('Ra khỏi cửa, rẽ trái. Đi dọc phố Bạch Đằng. Rẽ trái vào phố Nguyễn Du. Nơi cần tìm ở bên tay trái, giữa bưu điện và quán cà phê.', 'Turn left. Go along Bach Dang Street. Turn left into Nguyen Du Street. It is on your left, between the post office and the café.'),
          say('me', 'It is the bookshop! “Go behind it. Look in the green box. 2 pm.”', 'Là hiệu sách! “Đi ra phía sau. Tìm trong cái thùng xanh. 2 giờ chiều.”', { mood: 'happy' }),
          wait(0.4), card(null),
          ['emote', 'lan', '!'],
          say('lan', 'It is almost two o’clock! The back lane is shorter. Run!', 'Gần hai giờ rồi! Đi lối hẻm sau thì ngắn hơn. Chạy thôi!', { mood: 'surprised' }),
          both(walk('me', [[14, 4.4], [18.6, 4.1]], 4), walk('phong', [[13, 4.6], [18.6, 4.4]], 4.4), walk('lan', [[15, 4.6], [18.2, 4.7]], 3.8), cam({ x: 13.6, y: 3.8, w: 12 }, 1.8)),
        ],
      },
      // 10. The back lane at two o'clock: the green box, a man who runs, and a card on the ground.
      {
        room: 'rc_lane', via: 'wipe', cam: { x: 12, y: 4, w: 14 },
        cast: {
          culprit: { x: 19.4, y: 6.6, dir: 'left', hidden: true },
          me: { x: 4.6, y: 5, dir: 'right' }, phong: { x: 3.4, y: 5.4, dir: 'right' }, lan: { x: 2.4, y: 4.8, dir: 'right' },
        },
        steps: [
          ['music', 'tense'],
          both(walk('me', [[12.6, 4.9]], 3.8), walk('phong', [[11.4, 5.5]], 3.8), walk('lan', [[10.4, 4.7]], 3.6), cam({ x: 15, y: 3.6, w: 11.5 }, 2.8),
            nar('Cuối con hẻm, ngay sau hiệu sách, có một cái thùng nhựa màu xanh lá.', 'There is a green box behind the bookshop.')),
          ['show', 'culprit'], ['sfx', 'tense'],
          both(walk('culprit', [[18.6, 4.4], [17.7, 3]], 2.6),
            nar('Đúng hai giờ, một người đội mũ đen rẽ vào hẻm và cúi xuống nhấc cái thùng.', 'At two o’clock, a man in a black cap comes. He wants the green box.')),
          face('culprit', 'up'), ['emote', 'me', '!'],
          say('me', 'Stop! That box is not yours!', 'Dừng lại! Cái thùng đó không phải của anh!', { mood: 'surprised' }),
          ['emote', 'culprit', '!'], face('culprit', 'left'),
          both(walk('culprit', [[18.7, 4.8], [19.7, 7.6]], 6.5), walk('phong', [[17.6, 5.2], [19.7, 7.4]], 5.6),
            nar('Hắn giật mình, buông cái thùng rồi bỏ chạy. Phong lao theo như một mũi tên.', 'The man runs away. Phong runs after him!')),
          ['hide', 'culprit'], ['hide', 'phong'],
          both(walk('me', [[16.5, 3.1]], 3), walk('lan', [[15.3, 3.6]], 3), cam({ x: 16.4, y: 3, w: 9.4 }, 2)), face('me', 'up-right'), face('lan', 'up-right'),
          say('lan', 'Mr. Tu’s recipe book! It is here!', 'Cuốn sổ công thức của bác Tư! Nó đây rồi!', { mood: 'happy', below: true }),
          ['show', 'phong'], both(walk('phong', [[18.4, 5.2], [17, 4.4]], 3), face('me', 'down-right')), face('phong', 'up-left'),
          say('phong', 'Huff… huff… He is faster than me! But look. He drops this card.', 'Hộc… hộc… Hắn chạy nhanh hơn tớ! Nhưng nhìn này. Hắn đánh rơi tấm thiếp này.', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'rc_card' }), wait(3.9), card(null),
          ['emote', 'me', '!'],
          say('me', 'Khang! So the man in the black cap is Khang, the vegetable man!', 'Khang! Vậy kẻ đội mũ đen chính là Khang, anh giao rau!', { mood: 'surprised' }),
          say('lan', 'Quach Phat… the company that wants Mr. Tu’s restaurant!', 'Quách Phát… chính là công ty muốn mua nhà hàng của bác Tư!', { mood: 'worried' }),
        ],
      },
      // 11. What really happened at 11:05 (the opening film again, now with the man himself).
      {
        room: 'rc_store', look: 'memory', reveal: true, in: 0.6, out: 0.6, light: 0.15, when: ['This morning, 11:05 am', 'Sáng nay, 11 giờ 05'], cam: { x: 11, y: 3, w: 13.5 },
        hide: ['rc_rug', 'rc_paper', 'rc_crane'],
        cast: { culprit: { x: 4.5, y: 1.0, dir: 'down' } },
        items: BEFORE(),
        steps: [
          both(walk('culprit', [[4.5, 3.2], [15.6, 2.4]], 2.3),
            nar('Sáng nay, Khang giả làm người giao rau. Lúc bếp không có ai, hắn mở khoá kho bằng một sợi dây thép và lấy cuốn sổ đỏ.', 'This morning, Khang is “the vegetable man”. He opens the storeroom with a thin wire and takes the red book.')),
          ['take', 'culprit', 'book'],
          both(walk('culprit', [[4.5, 3.2], [5.4, 1.4]], 2.3), cam({ x: 6.4, y: 2.6, w: 10 }, 4),
            nar('Rồi hắn vặn lỏng bóng đèn và kéo tấm thảm ra mép bậc. Bác Tư mà ngã, lại mất công thức, nhà hàng sẽ phải đóng cửa.', 'Then he turns the light bulb and moves the rug. With no chef and no recipe, the restaurant can close.')),
          ['put', 'rug', 4.5, 1.6], ['swap', 'rug', 'recipe_steprug'], wait(0.8),
        ],
      },
      // 12. The case is closed; a quiet girl and a man in a grey suit; the questions left open.
      {
        room: 'rc_dining', cam: { x: 8.6, y: 6, w: 12.5 }, in: 0.5,
        cast: {
          tu: { x: 5.6, y: 6.6, dir: 'right' }, me: { x: 7.4, y: 6.9, dir: 'left' }, lan: { x: 8.7, y: 7.8, dir: 'left' }, phong: { x: 7, y: 8.1, dir: 'up-left' },
          long: { x: 9.8, y: 6.1, dir: 'left' }, oanh: { x: 11.4, y: 6.9, dir: 'left' }, bao: { x: 10.4, y: 8, dir: 'left' },
          vy: { x: 2.1, y: 2.7, dir: 'right' }, greysuit: { x: 5.2, y: 2.7, dir: 'left' },
        },
        items: { book: { prop: 'recipe_redbook', x: 7.4, y: 6.9, w: 0.5, h: 0.3, hidden: true } },
        steps: [
          ['music', 'march'],
          ['take', 'tu', 'book'], ['sfx', 'click'], ['emote', 'tu', '♥'],
          say('tu', 'My grandmother’s book! Thank you, kids!', 'Cuốn sổ của bà bác! Cảm ơn các cháu!', { mood: 'happy' }),
          say('long', 'I’m calling the police now. Be careful, detective.', 'Bác gọi công an ngay đây. Cẩn thận đấy, thám tử ạ.', { mood: 'worried' }),
          say('oanh', 'Tu, I’m sorry. I’m very nosy, but I’m not a thief.', 'Ông Tư, tôi xin lỗi. Tôi tò mò quá thật, nhưng tôi không phải kẻ trộm.', { mood: 'sad' }),
          say('tu', 'It’s OK, Oanh. Come and cook with me on Monday!', 'Không sao đâu, bà Oanh. Thứ Hai sang nấu với tôi nhé!', { mood: 'happy' }),
          face('me', 'down'),
          say('phong', 'We are a good team, detective. Right?', 'Bọn mình là một đội ăn ý, thám tử nhỉ?', { below: true }),
          say('me', 'Right, Phong!', 'Chuẩn luôn, Phong!', { mood: 'happy' }),
          ['sfx', 'chapter'], card({ kind: 'stamp', en: 'CASE CLOSED' }), wait(2.8), card(null),
          // the table next to the window
          ['music', 'tense'], cam({ x: 4.4, y: 3.4, w: 9.4 }, 2.4),
          nar('Ở bàn cạnh cửa sổ, một cô bé lặng lẽ gấp giấy. Người đàn ông mặc vest xám ngồi cùng cô bé đứng dậy, không nói một lời.', 'At the table next to the window, a quiet girl folds paper. The man in the grey suit goes out.'),
          cam({ x: 8.6, y: 6, w: 12.5 }, 2), face('me', 'right'),
          nar('Cuốn sổ đã trở về với bác Tư. Nhưng Khang đã chạy thoát, và con hạc thứ ba mang chữ OLD. Ai đang gấp những con hạc ấy?', 'Mr. Tu has his book again. But where is Khang now? And the third crane says OLD. Who makes these cranes?'),
          wait(0.4),
        ],
      },
      // 13. The English corner: six words and three ways to show the way.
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
          ways(0),
          nar('Và ba cách nói để chỉ đường.', 'And three ways to show the way.'),
          ...WAYS.flatMap((r, i) => [ways(i + 1), nar(cap(r.vi) + ', tiếng Anh là:', '', { quiet: true }), line(r.word, '', ENGLISH), wait(0.7), line(r.ex, '', ENGLISH), wait(0.7)]),
          wait(0.8),
        ],
      },
      // 14. Next time.
      {
        room: null, via: 'wipe', out: 1.2,
        steps: [
          ['music', 'tense'], card({ kind: 'next', tag: 'Next episode', title: 'The Stone in the Glass Case', hot: ['stone'], sub: 'Viên đá trong tủ kính', stay: true }),
          nar('Tập sau: lớp 6A và 6B đi tham quan bảo tàng. Viên đá quý trong tủ kính bị tráo bằng đá giả. Còn tấm ảnh chụp chiếc đồng hồ kia… có nói thật không?', 'Next time: a day at the museum. The green stone in the glass case is not the real stone! Somebody has a photo of a clock. But is the clock right?'),
          wait(2.2),
        ],
      },
    ],
  };
})();
