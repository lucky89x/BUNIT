// Decides whether a typed English answer equals one of the accepted answers.
// Pure: no DOM, so Node can test it.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const CONTRACTIONS = [
    [/\bcan't\b/g, 'cannot'], [/\bwon't\b/g, 'will not'], [/\bi'm\b/g, 'i am'],
    [/\b(\w+)n't\b/g, '$1 not'], [/\b(\w+)'re\b/g, '$1 are'], [/\b(\w+)'ll\b/g, '$1 will'],
    [/\b(\w+)'ve\b/g, '$1 have'],
    [/\b(he|she|it|that|there|what|where|who|here|how)'s\b/g, '$1 is'], [/\blet's\b/g, 'let us'],
  ];
  // Every apostrophe a keyboard may type: ' ’ ‘ ` ´ ʼ ′ ＇ ‛
  const APOS = /[’‘`´ʼ′＇‛]/g;
  const NUMBERS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };

  // glue: an apostrophe left inside a word joins it ("o'clocx" stays one word) instead of splitting it.
  function normalize(s, glue) {
    let t = String(s == null ? '' : s).toLowerCase().replace(APOS, "'");
    t = t.replace(/\bo'clock\b/g, 'oclock').replace(/\b([ap])\.\s?m\.?/g, '$1m');
    for (const [re, to] of CONTRACTIONS) t = t.replace(re, to);
    t = t.replace(/\bcan not\b/g, 'cannot');
    if (glue) t = t.replace(/([a-z])'(?=[a-z])/g, '$1');
    t = t.replace(/[^a-z0-9: ]+/g, ' ');
    t = t.replace(/\b[a-z]+\b/g, w => (w in NUMBERS ? String(NUMBERS[w]) : w));
    return t.replace(/\s+/g, ' ').trim();
  }

  // "a {b|c} d" -> ["a b d", "a c d"]. An empty alternative makes the part optional.
  function expand(pattern) {
    const m = /\{([^{}]*)\}/.exec(pattern);
    if (!m) return [pattern];
    const out = [];
    for (const alt of m[1].split('|')) {
      out.push(...expand(pattern.slice(0, m.index) + alt + pattern.slice(m.index + m[0].length)));
    }
    return out;
  }

  function matches(input, accepted) {
    const got = normalize(input);
    if (!got) return false;
    return (accepted || []).some(p => expand(p).some(a => normalize(a) === got));
  }

  // A Vietnamese input method turns "book" into "bôk". Those letters never occur in English answers.
  function hasVietnameseMarks(s) {
    return /[̀-ͯÀ-ỹđĐ]/.test(String(s).normalize('NFD')) || /[đĐ]/.test(String(s));
  }

  // Word tiles put in a row: right when they spell any of the accepted sentences.
  function sameOrder(tiles, sentences) {
    const got = normalize(tiles.join(' '));
    return (sentences || []).some(s => normalize(s) === got);
  }

  // Edit distance between two strings or two lists of words.
  function distance(a, b) {
    let row = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      row = next;
    }
    return row[b.length];
  }
  // Is `part` what is left of `whole` after taking some words out? Returns the index of the first gap, or -1.
  function gapIn(part, whole) {
    let i = 0, gap = -1;
    for (let j = 0; j < whole.length; j++) {
      if (i < part.length && part[i] === whole[j]) i++;
      else if (gap < 0) gap = j;
    }
    return i === part.length ? gap : -1;
  }

  // Short forms written without the apostrophe, and what they stand for.
  const SHORT = { isnt: 'is not', arent: 'are not', dont: 'do not', doesnt: 'does not', didnt: 'did not', wasnt: 'was not', werent: 'were not', cant: 'cannot', wont: 'will not', havent: 'have not', hasnt: 'has not', im: 'i am', youre: 'you are', theyre: 'they are', lets: 'let us', thats: 'that is', whats: 'what is', theres: 'there is' };
  const withApostrophe = w => (w === 'im' ? "I'm" : /nt$/.test(w) ? w.slice(0, -1) + "'t" : /re$/.test(w) ? w.slice(0, -2) + "'re" : w.slice(0, -1) + "'s");
  // Only a missing apostrophe: the player is told where, and the try does not count as wrong.
  const missedApostrophe = word => ({ kind: 'apostrophe', soft: true, hint: 'Gần đúng rồi! Bạn viết thiếu dấu nháy (’)' + (word ? ' trong từ “' + word + '”' : '') + '. Thêm dấu nháy rồi bấm Kiểm tra lại, lần này không tính là sai.' });

  // A sentence that matches no accepted answer: says in Vietnamese what kind of mistake it is, compared
  // with the closest accepted answer, without giving that answer away. -> {kind, hint}
  function diagnose(input, accepted) {
    const raw = (accepted || []).flatMap(expand);
    const bare = s => normalize(String(s).replace(APOS, "'").replace(/'/g, ''));
    const lost = raw.find(a => bare(a) === bare(input));
    if (lost) {
      const typed = bare(input).split(' ');
      const word = lost.replace(APOS, "'").split(/\s+/).map(w => w.replace(/[.,?!]/g, '')).find(w => w.includes("'") && typed.includes(w.replace(/'/g, '').toLowerCase()));
      return missedApostrophe(word);
    }
    // A short form typed without its apostrophe (isnt, dont) where the answer has the long form (is not).
    const words = String(input).toLowerCase().replace(APOS, "'").split(/\s+/);
    const short = words.map(w => w.replace(/[^a-z']/g, '')).find(w => SHORT[w]);
    if (short && raw.some(a => normalize(a) === normalize(words.map(w => (SHORT[w.replace(/[^a-z']/g, '')] ? SHORT[w.replace(/[^a-z']/g, '')] : w)).join(' '))))
      return missedApostrophe(withApostrophe(short));
    const got = normalize(input, true).split(' ').filter(Boolean);
    let want = [], best = Infinity;
    for (const a of raw) { const w = normalize(a, true).split(' '), d = distance(got, w); if (d < best) { best = d; want = w; } }
    // The word as the player typed it, when the typed words line up one to one with the compared ones.
    const typed = String(input).trim().split(/\s+/).map(w => w.replace(/^[“"(]+|[.,?!”")]+$/g, ''));
    const shown = i => (typed.length === got.length ? typed[i] : got[i]);
    if (got.length === want.length && got.slice().sort().join(' ') === want.slice().sort().join(' ')) {
      return { kind: 'order', hint: 'Các từ đã đủ và đúng, nhưng thứ tự chưa đúng. Hãy xếp lại.' };
    }
    if (got.length === want.length) {
      const off = got.map((w, i) => i).filter(i => got[i] !== want[i]);
      if (off.length === 1 && distance(got[off[0]], want[off[0]]) <= 2 && want[off[0]].length >= 3) {
        return { kind: 'spelling', hint: 'Gần đúng rồi! Hãy xem lại từ thứ ' + (off[0] + 1) + ' trong câu của bạn: “' + shown(off[0]) + '”.' };
      }
    }
    const gap = got.length < want.length && want.length - got.length <= 2 ? gapIn(got, want) : -1;
    if (gap >= 0) {
      const n = want.length - got.length;
      return { kind: 'missing', hint: 'Câu của bạn còn thiếu ' + n + ' từ ' + (gap === 0 ? 'ở đầu câu.' : 'sau từ “' + shown(gap - 1) + '”.') };
    }
    const extra = got.length > want.length && got.length - want.length <= 2 ? gapIn(want, got) : -1;
    if (extra >= 0) return { kind: 'extra', hint: 'Câu của bạn thừa từ “' + shown(extra) + '”' + (got.length - want.length > 1 ? ' (và một từ nữa).' : '.') };
    const first = raw.length ? raw[0].split(/\s+/).slice(0, 2).join(' ') : '';
    return { kind: 'far', hint: 'Câu này chưa đúng với ý cần viết. Gợi ý: câu bắt đầu bằng “' + first + ' …”.' };
  }

  // For each answer choice, the words it does not share with all the others (to underline them), so the
  // player sees at once where the choices differ: was / were / is. Nothing is marked when the choices
  // share nothing, differ only in order, or are mostly different.
  function diffWords(texts) {
    const none = texts.map(() => new Set());
    const words = texts.map(t => String(t).toLowerCase().replace(/’/g, "'").match(/[a-z]+(?:'[a-z]+)*/g) || []);
    if (words.length < 2 || words.some(w => w.length < 2)) return none;
    const common = new Set(words[0].filter(w => words.every(list => list.includes(w))));
    if (!common.size) return none;
    const out = words.map(list => new Set(list.filter(w => !common.has(w))));
    if (out.every(d => !d.size) || words.some((list, i) => out[i].size > list.length * 0.6)) return none;
    return out;
  }

  TT.grader = { normalize, expand, matches, sameOrder, diagnose, hasVietnameseMarks, diffWords };
})();
