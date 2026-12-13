// Side story "Muop at the Lake" — a "chuyện nhỏ" of about 5 minutes after the Tết case (Global Success 6, Unit 6: Our Tết holiday).
// Lan's cat Muop is missing on the fifth day of Tết. The detective asks people in the lake park (should / shouldn't,
// some / any), follows small footprints and a fish smell, and finds Muop in a little boat, with Vy of class 6B.
// Present simple, there is / there are, can, should / shouldn't, some / any. No past tense.
// Script: docs/kich-ban/lostcat.md. The story is in story.js; the pictures and the park's own look in art.js.
var TT = globalThis.TT = globalThis.TT || {};
TT.cases = TT.cases || {};

(function () {
  const C = TT.cases.lostcat = {
    id: 'lostcat',
    title: 'Muop at the Lake',
    titleVi: 'Mướp đi lạc ra hồ',
    grade: 6, unit: 6, order: 6.5, side: true, size: 'mini', place: 'lakepark', minutes: 5, cover: 'lc_prints',
    after: ['tet'],
    focus: 'should / shouldn’t (lời khuyên) · some / any · chút phong tục ngày Tết',
    blurb: 'Mùng 5 Tết, mèo Mướp nhà Lan biến đâu mất. Lan đoán Mướp lại ra hồ Bạch Đằng vì mê cá. Hỏi mọi người trong công viên và lần theo dấu chân nhỏ!',
    start: { room: 'lc_park', x: 5.6, y: 7 },
    names: ['Lan', 'Muop', 'Vy', 'Sau', 'Vui', 'Lien', 'Hanh', 'Bach', 'Dang', 'Mr', 'Mrs', 'Tet', 'MUOP'],
    ranks: [
      { min: 0, title: 'Người tìm mèo tập sự' },
      { min: 60, title: 'Người tìm mèo tinh mắt' },
      { min: 80, title: 'Thám tử thính mũi' },
      { min: 95, title: 'Bạn thân của mèo Mướp' },
    ],
  };

  // Three people only this story has.
  const looks = TT.cast.looks;
  looks.cosau = looks.cosau || { sex: 'f', skin: '#e6b48a', hair: '#2a1d16', style: 'bun', shirt: '#3f7fbf', pants: '#3b3a4a', adult: true, apron: '#dfe9f0' };
  looks.chuvui = looks.chuvui || { sex: 'm', skin: '#dcaa7c', hair: '#1f1914', style: 'cap', hat: '#d64545', shirt: '#f2c94c', pants: '#3a4660', adult: true, moustache: true };
  looks.balien = looks.balien || { sex: 'f', skin: '#efc6a0', hair: '#d4d4da', style: 'bob', shirt: '#e86aa0', pants: '#5a4a8a', adult: true };

  C.people = {
    lan: { name: 'Lan', role: 'Lớp 6A, chủ của mèo Mướp', about: 'Sáng mùng 5 Tết, Lan không thấy Mướp đâu. Lan đứng đợi ở góc công viên, mắt đỏ hoe.', look: looks.lan },
    muop: { name: 'Muop', role: 'Con mèo mướp màu cam của Lan', about: 'Mê cá, thích chỗ yên tĩnh, và rất giỏi đi lạc.', look: looks.muop },
    cosau: { name: 'Mrs. Sau', role: 'Cô bán cá ở công viên bờ hồ', about: 'Sáng nào cô cũng bày mấy chậu cá tươi ở góc công viên. Mèo trong phố đứa nào cũng biết chỗ này.', look: looks.cosau },
    chuvui: { name: 'Mr. Vui', role: 'Chú bán bóng bay gần cây cầu đỏ', about: 'Chú đứng cả ngày gần cây cầu nên cái gì trong công viên chú cũng thấy.', look: looks.chuvui },
    balien: { name: 'Grandma Lien', role: 'Bà cụ tập thể dục ở bờ hồ', about: 'Sáng nào bà cũng tập thể dục ở bãi cỏ giữa công viên. Bà không thích ai làm ồn.', look: looks.balien },
    vy: { name: 'Vy', role: 'Lớp 6B, ít nói, thích gấp giấy', about: 'Vy cho Mướp ăn cá cạnh chiếc thuyền nhỏ. Gặp bạn, Vy đỏ mặt rồi vội vàng bỏ đi.', look: looks.vy },
  };
  C.playerLooks = TT.cast.detectives;
  C.statements = {};

  // One outdoor place, 20 x 9 tiles: the lake park of Bach Dang (Công viên bờ hồ Bạch Đằng), the fifth day of Tết.
  // Its floor (grass with pink peach petals) and its surroundings (the lake along the top, peach trees and lanterns
  // on the sides, a low fence and the street at the bottom) are styles of this story (art.js). No doors.
  // Top left: a peach tree, then Mrs. Sau's fish basins; the small red bridge goes out into the lake at x 6.5;
  // Mr. Vui's balloons right of it. Top right: a part of the lake comes into the park (x 11–19, y 1–3) with a stone
  // edge and a low railing; the little boat is tied there. A stone bench below it. The path runs across the middle;
  // Lan waits at the bottom left, on the small path. A kumquat tree, a flower bed and a peach tree along the bottom.
  const P = (k, x, y, w, h, extra) => Object.assign({ k, x, y, w: w || 1, h: h || 1 }, extra);
  C.rooms = {
    lc_park: {
      name: 'Bach Dang lake park', nameVi: 'Công viên bờ hồ Bạch Đằng', floor: 'lostcat_grass', wall: '#9fc7d9', outdoor: true, around: 'lostcat_lake',
      doors: [],
      props: [
        P('path', 10, 5.1, 17.6, 1.1, { flat: true }), P('path', 6.5, 2.4, 1.3, 2.4, { flat: true }), P('path', 3.6, 6.6, 1.2, 2.2, { flat: true }),
        P('lostcat_water', 15, 2, 8, 2, { flat: true }), P('lostcat_shore', 15, 2, 8, 2),
        P('lostcat_boat', 15.6, 2.15, 2.4, 0.5),
        P('lostcat_basins', 3, 3, 2.4, 1), P('lostcat_balloons', 9.1, 2.05, 0.9, 0.6),
        P('lostcat_peach', 1.8, 1.7, 1.2, 0.9), P('lostcat_peach', 18.2, 6.6, 1.2, 0.9),
        P('bench', 13, 4.2, 2.2, 0.7), P('lostcat_kumquat', 7.8, 7.3, 0.8, 0.7), P('lostcat_flowers', 14.6, 7.3, 3, 0.7),
      ],
    },
  };

  // Clue ids start with lc_: clue pictures of all cases share one table.
  C.clues = {
    lc_prints: { en: 'small footprints', vi: 'những dấu chân nhỏ', desc: 'There are some small wet footprints next to Mrs. Sau’s fish basins. They are a cat’s footprints. They go to the red bridge.', descVi: 'Có mấy dấu chân nhỏ, ướt, ngay cạnh mấy chậu cá của cô Sáu. Đó là dấu chân mèo. Chúng đi về phía cây cầu đỏ.', where: 'Bach Dang lake park' },
    lc_fur: { en: 'orange fur', vi: 'lông mèo màu cam', desc: 'There is some orange fur under the bridge. There is a fish smell too. But there isn’t a cat.', descVi: 'Dưới gầm cầu có ít lông màu cam. Còn có cả mùi cá nữa. Nhưng không có con mèo nào.', where: 'Bach Dang lake park' },
    lc_crane: { en: 'white paper crane', vi: 'con hạc giấy trắng', desc: 'A white paper crane on the grass next to the little boat. Vy stands here with some fish for Muop, and then she goes. There aren’t any words on it.', descVi: 'Một con hạc giấy trắng trên bãi cỏ cạnh chiếc thuyền nhỏ. Vy đứng ở đây cho Mướp ăn cá, rồi vội vàng bỏ đi. Trên con hạc không có chữ nào.', where: 'Bach Dang lake park' },
  };
  C.docs = {};

  const V = (en, ipa, vi, ex, exVi, forms) => ({ en, ipa, vi, ex, exVi, forms });
  C.vocab = {
    lake: V('lake', '/leɪk/', 'hồ (nước)', 'There are a lot of fish in the lake.', 'Có rất nhiều cá ở dưới hồ.', ['lakes']),
    fish: V('fish', '/fɪʃ/', 'cá', 'Muop loves fish.', 'Mướp mê cá.'),
    footprint: V('footprint', '/ˈfʊtprɪnt/', 'dấu chân', 'There are some small footprints on the grass.', 'Có mấy dấu chân nhỏ trên bãi cỏ.', ['footprints']),
    bridge: V('bridge', '/brɪdʒ/', 'cây cầu', 'You should look under the bridge.', 'Cháu nên tìm dưới gầm cầu.', ['bridges']),
    balloon: V('balloon', '/bəˈluːn/', 'quả bóng bay', 'Mr. Vui sells red balloons at Tet.', 'Chú Vui bán bóng bay đỏ dịp Tết.', ['balloons']),
    smell: V('smell', '/smel/', 'mùi; ngửi thấy', 'There is a fish smell here.', 'Ở đây có mùi cá.', ['smells']),
    boat: V('boat', '/bəʊt/', 'chiếc thuyền', 'There is a little boat on the lake.', 'Có một chiếc thuyền nhỏ trên hồ.', ['boats']),
  };

  const Q = (id, q, opts) => ({ id, type: 'mcq', q, opts: opts.map(o => (o[1] === 1 ? { t: o[0], ok: true } : { t: o[0], why: o[1] })) });
  C.lessons = {
    should: {
      title: 'should / shouldn’t · some / any',
      body: [
        'should + động từ = nên làm gì (lời khuyên): You should look for him.',
        'shouldn’t (= should not) + động từ = không nên làm gì: You shouldn’t cry.',
        'Sau should / shouldn’t, động từ giữ nguyên: không thêm s, không có to. He should go. (không nói “should goes”, “should to go”)',
        'some = một vài, một ít: dùng trong câu khẳng định. There are some footprints here. · I have some fish.',
        'any = nào, chút nào: dùng trong câu phủ định và câu hỏi. There isn’t any fish on the ground. · Is there any fish here?',
      ],
      examples: [['You should look under the bridge.', 'Cháu nên tìm dưới gầm cầu.'], ['You shouldn’t run near the lake.', 'Cháu không nên chạy gần hồ.'], ['There are some footprints here.', 'Ở đây có mấy dấu chân.'], ['Is there any fish here?', 'Ở đây có cá không?']],
      quick: Q('lc_q_should', 'Bạn muốn khuyên Lan: “Cậu không nên khóc.” Chọn câu đúng.', [
        ['You shouldn’t cry.', 1],
        ['You should cry.', '“should” là NÊN. Muốn nói KHÔNG NÊN thì dùng “shouldn’t”.'],
        ['You shouldn’t to cry.', 'Sau shouldn’t, động từ đứng ngay sau, không có “to”: You shouldn’t cry.'],
      ]),
    },
  };

  // ---- this side story's part of the long story (cases/mua-1.js) --------------------------------------
  // No crane word: the crane of this story has no word on it. No newspaper: the paper comes out after the big cases.
  C.notes = [
    { id: 'lc_crane', thread: 'cranes', text: 'Chuyện nhỏ ở hồ Bạch Đằng, mùng 5 Tết: Vy lớp 6B cho Mướp ăn cá cạnh chiếc thuyền nhỏ. Vừa thấy thám tử, Vy đỏ mặt rồi vội vàng bỏ đi… để lại một con hạc trắng chưa viết chữ. Hạc giấy trắng, giống hệt những con hạc kia. Chỉ là chưa có chữ. Vy định viết gì?' },
  ];

  C.dict = Object.assign({}, TT.dict, TT.state.parseDict(`
fish=cá
wet=ướt
fur=lông (của con vật)
cry=khóc
shout=hét to, gọi to
shh=suỵt (bảo im lặng)
meow=meo (tiếng mèo kêu)
cat=con mèo
cats=những con mèo
grass=bãi cỏ
ground=mặt đất
basin=cái chậu
basins=những cái chậu
crane=con hạc
quietly=khẽ, nhỏ nhẹ
slowly=chầm chậm
exercise=bài tập thể dục (do exercise = tập thể dục)
fresh=tươi
lucky=may mắn
red=màu đỏ
yellow=màu vàng
orange=màu cam
white=màu trắng
hungry=đói
kind=tốt bụng
shy=nhút nhát
bye=tạm biệt
aren't=không là, không có (are not)
break=giờ nghỉ (break time = giờ ra chơi)
gives=cho, đưa
shut=đóng
backdoor=cửa sau
great=giỏi, tuyệt vời
child=cháu, đứa trẻ
children=các cháu, trẻ em
wrong=có chuyện, không ổn (What’s wrong? = Có chuyện gì thế?)
excuse=xin lỗi (Excuse me = Cho tôi hỏi)
happy=vui vẻ (Happy New Year = Chúc mừng năm mới)
new=mới
year=năm
worry=lo lắng (Don’t worry = Đừng lo)
together=cùng nhau
wait=đợi, chờ
maybe=có lẽ, biết đâu
gate=cổng
place=chỗ, nơi
places=những chỗ, nơi
quiet=yên tĩnh
sells=bán
bad=hư, xấu
love=thương, yêu
loves=rất thích, mê
alone=một mình
again=lại, lần nữa
close=đóng
back=phía sau (back door = cửa sau)
door=cửa
every=mỗi, mọi (every day = ngày nào cũng)
always=luôn luôn
words=lời nói, từ ngữ (nice words = lời hay ý đẹp)
nice=hay, đẹp, tốt
eating=đang ăn
look=nhìn, tìm (look for = tìm kiếm; look under = tìm dưới)
dog=con chó
any=nào, chút nào (trong câu hỏi và câu phủ định)
fold=gấp (giấy)
folds=gấp (giấy)
little=nhỏ, bé
many=nhiều (đi với danh từ đếm được số nhiều)
park=công viên
run=chạy
um=ừm (tiếng ngập ngừng)
stand=đứng
stands=đứng
`));
})();
