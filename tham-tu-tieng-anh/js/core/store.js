// Player profiles and their saved progress, kept in the browser's storage.
// If storage is blocked the game still runs from memory and says so on the title screen.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const SAVE_KEY = 'tt_save_v1', SETTINGS_KEY = 'tt_settings_v1', APP = 'tham-tu-tieng-anh', VERSION = 1;
  const BAD_KEY = SAVE_KEY + '_bad';
  let storage = null, ok = false, db = null, settings = null, corrupt = false;

  function read(key, fallback) {
    try {
      const raw = storage.getItem(key);
      if (raw == null) return fallback;
      const val = JSON.parse(raw);
      return val && typeof val === 'object' ? val : fallback;
    } catch (e) { return fallback; }
  }
  function write(key, val) {
    try { storage.setItem(key, JSON.stringify(val)); return true; } catch (e) { ok = false; return false; }
  }

  const isProfile = p => !!p && typeof p === 'object' && typeof p.id === 'string' && typeof p.name === 'string' && !!p.cases && typeof p.cases === 'object';

  // Brings a profile from an earlier version up to date. Nothing a player has done is lost:
  // the trophy case was once called case1, and stars were counted per case only.
  const map = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : null);
  function upgrade(p) {
    if (p.cases.case1 && !p.cases.trophy) {
      p.cases.trophy = p.cases.case1;
      if (p.cases.trophy && typeof p.cases.trophy === 'object') p.cases.trophy.caseId = 'trophy';
    }
    delete p.cases.case1;
    const num = v => (typeof v === 'number' && isFinite(v) && v >= 0 ? Math.floor(v) : null);
    if (num(p.earned) === null) {
      let sum = 0;
      for (const id in p.cases) { const S = p.cases[id]; if (S && typeof S === 'object') sum += num(S.stars) || 0; }
      p.earned = sum;
    }
    if (num(p.wallet) === null) p.wallet = p.earned;
    p.earned = num(p.earned); p.wallet = num(p.wallet);
    p.items = Array.isArray(p.items) ? p.items.filter(x => typeof x === 'string') : [];
    // wear: what is worn, { place: thing }, only things owned (js/core/shop.js).
    const wear = map(p.wear) || {};
    p.wear = {};
    for (const slot in wear) if (typeof wear[slot] === 'string' && p.items.includes(wear[slot])) p.wear[slot] = wear[slot];
    // best: the highest score reached in each case, so a case played again pays only what is new.
    // solved: cases closed at least once; playing one again does not undo that.
    const fresh = !map(p.best), best = map(p.best) || {}, solved = map(p.solved) || {};
    p.best = {}; p.solved = {};
    for (const id in best) if (num(best[id]) !== null) p.best[id] = num(best[id]);
    for (const id in solved) if (solved[id] === true) p.solved[id] = true;
    for (const id in p.cases) {
      const S = p.cases[id];
      if (!S || typeof S !== 'object') continue;
      if (fresh && num(S.stars)) p.best[id] = num(S.stars);
      if (S.finished === true) p.solved[id] = true;
    }
    p.at = typeof p.at === 'string' ? p.at : 'home';
    // pos: where the detective stopped on a street of the city, when not at a place
    const ok = v => typeof v === 'number' && isFinite(v);
    p.pos = p.pos && typeof p.pos === 'object' && ok(p.pos.x) && ok(p.pos.y) ? { x: p.pos.x, y: p.pos.y } : null;
    // seen: the notes of the investigation board and the newspapers this detective has already read.
    const seen = map(p.seen) || {};
    p.seen = { notes: {}, news: {} };
    for (const kind of ['notes', 'news']) { const m = map(seen[kind]) || {}; for (const id in m) if (m[id] === true) p.seen[kind][id] = true; }
    // level: how much the game guides this detective in cases rewritten for it (0 Tập sự, 1 Thám tử, 2 Thám tử giỏi).
    p.level = [0, 1, 2].includes(p.level) ? p.level : 1;
    // badges: { caseId: { badgeId: true } } won at the end of a case (TT.state.BADGES); never taken back.
    const badges = map(p.badges) || {};
    p.badges = {};
    for (const id in badges) {
      const won = map(badges[id]) || {}, keep = {};
      for (const b in won) if (/^[A-Za-z]+$/.test(b) && won[b] === true) keep[b] = true;
      if (id && Object.keys(keep).length) p.badges[id] = keep;
    }
    return p;
  }

  function init(s) {
    storage = s;
    try { storage.setItem('tt_probe', '1'); ok = storage.getItem('tt_probe') === '1'; storage.removeItem('tt_probe'); }
    catch (e) { ok = false; }
    db = ok ? read(SAVE_KEY, null) : null;
    let raw = null;
    try { raw = ok ? storage.getItem(SAVE_KEY) : null; } catch (e) { raw = null; }
    corrupt = raw != null && (!db || !Array.isArray(db.profiles));
    if (!db || !Array.isArray(db.profiles)) db = { v: VERSION, profiles: [] };
    const sound = db.profiles.filter(isProfile);
    if (sound.length !== db.profiles.length) { corrupt = true; db.profiles = sound; }
    db.profiles.forEach(upgrade);
    // What could not be read is kept aside: the next save would otherwise overwrite it for good.
    if (corrupt) { try { storage.setItem(BAD_KEY, raw); } catch (e) { /* nothing more can be done */ } }
    settings = ok ? read(SETTINGS_KEY, {}) : {};
    // Earlier versions could keep a key for an online grading service here. The game no longer goes online.
    const old = ['api' + 'Key', 'ai' + 'Model'].filter(k => k in settings);
    if (old.length) { for (const k of old) delete settings[k]; write(SETTINGS_KEY, settings); }
  }

  const save = () => (ok ? write(SAVE_KEY, db) : false);
  const find = id => db.profiles.find(p => p.id === id);

  function createProfile(name, avatar) {
    const p = { id: 'p' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36), name: String(name).trim().slice(0, 20), avatar, cases: {}, earned: 0, wallet: 0, items: [], wear: {}, best: {}, solved: {}, at: 'home', pos: null, seen: { notes: {}, news: {} }, level: 1, badges: {} };
    db.profiles.push(p);
    save();
    return p;
  }
  function removeProfile(id) { db.profiles = db.profiles.filter(p => p.id !== id); save(); }
  function getCase(pid, caseId) { const p = find(pid); return p && p.cases[caseId] ? p.cases[caseId] : null; }
  function putCase(pid, caseId, S) { const p = find(pid); if (!p) return false; p.cases[caseId] = S; return save(); }

  // Stars: `earned` is the record of everything won and never goes down; `wallet` is what can be spent.
  function earn(pid, n) { const p = find(pid); if (!p || !(n > 0)) return false; p.earned += n; p.wallet += n; save(); return true; }
  // The stars of a case, counted once: `stars` is the score in the case now; only what is above the best
  // score so far is new. Returns how many stars were added.
  function earnCase(pid, caseId, stars) {
    const p = find(pid);
    if (!p || !(stars > 0)) return 0;
    const more = stars - (p.best[caseId] || 0);
    if (more <= 0) return 0;
    p.best[caseId] = stars;
    earn(pid, more);
    return more;
  }
  function solve(pid, caseId) { const p = find(pid); if (!p) return false; p.solved[caseId] = true; return save(); }
  function setAt(pid, place) { const p = find(pid); if (!p) return false; p.at = place; p.pos = null; return save(); }
  function setPos(pid, pos) { const p = find(pid); if (!p) return false; p.pos = pos ? { x: pos.x, y: pos.y } : null; return save(); }
  // Marks notes of the board ('notes') or newspapers ('news') as read.
  function see(pid, kind, ids) {
    const p = find(pid);
    if (!p || !p.seen[kind]) return false;
    let changed = false;
    for (const id of ids) if (!p.seen[kind][id]) { p.seen[kind][id] = true; changed = true; }
    if (changed) save();
    return changed;
  }
  // The level is changed only behind the parent PIN (js/ui/screens.js).
  function setLevel(pid, n) { const p = find(pid); if (!p || ![0, 1, 2].includes(n)) return false; p.level = n; return save(); }
  // Puts badges won in a case on the profile. Returns the ones that are new.
  function award(pid, caseId, ids) {
    const p = find(pid);
    if (!p || typeof caseId !== 'string') return [];
    const won = p.badges[caseId] || {}, fresh = (ids || []).filter(b => typeof b === 'string' && /^[A-Za-z]+$/.test(b) && !won[b]);
    if (!fresh.length) return [];
    for (const b of fresh) won[b] = true;
    p.badges[caseId] = won;
    save();
    return fresh;
  }
  function spend(pid, n) { const p = find(pid); if (!p || !(n > 0) || p.wallet < n) return false; p.wallet -= n; save(); return true; }
  // The shop (js/core/shop.js): a thing is bought once, paid from the wallet, and put on at once.
  function buy(pid, id, price) {
    const p = find(pid);
    if (!p || typeof id !== 'string' || p.items.includes(id) || !(price > 0) || p.wallet < price) return false;
    p.wallet -= price; p.items.push(id);
    const it = TT.shop && TT.shop.item(id);
    if (it) p.wear[it.slot] = id;
    save();
    return true;
  }
  // Puts on a thing owned (one per place), or with id null takes off what is in that place.
  function wear(pid, slot, id) {
    const p = find(pid);
    if (!p || typeof slot !== 'string') return false;
    if (id == null) delete p.wear[slot];
    else if (p.items.includes(id)) p.wear[slot] = id;
    else return false;
    save();
    return true;
  }

  function exportProfile(pid) {
    return JSON.stringify({ app: APP, v: VERSION, saved: new Date().toISOString(), profile: find(pid) });
  }

  // Reads a save file and returns its profile, cleaned. Nothing is stored yet.
  function parseImport(text) {
    let file;
    try { file = JSON.parse(text); } catch (e) { throw new Error('Tệp này không phải tệp lưu của game.'); }
    if (!file || file.app !== APP || !file.profile) throw new Error('Tệp này không phải tệp lưu của game.');
    if (file.v > VERSION) throw new Error('Tệp lưu này được tạo bởi bản game mới hơn. Hãy dùng bản game mới nhất.');
    const p = file.profile;
    if (typeof p.id !== 'string' || typeof p.name !== 'string' || !p.cases || typeof p.cases !== 'object') {
      throw new Error('Tệp lưu bị hỏng hoặc thiếu dữ liệu.');
    }
    return upgrade({ id: p.id, name: p.name.slice(0, 20), avatar: p.avatar === 'girl' ? 'girl' : 'boy', cases: p.cases, earned: p.earned, wallet: p.wallet, items: p.items, wear: p.wear, best: p.best, solved: p.solved, at: p.at, pos: p.pos, seen: p.seen, level: p.level, badges: p.badges });
  }
  // Adds a profile, replacing the one with the same id.
  function putProfile(clean) {
    const at = db.profiles.findIndex(x => x.id === clean.id);
    if (at >= 0) db.profiles[at] = clean; else db.profiles.push(clean);
    save();
    return clean;
  }
  const importProfile = text => putProfile(parseImport(text));

  // The parent PIN: four digits, one for the whole computer (in the settings, not on a profile), so a child
  // cannot make a new profile and set a PIN of their own. It never goes into a save file.
  const PIN = /^\d{4}$/;
  const hasPin = () => typeof settings.pin === 'string' && PIN.test(settings.pin);
  const pinOk = code => hasPin() && code === settings.pin;
  function setPin(code) {
    if (typeof code !== 'string' || !PIN.test(code)) return false;
    settings.pin = code;
    if (ok) write(SETTINGS_KEY, settings);
    return true;
  }

  TT.store = {
    hasPin, pinOk, setPin, setLevel, award,
    init, available: () => ok, profiles: () => db.profiles, createProfile, removeProfile, getCase, putCase, earn, spend, buy, wear, earnCase, solve, setAt, setPos, see,
    exportProfile, importProfile, parseImport, putProfile, hasProfile: id => !!find(id), getProfile: id => find(id) || null,
    corrupt: () => corrupt,
    setting: k => settings[k],
    setSetting(k, v) { settings[k] = v; if (ok) write(SETTINGS_KEY, settings); },
  };
})();
