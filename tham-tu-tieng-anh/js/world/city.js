// The detective's city: the streets of central Hai Duong (from OpenStreetMap, made into squares of the game by
// tools/ban-do.py and kept in js/world/ban-do.js), what stands on them, the places a detective can go to, the way
// along the streets from one place to another, and which case happens where.
// Everything is measured in squares of ground: x runs down and to the right on the map, y down and to the
// left. The pictures come from Blender (hinh-anh/thanh-pho); the map itself is drawn by js/ui/city.js.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const map = TT.cityMap;
  const { W, H } = map, ROAD = map.road, EDGE = map.edge;
  // from the middle of a street to the middle of its pavement
  const SIDE = {}; for (const k in ROAD) SIDE[k] = (ROAD[k] + EDGE[k]) / 2;
  const places = {}, items = map.items, grounds = map.grounds, outside = map.outside;

  // ---- the streets as a graph -----------------------------------------------------------------------
  // nodes: the crossings and bends of the streets, and the doors of the places; links: [node, length, kind].
  const pts = map.nodes.map(([x, y]) => ({ x, y, to: [] }));
  const link = (a, b, k) => { const d = Math.hypot(pts[a].x - pts[b].x, pts[a].y - pts[b].y); pts[a].to.push([b, d, k]); pts[b].to.push([a, d, k]); };
  const unlink = (a, b) => { pts[a].to = pts[a].to.filter(l => l[0] !== b); pts[b].to = pts[b].to.filter(l => l[0] !== a); };
  for (const s of map.streets) for (let i = 1; i < s.nd.length; i++) link(s.nd[i - 1], s.nd[i], s.k);

  // A door lies on a street: it becomes a node of its own, between the two ends of that piece of street.
  function nearest(x, y) {
    let best = null;
    pts.forEach((p, a) => {
      for (const [b, , k] of p.to) {
        if (b < a) continue;
        const q = pts[b], dx = q.x - p.x, dy = q.y - p.y, L = dx * dx + dy * dy;
        const t = L ? Math.max(0, Math.min(1, ((x - p.x) * dx + (y - p.y) * dy) / L)) : 0;
        const d = Math.hypot(x - p.x - t * dx, y - p.y - t * dy);
        if (!best || d < best.d) best = { a, b, k, t, d };
      }
    });
    return best;
  }
  for (const id in map.places) {
    const P = map.places[id], at = nearest(P.door.x, P.door.y);
    let n;
    if (at.t < 1e-6) n = at.a; else if (at.t > 1 - 1e-6) n = at.b;
    else { n = pts.length; pts.push({ x: P.door.x, y: P.door.y, to: [] }); unlink(at.a, at.b); link(at.a, n, at.k); link(n, at.b, at.k); }
    // where the detective stands at this place: on the pavement on the side of its building
    const p = pts[at.a], q = pts[at.b], L = Math.hypot(q.x - p.x, q.y - p.y) || 1;
    let nx = -(q.y - p.y) / L, ny = (q.x - p.x) / L;
    if ((P.x + P.w / 2 - P.door.x) * nx + (P.y + P.d / 2 - P.door.y) * ny < 0) { nx = -nx; ny = -ny; }
    const r = v => Math.round(v * 100) / 100;
    places[id] = Object.assign({}, P, { door: { x: pts[n].x, y: pts[n].y }, node: n, kind: P.kind, stand: { x: r(pts[n].x + nx * SIDE[at.k]), y: r(pts[n].y + ny * SIDE[at.k]) } });
  }

  // The shortest way along the streets: Dijkstra with a small heap.
  function shortest(start, goal) {
    const dist = new Float64Array(pts.length).fill(Infinity), prev = new Int32Array(pts.length).fill(-1), heap = [[0, start]];
    dist[start] = 0;
    while (heap.length) {
      let top = heap[0]; const last = heap.pop();
      if (heap.length) { heap[0] = last; for (let i = 0; ;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[i], heap[m]] = [heap[m], heap[i]]; i = m; } }
      const [d, n] = top;
      if (n === goal) break;
      if (d > dist[n]) continue;
      for (const [m, len] of pts[n].to) {
        const nd = d + len;
        if (nd < dist[m]) {
          dist[m] = nd; prev[m] = n; heap.push([nd, m]);
          for (let i = heap.length - 1; i > 0;) { const u = (i - 1) >> 1; if (heap[u][0] <= heap[i][0]) break; [heap[i], heap[u]] = [heap[u], heap[i]]; i = u; }
        }
      }
    }
    if (start !== goal && prev[goal] < 0) return null;
    const out = [];
    for (let n = goal; n !== start; n = prev[n]) out.unshift(n);
    return out;
  }

  // The way along the streets to the door of a place: the corners to walk through, the door last.
  // from: a place, a corner (its number, as a walk gives it), or a point of the map that is a corner.
  function route(from, to) {
    const b = places[to];
    if (!b) return null;
    let start = typeof from === 'string' ? places[from] && places[from].node : typeof from === 'number' ? from : null;
    if (from && typeof from === 'object') start = pts.findIndex(p => Math.abs(p.x - from.x) < 1e-6 && Math.abs(p.y - from.y) < 1e-6);
    if (start === undefined || start === null || start < 0 || !pts[start]) return null;
    if (start === b.node) return [{ x: b.door.x, y: b.door.y, node: b.node }];
    const way = shortest(start, b.node);
    return way && way.map(n => ({ x: pts[n].x, y: pts[n].y, node: n }));
  }

  // ---- walking freely --------------------------------------------------------------------------------
  // The pieces of street in buckets of CELL squares: which street is near a point, quickly, in a big city.
  const CELL = 8, buckets = new Map();
  const bucket = (x, y) => buckets.get(Math.floor(x / CELL) + ',' + Math.floor(y / CELL));
  pts.forEach((p, a) => {
    for (const [b, , k] of p.to) {
      if (b < a) continue;
      const q = pts[b], m = EDGE.big + 1;
      for (let x = Math.floor((Math.min(p.x, q.x) - m) / CELL); x <= Math.floor((Math.max(p.x, q.x) + m) / CELL); x++)
        for (let y = Math.floor((Math.min(p.y, q.y) - m) / CELL); y <= Math.floor((Math.max(p.y, q.y) + m) / CELL); y++) {
          const key = x + ',' + y;
          if (!buckets.has(key)) buckets.set(key, []);
          buckets.get(key).push([a, b, k]);
        }
    }
  });
  // The nearest piece of street within reach of a point: {a, b, k, t, d, x, y} (x, y: the nearest point on it), or null.
  function nearStreet(x, y) {
    let best = null;
    for (const [a, b, k] of bucket(x, y) || []) {
      const p = pts[a], q = pts[b], dx = q.x - p.x, dy = q.y - p.y, L = dx * dx + dy * dy;
      const t = L ? Math.max(0, Math.min(1, ((x - p.x) * dx + (y - p.y) * dy) / L)) : 0;
      const px = p.x + t * dx, py = p.y + t * dy, d = Math.hypot(x - px, y - py);
      if (!best || d - EDGE[k] < best.d - EDGE[best.k]) best = { a, b, k, t, d, x: px, y: py };
    }
    return best;
  }
  // The path from a door to its building, and the place where the detective stands, can be walked on too.
  const onPath = (x, y) => map.paths.some(([[ax, ay], [bx, by]]) => {
    if (Math.abs(x - ax) > 6 || Math.abs(y - ay) > 6) return false;
    const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)) : 0;
    return Math.hypot(x - ax - t * dx, y - ay - t * dy) < 0.5;
  });
  // Can the detective stand here? On a street, its pavements, or the path to a door; not in a house or a field.
  function walkable(x, y) {
    const n = nearStreet(x, y);
    return !!(n && n.d <= EDGE[n.k] - 0.05) || onPath(x, y);
  }
  // A step of (dx, dy) with the keys from (x, y): straight on when it can; along the street when the step
  // points a little off it; or not at all. -> {x, y}
  function slide(x, y, dx, dy) {
    if (walkable(x + dx, y + dy)) return { x: x + dx, y: y + dy };
    // a little off the pavement (it can happen at a sharp corner): any step that comes nearer the street is allowed
    if (!walkable(x, y)) {
      const off = (px, py) => { const n = nearStreet(px, py); return n ? n.d - EDGE[n.k] : Infinity; };
      return off(x + dx, y + dy) < off(x, y) ? { x: x + dx, y: y + dy } : { x, y };
    }
    const n = nearStreet(x, y);
    if (n) {
      const p = pts[n.a], q = pts[n.b], L = Math.hypot(q.x - p.x, q.y - p.y) || 1, ux = (q.x - p.x) / L, uy = (q.y - p.y) / L, f = dx * ux + dy * uy;
      if (Math.abs(f) > 1e-6 && walkable(x + ux * f, y + uy * f)) return { x: x + ux * f, y: y + uy * f };
    }
    if (walkable(x + dx, y)) return { x: x + dx, y };
    if (walkable(x, y + dy)) return { x, y: y + dy };
    return { x, y };
  }
  // The place whose door the detective stands at, or null: on the pavement in front of it, or anywhere on the
  // little path up to its door.
  const segD = (x, y, [[ax, ay], [bx, by]]) => {
    const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L)) : 0;
    return Math.hypot(x - ax - t * dx, y - ay - t * dy);
  };
  function doorAt(x, y) {
    let best = null, bd = 1.6;
    for (const id in places) {
      const p = places[id], s = p.stand;
      let d = Math.hypot(s.x - x, s.y - y);
      const path = map.paths.find(q => q.some(([px, py]) => Math.abs(px - p.door.x) < 0.01 && Math.abs(py - p.door.y) < 0.01));
      if (path) d = Math.min(d, segD(x, y, path) + 0.4);
      if (d < bd) { bd = d; best = id; }
    }
    return best;
  }

  // The same way as the detective walks it: on the pavement on the right-hand side of the street, from the
  // place where the walk begins (a place, a corner, or any point on the streets) to the pavement in front of
  // the place it goes to (or to a point on the streets).
  function walk(from, to) {
    const temp = [];
    // a point of the map becomes a corner for this one walk: its piece of street is split there, and put back after
    const corner = p => {
      let n = nearStreet(p.x, p.y);
      if (!n || n.d > EDGE[n.k] + 2) return null;
      // the same piece of street was split already for this walk (both ends on one piece): split the right half
      for (const tm of temp) {
        const same = tm.n.a === n.a && tm.n.b === n.b, back = tm.n.a === n.b && tm.n.b === n.a;
        if (!same && !back) continue;
        const tt = same ? tm.n.t : 1 - tm.n.t;
        if (Math.abs(n.t - tt) < 1e-6) return { node: tm.id, n };
        n = n.t < tt ? { ...n, b: tm.id, t: n.t / tt } : { ...n, a: tm.id, t: (n.t - tt) / (1 - tt) };
      }
      if (n.t < 1e-6) return { node: n.a, n }; if (n.t > 1 - 1e-6) return { node: n.b, n };
      const id = pts.length;
      pts.push({ x: n.x, y: n.y, to: [] }); unlink(n.a, n.b); link(n.a, id, n.k); link(id, n.b, n.k);
      temp.push({ id, n });
      return { node: id, n };
    };
    const undo = () => { for (const { id, n } of temp.reverse()) { unlink(n.a, id); unlink(id, n.b); link(n.a, n.b, n.k); pts.length = id; } };
    try {
      let A = typeof from === 'object' && from ? corner(from) : null, B = typeof to === 'object' && to ? corner(to) : null;
      // a point up the path to a door, too far from the street: the walk goes by the pavement in front of that place
      const upPath = (p, c) => (p && typeof p === 'object' && !c && onPath(p.x, p.y) ? doorAt(p.x, p.y) : null);
      const fromDoor = upPath(from, A), toDoor = upPath(to, B);
      const first = typeof from === 'string' ? places[from] && places[from].node : typeof from === 'number' ? from : fromDoor ? places[fromDoor].node : A && A.node;
      const last = typeof to === 'string' ? places[to] && places[to].node : toDoor ? places[toDoor].node : B && B.node;
      if (first === undefined || first === null || last === undefined || last === null || !pts[first]) return null;
      const way = first === last ? [] : shortest(first, last);
      if (!way) return null;
      const nodes = [first].concat(way).filter((n, i, a) => i === 0 || n !== a[i - 1]);
      const kindOf = (a, b) => (pts[a].to.find(l => l[0] === b) || [0, 0, 'mid'])[2];
      // every piece of street, moved sideways onto its right-hand pavement
      const lines = [];
      for (let i = 1; i < nodes.length; i++) {
        const p = pts[nodes[i - 1]], q = pts[nodes[i]], L = Math.hypot(q.x - p.x, q.y - p.y) || 1, sd = SIDE[kindOf(nodes[i - 1], nodes[i])];
        const nx = -(q.y - p.y) / L * sd, ny = (q.x - p.x) / L * sd;
        lines.push({ ax: p.x + nx, ay: p.y + ny, bx: q.x + nx, by: q.y + ny, ux: (q.x - p.x) / L, uy: (q.y - p.y) / L });
      }
      const out = [];
      const r = v => Math.round(v * 1000) / 1000;
      const isTemp = n => temp.some(t => t.id === n);
      const add = (x, y, node) => { const prev = out[out.length - 1]; if (!prev || Math.hypot(prev.x - x, prev.y - y) > 0.02) out.push(node === undefined || isTemp(node) ? { x: r(x), y: r(y) } : { x: r(x), y: r(y), node }); };
      if (typeof from === 'string') add(places[from].stand.x, places[from].stand.y);
      else if (fromDoor) { add(from.x, from.y); add(places[fromDoor].stand.x, places[fromDoor].stand.y); }
      else if (A && walkable(from.x, from.y)) add(from.x, from.y);
      if (lines.length) add(lines[0].ax, lines[0].ay);
      for (let i = 1; i < lines.length; i++) {
        // where the two pavements meet at the corner
        const P = lines[i - 1], Q = lines[i], den = P.ux * Q.uy - P.uy * Q.ux;
        if (Math.abs(den) < 0.2) { add((P.bx + Q.ax) / 2, (P.by + Q.ay) / 2, nodes[i]); continue; }
        const t = ((Q.ax - P.ax) * Q.uy - (Q.ay - P.ay) * Q.ux) / den;
        const x = P.ax + P.ux * t, y = P.ay + P.uy * t;
        if (Math.hypot(x - P.bx, y - P.by) > 3 || !walkable(x, y)) { add(P.bx, P.by); add(Q.ax, Q.ay, nodes[i]); } else add(x, y, nodes[i]);
      }
      if (lines.length) { const Z = lines[lines.length - 1]; add(Z.bx, Z.by); }
      // the end: in front of the place, or the point itself (on the pavement beside it when it is in the road)
      let end;
      if (typeof to === 'string') end = places[to].stand;
      else if (toDoor) { add(places[toDoor].stand.x, places[toDoor].stand.y); end = { x: r(to.x), y: r(to.y) }; }
      else if (walkable(to.x, to.y)) end = { x: r(to.x), y: r(to.y) };
      else { const n = B.n, L = Math.hypot(to.x - n.x, to.y - n.y) || 1, sd = SIDE[n.k]; end = { x: r(n.x + (to.x - n.x) / L * sd), y: r(n.y + (to.y - n.y) / L * sd) }; }
      const prev = out[out.length - 1];
      if (prev && Math.hypot(prev.x - end.x, prev.y - end.y) <= 0.02) out.pop();
      out.push({ x: end.x, y: end.y });
      return out;
    } finally { undo(); }
  }

  // ---- the cases -----------------------------------------------------------------------------------
  // Each case says where it happens (place), which unit of the book it practises, its size and its order.
  const cases = () => Object.values(TT.cases || {}).filter(C => C.place).sort((a, b) => a.order - b.order);
  const casesAt = id => cases().filter(C => C.place === id);

  const won = (profile, X) => !!((profile.solved && profile.solved[X.id]) || (profile.cases[X.id] && profile.cases[X.id].finished));
  // The cases of earlier units not solved yet: the cases are taken in the order of the book, so a child
  // learns Unit 1 before Unit 2 and never jumps to Unit 8.
  // A side story (side: true, a "chuyện nhỏ" between cases) waits only for the cases in its `after`, and no case waits for it.
  const before = (profile, C) => (C.side ? [] : cases().filter(X => !X.side && X.order < C.order && !won(profile, X)));

  // 'locked' | 'new' | 'going' | 'done'. A case opens once every case before it (by unit) is solved; a big
  // case also needs `needs` short cases, a case of the long story the cases in `after`. A case already begun
  // is never locked again.
  function status(profile, C) {
    const S = profile.cases[C.id];
    const begun = S && typeof S === 'object' && S.caseId === C.id;
    if (begun && S.finished) return 'done';
    if (begun && (S.stars > 0 || (S.flags && S.flags.intro) || S.cur)) return 'going';
    const won = X => (profile.solved && profile.solved[X.id]) || (profile.cases[X.id] && profile.cases[X.id].finished);
    const solved = cases().filter(X => X.size === 'short' && !X.side && won(X)).length;
    const waiting = (C.after || []).some(id => TT.cases[id] && !won(TT.cases[id]));
    return solved >= (C.needs || 0) && !waiting && !before(profile, C).length ? 'new' : 'locked';
  }

  // The detective's rank in the city, from the stars on the record. next: stars still needed for the rank above.
  const RANKS = [[0, 'Thám tử tập sự'], [150, 'Thám tử nhí'], [400, 'Thám tử'], [900, 'Thám tử tài ba'], [1600, 'Thám tử lừng danh']];
  function rank(earned) {
    let i = 0;
    while (i + 1 < RANKS.length && earned >= RANKS[i + 1][0]) i++;
    const up = RANKS[i + 1];
    return { title: RANKS[i][1], level: i + 1, next: up ? up[0] - earned : null, nextTitle: up ? up[1] : null };
  }

  // Where to send the detective next: a case being played (a main case or a side story, as always), else the
  // practice add-on (tutorial: true) while it is not solved, else a new case of the season, else an add-on being
  // played, else a new side story or add-on, in order. Add-ons (docs/mua-2.md §4) never come before the season.
  function next(profile) {
    const all = cases(), is = s => C => status(profile, C) === s;
    return all.find(C => !C.addon && is('going')(C))
      || all.find(C => C.addon && C.tutorial && !won(profile, C) && (is('going')(C) || is('new')(C)))
      || all.find(C => !C.side && is('new')(C))
      || all.find(C => C.addon && is('going')(C))
      || all.find(is('new')) || null;
  }

  // ---- add-on cases and Mrs. Nga's case cabinet ("Tủ vụ án của bác Nga", docs/mua-2.md §4) ----------------
  // What a case card calls the case, and which units it practises.
  const label = C => (C.addon ? 'Vụ bổ sung' : C.side ? 'Chuyện nhỏ' : 'Vụ ' + C.order);
  const unitLabel = C => (Array.isArray(C.units) && C.units.length === 2
    ? 'Ôn Unit ' + (C.units[0] === C.units[1] ? C.units[0] : C.units[0] + '–' + C.units[1]) : 'Unit ' + C.unit);
  // The warning on the card of a case where somebody is badly hurt (injury: true), or null.
  const warn = C => (C && C.injury ? '⚠ Có người bị thương nặng' : null);
  // The add-ons installed: the cases, how many are solved, and the ids of those that are new (open, not begun).
  function cabinet(profile) {
    const list = cases().filter(C => C.addon);
    return { cases: list, done: list.filter(C => won(profile, C)).length, total: list.length, fresh: list.filter(C => status(profile, C) === 'new').map(C => C.id) };
  }

  TT.city = { W, H, ROAD, EDGE, SIDE, map, nodes: pts, places, items, grounds, outside, route, walk, cases, casesAt, status, before, next, rank, nearStreet, walkable, slide, doorAt,
    label, unitLabel, warn, cabinet };
})();
