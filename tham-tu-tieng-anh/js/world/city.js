// The detective's city: the places on the map, the roads between them, which case happens where.
// Positions are in stage pixels (1280 x 720). The picture of the map is drawn by js/ui/city.js.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  // Two streets across (y) and three down (x). Every place has its door on one of the streets across.
  const ROAD_Y = [240, 490], ROAD_X = [270, 640, 1010], LEFT = 20, RIGHT = 1260;

  // x, y: the middle of the building; door: where its path meets the street.
  // side: -1 when the building stands north of its street, 1 when south.
  const P = (name, nameVi, x, y, doorY, kind) => ({ name, nameVi, x, y, door: { x, y: doorY }, side: y < doorY ? -1 : 1, kind });
  const places = {
    home: P('Home', 'Nhà của em', 120, 118, 240, 'home'),
    school: P('School', 'Trường Sao Mai', 440, 112, 240, 'school'),
    museum: P('Museum', 'Bảo tàng', 830, 112, 240, 'museum'),
    airport: P('Airport', 'Sân bay', 1150, 112, 240, 'airport'),
    shop: P('Shop', 'Cửa hàng', 120, 372, 490, 'shop'),
    park: P('Fun Park', 'Khu vui chơi', 450, 366, 490, 'park'),
    restaurant: P('Restaurant', 'Nhà hàng', 830, 372, 490, 'restaurant'),
    cinema: P('Cinema', 'Rạp chiếu phim', 1150, 372, 490, 'cinema'),
    market: P('Market', 'Chợ', 400, 622, 490, 'market'),
  };

  // ---- the roads as a graph ------------------------------------------------------------------------
  const key = (x, y) => x + ',' + y;
  let graph = null;
  function build() {
    const nodes = {}, link = (a, b) => { const d = Math.hypot(a.x - b.x, a.y - b.y); a.to.push([b, d]); b.to.push([a, d]); };
    const node = (x, y) => nodes[key(x, y)] || (nodes[key(x, y)] = { x, y, to: [] });
    for (const y of ROAD_Y) {
      const xs = new Set(ROAD_X);
      for (const id in places) if (places[id].door.y === y) xs.add(places[id].door.x);
      const row = [...xs].sort((a, b) => a - b).map(x => node(x, y));
      for (let i = 1; i < row.length; i++) link(row[i - 1], row[i]);
    }
    for (const x of ROAD_X) link(node(x, ROAD_Y[0]), node(x, ROAD_Y[1]));
    return nodes;
  }

  // The way along the roads to the door of a place: the points to walk through.
  // from: a place, or a point on the streets (a corner or a door) when the walk changes half-way.
  function route(from, to) {
    graph = graph || build();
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
  const casesAt = place => cases().filter(C => C.place === place);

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

  TT.city = { places, ROAD_X, ROAD_Y, LEFT, RIGHT, route, cases, casesAt, status, rank };
})();
