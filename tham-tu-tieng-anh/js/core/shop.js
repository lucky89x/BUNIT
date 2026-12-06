// The shop: things the detective can wear or ride, bought with the stars of the wallet. Each one is an
// English word to learn. The pictures are made in Blender (tools/blender/phu-kien.py) and drawn over the
// detective's own picture (js/art/wear.js); a shirt colour tints the shirt of that picture.
// What a detective owns is profile.items, what they wear is profile.wear: { slot: id } (js/core/store.js).
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const SLOTS = [
    { id: 'hat', vi: 'Mũ', en: 'Hats', icon: '🧢' },
    { id: 'face', vi: 'Kính', en: 'Glasses', icon: '👓' },
    { id: 'neck', vi: 'Quanh cổ', en: 'Scarves', icon: '🧣' },
    { id: 'back', vi: 'Sau lưng', en: 'On your back', icon: '🎒' },
    { id: 'shirt', vi: 'Áo', en: 'T-shirts', icon: '👕' },
    { id: 'ride', vi: 'Xe', en: 'Wheels', icon: '🛹' },
  ];
  const tee = (en, ipa, vi, color) => ({ slot: 'shirt', en: en + ' T-shirt', ipa: '/' + ipa + ' ˈtiː ʃɜːt/', vi: 'áo phông ' + vi, price: 40, color });
  const items = {
    helmet: { slot: 'hat', en: 'helmet', ipa: '/ˈhelmɪt/', vi: 'mũ bảo hiểm', price: 120, note: 'Đi xe đạp, xe scooter hay ván trượt đều nên đội.' },
    conical: { slot: 'hat', en: 'conical hat', ipa: '/ˈkɒnɪkl hæt/', vi: 'nón lá', price: 100 },
    beanie: { slot: 'hat', en: 'woolly hat', ipa: '/ˈwʊli hæt/', vi: 'mũ len', price: 80 },
    crown: { slot: 'hat', en: 'crown', ipa: '/kraʊn/', vi: 'vương miện', price: 150 },
    sunglasses: { slot: 'face', en: 'sunglasses', ipa: '/ˈsʌnɡlɑːsɪz/', vi: 'kính râm', price: 90 },
    glasses: { slot: 'face', en: 'glasses', ipa: '/ˈɡlɑːsɪz/', vi: 'kính tròn', price: 70 },
    redscarf: { slot: 'neck', en: 'red scarf', ipa: '/red skɑːf/', vi: 'khăn quàng đỏ', price: 60 },
    scarf: { slot: 'neck', en: 'scarf', ipa: '/skɑːf/', vi: 'khăn len', price: 70 },
    bowtie: { slot: 'neck', en: 'bow tie', ipa: '/ˌbəʊ ˈtaɪ/', vi: 'nơ đeo cổ', price: 60 },
    cape: { slot: 'back', en: 'cape', ipa: '/keɪp/', vi: 'áo choàng thám tử', price: 150 },
    backpack: { slot: 'back', en: 'backpack', ipa: '/ˈbækpæk/', vi: 'ba lô', price: 100 },
    red: tee('red', 'red', 'đỏ', '#d8413a'),
    yellow: tee('yellow', 'ˈjeləʊ', 'vàng', '#f2c230'),
    green: tee('green', 'ɡriːn', 'xanh lá', '#4caf50'),
    blue: tee('blue', 'bluː', 'xanh dương', '#3b7dd8'),
    pink: tee('pink', 'pɪŋk', 'hồng', '#ef7fb0'),
    purple: tee('purple', 'ˈpɜːpl', 'tím', '#8e5bc8'),
    skateboard: { slot: 'ride', en: 'skateboard', ipa: '/ˈskeɪtbɔːd/', vi: 'ván trượt', price: 200, speed: 1.5 },
    scooter: { slot: 'ride', en: 'scooter', ipa: '/ˈskuːtə/', vi: 'xe trượt scooter', price: 300, speed: 1.8 },
    bicycle: { slot: 'ride', en: 'bicycle', ipa: '/ˈbaɪsɪkl/', vi: 'xe đạp', price: 450, speed: 2.4 },
  };

  const owns = (p, id) => !!(p && Array.isArray(p.items) && p.items.includes(id));
  function canBuy(p, id) {
    const it = items[id];
    if (!it || !p) return { ok: false, short: 0 };
    if (owns(p, id)) return { ok: false, owned: true, short: 0 };
    const short = Math.max(0, it.price - (p.wallet || 0));
    return { ok: short === 0, short };
  }
  // What is worn, place by place: { slot: item }, only things the shop sells and the detective owns.
  function worn(p) {
    const out = {};
    const w = p && p.wear;
    if (!w || typeof w !== 'object') return out;
    for (const slot in w) {
      const it = items[w[slot]];
      if (it && it.slot === slot && owns(p, w[slot])) out[slot] = Object.assign({ id: w[slot] }, it);
    }
    return out;
  }
  // How much faster than walking the detective goes on the city map.
  const speed = p => (worn(p).ride || {}).speed || 1;

  TT.shop = { SLOTS, items, item: id => items[id] || null, owns, canBuy, worn, speed };
})();
