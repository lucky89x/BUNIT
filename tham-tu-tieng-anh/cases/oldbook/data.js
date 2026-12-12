// Side story "Mr. Long's Old Notebook" — a "chuyện nhỏ" of about 5 minutes after the stone case, Global Success 6, Unit 5.
// Present simple, there is / there are, countable and uncountable nouns (some, many, much, how much), must / mustn't.
// No past tense. Mr. Long takes the detective to the police station to meet Mrs. Nga, his old colleague, and shows
// his old notebook. One old page: a young man in a black cap opens a lock with a thin wire, the same trick as the
// restaurant storeroom of case 4. Nobody is hurt; there is no culprit to find.
// Rewritten for "Tự điều tra" (rev 1, docs/cach-choi-tu-dieu-tra.md): nobody says where to go; the child shows the
// old page to Mrs. Nga ("Đưa ra…"), who opens the file; "Ai…?" is a thinking question, since nobody is accused.
// A child who met Mrs. Nga in the add-on case VT01 is greeted by her, not introduced again (C.carry below).
// World data here; the story is in story.js, the pictures and the room's own looks in art.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.oldbook = {
    id: 'oldbook',
    title: 'Mr. Long’s Old Notebook',
    titleVi: 'Cuốn sổ cũ của bác Long',
    grade: 6, unit: 5, order: 5.5, side: true, size: 'mini', place: 'police', minutes: 5, cover: 'ob_book',
    after: ['stone'],
    tuDieuTra: true, rev: 1,
    // A flag VT01 sets in its own save when the child meets Mrs. Nga; game.js copies it into this case's save
    // (state.carry), so her greeting line can tell the two kinds of players apart.
    carry: { vt01_met_nga: 'vt01' },
    focus: 'Ôn Unit 5 · must / mustn’t · danh từ đếm được và không đếm được · some, many, much, How much…?',
    blurb: 'Bác Long đưa bạn tới đồn công an gặp một người bạn cũ, và mở cuốn sổ ghi chép thời còn làm công an. Một trang sổ cũ làm bạn giật mình…',
    start: { room: 'ob_station', x: 5, y: 5 },
    names: ['Long', 'Nga', 'Tam', 'Ba', 'Khang', 'Quach', 'Phat', 'Mr', 'Mrs'],
    ranks: [
      { min: 0, title: 'Người nghe chuyện' },
      { min: 60, title: 'Trợ lý của bác Long' },
      { min: 85, title: 'Thám tử được bác Long tin cậy' },
    ],
  };

  const LOOK = TT.cast.looks;
  // Mrs. Nga: only this story has her. A police officer in her olive uniform and cap.
  LOOK.nga = LOOK.nga || { sex: 'f', skin: '#eec29a', hair: '#2a1d16', style: 'bun', hat: '#55663a', shirt: '#7a8c4c', pants: '#4a5532', adult: true };
  C.people = {
    long: { name: 'Mr. Long', role: 'Bác bảo vệ trường, ngày trước là công an', about: 'Bác Long từng làm công an nhiều năm trước khi về làm bảo vệ trường. Bác có một cuốn sổ ghi chép các vụ án cũ, viết toàn bằng tiếng Anh.', look: LOOK.long },
    nga: { name: 'Mrs. Nga', role: 'Công an phường, đồng nghiệp cũ của bác Long', about: 'Bác Nga và bác Long làm chung một phòng ở đồn công an suốt mười năm. Bác Nga rất hay cười, và rất ghét cà phê bác Long pha.', look: LOOK.nga },
  };
  C.playerLooks = TT.cast.detectives;
  C.statements = {};

  // One room, 20 x 9 tiles with a wall all round: the office of the ward police station. Its floor (grey terrazzo)
  // and wall (pale green with the red-and-gold emblem) are this story's own (art.js). Nobody walks out: no door.
  // Up: a window and the reception counter on the left, Mrs. Nga's desk in the middle, the grey file cabinet to its
  // right, the notice board on the right. Down: a bench for visitors on the left, the low tea table on the right.
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    ob_station: {
      name: 'Police Station', nameVi: 'Đồn công an phường', floor: 'oldbook_terrazzo', wall: '#d9e6dc', wallStyle: 'oldbook_emblem',
      doors: [],
      props: [
        P('window', 3.4, 0.5, 2, 0.7, { flat: true }), P('noticeboard', 16.3, 0.5, 2.8, 0.7, { flat: true }),
        P('counter', 3.4, 2.4, 3.2, 0.9),
        P('oldbook_desk', 8.6, 1.9, 3.2, 1.1),
        P('plant', 18.4, 1.5, 0.8, 0.8), P('plant', 1.5, 7.3, 0.8, 0.8),
        P('shelf', 18.2, 4.6, 1, 2.2),
        P('bench', 4.4, 6.9, 2.6, 0.7),
        P('stool', 10.8, 5.7, 0.7, 0.7),
      ],
    },
  };

  // Clue ids start with ob_: clue pictures of all cases share one table.
  C.clues = {
    ob_book: { en: 'Mr. Long’s old notebook', vi: 'cuốn sổ cũ của bác Long', desc: 'A small brown notebook. The pages are old and yellow. Mr. Long writes short notes about his cases in English.', descVi: 'Một cuốn sổ nhỏ bìa nâu. Các trang giấy đã cũ và ngả vàng. Bác Long ghi chép ngắn về các vụ án của bác bằng tiếng Anh.', where: 'Police Station' },
    ob_page: { en: 'the page about the bike shop', vi: 'trang sổ về vụ tiệm xe đạp', desc: 'An old page of Mr. Long’s notebook. At night, a young man in a black cap opens the lock of a bike shop with a thin wire. Nobody knows his name.', descVi: 'Một trang cũ trong sổ của bác Long. Ban đêm, một thanh niên đội mũ lưỡi trai đen mở ổ khoá của một tiệm xe đạp bằng một sợi dây thép mỏng. Không ai biết tên hắn.', where: 'Police Station' },
    ob_photo: { en: 'old photo of the young man', vi: 'tấm ảnh cũ chụp gã thanh niên', desc: 'A dark old photo from the file. A young man in a black cap is in front of the bike shop. You can’t see his face. There is a thin wire in his hand.', descVi: 'Một tấm ảnh cũ, tối, trong tập hồ sơ. Một thanh niên đội mũ lưỡi trai đen đứng trước tiệm xe đạp. Không nhìn rõ mặt hắn. Trên tay hắn có một sợi dây thép mỏng.', where: 'Police Station' },
  };

  C.docs = {
    ob_page1: {
      title: 'MR. LONG’S NOTEBOOK', kind: 'notice',
      lines: [
        'CASE 12: THE RICE SHOP',
        'There is some rice on the floor.',
        'There are many small footprints in the rice.',
        'The thief is not a man. It is a big rat!',
        'CASE 13: THE FISH MARKET',
        'Mrs. Ba’s bag is not on her table.',
        'How much money is in the bag? Not much: only 20,000 dong.',
        'There is some fish in the bag, too.',
        'The thief is Mrs. Ba’s cat. It loves fish!',
        'REMEMBER: We must listen to people. We mustn’t shout.',
      ],
      vi: ['SỔ GHI CHÉP CỦA BÁC LONG', 'VỤ SỐ 12: TIỆM GẠO', 'Có một ít gạo trên sàn.', 'Có nhiều dấu chân nhỏ trong đống gạo.', 'Kẻ trộm không phải là người. Đó là một con chuột to!', 'VỤ SỐ 13: CHỢ CÁ', 'Cái túi của bà Ba không còn trên bàn hàng.', 'Trong túi có bao nhiêu tiền? Không nhiều: chỉ 20.000 đồng.', 'Trong túi còn có một ít cá nữa.', 'Kẻ trộm là con mèo của bà Ba. Nó mê cá!', 'NHỚ: Chúng ta phải lắng nghe mọi người. Chúng ta không được quát tháo.'],
    },
  };

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    police_station: V('police station', '/pəˈliːs ˌsteɪʃn/', 'đồn công an', 'The police station is always open.', 'Đồn công an lúc nào cũng mở cửa.', ['police stations']),
    police_officer: V('police officer', '/pəˈliːs ˌɒfɪsə/', 'công an, cảnh sát', 'Mrs. Nga is a police officer.', 'Bác Nga là công an.', ['police officers']),
    notebook: V('notebook', '/ˈnəʊtbʊk/', 'cuốn sổ ghi chép', 'I write my clues in my notebook.', 'Tớ ghi các manh mối vào sổ tay.', ['notebooks']),
    lock: V('lock', '/lɒk/', 'ổ khoá; khoá lại', 'There is a big lock on the door.', 'Trên cửa có một cái ổ khoá to.', ['locks']),
    wire: V('wire', '/ˈwaɪə/', 'sợi dây thép, dây kim loại', 'He opens the lock with a thin wire.', 'Hắn mở ổ khoá bằng một sợi dây thép mỏng.', ['wires']),
    careful: V('careful', '/ˈkeəfl/', 'cẩn thận', 'You must be careful at night.', 'Ban đêm cháu phải cẩn thận.'),
    alone: V('alone', '/əˈləʊn/', 'một mình', 'You mustn’t go alone.', 'Cháu không được đi một mình.'),
  };

  // One short review: must / mustn't, and much / many from the notebook.
  C.lessons = {
    ob_must: {
      title: 'Ôn nhanh: must / mustn’t',
      body: [
        'must + động từ nguyên thể = PHẢI làm: You must be careful.',
        'mustn’t (= must not) + động từ nguyên thể = KHÔNG ĐƯỢC làm: You mustn’t go alone.',
        'Sau must / mustn’t, động từ giữ nguyên: không thêm -s, không có “to”. Viết “He must listen”, không viết “He musts listens” hay “must to listen”.',
        'Nhớ thêm: much đi với thứ không đếm được (tea, money, information); many đi với thứ đếm được, số nhiều (cups, footprints).',
      ],
      examples: [['You must be careful.', 'Cháu phải cẩn thận.'], ['You mustn’t go alone.', 'Cháu không được đi một mình.'], ['We must listen to people.', 'Chúng ta phải lắng nghe mọi người.']],
      quick: { id: 'ob_q_must', type: 'mcq', q: 'Trên tường đồn công an có tấm biển: KHÔNG ĐƯỢC chạy trong phòng. Chọn câu đúng.', opts: [
        { t: 'You mustn’t run here.', ok: true },
        { t: 'You must run here.', why: '“must” là PHẢI. Biển nói KHÔNG ĐƯỢC chạy nên dùng “mustn’t”.' },
        { t: 'You mustn’t to run here.', why: 'Sau “mustn’t” là động từ nguyên thể, không có “to”: “You mustn’t run here.”' },
      ] },
    },
  };

  // ---- this story's part of the long story (cases/mua-1.js): notes for the board and a red thread, no crane, no news ----
  C.notes = [
    { id: 'ob_long', thread: 'long', text: 'Đồn công an phường: bác Long đưa em tới gặp bác Nga, đồng nghiệp cũ (hai bác làm chung mười năm), và cho em xem cuốn sổ ghi chép thời còn làm công an, viết toàn bằng tiếng Anh. Trước khi về, bác dặn rất nghiêm: “You must be careful. You mustn’t go alone.” (Cháu phải cẩn thận. Cháu không được đi một mình.)' },
    { id: 'ob_wire', thread: 'quach', text: 'Một vụ cũ trong sổ của bác Long, chưa ai giải được: ban đêm, một thanh niên đội mũ lưỡi trai đen mở khoá tiệm xe đạp bằng một sợi dây thép mỏng rồi chạy mất. Không ai biết tên hắn; ảnh trong hồ sơ không rõ mặt. Đúng mẹo mở khoá kho nhà hàng! Người đội mũ đen chạy thoát ở nhà hàng là Khang, người đánh rơi danh thiếp của Công ty Quách Phát. Có phải cùng một người?' },
  ];
  C.links = [['long', 'quach']];

  // Words of this story on top of the shared dictionary.
  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
police=công an, cảnh sát
station=đồn, trạm, nhà ga
officer=nhân viên, sĩ quan
officers=nhân viên, sĩ quan (số nhiều)
notebook=cuốn sổ ghi chép
notes=những ghi chép
lock=ổ khoá; khoá lại
locks=khoá lại; những ổ khoá
wire=sợi dây thép, dây kim loại
metal=kim loại
picks=cạy (picks the lock = cạy khoá)
thin=mỏng, mảnh
careful=cẩn thận
alone=một mình
old=cũ, già
friends=những người bạn
coffee=cà phê
tea=trà
cups=chén, cốc (số nhiều)
lot=nhiều (a lot = rất nhiều)
much=nhiều (với thứ không đếm được)
many=nhiều (với thứ đếm được)
some=một ít, một vài
rice=gạo, cơm
footprints=những dấu chân
thief=kẻ trộm
rat=con chuột (to)
fish=cá
market=chợ
money=tiền
dong=đồng (tiền Việt Nam)
remember=nhớ
shout=quát, hét
case=vụ án
cases=các vụ án
page=trang (sách, sổ)
bike=xe đạp
bikes=những chiếc xe đạp
young=trẻ
cap=mũ lưỡi trai
black=màu đen
night=ban đêm
runs=chạy
away=đi xa (runs away = chạy mất)
finds=thấy, tìm thấy
nobody=không ai
file=tập hồ sơ
information=thông tin
address=địa chỉ
face=khuôn mặt
hand=bàn tay
dark=tối
trick=mẹo
storeroom=nhà kho
restaurant=nhà hàng
same=giống nhau, cùng một
terrible=kinh khủng, dở tệ
promise=hứa
unlocks=mở khoá
maybe=có lẽ
everybody=mọi người
small=nhỏ
twenty=hai mươi
man=người đàn ông
man's=của người đàn ông (gã ấy)
brown=màu nâu
yellow=màu vàng
grey=màu xám
cabinet=cái tủ
call=gọi điện
clues=các manh mối
eyes=đôi mắt
floor=sàn nhà
front=phía trước (in front of = ở trước)
funny=buồn cười, vui
how=thế nào, bao nhiêu (How much = bao nhiêu)
little=nhỏ
love=yêu, rất thích
loves=yêu, rất thích
meet=gặp
nice=vui, dễ chịu (Nice to meet you = Rất vui được gặp)
run=chạy
again=lại, lần nữa
helps=giúp
detectives=các thám tử
wait=chờ, đợi
minute=phút (Wait a minute = Chờ một lát)
`));
})();
