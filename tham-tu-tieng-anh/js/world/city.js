// The detective's city: twenty blocks between eleven streets, what stands on every block, the places a
// detective can go to, the way along the streets from one place to another, and which case happens where.
// Everything is measured in squares of ground: x runs down and to the right on the map, y down and to the
// left. The pictures come from Blender (hinh-anh/thanh-pho); the map itself is drawn by js/ui/city.js.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const RX = [3, 15, 27, 39, 51, 63], RY = [3, 15, 27, 39, 51];     // the middle of every street
  const W = 66, H = 54;
  const ROAD = 1, PAVE = 0.7, EDGE = ROAD + PAVE;                    // half a street; its pavement; where the plots begin
  const BLOCK = 12 - 2 * EDGE;                                       // a block is 8.6 squares each way
  const art = () => TT.cityArt || {};

  // ---- what stands where ---------------------------------------------------------------------------
  // items: {k: picture, x, y: the back corner of its plot, w, d: the plot, flip: mirrored, of: the place it belongs to}
  // grounds: flat patches painted on the ground {kind, x, y, w, d}
  const items = [], grounds = [], places = {}, blocks = {};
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
      south('bookshop', 5.5); put('house2', 0.5, 0.3); put('house4', 4.6, 0.3);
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
      place('park', 'Fun park', 'Khu vui chơi', '/fʌn pɑːk/', put('wheel0', 0.4, 2.9));
      places.park.door.x = bx() + 4.3;
      put('parkgate', 2.8, 7.4, { of: 'park' }); put('tent', 5.3, 3.6, { of: 'park' }); put('carousel', 4.6, 0.3, { of: 'park' });
      trees([0.6, 0.7, 'tree2'], [2.4, 0.7], [0.6, 7.6], [8.1, 7.6, 'tree2'], [1.9, 6.0, 'bush'], [8.2, 0.6, 'pine']);
      put('bench', 6.2, 7.2); put('lamp', 1.6, 7.4); put('lamp', 5.9, 7.4);
    });
    at(2, 1, 'Quảng trường', () => {
      ground('paved', 0, 0, BLOCK, BLOCK);
      place('square', 'Square', 'Quảng trường', '/skweə(r)/', put('fountain', 2.8, 2.8));
      put('statue', 3.8, 0.4);
      for (const [dx, dy] of [[0.3, 0.3], [7.3, 0.3], [0.3, 7.3], [7.3, 7.3]]) put('lamp', dx, dy);
      for (const [dx, dy] of [[1.4, 3.8], [6.2, 3.8]]) put('bench', dx, dy, { flip: true });
      put('bench', 3.8, 6.3); put('bench', 2.6, 6.3); put('bench', 5.0, 6.3);
      trees([1.5, 1.5, 'tree2'], [7.1, 1.5, 'tree2'], [1.5, 7.1, 'tree2'], [7.1, 7.1, 'tree2'], [2.9, 1.2, 'bush'], [5.7, 1.2, 'bush']);
    });
    at(3, 1, 'Phố Ẩm thực', () => {
      place('restaurant', 'Restaurant', 'Nhà hàng', '/ˈrestrɒnt/', south('restaurant', 0.4));
      south('cafe', 5.2); put('bakery', 0.5, 0.3); put('icecream', 5.0, 0.3);
      trees([4.2, 1.6, 'tree2'], [4.8, 4.0, 'bush'], [8.3, 4.6]);
    });
    at(4, 1, 'Khu Chung cư Bình Minh', () => {
      south('flats1', 0.6); south('flats2', 5.0); put('house2', 0.5, 0.3); put('house3', 5.0, 0.3);
      trees([4.3, 7.3], [4.2, 2.0, 'pine'], [4.3, 4.6, 'tree2'], [8.2, 4.4, 'bush']);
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
    at(2, 2, 'Công viên Hồ Xanh', () => {
      ground('lake', 1.6, 1.8, 5.4, 4.6);
      trees([0.6, 0.6, 'tree2'], [2.4, 0.7, 'pine'], [4.3, 0.5], [6.2, 0.7, 'pine'], [8.0, 0.6, 'tree2'], [0.6, 2.8], [0.5, 5.0, 'pine'], [8.1, 3.0, 'pine'], [8.1, 5.2],
        [0.7, 7.8, 'tree2'], [2.6, 7.9, 'bush'], [6.0, 7.9, 'bush'], [8.0, 7.8, 'tree2']);
      put('bench', 2.6, 6.9); put('bench', 5.2, 6.9); put('lamp', 3.9, 7.3);
    });
    at(3, 2, 'Phố Điện ảnh', () => {
      place('cinema', 'Cinema', 'Rạp chiếu phim', '/ˈsɪnəmə/', south('cinema', 0.3));
      south('flowers', 5.5); put('pharmacy', 0.5, 0.3); put('office', 5.0, 0.3);
      trees([4.2, 1.6], [4.4, 3.6, 'bush'], [8.3, 4.2, 'tree2']);
    });
    at(4, 2, 'Khu Hành chính', () => {
      place('police', 'Police station', 'Đồn cảnh sát', '/pəˈliːs ˈsteɪʃn/', south('police', 0.3));
      south('post', 4.5); put('house1', 0.5, 0.3); put('house5', 5.0, 0.3);
      trees([4.2, 1.6, 'pine'], [4.4, 3.8], [8.3, 4.4, 'bush']);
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
      ground('tarmac', 0.4, 0.3, 4.2, 3.6);
      place('supermarket', 'Supermarket', 'Siêu thị', '/ˈsuːpəmɑːkɪt/', south('supermarket', 1.3));
      put('office', 5.3, 0.3);
      trees([0.5, 6.0, 'bush'], [8.2, 6.0, 'bush'], [5.0, 2.0, 'tree2']);
    });
    at(3, 3, 'Sân vận động', () => {
      ground('field', 0.8, 1.2, 7, 5.4);
      put('goal', 0.9, 2.9, { flip: true }); put('goal', 6.7, 2.9, { flip: true });
      trees([0.5, 0.5, 'tree2'], [3.0, 0.5, 'pine'], [5.6, 0.5, 'pine'], [8.1, 0.5, 'tree2'], [0.5, 7.9], [8.1, 7.9]);
      put('bench', 2.6, 7.3); put('bench', 3.8, 7.3); put('bench', 5.0, 7.3);
    });
    at(4, 3, 'Khu Rừng Thông', () => {
      south('house6', 0.6); south('house4', 5.0);
      trees([0.8, 0.8, 'pine'], [2.4, 1.4, 'pine'], [4.0, 0.7, 'pine'], [5.6, 1.5, 'pine'], [7.4, 0.8, 'pine'], [1.5, 3.0, 'pine'], [3.4, 3.2, 'tree2'], [5.2, 3.4, 'pine'],
        [7.0, 3.0, 'pine'], [8.2, 2.0, 'pine'], [4.3, 7.3, 'bush'], [8.2, 4.6]);
    });
    // a ring of trees round the town
    let s = 5;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const edge = (x, y) => items.push({ k: r() < 0.55 ? 'pine' : r() < 0.5 ? 'tree1' : 'tree2', x: x - 0.5, y: y - 0.5, w: 1, d: 1 });
    for (let x = 0.6; x < W - 1; x += 1.5 + r()) if (!RX.some(v => Math.abs(v - x) < 2.2)) { edge(x, 0.5 + r() * 0.4); edge(x, H - 0.5 - r() * 0.4); }
    for (let y = 2; y < H - 2; y += 1.5 + r()) if (!RY.some(v => Math.abs(v - y) < 2.2)) { edge(0.5 + r() * 0.4, y); edge(W - 0.5 - r() * 0.4, y); }
  }
  build();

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

  TT.city = { W, H, RX, RY, ROAD, PAVE, EDGE, BLOCK, places, items, grounds, blocks, route, cases, casesAt, status, rank };
})();
