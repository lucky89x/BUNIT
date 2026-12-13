// Case 4 "The Dark Stairs" — a short case (about 30 minutes) for Global Success 6, Unit 4: My neighbourhood.
// Places in town, giving and following directions (go along, turn left / right, on your left, opposite, between,
// next to) and comparative adjectives (quieter, bigger, more crowded than). No past tense: what happened before
// is told in Vietnamese, or in the present simple like a story ("I go down… the rug moves… boom!").
// Mr. Tu, the chef of Tu's Kitchen, falls down the dark storeroom stairs (a broken leg, in a cast; he is fine).
// His grandmother's red recipe book is gone. The trick: a code. A paper of directions, dropped next to the moved
// rug, leads on the street map to the green box behind the bookshop. Khang (first time in the season) pretends to
// be the vegetable man; he runs away at the green box but drops his business card. Script: docs/kich-ban/recipe.md.
// World data here; the story is in story.js, the pictures and the rooms' own looks in art.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.recipe = {
    id: 'recipe',
    title: 'The Dark Stairs',
    titleVi: 'Cầu thang tối trong kho',
    grade: 6, unit: 4, order: 4, size: 'short', place: 'restaurant', minutes: 30, cover: 'rc_bulb',
    after: ['teddy'],
    focus: 'Địa điểm trong phố · chỉ đường: go along, turn left/right, on your left/right, opposite, between, next to · so sánh hơn: quieter, bigger, older, more crowded than',
    blurb: 'Trưa thứ Bảy ở nhà hàng Bếp nhà Tư. Bác đầu bếp ngã ở cầu thang kho tối om, cuốn sổ công thức gia truyền biến mất. Tai nạn, hay có người cố ý?',
    start: { room: 'rc_dining', x: 10, y: 6.6 },
    culprit: 'khang',
    names: ['Tu', 'Hanh', 'Bao', 'Oanh', 'Khang', 'Ba', 'Lien', 'Son', 'Vy', 'Lan', 'Phong', 'Long', 'Quach', 'Phat', 'Bach', 'Dang', 'Nguyen', 'Du',
      'Tran', 'Hung', 'Dao', 'Mr', 'Mrs', 'OLD', 'SAVE', 'THE', 'St'],
    ranks: [
      { min: 0, title: 'Thám tử tập sự' },
      { min: 170, title: 'Thám tử nhí' },
      { min: 240, title: 'Thám tử tài ba' },
      { min: 290, title: 'Thám tử lừng danh' },
    ],
  };

  // Two people only this case has: the young waiter and the cook of the noodle shop opposite.
  const LOOK = TT.cast.looks;
  LOOK.bao = LOOK.bao || { sex: 'm', skin: '#e9bb8f', hair: '#1b1512', style: 'short', shirt: '#f7f7f2', pants: '#1e2128', apron: '#2b2f38', tall: true };
  LOOK.oanh = LOOK.oanh || { sex: 'f', skin: '#efc49a', hair: '#2a1d18', style: 'bun', shirt: '#9b3b4a', pants: '#3b3340', adult: true, apron: '#f3d7a8' };

  C.people = {
    tu: { name: 'Mr. Tu', role: 'Bác đầu bếp, chủ nhà hàng Bếp nhà Tư', about: 'Vui tính, hay đùa. Bác ngã ở cầu thang kho, gãy chân; bác sĩ đã bó bột, bác không sao. Cuốn sổ công thức của bà bác biến mất.', look: LOOK.tu },
    lan: { name: 'Lan', role: 'Lớp 6A, bạn cùng lớp', about: 'Thứ Bảy nào cũng mang bánh mì tới nhà hàng của bác Tư. Dạo này tiệm bánh nhà Lan vắng khách.', look: LOOK.lan },
    phong: { name: 'Phong', role: 'Lớp 6B, “thám tử” hàng xóm', about: 'Đoán nhanh, chạy nhanh. Từ vụ trước, cậu ấy coi bạn là đồng đội… nhưng vẫn muốn thắng.', look: LOOK.phong },
    long: { name: 'Mr. Long', role: 'Bác bảo vệ trường', about: 'Hay ăn trưa sớm ở đây cho yên tĩnh. Rất tinh mắt.', look: LOOK.long },
    bao: { name: 'Bao', role: 'Anh phục vụ bàn, 19 tuổi', suspect: true, about: 'Vụng về nhưng thật thà. Giữ chiếc chìa khoá thứ hai của nhà kho. Mơ làm đầu bếp.', look: LOOK.bao },
    oanh: { name: 'Mrs. Oanh', role: 'Chủ quán bún đối diện', suspect: true, about: 'Rất muốn biết bí quyết món bún cá của bác Tư. Cả buổi ngồi ở quầy, ghi chép vào một cuốn sổ nhỏ màu xanh lá.', look: LOOK.oanh },
    khang: { name: 'Khang', role: 'Người giao rau, lần đầu tới nhà hàng', suspect: true, about: 'Mũ lưỡi trai đen, áo khoác tối màu. Nói là mình giao rau cho nhà hàng.', look: LOOK.khang },
    vy: { name: 'Vy', role: 'Lớp 6B, bạn cùng lớp của Phong', about: 'Ít nói, rất thích gấp giấy. Đang ăn trưa với bố ở bàn cạnh cửa sổ.', look: LOOK.vy },
    // The same look as Mr. Quach, so that case 8 can recognise him; his name is never said.
    greysuit: { name: 'Man in a grey suit', role: 'Đang ăn trưa với Vy', about: 'Một người đàn ông mặc vest xám, nói điện thoại rất khẽ.', look: LOOK.quach },
  };
  C.playerLooks = TT.cast.detectives;

  // What people say that the detective writes down. The times are written with ":" so the timeline shows them
  // (TT.state.timedNotes).
  C.statements = {
    bao_nine: { who: 'bao', en: 'I clean the storeroom at 9:00 every morning. Today at 9:00, the light is OK and the rug is next to the door.', vi: 'Sáng nào anh cũng dọn kho lúc 9 giờ. 9 giờ hôm nay đèn vẫn sáng, thảm vẫn nằm cạnh cửa.' },
    long_tu: { who: 'long', en: 'Tu sits with me from 11:00 to 11:20.', vi: 'Ông Tư ngồi với bác từ 11 giờ đến 11 giờ 20.' },
    long_room: { who: 'long', en: 'Bao and the woman at the counter are here in the dining room all the time.', vi: 'Cậu Bảo và bà ngồi ở quầy kia lúc nào cũng ở trong phòng ăn.' },
    oanh_counter: { who: 'oanh', en: 'I sit at the counter all morning. I drink tea and I taste the soup.', vi: 'Cô ngồi ở quầy cả buổi sáng. Cô uống trà và nếm bún.' },
    veg_saturday: { who: 'khang', en: 'I bring vegetables here every Saturday.', vi: 'Thứ Bảy nào tôi cũng mang rau tới đây.' },
    tu_time: { who: 'tu', en: 'The vegetable man comes at 10:45. At 11:20 I pay him and he goes out of the back door. At 11:30 I go down the stairs.', vi: 'Người giao rau tới lúc 10 giờ 45. 11 giờ 20 bác trả tiền, anh ta đi ra cửa sau. 11 giờ 30 bác xuống cầu thang.' },
  };

  // Four places, 20 x 9 tiles with a wall all round (see cases/trophy/data.js). Map:
  //   rc_dining ↔ (right) rc_kitchen ↔ (top, left) rc_store
  //                       rc_kitchen ↔ (right, "Back door") rc_lane
  // rc_dining: two windows on the top wall left; the table by the window (Vy and her dad) below them; Mr. Long's
  //   table in the middle; Mr. Tu's table and the stool for his leg bottom left; the counter top right, the framed
  //   street map on the top wall just left of it.
  // rc_kitchen: the storeroom door on the top wall left (x 4), the padlock just right of it, the delivery list right
  //   of the padlock, then the big stove, the counter and the sink; the kitchen table in the middle; the back door
  //   on the right wall.
  // rc_store (a cellar): the stone stairs come down from the door (x 4) to y 4.3; the bulb on the wall right of the
  //   door; the rug on the top step; shelves and sacks along the top; the empty book box top right.
  // rc_lane (outdoors): empty crates behind the restaurant top left, two bins, the back door of the bookshop with
  //   its sign top right, the green box right of it, the arrow to Nguyen Du Street bottom right.
  // Every place has a floor and a wall or surrounding of this case's own (art.js).
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    rc_dining: {
      name: 'Dining room', nameVi: 'Phòng ăn', floor: 'recipe_redtile', wall: '#f4e2c0', wallStyle: 'recipe_wood',
      doors: [{ x: 19, y: 4, to: 'rc_kitchen', tx: 1, ty: 4, label: 'Kitchen' }],
      props: [
        P('window', 3.6, 0.5, 2, 0.7, { flat: true }), P('window', 8.4, 0.5, 2, 0.7, { flat: true }),
        P('recipe_dtable', 3.6, 2.4, 2, 1), P('recipe_dtable', 9, 4.4, 1.8, 1), P('recipe_dtable', 4, 5.9, 1.8, 1),
        P('stool', 2.5, 5.9, 0.7, 0.7), P('recipe_counter', 16.4, 1.9, 3, 1), P('stool', 14.6, 3.1, 0.7, 0.7),
        P('plant', 1.4, 7.3, 0.8, 0.8), P('plant', 18.5, 7.3, 0.8, 0.8),
      ],
    },
    rc_kitchen: {
      name: 'Kitchen', nameVi: 'Nhà bếp', floor: 'recipe_steel', wall: '#e3ece9', wallStyle: 'tiles',
      doors: [
        { x: 0, y: 4, to: 'rc_dining', tx: 18, ty: 4, label: 'Dining room' }, { x: 4, y: 0, to: 'rc_store', tx: 4, ty: 1, label: 'Storeroom' },
        { x: 19, y: 5, to: 'rc_lane', tx: 1, ty: 5, label: 'Back door' },
      ],
      props: [
        P('recipe_stove', 10.6, 1.6, 3, 1), P('kcounter', 14, 1.6, 2.4, 0.9), P('sink', 16.8, 1.6, 1.8, 1),
        P('ktable', 9.6, 5, 3.2, 1.2), P('recipe_crate', 17.4, 7.2, 1.2, 0.8),
      ],
    },
    rc_store: {
      name: 'Storeroom', nameVi: 'Nhà kho', floor: 'recipe_cellar', wall: '#7d6553', wallStyle: 'recipe_brick',
      doors: [{ x: 4, y: 0, to: 'rc_kitchen', tx: 4, ty: 1, label: 'Kitchen' }],
      props: [
        P('recipe_stairs', 4.5, 2.65, 2, 3.3, { flat: true }), P('recipe_pantry', 10, 1.4, 2.6, 0.9), P('recipe_sacks', 13.6, 1.6, 2, 0.9),
        P('recipe_crate', 15, 6.6, 1.2, 0.8), P('recipe_sacks', 17.4, 6.5, 1.8, 0.9),
      ],
    },
    rc_lane: {
      name: 'Back lane', nameVi: 'Hẻm sau dãy phố', floor: 'recipe_cobble', wall: '#cdbb98', outdoor: true, around: 'house', windows: [5, 9.2, 13],
      doors: [{ x: 0, y: 5, to: 'rc_kitchen', tx: 18, ty: 5, label: 'Tu’s Kitchen' }],
      props: [
        P('path', 10, 5, 16, 1.4, { flat: true }), P('recipe_crate', 2.4, 2.2, 1.4, 0.9), P('recipe_bin', 7.4, 1.6, 1, 0.8), P('recipe_bin', 11, 1.6, 1, 0.8),
        P('recipe_backdoor', 15.6, 0.55, 1.6, 0.9, { flat: true }), P('recipe_streetsign', 18.4, 7, 0.8, 0.8),
      ],
    },
  };

  // Clue ids start with rc_: clue pictures of all cases share one table.
  C.clues = {
    rc_bulb: { en: 'loose light bulb', vi: 'bóng đèn bị vặn lỏng', desc: 'The light bulb above the storeroom stairs is not broken. It is loose: somebody turns it. With no light, the stairs are dark.', descVi: 'Bóng đèn trên cầu thang kho không vỡ. Nó bị lỏng: có người đã vặn nó ra. Không có đèn, cầu thang tối om.', where: 'Storeroom' },
    rc_rug: { en: 'rug on the top step', vi: 'tấm thảm ở mép bậc trên cùng', desc: 'The rug is always next to the door. Now it is on the edge of the top step. In the dark, a foot on this rug goes down the stairs.', descVi: 'Tấm thảm vốn luôn nằm cạnh cửa. Giờ nó nằm ở mép bậc trên cùng. Trong bóng tối, giẫm lên tấm thảm này là ngã xuống cầu thang.', where: 'Storeroom' },
    rc_lock: { en: 'lock with small lines', vi: 'ổ khoá có vết xước nhỏ', desc: 'There are small new lines on the storeroom lock. Somebody opens it with a thin wire, not with a key.', descVi: 'Trên ổ khoá kho có những vết xước nhỏ còn mới. Có người mở nó bằng một sợi dây thép nhỏ, không phải bằng chìa khoá.', where: 'Kitchen' },
    rc_days: { en: 'delivery list', vi: 'lịch giao hàng', desc: 'Mr. Ba brings vegetables on Monday and Thursday. Nobody brings anything on Saturday.', descVi: 'Bác Ba giao rau vào thứ Hai và thứ Năm. Thứ Bảy không ai giao hàng gì cả.', where: 'Kitchen' },
    rc_note: { en: 'paper of directions', vi: 'mảnh giấy chỉ đường', desc: 'A note with directions, next to the rug at the top of the stairs. On the back: GREEN FIELD VEGETABLES – DELIVERY NOTE.', descVi: 'Một mảnh giấy chỉ đường, sát mép tấm thảm ở đầu cầu thang. Mặt sau in: GREEN FIELD VEGETABLES – phiếu giao rau.', where: 'Storeroom' },
    rc_crane: { en: 'paper crane', vi: 'con hạc giấy', desc: 'A white paper crane on the third step of the storeroom stairs. There is a word on it in blue: OLD.', descVi: 'Một con hạc giấy trắng trên bậc thứ ba của cầu thang kho. Trên cánh có một chữ mực xanh: OLD (cũ).', where: 'Storeroom' },
    rc_book: { en: 'the red recipe book', vi: 'cuốn sổ công thức màu đỏ', desc: 'Mr. Tu’s recipe book is in a green vegetable box behind the bookshop. At two o’clock, a man in a black cap comes for this box.', descVi: 'Cuốn sổ công thức của bác Tư nằm trong một thùng rau màu xanh sau hiệu sách. Đúng hai giờ, một người đội mũ lưỡi trai đen tới lấy cái thùng này.', where: 'Back lane' },
    rc_card: { en: 'business card', vi: 'danh thiếp', desc: 'QUACH PHAT COMPANY · Khang · Assistant. The man in the black cap drops this card in the back lane.', descVi: 'QUACH PHAT COMPANY · Khang · Assistant (Công ty Quách Phát · Khang · Trợ lý). Người đội mũ đen đánh rơi tấm thiếp này ở hẻm sau.', where: 'Back lane' },
  };

  C.docs = {
    rc_days: {
      title: 'DELIVERIES — Tu’s Kitchen', kind: 'table',
      head: ['Day', 'What', 'Who'],
      rows: [
        ['Monday', 'vegetables', 'Mr. Ba (Green Field)'],
        ['Tuesday', 'fish', 'Mrs. Lien'],
        ['Thursday', 'vegetables', 'Mr. Ba (Green Field)'],
        ['Friday', 'rice noodles', 'Mr. Son'],
        ['Saturday', '—', '—'],
      ],
      vi: ['LỊCH GIAO HÀNG — BẾP NHÀ TƯ', 'Cột: Ngày · Hàng gì · Ai giao', 'Thứ Hai — rau — bác Ba (Green Field)', 'Thứ Ba — cá — cô Liên', 'Thứ Năm — rau — bác Ba (Green Field)', 'Thứ Sáu — bún — chú Sơn', 'Thứ Bảy — (không có)'],
    },
    rc_note: {
      title: 'NOTE', kind: 'notice',
      lines: [
        'Go out of the door. Turn left.',
        'Go along Bach Dang Street.',
        'Turn left into Nguyen Du Street.',
        'It is on your left, between the post office and the café.',
        'Go behind it. Look in the green box.',
        '2 pm',
        '(On the back: GREEN FIELD VEGETABLES – DELIVERY NOTE)',
      ],
      vi: ['MẢNH GIẤY', 'Ra khỏi cửa. Rẽ trái.', 'Đi dọc phố Bạch Đằng.', 'Rẽ trái vào phố Nguyễn Du.', 'Nó ở bên tay trái, giữa bưu điện và quán cà phê.', 'Đi ra phía sau nó. Tìm trong cái thùng xanh.', '2 giờ chiều', '(Mặt sau: GREEN FIELD VEGETABLES – phiếu giao rau)'],
    },
    rc_oanh: {
      title: 'MY NOTEBOOK — Tu’s noodle soup', kind: 'notice',
      lines: ['Fish: yes. A lot.', 'Ginger: more than in my soup?', 'Fish sauce: how much??', 'The small green leaves: what are they?', 'His soup is better than my soup. WHY?!'],
      vi: ['SỔ TAY CỦA CÔ — Bún cá của ông Tư', 'Cá: có. Nhiều.', 'Gừng: nhiều hơn bún của mình?', 'Nước mắm: bao nhiêu??', 'Mấy lá xanh nhỏ: là lá gì?', 'Bún của ông ấy ngon hơn bún của mình. TẠI SAO?!'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    restaurant: V('restaurant', '/ˈrestrɒnt/', 'nhà hàng', 'Tu’s Kitchen is an old restaurant.', 'Bếp nhà Tư là một nhà hàng lâu đời.', ['restaurants']),
    chef: V('chef', '/ʃef/', 'đầu bếp', 'Mr. Tu is the chef here.', 'Bác Tư là đầu bếp ở đây.', ['chefs']),
    recipe: V('recipe', '/ˈresəpi/', 'công thức nấu ăn', 'The recipe is in the red book.', 'Công thức nằm trong cuốn sổ đỏ.', ['recipes']),
    storeroom: V('storeroom', '/ˈstɔːruːm/', 'nhà kho', 'The rice is in the storeroom.', 'Gạo ở trong nhà kho.', ['storerooms']),
    stairs: V('stairs', '/steəz/', 'cầu thang', 'The stairs are dark.', 'Cầu thang tối om.'),
    light_bulb: V('light bulb', '/ˈlaɪt bʌlb/', 'bóng đèn', 'The light bulb is loose.', 'Bóng đèn bị lỏng.', ['light bulbs', 'bulb', 'bulbs']),
    rug: V('rug', '/rʌɡ/', 'tấm thảm nhỏ', 'The rug is next to the door.', 'Tấm thảm nằm cạnh cửa.', ['rugs']),
    lock: V('lock', '/lɒk/', 'ổ khoá', 'There are small lines on the lock.', 'Trên ổ khoá có những vết xước nhỏ.', ['locks']),
    wire: V('wire', '/ˈwaɪə/', 'dây thép, dây kim loại', 'A thin wire can open this lock.', 'Một sợi dây thép nhỏ có thể mở ổ khoá này.', ['wires']),
    waiter: V('waiter', '/ˈweɪtə/', 'người phục vụ bàn', 'Bao is a waiter.', 'Anh Bảo là người phục vụ bàn.', ['waiters']),
    vegetables: V('vegetables', '/ˈvedʒtəblz/', 'rau củ', 'Mr. Ba brings vegetables on Monday.', 'Bác Ba giao rau vào thứ Hai.', ['vegetable']),
    bookshop: V('bookshop', '/ˈbʊkʃɒp/', 'hiệu sách', 'The bookshop is in Nguyen Du Street.', 'Hiệu sách ở phố Nguyễn Du.', ['bookshops']),
    post_office: V('post office', '/ˈpəʊst ɒfɪs/', 'bưu điện', 'The post office is next to the bookshop.', 'Bưu điện ở cạnh hiệu sách.', ['post offices']),
    cafe: V('café', '/ˈkæfeɪ/', 'quán cà phê', 'The café is on the corner.', 'Quán cà phê ở góc phố.', ['cafe', 'cafés', 'cafes']),
    go_along: V('go along', '/ɡəʊ əˈlɒŋ/', 'đi dọc theo', 'Go along Bach Dang Street.', 'Đi dọc phố Bạch Đằng.', ['goes along']),
    turn_left: V('turn left', '/tɜːn ˈleft/', 'rẽ trái', 'Turn left into Nguyen Du Street.', 'Rẽ trái vào phố Nguyễn Du.', ['turns left']),
    turn_right: V('turn right', '/tɜːn ˈraɪt/', 'rẽ phải', 'Turn right at the café.', 'Rẽ phải ở quán cà phê.', ['turns right']),
    opposite: V('opposite', '/ˈɒpəzɪt/', 'đối diện', 'Mrs. Oanh’s shop is opposite the restaurant.', 'Quán của cô Oanh ở đối diện nhà hàng.'),
    crowded: V('crowded', '/ˈkraʊdɪd/', 'đông đúc', 'At twelve the restaurant is more crowded.', 'Lúc mười hai giờ nhà hàng đông hơn.'),
    quiet: V('quiet', '/ˈkwaɪət/', 'yên tĩnh, vắng', 'The restaurant is quieter at eleven.', 'Lúc mười một giờ nhà hàng yên tĩnh hơn.', ['quieter']),
  };

  const L = (title, body, examples, quick) => ({ title, body, examples, quick });
  const Q = (id, q, opts) => ({ id, type: 'mcq', q, opts: opts.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] })) });
  C.lessons = {
    places: L('Địa điểm trong phố và vị trí', [
      'Tên một số nơi trong phố: restaurant (nhà hàng), bakery (tiệm bánh), bookshop (hiệu sách), post office (bưu điện), café (quán cà phê), pharmacy (hiệu thuốc), bank (ngân hàng), clinic (phòng khám).',
      'next to = sát bên cạnh · opposite = đối diện, ở bên kia đường · between A and B = ở giữa A và B · behind = phía sau · on the corner = ở góc phố',
      'Tên phố đi với “in”: in Bach Dang Street = ở phố Bạch Đằng.',
      'Hỏi: Where is the post office? — It’s in Nguyen Du Street, next to the bookshop.',
    ], [['Lan’s bakery is next to my house.', 'Tiệm bánh nhà Lan ở ngay cạnh nhà tớ.'], ['Mrs. Oanh’s shop is opposite Tu’s Kitchen.', 'Quán cô Oanh ở đối diện Bếp nhà Tư.'], ['The bank is opposite the post office.', 'Ngân hàng ở đối diện bưu điện.'], ['The café is on the corner.', 'Quán cà phê ở góc phố.']],
    Q('rc_lq_places', 'Quán cô Oanh ở bên kia đường, ngay trước mặt nhà hàng. Chọn câu đúng.', [
      ['Mrs. Oanh’s shop is opposite the restaurant.', 1],
      ['Mrs. Oanh’s shop is next to the restaurant.', 'next to là sát bên cạnh, cùng một phía đường. Bên kia đường, ngay trước mặt, là opposite.'],
      ['Mrs. Oanh’s shop is between the restaurant.', 'between cần hai chỗ: between A and B. Ở đây chỉ có một nhà hàng, và quán ở bên kia đường: opposite.'],
    ])),
    directions: L('Chỉ đường', [
      'Go along + tên phố = đi dọc theo phố: Go along Bach Dang Street.',
      'Turn left / Turn right = rẽ trái / rẽ phải. Turn left into Nguyen Du Street = rẽ trái vào phố Nguyễn Du.',
      'It’s on your left / on your right = nó ở bên tay trái / tay phải của bạn.',
      'Mẹo: trái hay phải là tính theo hướng BẠN đang đi, không phải theo tấm bản đồ. Hãy tưởng tượng mình đang đứng trong bản đồ, mặt nhìn về phía trước.',
      'Hỏi đường: How can I get to the bookshop? / Where is the bookshop?',
    ], [['Go along Bach Dang Street.', 'Đi dọc phố Bạch Đằng.'], ['Turn right at the café.', 'Rẽ phải ở quán cà phê.'], ['It’s on your left, between the post office and the café.', 'Nó ở bên tay trái, giữa bưu điện và quán cà phê.'], ['How can I get to the post office?', 'Cháu đi tới bưu điện thế nào ạ?']],
    Q('rc_lq_dir', '“Rẽ phải” tiếng Anh là gì?', [
      ['Turn right.', 1],
      ['Turn left.', 'Turn left là rẽ trái. Rẽ phải là Turn right.'],
      ['Go along.', 'Go along là đi dọc theo (đi thẳng theo con phố), không phải rẽ.'],
    ])),
    compare: L('So sánh hơn', [
      'Tính từ ngắn: thêm -er rồi “than”: old → older than, fast → faster than, quiet → quieter than.',
      'Tận cùng 1 nguyên âm + 1 phụ âm thì gấp đôi phụ âm: big → bigger. Tận cùng -y thì đổi y thành i: busy → busier, heavy → heavier.',
      'Tính từ dài: more + tính từ + than: more crowded than, more famous than.',
      'Đặc biệt: good → better than.',
      'Đã thêm -er thì không dùng more: không nói “more bigger”.',
    ], [['This restaurant is older than me.', 'Nhà hàng này già hơn cả bác.'], ['My shop is bigger than this restaurant.', 'Quán của cô to hơn nhà hàng này.'], ['At twelve the restaurant is more crowded.', 'Lúc mười hai giờ nhà hàng đông hơn.'], ['His soup is better than my soup.', 'Bún của ông ấy ngon hơn bún của cô.']],
    Q('rc_lq_cmp', 'Chọn câu đúng.', [
      ['My shop is bigger than your shop.', 1],
      ['My shop is more big than your shop.', 'big là tính từ ngắn: big → bigger, không dùng more.'],
      ['My shop is biger than your shop.', 'big tận cùng 1 nguyên âm + 1 phụ âm nên gấp đôi g: bigger.'],
    ])),
  };

  // ---- this case's part of the long story (cases/mua-1.js) -------------------------------------------
  C.crane = { n: 3, word: 'OLD' };
  C.notes = [
    { id: 'rc_crane3', thread: 'cranes', text: 'Con hạc thứ ba: chữ OLD (cũ), nằm trên bậc thứ ba của cầu thang kho nhà hàng Bếp nhà Tư. Giấy trắng, chữ in hoa mực xanh, như hai con trước. Lúc ấy đang giờ ăn trưa: bác Long ngồi ăn ở bàn giữa phòng; Vy (lớp 6B) ăn trưa với bố, một người đàn ông mặc vest xám, ở bàn cạnh cửa sổ. SAVE · THE · OLD… Cứu những gì cũ?' },
    { id: 'rc_khang', thread: 'quach', text: 'Danh thiếp rơi ở hẻm sau hiệu sách: QUACH PHAT COMPANY · Khang · Assistant. Khang giả làm người giao rau (mũ lưỡi trai đen, áo khoác tối màu), lấy cuốn sổ công thức và bày bẫy ở cầu thang để bác Tư ngã. Hắn chạy thoát. Quách Phát cũng muốn mua nhà hàng của bác Tư, và bác đã từ chối.' },
    { id: 'rc_bakery', thread: 'bakery', text: 'Lan nói tiệm bánh dạo này vắng khách hơn trước. Bác Tư cũng nhận lời hỏi mua của Quách Phát và nói không. Vì sao những cửa hàng cũ không chịu bán lại cứ gặp chuyện xui?' },
    { id: 'rc_long', thread: 'long', text: 'Bác Long nhìn ổ khoá kho là biết ngay: mở bằng một sợi dây thép nhỏ. Bác nói bác từng thấy mánh này “hồi còn làm việc cũ”. Việc cũ của bác Long là gì? Bác chỉ cười: “Chuyện dài lắm.”' },
    { id: 'rc_phong', thread: 'phong', text: 'Vụ cầu thang tối: Phong vẫn đoán vội (anh Bảo, rồi cô Oanh) và đọc bản đồ rẽ nhầm. Nhưng Phong chạy nhanh nhất, đuổi theo kẻ áo khoác tối và nhặt được tấm danh thiếp. “Bọn mình là một đội ăn ý!”' },
  ];
  C.links = [['quach', 'long']];
  C.news = {
    no: 3, by: 'Thu Ha', picture: 'rc_book',
    headline: 'The Dark Stairs and the Red Book', headlineVi: 'Cầu thang tối và cuốn sổ đỏ',
    lines: [
      ['Mr. Tu is the chef of Tu’s Kitchen in Bach Dang Street.', 'Bác Tư là đầu bếp của nhà hàng Bếp nhà Tư trên phố Bạch Đằng.'],
      ['One Saturday, his stairs are dark and his old recipe book is not in the storeroom.', 'Một ngày thứ Bảy, cầu thang nhà bác tối om, còn cuốn sổ công thức cũ thì không còn trong kho.'],
      ['A young detective follows a secret note on the street map.', 'Một thám tử nhí đi theo mảnh giấy bí mật trên bản đồ phố.'],
      ['The book is in a green box behind the bookshop!', 'Cuốn sổ nằm trong một cái thùng xanh sau hiệu sách!'],
      ['A man in a black cap runs away. The police want to talk to him.', 'Một người đội mũ đen bỏ chạy. Công an muốn nói chuyện với anh ta.'],
    ],
    next: 'Số sau: Triển lãm “Kỳ quan thiên nhiên Việt Nam” mở cửa ở bảo tàng thành phố. Học sinh lớp 6A và 6B sắp đi tham quan!',
  };

  // Words of this case on top of the shared dictionary.
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
cast=bó bột (in a cast = đang bó bột)
mouth=cái miệng
worry=lo lắng (don't worry = đừng lo)
kids=các cháu, mấy đứa trẻ
noodle=sợi bún, sợi mì (noodle soup = bún nước, mì nước)
noodles=bún, mì (rice noodles = bún)
rice=gạo, cơm (rice noodles = bún)
soup=món canh, món nước (noodle soup = bún nước)
famous=nổi tiếng
favourite=yêu thích nhất
switch=bật, tắt (switch on = bật)
foot=bàn chân (at the foot of the stairs = ở chân cầu thang)
moves=di chuyển, trượt đi
move=di chuyển, dời đi
boom=rầm!
doctor=bác sĩ
clinic=phòng khám
football=bóng đá
weeks=tuần (số nhiều)
real=thật sự
problem=vấn đề, chuyện rắc rối
grandmother=bà
company=công ty
buy=mua
sixty=sáu mươi
years=năm (số nhiều; sixty years old = sáu mươi tuổi)
cool=ngầu, tuyệt
mean=có ý nói (I mean = ý tớ là)
bread=bánh mì
sad=buồn
lunch=bữa trưa
eleven=mười một
twelve=mười hai
twenty=hai mươi (twenty past eleven = mười một giờ hai mươi)
past=quá, hơn (half past eleven = mười một rưỡi)
quarter=một phần tư; mười lăm phút (a quarter to eleven = mười một giờ kém mười lăm)
counter=quầy
tea=trà
notebook=sổ tay
little=nhỏ, bé
green=màu xanh lá
cook=đầu bếp; nấu ăn
newer=mới hơn
taste=nếm
hear=nghe thấy
young=trẻ
man=người đàn ông
psst=suỵt
neighbourhood=khu phố, hàng xóm láng giềng
map=bản đồ
maps=bản đồ (số nhiều)
star=ngôi sao
corner=góc (on the corner = ở góc phố)
dark=tối
belt=thắt lưng
second=thứ hai (the second key = chiếc chìa khoá thứ hai)
learn=học
excuse=xin lỗi (excuse me = xin lỗi, cho hỏi)
pen=cái bút
busy=bận
play=chơi
cap=mũ lưỡi trai
black=màu đen
delivery=việc giao hàng (delivery note = phiếu giao hàng)
deliveries=các chuyến giao hàng
anything=bất cứ thứ gì
lines=những vết, những đường kẻ
thin=mảnh, mỏng
trick=mánh, mẹo
job=công việc (my old job = công việc cũ của bác)
story=câu chuyện (a long story = chuyện dài lắm)
broken=bị vỡ, bị gãy
loose=lỏng
turns=vặn; rẽ
turn=vặn; rẽ
edge=mép, rìa
top=trên cùng (the top step = bậc trên cùng)
step=bậc thang
whoosh=vèo!
purpose=mục đích (on purpose = cố ý)
brighter=sáng hơn
bright=sáng
paper=tờ giấy
note=mảnh giấy ghi chú
directions=chỉ dẫn đường đi
back=mặt sau; phía sau (back door = cửa sau)
page=trang giấy
field=cánh đồng (Green Field = tên công ty rau)
crane=con hạc
third=thứ ba
white=màu trắng
yellow=màu vàng
word=từ, chữ
blue=màu xanh dương
box=cái hộp, cái thùng
catch=bắt
proof=bằng chứng
lie=lời nói dối
watches=trông coi, theo dõi
empty=trống không
pays=trả tiền
pay=trả tiền
faster=nhanh hơn
huff=hộc (tiếng thở dốc)
drops=đánh rơi
card=tấm thiếp (business card = danh thiếp)
business=kinh doanh (business card = danh thiếp)
assistant=trợ lý
works=làm việc
police=công an
careful=cẩn thận
nosy=tò mò, hay soi chuyện người khác
legs=đôi chân
team=đội, nhóm
right=đúng; bên phải
ginger=gừng
fish=cá
sauce=nước chấm (fish sauce = nước mắm)
leaves=những chiếc lá
price=giá tiền
bill=hoá đơn
flower=bông hoa (flower shop = cửa hàng hoa)
shop=cửa hàng
toy=đồ chơi (toy shop = cửa hàng đồ chơi)
pharmacy=hiệu thuốc
bank=ngân hàng
supermarket=siêu thị
lane=con hẻm, ngõ (back lane = hẻm sau)
shorter=ngắn hơn
towards=về phía
across=băng qua, sang bên kia
almost=gần như, sắp
money=tiền
wait=chờ, khoan đã
sits=ngồi
older=già hơn, cũ hơn
bigger=to hơn
heavier=nặng hơn
hotter=nóng hơn
better=tốt hơn, ngon hơn
hotels=khách sạn (số nhiều)
folds=gấp (giấy)
boats=con thuyền (số nhiều)
frogs=con ếch (số nhiều)
stars=ngôi sao (số nhiều)
secret=bí mật, bí quyết
think=nghĩ
way=con đường, lối đi
oops=ối
run=chạy
runs=chạy
thief=kẻ trộm
under=ở dưới
behind=phía sau
bag=cái bao, cái túi
kitchen=nhà bếp
dining=ăn uống (dining room = phòng ăn)
light=đèn, ánh sáng
above=ở phía trên
between=ở giữa (hai thứ)
along=dọc theo (go along = đi dọc theo)
biger=(viết sai) phải viết là bigger
breaks=làm vỡ
call=gọi điện
down=xuống
figure=hình dáng, bóng người
full=đầy
get=đi tới (How can I get to…? = Đi tới… thế nào?)
ha=ha (tiếng cười)
half=một nửa (half past eleven = mười một rưỡi)
head=cái đầu
hmph=hừ
how=thế nào; bao nhiêu (how much = bao nhiêu)
key=chìa khoá
left=bên trái (turn left = rẽ trái)
leg=cái chân
let=để (let's = chúng ta hãy; let me think = để bác nghĩ)
list=danh sách, bảng kê
makes=làm ra, gấp
many=nhiều
nine=chín
onto=vào, lên trên
pocket=túi áo, túi quần
saturday=thứ Bảy
tuesday=thứ Ba
sell=bán
shelf=cái kệ, cái giá
sit=ngồi
six=sáu
start=bắt đầu
stop=dừng lại
stops=dừng lại
than=hơn (dùng khi so sánh: older than = già hơn)
walk=đi bộ
wall=bức tường
`));
})();
