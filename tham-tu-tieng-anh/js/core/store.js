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
    const p = { id: 'p' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36), name: String(name).trim().slice(0, 20), avatar, cases: {} };
    db.profiles.push(p);
    save();
    return p;
  }
  function removeProfile(id) { db.profiles = db.profiles.filter(p => p.id !== id); save(); }
  function getCase(pid, caseId) { const p = find(pid); return p && p.cases[caseId] ? p.cases[caseId] : null; }
  function putCase(pid, caseId, S) { const p = find(pid); if (!p) return false; p.cases[caseId] = S; return save(); }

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
    return { id: p.id, name: p.name.slice(0, 20), avatar: p.avatar === 'girl' ? 'girl' : 'boy', cases: p.cases };
  }
  // Adds a profile, replacing the one with the same id.
  function putProfile(clean) {
    const at = db.profiles.findIndex(x => x.id === clean.id);
    if (at >= 0) db.profiles[at] = clean; else db.profiles.push(clean);
    save();
    return clean;
  }
  const importProfile = text => putProfile(parseImport(text));

  TT.store = {
    init, available: () => ok, profiles: () => db.profiles, createProfile, removeProfile, getCase, putCase,
    exportProfile, importProfile, parseImport, putProfile, hasProfile: id => !!find(id), getProfile: id => find(id) || null,
    corrupt: () => corrupt,
    setting: k => settings[k],
    setSetting(k, v) { settings[k] = v; if (ok) write(SETTINGS_KEY, settings); },
  };
})();
