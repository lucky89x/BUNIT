// Case "The Bracelet in the Locked Room" — a short case (about 30 minutes) for Global Success 6, Unit 2: My House.
// Present simple only; rooms and furniture, prepositions of place, there is / there are, the possessive 's.
// World data: people, rooms, clues, documents, vocabulary, lessons, and this case's part of the long story
// (cases/mua-1.js). The story itself is in story.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.bracelet = {
    id: 'bracelet',
    title: 'The Bracelet in the Locked Room',
    titleVi: 'Chiếc vòng trong phòng khoá kín',
    grade: 6, unit: 2, order: 2, size: 'short', place: 'bakery', minutes: 30, cover: 'br_window',
    after: ['pencil'],
    focus: 'Phòng và đồ đạc trong nhà · in, on, under, next to, behind, between · There is / There are · sở hữu cách ’s',
    blurb: 'Chủ nhật ở nhà Lan trên phố Bạch Đằng. Chiếc vòng ngọc của bà biến mất khỏi căn phòng khoá kín. Ai vào được?',
    start: { room: 'living', x: 10, y: 5.6 },
    culprit: 'muop',
    names: ['Lan', 'Phong', 'Tuan', 'Thu', 'Ha', 'Muop', 'Hanh', 'Bach', 'Dang', 'Quach', 'Phat', 'Mr', 'Mrs', 'SAVE'],
    ranks: [
      { min: 0, title: 'Thám tử tập sự' },
      { min: 150, title: 'Thám tử nhí' },
      { min: 215, title: 'Thám tử tài ba' },
      { min: 255, title: 'Thám tử lừng danh' },
    ],
  };

  const LOOK = TT.cast.looks;
  C.people = {
    lan: { name: 'Lan', role: 'Lớp 6A, bạn cùng lớp', about: 'Nhà Lan có tiệm bánh trên phố Bạch Đằng, ngay cạnh nhà bạn. Lan mời bạn tới chơi.', look: LOOK.lan },
    hanh: { name: 'Grandma Hanh', role: 'Bà nội của Lan', about: 'Bà quý chiếc vòng ngọc lắm: đó là quà của ông. Sáng nào bà cũng để nó trên cái bàn cạnh cửa sổ.', look: LOOK.hanh },
    phong: { name: 'Phong', role: 'Lớp 6B, hàng xóm của Lan, tự nhận là thám tử', about: 'Đoán rất nhanh, nhưng chưa chắc đã đúng.', look: LOOK.phong },
    tuan: { name: 'Tuan', role: 'Anh họ của Lan, 15 tuổi', suspect: true, about: 'Chủ nhật nào anh cũng sang phụ tiệm bánh. Anh đang muốn có một cái điện thoại mới.', look: LOOK.tuan },
    thuha: { name: 'Thu Ha', role: 'Phóng viên trẻ', suspect: true, about: 'Một người lạ đứng ngoài vườn với chiếc máy ảnh, ngay gần cửa sổ phòng bà.', look: LOOK.thuha },
    muop: { name: 'Muop', role: 'Con mèo mướp của Lan', suspect: true, about: 'Thích cá, thích ngủ, và thích những chỗ yên tĩnh.', look: LOOK.muop },
  };
  C.playerLooks = TT.cast.detectives;
  C.statements = {};

  // Rooms are 20 x 9 tiles with a wall all round (see cases/trophy/data.js for the shapes).
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    living: {
      name: 'Living room', nameVi: 'Phòng khách', floor: 'gachbong', wall: '#efe2c9', wallStyle: 'stripes',
      doors: [
        { x: 4, y: 0, to: 'bedroom', tx: 4, ty: 7, label: "Grandma's bedroom" }, { x: 19, y: 4, to: 'kitchen', tx: 1, ty: 4, label: 'Kitchen' },
        { x: 10, y: 8, to: 'garden', tx: 10, ty: 1, label: 'Garden' },
      ],
      props: [
        P('rug', 10, 4.4, 7, 2.2, { flat: true }), P('sofa', 10, 1.9, 4.2, 1.1), P('lamp', 13.2, 1.7, 0.7, 0.7),
        P('photos', 10, 0.5, 2.6, 0.7, { flat: true }), P('window', 15.8, 0.5, 2, 0.7, { flat: true }),
        P('plant', 1.5, 1.5, 0.8, 0.8), P('plant', 18.4, 7.3, 0.8, 0.8), P('shelf', 1.5, 5.2, 1, 2.4),
      ],
    },
    kitchen: {
      name: 'Kitchen', nameVi: 'Nhà bếp', floor: 'checker', wall: '#dfe9e4', wallStyle: 'tiles',
      doors: [{ x: 0, y: 4, to: 'living', tx: 18, ty: 4, label: 'Living room' }],
      props: [
        P('sink', 5, 1.6, 2, 1), P('kcounter', 8.4, 1.6, 3.4, 0.9), P('fridge', 16.8, 1.5, 1.3, 1),
        P('window', 8.4, 0.5, 2, 0.7, { flat: true }), P('ktable', 9, 5.6, 3.2, 1.3), P('stool', 6.6, 5.6, 0.7, 0.7), P('stool', 11.4, 5.6, 0.7, 0.7),
        P('plant', 18.4, 7.3, 0.8, 0.8),
      ],
    },
    bedroom: {
      name: "Grandma's bedroom", nameVi: 'Phòng ngủ của bà', floor: 'planks', wall: '#efe4ef', wallStyle: 'floral',
      doors: [{ x: 4, y: 8, to: 'living', tx: 4, ty: 1, label: 'Living room' }],
      props: [
        P('rug', 9, 5, 6, 2, { flat: true }), P('bed', 4.6, 2.2, 3.6, 1.5), P('lamp', 7.3, 1.7, 0.7, 0.7), P('drawers', 9.4, 1.6, 1.8, 0.9),
        P('plant', 18.4, 7.3, 0.8, 0.8), P('photos', 4.6, 0.5, 2.4, 0.7, { flat: true }),
      ],
    },
    garden: {
      name: 'Garden', nameVi: 'Vườn sau nhà', floor: 'grass', wall: '#b9c7a0', outdoor: true, around: 'house', windows: [4, 7.4],
      doors: [{ x: 10, y: 0, to: 'living', tx: 10, ty: 7, label: 'House' }],
      props: [
        P('path', 10, 2.4, 2, 2.8, { flat: true }), P('path', 9, 4.4, 14, 1.2, { flat: true }),
        P('tree', 2.6, 2, 1.4, 1.4), P('tree', 17.6, 6.6, 1.4, 1.4), P('bush', 5.6, 1.4, 1.6, 0.7), P('bush', 12.6, 1.4, 1.4, 0.7),
        P('bench', 4.6, 6.8, 2.4, 0.7), P('bush', 12, 7.2, 1.6, 0.7),
      ],
    },
  };

  // Clue ids start with br_: clue pictures of all cases share one table.
  C.clues = {
    br_window: { en: 'window with bars', vi: 'cửa sổ có song sắt', desc: 'The window of Grandma’s bedroom is open. There are bars on it. A person can’t go between the bars.', descVi: 'Cửa sổ phòng ngủ của bà đang mở. Cửa sổ có song sắt. Một người không thể chui qua giữa các song sắt.', where: "Grandma's bedroom" },
    br_key: { en: 'second key', vi: 'chiếc chìa khoá thứ hai', desc: 'The second key is in the cupboard, behind the cups. There is a lot of dust on it. Nobody uses this key.', descVi: 'Chiếc chìa khoá thứ hai ở trong tủ bếp, sau mấy cái cốc. Trên đó có rất nhiều bụi. Không ai dùng chiếc chìa khoá này cả.', where: 'Kitchen' },
    br_photo: { en: 'Thu Ha’s photo', vi: 'bức ảnh của chị Thu Hà', desc: 'A photo from this morning. There is an orange cat between the bars of the window.', descVi: 'Một bức ảnh chụp sáng nay. Có một con mèo màu cam ở giữa các song cửa sổ.', where: 'Garden' },
    br_crane: { en: 'paper crane', vi: 'con hạc giấy', desc: 'A white paper crane next to the window, in the garden. There is a word on it in blue: SAVE. There are small white footprints next to it too.', descVi: 'Một con hạc giấy trắng cạnh cửa sổ, ở ngoài vườn. Trên đó có một chữ viết bằng mực xanh: SAVE (cứu, giữ gìn). Cạnh nó còn có mấy dấu chân nhỏ màu trắng.', where: 'Garden' },
    br_flour: { en: 'flour on the floor', vi: 'bột mì trên sàn', desc: 'There is flour on the kitchen floor. There are small footprints in the flour: a cat’s footprints.', descVi: 'Có bột mì trên sàn bếp. Trong bột có những dấu chân nhỏ: dấu chân của một con mèo.', where: 'Kitchen' },
    br_bracelet: { en: 'Grandma’s bracelet', vi: 'chiếc vòng tay của bà', desc: 'The bracelet is in the vase. There are small white footprints on the table, next to the vase.', descVi: 'Chiếc vòng ở trong lọ hoa. Trên bàn, cạnh lọ hoa, có những dấu chân nhỏ màu trắng.', where: "Grandma's bedroom" },
  };

  C.docs = {
    br_letter: {
      title: 'QUACH PHAT COMPANY', kind: 'notice',
      lines: [
        'Dear family,',
        'We want to buy your house and your bakery.',
        'We want to buy all the old shops in Bach Dang Street.',
        'There is a plan for a big shopping centre here.',
        'Please call us.',
        'Mr. Quach',
      ],
      vi: ['CÔNG TY QUÁCH PHÁT', 'Kính gửi gia đình,', 'Chúng tôi muốn mua ngôi nhà và tiệm bánh của gia đình.', 'Chúng tôi muốn mua tất cả các cửa hàng cũ trên phố Bạch Đằng.', 'Ở đây đã có kế hoạch xây một trung tâm thương mại lớn.', 'Xin hãy gọi cho chúng tôi.', 'Ông Quách'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    bracelet: V('bracelet', '/ˈbreɪslət/', 'vòng tay', 'Grandma has a green bracelet.', 'Bà có một chiếc vòng tay màu xanh.', ['bracelets']),
    living_room: V('living room', '/ˈlɪvɪŋ ruːm/', 'phòng khách', 'The sofa is in the living room.', 'Ghế sofa ở trong phòng khách.', ['living rooms']),
    bedroom: V('bedroom', '/ˈbedruːm/', 'phòng ngủ', 'My bedroom is small.', 'Phòng ngủ của tớ nhỏ.', ['bedrooms']),
    kitchen: V('kitchen', '/ˈkɪtʃɪn/', 'nhà bếp', 'Mum is in the kitchen.', 'Mẹ đang ở trong bếp.', ['kitchens']),
    sofa: V('sofa', '/ˈsəʊfə/', 'ghế sofa', 'The cat is on the sofa.', 'Con mèo ở trên ghế sofa.', ['sofas']),
    wardrobe: V('wardrobe', '/ˈwɔːdrəʊb/', 'tủ quần áo', 'My clothes are in the wardrobe.', 'Quần áo của tớ ở trong tủ quần áo.', ['wardrobes']),
    chest_of_drawers: V('chest of drawers', '/ˌtʃest əv ˈdrɔːz/', 'tủ ngăn kéo', 'The lamp is on the chest of drawers.', 'Cái đèn ở trên tủ ngăn kéo.', ['chests of drawers']),
    cupboard: V('cupboard', '/ˈkʌbəd/', 'tủ bếp, tủ chén', 'The cups are in the cupboard.', 'Mấy cái cốc ở trong tủ bếp.', ['cupboards']),
    fridge: V('fridge', '/frɪdʒ/', 'tủ lạnh', 'The fish is in the fridge.', 'Cá ở trong tủ lạnh.', ['fridges']),
    vase: V('vase', '/vɑːz/', 'lọ hoa', 'There are flowers in the vase.', 'Có hoa ở trong lọ.', ['vases']),
    key: V('key', '/kiː/', 'chìa khoá', 'I have a key for the door.', 'Tớ có chìa khoá cửa.', ['keys']),
    footprint: V('footprint', '/ˈfʊtprɪnt/', 'dấu chân', 'There are footprints on the floor.', 'Có những dấu chân trên sàn.', ['footprints']),
    next_to: V('next to', '/ˈnekst tə/', 'bên cạnh', 'The table is next to the window.', 'Cái bàn ở cạnh cửa sổ.'),
    behind: V('behind', '/bɪˈhaɪnd/', 'đằng sau', 'The key is behind the cups.', 'Chìa khoá ở sau mấy cái cốc.'),
    between: V('between', '/bɪˈtwiːn/', 'ở giữa (hai thứ)', 'The bowl is between the fridge and the cupboard.', 'Cái bát ở giữa tủ lạnh và tủ bếp.'),
    in_front_of: V('in front of', '/ɪn ˈfrʌnt əv/', 'đằng trước', 'The cat is in front of the sofa.', 'Con mèo ở trước ghế sofa.'),
  };

  const L = (title, body, examples, quick) => ({ title, body, examples, quick });
  const Q = (id, q, opts) => ({ id, type: 'mcq', q, opts: opts.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] })) });
  C.lessons = {
    place: L('Giới từ chỉ nơi chốn', [
      'Các từ này cho biết một vật ở đâu so với vật khác.',
      'in = ở trong · on = ở trên (chạm vào mặt) · under = ở dưới',
      'next to = bên cạnh · behind = đằng sau · in front of = đằng trước',
      'between = ở giữa hai thứ: between the fridge and the cupboard',
      'Cách hỏi: Where is the cat? — It is under the table.',
    ], [['The bracelet is on the table.', 'Chiếc vòng ở trên bàn.'], ['The table is next to the window.', 'Cái bàn ở cạnh cửa sổ.'], ['The key is behind the cups.', 'Chìa khoá ở sau mấy cái cốc.'], ['The cat is under the bed.', 'Con mèo ở dưới gầm giường.']],
    Q('bq_place', 'Con mèo nằm dưới gầm bàn. Chọn câu đúng.', [['The cat is under the table.', 1], ['The cat is on the table.', '“on” là ở trên mặt bàn. Ở dưới gầm bàn là “under”.'], ['The cat is next to the table.', '“next to” là bên cạnh. Ở dưới gầm bàn là “under”.']])),
    there: L('There is / There are', [
      'Dùng để nói ở một nơi có cái gì.',
      'There is + một vật (số ít): There is a vase on the table.',
      'There are + nhiều vật (số nhiều): There are two lamps in the bedroom.',
      'Thứ không đếm được (bột, bụi, nước, cá để ăn…) cũng dùng There is: There is flour on the floor.',
      'Phủ định: There isn’t a TV. · There aren’t any chairs.',
      'Câu hỏi: Is there a key? — Yes, there is. / No, there isn’t.',
    ], [['There is a sofa in the living room.', 'Có một cái ghế sofa trong phòng khách.'], ['There are flowers in the vase.', 'Có hoa ở trong lọ.'], ['Is there a second key?', 'Có chiếc chìa khoá thứ hai không?'], ['There isn’t a bracelet on the table.', 'Không có chiếc vòng nào trên bàn.']],
    Q('bq_there', 'Trong phòng có HAI cái đèn. Chọn câu đúng.', [['There are two lamps in the room.', 1], ['There is two lamps in the room.', 'Hai cái đèn là số nhiều nên dùng “There are”. “There is” không đi với nhiều vật.'], ['There two lamps in the room.', 'Câu thiếu động từ. Với nhiều vật, ta nói “There are…”.']])),
    poss: L('Sở hữu cách: ’s', [
      'Thêm ’s sau tên người (hoặc con vật) để nói vật đó là của ai.',
      'Lan’s cat = con mèo của Lan · Grandma’s bedroom = phòng ngủ của bà',
      'Thứ tự ngược với tiếng Việt: người có vật đứng TRƯỚC, vật đứng SAU.',
      'Đừng nhầm với ’s viết tắt của “is”: Lan’s happy = Lan is happy.',
    ], [['This is Lan’s house.', 'Đây là nhà của Lan.'], ['Muop is Lan’s cat.', 'Mướp là con mèo của Lan.'], ['Tuan is Lan’s cousin.', 'Anh Tuấn là anh họ của Lan.'], ['Where is Grandma’s bracelet?', 'Chiếc vòng của bà đâu rồi?']],
    Q('bq_poss', 'Muốn nói “con mèo của Lan”, câu nào đúng?', [['Lan’s cat', 1], ['cat’s Lan', 'Người có vật đứng trước: Lan’s. Vật (cat) đứng sau.'], ['Lan cat', 'Thiếu ’s. Muốn nói “của Lan” phải viết Lan’s.']])),
  };

  // ---- this case's part of the long story (cases/mua-1.js) -------------------------------------------
  C.crane = { n: 1, word: 'SAVE' };
  C.notes = [
    { id: 'br_crane1', thread: 'cranes', text: 'Con hạc giấy đầu tiên: nằm cạnh cửa sổ phòng bà của Lan, phía ngoài vườn. Trên cánh có chữ SAVE. Không phải của chị Thu Hà. Ai gấp? Và “cứu” cái gì?' },
    { id: 'br_bakery', thread: 'bakery', text: 'Nhà Lan nhận được thư của Công ty Quách Phát hỏi mua cả nhà lẫn tiệm bánh. Bố Lan không bán: “Đây là nhà của chúng ta.”' },
    { id: 'br_quach', thread: 'quach', text: 'Công ty Quách Phát muốn mua tất cả cửa hàng cũ trên phố Bạch Đằng để xây một trung tâm thương mại lớn. Người ký thư: ông Quách.' },
    { id: 'br_phong', thread: 'phong', text: 'Vụ chiếc vòng: Phong đoán sai hai lần, hết đổ cho anh Tuấn lại đổ cho chị Thu Hà. Nhưng bạn ấy biết xin lỗi. “Lần sau tớ thắng!”' },
    { id: 'br_thuha', thread: 'thuha', text: 'Chị Thu Hà là phóng viên, đang chụp ảnh những ngôi nhà cũ trên phố Bạch Đằng. Bức ảnh của chị giúp em phá án. Chị viết bài về em trên báo.' },
  ];
  C.links = [['bakery', 'quach'], ['cranes', 'bakery']];
  C.news = {
    no: 1, by: 'Thu Ha', picture: 'br_photo',
    headline: 'Cat “Takes” Grandma’s Bracelet!', headlineVi: 'Mèo “lấy” vòng tay của bà!',
    lines: [
      ['There is a new detective in Bach Dang Street.', 'Phố Bạch Đằng có một thám tử mới.'],
      ['Grandma Hanh’s bracelet is not in her bedroom. The door is locked!', 'Chiếc vòng của bà Hạnh không còn trong phòng ngủ. Cửa thì khoá!'],
      ['The detective finds small white footprints on the table.', 'Thám tử tìm thấy những dấu chân nhỏ màu trắng trên bàn.'],
      ['The bracelet is in the vase. Muop the cat is very sorry!', 'Chiếc vòng ở trong lọ hoa. Mèo Mướp rất hối lỗi!'],
      ['But whose paper crane is next to the window?', 'Nhưng con hạc giấy cạnh cửa sổ là của ai?'],
    ],
    next: 'Số sau: Công ty Quách Phát muốn mua cả dãy phố cũ. Người dân phố Bạch Đằng nói gì?',
  };

  // Words of this case on top of the shared dictionary.
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
lock=khoá (cửa) lại
locked=đã khoá, bị khoá
pocket=túi áo, túi quần
second=thứ hai (the second key = chiếc chìa khoá thứ hai)
fifteen=mười lăm
sundays=các ngày Chủ nhật (on Sundays = Chủ nhật nào cũng)
fish=cá
feet=bàn chân (số nhiều của foot)
meow=meo (tiếng mèo kêu)
bars=song sắt, chấn song (số nhiều)
clothes=quần áo
wash=rửa, giặt
dishes=bát đĩa
carry=bê, mang
bread=bánh mì
cups=cái cốc, cái tách (số nhiều)
dust=bụi
bowl=cái bát
flour=bột mì
floor=sàn nhà
through=xuyên qua, qua
bird=con chim
crane=con hạc
thief=kẻ trộm
plan=kế hoạch
shopping=mua sắm (shopping centre = trung tâm thương mại)
centre=trung tâm
call=gọi điện
orange=màu cam
green=màu xanh lá
lamp=cái đèn
lamps=cái đèn (số nhiều)
flower=bông hoa
bench=ghế dài
snow=tuyết
inside=ở bên trong
save=cứu, giữ gìn
`));
})();
