// The sound of an episode: every spoken line read by a computer voice, then mixed with recorded music, the
// game's sound effects, footsteps and the small sounds of what moves in the picture, into one file.
//
//   node tools/phim/long-tieng.js tap-01                  read the lines that are new or changed, then mix
//   node tools/phim/long-tieng.js tap-01 --giong gemini   the same with Gemini's voices (the good ones)
//   node tools/phim/long-tieng.js tap-01 --tron           only mix again (no reading)
//   node tools/phim/long-tieng.js tap-01 --khoa           film first, voices later: fixes how long every line lasts
//                                                         (khoa.json: a line already read keeps its length, the others get
//                                                         a length from their words), reads nothing and mixes what there
//                                                         is; with --khong-loi no spoken line at all. The film is made on
//                                                         these lengths. A voice read later is laid into its place, a
//                                                         little faster when it is too long; then only the sound changes:
//                                                         tools/phim/quay.js tap-01 --chi-tieng (and ngan.js the same)
//   node tools/phim/long-tieng.js tap-01 --mo-khoa        the pictures follow the voices again (film it again)
//
// Makes, in phim/ban-dung/<tap>/:  loi/<key>.wav  one file per spoken line
//                                  loi.js         how long each line is (the film page reads it: the pictures follow the voices)
//                                  tieng.wav      the whole sound track, laid under the film by tools/phim/quay.js
// Run it before filming, and again whenever a line of the episode changes.
//
// Two readers, each with its own cast (who reads whom) in CASTS below:
//   piper   (default) draft voices that run on this computer, with no key and no internet once the voice files
//           are in tools/phim/giong/ (fetched on first use). Needs: pip install piper-tts.
//   gemini  Google's Gemini speech (https://ai.google.dev/gemini-api/docs/speech-generation). Needs a Gemini API
//           key: on your own computer in the variable GEMINI_API_KEY; in a Claude cloud session saved as a
//           network secret for generativelanguage.googleapis.com with the header x-goog-api-key (then no
//           variable is needed). Each person of the film has a voice designed for them, kept in the key's own
//           Google project; their ids are in tools/phim/giong-gemini.json. With another key, or for a new
//           person, make them with:
//               node tools/phim/long-tieng.js tap-01 --tao-giong [who ...]
//           which also saves a sample of each new voice in phim/ban-dung/giong-mau/ to listen to.
//           A free key allows 3 requests a minute, so the lines of one voice go out several at a time and are
//           cut apart at the long pauses between them (GEMINI_RPM=30 with a paid key goes faster). A free
//           key also has 10 requests a day for each speech model: an episode of about 100 lines fits.
//           Now and then Gemini says a line twice in a long request and the cuts go wrong: read that voice
//           again with fewer lines in a request (GEMINI_LINES=6).
// Both need ffmpeg.
const fs = require('fs');
const path = require('path');
const { spawn, spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..', '..');
const tap = process.argv[2];
if (!tap || tap.startsWith('--')) { console.error('Cách dùng: node tools/phim/long-tieng.js tap-01 [--tron]'); process.exit(1); }
const ONLY_MIX = process.argv.includes('--tron');
const LOCK = process.argv.includes('--khoa'), UNLOCK = process.argv.includes('--mo-khoa'), NO_LINES = process.argv.includes('--khong-loi');
const DESIGN = process.argv.indexOf('--tao-giong');
const READER = (i => (i < 0 ? 'piper' : process.argv[i + 1]))(process.argv.indexOf('--giong'));
const OUT = path.join(ROOT, 'phim', 'ban-dung', tap), CLIPS = path.join(OUT, 'loi'), VOICES = path.join(__dirname, 'giong');
const RATE = 48000, MASTER = 1.9;
const LOCK_FILE = path.join(OUT, 'khoa.json');
// The length a line is given before it is read (--khoa), from its words and its marks: measured on the Gemini
// voices of Episodes 1 to 3, and a little over, because a voice that is short leaves a pause and a voice
// that is long has to hurry. SLOW: voices of old people take longer. SPARE: how far into the breath after a
// line a long voice may run, FASTEST: how much a voice may be hurried to fit.
const SLOW = { thoa: 1.15, hanh: 1.5, tu: 1.15, long: 1.15, hung: 1.15, toan: 1.1, kien: 1.15, tuyet: 1.3, banam: 1.3, baxuan: 1.1 }, SPARE = 0.3, FASTEST = 1.2;
const planned = v => { const w = v.text.trim().split(/\s+/).length, p = (v.text.match(/[.,!?…:;]/g) || []).length;
  return +(v.lang === 'vi' ? Math.max(1, (0.15 + 0.215 * w + 0.6 * p) * (SLOW[v.voice] || 1)) : (0.8 + 0.4 * w) * 0.95).toFixed(3); };

// Who reads whom, for each reader. Keys: 'nar' the narrator (Vietnamese), 'line' the English voice of the
// English corner, 'me' the detective, then the people of the case.
//   piper:  model: a voice file; pitch: semitones up (children sound younger); speed: above 1 is slower.
//   gemini: design: [gender, what the voice is like] makes a voice of the person's own (--tao-giong), or
//           voice: one of Gemini's ready voices; style: how to say it, when it needs saying (in English).
//           Its Vietnamese voices never pause for longer than 0.4 seconds inside a line (longer pauses drag).
//           Gemini makes no children's voices: the pupils are played by young adult voices, as in most cartoons.
const NORTH = ' Natural northern Vietnamese (Hanoi) accent.';
const CASTS = {
  piper: {
    nar: { model: 'vi_VN-vais1000-medium', speed: 1.02, level: 0.9 },
    line: { model: 'en_US-lessac-medium', speed: 1.12 },
    me: { model: 'vi_VN-vais1000-medium', pitch: 3 },
    lan: { model: 'vi_VN-vais1000-medium', pitch: 4.5 },
    mai: { model: 'vi_VN-vais1000-medium', pitch: 1.5 },
    nam: { model: 'vi_VN-vais1000-medium', pitch: -1 },
    minh: { model: 'vi_VN-vais1000-medium', pitch: -2 },
    phong: { model: 'vi_VN-vais1000-medium', pitch: -3 },
    hanh: { model: 'vi_VN-vais1000-medium', pitch: -1.5, speed: 0.94 },
    tuan: { model: 'vi_VN-vais1000-medium', pitch: -5 },
    thuha: { model: 'vi_VN-vais1000-medium', pitch: 0.5 },
    dung: { model: 'vi_VN-vais1000-medium', pitch: -6 },
    dat: { model: 'vi_VN-vais1000-medium', pitch: -4 },
    thoa: { model: 'vi_VN-vais1000-medium', pitch: -2, speed: 0.95 },
    chi: { model: 'vi_VN-vais1000-medium', pitch: 2.5 },
    yen: { model: 'vi_VN-vais1000-medium', pitch: 1, speed: 1.06 },
    tu: { model: 'vi_VN-vais1000-medium', pitch: -7, speed: 0.96 },
    long: { model: 'vi_VN-vais1000-medium', pitch: -8, speed: 0.95 },
    bao: { model: 'vi_VN-vais1000-medium', pitch: -4.5 },
    oanh: { model: 'vi_VN-vais1000-medium', pitch: -0.5 },
    khang: { model: 'vi_VN-vais1000-medium', pitch: -6.5, speed: 1.05 },
    hung: { model: 'vi_VN-vais1000-medium', pitch: -7.5, speed: 0.95 },
    binh: { model: 'vi_VN-vais1000-medium', pitch: -5, speed: 1.06 },
    toan: { model: 'vi_VN-vais1000-medium', pitch: -6, speed: 1.02 },
    hien: { model: 'vi_VN-vais1000-medium', pitch: 0.5 },
    quan: { model: 'vi_VN-vais1000-medium', pitch: -5.5 },
    kien: { model: 'vi_VN-vais1000-medium', pitch: -7, speed: 0.95 },
    tram: { model: 'vi_VN-vais1000-medium', pitch: -0.5, speed: 1.06 },
    tuyet: { model: 'vi_VN-vais1000-medium', pitch: -2, speed: 0.92 },
    vy: { model: 'vi_VN-vais1000-medium', pitch: 2.5, speed: 0.96 },
    quach: { model: 'vi_VN-vais1000-medium', pitch: -8 },
    diep: { model: 'vi_VN-vais1000-medium', pitch: -1.5, speed: 0.97 },
    luc: { model: 'vi_VN-vais1000-medium', pitch: -3.5, speed: 1.08 },
    banam: { model: 'vi_VN-vais1000-medium', pitch: -2, speed: 0.95 },
    baxuan: { model: 'vi_VN-vais1000-medium', pitch: -1, speed: 1.04 },
    khoa: { model: 'vi_VN-vais1000-medium', pitch: -3 },
  },
  gemini: {
    nar: { design: ['female', 'A cheerful Vietnamese woman in her mid-twenties who presents a children\'s TV show: bright, sunny and playful, with a smile in her voice, a medium-high pitch and a lively, bouncy pace.' + NORTH], style: 'bright, cheerful and playful, at a lively pace, like the presenter of a children\'s TV show', level: 0.95 },
    line: { voice: 'en-us-sola', style: 'a teacher saying it clearly and slowly for pupils to repeat' },
    me: { design: ['female', 'A Vietnamese voice actress in her early twenties who plays the heroine of a cartoon: a bright, clear, high and lively voice, cheerful, curious and quick-witted.' + NORTH], style: 'lively, expressive cartoon acting' },
    lan: { design: ['female', 'A Vietnamese voice actress in her early twenties who plays a sweet girl in a cartoon: a high, light, cute and gentle voice, friendly and warm.' + NORTH], style: 'lively, expressive cartoon acting' },
    mai: { design: ['female', 'A kind Vietnamese woman teacher in her late twenties with a warm, clear, encouraging voice, speaking gently to her pupils.' + NORTH], style: 'warm, cheerful and encouraging' },
    nam: { design: ['female', 'A Vietnamese voice actress in her twenties who plays a gentle boy in a cartoon: a bright, clear, boyish voice, kind and thoughtful, a little shy.' + NORTH], style: 'lively, expressive cartoon acting' },
    minh: { design: ['female', 'A Vietnamese voice actress in her twenties with a lively, energetic, boyish voice, a bit loud and cheerful.' + NORTH], style: 'lively, expressive cartoon acting' },
    phong: { design: ['female', 'A Vietnamese voice actress in her twenties who plays a clever, proud boy in a cartoon: a clear, cool, boyish voice, confident and a little cheeky.' + NORTH], style: 'lively, expressive cartoon acting' },
    hanh: { design: ['female', 'A kind Vietnamese grandmother in her late sixties: a warm, soft, slightly husky voice, gentle and loving, a little slow.' + NORTH], style: 'a warm, gentle grandmother in a cartoon' },
    tuan: { design: ['male', 'A friendly Vietnamese young man of about twenty with a bright, light, youthful voice, polite, cheerful and easy-going.' + NORTH], style: 'lively, expressive cartoon acting' },
    thuha: { design: ['female', 'A Vietnamese young woman in her mid-twenties who works as a newspaper reporter: a clear, confident, friendly and energetic voice.' + NORTH], style: 'lively, expressive cartoon acting' },
    dung: { design: ['male', 'A kind, gentle Vietnamese man in his late twenties who runs a game stall at a fun park: a warm, friendly, medium-low voice, patient and good-natured.' + NORTH], style: 'lively, expressive cartoon acting' },
    dat: { design: ['male', 'A Vietnamese young man of about eighteen with a light, youthful voice, a little shy and quiet, soft-spoken and sincere.' + NORTH], style: 'expressive cartoon acting, a little shy' },
    thoa: { design: ['female', 'A cheerful Vietnamese woman in her early sixties who sells balloons in a park: a bright, chatty, slightly husky voice, friendly and observant.' + NORTH], style: 'a friendly, chatty old woman in a cartoon' },
    tu: { design: ['male', 'A jolly Vietnamese chef of about sixty who owns a small family restaurant: a warm, round, hearty voice, fond of jokes, cheerful even when in pain.' + NORTH], style: 'a jolly, warm old chef in a cartoon' },
    long: { design: ['male', 'A calm Vietnamese man in his late fifties who works as a school guard: a deep, steady, quiet voice, patient and sharp-eyed.' + NORTH], style: 'calm, steady and thoughtful' },
    bao: { design: ['male', 'A Vietnamese young man of nineteen who works as a waiter: a light, honest, slightly nervous voice, polite and eager.' + NORTH], style: 'expressive cartoon acting, a little flustered' },
    oanh: { design: ['female', 'A Vietnamese woman in her mid-forties who owns a noodle shop: a strong, proud, slightly sharp voice, curious and quick to take offence, but good-hearted.' + NORTH], style: 'proud and a little huffy, cartoon acting' },
    khang: { design: ['male', 'A Vietnamese man in his late twenties: a low, flat, curt voice, cold and evasive, in a hurry.' + NORTH], style: 'curt and evasive' },
    hung: { design: ['male', 'A gentle Vietnamese man in his late fifties who guards a museum, a retired police officer: a warm, slow, kind voice, a little tired.' + NORTH], style: 'gentle, slow and kind' },
    binh: { design: ['male', 'A Vietnamese man of about twenty-five who works as a museum guide: a bright, quick, charming voice, used to talking to visitors.' + NORTH], style: 'quick and charming, cartoon acting' },
    toan: { design: ['male', 'A Vietnamese man of about sixty who collects stones: a lively, excitable, slightly eccentric voice, full of enthusiasm.' + NORTH], style: 'excitable and eccentric, cartoon acting' },
    hien: { design: ['female', 'A friendly Vietnamese woman of about thirty who sells tickets at a museum: a clear, cheerful, welcoming voice.' + NORTH], style: 'cheerful and welcoming' },
    quan: { design: ['male', 'A Vietnamese man in his late twenties who runs the projector of a small cinema: a kind, eager voice, a little worried.' + NORTH], style: 'kind and eager, a little worried' },
    kien: { design: ['male', 'A Vietnamese man of about sixty who owns an old cinema: an unhurried, good-natured voice, a little too trusting.' + NORTH], style: 'unhurried and good-natured' },
    tram: { design: ['female', 'A Vietnamese woman in her late thirties who sells popcorn at a cinema: a quick, frank, lively voice.' + NORTH], style: 'quick and frank, cartoon acting' },
    tuyet: { design: ['female', 'A Vietnamese woman of about seventy who sells iced tea on the pavement: a warm, old, chatty voice that loves a good story.' + NORTH], style: 'a warm, chatty old woman in a cartoon' },
    // Vy, a pupil: Gemini designs no schoolgirl's voice, so she speaks with the voice of Chi (a young woman, Episode 3)
    vy: { like: 'chi', style: 'shy, soft and hesitant' },
    luc: { design: ['male', 'A tall Vietnamese young man of about eighteen who helps at a market stall: a quick, nervous voice that stumbles a little.' + NORTH], style: 'quick and nervous, cartoon acting' },
    banam: { design: ['female', 'A Vietnamese woman in her seventies who sells rice cakes at a market: a loud, ringing, hearty old voice, fond of jokes.' + NORTH], style: 'a hearty, joking old woman in a cartoon' },
    baxuan: { design: ['female', 'A Vietnamese woman in her fifties who sells sweets at a market: a loud, open, talkative voice.' + NORTH], style: 'loud and talkative, cartoon acting' },
    khoa: { design: ['male', 'A Vietnamese young man of about eighteen: a slightly sulky, lazy voice, not unfriendly.' + NORTH], style: 'a little sulky' },
    quach: { design: ['male', 'A Vietnamese businessman in his late forties, the head of a company: a deep, polite, confident voice, calm and measured.' + NORTH], style: 'deep, polite and confident' },
    diep: { design: ['female', 'A Vietnamese woman in her fifties who chairs a town meeting: a calm, fair, clear voice with quiet authority.' + NORTH], style: 'calm, fair and clear' },
    // (no voice for Ti, six years old: Gemini designs no small child's voice. The narrator tells what he says.)
    chi: { design: ['female', 'A Vietnamese young woman of about twenty who sells ice cream: a bright, sweet, cheerful and easy-going voice.' + NORTH], style: 'lively, expressive cartoon acting' },
    yen: { design: ['female', 'A lively Vietnamese woman in her late thirties who owns a costume shop: a quick, bubbly, talkative voice, cheerful and a little theatrical.' + NORTH], style: 'quick, bubbly cartoon acting' },
  },
};
if (!CASTS[READER]) { console.error('Không có người đọc "' + READER + '". Chọn: ' + Object.keys(CASTS).join(', ')); process.exit(1); }
// Gemini's speech models, the best first. A free key has a small number of requests a day for each: when one
// is used up the next one goes on reading.
const GEMINI_MODELS = (process.env.GEMINI_TTS_MODEL || 'gemini-3.8-flash-tts,gemini-3.8-flash-lite-tts').split(',');
const DESIGNED_FILE = path.join(__dirname, 'giong-gemini.json');
const designed = fs.existsSync(DESIGNED_FILE) ? JSON.parse(fs.readFileSync(DESIGNED_FILE, 'utf8')) : {};
const CAST = {};
for (const who in CASTS[READER]) {
  const { design, like, ...cfg } = CASTS[READER][who];
  // like: this person speaks with the voice designed for somebody else (who is not in the same episode)
  if (like) { const d = CASTS[READER][like].design; cfg.voice = designed[like] && designed[like].of === d.join('|') ? designed[like].id : null; }
  // a designed voice is known by its id; the id is of the description it was made from
  if (design) cfg.voice = designed[who] && designed[who].of === design.join('|') ? designed[who].id : null;
  CAST[who] = Object.assign({ reader: READER }, cfg);
}

const run = (cmd, args, input) => new Promise((ok, bad) => {
  const p = spawn(cmd, args, { stdio: ['pipe', 'pipe', 'pipe'] });
  const out = [];
  let err = '';
  p.stdout.on('data', d => out.push(d));
  p.stderr.on('data', d => { err += d; });
  p.on('error', bad);
  p.on('close', code => (code ? bad(new Error(cmd + ' dừng với mã ' + code + '\n' + err.slice(-600))) : ok(Buffer.concat(out))));
  p.stdin.end(input || '');
});
const sleep = s => new Promise(r => setTimeout(r, s * 1000));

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

// ---- Gemini ---------------------------------------------------------------------------------------------
// Requests go out with curl, which follows the computer's proxy settings, no faster than the key allows.
// Without a key of its own a request carries a placeholder: a Claude cloud session puts the saved key in its place.
const GEMINI_RPM = +process.env.GEMINI_RPM || 3;
const GEMINI_PAUSE = 0.4;         // the longest pause left inside a Vietnamese line, in seconds
let geminiFree = 0;
async function gemini(pathName, body) {
  if (pathName === 'interactions') body.model = GEMINI_MODELS[0];
  const key = process.env.GEMINI_API_KEY || 'saved-as-network-secret';
  for (let attempt = 1; ; attempt++) {
    const wait = geminiFree - Date.now();
    if (wait > 0) await sleep(wait / 1000);
    geminiFree = Date.now() + 60000 / GEMINI_RPM + 800;
    const raw = await run('curl', ['-sS', '-m', '300', '-X', 'POST', 'https://generativelanguage.googleapis.com/v1beta/' + pathName,
      '-H', 'x-goog-api-key: ' + key, '-H', 'Content-Type: application/json', '--data-binary', '@-'], JSON.stringify(body));
    let answer;
    try { answer = JSON.parse(raw.toString('utf8')); } catch (e) { answer = { error: { message: raw.toString('utf8').slice(0, 300) } }; }
    if (Array.isArray(answer)) answer = answer[0];
    if (!answer.error) return answer;
    const err = answer.error, code = String(err.code || err.status || ''), msg = String(err.message || 'không rõ');
    if (/API key not valid|API_KEY_INVALID|PERMISSION_DENIED|UNAUTHENTICATED/i.test(JSON.stringify(err)) || code === '401' || code === '403') {
      throw new Error('Gemini từ chối khoá API (' + msg + ').\n' +
        'Trên máy của bạn: đặt biến GEMINI_API_KEY bằng khoá lấy ở https://aistudio.google.com/apikey rồi chạy lại.\n' +
        'Trong phiên Claude trên mây: mở cài đặt môi trường, mục Network secrets, thêm khoá cho máy chủ\n' +
        'generativelanguage.googleapis.com với tên header x-goog-api-key, chờ khoảng một phút rồi chạy lại.');
    }
    const busy = /^(429|500|503|too_many_requests|RESOURCE_EXHAUSTED|UNAVAILABLE|INTERNAL)$/i.test(code);
    if (/per day|daily/i.test(msg)) {
      if (pathName === 'interactions' && GEMINI_MODELS.length > 1) { console.log('  hết lượt trong ngày của ' + GEMINI_MODELS.shift() + ', đọc tiếp bằng ' + GEMINI_MODELS[0]); body.model = GEMINI_MODELS[0]; geminiFree = 0; continue; }
      throw new Error('Hết lượt gọi Gemini trong ngày (' + msg + ').\nNhững câu đã đọc được giữ lại: mai chạy lại lệnh này là đọc tiếp.');
    }
    if (!busy || attempt >= 8) throw new Error('Gemini báo lỗi ' + code + ': ' + msg);
    const asked = +(msg.match(/retry in ([\d.]+)s/i) || [])[1];     // "Please retry in 23s"
    geminiFree = Date.now() + ((asked || 15 * attempt) + 2) * 1000;
  }
}
const wavOf = part => Buffer.from(part.data, 'base64');

// One request reads several lines of one voice, with a long pause after each; the answer is one WAV file.
READERS.gemini = async function (cfg, texts, file) {
  if (!cfg.voice) throw new Error('Chưa có giọng Gemini cho một nhân vật: chạy  node tools/phim/long-tieng.js ' + tap + ' --tao-giong');
  const answer = await gemini('interactions', {
    input: [{ type: 'user_input', content: [{ type: 'text', text: [].concat(texts).join('\n\n<long pause>\n\n'), annotations: cfg.style ? [{ type: 'speech_metadata', style: cfg.style }] : [] }] }],
    response_format: { type: 'audio' },
    generation_config: { speech_config: [{ voice: cfg.voice }] },
  });
  const audio = (answer.steps || []).filter(st => st.type === 'model_output').flatMap(st => st.content || []).filter(c => c.type === 'audio').pop();
  if (!audio || !audio.data) throw new Error('Gemini không trả về tiếng: ' + JSON.stringify(answer).slice(0, 300));
  fs.writeFileSync(file, wavOf(audio));
};
READERS.gemini.many = +process.env.GEMINI_LINES || 20;   // lines in one request, at most (fewer: surer cuts, more requests)
READERS.gemini.letters = 1500;    // and letters

// Makes a voice of their own for the people who have none yet (or for the people named), and keeps its id.
async function designVoices(names) {
  const samples = path.join(ROOT, 'phim', 'ban-dung', 'giong-mau');
  fs.mkdirSync(samples, { recursive: true });
  for (const who in CASTS.gemini) {
    const d = CASTS.gemini[who].design;
    if (!d || (names.length ? !names.includes(who) : designed[who] && designed[who].of === d.join('|'))) continue;
    const a = await gemini('voices', { store: true, voice: { model: GEMINI_MODELS[0], type: 'prompted', display_name: 'Tham tu - ' + who, gender: d[0], language_code: 'vi-VN', prompted: { input: d[1] } } });
    designed[who] = { id: a.id, of: d.join('|'), until: a.expire_time };
    fs.writeFileSync(DESIGNED_FILE, JSON.stringify(designed, null, 1) + '\n');
    if (a.sample_audio) fs.writeFileSync(path.join(samples, who + '.wav'), wavOf(a.sample_audio));
    console.log('  ' + who + ': ' + a.id + '   nghe thử: ' + path.join(samples, who + '.wav'));
  }
}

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

// The quiet stretches of a recording, as [from, to] in samples; with inside, only those between two sounds.
function quiets(x, inside) {
  const hop = RATE / 100, out = [];
  let from = -1, began = false;
  for (let i = 0; i + hop <= x.length; i += hop) {
    let e = 0;
    for (let j = i; j < i + hop; j++) e += x[j] * x[j];
    if (Math.sqrt(e / hop) >= 0.008) { if (from >= 0 && (began || !inside)) out.push([from, i]); from = -1; began = true; } else if (from < 0) from = i;
  }
  if (from >= 0 && !inside) out.push([from, x.length]);
  return out;
}

// Where several lines read in one go are cut apart. texts: what each line says. The cuts are the middles of
// the count-1 longest silences when those stand clearly apart from the short pauses inside a line; otherwise
// the silences that share the speaking time out the way the lines share the words. Returns null when even
// that does not fit (a line left out, or read twice).
function cuts(x, texts) {
  const count = texts.length;
  if (count < 2) return [];
  const gaps = quiets(x, true).filter(q => q[1] - q[0] >= 0.3 * RATE);
  if (gaps.length < count - 1) return null;
  const mid = q => Math.round((q[0] + q[1]) / 2), len = q => (q[1] - q[0]) / RATE;
  const byLength = gaps.slice().sort((p, q) => len(q) - len(p)), least = len(byLength[count - 2]), rest = byLength[count - 1];
  if (least >= 0.8 && (!rest || least >= 1.6 * len(rest))) return byLength.slice(0, count - 1).map(mid).sort((p, q) => p - q);
  // speaking time up to each silence (silences left out), against the words up to each line
  const said = [0];
  let at = 0, sum = 0;
  for (const q of gaps) { sum += q[0] - at; at = q[1]; said.push(sum); }
  const whole = sum + x.length - at, words = texts.map(t => t.trim().split(/\s+/).length + 1.5), all = words.reduce((p, q) => p + q, 0);
  // best[i][g]: the first i lines end at silence g
  const off = (i, from, to) => { const share = (to - from) / whole - words[i] / all; return share * share; };
  let best = gaps.map((q, g) => ({ cost: off(0, 0, said[g + 1]) - 0.002 * Math.min(2, len(q)), path: [g] }));
  for (let i = 1; i < count - 1; i++) {
    best = gaps.map((q, g) => {
      let pick = null;
      for (let h = 0; h < g; h++) if (best[h]) { const c = best[h].cost + off(i, said[h + 1], said[g + 1]) - 0.002 * Math.min(2, len(q)); if (!pick || c < pick.cost) pick = { cost: c, path: best[h].path.concat(g) }; }
      return pick;
    });
  }
  let end = null;
  for (const b of best) if (b) { const c = b.cost + off(count - 1, said[b.path[b.path.length - 1] + 1], whole); if (!end || c < end.cost) end = { cost: c, path: b.path }; }
  if (!end) return null;
  // every line must be spoken at a likely speed, and every cut be a real pause
  const edges = [0].concat(end.path.map(g => said[g + 1]), whole), mean = whole / all;
  for (let i = 0; i < count; i++) { const speed = (edges[i + 1] - edges[i]) / words[i] / mean; if (speed < 0.5 || speed > 2) return null; }
  if (end.path.some(g => len(gaps[g]) < 0.5)) return null;
  return end.path.map(g => mid(gaps[g]));
}

// A line as it goes into the film: nothing quiet before or after it (Gemini's silence has a faint hiss that
// ffmpeg's trimming takes for sound), and no pause inside it longer than most seconds: what is over is taken
// out of the middle of the pause.
function tidy(x, most) {
  const keep = Math.round(most * RATE), edge = Math.round(0.03 * RATE), parts = [];
  const all = quiets(x, false);
  let at = 0, end = x.length;
  if (all.length && all[0][0] === 0) at = Math.max(0, all[0][1] - edge);
  if (all.length && all[all.length - 1][1] >= x.length - RATE / 100) end = Math.min(x.length, all[all.length - 1][0] + edge);
  for (const q of all) {
    if (q[0] <= at || q[1] >= end || q[1] - q[0] <= keep) continue;
    parts.push(x.subarray(at, q[0] + keep / 2));
    at = q[1] - keep / 2;
  }
  parts.push(x.subarray(at, end));
  const out = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
  let n = 0;
  for (const p of parts) { out.set(p, n); n += p.length; }
  return out;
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
    if (v.mute || seen.has(v.key)) continue;
    seen.add(v.key);
    let cfg = CAST[v.voice];
    // a word on its own (the English corner) is read slowly, to be repeated after
    if (cfg && cfg.reader === 'piper' && v.lang === 'en' && v.text.trim().split(/\s+/).length <= 2) cfg = Object.assign({}, cfg, { speed: +((cfg.speed || 1) * 1.25).toFixed(2) });
    if (!cfg) throw new Error('Chưa chọn giọng cho "' + v.voice + '" (bảng CAST trong tools/phim/long-tieng.js)');
    const want = JSON.stringify([cfg, v.text]), file = path.join(CLIPS, v.key + '.wav');
    if (!((ONLY_MIX || (notes[v.key] && notes[v.key].of === want)) && fs.existsSync(file))) todo.push({ v, cfg, want, file });
  }
  const locked = LOCK || fs.existsSync(LOCK_FILE);
  if (todo.length && ONLY_MIX && !locked) throw new Error(todo.length + ' câu chưa có tiếng: chạy lại không kèm --tron');
  if (LOCK || ONLY_MIX) todo.length = 0;         // nothing is read now
  if (todo.length) console.log('Đọc ' + todo.length + ' câu (' + (seen.size - todo.length) + ' câu đã có)');
  // a reader that takes several lines at once gets the lines of one voice together
  const R = READERS[READER], jobs = [];
  if (R.many) todo.sort((p, q) => JSON.stringify(p.cfg).localeCompare(JSON.stringify(q.cfg)));
  for (const t of todo) {
    const last = jobs[jobs.length - 1], id = JSON.stringify(t.cfg);
    if (R.many && last && last.id === id && last.lines.length < R.many && last.letters + t.v.text.length <= R.letters) { last.lines.push(t); last.letters += t.v.text.length; }
    else jobs.push({ id, lines: [t], letters: t.v.text.length });
  }
  if (R.many && jobs.length) console.log('  ' + jobs.length + ' lần gọi, khoảng ' + Math.ceil(jobs.length / GEMINI_RPM) + ' phút');
  let done = 0;
  // younger voice, no silence before or after, the film's sample rate
  const finish = async ({ v, cfg, want, file }, raw) => {
    const cut = 'silenceremove=start_periods=1:start_threshold=-58dB:start_silence=0.06';
    const af = (cfg.pitch ? 'rubberband=pitch=' + Math.pow(2, cfg.pitch / 12).toFixed(5) + ',' : '') + cut + ',areverse,' + cut + ',areverse,aresample=' + RATE;
    await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-af', af, '-ac', '1', '-c:a', 'pcm_s16le', file]);
    fs.unlinkSync(raw);
    notes[v.key] = { of: want, voice: v.voice, text: v.text, seconds: +(readWav(file).length / RATE).toFixed(3) };
    if (++done % 10 === 0 || done === todo.length) console.log('  ' + done + ' / ' + todo.length);
  };
  const read = async lines => {
    const cfg = lines[0].cfg, raw = lines[0].file.replace(/\.wav$/, '.raw.wav');
    if (lines.length === 1) { await READERS[cfg.reader](cfg, forVoice(lines[0].v.text), raw); return finish(lines[0], raw); }
    const all = raw.replace(/\.raw\.wav$/, '.all.wav');
    await READERS[cfg.reader](cfg, lines.map(t => forVoice(t.v.text)), raw);
    await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', raw, '-ar', String(RATE), '-ac', '1', '-c:a', 'pcm_s16le', all]);
    fs.unlinkSync(raw);
    const x = readWav(all), at = cuts(x, lines.map(t => forVoice(t.v.text)));
    fs.unlinkSync(all);
    if (!at) {                                  // the pauses are not clear: read it again in two halves
      const half = Math.ceil(lines.length / 2);
      await read(lines.slice(0, half));
      return read(lines.slice(half));
    }
    for (let i = 0; i < lines.length; i++) {
      const part = lines[i].file.replace(/\.wav$/, '.raw.wav');
      writeWav(part, x.subarray(i ? at[i - 1] : 0, i < at.length ? at[i] : x.length));
      await finish(lines[i], part);
    }
  };
  let next = 0;
  const worker = async () => { while (next < jobs.length) await read(jobs[next++].lines); };
  // what has been read is kept even when a later line fails (a key missing, a daily limit reached)
  try { await Promise.all((READERS[READER].many ? [1] : [1, 2, 3, 4]).map(worker)); }
  finally { fs.writeFileSync(noteFile, JSON.stringify(notes, null, 1)); }
  // Gemini's lines are tidied once: no silence around them, no long pause inside the Vietnamese ones
  for (const k of Object.keys(notes)) {
    const file = path.join(CLIPS, k + '.wav');
    if (notes[k].tidy || !fs.existsSync(file) || !notes[k].of.includes('"reader":"gemini"')) continue;
    const x = tidy(readWav(file), notes[k].voice === 'line' ? 1 : GEMINI_PAUSE);
    writeWav(file, x);
    notes[k].seconds = +(x.length / RATE).toFixed(3);
    notes[k].tidy = true;
    delete notes[k].pause;
  }
  for (const k of Object.keys(notes)) if (!seen.has(k)) { delete notes[k]; fs.rmSync(path.join(CLIPS, k + '.wav'), { force: true }); }
  fs.writeFileSync(noteFile, JSON.stringify(notes, null, 1));
  const heard = {};
  for (const k in notes) heard[k] = notes[k].seconds;
  // --tron also takes a line that is waiting to be read again as it is
  for (const k of seen) if (heard[k] == null && fs.existsSync(path.join(CLIPS, k + '.wav'))) heard[k] = +(readWav(path.join(CLIPS, k + '.wav')).length / RATE).toFixed(3);
  // film first, voices later: the lengths are fixed once, and the voices that come later are fitted to them
  let given = heard;
  if (locked) {
    const old = fs.existsSync(LOCK_FILE) ? JSON.parse(fs.readFileSync(LOCK_FILE, 'utf8')) : {};
    const fresh = [];
    given = {};
    for (const v of built.voices) {
      if (v.mute || given[v.key] != null) continue;
      if (old[v.key] == null) fresh.push(v.key);
      given[v.key] = old[v.key] != null ? old[v.key] : heard[v.key] != null ? heard[v.key] : planned(v);
    }
    fs.writeFileSync(LOCK_FILE, JSON.stringify(given, null, 1) + '\n');
    if (LOCK) console.log('Khoá thời lượng ' + Object.keys(given).length + ' câu (' + Object.keys(given).filter(k => heard[k] != null).length + ' câu đã có giọng): ' + LOCK_FILE);
    else if (fresh.length) console.log('CHÚ Ý: ' + fresh.length + ' câu mới hoặc đã đổi lời sau khi khoá: phải quay lại phim (tools/phim/quay.js ' + tap + ').');
  }
  fs.writeFileSync(path.join(OUT, 'loi.js'), '// Made by tools/phim/long-tieng.js: the length in seconds of each spoken line of this episode.\n' +
    'var TT = globalThis.TT = globalThis.TT || {};\nTT.filmHeard = TT.filmHeard || {};\nTT.filmHeard[' + JSON.stringify(tap) + '] = ' + JSON.stringify(given) + ';\n');
  return given;
}

// ---- mixing ----------------------------------------------------------------------------------------------
function mix(heard) {
  const { TT, built } = loadFilm(heard);
  const N = Math.ceil((built.length + 0.5) * RATE);
  const out = new Float32Array(N);
  const add = (buf, t, gain) => { const a = Math.round(t * RATE); for (let i = 0; i < buf.length && a + i < N; i++) if (a + i >= 0) out[a + i] += buf[i] * gain; };

  // voices: each line brought to the same loudness; where somebody speaks, the music steps back
  const speaking = new Float32Array(Math.ceil(built.length * 100) + 200);      // 100 marks a second
  const locked = fs.existsSync(LOCK_FILE), waiting = new Set(), hurried = [];
  for (const v of built.voices) {
    if (v.mute) continue;                 // a sound in place of words: see the cat below
    const file = path.join(CLIPS, v.key + '.wav');
    if (NO_LINES || (locked && !fs.existsSync(file))) { waiting.add(v.key); continue; }      // its voice comes later
    let clip = readWav(file);
    // a voice that is longer than the place kept for it is hurried a little (the pictures are made already)
    const room = v.sound + SPARE, was = clip.length / RATE;
    if (locked && was > room + 0.02) {
      const by = Math.min(FASTEST, was / room);
      const r = spawnSync('ffmpeg', ['-v', 'error', '-i', file, '-af', 'atempo=' + by.toFixed(4), '-ar', String(RATE), '-ac', '1', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
      if (r.status) throw new Error('ffmpeg không chỉnh được tốc độ câu: ' + v.text);
      clip = new Float32Array(new Uint8Array(r.stdout.subarray(0, r.stdout.length & ~3)).buffer);
      hurried.push({ v, by: was / room, over: clip.length / RATE - room });
    }
    let sum = 0, n = 0;
    for (const s of clip) if (Math.abs(s) > 0.01) { sum += s * s; n++; }
    const loud = Math.sqrt(sum / Math.max(1, n)) || 1;
    add(clip, v.t + 0.04, Math.min(4, 0.115 * (CAST[v.voice].level || 1) / loud));
    for (let i = Math.floor((v.t - 0.15) * 100); i < (v.t + (locked ? clip.length / RATE : v.sound) + 0.25) * 100; i++) if (i >= 0 && i < speaking.length) speaking[i] = 1;
  }
  if (locked) {
    console.log(waiting.size ? 'Còn ' + waiting.size + ' câu chưa có giọng (phim vẫn có nhạc và tiếng động).' : 'Đủ giọng cho mọi câu.');
    hurried.sort((a, b) => b.by - a.by);
    if (hurried.length) console.log(hurried.length + ' câu dài hơn chỗ dành sẵn, đã đọc nhanh lên (nhiều nhất ' + FASTEST + ' lần):');
    for (const h of hurried) console.log('  ' + (h.by > FASTEST ? 'VẪN DÀI ' + h.over.toFixed(2) + ' giây' : 'nhanh ' + h.by.toFixed(2) + ' lần') + '  [' + h.v.voice + '] ' + h.v.text);
    if (hurried.some(h => h.by > FASTEST)) console.log('Câu "VẪN DÀI" lấn sang câu sau: nếu nghe không ổn thì --mo-khoa rồi quay lại phim.');
    // the spoken lines with their times: for whoever reads them later, and as Vietnamese subtitles
    const clock = t => { const ms = Math.round(t * 1000), two = n => String(n).padStart(2, '0'); return two(Math.floor(ms / 3600000)) + ':' + two(Math.floor(ms / 60000) % 60) + ':' + two(Math.floor(ms / 1000) % 60) + ',' + String(ms % 1000).padStart(3, '0'); };
    const said = built.voices.filter(v => !v.mute && v.lang === 'vi');
    fs.writeFileSync(path.join(OUT, 'loi-thoai.srt'), said.map((v, i) => (i + 1) + '\n' + clock(v.t) + ' --> ' + clock(v.t + v.sound) + '\n' + v.text + '\n').join('\n'));
  }
  let level = 0;
  for (let i = 0; i < speaking.length; i++) { level += (speaking[i] - level) * (speaking[i] > level ? 0.12 : 0.035); speaking[i] = level; }

  // A recorded sound of phim/am-thanh (see NGUON.md there), as numbers at the film's rate.
  const recorded = {};
  const sound = file => {
    if (recorded[file]) return recorded[file];
    const r = spawnSync('ffmpeg', ['-v', 'error', '-i', path.join(ROOT, 'phim', 'am-thanh', file), '-ar', String(RATE), '-ac', '1', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
    if (r.status) throw new Error('Không đọc được tệp âm thanh phim/am-thanh/' + file);
    return (recorded[file] = new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + (r.stdout.length >> 2 << 2))));
  };
  // the same sound a little higher or lower, to a loudest point of 1; at: the second of its loudest point
  const shaped = (src, rate) => {
    const n = Math.floor(src.length / rate), one = new Float32Array(n);
    let peak = 0, at = 0;
    for (let j = 0; j < n; j++) { const x = j * rate, i = Math.floor(x); one[j] = src[i] + ((src[i + 1] || 0) - src[i]) * (x - i); if (Math.abs(one[j]) > peak) { peak = Math.abs(one[j]); at = j; } }
    for (let j = 0; j < n; j++) one[j] /= peak || 1;
    return { one, at: at / RATE };
  };

  // The music: recorded pieces, one for each mood the script names with ['music', …]. A piece goes round for
  // as long as its mood lasts, comes in quickly and goes out over a second and a half; under a voice only a
  // third of it is left. 'off': silence.
  const BEDS = { calm: 'thi-tran', march: 'hanh-khuc', tense: 'dieu-tra', soft: 'chuong-ru' };
  const ALONE = 0.064, UNDER = 0.3, ROUND = 0.3;
  const bedOf = name => {
    const raw = sound('nhac/' + BEDS[name] + '.ogg');
    let peak = 0, a = 0, b = raw.length, sum = 0;
    for (const v of raw) peak = Math.max(peak, Math.abs(v));
    while (a < b && Math.abs(raw[a]) < peak * 0.02) a++;
    while (b > a && Math.abs(raw[b - 1]) < peak * 0.05) b--;
    for (let i = a; i < b; i++) sum += raw[i] * raw[i];
    return { x: raw.subarray(a, b), gain: ALONE / Math.sqrt(sum / (b - a)) };
  };
  const music = new Float32Array(N);
  const changes = built.music.filter((m, k, all) => !k || all[k - 1].name !== m.name).concat([{ t: built.length, name: 'off' }]);
  changes.forEach((m, k) => {
    if (m.name === 'off' || k + 1 >= changes.length) return;
    if (!BEDS[m.name]) throw new Error('Kịch bản gọi nhạc "' + m.name + '", nhưng chỉ có: ' + Object.keys(BEDS).join(', ') + ', off');
    const { x, gain } = bedOf(m.name), end = changes[k + 1].t, a = Math.round(m.t * RATE), n = Math.round((end - m.t) * RATE);
    const X = Math.round(ROUND * RATE), L = x.length - X;
    for (let j = 0; j < n && a + j < N; j++) {
      const i = j % L, t = j / RATE;
      // going round: the last moment of the piece lies under its first
      const v = j >= L && i < X ? x[i] * (i / X) + x[L + i] * (1 - i / X) : x[i];
      music[a + j] += v * gain * Math.min(1, t / 0.4, Math.max(0, (end - m.t - t) / 1.5));
    }
  });
  for (let i = 0; i < N; i++) out[i] += music[i] * (1 - (1 - UNDER) * speaking[Math.min(speaking.length - 1, Math.floor(i / RATE * 100))]);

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

  // footsteps: a recorded step (phim/am-thanh/buoc-chan, see NGUON.md there) each time a foot touches the
  // ground in the picture. No two alike: another recording, a little higher or lower, louder or softer, a
  // moment early or late. Each walker has their own weight; a hurried step is louder than the first and the
  // last; the room answers indoors; who walks out of the picture fades.
  let seed = 20261222;
  const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const steps = {};
  const step = name => {
    if (steps[name]) return steps[name];
    const raw = sound('buoc-chan/' + name + '.ogg');
    let peak = 0, from = 0;
    for (const v of raw) peak = Math.max(peak, Math.abs(v));
    while (from < raw.length && Math.abs(raw[from]) < peak * 0.06) from++;          // it begins when the foot lands
    return (steps[name] = Float32Array.from(raw.subarray(Math.max(0, from - 48)), v => v / peak));
  };
  const GROUND = {
    hard: { steps: ['wood01', 'wood02', 'wood03', 'stone01'], room: 1 },             // a tiled classroom, a corridor
    soft: { steps: ['wood01', 'wood02', 'wood03'], room: 0.5, dull: 0.25, gain: 0.7 }, // the library: quiet shoes
    yard: { steps: ['stone01', 'wood03', 'wood01'], room: 0, grit: 0.22 },           // outdoors: no walls, a little grit
  };
  const groundOf = room => GROUND[/playground|yard|street|park|garden|field|market/.test(room) ? 'yard' : /library/.test(room) ? 'soft' : 'hard'];
  const weightOf = who => { let h = 7; for (const ch of who) h = (h * 31 + ch.charCodeAt(0)) % 997; return 1.04 + (h % 17) / 100; };   // children: light, quick steps
  const lastStep = {};
  for (const w of built.walks) {
    const scene = built.scenes.find(sc => w.t >= sc.start - 1e-6 && w.t < sc.start + sc.length), ground = groundOf(scene.room || '');
    for (const f of TT.filmCore.footfalls(w)) {
      let name;
      do { name = ground.steps[Math.floor(rnd() * ground.steps.length)]; } while (name === lastStep[w.who] && ground.steps.length > 1);
      lastStep[w.who] = name;
      const src = step(name), rate = weightOf(w.who) * (0.95 + rnd() * 0.1) * (f.foot ? 1.02 : 0.98);
      const n = Math.floor(src.length / rate), one = new Float32Array(n + Math.round(0.06 * RATE));
      let low = 0;
      for (let j = 0; j < n; j++) {
        const at = j * rate, i = Math.floor(at), v = src[i] + ((src[i + 1] || 0) - src[i]) * (at - i);
        low += (v - low) * (ground.dull || 1);
        one[j] = low;
      }
      if (ground.room) for (let j = n + Math.round(0.041 * RATE) - 1; j >= 0; j--) {   // two walls answer
        const a = j - Math.round(0.023 * RATE), b = j - Math.round(0.041 * RATE);
        one[j] += ((a >= 0 ? one[a] : 0) * 0.26 + (b >= 0 ? one[b] : 0) * 0.15) * ground.room;
      }
      // in the picture or not, near or far
      const cam = TT.filmCore.camAt(scene, w.t - scene.start + f.t), seen = Math.abs(f.x - cam.x) < cam.w / 2 + 0.5 && Math.abs(f.y - 1 - cam.y) < cam.w * 9 / 32 + 1;
      const near = Math.max(0.75, Math.min(1.3, Math.sqrt(13 / cam.w))) * (seen ? 1 : 0.3);
      const how = (0.62 + 0.38 * f.speed) * (f.last ? 0.75 : 1) * (0.8 + rnd() * 0.4) * (w.who === 'culprit' ? 0.55 : 1);
      const t = w.t + f.t + (rnd() - 0.5) * 0.024, say = speaking[Math.max(0, Math.min(speaking.length - 1, Math.round(t * 100)))];
      add(one, t, 0.13 * (ground.gain || 1) * near * how * (1 - 0.35 * say));
      if (ground.grit) { const g = step('gravel'); add(g.subarray(0, Math.round(0.3 * RATE)).map((v, j, all) => v * (1 - j / all.length)), t + 0.01, 0.13 * ground.grit * near * how); }
    }
  }

  // What moves in the picture is heard, each time a little differently: a rush of air as the bands of a wipe
  // cross the picture (loudest as they cover it), a pop for a sign over a head and for each answer of a quiz.
  built.wipes.forEach((w, k) => { const s = shaped(sound('hieu-ung/vut-' + (k % 3 + 1) + '.ogg'), 0.5 + rnd() * 0.1); add(s.one, w.t - s.at + 0.03, 0.2); });
  // a line that is only a sound: the cat's meow, a little different each time
  const MUTE = { meow: 'hieu-ung/meo.ogg' };
  for (const v of built.voices) if (v.mute) { if (!MUTE[v.mute]) throw new Error('Không có tiếng "' + v.mute + '" cho câu của ' + v.voice); const s = shaped(sound(MUTE[v.mute]), 0.95 + rnd() * 0.12); add(s.one, v.t + 0.1, 0.42); }
  const pop = (t, gain) => { const s = shaped(sound('hieu-ung/poc.ogg'), 0.9 + rnd() * 0.25); add(s.one, t - s.at + 0.03, gain); };
  for (const e of built.emotes) pop(e.t, 0.15);
  for (const sc of built.scenes) for (const m of sc.marks) if (m.kind === 'card' && m.card && m.card.kind === 'quiz') m.card.opts.forEach((o, i) => pop(sc.start + m.start + 0.4 + i * 0.16 + 0.12, 0.1));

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
  if (DESIGN >= 0) return designVoices(process.argv.slice(DESIGN + 1).filter(w => !w.startsWith('--')));
  if (UNLOCK) { fs.rmSync(LOCK_FILE, { force: true }); console.log('Đã mở khoá: hình lại theo giọng đọc. Quay lại phim sau khi lồng tiếng.'); }
  const heard = await readLines();
  mix(heard);
})().catch(e => { console.error(e.message || e); process.exit(1); });
