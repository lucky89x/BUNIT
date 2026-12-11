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

  // The same way as the detective walks it: on the pavement on the right-hand side of the street, from the
  // place where the walk begins (a place or a corner) to the pavement in front of the place it goes to.
  function walk(from, to) {
    const way = route(from, to);
    if (!way) return null;
    const first = typeof from === 'string' ? places[from].node : typeof from === 'number' ? from : way[0].node;
    const nodes = [first].concat(way.map(p => p.node)).filter((n, i, a) => i === 0 || n !== a[i - 1]);
    const kindOf = (a, b) => (pts[a].to.find(l => l[0] === b) || [0, 0, 'mid'])[2];
    // every piece of street, moved sideways onto its right-hand pavement
    const lines = [];
    for (let i = 1; i < nodes.length; i++) {
      const p = pts[nodes[i - 1]], q = pts[nodes[i]], L = Math.hypot(q.x - p.x, q.y - p.y) || 1, s = SIDE[kindOf(nodes[i - 1], nodes[i])];
      const nx = -(q.y - p.y) / L * s, ny = (q.x - p.x) / L * s;
      lines.push({ ax: p.x + nx, ay: p.y + ny, bx: q.x + nx, by: q.y + ny, ux: (q.x - p.x) / L, uy: (q.y - p.y) / L });
    }
    const out = [];
    const r = v => Math.round(v * 1000) / 1000;
    const add = (x, y, node) => { const last = out[out.length - 1]; if (!last || Math.hypot(last.x - x, last.y - y) > 0.02) out.push(node === undefined ? { x: r(x), y: r(y) } : { x: r(x), y: r(y), node }); };
    if (typeof from === 'string') add(places[from].stand.x, places[from].stand.y);
    if (lines.length) add(lines[0].ax, lines[0].ay);
    for (let i = 1; i < lines.length; i++) {
      // where the two pavements meet at the corner
      const A = lines[i - 1], B = lines[i], den = A.ux * B.uy - A.uy * B.ux;
      if (Math.abs(den) < 0.2) { add((A.bx + B.ax) / 2, (A.by + B.ay) / 2, nodes[i]); continue; }
      const t = ((B.ax - A.ax) * B.uy - (B.ay - A.ay) * B.ux) / den;
      const x = A.ax + A.ux * t, y = A.ay + A.uy * t;
      if (Math.hypot(x - A.bx, y - A.by) > 3) { add(A.bx, A.by); add(B.ax, B.ay, nodes[i]); } else add(x, y, nodes[i]);
    }
    if (lines.length) { const Z = lines[lines.length - 1]; add(Z.bx, Z.by); }
    const end = places[to].stand, last = out[out.length - 1];
    if (last && Math.hypot(last.x - end.x, last.y - end.y) <= 0.02) out.pop();
    out.push({ x: end.x, y: end.y });
    return out;
  }

  // ---- the cases -----------------------------------------------------------------------------------
  // Each case says where it happens (place), which unit of the book it practises, its size and its order.
  const cases = () => Object.values(TT.cases || {}).filter(C => C.place).sort((a, b) => a.order - b.order);
  const casesAt = id => cases().filter(C => C.place === id);

  const won = (profile, X) => !!((profile.solved && profile.solved[X.id]) || (profile.cases[X.id] && profile.cases[X.id].finished));
  // The cases of earlier units not solved yet: the cases are taken in the order of the book, so a child
  // learns Unit 1 before Unit 2 and never jumps to Unit 8.
  const before = (profile, C) => cases().filter(X => X.order < C.order && !won(profile, X));

  // 'locked' | 'new' | 'going' | 'done'. A case opens once every case before it (by unit) is solved; a big
  // case also needs `needs` short cases, a case of the long story the cases in `after`. A case already begun
  // is never locked again.
  function status(profile, C) {
    const S = profile.cases[C.id];
    const begun = S && typeof S === 'object' && S.caseId === C.id;
    if (begun && S.finished) return 'done';
    if (begun && (S.stars > 0 || (S.flags && S.flags.intro) || S.cur)) return 'going';
    const won = X => (profile.solved && profile.solved[X.id]) || (profile.cases[X.id] && profile.cases[X.id].finished);
    const solved = cases().filter(X => X.size === 'short' && won(X)).length;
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

  TT.city = { W, H, ROAD, EDGE, SIDE, map, nodes: pts, places, items, grounds, outside, route, walk, cases, casesAt, status, before, rank };
})();
