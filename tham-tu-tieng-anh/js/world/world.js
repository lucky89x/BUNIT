// The walkable 2D room: movement, collision, doors, which thing is in reach, and drawing.
// Positions are in tiles. A room is 20 x 9 tiles with a wall all round, so the floor is x 1..19, y 1..8.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const TILE = 64, COLS = 20, ROWS = 9;
  const R = 0.28;        // half-width of the player's feet
  const REACH = 0.85;    // how far from a thing's edge the player can interact with it
  const SPEED = 3.5;     // tiles per second

  const rectOf = o => ({ x0: o.x - o.w / 2, y0: o.y - o.h / 2, x1: o.x + o.w / 2, y1: o.y + o.h / 2 });
  // A thing's interactive footprint. People are drawn standing on (x, y).
  const sizeOf = t => (t.npc ? { w: 0.7, h: 0.5 } : t.spot ? { w: 0.5, h: 0.4 } : { w: t.w || 1, h: t.h || 1 });

  // up: how far (in tiles) the picture of a thing rises above its footprint, for pointing at it.
  const upOf = t => (t.npc ? 1.7 : t.flat ? 0 : t.spot ? 0.3 : 0.9);
  function targets(things) {
    return things.map(t => Object.assign({ id: t.id, x: t.x, y: t.y, up: upOf(t) }, sizeOf(t)));
  }

  // The thing drawn at (x, y); of several, the one nearest the front.
  function thingAt(list, x, y) {
    let best = null;
    for (const t of list) {
      if (Math.abs(x - t.x) > t.w / 2 + 0.15 || y < t.y - t.h / 2 - (t.up || 0) || y > t.y + t.h / 2 + 0.1) continue;
      if (!best || t.y > best.y) best = t;
    }
    return best ? best.id : null;
  }

  // The furniture of a room that can be clicked ("Tự điều tra", from level 1): ids "~<index in room.props>".
  // labelOf(prop) gives its name, or null when it is not clicked (a floor one walks on, or level 0).
  function propTargets(room, labelOf) {
    const out = [];
    (room.props || []).forEach((p, i) => {
      const label = labelOf(p);
      if (label) out.push({ id: '~' + i, x: p.x, y: p.y, w: p.w, h: p.h, up: p.flat ? 0 : 0.9, label });
    });
    return out;
  }
  // A click: a person or a thing always wins over the furniture under or behind it.
  const pickAt = (things, props, x, y) => thingAt(things, x, y) || thingAt(props, x, y);

  function solids(room, things) {
    const out = [];
    for (const p of room.props || []) if (!p.flat) out.push(rectOf(p));
    for (const t of things) if (!t.flat && !t.spot) out.push(rectOf(Object.assign({ x: t.x, y: t.y }, sizeOf(t))));
    return out;
  }

  function blocked(rects, x, y) {
    if (x - R < 1 || x + R > COLS - 1 || y - R < 1 || y + R > ROWS - 1) return true;
    return rects.some(r => x + R > r.x0 && x - R < r.x1 && y + R > r.y0 && y - R < r.y1);
  }

  function nearest(list, x, y) {
    let best = null, bestD = REACH;
    for (const t of list) {
      const dx = Math.max(t.x - t.w / 2 - x, 0, x - (t.x + t.w / 2));
      const dy = Math.max(t.y - t.h / 2 - y, 0, y - (t.y + t.h / 2));
      const d = Math.hypot(dx, dy);
      if (d < bestD) { bestD = d; best = t.id; }
    }
    return best;
  }

  // The E key: the thing in reach first, then the furniture.
  const nearOf = (things, props, x, y) => nearest(things, x, y) || nearest(props, x, y);

  // The door the player walks through when pushing (dx, dy) against a wall at (x, y), if any.
  function doorAt(room, x, y, dx, dy) {
    const edge = 0.3, inCell = (v, c) => v > c + 0.1 && v < c + 0.9;
    for (const d of room.doors) {
      if (d.y === 0 && dy < 0 && y - R < 1 + edge && inCell(x, d.x)) return d;
      if (d.y === ROWS - 1 && dy > 0 && y + R > ROWS - 1 - edge && inCell(x, d.x)) return d;
      if (d.x === 0 && dx < 0 && x - R < 1 + edge && inCell(y, d.y)) return d;
      if (d.x === COLS - 1 && dx > 0 && x + R > COLS - 1 - edge && inCell(y, d.y)) return d;
    }
    return null;
  }

  // The nearest of the eight directions for a vector (screen axes: +x right, +y down). Null when still.
  const DIRS = ['right', 'down-right', 'down', 'down-left', 'left', 'up-left', 'up', 'up-right'];
  function dirOf(dx, dy) {
    if (!dx && !dy) return null;
    return DIRS[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8];
  }
  // How far one step goes on each axis; a diagonal step is as long as a straight one.
  function moveVec(dx, dy, step) {
    const len = Math.hypot(dx, dy) || 1;
    return { x: (dx / len) * step, y: (dy / len) * step };
  }

  // ---- walking to a clicked place ----------------------------------------------------------------
  // The floor as a grid of small steps; a way between two of them that keeps clear of furniture.
  const GRID = 0.25;
  const clear = (rects, a, b) => {
    const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 0.08));
    for (let k = 0; k <= n; k++) if (blocked(rects, a.x + (b.x - a.x) * k / n, a.y + (b.y - a.y) * k / n)) return false;
    return true;
  };
  // to: the clicked point. thing ({x, y, w, h}): stop as soon as it is within reach. Returns the points to
  // walk through (empty when already there), or null when there is no way.
  function findPath(rects, from, to, thing) {
    const W = Math.round((COLS - 1) / GRID), H = Math.round((ROWS - 1) / GRID);
    const px = i => 1 + i * GRID, py = j => 1 + j * GRID;
    const free = new Uint8Array(W * H);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) free[j * W + i] = blocked(rects, px(i), py(j)) ? 0 : 1;
    const near = (p, ok) => {       // the free cell nearest to p that satisfies ok
      let best = -1, bd = Infinity;
      for (let k = 0; k < W * H; k++) {
        if (!free[k] || !ok(k)) continue;
        const d = Math.hypot(px(k % W) - p.x, py((k / W) | 0) - p.y);
        if (d < bd) { bd = d; best = k; }
      }
      return { k: best, d: bd };
    };
    const reach = thing ? (x, y) => nearest([{ id: 1, x: thing.x, y: thing.y, w: thing.w, h: thing.h }], x, y) === 1 : null;
    if (reach && reach(from.x, from.y)) return [];
    const start = near(from, k => clear(rects, from, { x: px(k % W), y: py((k / W) | 0) }));
    if (start.k < 0 || start.d > 0.6) return null;
    // How far a cell is from the thing's edge. The walk ends well within reach; a thing high on the wall
    // (a window, a notice) can only be reached from the row of floor under it, so there "just within" will do.
    const away = k => Math.hypot(Math.max(thing.x - thing.w / 2 - px(k % W), 0, px(k % W) - thing.x - thing.w / 2), Math.max(thing.y - thing.h / 2 - py((k / W) | 0), 0, py((k / W) | 0) - thing.y - thing.h / 2));
    if (reach) {
      const way = search(k => away(k) < REACH * 0.7) || search(k => away(k) < REACH * 0.94);
      return way && straight(way);
    }
    const g = near(to, () => true);
    if (g.k < 0 || g.d > 1.2) return null;
    const way = search(k => k === g.k);
    if (!way) return null;
    if (!blocked(rects, to.x, to.y) && clear(rects, way[way.length - 1], to)) way.push({ x: to.x, y: to.y });
    return straight(way);

    // Dijkstra over the grid, eight ways, never cutting a corner of furniture. The cells to the first one
    // that satisfies goal, or null.
    function search(goal) {
      const dist = new Float64Array(W * H).fill(Infinity), prev = new Int32Array(W * H).fill(-1), heap = [];
      const push = (k, d) => { heap.push([d, k]); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
      const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
      dist[start.k] = 0; push(start.k, 0);
      let end = -1;
      while (heap.length) {
        const [d, k] = pop();
        if (d > dist[k]) continue;
        if (goal(k)) { end = k; break; }
        const i = k % W, j = (k / W) | 0;
        for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
          if (!di && !dj) continue;
          const ni = i + di, nj = j + dj;
          if (ni < 0 || nj < 0 || ni >= W || nj >= H) continue;
          const n = nj * W + ni;
          if (!free[n] || (di && dj && (!free[j * W + ni] || !free[nj * W + i]))) continue;
          const nd = d + (di && dj ? Math.SQRT2 : 1);
          if (nd < dist[n]) { dist[n] = nd; prev[n] = k; push(n, nd); }
        }
      }
      if (end < 0) return null;
      const cells = [];
      for (let k = end; k >= 0; k = prev[k]) cells.unshift({ x: px(k % W), y: py((k / W) | 0) });
      return cells;
    }
    // Straighten the way: go directly to the farthest point that can be seen.
    function straight(cells) {
      const out = [];
      let at = from, i = 0;
      while (i < cells.length) {
        let j = cells.length - 1;
        while (j > i && !clear(rects, at, cells[j])) j--;
        out.push(cells[j]); at = cells[j]; i = j + 1;
      }
      return out;
    }
  }

  // ---- the live world (browser only) --------------------------------------------------------------
  function create(canvas, C, hooks) {
    const ctx = canvas.getContext('2d');
    const art = TT.art;
    let roomId = null, room = null, things = [], rects = [], list = [], bg = null;
    const me = { x: 0, y: 0, dir: 'down', moving: false, look: null, walk: 0, feet: 0 };
    // A walk to a clicked place: {pts, id (a thing to use on arrival), door, push (seconds left pushing into it), stuck}.
    let route = null, arrived = null;

    // The furniture that can be clicked right now: read each time, as the level may change mid-case.
    const props = () => (hooks.propLabel && room ? propTargets(room, hooks.propLabel) : []);
    const every = () => list.concat(props());

    function refresh() {
      things = Object.keys(C.things).filter(id => C.things[id].room === roomId && hooks.visible(C.things[id]))
        .map(id => Object.assign({ id }, C.things[id]));
      rects = solids(room, things);
      list = targets(things);
    }

    // Pictures load a moment after the game starts: paint the room again when one arrives.
    const picsVersion = () => (TT.pics && TT.pics.version ? TT.pics.version() : 0);
    let painted = -1;
    function paintBackground() {
      painted = picsVersion();
      bg = document.createElement('canvas');
      bg.width = COLS * TILE; bg.height = ROWS * TILE;
      const b = bg.getContext('2d');
      art.room(b, room, TILE);
      for (const p of room.props || []) if (p.flat) art.prop(b, p, TILE);
    }

    function enter(id, x, y, dir) {
      roomId = id; room = C.rooms[id];
      me.x = x; me.y = y; if (dir) me.dir = dir;
      route = null; arrived = null;
      for (const d of room.doors) d.name = d.label || C.rooms[d.to].name;
      refresh(); paintBackground();
    }

    // Turns the detective. Letting go of two keys never happens in the same instant, so when a diagonal
    // turns into one of its own halves (down-right -> down) the change waits a moment: stopping after a
    // diagonal walk leaves the detective facing diagonally.
    let turnTo = null, turnFor = 0;
    function face(dir, dt) {
      if (dir === me.dir) { turnTo = null; return; }
      const half = me.dir.includes('-') && me.dir.split('-').includes(dir);
      if (!half) { me.dir = dir; turnTo = null; return; }
      if (turnTo !== dir) { turnTo = dir; turnFor = 0; }
      turnFor += dt;
      if (turnFor > 0.09) { me.dir = dir; turnTo = null; }
    }

    // input: {dx, dy} each -1, 0 or 1. Returns a door when the player walks through one.
    // The door whose opening is at a clicked point on the wall (in tiles), with the place just inside it.
    function doorNear(x, y) {
      for (const d of room.doors) {
        if (Math.abs(x - (d.x + 0.5)) > 0.9 || Math.abs(y - (d.y + 0.5)) > 0.9) continue;
        const ux = d.x === 0 ? -1 : d.x === COLS - 1 ? 1 : 0, uy = d.y === 0 ? -1 : d.y === ROWS - 1 ? 1 : 0;
        return { d, ux, uy, x: ux ? (ux < 0 ? 1.4 : COLS - 1.4) : d.x + 0.5, y: uy ? (uy < 0 ? 1.4 : ROWS - 1.4) : d.y + 0.5 };
      }
      return null;
    }
    // Walks to a clicked point; id: the thing clicked, used on arrival. False when there is no way there.
    function walkTo(x, y, id) {
      const door = id ? null : doorNear(x, y);
      const t = id ? every().find(o => o.id === id) : null;
      const pts = findPath(rects, me, door || { x, y }, t);
      if (!pts) { route = null; return false; }
      route = { pts, id: id || null, door, push: 0.5, stuck: 0, goal: door || (t ? { x: t.x, y: t.y + t.h / 2 } : { x, y }) };
      return true;
    }
    // The way the detective goes by itself this moment, or null when it is not walking anywhere.
    function steer(dt) {
      while (route.pts.length && Math.hypot(route.pts[0].x - me.x, route.pts[0].y - me.y) < 0.05) route.pts.shift();
      const p = route.pts[0];
      if (p) return { dx: p.x - me.x, dy: p.y - me.y, len: Math.hypot(p.x - me.x, p.y - me.y) };
      if (route.door && (route.push -= dt) > 0) return { dx: route.door.ux, dy: route.door.uy, len: 1 };
      if (route.id) arrived = route.id;
      route = null;
      return null;
    }

    // input: {dx, dy} each -1, 0 or 1; hold: the detective must stand still (a conversation is open).
    // Returns a door when the player walks through one.
    function update(dt, input) {
      let { dx, dy } = input, len = Infinity;
      if (input.hold || dx || dy) route = null;            // the keys take over from a click
      else if (route) { const s = steer(dt); if (s) { dx = s.dx; dy = s.dy; len = s.len; } }
      me.moving = !!(dx || dy);
      if (!me.moving) return null;
      face(dirOf(Math.abs(dx) < 0.2 * Math.abs(dy) ? 0 : dx, Math.abs(dy) < 0.2 * Math.abs(dx) ? 0 : dy), dt);
      const door = doorAt(room, me.x, me.y, dx, dy);
      if (door) return door;
      const v = moveVec(dx, dy, Math.min(SPEED * Math.min(dt, 0.05), len));
      const was = { x: me.x, y: me.y };
      const nx = me.x + v.x, ny = me.y + v.y;
      if (!blocked(rects, nx, me.y)) me.x = nx;
      if (!blocked(rects, me.x, ny)) me.y = ny;
      if (route && Math.hypot(me.x - was.x, me.y - was.y) < 1e-4 && (route.stuck += dt) > 0.4) route = null;
      const before = me.walk;
      me.walk += dt * 9;
      me.feet += footfalls(before, me.walk);
      return null;
    }

    // How far a thing's picture rises above its footprint: measured when a picture drew it, else the drawn art's.
    const riseOf = t => (t.rise != null ? Math.max(12, t.rise) : art.tall[t.prop] || 20);

    function draw(time) {
      if (painted !== picsVersion()) paintBackground();
      ctx.drawImage(bg, 0, 0);
      const near = nearest(list, me.x, me.y);
      const items = [];
      const markAt = (kind, x, y) => { if (kind === 'talk') art.talk(ctx, x, y, time); else art.mark(ctx, x, y, time); };
      for (const p of room.props || []) if (!p.flat) items.push({ y: p.y + p.h / 2, draw: () => art.prop(ctx, p, TILE) });
      for (const t of things) {
        const mark = hooks.marker(t.id), bang = mark && t.id !== near;   // the [E] label replaces the ! when close
        if (t.npc) {
          items.push({ y: t.y, draw: () => {
            // People turn to look at the detective when the detective comes close.
            const close = Math.hypot(me.x - t.x, me.y - t.y) < 2.6;
            art.char(ctx, C.people[t.npc].look, t.x * TILE, t.y * TILE, (close && dirOf(me.x - t.x, me.y - t.y)) || 'down', 0, time);
            if (bang) markAt(mark, t.x * TILE, t.y * TILE - 104);
          } });
        } else if (t.spot) {
          items.push({ y: 0.5, draw: () => { art.prop(ctx, { k: t.spot, x: t.x, y: t.y, w: 0.6, h: 0.5 }, TILE); if (mark) art.sparkle(ctx, t.x * TILE, t.y * TILE, time); } });
        } else {
          const p = { k: t.prop, x: t.x, y: t.y, w: t.w, h: t.h };
          items.push({ y: t.flat ? 0.4 : t.y + t.h / 2, draw: () => { art.prop(ctx, p, TILE); t.rise = p.rise; if (bang) art.mark(ctx, t.x * TILE, t.flat ? (t.y + t.h / 2) * TILE + 26 : (t.y - t.h / 2) * TILE - riseOf(t) - 20, time); } });
        }
      }
      items.push({ y: me.y, draw: () => art.char(ctx, me.look, me.x * TILE, me.y * TILE, me.dir, me.moving ? me.walk : 0, time) });
      items.sort((a, b) => a.y - b.y);
      for (const it of items) it.draw();
      art.doors(ctx, room, TILE, time, hooks.door);
      if (route && !route.id) {      // where the detective is walking to
        const g = route.goal, r = 9 + 3 * Math.sin(time / 120);
        ctx.save(); ctx.strokeStyle = 'rgba(255, 214, 92, .9)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(g.x * TILE, g.y * TILE, r * 1.6, r * 0.8, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      if (near) {
        const t = things.find(x => x.id === near);
        const top = t.npc ? t.y * TILE - 128 : t.flat ? (t.y + t.h / 2) * TILE + 58 : t.spot ? t.y * TILE - 50 : (t.y - t.h / 2) * TILE - riseOf(t) - 52;
        art.prompt(ctx, t.x * TILE, Math.max(26, top), t.label);
      } else {
        // No thing in reach: the furniture in reach, if it can be looked at (from level 1).
        const pl = props(), pid = nearest(pl, me.x, me.y);
        if (pid) {
          const t = pl.find(x => x.id === pid), p = room.props[+pid.slice(1)];
          const top = p.flat ? (p.y + p.h / 2) * TILE + 58 : (p.y - p.h / 2) * TILE - (art.tall[p.k] || 20) - 52;
          art.prompt(ctx, t.x * TILE, Math.max(26, top), t.label);
        }
      }
    }

    return {
      enter, update, draw, refresh,
      near: () => nearOf(list, props(), me.x, me.y),
      // For the mouse: the thing (or, from level 1, the furniture) drawn at a point of the room (in tiles),
      // and whether the detective can reach it.
      at: (x, y) => pickAt(list, props(), x, y),
      inReach: id => nearest(every().filter(t => t.id === id), me.x, me.y) === id,
      // A piece of furniture by its id "~<index>": {p, label}, or null.
      prop: id => { const t = props().find(o => o.id === id); return t ? { p: room.props[+id.slice(1)], label: t.label } : null; },
      // The marks over the things of this room and the doors, for the end-to-end test.
      marks: () => ({ things: Object.fromEntries(things.map(t => [t.id, hooks.marker(t.id) || null])), doors: room.doors.filter(d => hooks.door && hooks.door(d)).map(d => d.to) }),
      pos: () => ({ room: roomId, x: me.x, y: me.y, dir: me.dir }),
      // Feet that landed since the last call, for the sound of footsteps.
      takeSteps() { const n = me.feet; me.feet = 0; return n; },
      walkTo, walking: () => !!route,
      // The thing the detective has just walked up to after a click, once.
      takeArrival() { const id = arrived; arrived = null; return id; },
      setLook(look) { me.look = look; },
      face(dir) { me.dir = dir; },
    };
  }

  // How many feet land between two moments of a stride: one each half turn, when the picture changes feet.
  const footfalls = (from, to) => Math.max(0, Math.floor(to / Math.PI) - Math.floor(from / Math.PI));

  TT.world = { TILE, COLS, ROWS, REACH, footfalls, findPath, targets, propTargets, pickAt, nearOf, solids, blocked, nearest, doorAt, thingAt, dirOf, moveVec, create };
})();
