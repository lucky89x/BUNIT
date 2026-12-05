// Decides whether a typed English answer equals one of the accepted answers.
// Pure: no DOM, so Node can test it.
var TT = globalThis.TT = globalThis.TT || {};

(function () {
  const CONTRACTIONS = [
    [/\bcan't\b/g, 'cannot'], [/\bwon't\b/g, 'will not'], [/\bi'm\b/g, 'i am'],
    [/\b(\w+)n't\b/g, '$1 not'], [/\b(\w+)'re\b/g, '$1 are'], [/\b(\w+)'ll\b/g, '$1 will'],
    [/\b(\w+)'ve\b/g, '$1 have'],
    [/\b(he|she|it|that|there|what|where|who)'s\b/g, '$1 is'],
  ];
  const NUMBERS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };

  function normalize(s) {
    let t = String(s == null ? '' : s).toLowerCase().replace(/[’‘`´]/g, "'");
    t = t.replace(/\bo'clock\b/g, 'oclock').replace(/\b([ap])\.\s?m\.?/g, '$1m');
    for (const [re, to] of CONTRACTIONS) t = t.replace(re, to);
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

  TT.grader = { normalize, expand, matches, sameOrder, hasVietnameseMarks };
})();
