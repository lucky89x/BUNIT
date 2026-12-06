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

  // ---- the live world (browser only) --------------------------------------------------------------
  function create(canvas, C, hooks) {
    const ctx = canvas.getContext('2d');
    const art = TT.art;
    let roomId = null, room = null, things = [], rects = [], list = [], bg = null;
    const me = { x: 0, y: 0, dir: 'down', moving: false, look: null, walk: 0, feet: 0 };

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
    function update(dt, input) {
      let { dx, dy } = input;
      me.moving = !!(dx || dy);
      if (!me.moving) return null;
      face(dirOf(dx, dy), dt);
      const door = doorAt(room, me.x, me.y, dx, dy);
      if (door) return door;
      const v = moveVec(dx, dy, SPEED * Math.min(dt, 0.05));
      const nx = me.x + v.x, ny = me.y + v.y;
      if (!blocked(rects, nx, me.y)) me.x = nx;
      if (!blocked(rects, me.x, ny)) me.y = ny;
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
      for (const p of room.props || []) if (!p.flat) items.push({ y: p.y + p.h / 2, draw: () => art.prop(ctx, p, TILE) });
      for (const t of things) {
        const mark = hooks.marker(t.id), bang = mark && t.id !== near;   // the [E] label replaces the ! when close
        if (t.npc) {
          items.push({ y: t.y, draw: () => {
            // People turn to look at the detective when the detective comes close.
            const close = Math.hypot(me.x - t.x, me.y - t.y) < 2.6;
            art.char(ctx, C.people[t.npc].look, t.x * TILE, t.y * TILE, (close && dirOf(me.x - t.x, me.y - t.y)) || 'down', 0, time);
            if (bang) art.mark(ctx, t.x * TILE, t.y * TILE - 104, time);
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
      art.doors(ctx, room, TILE, time);
      if (near) {
        const t = things.find(x => x.id === near);
        const top = t.npc ? t.y * TILE - 128 : t.flat ? (t.y + t.h / 2) * TILE + 58 : t.spot ? t.y * TILE - 50 : (t.y - t.h / 2) * TILE - riseOf(t) - 52;
        art.prompt(ctx, t.x * TILE, Math.max(26, top), t.label);
      }
    }

    return {
      enter, update, draw, refresh,
      near: () => nearest(list, me.x, me.y),
      // For the mouse: the thing drawn at a point of the room (in tiles), and whether the detective can reach it.
      at: (x, y) => thingAt(list, x, y),
      inReach: id => nearest(list.filter(t => t.id === id), me.x, me.y) === id,
      pos: () => ({ room: roomId, x: me.x, y: me.y, dir: me.dir }),
      // Feet that landed since the last call, for the sound of footsteps.
      takeSteps() { const n = me.feet; me.feet = 0; return n; },
      setLook(look) { me.look = look; },
      face(dir) { me.dir = dir; },
    };
  }

  // How many feet land between two moments of a stride: one each half turn, when the picture changes feet.
  const footfalls = (from, to) => Math.max(0, Math.floor(to / Math.PI) - Math.floor(from / Math.PI));

  TT.world = { TILE, COLS, ROWS, REACH, footfalls, targets, solids, blocked, nearest, doorAt, thingAt, dirOf, moveVec, create };
})();
