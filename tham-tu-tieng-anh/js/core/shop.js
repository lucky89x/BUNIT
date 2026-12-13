// The shop: whole outfits, T-shirt colours and things to ride, bought with the stars of the wallet. Each one
// is an English word to learn. An outfit (or riding) is a whole picture sheet of the detective wearing it,
// drawn with ChatGPT (prompts: hinh-anh/PROMPT-CUA-HANG.md) and fitted by tools/bo-do.py, which lists the
// sheets in hinh-anh/nhan-vat/bo/danh-sach.js (TT.outfitSheets, 'boy-winter': {...}). Only what has a
// picture of this detective can be bought; a T-shirt colour tints the shirt of any sheet.
// What a detective owns is profile.items, what they wear is profile.wear: { slot: id } (js/core/store.js).
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const SLOTS = [
    { id: 'outfit', vi: 'Bộ đồ', en: 'Outfits', icon: '🧥' },
    { id: 'shirt', vi: 'Áo', en: 'T-shirts', icon: '👕' },
    { id: 'ride', vi: 'Xe', en: 'Wheels', icon: '🛹' },
  ];
  const tee = (en, ipa, vi, color) => ({ slot: 'shirt', en: en + ' T-shirt', ipa: '/' + ipa + ' ˈtiː ʃɜːt/', vi: 'áo phông ' + vi, price: 40, color });
  const outfit = (en, ipa, vi, parts, price) => ({ slot: 'outfit', en, ipa: '/' + ipa + '/', vi, parts, price });
  const items = {
    winter: outfit('winter clothes', 'ˈwɪntə kləʊðz', 'đồ mùa đông', 'mũ len, khăn len', 120),
    school: outfit('school uniform', 'skuːl ˈjuːnɪfɔːm', 'đồng phục học sinh', 'khăn quàng đỏ, cặp sách', 100),
    scientist: outfit('scientist', 'ˈsaɪəntɪst', 'nhà khoa học', 'kính tròn, nơ đỏ', 120),
    superhero: outfit('superhero', 'ˈsuːpəhɪərəʊ', 'siêu thám tử', 'áo choàng tím, huy chương vàng', 180),
    summer: outfit('summer clothes', 'ˈsʌmə kləʊðz', 'đồ mùa hè', 'kính râm, nón lá', 140),
    angel: outfit('angel', 'ˈeɪndʒl', 'thiên thần', 'đôi cánh, vương miện nhỏ', 200),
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

  // The picture sheet of the detective `who` ('boy' / 'girl') wearing or riding `id`, or null.
  const sheet = (who, id) => (items[id] && items[id].slot !== 'shirt' && (TT.outfitSheets || {})[who + '-' + id]) || null;
  const ready = (who, id) => !!items[id] && (items[id].slot === 'shirt' || !!sheet(who, id));
  const whoOf = p => (p && p.avatar === 'girl' ? 'girl' : 'boy');
  const owns = (p, id) => !!(p && Array.isArray(p.items) && p.items.includes(id));
  function canBuy(p, id) {
    const it = items[id];
    if (!it || !p) return { ok: false, short: 0 };
    if (owns(p, id)) return { ok: false, owned: true, short: 0 };
    if (!ready(whoOf(p), id)) return { ok: false, soon: true, short: 0 };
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

  TT.shop = { SLOTS, items, item: id => items[id] || null, owns, canBuy, worn, speed, sheet, ready, whoOf };
})();
