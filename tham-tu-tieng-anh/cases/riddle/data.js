// Side story "Phong's Riddles" — a "chuyện nhỏ" of about 5 minutes after the fun-park case (Global Success 6, Unit 3: My friends).
// Phong describes people at the school gate (looks, what they are doing right now, what they are like); the detective finds them.
// Present simple, have / has, the present continuous. No past tense. Script: docs/kich-ban/riddle.md. The story is in story.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.riddle = {
    id: 'riddle',
    title: 'Phong’s Riddles',
    titleVi: 'Phong đố mẹo',
    grade: 6, unit: 3, order: 3.5, side: true, size: 'mini', place: 'school', minutes: 5, cover: 'rd_badge',
    after: ['teddy'],
    focus: 'Tả ngoại hình (has long hair, is wearing…) · đang làm gì ngay lúc này (hiện tại tiếp diễn) · tính cách (kind, clever, creative, shy)',
    blurb: 'Tan học, Phong đứng chờ trước cổng trường với năm câu đố: bạn ấy tả một người, bạn phải tìm ra đó là ai.',
    start: { room: 'rd_gate', x: 8.6, y: 6.5 },
    names: ['Phong', 'Lan', 'Minh', 'Nam', 'Mai', 'Long', 'Hoa', 'Vy', 'Mr', 'Ms', 'Mrs', 'Xu', 'Dong'],
    ranks: [
      { min: 0, title: 'Người nghe đố' },
      { min: 60, title: 'Người giải đố' },
      { min: 80, title: 'Vua giải đố' },
      { min: 95, title: 'Thám tử có huy hiệu' },
    ],
  };

  const LOOK = TT.cast.looks;
  C.people = {
    phong: { name: 'Phong', role: 'Lớp 6B, “thám tử” tự xưng', about: 'Hôm nay Phong không đoán thủ phạm mà mang tới năm câu đố mẹo.', look: LOOK.phong },
    mai: { name: 'Ms. Mai', role: 'Cô chủ nhiệm lớp 6A', about: 'Cô lập Câu lạc bộ Thám tử. Cô hay cầm quyển sách tiếng Anh.', look: LOOK.mai },
    long: { name: 'Mr. Long', role: 'Bác bảo vệ trường', about: 'Chiều nào bác cũng đứng ở cổng trông các bạn ra về.', look: LOOK.long },
    hoa: { name: 'Mrs. Hoa', role: 'Cô thư viện', about: 'Cô đeo kính, tay lúc nào cũng có một quyển sách.', look: LOOK.hoa },
    lan: { name: 'Lan', role: 'Lớp 6A, bạn cùng lớp', about: 'Lan thích vẽ. Hôm nay bạn ấy mang giá vẽ ra cổng trường.', look: LOOK.lan },
    minh: { name: 'Minh', role: 'Lớp 6A, mê thể thao', about: 'Cao, khoẻ, lúc nào cũng có quả bóng bên cạnh.', look: LOOK.minh },
    nam: { name: 'Nam', role: 'Lớp 6A, mê rô-bốt', about: 'Đeo kính, đang đứng chờ mẹ đến đón.', look: LOOK.nam },
    vy: { name: 'Vy', role: 'Lớp 6B, bạn cùng lớp với Phong', about: 'Ít nói, rất thích gấp giấy.', look: LOOK.vy },
  };
  C.playerLooks = TT.cast.detectives;
  C.statements = {};

  // One outdoor place, 20 x 9 tiles: the pavement in front of the school gate. Its floor and its surroundings
  // are styles of this case (art.js). No doors: the whole story happens here.
  // The gate is in the middle of the top wall (x 8.5–11.5). Top left: a bicycle rack; top right: a sugar-cane juice cart;
  // bottom middle: a stone bench with paper stars; bottom right: Lan's easel; bottom left: Minh's ball.
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    rd_gate: {
      name: 'In front of the school gate', nameVi: 'Trước cổng trường', floor: 'riddle_pavement', wall: '#b9c7a0', outdoor: true, around: 'riddle_gate',
      doors: [],
      props: [
        P('riddle_bikes', 3.2, 1.7, 3.2, 0.9), P('riddle_cart', 17.3, 1.8, 2.2, 1),
        P('tree', 1.8, 4.6, 1.4, 1.4), P('tree', 18.3, 4.4, 1.4, 1.4),
        P('riddle_starbench', 12.2, 5.6, 2.4, 0.7), P('easel', 17.1, 6.1, 1, 1.2),
        P('ball', 4.6, 6.7, 0.4, 0.4, { flat: true }), P('bush', 6.3, 7.4, 1.6, 0.7), P('bush', 18.2, 7.4, 1.2, 0.7),
      ],
    },
  };

  C.clues = {
    rd_card: { en: 'Phong’s riddle card', vi: 'thẻ câu đố của Phong', desc: 'Five riddles. Five people. Phong describes a person, and the detective finds the person.', descVi: 'Năm câu đố. Năm người. Phong tả một người, thám tử tìm ra người đó.', where: 'School gate' },
    rd_badge: { en: 'detective badge', vi: 'huy hiệu thám tử', desc: 'A paper badge with a yellow star. It says: GOOD DETECTIVE. Phong draws it for the detective.', descVi: 'Một chiếc huy hiệu bằng giấy có ngôi sao vàng. Trên đó viết: THÁM TỬ GIỎI. Phong vẽ tặng thám tử.', where: 'School gate' },
  };
  C.docs = {};

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    riddle: V('riddle', '/ˈrɪdl/', 'câu đố', 'Phong has five riddles for you.', 'Phong có năm câu đố cho bạn.', ['riddles']),
    wear: V('wear', '/weə/', 'mặc, đội, đeo (quần áo, mũ, kính)', 'She is wearing a purple shirt.', 'Cô ấy đang mặc áo tím.', ['wears', 'wearing']),
    ponytail: V('ponytail', '/ˈpəʊniteɪl/', 'tóc buộc đuôi ngựa', 'Lan has a ponytail.', 'Lan buộc tóc đuôi ngựa.', ['ponytails']),
    creative: V('creative', '/kriˈeɪtɪv/', 'sáng tạo', 'Lan is creative. She paints beautiful pictures.', 'Lan rất sáng tạo. Bạn ấy vẽ những bức tranh đẹp.'),
    clever: V('clever', '/ˈklevə/', 'thông minh, giỏi', 'Ms. Mai is kind and clever.', 'Cô Mai tốt bụng và thông minh.'),
    shy: V('shy', '/ʃaɪ/', 'nhút nhát, hay ngại', 'Vy is shy. She doesn’t talk much.', 'Vy nhút nhát. Bạn ấy không nói nhiều.'),
    badge: V('badge', '/bædʒ/', 'huy hiệu', 'This is a detective badge.', 'Đây là một chiếc huy hiệu thám tử.', ['badges']),
  };

  const Q = (id, q, opts) => ({ id, type: 'mcq', q, opts: opts.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] })) });
  C.lessons = {
    now: {
      title: 'Hiện tại tiếp diễn: đang làm gì ngay lúc này',
      body: [
        'Nói việc đang xảy ra ngay lúc nói: am / is / are + động từ thêm -ing.',
        'I am listening. · He is playing. · She is painting. · They are talking.',
        'Hay đi với: now, right now (ngay bây giờ).',
        'Tả ngoại hình thì dùng have / has: She has long hair. (tóc dài lúc nào cũng thế)',
        'Tả quần áo đang mặc thì dùng is wearing: She is wearing a purple shirt. (hôm nay, lúc này)',
        'Kế hoạch đã định sẵn cũng dùng cách này: I am making new riddles tomorrow.',
      ],
      examples: [['He is playing with a ball.', 'Bạn ấy đang chơi với một quả bóng.'], ['She has a ponytail.', 'Bạn ấy buộc tóc đuôi ngựa.'], ['She is wearing an apron.', 'Bạn ấy đang đeo tạp dề.'], ['I am folding paper stars.', 'Tớ đang gấp sao giấy.']],
      quick: Q('rd_q_now', 'Ngay lúc này Minh đang chơi bóng. Chọn câu đúng.', [
        ['Minh is playing with a ball now.', 1],
        ['Minh playing with a ball now.', 'Câu thiếu “is”. Đang làm gì phải có am / is / are trước động từ -ing: Minh is playing.'],
        ['Minh is play with a ball now.', 'Sau “is” động từ phải thêm -ing: is playing, không phải is play.'],
      ]),
    },
  };

  // ---- this side story's part of the long story (cases/mua-1.js) --------------------------------------
  C.notes = [
    { id: 'rd_phong', thread: 'phong', text: 'Chuyện nhỏ trước cổng trường: Phong đố năm câu, em giải được cả năm (câu cuối tả chính em!). Phong nửa đùa nửa thật: “Cậu là thám tử giỏi… thỉnh thoảng thôi!”, rồi tặng em chiếc huy hiệu “GOOD DETECTIVE” tự tay vẽ. Hình như hai đứa sắp thành bạn rồi.' },
  ];

  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
busy=bận
card=tấm thẻ
describe=tả, miêu tả
riddles=câu đố (số nhiều)
everyone=mọi người
active=năng động, hiếu động
shirt=áo sơ mi, áo
red=màu đỏ
ball=quả bóng
find=tìm, tìm thấy
him=bạn ấy, anh ấy, ông ấy (con trai, đàn ông)
her=bạn ấy, cô ấy (con gái, phụ nữ); của bạn ấy, của cô ấy
lucky=may mắn
difficult=khó
apron=tạp dề
paint=vẽ, sơn (bằng màu)
painting=đang vẽ (bằng màu)
picture=bức tranh
hold=cầm, giữ
holding=đang cầm
purple=màu tím
kind=tốt bụng
english=tiếng Anh
fold=gấp (giấy)
folding=đang gấp
stars=ngôi sao (số nhiều)
star=ngôi sao
quiet=ít nói, yên lặng
last=cuối cùng
brave=dũng cảm
notebook=cuốn sổ tay
listening=đang nghe
drawing=vẽ (bằng bút chì, bút màu)
yellow=màu vàng
headband=băng đô, băng buộc đầu
funny=vui tính, buồn cười
loves=rất thích
win=thắng
making=đang làm
ten=mười
friends=bạn bè
maybe=có lẽ
just=chỉ
little=một chút (a little = một chút)
grey=màu xám, bạc (tóc)
cap=mũ lưỡi trai
watching=đang trông, đang xem
woman=người phụ nữ
glasses=kính đeo mắt
football=bóng đá
confident=tự tin
student=học sinh
near=gần
think=nghĩ
waiting=đang đợi
mum=mẹ
safely=an toàn
children=các cháu, trẻ em
library=thư viện
practice=bài luyện tập
pretty=xinh xắn
fast=nhanh
nice=hay, tốt, dễ thương
t=chữ T (T-shirt = áo phông)
tshirt=áo phông
ha=ha (tiếng cười)
late=muộn, trễ
wait=đợi, chờ
um=ừm (tiếng ngập ngừng)
green=màu xanh lá
sometimes=thỉnh thoảng, đôi khi
well=tốt, giỏi (well done = giỏi lắm); ừm, à (Well… = ừm…)
`));
})();
