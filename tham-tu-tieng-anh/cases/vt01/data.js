// Add-on case VT01 "The Fish on the Hook" — the first case of Mrs. Nga's case cabinet ("Tủ vụ án của bác Nga",
// docs/mua-2.md §4) and the practice case of "Tự điều tra" (docs/cach-choi-tu-dieu-tra.md): about 15 minutes.
// It reviews Global Success 6, Units 1–4: present simple (and present continuous for now), there is / there are,
// prepositions of place (Unit 2), describing people with be / have (Unit 3), comparatives smaller / bigger /
// taller / higher than (Unit 4). No past tense: the morning is told in the present, as in Season 1.
// A dried fish goes from the high hook in Grandma Lua's grocery and the whole street blames Vang, the dog next
// door. The hook is too high for a dog; a small sandal print on the stool and drops of fishy water lead to a box
// of kittens under the bridge. Bong, a girl of eight, feeds the kittens in secret. Nobody is hurt; she says
// sorry, and Grandma Lua takes the kittens in. The add-on does not touch the long story of the season.
// World data here; the story is in story.js, the pictures and the rooms' own looks in art.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.vt01 = {
    id: 'vt01',
    title: 'The Fish on the Hook',
    titleVi: 'Cá treo trên móc',
    // An add-on: a side case (it blocks nothing), shown in Mrs. Nga's cabinet at the police station; the practice
    // case is suggested before the next main case (js/world/city.js next()).
    grade: 6, unit: 4, units: [1, 4], order: 100, side: true, addon: true, tutorial: true,
    size: 'mini', place: 'police', minutes: 15, cover: 'vf_hook',
    after: ['recipe'],
    tuDieuTra: true, rev: 1,
    // Mrs. Nga is the grown-up here: the hint button reads "Hỏi bác Nga".
    hintBy: 'nga', hintName: 'bác Nga',
    focus: 'Ôn Unit 1–4 · tả người (She has…, He is…) · giới từ chỉ vị trí · so sánh hơn: smaller / bigger / taller / higher than',
    blurb: 'Con cá khô treo trên móc cao ở tiệm tạp hoá của bà Lụa biến mất. Cả phố đổ cho con chó Vàng nhà bên. Vụ tập của bác Nga: không ai chỉ đường, bạn tự tìm, tự so, tự kết luận.',
    start: { room: 'vt_shop', x: 6.5, y: 6.2 },
    culprit: 'bong',
    names: ['Lua', 'Bong', 'Tun', 'Vang', 'Nga', 'Mr', 'Mrs'],
    ranks: [
      { min: 0, title: 'Thám tử tập sự' },
      { min: 120, title: 'Thám tử tinh mắt' },
      { min: 170, title: 'Thám tử được bác Nga tin cậy' },
      { min: 200, title: 'Thám tử nhí lừng danh' },
    ],
  };

  // The people of the grocery street. Mrs. Nga is the same as in oldbook (the look is shared, whichever case loads first).
  const LOOK = TT.cast.looks;
  LOOK.nga = LOOK.nga || { sex: 'f', skin: '#eec29a', hair: '#2a1d16', style: 'bun', hat: '#55663a', shirt: '#7a8c4c', pants: '#4a5532', adult: true };
  LOOK.lua = LOOK.lua || { sex: 'f', skin: '#eec29e', hair: '#6b6b70', style: 'bun', shirt: '#b89070', pants: '#3b3330', adult: true, apron: '#f6d36b' };
  LOOK.bong = LOOK.bong || { sex: 'f', skin: '#f3cba4', hair: '#1e1612', style: 'pigtails', shirt: '#f6a85a', pants: '#4f9a6b', size: 0.8 };
  LOOK.tun = LOOK.tun || { sex: 'm', skin: '#f1c8a0', hair: '#15110e', style: 'short', shirt: '#8cc4ea', pants: '#d64545', size: 0.7 };
  LOOK.vang = LOOK.vang || { sex: 'm', animal: 'dog', fur: '#e0b040', skin: '#e0b040', hair: '#c08a20', style: 'short', shirt: '#fbf0d6', pants: '#e0b040', collar: '#d6362b' };
  C.people = {
    lua: { name: 'Grandma Lua', role: 'Bà chủ tiệm tạp hoá', about: 'Bà Lụa bán đủ thứ: gạo, nước mắm, bánh kẹo, rau. Bà nói nhiều, thương trẻ con, và rất tiếc con cá khô của bà.', look: LOOK.lua },
    nga: { name: 'Mrs. Nga', role: 'Công an phường, đồng nghiệp cũ của bác Long', about: 'Bác Nga giữ “Tủ vụ án” ở đồn công an phường: những vụ nho nhỏ dành cho các thám tử nhí. Bác rất hay cười.', look: LOOK.nga },
    tun: { name: 'Tun', role: 'Cháu của bà Lụa, 5 tuổi', suspect: true, about: 'Bé Tũn mũm mĩm, lúc nào cũng cầm chiếc ô tô đồ chơi màu đỏ. Tũn rất thích con Vàng.', look: LOOK.tun },
    bong: { name: 'Bong', role: 'Cô bé 8 tuổi cùng phố', suspect: true, about: 'Bé Bống lanh lợi, hay ngồi vẽ phấn trên vỉa hè. Nhà Bống là ngôi nhà màu xanh cuối phố.', look: LOOK.bong },
    vang: { name: 'Vang', role: 'Con chó nhà bên', suspect: true, about: 'Chó ta lông vàng, hiền khô. Cả phố đổ cho nó ăn trộm con cá.', look: LOOK.vang },
  };
  C.playerLooks = TT.cast.detectives;
  // What people say that goes into the notebook (cards to compare for "Hỏi bác Nga").
  C.statements = {
    lua_vang: { who: 'lua', en: 'Everybody in the street says: it is Vang, the dog next door!', vi: 'Cả phố đều bảo: là con Vàng, con chó nhà bên!' },
    lua_stool: { who: 'lua', en: 'My stool is always behind the counter. Now it is under the hook!', vi: 'Cái ghế đẩu của bà lúc nào cũng ở sau quầy. Giờ nó lại ở dưới cái móc!' },
    tun_sandals: { who: 'tun', en: 'Look at my new sandals! They are blue, and there is a red car on them.', vi: 'Nhìn đôi dép mới của em này! Dép màu xanh, trên đó có một chiếc ô tô màu đỏ.' },
    bong_home: { who: 'bong', en: 'I am at home all morning. I am not in Grandma Lua’s shop.', vi: 'Cả buổi sáng em ở nhà. Em không vào tiệm của bà Lụa.' },
  };

  // Three places, 20 x 9 tiles with a wall all round. Each has a floor and a wall or surrounding of its own (art.js).
  // vt_shop: inside the grocery. Top: two shelves of goods (left), the counter with Grandma Lua (middle), the height
  //   chart and the high hook on the wall (right), the back door in the right wall. The front door is at the bottom.
  // vt_street: the pavement in front of the grocery: the shop front along the top (door at x 9), the gate and
  //   the dog house of the house next door (right), a chalk drawing on the pavement, the road at the bottom.
  // vt_bridge: the bank of the canal behind the shop, under a small concrete bridge (its arch along the top);
  //   reeds and stones; the water at the bottom. The way back to the shop is the door in the left wall.
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    vt_shop: {
      name: 'Grandma Lua’s Shop', nameVi: 'Tiệm tạp hoá bà Lụa', floor: 'vt_cement', wall: '#e8dcc0', wallStyle: 'vt_shopwall',
      doors: [{ x: 9, y: 8, to: 'vt_street', tx: 9, ty: 1, label: 'Street' }, { x: 19, y: 4, to: 'vt_bridge', tx: 1, ty: 4, label: 'Back door' }],
      props: [
        P('vt_shelf', 1.4, 1.5, 2.8, 1), P('vt_shelf', 4.6, 1.5, 2.8, 1),
        P('vt_counter', 8, 2.4, 3.6, 1),
        P('fridge', 12.6, 1.4, 1.2, 1),
        P('recipe_sacks', 1.4, 5.2, 1.6, 1.2),
        P('vt_veg', 13.2, 6.4, 2.6, 1),
        P('plant', 18.3, 7.2, 0.8, 0.8),
      ],
    },
    vt_street: {
      name: 'In front of the shop', nameVi: 'Trước tiệm tạp hoá', floor: 'vt_pavement', wall: '#e3d6b6', outdoor: true, around: 'vt_street',
      doors: [{ x: 9, y: 0, to: 'vt_shop', tx: 9, ty: 7, label: 'Shop' }],
      props: [
        P('vt_hopscotch', 11.4, 4.6, 3, 1.2, { flat: true }),
        P('vt_doghouse', 16.4, 1.6, 1.6, 1.1),
        P('tree', 2, 6.6, 1.4, 1.4), P('plant', 6.4, 1.5, 0.8, 0.8), P('vt_veg', 3.2, 1.6, 2.4, 1),
      ],
    },
    vt_bridge: {
      name: 'Under the bridge', nameVi: 'Dưới gầm cầu', floor: 'vt_bank', wall: '#cfd8c0', outdoor: true, around: 'vt_canal',
      doors: [{ x: 0, y: 4, to: 'vt_shop', tx: 18, ty: 4, label: 'Shop' }],
      props: [
        P('vt_reeds', 15.6, 6.4, 2.6, 1), P('vt_reeds', 4.6, 6.6, 2.2, 1),
        P('vt_rocks', 17.4, 3.4, 1.4, 0.9), P('vt_rocks', 6.6, 2, 1.2, 0.8),
      ],
    },
  };

  // Clue ids start with vf_: clue pictures of all cases share one table. Each says only what the eye sees.
  C.clues = {
    vf_hook: { en: 'the empty hook', vi: 'chiếc móc trống', desc: 'An empty hook on the wall, next to the back door. It is high: 1.5 metres from the floor. There is a short string on it.', descVi: 'Một chiếc móc trống trên tường, cạnh cửa sau. Nó ở trên cao: cách sàn 1,5 mét. Trên móc còn một đoạn dây ngắn.', where: 'Grandma Lua’s Shop' },
    vf_print: { en: 'the small sandal print', vi: 'dấu dép nhỏ', desc: 'A wet sandal print on the stool. It is small: it is smaller than Grandma Lua’s sandal. There is a little flower in the print.', descVi: 'Một dấu dép ướt trên mặt ghế đẩu. Dấu dép nhỏ: nhỏ hơn chiếc dép của bà Lụa. Giữa dấu dép có hình một bông hoa nhỏ.', where: 'Grandma Lua’s Shop' },
    vf_drops: { en: 'the drops of water', vi: 'những giọt nước', desc: 'Small drops of water on the floor, between the stool and the back door. They smell of fish.', descVi: 'Những giọt nước nhỏ trên nền nhà, giữa chiếc ghế đẩu và cửa sau. Chúng tanh mùi cá.', where: 'Grandma Lua’s Shop' },
    vf_nest: { en: 'the box under the bridge', vi: 'cái hộp dưới gầm cầu', desc: 'An old box under the bridge. There are four small kittens in it, and a fish head. There is a yellow hair tie on the box.', descVi: 'Một cái hộp cũ dưới gầm cầu. Trong hộp có bốn chú mèo con và một cái đầu cá. Trên mép hộp có một sợi dây buộc tóc màu vàng.', where: 'Under the bridge' },
  };

  C.docs = {
    vt_heights: {
      title: 'HOW TALL ARE YOU?', kind: 'table',
      head: ['Who', 'How tall'],
      rows: [['Tun (5)', '1 metre'], ['Bong (8)', '1.3 metres'], ['the fish hook', '1.5 metres']],
      vi: ['CHÁU CAO BAO NHIÊU?', 'Cột: Ai · Cao bao nhiêu', 'Tũn (5 tuổi) — 1 mét', 'Bống (8 tuổi) — 1,3 mét', 'cái móc treo cá — 1,5 mét'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    grocery: V('grocery', '/ˈɡrəʊsəri/', 'tiệm tạp hoá', 'There is a small grocery in my street.', 'Phố mình có một tiệm tạp hoá nhỏ.', ['groceries']),
    dried_fish: V('dried fish', '/ˌdraɪd ˈfɪʃ/', 'cá khô', 'Grandma Lua sells dried fish.', 'Bà Lụa bán cá khô.'),
    hook: V('hook', '/hʊk/', 'cái móc', 'The fish is on a hook on the wall.', 'Con cá treo trên một cái móc trên tường.', ['hooks']),
    stool: V('stool', '/stuːl/', 'ghế đẩu', 'The stool is behind the counter.', 'Cái ghế đẩu ở sau quầy.', ['stools']),
    high: V('high', '/haɪ/', 'cao (ở trên cao)', 'The hook is very high.', 'Cái móc ở rất cao.', ['higher']),
    sandal: V('sandal', '/ˈsændl/', 'chiếc dép, xăng-đan', 'Her sandals are pink.', 'Đôi dép của cô bé màu hồng.', ['sandals']),
    print: V('print', '/prɪnt/', 'dấu (dấu chân, dấu dép)', 'There is a small print on the stool.', 'Có một dấu dép nhỏ trên mặt ghế.', ['prints']),
    smaller: V('smaller than', '/ˈsmɔːlə ðən/', 'nhỏ hơn', 'Vang is smaller than Tun.', 'Con Vàng nhỏ hơn bé Tũn.'),
    kitten: V('kitten', '/ˈkɪtn/', 'mèo con', 'There are four kittens in the box.', 'Có bốn chú mèo con trong hộp.', ['kittens']),
    bridge: V('bridge', '/brɪdʒ/', 'cây cầu', 'The box is under the bridge.', 'Cái hộp ở dưới gầm cầu.', ['bridges']),
  };

  // Two short reviews of the units the case uses.
  C.lessons = {
    vt_prep: {
      title: 'Ôn Unit 2: giới từ chỉ vị trí',
      body: [
        'on = ở trên (chạm vào): The fish is on the hook.',
        'under = ở dưới: The stool is under the hook.',
        'behind = ở đằng sau: The stool is behind the counter.',
        'next to = ở ngay cạnh: The hook is next to the back door.',
        'between A and B = ở giữa A và B: The drops are between the stool and the door.',
        'in front of = ở phía trước: Vang is in front of his house.',
      ],
      examples: [['The hook is next to the back door.', 'Cái móc ở cạnh cửa sau.'], ['The stool is behind the counter.', 'Cái ghế đẩu ở sau quầy.'], ['The box is under the bridge.', 'Cái hộp ở dưới gầm cầu.']],
      quick: { id: 'vt_q_prep', type: 'mcq', q: 'Bà Lụa hỏi: “Where is the stool now?” Cái ghế đang ở ngay DƯỚI cái móc. Chọn câu đúng.', opts: [
        { t: 'It is under the hook.', ok: true },
        { t: 'It is on the hook.', why: '“on” là ở trên (treo trên móc). Cái ghế ở bên dưới cái móc: “under”.' },
        { t: 'It is behind the hook.', why: '“behind” là ở đằng sau. Cái ghế ở bên dưới cái móc: “under”.' },
      ] },
    },
    vt_compare: {
      title: 'Ôn Unit 4: so sánh hơn',
      body: [
        'Tính từ ngắn + -er + than: small → smaller than, tall → taller than, high → higher than.',
        'Tính từ ngắn tận cùng là 1 nguyên âm + 1 phụ âm thì gấp đôi phụ âm: big → bigger than.',
        'Ví dụ: The print is smaller than Grandma Lua’s sandal. The hook is higher than Bong.',
        'Hỏi: Who is taller, Tun or Bong? — Bong is taller than Tun.',
      ],
      examples: [['The print is smaller than Grandma Lua’s sandal.', 'Dấu dép nhỏ hơn chiếc dép của bà Lụa.'], ['Bong is taller than Tun.', 'Bống cao hơn Tũn.'], ['Grandma Lua’s sandal is bigger.', 'Chiếc dép của bà Lụa to hơn.']],
      quick: { id: 'vt_q_compare', type: 'mcq', q: 'Tũn cao 1 mét. Bống cao 1,3 mét. Chọn câu đúng.', opts: [
        { t: 'Bong is taller than Tun.', ok: true },
        { t: 'Bong is smaller than Tun.', why: 'Bống cao 1,3 mét, Tũn chỉ 1 mét: Bống CAO hơn, nên là “taller than”.' },
        { t: 'Tun is taller than Bong.', why: 'Tũn 1 mét, thấp hơn Bống (1,3 mét). Câu đúng: “Bong is taller than Tun.”' },
      ] },
    },
  };

  // Furniture words of this case: what anybody can see, never a clue.
  C.propText = {
    vt_counter: { name: 'Quầy hàng', en: 'It is Grandma Lua’s counter. There is a scale and a big jar of sweets on it.', vi: 'Đó là quầy hàng của bà Lụa. Trên quầy có một cái cân và một hũ kẹo to.' },
  };

  // An add-on stays out of the long story of the season: no notes for the board, no crane, no newspaper.

  // Words of this case on top of the shared dictionary.
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
grocery=tiệm tạp hoá
groceries=tiệm tạp hoá (số nhiều)
dried=khô, phơi khô
fish=cá
hook=cái móc
hooks=những cái móc
stool=ghế đẩu
sandal=chiếc dép, xăng-đan
sandals=đôi dép
print=dấu (chân, dép)
prints=những dấu chân, dấu dép
smaller=nhỏ hơn
bigger=to hơn
taller=cao hơn
higher=cao hơn (ở trên cao hơn)
than=hơn
high=cao (ở trên cao)
metre=mét
metres=mét (số nhiều)
kitten=mèo con
kittens=những chú mèo con
bridge=cây cầu
police=công an, cảnh sát
officer=nhân viên, sĩ quan
cases=các vụ án
case=vụ án
young=trẻ, nhỏ tuổi
detectives=các thám tử
string=sợi dây
drops=những giọt
drop=giọt
smell=có mùi
smells=có mùi
wet=ướt
flower=bông hoa
car=ô tô
cars=những chiếc ô tô
pink=màu hồng
blue=màu xanh dương
red=màu đỏ
yellow=màu vàng
green=màu xanh lá
hair=tóc
tie=dây buộc
pigtails=bím tóc
short=ngắn
head=cái đầu
box=cái hộp
dog=con chó
woof=gâu
meow=meo
everybody=mọi người
counter=quầy hàng
scale=cái cân
jar=cái hũ
sweets=kẹo
back=phía sau
door=cửa
floor=sàn nhà
wall=bức tường
shop=cửa hàng, tiệm
street=đường phố
next=bên cạnh (next to = ngay cạnh)
under=ở dưới
behind=ở đằng sau
between=ở giữa
front=phía trước (in front of = ở trước)
always=luôn luôn
usually=thường thường
morning=buổi sáng
grandma=bà
grandma's=của bà
poor=tội nghiệp
friend=người bạn
bad=xấu, tệ
kind=tốt bụng
hungry=đói
mother=mẹ
sorry=xin lỗi
sweep=quét
week=tuần
yay=hoan hô
inside=bên trong
cabinet=cái tủ
station=đồn, trạm
open=mở
opens=mở
put=đặt, để
puts=đặt, để
stands=đứng
stand=đứng
falls=rơi
takes=lấy
take=lấy
moves=di chuyển, dời
help=giúp
answer=câu trả lời
think=nghĩ
important=quan trọng
little=nhỏ
things=những thứ
everything=mọi thứ
busy=bận
bye=tạm biệt
draw=vẽ
drawing=đang vẽ
house=ngôi nhà
live=sống
lives=sống
new=mới
fast=nhanh
vroom=brừm (tiếng ô tô)
hello=xin chào
hi=chào
oh=ồ, ôi
yes=vâng, có
no=không
good=tốt, giỏi
work=việc làm (good work = làm tốt lắm)
come=đến
more=thêm, nhiều hơn
one=một
four=bốn
five=năm
six=sáu
seven=bảy
eight=tám
ok=được, đồng ý
please=làm ơn
ask=hỏi
first=trước, đầu tiên
food=thức ăn
milk=sữa
rice=cơm, gạo
as=như (the same as = giống như)
cap=mũ lưỡi trai
cards=những tấm thẻ
empty=trống, không có gì
get=lấy được
how=thế nào, bao nhiêu (How tall = cao bao nhiêu)
notebook=sổ tay
sauce=nước chấm (fish sauce = nước mắm)
sell=bán
sells=bán
stays=ở lại, nằm lại
straight=thẳng
thief=kẻ trộm
up=lên (stand up = đứng lên)
baskets=những cái rổ
fruit=hoa quả
chalk=phấn
pictures=những bức tranh, hình vẽ
`));
})();
