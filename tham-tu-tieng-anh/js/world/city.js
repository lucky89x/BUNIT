// The detective's city: twenty-four blocks between twelve streets, a river with a bridge, forest all round, what stands on every block, the places a
// detective can go to, the way along the streets from one place to another, and which case happens where.
// Everything is measured in squares of ground: x runs down and to the right on the map, y down and to the
// left. The pictures come from Blender (hinh-anh/thanh-pho); the map itself is drawn by js/ui/city.js.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const RX = [3, 15, 27, 39, 51, 63, 75], RY = [3, 15, 27, 39, 51];     // the middle of every street
  const W = 78, H = 54;
  const river = { y0: -9, y1: -2, bridge: RX[3] };                   // the river north of the town; one street crosses it
  const ROAD = 1, PAVE = 0.7, EDGE = ROAD + PAVE;                    // half a street; its pavement; where the plots begin
  const BLOCK = 12 - 2 * EDGE;                                       // a block is 8.6 squares each way
  const art = () => TT.cityArt || {};

  // ---- what stands where ---------------------------------------------------------------------------
  // items: {k: picture, x, y: the back corner of its plot, w, d: the plot, flip: mirrored, of: the place it belongs to}
  // grounds: flat patches painted on the ground {kind, x, y, w, d}
  // outside: forest, hills, the far bank of the river: everything that stands beyond the town
  const items = [], grounds = [], places = {}, blocks = {}, outside = [];
  let col = 0, row = 0;
  const bx = () => RX[col] + EDGE, by = () => RY[row] + EDGE;
  function put(k, dx, dy, extra) {
    const a = art()[k] || { w: 1, d: 1 }, flip = !!(extra && extra.flip);
    const it = Object.assign({ k, x: bx() + dx, y: by() + dy, w: flip ? a.d : a.w, d: flip ? a.w : a.d }, extra);
    items.push(it);
    return it;
  }
  // On the south edge of the block, facing its street.
  const south = (k, dx, extra) => put(k, dx, BLOCK - 0.2 - (art()[k] || { d: 3 }).d, extra);
  const ground = (kind, dx, dy, w, d) => grounds.push({ kind, x: bx() + dx, y: by() + dy, w, d });
  const trees = (...list) => { for (const [dx, dy, k] of list) put(k || 'tree1', dx - 0.5, dy - 0.5); };
  // A place: the building the detective walks to. Its door is on the street south of its block.
  function place(id, name, nameVi, ipa, it) {
    it.of = id;
    places[id] = { id, name, nameVi, ipa, kind: it.k, x: it.x, y: it.y, w: it.w, d: it.d, door: { x: it.x + it.w / 2, y: RY[row + 1] }, block: [col, row] };
  }
  const at = (c, r, name, fn) => { col = c; row = r; blocks[c + ',' + r] = name; fn(); };

  // Trees along the edges of every block and in its free corners: a green town. Nothing is planted in
  // front of a building that faces its street, on a field, a car park, a lake, or too close to anything.
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const within = (x, y, o, m) => x > o.x - m && x < o.x + o.w + m && y > o.y - m && y < o.y + o.d + m;
  function plant() {
    const big = items.filter(i => i.w >= 2 || i.d >= 2), small = items.filter(i => !(i.w >= 2 || i.d >= 2));
    const bare = grounds.filter(g => g.kind !== 'paved' && g.kind !== 'yard'), yards = grounds.filter(g => g.kind === 'yard');
    const kinds = ['tree1', 'tree2', 'tree3', 'tree1', 'tree2', 'blossom', 'tree3', 'bush'], done = [];
    const street = o => RY.find(v => v > o.y);
    const front = (x, y, o) => o.d >= 3 && o.w >= 3 && street(o) - (o.y + o.d) <= 2.2 && x > o.x - 0.3 && x < o.x + o.w + 0.3 && y > o.y + o.d - 0.3 && y < street(o);
    // where a building really stands on its plot: a tree may grow beside it and behind it, but not at its door
    const foot = o => { const a = art()[o.k]; return a && a.f && !o.flip && o.w >= 3 ? { x: o.x + a.f[0], y: o.y + a.f[1], w: a.f[2] - a.f[0], d: a.f[3] - a.f[1] } : o; };
    const feet = big.map(o => [o, foot(o)]);
    const door = (x, y, f) => f.d >= 1.5 && x > f.x - 0.2 && x < f.x + f.w + 0.2 && y >= f.y + f.d && y < f.y + f.d + 1.3;
    const free = (x, y) => !feet.some(([o, f]) => within(x, y, f, 0.3) || door(x, y, f) || front(x, y, o)) && !bare.some(g => within(x, y, g, 0.35))
      && !small.some(o => Math.hypot(o.x + o.w / 2 - x, o.y + o.d / 2 - y) < 1.0) && !done.some(p => Math.hypot(p[0] - x, p[1] - y) < 1.1)
      && !Object.values(places).some(p => Math.abs(x - p.door.x) < 0.8 && y > p.y + p.d && y < p.door.y);
    const set = (x, y, k) => { if (free(x, y)) { done.push([x, y]); items.push({ k: k || kinds[Math.floor(rnd() * kinds.length)], x: x - 0.5, y: y - 0.5, w: 1, d: 1 }); } };
    for (let c = 0; c + 1 < RX.length; c++) for (let r = 0; r + 1 < RY.length; r++) {
      const x0 = RX[c] + EDGE, y0 = RY[r] + EDGE, j = () => (rnd() - 0.5) * 0.3;
      for (let t = 0.55; t < BLOCK - 0.4; t += 1.25) {
        set(x0 + t + j(), y0 + 0.5); set(x0 + t + j(), y0 + BLOCK - 0.5); set(x0 + 0.5, y0 + t + j()); set(x0 + BLOCK - 0.5, y0 + t + j());
      }
      for (let n = 0; n < 26; n++) {
        const x = x0 + 1.4 + rnd() * (BLOCK - 2.8), y = y0 + 1.4 + rnd() * (BLOCK - 2.8);
        if (!yards.some(g => within(x, y, g, 0.3))) set(x, y);
      }
    }
    // the bank of the river, between the first street and the water
    for (let x = 0.8; x < W; x += 1.6 + rnd()) if (Math.abs(x - river.bridge) > 2.6 && !RX.some(v => Math.abs(v - x) < 1.7)) set(x, 0.55 + rnd() * 0.3, rnd() < 0.3 ? 'blossom' : undefined);
  }

  // Round the town: a belt of forest that the roads disappear into, hills far away, the other bank.
  function surround() {
    const out = (k, x, y, w, d) => outside.push({ k, x, y, w: w || 1, d: d || 1 });
    out('arch', river.bridge - 2.2, river.y0 - 0.5, 1, 8); out('arch', river.bridge + 1.2, river.y0 - 0.5, 1, 8);
    out('boat', 22, -6.4, 2, 1); out('boat', 57, -4.6, 2, 1);
    for (const [k, x, y] of [['house1', 8, -13.5], ['house5', 20, -14], ['house3', 31, -13.2], ['house2', 47, -13.6], ['house6', 58, -14.2], ['house4', 69, -13.4]]) out(k, x, y, 3, 3);
    for (let i = 0, x = -14; x < W + 12; x += 7.5, i++) out(i % 2 ? 'mount1' : 'mount2', x, -25 - (i % 3), 6, 6);
    for (let i = 0, y = -14; y < H + 6; y += 8, i++) out(i % 2 ? 'mount2' : 'mount1', -19 - (i % 2) * 2, y, 6, 6);
    const road = (x, y) => (RY.some(v => Math.abs(y - v) < 1.9) && x > -5.5 && x < W + 5.5) || (RX.some(v => Math.abs(x - v) < 1.9) && y > 0 && y < H + 5.5)
      || (Math.abs(x - river.bridge) < 2.6 && y > river.y0 - 5.5 && y < 0);
    const taken = (x, y) => outside.some(o => o.w >= 3 && within(x, y, o, 0.5));
    for (let x = -11; x < W + 11; x += 2.0) for (let y = river.y0 - 11; y < H + 11; y += 2.0) {
      const px = x + rnd() * 1.2, py = y + rnd() * 1.2;
      if (px > -0.6 && px < W + 0.6 && py > river.y0 - 0.9 && py < H + 0.6) continue;              // the town and its river
      if (py > river.y0 - 0.9 && py < river.y1 + 0.9) continue;                                    // the river runs on beyond the town
      if (road(px, py) || taken(px, py)) continue;
      const u = rnd();
      out(u < 0.4 ? 'pine' : u < 0.65 ? 'tree3' : u < 0.82 ? 'tree1' : u < 0.96 ? 'tree2' : 'blossom', px - 0.5, py - 0.5);
    }
  }

  function build() {
    at(0, 0, 'Khu Hoa Sữa', () => {
      place('home', 'Home', 'Nhà của em', '/həʊm/', south('home', 5.2));
      south('house1', 0.6); put('house3', 0.5, 0.3); put('house5', 5.0, 0.3);
      trees([4.3, 7.4], [4.2, 1.8, 'tree2'], [4.4, 4.4, 'bush'], [1.2, 4.4, 'pine'], [8.0, 4.4]);
    });
    at(1, 0, 'Khu Trường học', () => {
      ground('yard', 0, 3.0, BLOCK, BLOCK - 3.0); ground('field', 1.3, 0.3, 6, 2.5);
      place('school', 'School', 'Trường Sao Mai', '/skuːl/', south('school', 0.8));
      put('goal', 1.4, 0.55, { flip: true }); put('goal', 6.2, 0.55, { flip: true });
      trees([0.5, 0.6, 'tree2'], [8.1, 0.7], [8.1, 2.4, 'tree2'], [0.5, 2.6]);
    });
    at(2, 0, 'Khu Sách', () => {
      place('library', 'Library', 'Thư viện', '/ˈlaɪbrəri/', south('library', 0.3));
      place('bookshop', 'Bookshop', 'Cửa hàng sách', '/ˈbʊkʃɒp/', south('bookshop', 5.5));
      put('house2', 0.5, 0.3); put('house4', 4.6, 0.3);
      trees([4.0, 1.6], [8.2, 1.2, 'pine'], [8.2, 3.4, 'bush']);
    });
    at(3, 0, 'Khu Bảo tàng', () => {
      ground('paved', 0.6, 2.6, 7.4, 6);
      place('museum', 'Museum', 'Bảo tàng', '/mjuˈziːəm/', south('museum', 1.3));
      put('statue', 0.2, 7.2); put('statue', 7.5, 7.2);
      trees([0.7, 0.7, 'tree2'], [2.6, 0.9, 'pine'], [4.5, 0.6], [6.4, 0.9, 'pine'], [8.0, 0.7, 'tree2'], [0.6, 2.6, 'bush'], [8.1, 2.6, 'bush']);
      put('bench', 3.2, 1.6); put('bench', 5.0, 1.6);
    });
    at(4, 0, 'Sân bay', () => {
      ground('tarmac', 0, 0, BLOCK, 4.2);
      place('airport', 'Airport', 'Sân bay', '/ˈeəpɔːt/', south('terminal', 0.3));
      put('plane', 1.8, 0.1);
    });

    at(0, 1, 'Phố Hàng Quà', () => {
      place('shop', 'Toy shop', 'Cửa hàng đồ chơi', '/tɔɪ ʃɒp/', south('toyshop', 0.6));
      place('grocery', 'Grocery', 'Tiệm tạp hoá', '/ˈɡrəʊsəri/', south('grocery', 5.0));
      put('house6', 0.5, 0.3); put('house1', 5.0, 0.3);
      trees([4.3, 7.3, 'bush'], [4.2, 1.6], [4.3, 4.3, 'tree2'], [0.8, 4.3, 'bush']);
    });
    at(1, 1, 'Khu vui chơi', () => {
      ground('paved', 0, 0, BLOCK, BLOCK);
      place('park', 'Fun park', 'Khu vui chơi', '/fʌn pɑːk/', put('wheel0', 0.4, 3.7));
      places.park.door.x = bx() + 4.3;
      put('parkgate', 2.8, 7.4, { of: 'park' }); put('tent', 5.4, 3.9, { of: 'park' }); put('carousel', 5.2, 0.4, { of: 'park' }); put('coaster', 0.5, 0.3, { of: 'park' });
      trees([0.6, 7.6, 'blossom'], [8.1, 7.6, 'tree2'], [1.9, 6.4, 'bush'], [4.8, 3.2, 'bush']);
      put('bench', 6.2, 7.2); put('lamp', 1.6, 7.4); put('lamp', 5.9, 7.4); put('bed1', 0.4, 6.4); put('bed2', 6.4, 6.9);
    });
    at(2, 1, 'Quảng trường Trung tâm', () => {
      ground('paved', 0, 4.2, BLOCK, BLOCK - 4.2);
      place('townhall', 'Town hall', 'Uỷ ban nhân dân', '/ˈtaʊn hɔːl/', put('townhall', 0.8, 0.2));
      places.townhall.door.x = bx() + 2.2;
      place('square', 'Square', 'Quảng trường', '/skweə(r)/', put('fountain', 2.8, 5.0));
      places.square.door.x = bx() + 6.4;
      put('statue', 0.9, 5.2); put('statue', 6.7, 5.2);
      for (const [dx, dy] of [[0.2, 7.5], [7.4, 7.5], [0.2, 4.3], [7.4, 4.3]]) put('lamp', dx, dy);
      put('bench', 1.0, 7.0); put('bench', 6.6, 7.0);
      put('bed1', 0.4, 6.2); put('bed2', 6.2, 6.2);
    });
    at(3, 1, 'Phố Ẩm thực', () => {
      place('restaurant', 'Restaurant', 'Nhà hàng', '/ˈrestrɒnt/', south('restaurant', 0.4));
      south('cafe', 5.2); put('icecream', 5.0, 0.3);
      place('bakery', 'Bakery', 'Tiệm bánh', '/ˈbeɪkəri/', put('bakery', 0.5, 0.3));
      places.bakery.door.x = bx() + 4.7;
      trees([4.2, 1.6, 'tree2'], [4.8, 4.0, 'bush'], [8.3, 4.6]);
    });
    at(4, 1, 'Phố Ngân hàng', () => {
      place('bank', 'Bank', 'Ngân hàng', '/bæŋk/', south('bank', 0.2));
      place('post', 'Post office', 'Bưu điện', '/ˈpəʊst ɒfɪs/', south('post', 4.5));
      put('flats1', 0.5, 0.3); put('flats2', 5.0, 0.3);
      trees([4.2, 2.0, 'pine'], [8.2, 4.4, 'bush']);
    });
    at(5, 1, 'Khu Hoa Phượng', () => {
      south('house1', 0.6); south('house6', 5.0); put('house3', 0.5, 0.3); put('house5', 5.0, 0.3);
      trees([4.3, 7.3, 'blossom'], [4.3, 4.4, 'tree2'], [1.0, 4.4, 'bush']);
    });

    at(0, 2, 'Khu Hoa Mai', () => {
      south('house5', 0.6); south('house3', 5.0); put('house4', 0.5, 0.3); put('house6', 5.0, 0.3);
      trees([4.3, 7.3, 'tree2'], [4.2, 1.6], [1.0, 4.4, 'bush'], [4.3, 4.4, 'pine'], [8.1, 4.4]);
    });
    at(1, 2, 'Khu Chợ', () => {
      ground('paved', 0, 0, BLOCK, BLOCK);
      place('market', 'Market', 'Chợ', '/ˈmɑːkɪt/', put('marketgate', 2.8, 7.4));
      [[0.5, 4.6, 1], [3.3, 4.6, 2], [6.1, 4.6, 3], [0.5, 1.6, 2], [3.3, 1.6, 3], [6.1, 1.6, 1]].forEach(([dx, dy, n]) => put('stall' + n, dx, dy, { of: 'market' }));
      trees([0.5, 0.5], [8.1, 0.5, 'tree2'], [0.6, 7.7, 'bush'], [8.0, 7.7, 'bush']);
    });
    at(2, 2, 'Công viên Trung tâm', () => {
      ground('lake', 1.2, 1.0, 6.2, 4.6);
      place('lakepark', 'Park', 'Công viên trung tâm', '/pɑːk/', south('gazebo', 3.3));
      items.push({ k: 'jet', x: bx() + 3.3, y: by() + 2.3, w: 2, d: 2, of: 'lakepark' });
      trees([0.6, 0.6, 'blossom'], [8.0, 0.6, 'blossom'], [0.5, 3.2, 'tree3'], [8.1, 3.4, 'blossom'], [0.7, 7.8, 'blossom'], [8.0, 7.8, 'tree2'], [1.2, 6.2, 'bush'], [7.4, 6.2, 'bush']);
      put('bench', 1.6, 7.0); put('bench', 6.0, 7.0); put('lamp', 2.6, 7.4); put('lamp', 5.6, 7.4); put('bed1', 0.9, 6.0); put('bed2', 5.9, 6.0);
    });
    at(3, 2, 'Phố Điện ảnh', () => {
      place('cinema', 'Cinema', 'Rạp chiếu phim', '/ˈsɪnəmə/', south('cinema', 0.3));
      south('flowers', 5.5); put('pharmacy', 0.5, 0.3); put('office', 5.0, 0.3);
      trees([4.2, 1.6], [4.4, 3.6, 'bush'], [8.3, 4.2, 'tree2']);
    });
    at(4, 2, 'Khu Hành chính', () => {
      place('police', 'Police station', 'Công an', '/pəˈliːs ˈsteɪʃn/', south('police', 0.2));
      place('culture', 'Culture house', 'Nhà văn hoá', '/ˈkʌltʃə haʊs/', south('culture', 4.4));
      put('house1', 0.5, 0.3); put('house5', 5.0, 0.3);
      trees([4.2, 1.6, 'pine'], [4.4, 3.8]);
    });
    at(5, 2, 'Khu Hoa Sen', () => {
      south('house2', 0.6); south('house4', 5.0); put('house6', 0.5, 0.3); put('house1', 5.0, 0.3);
      trees([4.3, 7.3, 'tree3'], [4.2, 1.6, 'blossom'], [4.3, 4.4, 'bush']);
    });

    at(0, 3, 'Khu Hoa Đào', () => {
      south('house2', 0.6); south('house1', 5.0); put('house5', 0.5, 0.3); put('house3', 5.0, 0.3);
      trees([4.3, 7.3, 'pine'], [4.2, 1.6, 'tree2'], [1.0, 4.4], [4.4, 4.4, 'bush'], [8.1, 4.4, 'pine']);
    });
    at(1, 3, 'Khu Y tế', () => {
      place('hospital', 'Hospital', 'Bệnh viện', '/ˈhɒspɪtl/', south('hospital', 0.3));
      south('pharmacy', 5.5); put('house4', 0.5, 0.3); put('flats1', 5.0, 0.3);
      trees([4.2, 1.6], [4.3, 3.6, 'tree2'], [8.3, 4.4, 'bush']);
    });
    at(2, 3, 'Khu Mua sắm', () => {
      ground('tarmac', 0.4, 0.3, 7.8, 2.8);
      place('mall', 'Shopping mall', 'Trung tâm thương mại', '/ˈʃɒpɪŋ mɔːl/', south('mall', 0.8));
    });
    at(3, 3, 'Sân vận động', () => {
      place('stadium', 'Stadium', 'Sân vận động', '/ˈsteɪdiəm/', put('stadium', 0.3, 0.3));
    });
    at(4, 3, 'Đồi Đền Mẫu', () => {
      place('temple', 'Temple', 'Đền Mẫu', '/ˈtempl/', south('temple', 1.3));
      trees([0.7, 0.7, 'pine'], [2.3, 0.6, 'pine'], [4.0, 0.5, 'blossom'], [5.8, 0.6, 'pine'], [7.6, 0.7, 'pine'], [0.6, 2.6, 'pine'], [8.1, 2.4, 'pine'], [0.6, 4.6, 'blossom'], [8.1, 4.8, 'pine'], [0.7, 6.8, 'pine'], [8.0, 6.9, 'blossom']);
    });
    at(5, 3, 'Vườn hoa Hướng Dương', () => {
      south('house3', 0.6); south('house5', 5.0);
      for (const [dx, dy, n] of [[0.6, 0.6, 1], [3.3, 0.6, 2], [6.0, 0.6, 1], [0.6, 2.4, 2], [3.3, 2.4, 1], [6.0, 2.4, 2]]) put('bed' + n, dx, dy);
      put('bench', 2.8, 3.8); put('bench', 5.0, 3.8); put('lamp', 4.0, 1.5);
      trees([4.3, 7.3, 'blossom'], [0.6, 4.2, 'blossom'], [8.0, 4.2, 'blossom']);
    });
    at(5, 0, 'Khu Nhà ga', () => {
      ground('tarmac', 0, 0, BLOCK, 4.2);
      place('station', 'Station', 'Nhà ga', '/ˈsteɪʃn/', south('station', 0.3));
      put('shelter', 0.5, 0.4); put('shelter', 5.0, 0.4);
      items.push({ k: 'bus_a', x: bx() + 2.2, y: by() + 2.6, w: 0, d: 0 }, { k: 'bus_a', x: bx() + 6.4, y: by() + 2.6, w: 0, d: 0 });
    });
    plant();
  }
  build();
  surround();

  // ---- the streets as a graph -----------------------------------------------------------------------
  const key = (x, y) => x + ',' + y;
  let graph = null;
  function streets() {
    const nodes = {}, link = (a, b) => { const d = Math.abs(a.x - b.x) + Math.abs(a.y - b.y); a.to.push([b, d]); b.to.push([a, d]); };
    const node = (x, y) => nodes[key(x, y)] || (nodes[key(x, y)] = { x, y, to: [] });
    for (const y of RY) {
      const xs = new Set(RX);
      for (const id in places) if (places[id].door.y === y) xs.add(places[id].door.x);
      const line = [...xs].sort((a, b) => a - b).map(x => node(x, y));
      for (let i = 1; i < line.length; i++) link(line[i - 1], line[i]);
    }
    for (const x of RX) for (let j = 1; j < RY.length; j++) link(node(x, RY[j - 1]), node(x, RY[j]));
    return nodes;
  }

  // The way along the streets to the door of a place: the points to walk through.
  // from: a place, or a point on the streets (a corner or a door) when the walk changes half-way.
  function route(from, to) {
    graph = graph || streets();
    const a = typeof from === 'string' ? places[from] && places[from].door : from, b = places[to];
    if (!a || !b) return null;
    const start = graph[key(a.x, a.y)], goal = graph[key(b.door.x, b.door.y)];
    if (!start) return null;
    if (start === goal) return [{ x: goal.x, y: goal.y }];
    const dist = new Map([[start, 0]]), prev = new Map(), open = [start];
    while (open.length) {
      open.sort((p, q) => dist.get(p) - dist.get(q));
      const n = open.shift();
      if (n === goal) break;
      for (const [m, d] of n.to) {
        const nd = dist.get(n) + d;
        if (!dist.has(m) || nd < dist.get(m)) { dist.set(m, nd); prev.set(m, n); if (!open.includes(m)) open.push(m); }
      }
    }
    if (!prev.has(goal)) return null;
    const out = [];
    for (let n = goal; n !== start; n = prev.get(n)) out.unshift({ x: n.x, y: n.y });
    return out;
  }

  // ---- the cases -----------------------------------------------------------------------------------
  // Each case says where it happens (place), which unit of the book it practises, its size and its order.
  const cases = () => Object.values(TT.cases || {}).filter(C => C.place).sort((a, b) => a.order - b.order);
  const casesAt = id => cases().filter(C => C.place === id);

  // 'locked' | 'new' | 'going' | 'done'. A big case opens once `needs` short cases are solved;
  // a case already begun is never locked again.
  function status(profile, C) {
    const S = profile.cases[C.id];
    const begun = S && typeof S === 'object' && S.caseId === C.id;
    if (begun && S.finished) return 'done';
    if (begun && (S.stars > 0 || (S.flags && S.flags.intro) || S.cur)) return 'going';
    const won = X => (profile.solved && profile.solved[X.id]) || (profile.cases[X.id] && profile.cases[X.id].finished);
    const solved = cases().filter(X => X.size === 'short' && won(X)).length;
    return solved >= (C.needs || 0) ? 'new' : 'locked';
  }

  // The detective's rank in the city, from the stars on the record. next: stars still needed for the rank above.
  const RANKS = [[0, 'Thám tử tập sự'], [150, 'Thám tử nhí'], [400, 'Thám tử'], [900, 'Thám tử tài ba'], [1600, 'Thám tử lừng danh']];
  function rank(earned) {
    let i = 0;
    while (i + 1 < RANKS.length && earned >= RANKS[i + 1][0]) i++;
    const up = RANKS[i + 1];
    return { title: RANKS[i][1], level: i + 1, next: up ? up[0] - earned : null, nextTitle: up ? up[1] : null };
  }

  TT.city = { W, H, RX, RY, ROAD, PAVE, EDGE, BLOCK, river, places, items, grounds, blocks, outside, route, cases, casesAt, status, rank };
})();
