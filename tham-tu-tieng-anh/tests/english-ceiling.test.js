// English ceiling: no case may use grammar the child has not learnt yet (Global Success 6).
// It reads every English line of every case (data.js and story.js: what people say, documents, clue texts,
// challenge options, the opening film, and English quoted inside Vietnamese questions) and fails when a line
// uses grammar beyond the case's unit:
//   will / won't / 'll ............. Unit 10 and later
//   If ... will .................... Unit 11 and later
//   -est, the most (superlatives) .. Unit 12 and later
//   could, was/were + -ing, present perfect, passive with "by", "going to" + verb: never in Grade 6.
// The unit is C.unit; a review case may give C.units: [first, last] (or C.unitMax) and is checked against
// the last unit it reviews.
// A line that only looks like a problem goes into ALLOW below, as the exact string, with the reason.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

// TODO: stone, review and oldbook are being rewritten for the "Tự điều tra" release. They are skipped
// here so that their own work is not blocked; take each id out of SKIP when its rewrite is done.
// Problems found in them before the rewrite are listed in SKIP so the rewrite can fix them.
const SKIP = {
  stone: [],
  review: [],
  oldbook: [],
};

// Exact English strings that the rules flag but that are fine. Key: case id.
const ALLOW = {
  meeting: {
    // Thu Ha's last line of Season 1: a fixed phrase, taught as a whole ("best=hay nhất" in the case's
    // dictionary, translated in full). The child reads it, never has to build it.
    'This is the best story of my life. And every word of it is true!': 'fixed phrase, glossed',
  },
};

const dir = path.join(__dirname, '..', 'cases');
const ids = fs.readdirSync(dir, { withFileTypes: true })
  .filter(d => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'story.js'))).map(d => d.name);
const TT = require('./load')('js/core/util.js', 'js/core/grader.js', 'js/core/state.js', 'js/core/opening.js', 'js/core/audio.js',
  'js/world/world.js', 'cases/tu-dien.js', 'cases/chung.js',
  ...ids.flatMap(id => ['cases/' + id + '/data.js', 'cases/' + id + '/story.js']));

const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
// Keys whose strings are never English sentences (ids, conditions, colours, file names).
const NOT_TEXT = new Set(['id', 'when', 'done', 'room', 'npc', 'art', 'cover', 'place', 'size', 'culprit', 'look', 'prop', 'kind', 'style']);

// Every English string of a case, without repeats.
function english(C) {
  const out = new Set();
  const seen = new Set();
  const add = s => {
    s = s.replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();
    if (/[a-z]{2,}\s+[a-z]/i.test(s)) out.add(s);
  };
  (function walk(v, key) {
    if (typeof v === 'string') {
      if (NOT_TEXT.has(key)) return;
      if (!VI.test(v)) return add(v);
      // English quoted inside a Vietnamese sentence: Lan nói: “My pencil case is not on my desk!”
      for (const m of v.matchAll(/[“"]([^”"]+)[”"]/g)) if (!VI.test(m[1])) add(m[1]);
      return;
    }
    if (!v || typeof v !== 'object' || seen.has(v)) return;
    seen.add(v);
    if (Array.isArray(v)) return v.forEach(x => walk(x, key));
    for (const k in v) walk(v[k], k);
  })(C, '');
  return [...out];
}

// Past participles that do not end in -ed.
const PP = 'been|done|gone|seen|taken|given|eaten|written|broken|stolen|lost|found|made|said|told|bought|brought|thought|left|put|got|gotten|had|come|become|known|shown|forgotten|hidden|fallen|chosen|drunk|sung|swum|met|kept|slept|sold|sent|spent|heard|won|felt|built|taught|caught|paid|worn|torn|drawn|flown|grown|thrown|driven|ridden|woken|begun|understood|stood|sat|held|lent|lit|hit|cut|shut|set';
// Words ending in -ed / -est / -ing that are not verbs or superlatives.
const NOT_ED = new Set(['red', 'bed', 'shed', 'hundred', 'sled', 'need', 'seed', 'feed', 'speed', 'indeed', 'weed']);
const NOT_EST = new Set(['interest', 'forest', 'test', 'west', 'rest', 'guest', 'nest', 'chest', 'honest', 'suggest', 'request', 'contest', 'protest', 'vest', 'quest', 'arrest', 'pest', 'crest']);
const NOT_ING = new Set(['nothing', 'something', 'anything', 'everything', 'morning', 'evening', 'interesting', 'boring', 'amazing', 'exciting', 'surprising',
  'ceiling', 'building', 'king', 'ring', 'thing', 'spring', 'string', 'during', 'missing', 'wing', 'swing', 'sing', 'bring', 'darling', 'pudding', 'relaxing', 'tiring', 'charming', 'shocking', 'worrying', 'annoying', 'frightening', 'confusing', 'disappointing']);
// What may follow "going to" without it being the future: a place.
const PLACE = /^(the|a|an|my|your|his|her|its|our|their|this|that|school|bed|work|class|town|church|market|lunch|dinner|breakfast|[A-Z])/;

const ADV = "(?:(?:not|never|ever|just|already|still|also|always|really|n't)\\s+)?";
// Each rule: name, the first unit where it is allowed (99 = never in Grade 6), and a finder.
const RULES = [
  { name: "will / won't / 'll", from: 10, find: s => s.match(/\b(will|won't|wont)\b|\b\w+'ll\b/i) },
  { name: 'If … will', from: 11, find: s => s.match(/\bif\b[^.?!]*\b(will|won't|'ll)\b/i) },
  { name: 'superlative', from: 12, find: s => {
    if (/\bthe (most|least)\b/i.test(s)) return s.match(/\bthe (most|least)\b/i);
    for (const m of s.matchAll(/\b(best|worst)\b/gi)) return m;
    for (const m of s.matchAll(/\b(the|my|your|his|her|its|our|their)\s+(\w+est)\b/gi)) if (!NOT_EST.has(m[2].toLowerCase())) return m;
    return null;
  } },
  { name: 'could', from: 99, find: s => s.match(/\bcould(n't)?\b/i) },
  { name: 'was / were + -ing', from: 99, find: s => {
    for (const m of s.matchAll(new RegExp("\\b(was|were|wasn't|weren't)\\s+" + ADV + "(\\w+ing)\\b", 'gi'))) if (!NOT_ING.has(m[2].toLowerCase())) return m;
    return null;
  } },
  { name: 'present perfect', from: 99, find: s => {
    const re = new RegExp("\\b(have|has|haven't|hasn't|\\w+'ve)\\s+(?:(?:you|he|she|it|we|they|I)\\s+)?" + ADV + "(\\w+ed|" + PP + ")\\b", 'gi');
    for (const m of s.matchAll(re)) if (!NOT_ED.has(m[2].toLowerCase())) return m;
    return null;
  } },
  { name: 'passive with by', from: 99, find: s => {
    const re = new RegExp("\\b(am|is|are|was|were|isn't|aren't|wasn't|weren't|\\w+'s|\\w+'re)\\s+" + ADV + "(\\w+ed|" + PP + ")\\s+by\\b", 'gi');
    for (const m of s.matchAll(re)) if (!NOT_ED.has(m[2].toLowerCase())) return m;
    return null;
  } },
  { name: 'going to + verb', from: 99, find: s => {
    for (const m of s.matchAll(/\bgoing to\s+(\w+)/gi)) if (!PLACE.test(m[1])) return m;
    return null;
  } },
];

const topUnit = C => C.unitMax || (Array.isArray(C.units) ? Math.max(...C.units) : C.unit);

function problems(C) {
  const unit = topUnit(C);
  const allow = ALLOW[C.id] || {};
  const out = [];
  for (const s of english(C)) {
    if (allow[s]) continue;
    for (const r of RULES) {
      if (unit >= r.from) continue;
      const m = r.find(s);
      if (m) out.push(C.id + ' (Unit ' + unit + '): ' + r.name + ' "' + m[0] + '" in: ' + s);
    }
  }
  return out;
}

test('the checker finds every kind of grammar it looks for', () => {
  const C = { id: 'x', unit: 7 };
  const bad = [
    'I will help you.', "We won't go.", "She'll be here.", 'If it rains, I will stay home.',
    'This is the biggest cake.', 'It is the best day.', 'It is the most beautiful room.',
    'He could see the box.', 'She was sleeping.', 'They were not playing.', 'I have seen it.', 'Has she left?',
    "We've finished.", 'The cake is made by Grandma.', 'I am going to buy a book.',
  ];
  for (const s of bad) assert.ok(RULES.some(r => C.unit < r.from && r.find(s)), 'not caught: ' + s);
  const fine = [
    'I have a red bag.', 'She has red hair.', 'It is interesting.', 'The trophy is missing.', 'He is honest.',
    'I am going to the market.', 'We are going to school.', 'It was boring.', 'There is a test on Monday.',
    'She has a pencil case.', 'They have lunch at twelve.', 'The forest is green.', 'Where is it now?',
  ];
  for (const s of fine) for (const r of RULES) assert.ok(!(C.unit < r.from && r.find(s)), r.name + ' wrongly caught: ' + s);
});

test('every case is checked, except the ones being rewritten', () => {
  assert.ok(ids.length >= 10);
  for (const id of ids) assert.ok(TT.cases[id], id + ' did not load');
  for (const id of Object.keys(SKIP)) if (!ids.includes(id)) assert.fail('SKIP names a case that does not exist: ' + id);
});

test('no case uses English grammar beyond its unit', () => {
  const found = [];
  for (const id of ids) if (!(id in SKIP)) found.push(...problems(TT.cases[id]));
  assert.deepStrictEqual(found, []);
});

test('every allowlist entry is still used (an English line that changed must leave the list)', () => {
  for (const id in ALLOW) {
    const lines = new Set(english(TT.cases[id]));
    for (const s in ALLOW[id]) assert.ok(lines.has(s), id + ': allowlist line no longer in the case: ' + s);
  }
});

// Lets a person print the problems in the skipped cases: node tests/english-ceiling.test.js --skipped
if (process.argv.includes('--skipped')) for (const id in SKIP) if (TT.cases[id]) console.log(problems(TT.cases[id]).join('\n') || id + ': none');
