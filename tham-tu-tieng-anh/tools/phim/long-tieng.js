// The sound of an episode: every spoken line read by a computer voice, then mixed with the game's own tune,
// its sound effects and footsteps into one file.
//
//   node tools/phim/long-tieng.js tap-01          read the lines that are new or changed, then mix
//   node tools/phim/long-tieng.js tap-01 --tron   only mix again (no reading)
//
// Makes, in phim/ban-dung/<tap>/:  loi/<key>.wav  one file per spoken line
//                                  loi.js         how long each line is (the film page reads it: the pictures follow the voices)
//                                  tieng.wav      the whole sound track, laid under the film by tools/phim/quay.js
// Run it before filming, and again whenever a line of the episode changes.
//
// The voices here are Piper's (https://github.com/OHF-Voice/piper1-gpl): they run on this computer, need no
// key and no internet once the voice files are in tools/phim/giong/ (fetched on first use). They are draft
// voices. To use another reader, add it to READERS and name it in CAST: a reader gets the text and the
// name of a WAV file to write.
// Needs: python3 with the piper-tts package (pip install piper-tts), ffmpeg.
const fs = require('fs');
const path = require('path');
const { spawn, spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..', '..');
const tap = process.argv[2];
if (!tap || tap.startsWith('--')) { console.error('Cách dùng: node tools/phim/long-tieng.js tap-01 [--tron]'); process.exit(1); }
const ONLY_MIX = process.argv.includes('--tron');
const OUT = path.join(ROOT, 'phim', 'ban-dung', tap), CLIPS = path.join(OUT, 'loi'), VOICES = path.join(__dirname, 'giong');
const RATE = 48000, MASTER = 1.9;

// Who reads whom. pitch: semitones up (children sound younger); speed: above 1 is slower (for learners).
const CAST = {
  nar: { reader: 'piper', model: 'vi_VN-vais1000-medium', speed: 1.02, level: 0.9 },          // the Vietnamese narrator
  line: { reader: 'piper', model: 'en_US-lessac-medium', speed: 1.12 },                       // the English narrator
  me: { reader: 'piper', model: 'en_US-amy-medium', pitch: 2, speed: 1.08 },                  // the detective
  lan: { reader: 'piper', model: 'en_GB-jenny_dioco-medium', pitch: 2.5, speed: 1.08 },
  mai: { reader: 'piper', model: 'en_US-kristin-medium', speed: 1.1 },
  nam: { reader: 'piper', model: 'en_US-joe-medium', pitch: 4, speed: 1.08 },
  minh: { reader: 'piper', model: 'en_US-ryan-medium', pitch: 4.5, speed: 1.05 },
  phong: { reader: 'piper', model: 'en_US-bryce-medium', pitch: 4, speed: 1.05 },
};

const run = (cmd, args, input) => new Promise((ok, bad) => {
  const p = spawn(cmd, args, { stdio: ['pipe', 'ignore', 'pipe'] });
  let err = '';
  p.stderr.on('data', d => { err += d; });
  p.on('error', bad);
  p.on('close', code => (code ? bad(new Error(cmd + ' dừng với mã ' + code + '\n' + err.slice(-600))) : ok()));
  p.stdin.end(input || '');
});

const READERS = {
  // A Piper voice file is named <language>_<COUNTRY>-<voice>-<quality>.onnx and comes with a .onnx.json.
  async piper(cfg, text, file) {
    const model = path.join(VOICES, cfg.model + '.onnx');
    for (const ext of ['.onnx', '.onnx.json']) {
      const f = path.join(VOICES, cfg.model + ext);
      if (fs.existsSync(f) && fs.statSync(f).size > 1000) continue;
      const [locale, voice, quality] = cfg.model.split('-');
      const url = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/' + [locale.split('_')[0], locale, voice, quality, cfg.model + ext].join('/');
      console.log('  tải giọng ' + cfg.model + ext);
      fs.mkdirSync(VOICES, { recursive: true });
      const r = spawnSync('curl', ['-sfL', '-o', f, url]);
      if (r.status) throw new Error('Không tải được ' + url);
    }
    await run('python3', ['-m', 'piper', '-m', model, '-f', file, '--length-scale', String(cfg.speed || 1), '--sentence-silence', '0.22'], text);
  },
};

// What the voice is given to read: plain marks only.
const forVoice = text => String(text).replace(/[’‘]/g, "'").replace(/…/g, ', ').replace(/\s+/g, ' ').trim();

// ---- WAV files, one channel, 16 bits ---------------------------------------------------------------------
function readWav(file) {
  const b = fs.readFileSync(file);
  let at = 12, rate = RATE, data = null;
  while (at + 8 <= b.length) {
    const id = b.toString('latin1', at, at + 4), size = b.readUInt32LE(at + 4);
    if (id === 'fmt ') rate = b.readUInt32LE(at + 12);
    if (id === 'data') { data = b.subarray(at + 8, Math.min(b.length, at + 8 + size)); break; }
    at += 8 + size + (size & 1);
  }
  if (!data || rate !== RATE) throw new Error('Tệp tiếng lạ: ' + file);
  const out = new Float32Array(data.length >> 1);
  for (let i = 0; i < out.length; i++) out[i] = data.readInt16LE(i * 2) / 32768;
  return out;
}
function writeWav(file, samples) {
  const b = Buffer.alloc(44 + samples.length * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + samples.length * 2, 4); b.write('WAVEfmt ', 8);
  b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(RATE, 24);
  b.writeUInt32LE(RATE * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(samples.length * 2, 40);
  for (let i = 0; i < samples.length; i++) b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, samples[i])) * 32767), 44 + i * 2);
  fs.writeFileSync(file, b);
}

// ---- the episode -----------------------------------------------------------------------------------------
function loadFilm(heard) {
  const src = fs.readFileSync(path.join(ROOT, 'phim', tap + '.js'), 'utf8');
  const id = (src.match(/\bcase:\s*'([\w-]+)'/) || [])[1];
  if (!id) throw new Error('Không thấy "case:" trong phim/' + tap + '.js');
  for (const f of ['js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/core/opening.js', 'js/core/audio.js', 'cases/tu-dien.js', 'cases/chung.js',
    'cases/' + id + '/data.js', 'cases/' + id + '/story.js', 'phim/may-quay.js', 'phim/' + tap + '.js']) require(path.join(ROOT, f));
  const TT = globalThis.TT;
  return { TT, built: TT.filmCore.build(TT.films[tap], heard) };
}

// Reads the lines that have no sound yet (or whose words or voice changed). Returns { key: seconds }.
async function readLines() {
  fs.mkdirSync(CLIPS, { recursive: true });
  const noteFile = path.join(OUT, 'loi.json');
  const notes = fs.existsSync(noteFile) ? JSON.parse(fs.readFileSync(noteFile, 'utf8')) : {};
  const { built } = loadFilm(null);
  const todo = [], seen = new Set();
  for (const v of built.voices) {
    if (seen.has(v.key)) continue;
    seen.add(v.key);
    let cfg = CAST[v.voice];
    // a word on its own (the English corner) is read slowly, to be repeated after
    if (cfg && v.lang === 'en' && v.text.trim().split(/\s+/).length <= 2) cfg = Object.assign({}, cfg, { speed: +((cfg.speed || 1) * 1.25).toFixed(2) });
    if (!cfg) throw new Error('Chưa chọn giọng cho "' + v.voice + '" (bảng CAST trong tools/phim/long-tieng.js)');
    const want = JSON.stringify([cfg, v.text]), file = path.join(CLIPS, v.key + '.wav');
    if (!(notes[v.key] && notes[v.key].of === want && fs.existsSync(file))) todo.push({ v, cfg, want, file });
  }
  if (todo.length && ONLY_MIX) throw new Error(todo.length + ' câu chưa có tiếng: chạy lại không kèm --tron');
  if (todo.length) console.log('Đọc ' + todo.length + ' câu (' + (seen.size - todo.length) + ' câu đã có)');
  let next = 0, done = 0;
  const worker = async () => {
    while (next < todo.length) {
      const { v, cfg, want, file } = todo[next++];
      const raw = file.replace(/\.wav$/, '.raw.wav');
      await READERS[cfg.reader](cfg, forVoice(v.text), raw);
      // younger voice, no silence before or after, the film's sample rate
      const cut = 'silenceremove=start_periods=1:start_threshold=-58dB:start_silence=0.06';
      const af = (cfg.pitch ? 'rubberband=pitch=' + Math.pow(2, cfg.pitch / 12).toFixed(5) + ',' : '') + cut + ',areverse,' + cut + ',areverse,aresample=' + RATE;
      await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-af', af, '-ac', '1', '-c:a', 'pcm_s16le', file]);
      fs.unlinkSync(raw);
      notes[v.key] = { of: want, voice: v.voice, text: v.text, seconds: +(readWav(file).length / RATE).toFixed(3) };
      if (++done % 10 === 0 || done === todo.length) console.log('  ' + done + ' / ' + todo.length);
    }
  };
  await Promise.all([1, 2, 3, 4].map(worker));
  for (const k of Object.keys(notes)) if (!seen.has(k)) { delete notes[k]; fs.rmSync(path.join(CLIPS, k + '.wav'), { force: true }); }
  fs.writeFileSync(noteFile, JSON.stringify(notes, null, 1));
  const heard = {};
  for (const k in notes) heard[k] = notes[k].seconds;
  fs.writeFileSync(path.join(OUT, 'loi.js'), '// Made by tools/phim/long-tieng.js: the length in seconds of each spoken line of this episode.\n' +
    'var TT = globalThis.TT = globalThis.TT || {};\nTT.filmHeard = TT.filmHeard || {};\nTT.filmHeard[' + JSON.stringify(tap) + '] = ' + JSON.stringify(heard) + ';\n');
  return heard;
}

// ---- mixing ----------------------------------------------------------------------------------------------
function mix(heard) {
  const { TT, built } = loadFilm(heard);
  const N = Math.ceil((built.length + 0.5) * RATE);
  const out = new Float32Array(N);
  const add = (buf, t, gain) => { const a = Math.round(t * RATE); for (let i = 0; i < buf.length && a + i < N; i++) if (a + i >= 0) out[a + i] += buf[i] * gain; };

  // voices: each line brought to the same loudness; where somebody speaks, the tune steps back
  const speaking = new Float32Array(Math.ceil(built.length * 100) + 200);      // 100 marks a second
  for (const v of built.voices) {
    const clip = readWav(path.join(CLIPS, v.key + '.wav'));
    let sum = 0, n = 0;
    for (const s of clip) if (Math.abs(s) > 0.01) { sum += s * s; n++; }
    const loud = Math.sqrt(sum / Math.max(1, n)) || 1;
    add(clip, v.t + 0.04, Math.min(4, 0.115 * (CAST[v.voice].level || 1) / loud));
    for (let i = Math.floor((v.t - 0.15) * 100); i < (v.t + v.sound + 0.25) * 100; i++) if (i >= 0 && i < speaking.length) speaking[i] = 1;
  }
  let level = 0;
  for (let i = 0; i < speaking.length; i++) { level += (speaking[i] - level) * (speaking[i] > level ? 0.12 : 0.035); speaking[i] = level; }

  // the game's tune (TT.audio.tune), as the game plays it: 'calm' both parts, 'soft' the melody alone,
  // 'tense' the low part alone and slower, 'off' silence. The tune changes at each ['music', …] step.
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  const tune = TT.audio.tune, WAVES = ['triangle', 'sine'], VOLS = [0.035, 0.05];
  const KINDS = { calm: { parts: [0, 1], slow: 1, up: 0 }, soft: { parts: [0], slow: 1.15, up: 0 }, tense: { parts: [1], slow: 1.3, up: -2 } };
  const music = new Float32Array(N);
  const changes = built.music.concat([{ t: built.length, name: 'off' }]);
  changes.forEach((m, k) => {
    const kind = KINDS[m.name], end = k + 1 < changes.length ? changes[k + 1].t : built.length;
    if (!kind) return;
    const beat = 60 / tune.bpm * kind.slow;
    for (const p of kind.parts) {
      let t = m.t + 0.2, i = 0;
      while (t < end) {
        const [note, beats] = tune.parts[p][i], len = beats * beat;
        if (note !== null) {
          const f = hz(note + kind.up), dur = Math.max(0.15, len * 0.95), a = Math.round(t * RATE), n = Math.round((dur + 0.02) * RATE);
          for (let j = 0; j < n && a + j < N; j++) {
            const x = j / RATE, ph = (x * f) % 1;
            const wave = WAVES[p] === 'sine' ? Math.sin(2 * Math.PI * ph) : 4 * Math.abs(ph - 0.5) - 1;
            // rises in 0.03 s, then dies away to the end of the note, as in the game
            const env = x < 0.03 ? Math.pow(10, -4 * (1 - x / 0.03)) : Math.pow(10, -4 * Math.min(1, (x - 0.03) / (dur - 0.03)));
            // the last second before a change fades out
            const fade = Math.min(1, Math.max(0, (end - t - x) / 1.2));
            music[a + j] += wave * env * VOLS[p] * fade;
          }
        }
        t += len; i = (i + 1) % tune.parts[p].length;
      }
    }
  });
  for (let i = 0; i < N; i++) out[i] += music[i] * 2.6 * (1 - 0.6 * speaking[Math.min(speaking.length - 1, Math.floor(i / RATE * 100))]);

  // the game's sound effects (TT.audio's table is not public: the same numbers are in js/core/audio.js)
  const SOUNDS = soundsTable();
  for (const s of built.sounds) {
    for (const [f, at, len] of SOUNDS[s.name] || []) {
      const n = Math.round((len + 0.02) * RATE), tone = new Float32Array(n);
      for (let j = 0; j < n; j++) {
        const x = j / RATE, ph = (x * f) % 1;
        const env = x < 0.01 ? Math.pow(10, -3.1 * (1 - x / 0.01)) : Math.pow(10, -3.1 * Math.min(1, (x - 0.01) / (len - 0.01)));
        tone[j] = (4 * Math.abs(ph - 0.5) - 1) * env * 0.12;
      }
      add(tone, s.t + at, 1.5);
    }
  }

  // footsteps while somebody walks: a soft knock of noise, a little different each time
  let seed = 20261222;
  const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  let foot = 0;
  for (const w of built.walks) {
    for (let t = w.t + 0.12; t < w.t + w.dur - 0.05; t += 0.29) {
      const n = Math.floor(RATE * 0.08), knock = new Float32Array(n), cut = (foot++ % 2 ? 620 : 760) + rnd() * 120;
      const k = 1 - Math.exp(-2 * Math.PI * cut / RATE);
      let low = 0;
      for (let j = 0; j < n; j++) { low += ((rnd() * 2 - 1) * Math.pow(1 - j / n, 3) - low) * k; knock[j] = low; }
      add(knock, t, 0.5);
    }
  }

  // as loud as films on the web usually are (about -16 LUFS), and never louder than the file can hold
  let peak = 0;
  for (let i = 0; i < N; i++) { const x = out[i] * MASTER; out[i] = Math.abs(x) < 0.5 ? x : Math.sign(x) * (0.5 + 0.33 * Math.tanh((Math.abs(x) - 0.5) / 0.33)); peak = Math.max(peak, Math.abs(out[i])); }
  const file = path.join(OUT, 'tieng.wav');
  writeWav(file, out);
  const unknown = built.voices.filter(v => !v.known).length;
  console.log(file + '  ' + built.length.toFixed(1) + ' giây, ' + built.voices.length + ' câu, đỉnh ' + peak.toFixed(2) + (unknown ? '  (' + unknown + ' câu chưa có tiếng!)' : ''));
}

// The table of sound effects out of js/core/audio.js (it is private there).
function soundsTable() {
  const src = fs.readFileSync(path.join(ROOT, 'js', 'core', 'audio.js'), 'utf8');
  const a = src.indexOf('const SOUNDS = {'), b = src.indexOf('};', a);
  if (a < 0) throw new Error('Không thấy bảng SOUNDS trong js/core/audio.js');
  return new Function('return ' + src.slice(a + 'const SOUNDS = '.length, b + 1))();
}

(async () => {
  const heard = await readLines();
  mix(heard);
})().catch(e => { console.error(e.message || e); process.exit(1); });
