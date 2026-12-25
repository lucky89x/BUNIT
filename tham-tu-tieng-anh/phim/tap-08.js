// Episode 8 of the film, the last of Season 1: "Phiên họp ở Uỷ ban" (The Meeting at the Town Hall), told from
// the case cases/meeting. As in the other episodes every voice speaks Vietnamese and the words on the picture
// are English (speak: 'vi'); what the people say is what they say in the game (cases/meeting/story.js). The
// English is the review of Units 1 to 7: the present simple and continuous, always / never, comparatives
// (bigger, braver than), must / mustn't, should. No past tense.
// Only ten voices: Tuan, Thu Ha, Mr. Thanh, Mrs. Kim and Ms. Ngoc are there, and the narrator tells what they say.
// The steps are explained at the top of phim/may-quay.js.
// Rooms are 20 x 9 tiles. Detective's room: the board on the wall, x 5 to 15, with the card (6.2), Luc's words
// (8.4), the TV schedule (10.6) and the crane box (13.2); the door at (10, 8). Bach Dang Street: the
// detective's step at (3.5, 1.3), the bakery's price board at (5.4, 1.5) and its FOR SALE sign at (7.6, 0.7),
// the bookshop door at (11, 0), the tea shop's table at (15.4, 3.6), the bench at (14.6, 6.9), the way to the
// town hall at (19, 4). Bookshop: the paper shelf at (4.6, 1.6), the counter at (13.8, 3.4), the order book at
// (8, 6.6). Lobby: the reception desk at (4.4, 2.8), the visitor book at (6.9, 2.8), the clock at (11.8, 0.6),
// the bench at (17.6, 6.9), the records room door at (14, 0), the meeting room at (19, 4). Records room: the
// table with the plan at (9.4, 3.6). Meeting room: the long table, x 5.9 to 14.9, y 3.1 to 4.5.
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
  const C = TT.cases.meeting, V = C.vocab;
  const TEACHER = 'lan';                                // whose face stands beside the words of the English corner
  // Vy on a rainy morning: her long raincoat over everything, the pink bag on her back.
  const RAIN = Object.assign({}, C.people.vy.look, { shirt: '#d9b23c', pants: '#d9b23c' });

  // The sentences of the season, each with a small picture.
  const pic = inner => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 84">' + inner + '</svg>';
  const DAYS = [0, 1, 2, 3, 4, 5, 6].map(i => '<circle cx="' + (48 + i * 34) + '" cy="42" r="13" fill="' + (i === 6 ? '#e9382f' : '#c9d3e6') + '"/>').join('');
  const PEN = '<path d="M60 60 q20 -22 40 0 t40 0 t40 0" fill="none" stroke="#2f6fd6" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M186 58 L236 14 L250 28 L200 70 L182 74 Z" fill="#ffc83d" stroke="#8a5a00" stroke-width="4" stroke-linejoin="round"/>';
  const SIZES = '<rect x="64" y="10" width="78" height="66" rx="6" fill="#7aa7e0"/><rect x="182" y="42" width="48" height="34" rx="5" fill="#f0a35a"/>' +
    '<path d="M150 52 h22" stroke="#33228c" stroke-width="6" stroke-linecap="round"/>';
  const RULES = '<circle cx="104" cy="42" r="28" fill="#2fb8a0"/><path d="M90 43 l10 11 l19 -23" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="196" cy="42" r="25" fill="#fff" stroke="#e9382f" stroke-width="8"/><path d="M179 59 L213 25" stroke="#e9382f" stroke-width="8" stroke-linecap="round"/>';
  const SEASON = [
    { word: 'always', vi: 'luôn luôn', tell: 'Việc lặp đi lặp lại, ta dùng thì hiện tại đơn:', ex: 'She always comes on Sunday mornings.', pic: pic(DAYS) },
    { word: 'is …ing', vi: 'đang làm gì', tell: 'Việc đang diễn ra, ta dùng is và động từ thêm ing:', ex: 'Vy is folding a paper crane.', pic: pic(PEN) },
    { word: 'bigger', vi: 'to hơn', tell: 'So sánh hai thứ, ta thêm er và than:', ex: 'A shopping centre is bigger than the old shops.', pic: pic(SIZES) },
    { word: 'mustn’t', vi: 'không được', tell: 'Điều bị cấm, ta dùng mustn’t:', ex: 'You mustn’t shout in the meeting room.', pic: pic(RULES) },
  ];
  const season = on => card({ kind: 'ladder', title: 'Season 1: four sentences', rows: SEASON, on, who: TEACHER, still: on > 0 });
  const WORDS = ['meeting', 'town_hall', 'paper_crane', 'handwriting', 'proof', 'brave'];

  // The people of Bach Dang Street on the morning of the meeting.
  const STREET = () => ({
    hanh: { x: 4.5, y: 2.9, dir: 'down-right' }, tuan: { x: 7.3, y: 2.9, dir: 'down' }, thuha: { x: 12.5, y: 3.6, dir: 'down-left' },
    nam: { x: 10, y: 5.7, dir: 'up-left' }, cokim: { x: 16.8, y: 3.2, dir: 'left' },
  });

  TT.films['tap-08'] = {
    id: 'tap-08', case: 'meeting', hero: 'girl', heroName: HERO, speak: 'vi',
    title: 'Phiên họp ở Uỷ ban', titleEn: 'The Meeting at the Town Hall',
    // The episode as seven short upright films (see shorts in phim/may-quay.js).
    shorts: [
      { from: 1, hook: 'Con hạc|*thứ bảy*', name: 'Con hạc giấy thứ bảy trên bậc cửa nhà thám tử', face: ['lan', 'surprised'], cover: 70 },
      { from: 4, hook: 'Bốn người|*bị nghi*', name: 'Bốn người bị nghi gấp hạc giấy, ai có bằng chứng?', face: ['phong', 'surprised'], cover: 15 },
      { from: 6, hook: 'Tấm ảnh|*lúc 4:47*', name: 'Tấm ảnh lúc 4:47 và loại giấy chỉ một tiệm bán', face: ['nam', 'surprised'], cover: 12 },
      { from: 8, hook: 'Bên trong|*con hạc*', name: 'Mở con hạc thứ bảy: bên trong là giấy của ai?', face: ['girl', 'surprised'], cover: 24 },
      { from: 10, hook: 'Ai gấp|*hạc giấy?*', name: 'Bạn đoán xem: ai gấp những con hạc giấy?', face: ['long', 'neutral'], cover: 30 },
      { from: 12, hook: 'Phiên họp|*lúc 4 giờ*', name: 'Phiên họp lúc 4 giờ: sự thật được đặt lên bàn', face: ['girl', 'happy'], cover: 75 },
      { from: 15, hook: 'Phố cũ|*được giữ lại!*', name: 'Phố Bạch Đằng được giữ lại, và một lá thư từ Tokyo', face: ['lan', 'happy'], cover: 101 },
      { from: 17, hook: 'Ôn *tiếng Anh*|cả Mùa 1', name: '6 từ mới và 4 mẫu câu tiếng Anh của cả Mùa 1', face: ['lan', 'happy'], cover: 12 },
    ],
    scenes: [
      // 1. Before the title: half past seven, a little rain, and somebody in a long raincoat (the game's opening film).
      {
        room: 'mt_street', look: 'film', in: 0, light: 0.42, when: ['Saturday, 7:30 a.m.', 'Thứ Bảy, 7 giờ 30 sáng'], whenFrom: 3.1, cam: { x: 4.6, y: 3.2, w: 8.6 },
        hide: ['mt_step'],
        cast: { culprit: { x: 0.8, y: 4.6, dir: 'right', hidden: true } },
        items: { crane: { prop: 'meeting_crane', x: 0.8, y: 4.6, w: 0.5, h: 0.4, hidden: true } },
        steps: [
          ['music', 'tense'], ['sfx', 'chapter'],
          card({ kind: 'hook', text: 'Who folds the paper cranes?', hot: ['paper', 'cranes'] }),
          cam({ x: 8, y: 3.4, w: 15 }, 3.4), wait(3.1), card(null),
          line('Saturday morning. It’s raining a little, and Bach Dang Street is very quiet.', 'Sáng thứ Bảy. Trời mưa lâm râm, phố Bạch Đằng còn rất vắng.'),
          ['sfx', 'steps'], ['show', 'culprit'], ['take', 'culprit', 'crane'], ['sfx', 'tense'],
          both(walk('culprit', [[6, 4.6], [10.8, 2.2]], 3.4), cam({ x: 9.6, y: 3, w: 11 }, 3)),
          face('culprit', 'up'),
          line('Someone in a long raincoat stops at the old bookshop. It’s closed.', 'Có ai đó mặc áo mưa dài dừng lại trước hiệu sách cũ. Hiệu sách còn đóng cửa.'),
          line('The figure writes something in a small book at the door.', 'Cái bóng viết gì đó vào một cuốn sổ nhỏ treo ở cửa.'),
          both(walk('culprit', [[7, 3.2], [3.6, 2.2]], 3.4), cam({ x: 5, y: 2.8, w: 9 }, 2.6)), face('culprit', 'up'),
          ['put', 'crane', 3.5, 1.3], ['sfx', 'click'],
          line('At the detective’s door, the figure puts down a paper crane…', 'Trước cửa nhà thám tử, cái bóng đặt xuống một con hạc giấy…'),
          walk('culprit', [[3.6, 4.6], [0.4, 4.6]], 4.2), ['hide', 'culprit'],
          wait(0.5),
        ],
      },
      // 2. The title.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'march'], ['sfx', 'chapter'],
          card({ kind: 'title', over: 'THÁM TỬ TIẾNG ANH', ep: 'Season 1 · Episode 8', title: 'The Meeting at the Town Hall', hot: ['meeting'], sub: 'Phiên họp ở Uỷ ban',
            who: 'me', pic: 'mt_cranes', other: ['lan', 'worried'], stay: true }),
          wait(4.8),
        ],
      },
      // 3. The detective's room at ten past eight: the newspaper, the seventh crane, and the board of the season.
      {
        room: 'mt_home', via: 'wipe', when: ['Saturday, 8:10 a.m.', 'Thứ Bảy, 8 giờ 10 sáng'], cam: { x: 10, y: 4.8, w: 12 }, hide: ['mt_pin_photos'],
        cast: { me: { x: 9.2, y: 5, dir: 'down' }, lan: { x: 10, y: 8.6, dir: 'up', hidden: true } },
        items: { crane: { prop: 'meeting_crane', x: 10, y: 8.6, w: 0.5, h: 0.4, hidden: true } },
        steps: [
          ['music', 'calm'], ['sfx', 'steps'], ['show', 'lan'],
          both(walk('lan', [[10.4, 7], [11, 5.5]], 3.2), face('me', 'down-right'),
            nar('Sáng thứ Bảy, ' + HERO + ' đang ăn sáng thì Lan chạy sang, tay cầm tờ Báo Phố Bạch Đằng.', 'Saturday morning. Lan runs to the detective’s house with the newspaper.')),
          face('lan', 'left'), face('me', 'right'),
          say('lan', 'Detective! Look at the newspaper! The town hall meeting is today, at four o’clock!', 'Thám tử! Cậu xem báo này! Hôm nay Uỷ ban họp, lúc bốn giờ!', { mood: 'surprised' }),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'mt_notice', mark: [1] }),
          nar('Chiều nay Uỷ ban phường quyết định: Công ty Quách Phát có được xây trung tâm thương mại trên phố Bạch Đằng hay không.', 'The question: can Quach Phat Company build a shopping centre on Bach Dang Street?'),
          wait(0.5), card(null),
          say('lan', 'And Mum and Dad are closing the bakery. There’s a sign on the door: FOR SALE.', 'Còn bố mẹ tớ thì đóng cửa tiệm bánh rồi. Trên cửa có tấm biển: BÁN TIỆM.', { mood: 'sad' }),
          ['take', 'lan', 'crane'], ['emote', 'lan', '!'],
          say('lan', 'And look. This is on your step this morning. A paper crane!', 'Mà cậu nhìn này. Sáng nay nó nằm trên bậc cửa nhà cậu. Một con hạc giấy!', { mood: 'surprised' }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'mt_crane7' }),
          say('me', 'There are words on it: “TODAY · 4 P.M. · TOWN HALL”.', 'Trên đó có chữ: “HÔM NAY · 4 GIỜ CHIỀU · UỶ BAN”.'),
          wait(0.6), card(null),
          say('lan', 'The seventh crane! And it knows about the meeting!', 'Con hạc thứ bảy! Mà nó còn biết cả chuyện cuộc họp!', { mood: 'surprised' }),
          // the investigation board: three cases, one man
          ['hide', 'crane'],
          both(walk('me', [[7.4, 3.3]], 3), walk('lan', [[12.4, 3.4]], 3), cam({ x: 9.6, y: 2.4, w: 10.4 }, 2.4)),
          face('me', 'up-right'), face('lan', 'up-left'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'mt_card' }),
          nar('Bảng điều tra của ' + HERO + ' có đủ các vụ án của mùa này. Vụ nhà hàng: kẻ đội mũ đen đánh rơi tấm danh thiếp. Khang, trợ lý, Công ty Quách Phát.', 'Tu’s Kitchen: the man in the black cap drops a business card. “Quach Phat Company. Khang, Assistant.”'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'mt_luc' }),
          nar('Vụ chợ Tết: Lực khai rằng Khang trả tiền để cậu ta gây chuyện ở các sạp hàng.', 'The Tet market. Luc says: “Khang pays me money. He says: make trouble for the shops that don’t want to go.”'),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'mt_tvdoc', wide: true, only: [3, 4], mark: [3] }),
          nar('Vụ rạp Sao Mai: Khang bảo hắn ở nhà xem bóng đá. Nhưng tối đó trận đấu hoãn vì mưa.', 'Sao Mai Cinema. Khang says: “I’m watching the football.” But the match is off because of the rain!'),
          wait(0.4), card(null),
          card({ kind: 'quiz', tag: 'DO YOU REMEMBER?', q: 'Who makes trouble for the old shops?', count: 6, ok: 1,
            opts: [{ t: 'Mrs. Oanh, from the noodle shop' }, { t: 'Khang, from Quach Phat' }, { t: 'Mr. Kien, from the cinema' }] }),
          nar('Bạn còn nhớ không? Ai gây chuyện ở các cửa hàng cũ?', '', { quiet: true }), wait(3.4),
          ['sfx', 'ok'], wait(1.5), card(null),
        ],
      },
      // 4. The seven cranes and the letter A; Phong's list; Mr. Long and the word of the day: proof.
      {
        room: 'mt_home', in: 0.3, when: ['10:00 a.m.', '10 giờ sáng'], whenFrom: 14, cam: { x: 12.4, y: 2.6, w: 9.4 }, hide: ['mt_pin_photos'],
        cast: {
          me: { x: 10.6, y: 3.3, dir: 'up-right' }, lan: { x: 15.4, y: 3.3, dir: 'up-left' },
          phong: { x: 10, y: 8.6, dir: 'up', hidden: true }, long: { x: 10, y: 8.6, dir: 'up', hidden: true },
        },
        items: { photos: { prop: 'meeting_pin_photos', x: 13.2, y: 1.15, w: 2, h: 0.3, hidden: true } },
        steps: [
          ['music', 'tense'],
          say('lan', 'Seven cranes. All the words are in blue ink, and all the letters are capital letters.', 'Bảy con hạc. Chữ nào cũng viết bằng mực xanh, và toàn là chữ in hoa.', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'mt_cranes' }),
          nar(HERO + ' soi thật kỹ từng chữ. Trên mọi con hạc, chữ A không có gạch ngang. Thay vào đó là một dấu chấm nhỏ.', 'Look at the letter A on every crane. There isn’t a line in the middle: there is a small dot!'),
          wait(0.4), card(null),
          ['emote', 'me', '!'], face('me', 'right'),
          say('me', 'One person writes this A. And that person folds the cranes.', 'Chữ A này là nét chữ của một người. Và người đó gấp những con hạc.', { below: true }),
          // Phong and his four photos
          ['music', 'calm'], ['sfx', 'steps'], ['show', 'phong'],
          both(walk('phong', [[11.6, 6], [13, 3.9]], 4.6), cam({ x: 12.4, y: 3.2, w: 10.4 }, 2.2)), face('phong', 'up'),
          ['show', 'photos'], ['sfx', 'click'], face('phong', 'down-left'), face('me', 'right'), face('lan', 'left'),
          say('phong', 'Detective! I have a list. Four people can fold the cranes: Tuan, Thu Ha, Nam and Vy!', 'Thám tử! Tớ có một danh sách. Bốn người có thể gấp hạc: anh Tuấn, chị Thu Hà, Nam và Vy!', { mood: 'happy', below: true }),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'mt_list', mark: [4] }),
          say('me', 'A list is good, Phong. But we need proof. Where is each person when a crane appears?', 'Danh sách thì tốt, Phong ạ. Nhưng mình cần bằng chứng. Mỗi người ở đâu khi một con hạc xuất hiện?'),
          wait(0.3), card(null),
          // Mr. Long at the door
          ['show', 'long'],
          both(walk('long', [[10, 6.6], [9, 5.2]], 2.6), cam({ x: 11, y: 4.2, w: 11.4 }, 2.4), face('me', 'down-left'), face('phong', 'down-left'), face('lan', 'down-left')),
          face('long', 'right'),
          say('long', 'Three cases, detectives. Today we must connect them. And at the meeting, we must have proof, on paper.', 'Ba vụ án, các thám tử ạ. Hôm nay chúng ta phải nối chúng lại với nhau. Mà ở cuộc họp thì phải có bằng chứng, giấy trắng mực đen.'),
          say('long', 'I can ask an old friend at the police station about Khang. You and Phong: ask about the cranes.', 'Bác đi hỏi một người bạn cũ ở đồn công an về Khang. Cháu với Phong đi hỏi chuyện những con hạc.'),
          say('phong', 'Proof first! Let’s go, detective!', 'Bằng chứng trước đã! Đi thôi, thám tử!', { mood: 'happy' }),
        ],
      },
      // 5. Bach Dang Street: where is everybody when a crane appears? Tuan, Thu Ha and Nam.
      {
        room: 'mt_street', via: 'wipe', when: ['Bach Dang Street, 10:30 a.m.', 'Phố Bạch Đằng, 10 giờ 30'], cam: { x: 6.4, y: 3.6, w: 10.6 }, hide: ['mt_step'],
        cast: Object.assign(STREET(), { me: { x: 6, y: 4.5, dir: 'up' }, phong: { x: 8.3, y: 4.9, dir: 'left' }, lan: { x: 3.6, y: 4.4, dir: 'up-right' } }),
        steps: [
          ['music', 'calm'],
          nar('Trước tiệm bánh đóng cửa, anh Tuấn đang gấp bìa trắng thành hộp bánh. Trên cửa treo tấm biển FOR SALE.', 'Tuan is folding white cake boxes at the bakery. There’s a sign on the door: FOR SALE.'),
          ['emote', 'phong', '!'],
          say('phong', 'He folds white paper very fast… Suspect number one!', 'Anh ấy gấp giấy trắng nhanh thế… Nghi phạm số một!', { below: true }),
          face('me', 'up-left'),
          say('me', 'Grandma, where is Tuan on the day of the fun park?', 'Bà ơi, hôm tụi cháu đi khu vui chơi, anh Tuấn ở đâu ạ?', { below: true }),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'mt_workbook', wide: true, only: [0, 1], mark: [1] }),
          say('hanh', 'On that Saturday he’s here all day, from seven to six. Look at my helpers’ book.', 'Thứ Bảy hôm ấy nó ở đây cả ngày, từ bảy giờ sáng tới sáu giờ chiều. Cháu xem sổ phụ việc của bà này.'),
          wait(0.4), card(null),
          // Thu Ha, the reporter
          both(walk('me', [[10.6, 4.6]], 3.2), walk('phong', [[12.4, 5.4]], 3.4), walk('lan', [[8.4, 4.9]], 3.2), cam({ x: 11.2, y: 4.4, w: 10.6 }, 2.6)),
          face('me', 'up-right'), face('phong', 'left'), face('lan', 'right'),
          say('phong', 'Thu Ha has a blue pen, and she always takes photos of the cranes. Suspect number two!', 'Chị Thu Hà có bút mực xanh, lại hay chụp ảnh hạc giấy. Nghi phạm số hai!', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'mt_pass' }),
          nar('Nhưng hôm đi bảo tàng, con hạc SHOPS xuất hiện lúc mười hai rưỡi. Lúc ấy chị Thu Hà vẫn ở bệnh viện.', 'But on the museum day, the crane SHOPS is there at 12:30. And Thu Ha is at the hospital until 12:40.'),
          wait(0.4), card(null),
          // Nam and his camera
          face('me', 'down-left'), face('phong', 'left'), face('nam', 'right'),
          say('phong', 'Then Nam! He is always near the cranes with a camera!', 'Thế thì Nam! Chỗ nào có hạc là có Nam với cái máy ảnh!', { mood: 'happy', below: true }),
          say('nam', 'Me? Phong! On the day of the Tet market, I’m at the robot club. Look at my photo.', 'Tớ á? Phong! Sáng hôm chợ Tết tớ ở câu lạc bộ rô-bốt cơ mà. Xem ảnh của tớ này.', { mood: 'surprised', below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'mt_robot' }), wait(3.6), card(null),
        ],
      },
      // 6. Nam's photo of 4:47, and what Mrs. Kim sees at half past seven.
      {
        room: 'mt_street', in: 0.3, cam: { x: 11, y: 5, w: 9.6 }, hide: ['mt_step'],
        cast: Object.assign(STREET(), { me: { x: 10.6, y: 4.6, dir: 'down-left' }, phong: { x: 12.4, y: 5.4, dir: 'left' }, lan: { x: 8.4, y: 4.9, dir: 'right' }, nam: { x: 10, y: 5.7, dir: 'right' } }),
        steps: [
          ['music', 'tense'],
          say('nam', 'And look at this photo. It’s from the class camera, at school, one Thursday at 4:47. Look in the corner!', 'Còn tấm này nữa. Máy ảnh của lớp chụp ở trường, một chiều thứ Năm, lúc 4 giờ 47. Nhìn góc ảnh ấy!', { below: true }),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'mt_photo447' }),
          nar('Ở góc ảnh, một bạn gái tóc dài đang gấp hạc giấy, mặt cúi xuống. Bên cạnh là chiếc cặp hồng treo một ngôi sao giấy.', 'A girl with long hair is folding a white paper crane. Next to her there is a pink bag with a paper star.'),
          wait(0.4), card(null),
          say('nam', 'It isn’t Thu Ha: her hair is short. And it isn’t Lan: Lan’s bag is blue.', 'Không phải chị Thu Hà: tóc chị ấy ngắn. Cũng không phải Lan: cặp của Lan màu xanh.', { below: true }),
          // the tea shop
          both(walk('me', [[14.6, 4.9]], 3.2), walk('phong', [[13.4, 5.8]], 2.6), cam({ x: 15, y: 4.2, w: 9.6 }, 2.4)),
          face('me', 'up-right'), face('phong', 'up-right'), face('cokim', 'down-left'),
          nar('Cô Kim quán trà kể: bảy rưỡi sáng nay, một người nhỏ nhắn mặc áo mưa dài đứng viết gì đó ở cửa hiệu sách.',
            'Mrs. Kim says: “At 7:30 a.m., a small person in a long raincoat is at Mr. Thanh’s door. The person is writing something.”'),
          face('me', 'left'),
          say('me', 'Writing, at the bookshop door? Let’s ask Mr. Thanh.', 'Viết gì đó, ở cửa hiệu sách à? Mình vào hỏi ông Thanh đi.', { below: true }),
          both(walk('me', [[13.4, 5.2], [10.7, 3.9], [10.9, 1.1]], 4.4), walk('phong', [[11.5, 5], [11.5, 1.7]], 4), cam({ x: 12, y: 3.4, w: 11 }, 1.8)),
        ],
      },
      // 7. Thanh's Bookshop: White Crane paper, a quiet customer, and a new line in the order book.
      {
        room: 'mt_bookshop', via: 'wipe', when: ['Thanh’s Bookshop', 'Hiệu sách ông Thanh'], cam: { x: 12, y: 3.8, w: 10.6 },
        cast: {
          thanh: { x: 13.8, y: 2.4, dir: 'down-left' },
          me: { x: 11.9, y: 4.9, dir: 'up-right' }, phong: { x: 10.2, y: 5.5, dir: 'up-right' }, lan: { x: 15.6, y: 5, dir: 'up-left' },
        },
        steps: [
          ['music', 'calm'],
          nar('Hiệu sách ông Thanh bán một loại giấy gấp hạc rất đặc biệt, giấy White Crane: tờ nào cũng có một dấu hình con hạc nhỏ xíu ở góc.', 'Mr. Thanh sells White Crane paper. There’s a tiny crane mark on every piece, in the corner.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'mt_paper' }),
          say('me', 'Six cranes have this tiny mark. But the seventh crane doesn’t!', 'Sáu con hạc có cái dấu nhỏ này. Nhưng con hạc thứ bảy thì không!'),
          wait(0.4), card(null),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'mt_sales', wide: true, only: [0, 1, 2], mark: [0] }),
          nar('Ông Thanh bảo: chỉ có một khách mua loại giấy này. Một cô bé ít nói, tóc dài, sáng Chủ nhật nào cũng đến, và chẳng bao giờ nói tên.', 'Only one customer buys White Crane paper: a quiet girl with long hair. She always comes on Sunday mornings, and she never says her name.'),
          wait(0.4), card(null),
          // the order book next to the door
          both(walk('me', [[9.4, 6.3]], 3), walk('phong', [[6.6, 6.2]], 3), cam({ x: 8.4, y: 5.4, w: 9.6 }, 2.4)),
          face('me', 'left'), face('phong', 'right'),
          nar('Cạnh cửa là cuốn sổ đặt hàng, tối nào cũng treo ngoài cửa. Sáng nay trong sổ có thêm một dòng mới, không ghi tên.', 'This is the order book. At eight o’clock this morning, there’s a new line in it. No name!'),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'mt_orderdoc', wide: true, only: [1, 2], mark: [2] }),
          say('me', 'Blue capital letters. And look at the letter A: a small dot!', 'Chữ in hoa, mực xanh. Mà nhìn chữ A xem: một dấu chấm nhỏ!', { mood: 'surprised' }),
          wait(0.4), card(null),
          say('phong', 'So the crane person writes this line! This morning, before eight!', 'Vậy người gấp hạc viết dòng này! Sáng nay, trước tám giờ!', { mood: 'surprised', below: true }),
        ],
      },
      // 8. The bench at the tea shop, quarter past one: what is inside the seventh crane?
      {
        room: 'mt_street', via: 'wipe', when: ['1:15 p.m.', '1 giờ 15 chiều'], cam: { x: 14.6, y: 5.4, w: 9.4 }, hide: ['mt_step'],
        cast: { cokim: { x: 16.8, y: 3.2, dir: 'down' }, me: { x: 13.6, y: 5.5, dir: 'right' }, phong: { x: 15.4, y: 5.7, dir: 'left' }, lan: { x: 16.9, y: 5.4, dir: 'left' } },
        items: { crane: { prop: 'meeting_crane', x: 15.4, y: 5.7, w: 0.5, h: 0.4, hidden: true } },
        steps: [
          ['music', 'tense'], ['take', 'phong', 'crane'],
          say('phong', 'This paper isn’t White Crane paper. It’s thick, and it’s cream. Can we open the crane?', 'Giấy này không phải giấy White Crane. Nó dày, lại màu kem. Mình mở con hạc ra được không?', { below: true }),
          say('me', 'OK. Very slowly, Phong.', 'Được. Thật chậm thôi, Phong.', { below: true }),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'mt_insidedoc', mark: [2] }),
          nar('Mặt trong tờ giấy in tên một công ty, và mấy dòng viết tay: một lời dặn cũ.', 'Inside, there is the name of a company, and an old note: “Be polite! Don’t make any trouble.”'),
          say('lan', 'Quach Phat Company paper! It’s an old note from Mr. Quach to Khang!', 'Giấy của Công ty Quách Phát! Đây là một lời dặn cũ của ông Quách gửi Khang!', { mood: 'surprised' }),
          wait(0.4), card(null),
          ['emote', 'me', '?'],
          say('me', 'So the crane person takes paper from Mr. Quach’s desk. Who is it?', 'Vậy người gấp hạc lấy được giấy trên bàn làm việc của ông Quách. Là ai nhỉ?', { below: true }),
          say('lan', 'Let’s go to the town hall!', 'Mình tới Uỷ ban thôi!', { below: true }),
          both(walk('me', [[18.8, 4.2]], 3.8), walk('phong', [[18.9, 4.6]], 3.8), walk('lan', [[19.2, 4.4]], 3.6), cam({ x: 15.4, y: 4.6, w: 10.6 }, 1.6)),
        ],
      },
      // 9. The town hall lobby: Mr. Quach under the clock, a name in the visitor book, and a quiet girl on the bench.
      {
        room: 'mt_lobby', via: 'wipe', when: ['The town hall, 2:30 p.m.', 'Uỷ ban phường, 2 giờ 30 chiều'], cam: { x: 8.6, y: 3.6, w: 11.6 },
        cast: {
          ngoc: { x: 4.4, y: 1.8, dir: 'down' }, quach: { x: 11.2, y: 2.7, dir: 'down-left' }, vy: { x: 16.2, y: 6.5, dir: 'down-left' },
          me: { x: 9.2, y: 4.5, dir: 'up-right' }, lan: { x: 7.4, y: 5, dir: 'up-right' }, phong: { x: 10.6, y: 5.4, dir: 'up' },
        },
        steps: [
          ['music', 'calm'],
          nar('Sảnh Uỷ ban phường. Dưới chiếc đồng hồ lớn là một người đàn ông mặc vest xám: ông Quách, giám đốc Quách Phát.', 'The town hall. There is a man in a grey suit under the clock. It’s Mr. Quach, from Quach Phat Company.'),
          say('quach', 'A shopping centre is good for Bach Dang Street. It’s bigger, cleaner and more modern than the old shops.', 'Trung tâm thương mại tốt cho phố Bạch Đằng. Nó to hơn, sạch hơn và hiện đại hơn những cửa hàng cũ.'),
          say('me', 'Mr. Quach, what about Khang? He makes trouble for the old shops.', 'Ông Quách, còn Khang thì sao ạ? Anh ta gây chuyện cho những cửa hàng cũ.', { below: true }),
          say('quach', 'Khang? He isn’t in my company. And my company never makes trouble for anybody.', 'Khang à? Cậu ta không làm cho công ty tôi. Và công ty tôi không bao giờ gây chuyện với ai cả.'),
          both(walk('quach', [[15, 3.6], [19.2, 4]], 3.2), face('me', 'right')), ['hide', 'quach'],
          // the visitor book
          both(walk('me', [[7.6, 3.9]], 2.6), cam({ x: 7.4, y: 3.4, w: 9.6 }, 2.2)), face('me', 'up-left'),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'mt_vdoc', wide: true, only: [1, 2, 3], mark: [3] }),
          nar('Cô Ngọc nhắc: khách phải ký tên vào sổ khách. Dòng thứ tư trong sổ viết bằng mực xanh, toàn chữ in hoa: Quách Tường Vy, đi cùng bố.', 'Ms. Ngoc says: “Visitors must sign the visitor book.” Look at 2:10 p.m.: QUACH TUONG VY, “with my dad”.'),
          say('lan', 'Quach? Vy’s family name is Quach? So Mr. Quach is Vy’s dad!', 'Quách? Họ của Vy là Quách à? Vậy ông Quách là bố của Vy!', { mood: 'surprised' }),
          wait(0.3), card(null),
          // Vy, in the corner
          both(walk('me', [[10, 5.6], [14.4, 6.3]], 3.4), cam({ x: 15, y: 5.6, w: 9.4 }, 2.8)), face('me', 'right'), face('vy', 'left'),
          say('me', 'Hi, Vy. Is Mr. Quach your dad?', 'Chào Vy. Ông Quách là bố cậu à?', { below: true }),
          say('vy', '…Yes. Please don’t be angry with him. He’s a good dad. He’s just very busy.', '…Ừ. Các cậu đừng giận bố tớ nhé. Bố tớ là một người bố tốt. Chỉ là bố rất bận.', { mood: 'worried' }),
          say('vy', 'I love the old shops: the bookshop, the bakery… But I can’t say it to my dad. I’m very shy.', 'Tớ thương những cửa hàng cũ: hiệu sách, tiệm bánh… Nhưng tớ không nói được với bố. Tớ nhút nhát lắm.', { mood: 'sad' }),
          say('vy', 'Detective… please go to the meeting at four. Please.', 'Thám tử… cậu nhớ đến cuộc họp lúc bốn giờ nhé. Nhớ nhé.', { mood: 'worried' }),
        ],
      },
      // 10. The records room: page four of Quach Phat's plan, and a photo from the police station.
      {
        room: 'mt_archive', via: 'wipe', when: ['The records room', 'Phòng lưu trữ'], cam: { x: 10, y: 4.2, w: 10.6 },
        cast: { long: { x: 13.2, y: 5, dir: 'left' }, me: { x: 7.6, y: 5.1, dir: 'up-right' }, phong: { x: 10.6, y: 5.5, dir: 'up' } },
        steps: [
          ['music', 'tense'],
          nar('Trong phòng lưu trữ, ai cũng được đọc bản kế hoạch của Quách Phát. ' + HERO + ' lật tới trang bốn.', 'In the records room, everybody can read Quach Phat’s plan. This is page four: the old shops.'),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'mt_plandoc', wide: true, only: [0, 1, 2, 3], mark: [0, 1, 2] }),
          nar('Nhà hàng bác Tư, sạp bánh chưng, rạp Sao Mai, tiệm bánh… Cửa hàng nào cũng trả lời KHÔNG. Và người tới gặp họ luôn là một cái tên.', 'The old shops: every answer is NO. And who visits them? “Khang, our assistant.”'),
          wait(0.4), card(null),
          ['emote', 'me', '!'], face('me', 'right'),
          say('me', 'Khang works for Quach Phat. It’s here, in their own plan!', 'Khang làm cho Quách Phát. Ghi ngay đây, trong chính bản kế hoạch của họ!', { mood: 'surprised' }),
          face('phong', 'right'),
          say('long', 'Good news, detective. My old friend at the police station sends me a photo. Look: Khang’s things.', 'Có tin tốt, thám tử. Bạn cũ của bác ở đồn công an vừa gửi một tấm ảnh. Xem này: đồ đạc của Khang.'),
          ['sfx', 'clue'], card({ kind: 'clue', id: 'mt_helmet' }),
          say('long', 'A black helmet with a red star sticker, and yellow cards, like the bad reviews of the bakery. One man, every time.', 'Mũ bảo hiểm đen dán ngôi sao đỏ, lại thêm thiệp vàng, giống hệt những tấm thiệp chê tiệm bánh. Lần nào cũng là một người.'),
          wait(0.3), card(null),
        ],
      },
      // 11. The lobby at quarter to four: who folds the cranes? The viewer guesses, then the detective says it.
      {
        room: 'mt_lobby', via: 'wipe', when: ['3:45 p.m.', '3 giờ 45 chiều'], cam: { x: 10.4, y: 5.2, w: 13 },
        cast: {
          ngoc: { x: 4.4, y: 1.8, dir: 'down' }, vy: { x: 16.2, y: 6.5, dir: 'down-left' },
          long: { x: 12.4, y: 4.6, dir: 'down-left' }, me: { x: 9.6, y: 5.3, dir: 'right' }, phong: { x: 8, y: 6.2, dir: 'right' }, lan: { x: 6.4, y: 5.3, dir: 'right' },
          tuan: { x: 3, y: 6.3, dir: 'right' }, thuha: { x: 4.8, y: 7.2, dir: 'right' }, nam: { x: 18.4, y: 5.2, dir: 'left' },
        },
        steps: [
          ['music', 'tense'],
          say('long', 'Now, the cranes. Somebody wants us here today. Is that person here now?', 'Giờ đến những con hạc. Có người muốn chúng ta có mặt ở đây hôm nay. Người đó có đang ở đây không?'),
          say('phong', 'Three people have an alibi. Only one person has no alibi at all…', 'Ba người có chứng cứ ngoại phạm. Chỉ còn một người không có gì cả…', { below: true }),
          card({ kind: 'quiz', tag: 'CAN YOU GUESS?', q: 'Who folds the paper cranes?', count: 7.5, ok: 3,
            opts: [{ t: 'Tuan', who: 'tuan' }, { t: 'Thu Ha', who: 'thuha' }, { t: 'Nam', who: 'nam' }, { t: 'Vy', who: 'vy' }] }),
          nar('Bạn đoán thử xem: ai gấp những con hạc giấy?', '', { quiet: true }), wait(4.6),
          ['sfx', 'ok'], wait(1.6), card(null),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'mt_vdoc', wide: true, only: [1, 2, 3], mark: [3] }),
          say('me', 'Look at the visitor book again. QUACH TUONG VY: the letter A has a small dot!', 'Xem lại sổ khách nhé. QUÁCH TƯỜNG VY: chữ A có một dấu chấm nhỏ!'),
          wait(0.3), card(null),
          say('me', 'Long hair, a pink bag with a paper star, paper from Mr. Quach’s desk… Vy, is it you?', 'Tóc dài, cặp hồng treo ngôi sao giấy, giấy trên bàn của ông Quách… Vy ơi, là cậu phải không?'),
          both(walk('me', [[12.6, 6.2]], 2.6), cam({ x: 14.4, y: 5.6, w: 9.6 }, 2.4), face('long', 'right'),
            nar('Cả sảnh im lặng. Vy từ từ đứng dậy, hai tay ôm chặt chiếc cặp hồng.', 'Everybody is quiet. Vy stands up slowly, with her pink bag in her arms.')),
          walk('vy', [[15.4, 6]], 1.2), face('vy', 'left'),
          say('vy', 'Yes. It’s me. I fold the cranes.', 'Ừ. Là tớ. Tớ gấp những con hạc.', { mood: 'sad' }),
        ],
      },
      // 12. What really happens, evening after evening, and at half past seven this morning.
      {
        room: 'mt_street', look: 'memory', reveal: true, in: 0.6, out: 0.6, light: 0.3, when: ['This morning, 7:30 a.m.', 'Sáng nay, 7 giờ 30'], cam: { x: 8, y: 3.4, w: 13 },
        hide: ['mt_step'],
        cast: { culprit: { x: 0.8, y: 4.6, dir: 'right', look: RAIN } },
        items: { crane: { prop: 'meeting_crane', x: 0.8, y: 4.6, w: 0.5, h: 0.4, hidden: true } },
        steps: [
          ['take', 'culprit', 'crane'],
          both(walk('culprit', [[6, 4.6], [10.8, 2.2]], 1.5), cam({ x: 9.4, y: 3, w: 11 }, 5),
            nar('Tối nào ông Quách cũng nói chuyện điện thoại với Khang, và Vy nghe thấy hết. Thế là Vy viết lên mỗi con hạc một chữ.', 'Every evening, Mr. Quach talks on the phone with Khang, and Vy hears everything. So she writes one word on every crane.')),
          face('culprit', 'up'),
          both(walk('culprit', [[7, 3.2], [3.6, 2.2]], 1.5), cam({ x: 5.4, y: 2.8, w: 9.4 }, 5),
            nar('Sáng nay nhà hết giấy White Crane, hiệu sách lại chưa mở cửa. Vy viết một dòng vào sổ đặt hàng, rồi gấp con hạc thứ bảy bằng một tờ giấy trên bàn của bố.', 'This morning, there isn’t any White Crane paper at home, and the bookshop is closed. So Vy folds a page from her dad’s desk.')),
          face('culprit', 'up'), ['put', 'crane', 3.5, 1.3], ['sfx', 'click'], wait(0.9),
        ],
      },
      // 13. The lobby again: why, and a hard thing to ask.
      {
        room: 'mt_lobby', in: 0.5, cam: { x: 13.2, y: 5.6, w: 10.4 },
        cast: {
          vy: { x: 15.4, y: 6, dir: 'left' }, me: { x: 12.6, y: 6.2, dir: 'right' }, lan: { x: 10.8, y: 5.4, dir: 'right' }, phong: { x: 10.8, y: 7, dir: 'right' },
          long: { x: 12.4, y: 4.3, dir: 'down-right' }, nam: { x: 18.4, y: 5.2, dir: 'left' }, thuha: { x: 9.4, y: 6.4, dir: 'right' }, tuan: { x: 8.2, y: 5.2, dir: 'right' },
        },
        steps: [
          ['music', 'soft'],
          say('vy', 'I love my dad. But I love the old shops too. I want to tell him, but I can’t. I’m shy, and I’m afraid.', 'Tớ thương bố. Nhưng tớ cũng thương những cửa hàng cũ. Tớ muốn nói với bố, mà không nói được. Tớ nhút nhát, và tớ sợ.', { mood: 'sad' }),
          say('vy', 'So I write on cranes. You’re a good detective. I know you can find the truth.', 'Nên tớ viết lên những con hạc. Cậu là một thám tử giỏi. Tớ biết cậu tìm ra được sự thật.'),
          both(walk('lan', [[14.2, 5.2]], 3.4), ['emote', 'lan', '♥']), face('lan', 'down-right'),
          say('lan', 'Vy… thank you. You’re so brave.', 'Vy ơi… cảm ơn cậu. Cậu dũng cảm lắm.', { mood: 'happy' }),
          say('long', 'It isn’t easy to speak against your own family. Vy, you’re braver than many adults.', 'Dám nói ngược lại chính gia đình mình là điều không dễ. Vy, cháu còn dũng cảm hơn nhiều người lớn.'),
          say('vy', 'Detective… can you tell my dad? I can’t do it alone.', 'Thám tử… cậu nói với bố tớ được không? Một mình tớ không làm được.', { mood: 'worried' }),
          say('me', 'We can do it together, Vy. Let’s go to the meeting.', 'Mình cùng làm, Vy. Vào họp thôi.', { mood: 'happy', below: true }),
        ],
      },
      // 14. Four o'clock, the meeting room: Mr. Quach's story, and the proof on the table.
      {
        room: 'mt_meeting', via: 'wipe', when: ['The meeting room, 4:00 p.m.', 'Phòng họp, 4 giờ chiều'], cam: { x: 10.4, y: 3.8, w: 14 },
        cast: {
          diep: { x: 10.4, y: 2.2, dir: 'down' }, quach: { x: 12.9, y: 2.3, dir: 'down-left' }, me: { x: 7.2, y: 2.3, dir: 'down-right' }, vy: { x: 5.6, y: 2.5, dir: 'down-right' },
          long: { x: 16.2, y: 3.9, dir: 'left' }, hanh: { x: 4.6, y: 4.2, dir: 'right' }, lan: { x: 3.6, y: 5.4, dir: 'right' }, phong: { x: 16.6, y: 5.6, dir: 'left' },
          tu: { x: 8.8, y: 6, dir: 'up' }, banam: { x: 12, y: 6, dir: 'up' }, tuan: { x: 6.6, y: 6.1, dir: 'up' }, thuha: { x: 14.2, y: 6.1, dir: 'up' },
        },
        steps: [
          ['music', 'calm'],
          nar('Bốn giờ đúng. Phòng họp chật kín người. Bà Diệp, Chủ tịch Uỷ ban phường, ngồi ở đầu bàn.', 'Four o’clock. The meeting room is full. Mrs. Diep is the Chairwoman of the Committee.'),
          say('diep', 'Good afternoon, everybody. Today we have one question: can Quach Phat Company build a shopping centre on Bach Dang Street?', 'Xin chào mọi người. Hôm nay chúng ta có một câu hỏi: Công ty Quách Phát có được xây trung tâm thương mại trên phố Bạch Đằng không?', { below: true }),
          say('quach', 'The old shops are dangerous. There are accidents every month: Mr. Tu’s stairs, Mrs. Nam’s box, the cinema’s cable.', 'Những cửa hàng cũ rất nguy hiểm. Tháng nào cũng có tai nạn: cầu thang của bác Tư, thùng hàng của bà Năm, dây điện của rạp chiếu phim.', { below: true }),
          say('quach', 'And customers don’t like the old shops. Look at all the bad reviews of the bakery!', 'Mà khách hàng cũng không thích những cửa hàng cũ. Cứ xem bao nhiêu lời chê tiệm bánh kia!', { below: true }),
          say('diep', 'Now, the young detective has some questions, and some proof.', 'Bây giờ, thám tử nhỏ có vài câu hỏi, và vài bằng chứng.', { below: true }),
          ['music', 'tense'], ['emote', 'me', '!'],
          say('me', 'They aren’t accidents! Khang makes trouble, and he works for Quach Phat. It’s in your plan: “Khang, our assistant.”', 'Đó không phải tai nạn ạ! Khang gây chuyện, và anh ta làm cho Quách Phát. Bản kế hoạch của công ty ông ghi rõ: “Khang, trợ lý của chúng tôi.”', { below: true }),
          say('hanh', 'And the bad reviews? They are from a man in a helmet, not from my customers!', 'Còn những lời chê ấy à? Là của một gã đội mũ bảo hiểm, đâu phải của khách nhà tôi!'),
          say('diep', 'Mr. Quach? What do you say?', 'Ông Quách? Ông nói sao?', { below: true }),
          wait(0.3),
        ],
      },
      // 15. A cream page on the table, a white crane, and a father who says sorry.
      {
        room: 'mt_meeting', in: 0.3, cam: { x: 10.4, y: 3.4, w: 11 },
        cast: {
          diep: { x: 10.4, y: 2.2, dir: 'down' }, quach: { x: 12.9, y: 2.3, dir: 'down-left' }, me: { x: 7.2, y: 2.3, dir: 'down-right' }, vy: { x: 5.6, y: 2.5, dir: 'down-right' },
          long: { x: 16.2, y: 3.9, dir: 'left' }, hanh: { x: 4.6, y: 4.2, dir: 'right' }, lan: { x: 3.6, y: 5.4, dir: 'right' }, phong: { x: 16.6, y: 5.6, dir: 'left' },
          tu: { x: 8.8, y: 6, dir: 'up' }, banam: { x: 12, y: 6, dir: 'up' }, tuan: { x: 6.6, y: 6.1, dir: 'up' }, thuha: { x: 14.2, y: 6.1, dir: 'up' },
        },
        items: { crane: { prop: 'meeting_crane', x: 11.7, y: 3.9, w: 0.5, h: 0.4, lift: 0.5, hidden: true } },
        steps: [
          ['music', 'soft'],
          nar(HERO + ' đặt lên bàn tờ giấy màu kem của con hạc thứ bảy, mặt có chữ hướng lên.', 'The detective puts the cream paper of the seventh crane on the table.'),
          say('quach', 'This is my note to Khang: “Be polite! Don’t make any trouble.” Where does it come from?', 'Đây là lời dặn của tôi gửi Khang: “Lịch sự! Đừng gây chuyện.” Sao nó lại ở đây?', { mood: 'surprised', below: true }),
          both(walk('vy', [[6.4, 1.6], [11.6, 1.6], [11.7, 2.5]], 3), cam({ x: 11.4, y: 3.2, w: 9.6 }, 3),
            nar('Vy đứng dậy, đặt một con hạc giấy trắng lên bàn, ngay trước mặt bố.', 'Vy stands up. She puts a white paper crane on the table, in front of her dad.')),
          face('vy', 'down-right'), ['show', 'crane'], ['sfx', 'click'], face('quach', 'left'),
          say('vy', 'From me, Dad. I fold the cranes. Please… save the old shops.', 'Từ con đấy, bố ạ. Con gấp những con hạc. Bố ơi… bố hãy cứu những cửa hàng cũ.', { mood: 'worried', below: true }),
          nar('Ông Quách cầm con hạc lên. Rất lâu, ông không nói gì.', 'Mr. Quach looks at the crane. For a long time, he is very quiet.'),
          say('quach', 'Vy… my quiet little girl. You’re braver than your dad.', 'Vy… con gái bé nhỏ ít nói của bố. Con còn dũng cảm hơn bố.', { mood: 'sad', below: true }),
          face('quach', 'down'),
          say('quach', 'I’m sorry, everybody. I never want to hurt anybody. Khang goes too far, and I don’t stop him. That’s my mistake.', 'Tôi xin lỗi mọi người. Tôi chưa bao giờ muốn làm ai bị thương. Khang làm quá tay, mà tôi không ngăn cậu ta. Đó là lỗi của tôi.', { mood: 'sad', below: true }),
          say('quach', 'Quach Phat stops the shopping centre plan. And my company can pay to repair the old shops.', 'Quách Phát dừng kế hoạch trung tâm thương mại. Và công ty tôi sẽ trả tiền sửa những cửa hàng cũ.', { below: true }),
          ['music', 'march'], cam({ x: 10.4, y: 3.8, w: 14 }, 2),
          say('diep', 'Then the answer is NO to the shopping centre. The old shops stay on Bach Dang Street!', 'Vậy câu trả lời là KHÔNG với trung tâm thương mại. Những cửa hàng cũ được ở lại trên phố Bạch Đằng!', { mood: 'happy', below: true }),
          ['sfx', 'star'], ['emote', 'phong', '!'], ['emote', 'lan', '♥'],
          say('phong', 'YES! We win! The Xu Dong Detective Team wins!', 'Hoan hô! Thắng rồi! Đội thám tử Xứ Đông thắng rồi!', { mood: 'happy' }),
          nar('Cô Ngọc nhắc ngay: Phong, không được la hét trong phòng họp!', 'Ms. Ngoc says: “Phong! You mustn’t shout in the meeting room!”'),
        ],
      },
      // 16. One week later: the bakery is open again; the case is closed; and a letter with a strange stamp.
      {
        room: 'mt_street', via: 'wipe', when: ['One week later, Sunday morning', 'Một tuần sau, sáng Chủ nhật'], cam: { x: 7, y: 3.6, w: 11.6 }, hide: ['mt_step', 'mt_forsale'],
        cast: {
          hanh: { x: 5.4, y: 2.7, dir: 'down' }, tuan: { x: 3.9, y: 2.9, dir: 'down-right' }, quach: { x: 8.9, y: 3, dir: 'left' }, vy: { x: 10.1, y: 3.5, dir: 'down-left' },
          lan: { x: 4.4, y: 4.4, dir: 'right' }, me: { x: 6.4, y: 4.7, dir: 'up' }, phong: { x: 8.2, y: 5.2, dir: 'up-left' }, long: { x: 2.6, y: 5, dir: 'right' },
          tu: { x: 11.8, y: 4.4, dir: 'left' }, banam: { x: 12.9, y: 3.7, dir: 'left' }, thanh: { x: 11.2, y: 2, dir: 'down-left' }, cokim: { x: 16.8, y: 3.2, dir: 'left' },
          thuha: { x: 13.6, y: 5.6, dir: 'up-left' }, nam: { x: 19.4, y: 4.4, dir: 'left', hidden: true },
        },
        items: { crane: { prop: 'meeting_crane', x: 10.1, y: 3.5, w: 0.5, h: 0.4, hidden: true } },
        steps: [
          ['music', 'march'],
          nar('Một tuần sau, sáng Chủ nhật. Tấm biển FOR SALE đã được gỡ xuống. Cửa tiệm bánh mở toang, mùi bánh mì nóng bay khắp phố Bạch Đằng.', 'One week later. There isn’t a FOR SALE sign on the door now. Hanh’s Bakery is open again!'),
          say('hanh', 'Fifty years, and fifty more! Cakes for everybody, free today!', 'Năm mươi năm, và thêm năm mươi năm nữa! Hôm nay bánh mời mọi người, không lấy tiền!', { mood: 'happy' }),
          ['take', 'vy', 'crane'],
          nar('Ông Quách đứng ngập ngừng ở cửa. Bà Hạnh cười, đưa cho ông một chiếc bánh còn nóng. Bên cạnh ông, Vy đang gấp những con hạc mới.', 'Mr. Quach is at the door. Grandma Hanh gives him a hot cake. Next to him, Vy is folding new cranes.'),
          say('vy', 'No more secrets. These cranes say: THANK YOU.', 'Không còn bí mật nữa. Những con hạc này nói: CẢM ƠN.', { mood: 'happy' }),
          face('me', 'left'),
          say('lan', 'Thank you, detective. Thank you, everybody. Our street is still our street.', 'Cảm ơn cậu, thám tử. Cảm ơn mọi người. Phố của chúng mình vẫn là phố của chúng mình.', { mood: 'happy', below: true }),
          ['sfx', 'chapter'], card({ kind: 'stamp', en: 'CASE CLOSED' }), wait(2.8), card(null),
          // the letter from Tokyo
          ['music', 'tense'], ['show', 'nam'],
          both(walk('nam', [[12.6, 5], [9.6, 5.3]], 4.6), cam({ x: 8, y: 4.4, w: 10.6 }, 2), face('me', 'right'), face('phong', 'right')), ['emote', 'nam', '!'],
          say('nam', 'Detective! Phong! A letter for the Xu Dong Detective Team, from Tokyo!', 'Thám tử! Phong! Có thư gửi Đội thám tử Xứ Đông, từ Tokyo!', { mood: 'surprised', below: true }),
          ['sfx', 'clue'], card({ kind: 'doc', id: 'mt_letter', mark: [3] }), wait(4), card(null),
          say('nam', 'A robot contest in Tokyo! And strange things are happening to the robots at night!', 'Một cuộc thi rô-bốt ở Tokyo! Mà ban đêm lại có chuyện lạ xảy ra với những con rô-bốt!', { mood: 'surprised', below: true }),
          say('phong', 'A new case! In Japan! Proof first, Nam!', 'Một vụ án mới! Ở Nhật Bản! Bằng chứng trước đã nhé, Nam!', { mood: 'happy', below: true }),
          say('long', 'Pack your bags, detectives. A new case is waiting.', 'Chuẩn bị hành lý đi, các thám tử. Một vụ án mới đang chờ.', { mood: 'happy' }),
        ],
      },
      // 17. The English corner: six words of the last case, and four sentences of the whole season.
      {
        room: null, via: 'wipe',
        steps: [
          ['music', 'soft'], card({ kind: 'head', title: 'English corner', sub: 'Words from this case', who: TEACHER, stay: true }), ['sfx', 'star'],
          nar('Góc tiếng Anh! Vụ cuối của mùa có những từ nào nhỉ?', 'English corner! What are the words of this case?'),
          ...WORDS.flatMap((id, i) => [
            card({ kind: 'word', id, ex: V[id].ex, exVi: V[id].exVi, n: i + 1, of: WORDS.length, who: TEACHER, stay: true }), wait(0.4),
            nar(cap(V[id].vi.split(/[,(]/)[0].trim()) + ', tiếng Anh là:', '', { quiet: true }),
            line(V[id].en, '', ENGLISH), wait(0.7),              // time to say it after the voice
            line(V[id].ex, V[id].exVi, ENGLISH), wait(0.4),
          ]),
          season(0),
          nar('Và bốn mẫu câu chúng mình dùng suốt Mùa 1.', 'And four sentences from Season 1.'),
          ...SEASON.flatMap((r, i) => [season(i + 1), nar(r.tell, '', { quiet: true }), line(r.ex, '', ENGLISH), wait(0.7)]),
          wait(0.8),
        ],
      },
      // 18. Next: Season 2.
      {
        room: null, via: 'wipe', out: 1.2,
        steps: [
          ['music', 'tense'], card({ kind: 'next', tag: 'Coming soon', title: 'Season 2', hot: ['2'], sub: 'Mùa 2: sắp ra mắt', stay: true }),
          nar('Mùa 1 khép lại trên phố Bạch Đằng. Mùa 2: một lá thư từ Tokyo mời Đội thám tử Xứ Đông tới cuộc thi rô-bốt. Những con rô-bốt biết đi trong đêm… Ai đứng sau? Lần này, Nam là nhân vật chính!',
            'Season 2: a letter from Tokyo, a robot contest, and robots that walk at night… This time, Nam is the star!'),
          wait(2.2),
        ],
      },
    ],
  };
})();
