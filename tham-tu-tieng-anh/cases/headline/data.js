// Side story "Thu Ha's Headlines" — a "chuyện nhỏ" of about 5 minutes after the bracelet case, Global Success 6, Unit 2.
// Present simple, there is / there are, prepositions of place, the possessive 's. No past tense.
// Thu Ha writes the next Bach Dang Street News in the city library; Muop has walked on her laptop and mixed up
// her headlines. A tiny thread for later: a paper crane drawn in blue ink in the corner of her photo.
// World data here; the story is in story.js, the pictures and the room's own looks in art.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.headline = {
    id: 'headline',
    title: 'Thu Ha’s Headlines',
    titleVi: 'Chị Thu Hà nhờ dịch tiêu đề',
    grade: 6, unit: 2, order: 2.5, side: true, size: 'mini', place: 'library', minutes: 5, cover: 'hl_draft',
    after: ['bracelet'],
    focus: 'Ôn Unit 2 · There is / There are · in, on, under, between, in front of · sở hữu cách ’s',
    blurb: 'Mèo Mướp nằm lên máy tính của chị Thu Hà, làm các tiêu đề báo rối tung. Giúp chị sửa lại trước khi báo in!',
    start: { room: 'hl_library', x: 10, y: 7.3 },
    names: ['Thu', 'Ha', 'Hoa', 'Lan', 'Muop', 'Hanh', 'Bach', 'Dang', 'Quach', 'Phat', 'Mr', 'Mrs', 'Ms'],
    ranks: [
      { min: 0, title: 'Bạn đọc nhí' },
      { min: 60, title: 'Trợ lý toà soạn' },
      { min: 85, title: 'Biên tập viên nhí' },
    ],
  };

  const LOOK = TT.cast.looks;
  C.people = {
    thuha: { name: 'Thu Ha', role: 'Phóng viên Báo Phố Bạch Đằng', about: 'Lúc nào cũng cầm máy ảnh. Chị đang viết số báo mới về những cửa hàng cũ trên phố Bạch Đằng.', look: LOOK.thuha },
    hoa: { name: 'Ms. Hoa', role: 'Cô thủ thư', about: 'Cô Hoa trông thư viện ở trường bạn. Thứ Bảy nào cô cũng đến phụ thư viện thành phố. Cô rất thích sự yên lặng.', look: LOOK.hoa },
  };
  C.playerLooks = TT.cast.detectives;
  C.statements = {};

  // One room, 20 x 9 tiles with a wall all round: the reading room of the city library. Its floor and wall
  // are this story's own (art.js), so it looks like no other place. Nobody walks out: there is no door.
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    hl_library: {
      name: 'City Library', nameVi: 'Thư viện thành phố', floor: 'headline_carpet', wall: '#dfe8d8', wallStyle: 'headline_papers',
      doors: [],
      props: [
        P('window', 3, 0.5, 2, 0.7, { flat: true }), P('window', 17, 0.5, 2, 0.7, { flat: true }),
        P('counter', 3.5, 2.6, 3, 0.9), P('plant', 1.5, 7.3, 0.8, 0.8), P('plant', 18.5, 7.3, 0.8, 0.8),
        P('shelf', 8.3, 1.5, 3, 1), P('shelf', 11.7, 1.5, 3, 1), P('shelf', 18.2, 3.6, 1, 3),
        P('headline_rack', 15.2, 1.6, 1.8, 0.9),
        P('rug', 10.5, 5, 7, 2.4, { flat: true }),
        P('table', 4.8, 6.4, 2.6, 1), P('table', 15.4, 6.4, 2.6, 1),
        P('chair', 7.8, 5.1, 0.7, 0.7),
      ],
    },
  };

  // Clue ids start with hl_: clue pictures of all cases share one table.
  C.clues = {
    hl_draft: { en: 'Thu Ha’s draft', vi: 'trang nháp của chị Thu Hà', desc: 'A page for the next Bach Dang Street News. The words of the headlines are in the wrong order. Muop’s footprints are on it too!', descVi: 'Một trang cho số báo tới của Báo Phố Bạch Đằng. Các chữ trong tiêu đề bị đảo lộn thứ tự. Trên đó còn có cả dấu chân của Mướp!', where: 'City Library' },
    hl_photo: { en: 'photo with a crane', vi: 'bức ảnh có hình con hạc', desc: 'Thu Ha’s photo of the old shops. The bookshop is between the bakery and the tea shop. In the corner, there is a small blue drawing of a paper crane.', descVi: 'Bức ảnh chị Thu Hà chụp các cửa hàng cũ. Hiệu sách ở giữa tiệm bánh và tiệm trà. Ở góc ảnh có một hình vẽ nhỏ bằng mực xanh: một con hạc giấy.', where: 'City Library' },
  };

  C.docs = {
    hl_page: {
      title: 'BACH DANG STREET NEWS', kind: 'poster',
      lines: [
        'THE OLD SHOPS OF BACH DANG STREET',
        'There are six old shops in our street.',
        'The bookshop is between the bakery and the tea shop.',
        'There are two big trees in front of the shops.',
        'The old clock is on the wall of the tea shop.',
        'Grandma Hanh’s bakery opens at six, from Tuesday to Sunday.',
        'Quach Phat Company wants to buy the street. What do the people say?',
      ],
      vi: ['BÁO PHỐ BẠCH ĐẰNG', 'NHỮNG CỬA HÀNG CŨ TRÊN PHỐ BẠCH ĐẰNG', 'Phố mình có sáu cửa hàng cũ.', 'Hiệu sách ở giữa tiệm bánh và tiệm trà.', 'Có hai cây to ở trước các cửa hàng.', 'Chiếc đồng hồ cũ ở trên tường của tiệm trà.', 'Tiệm bánh của bà Hạnh mở cửa lúc sáu giờ sáng, từ thứ Ba đến Chủ nhật.', 'Công ty Quách Phát muốn mua cả con phố. Người dân nói gì?'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    library: V('library', '/ˈlaɪbrəri/', 'thư viện', 'There are a lot of books in the library.', 'Trong thư viện có rất nhiều sách.', ['libraries']),
    reporter: V('reporter', '/rɪˈpɔːtə/', 'phóng viên', 'Thu Ha is a reporter.', 'Chị Thu Hà là phóng viên.', ['reporters']),
    newspaper: V('newspaper', '/ˈnjuːzpeɪpə/', 'tờ báo', 'My grandpa reads the newspaper every morning.', 'Sáng nào ông tớ cũng đọc báo.', ['newspapers']),
    headline: V('headline', '/ˈhedlaɪn/', 'tiêu đề (bài báo)', 'The headline is at the top of the page.', 'Tiêu đề ở trên cùng của trang báo.', ['headlines']),
    photo: V('photo', '/ˈfəʊtəʊ/', 'bức ảnh', 'There is a photo of my family on the wall.', 'Có một bức ảnh gia đình tớ ở trên tường.', ['photos']),
    corner: V('corner', '/ˈkɔːnə/', 'góc', 'The plant is in the corner of the room.', 'Chậu cây ở trong góc phòng.', ['corners']),
    drawing: V('drawing', '/ˈdrɔːɪŋ/', 'hình vẽ, bức vẽ', 'There is a drawing of a cat on the paper.', 'Trên tờ giấy có hình vẽ một con mèo.', ['drawings']),
  };

  // One short review of the Unit 2 grammar the headlines need.
  C.lessons = {
    hl_rev: {
      title: 'Ôn nhanh: There is / There are',
      body: [
        'There is + MỘT vật: There is a clock on the wall.',
        'There are + NHIỀU vật: There are two trees in front of the shops.',
        'Muốn biết dùng cái nào, hãy nhìn danh từ đứng ngay sau: một cái hay nhiều cái?',
        'Giới từ chỉ nơi chốn hay đi kèm: in, on, under, next to, between, in front of.',
      ],
      examples: [['There is a bookshop in our street.', 'Phố mình có một hiệu sách.'], ['There are six old shops in our street.', 'Phố mình có sáu cửa hàng cũ.'], ['There is a clock on the wall.', 'Có một chiếc đồng hồ ở trên tường.']],
      quick: { id: 'hl_q_rev', type: 'mcq', q: 'Trên tường tiệm trà có MỘT chiếc đồng hồ cũ. Chọn câu đúng.', opts: [
        { t: 'There is an old clock on the wall.', ok: true },
        { t: 'There are an old clock on the wall.', why: 'Chỉ có MỘT chiếc đồng hồ nên dùng “There is”. “There are” đi với nhiều vật.' },
        { t: 'There is an old clock under the wall.', why: '“under” là ở dưới. Đồng hồ treo trên tường thì dùng “on the wall”.' },
      ] },
    },
  };

  // ---- this story's part of the long story (cases/mua-1.js): one note for the board, no crane, no news ----
  C.notes = [
    { id: 'hl_thuha', thread: 'thuha', text: 'Thư viện, sáng thứ Bảy: ở góc bức ảnh các cửa hàng cũ trên trang nháp của chị Thu Hà có một con hạc giấy nhỏ vẽ bằng mực xanh. Chị nói không phải chị vẽ. Nhưng bút của chị cũng màu xanh… Cặp và giấy tờ của chị để trên bàn cả buổi sáng, ai đi qua cũng thấy.' },
  ];

  // Words of this story on top of the shared dictionary.
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
shh=suỵt (giữ yên lặng)
laptop=máy tính xách tay
loves=rất thích, mê
bakery=tiệm bánh
bookshop=hiệu sách
shop=cửa hàng
shops=các cửa hàng
street=con phố
six=sáu
tuesday=thứ Ba
trees=cây (số nhiều)
tree=cái cây
clock=đồng hồ (treo tường)
wall=bức tường
page=trang (sách, báo)
pages=các trang
draft=bản nháp
footprint=dấu chân
crane=con hạc
paper=giấy
little=nhỏ, bé
picture=bức tranh, bức ảnh
saturdays=các ngày thứ Bảy (on Saturdays = thứ Bảy nào cũng)
pen=cái bút
pens=những cái bút
lot=nhiều (a lot of = rất nhiều)
helper=người giúp đỡ
buy=mua
wants=muốn
over=ở bên kia (over here = đằng này)
next=tới, kế tiếp
between=ở giữa (hai thứ)
in front of=ở phía trước
front=phía trước
changes=thay đổi, đổi
children=trẻ em, bọn trẻ
city=thành phố
hears=nghe thấy
many=nhiều
plant=cái cây, chậu cây
saturday=thứ Bảy
save=cứu, giữ gìn
sits=ngồi, nằm (lên)
top=phía trên cùng (at the top of = ở trên cùng của)
vietnamese=tiếng Việt; người Việt
wrong=sai
`));
})();
