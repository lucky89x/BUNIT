// Side story "The Bad Review" — a "chuyện nhỏ" of about 5 minutes after the stone case, Global Success 6, Unit 5.
// Present simple and continuous, there is / there are, countable and uncountable nouns (a, many, much, a lot of,
// How many), must / mustn't. No past tense.
// Someone pins a fake bad review of Grandma Hanh's bakery on the board by its door. The writer has never been
// inside: the review says he buys cakes on a Monday (the bakery is closed) and sees a dog (pets mustn't come in).
// A small thread for later: a man in a big helmet pays for bad reviews of the old shops in Bach Dang Street.
// Rewritten for "Tự điều tra" (rev 1, docs/cach-choi-tu-dieu-tra.md): nobody says where to go, clue cards say only
// what the eye sees, the child shows the yellow card to Sang ("Đưa ra…"), and the decision takes two cards of
// different kinds. Grandma Hanh is the grown-up who gives the hints here ("Hỏi bà Hạnh").
// World data here; the story is in story.js, the pictures and the rooms' own looks in art.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.review = {
    id: 'review',
    title: 'The Bad Review',
    titleVi: 'Lời chê bịa đặt',
    grade: 6, unit: 5, order: 5.5, side: true, size: 'mini', place: 'bakery', minutes: 5, cover: 'rv_card',
    after: ['stone'],
    tuDieuTra: true, rev: 1,
    hintBy: 'hanh', hintName: 'bà Hạnh',
    focus: 'Ôn Unit 5 · danh từ đếm được / không đếm được · many, much, a lot of · must / mustn’t',
    blurb: 'Ai đó ghim lên bảng trước tiệm bánh nhà Lan một lời chê toàn chuyện bịa: bánh cũ, đầy bụi, đầy ruồi, lại còn có chó! Ai đã viết?',
    start: { room: 'rv_street', x: 7.5, y: 4.2 },
    culprit: 'sang',
    names: ['Lan', 'Hanh', 'Tam', 'Kim', 'Sang', 'Muop', 'Mai', 'Bach', 'Dang', 'Mr', 'Mrs', 'Ms', 'VND'],
    ranks: [
      { min: 0, title: 'Thám tử tập sự' },
      { min: 60, title: 'Thám tử nhí' },
      { min: 85, title: 'Thám tử tinh mắt' },
      { min: 100, title: 'Thám tử lừng danh' },
    ],
  };

  // Three people only this story has. (Black cap like Khang's, but a blue shirt and no dark jacket.)
  const looks = TT.cast.looks;
  looks.ongtam = looks.ongtam || { sex: 'm', skin: '#e0b088', hair: '#d6d6dc', style: 'short', shirt: '#b89a6a', pants: '#4a4238', adult: true, glasses: true, moustache: true };
  looks.cokim = looks.cokim || { sex: 'f', skin: '#f1c9a0', hair: '#2a1d16', style: 'long', shirt: '#3f9a7a', pants: '#3b3a4a', adult: true, apron: '#eef4e4' };
  looks.sang = looks.sang || { sex: 'm', skin: '#e4b48a', hair: '#15110e', style: 'cap', hat: '#16171b', shirt: '#4d6fb0', pants: '#2b2f3a', adult: true };

  C.people = {
    lan: { name: 'Lan', role: 'Lớp 6A, nhà có tiệm bánh', about: 'Lan rất thương bà. Ai chê tiệm bánh là Lan buồn cả ngày.', look: looks.lan },
    hanh: { name: 'Grandma Hanh', role: 'Bà nội của Lan, chủ tiệm bánh', about: 'Sáng nào bà cũng làm bánh từ sớm. Tiệm của bà sạch bong, và bà rất nghiêm với nội quy.', look: looks.hanh },
    muop: { name: 'Muop', role: 'Con mèo mướp của Lan', about: 'Không được vào tiệm bánh, nên Mướp ngủ ngoài vỉa hè. Rất thích nằm lên giấy tờ của người khác.', look: looks.muop },
    ongtam: { name: 'Mr. Tam', role: 'Khách quen khó tính', suspect: true, about: 'Sáng nào cũng mua bánh mì, và sáng nào cũng chê “nóng quá!”. Khó tính nhất phố.', look: looks.ongtam },
    cokim: { name: 'Mrs. Kim', role: 'Chủ quán trà gần tiệm bánh', suspect: true, about: 'Quán trà của cô cũng có bán bánh. Cô có muốn khách của tiệm bánh sang quán mình không?', look: looks.cokim },
    sang: { name: 'Sang', role: 'Anh thanh niên đội mũ đen', suspect: true, about: 'Ngày nào cũng ngồi ở ghế dài trước tiệm, nhìn các cửa hàng và viết vào một cuốn sổ.', look: looks.sang },
  };
  C.playerLooks = TT.cast.detectives;
  // What people say that goes into the notebook (cards to compare for "Hỏi bà Hạnh").
  C.statements = {
    tam_monday: { who: 'ongtam', en: 'On Mondays I am sad. The bakery is closed.', vi: 'Thứ Hai nào tôi cũng buồn. Tiệm bánh đóng cửa.' },
    kim_bench: { who: 'cokim', en: 'That young man sits on the bench every day. He looks at the shops and writes in a notebook.', vi: 'Anh thanh niên ấy ngày nào cũng ngồi ở ghế dài, nhìn các cửa hàng rồi viết vào một cuốn sổ.' },
    sang_never: { who: 'sang', en: 'I never go into that bakery. I don’t like bread.', vi: 'Anh chẳng bao giờ vào tiệm đó. Anh không thích bánh mì.' },
  };

  // Two places, 20 x 9 tiles with a wall all round (see cases/trophy/data.js). Each has a floor and a wall or
  // surrounding of this story's own (art.js), so they look like no other place.
  // rv_street: the pavement in front of the bakery. Along the top: the bakery (door at x 6, the review board
  //   right of it), a small bookshop, then Mrs. Kim's tea shop on the right with a low tea table in front.
  //   At the bottom: a wooden bench, Muop asleep by it, a tree in each bottom corner; the road is below.
  // rv_shop: inside the bakery. Top: the bread shelf (left), the glass cake case (middle), the rules on the wall
  //   and the till (right). Customers' tables in the room; the door out at the bottom.
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    rv_street: {
      name: 'In front of the bakery', nameVi: 'Vỉa hè trước tiệm bánh', floor: 'review_pavement', wall: '#e9d7b0', outdoor: true, around: 'review_street',
      doors: [{ x: 6, y: 0, to: 'rv_shop', tx: 10, ty: 7, label: 'Bakery' }],
      props: [
        P('review_teatable', 15.2, 3.6, 2, 1),
        P('bench', 13.6, 7, 2.4, 0.7), P('tree', 18, 6.6, 1.4, 1.4), P('tree', 2, 6.6, 1.4, 1.4), P('plant', 1.6, 1.8, 0.8, 0.8), P('plant', 7.7, 1.5, 0.8, 0.8),
        P('cat', 15.4, 7.3, 0.9, 0.5, { flat: true }),
      ],
    },
    rv_shop: {
      name: 'Hanh’s Bakery', nameVi: 'Trong tiệm bánh', floor: 'review_tiles', wall: '#f3e6cc', wallStyle: 'review_wall',
      doors: [{ x: 10, y: 8, to: 'rv_street', tx: 6, ty: 1, label: 'Street' }],
      props: [
        P('review_breadshelf', 3.4, 1.5, 3.2, 1), P('review_cakecase', 9, 2, 4.2, 1.1),
        P('review_cafetable', 13.4, 5.8, 2.2, 1), P('plant', 1.6, 7.2, 0.8, 0.8), P('plant', 18.4, 7.2, 0.8, 0.8),
        P('window', 6.2, 0.5, 1.8, 0.7, { flat: true }),
      ],
    },
  };

  // Clue ids start with rv_: clue pictures of all cases share one table.
  C.clues = {
    rv_card: { en: 'the yellow card', vi: 'tấm thiệp vàng', desc: 'A bad review on the board of the bakery: old bread, a lot of dust, many flies and a big dog. The writer says: “I buy ten cakes here every Monday morning.” There is no name on it.', descVi: 'Một lời chê trên bảng nhận xét của tiệm bánh: bánh mì cũ, rất nhiều bụi, rất nhiều ruồi và một con chó to. Người viết nói: “Sáng thứ Hai nào tôi cũng mua mười cái bánh ở đây.” Không có tên người viết.', where: 'In front of the bakery' },
    rv_sign: { en: 'the shop rules', vi: 'bảng nội quy của tiệm', desc: 'The bakery is open from Tuesday to Sunday. It is closed on Mondays. You mustn’t bring pets into the shop.', descVi: 'Tiệm bánh mở cửa từ thứ Ba đến Chủ nhật. Thứ Hai tiệm đóng cửa. Không được mang thú cưng vào tiệm.', where: 'Hanh’s Bakery' },
    rv_book: { en: 'the book of regular customers', vi: 'sổ khách quen', desc: 'Mr. Tam: two loaves of bread, every morning. Mrs. Kim (tea shop): thirty cakes, every morning. Ms. Mai: one big cake, on Saturdays.', descVi: 'Ông Tâm: hai ổ bánh mì, mỗi sáng. Cô Kim (quán trà): ba mươi cái bánh, mỗi sáng. Cô Mai: một cái bánh to, thứ Bảy.', where: 'Hanh’s Bakery' },
    rv_note: { en: 'Sang’s notebook', vi: 'cuốn sổ của anh Sang', desc: 'There are some yellow cards in Sang’s notebook. On one page: “bread: old, dust, flies, a big dog”. On the next page, a list: “Bach Dang Street: 1. the bakery 2. the tea shop 3. the bookshop. 100,000 VND for one bad review.”', descVi: 'Trong sổ của anh Sang có mấy tấm thiệp vàng. Một trang ghi: “bánh mì: cũ, bụi, ruồi, một con chó to”. Trang bên có một danh sách: “Phố Bạch Đằng: 1. tiệm bánh 2. quán trà 3. hiệu sách. 100.000 đồng cho mỗi lời chê.”', where: 'In front of the bakery' },
  };

  C.docs = {
    rv_review: {
      title: 'DON’T BUY BREAD HERE!', kind: 'poster',
      lines: [
        'I buy ten cakes here every Monday morning.',
        'The cakes are cold and the bread is old.',
        'There is a lot of dust on the tables.',
        'There are many flies in the shop.',
        'There is a big dog next to the bread!',
        'Don’t eat here!',
        '— A customer',
      ],
      vi: ['ĐỪNG MUA BÁNH Ở ĐÂY!', 'Sáng thứ Hai nào tôi cũng mua mười cái bánh ở đây.', 'Bánh ngọt thì nguội, bánh mì thì cũ.', 'Trên bàn có rất nhiều bụi.', 'Trong tiệm có rất nhiều ruồi.', 'Có một con chó to ngay cạnh chỗ bánh mì!', 'Đừng ăn ở đây!', '— Một khách hàng'],
    },
    rv_rules: {
      title: 'Hanh’s Bakery', kind: 'notice',
      lines: [
        'Open: Tuesday to Sunday, 6 a.m. – 6 p.m.',
        'Closed on Mondays.',
        'SHOP RULES',
        'You must wash your hands.',
        'You mustn’t bring pets into the shop.',
        'You mustn’t touch the bread. Please ask us!',
      ],
      vi: ['TIỆM BÁNH CỦA BÀ HẠNH', 'Mở cửa: thứ Ba đến Chủ nhật, 6 giờ sáng – 6 giờ tối.', 'Thứ Hai nghỉ.', 'NỘI QUY CỦA TIỆM', 'Phải rửa tay.', 'Không được mang thú cưng vào tiệm.', 'Không được sờ vào bánh. Hãy nhờ chúng tôi lấy giúp!'],
    },
    rv_book: {
      title: 'REGULAR CUSTOMERS', kind: 'table',
      head: ['Name', 'What', 'When'],
      rows: [['Mr. Tam', '2 loaves of bread', 'every morning'], ['Mrs. Kim (tea shop)', '30 cakes', 'every morning'], ['Ms. Mai', '1 big cake', 'on Saturdays']],
      vi: ['KHÁCH QUEN', 'Cột: Tên · Mua gì · Khi nào', 'Ông Tâm — 2 ổ bánh mì — mỗi sáng', 'Cô Kim (quán trà) — 30 cái bánh — mỗi sáng', 'Cô Mai — 1 cái bánh to — thứ Bảy'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    review: V('review', '/rɪˈvjuː/', 'lời nhận xét (về một cửa hàng, cuốn sách…)', 'Customers write reviews on the board.', 'Khách hàng viết lời nhận xét lên bảng.', ['reviews']),
    customer: V('customer', '/ˈkʌstəmə/', 'khách hàng', 'Mr. Tam is a customer of the bakery.', 'Ông Tâm là khách hàng của tiệm bánh.', ['customers']),
    dust: V('dust', '/dʌst/', 'bụi', 'There is a lot of dust under the bed.', 'Dưới gầm giường có rất nhiều bụi.'),
    fly: V('fly', '/flaɪ/', 'con ruồi', 'There is a fly on my cake!', 'Có một con ruồi trên cái bánh của tớ!', ['flies']),
    closed: V('closed', '/kləʊzd/', 'đóng cửa, không mở', 'The bakery is closed on Mondays.', 'Thứ Hai tiệm bánh đóng cửa.'),
    pet: V('pet', '/pet/', 'thú cưng, con vật nuôi trong nhà', 'My pet is a small cat.', 'Thú cưng của tớ là một con mèo nhỏ.', ['pets']),
    rule: V('rule', '/ruːl/', 'nội quy, quy định', 'Our school has many rules.', 'Trường mình có nhiều nội quy.', ['rules']),
    clean: V('clean', '/kliːn/', 'sạch; lau dọn', 'The tables in the bakery are very clean.', 'Những cái bàn trong tiệm bánh rất sạch.', ['cleans']),
  };

  // One short review of the Unit 5 grammar the story needs.
  C.lessons = {
    rv_count: {
      title: 'Ôn Unit 5: many / much và must / mustn’t',
      body: [
        'Danh từ đếm được (a cake, two cakes, a fly, many flies): có số nhiều, hỏi “How many…?”.',
        'Danh từ không đếm được (bread, dust, tea, water): không thêm s, không dùng a; hỏi “How much…?”. Câu phủ định: There isn’t much dust.',
        'a lot of dùng được cho cả hai: a lot of dust, a lot of flies.',
        'must = phải: You must wash your hands. · mustn’t = không được: You mustn’t bring pets.',
        'Sau must / mustn’t là động từ nguyên thể, không có “to”.',
      ],
      examples: [['How many cakes do you buy?', 'Cô mua bao nhiêu cái bánh?'], ['There isn’t much dust on the table.', 'Trên bàn không có nhiều bụi.'], ['You must wash your hands.', 'Bạn phải rửa tay.'], ['Pets mustn’t come into the shop.', 'Thú cưng không được vào tiệm.']],
      quick: { id: 'rv_q_must', type: 'mcq', q: 'Nội quy: không được mang thú cưng vào tiệm. Chọn câu đúng.', opts: [
        { t: 'You mustn’t bring pets into the shop.', ok: true },
        { t: 'You must bring pets into the shop.', why: '“must” là PHẢI làm. Việc KHÔNG ĐƯỢC làm thì dùng “mustn’t”.' },
        { t: 'You mustn’t to bring pets into the shop.', why: 'Sau must / mustn’t là động từ nguyên thể, không có “to”: mustn’t bring.' },
      ], words: ['pet'] },
    },
  };

  // Furniture this story words for itself (TT.props has the general line). The tea table is a small misleading
  // trace: a careless reader sees yellow paper there and blames Mrs. Kim; they are napkins, not cards.
  C.propText = {
    review_teatable: { name: 'Bàn trà', en: 'It is Mrs. Kim’s low tea table. There are glasses, a teapot and some yellow paper napkins.', vi: 'Đó là bàn trà thấp của cô Kim. Trên bàn có cốc, ấm trà và mấy tờ khăn giấy màu vàng.' },
  };

  // ---- this story's part of the long story (cases/mua-1.js): two notes and a red thread; no crane, no news ----
  C.notes = [
    { id: 'rv_bakery', thread: 'bakery', text: 'Có người ghim lên bảng trước tiệm bánh một lời chê toàn chuyện bịa: bánh cũ, nhiều bụi, nhiều ruồi, có cả chó. Thứ Hai tiệm còn đóng cửa! Người viết là anh Sang, ngồi ghế dài trước tiệm, được trả tiền để chê. Ai muốn tiệm bánh mất khách?' },
    { id: 'rv_quach', thread: 'quach', text: 'Anh Sang kể: một người đàn ông luôn đội mũ bảo hiểm to trả 100.000 đồng cho mỗi lời chê về các cửa hàng cũ trên phố Bạch Đằng: tiệm bánh, quán trà, hiệu sách. Ai lại muốn cả dãy phố cũ vắng khách?' },
  ];
  C.links = [['bakery', 'quach']];

  // Words of this story on top of the shared dictionary.
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
bakery=tiệm bánh
bread=bánh mì
cake=cái bánh (bánh ngọt)
cakes=những cái bánh
loaf=ổ (bánh mì)
loaves=những ổ (bánh mì)
board=tấm bảng
card=tấm thiệp
yellow=màu vàng
notebook=cuốn sổ
dog=con chó
cold=nguội, lạnh
old=cũ
hot=nóng
soft=mềm
true=đúng, thật
nice=hay, đẹp, dễ chịu
bad=xấu, tệ
monday=thứ Hai
mondays=các ngày thứ Hai (on Mondays = thứ Hai nào cũng)
tuesday=thứ Ba
sunday=Chủ nhật
saturdays=các ngày thứ Bảy (on Saturdays = thứ Bảy nào cũng)
tea=trà
shop=cửa hàng
shops=các cửa hàng
street=con phố
bench=ghế dài
cap=mũ lưỡi trai
black=màu đen
young=trẻ
student=sinh viên, học sinh
drawing=đang vẽ; bức vẽ
busy=bận
hmph=hừ (tiếng càu nhàu)
hmm=hừm
mmm=ừm (ngon quá)
meow=meo (tiếng mèo kêu)
hey=này
wait=chờ, đợi
minutes=phút
too=quá; cũng
always=luôn luôn
never=không bao giờ
even=thậm chí, kể cả
wash=rửa
hands=hai bàn tay
touch=chạm, sờ vào
bring=mang theo
ask=hỏi, nhờ
hour=giờ, tiếng đồng hồ
every hour=mỗi tiếng một lần
open=mở cửa
thirty=ba mươi
ten=mười
writer=người viết
regular=quen, thường xuyên (regular customers = khách quen)
list=danh sách
page=trang
next=kế tiếp (the next page = trang bên)
same=giống nhau (the same as = giống hệt)
bookshop=hiệu sách
money=tiền
man=người đàn ông
helmet=mũ bảo hiểm
face=khuôn mặt
name=tên
eat=ăn
buy=mua
buys=mua
anything=bất cứ thứ gì (never… anything = không… gì cả)
things=những điều, những thứ
grandma=bà
go away=đi chỗ khác, đi ra
away=ra xa
very=rất
well=tốt, rõ
know=biết
our=của chúng tôi, của chúng tớ
here=ở đây
please=làm ơn, xin hãy
photos=những bức ảnh
aren't=không (are not)
any=nào (not any = không… nào)
as=như (the same as = giống hệt)
cheap=rẻ
front=phía trước (in front of = ở phía trước)
how=thế nào, bao nhiêu (how many / how much = bao nhiêu)
love=rất thích
many=nhiều (đi với danh từ đếm được)
much=nhiều (đi với danh từ không đếm được)
other=khác
sad=buồn
sits=ngồi
wall=bức tường
napkins=những tờ khăn giấy
paper=giấy
teapot=ấm trà
glasses=những cái cốc
low=thấp
again=lại, lần nữa
`));
})();
