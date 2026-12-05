// Close-up portraits for conversations, drawn as SVG from the same "look" used for the walking figures.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};

(function () {
  const A = TT.art;

  // mood: neutral | happy | worried | surprised | sad
  A.portrait = function (look, mood) {
    const o = '#3a2518', hair = look.hair, skin = look.skin;
    const p = [];
    const add = s => p.push(s);
    // hair behind the head
    if (look.style === 'long') add(`<path d="M46 86 Q40 170 62 178 L138 178 Q160 170 154 86 Z" fill="${hair}"/>`);
    if (look.style === 'bob') add(`<path d="M46 86 Q42 140 60 146 L140 146 Q158 140 154 86 Z" fill="${hair}"/>`);
    if (look.style === 'pony') add(`<path d="M146 70 Q182 80 172 140 Q166 160 156 150 Q164 110 142 96 Z" fill="${hair}" stroke="${o}" stroke-width="2"/>`);
    if (look.style === 'bun') add(`<circle cx="100" cy="30" r="20" fill="${hair}" stroke="${o}" stroke-width="2"/>`);
    // shoulders
    if (look.backpack) add(`<path d="M30 200 Q28 150 60 142 L140 142 Q172 150 170 200 Z" fill="${look.backpack}"/>`);
    add(`<path d="M34 200 Q34 156 72 148 L128 148 Q166 156 166 200 Z" fill="${look.shirt}" stroke="${o}" stroke-width="3"/>`);
    if (look.apron) add(`<path d="M70 200 L74 160 L126 160 L130 200 Z" fill="${look.apron}" stroke="rgba(0,0,0,.3)" stroke-width="2"/>`);
    if (look.backpack) add(`<rect x="58" y="150" width="10" height="50" rx="4" fill="${look.backpack}"/><rect x="132" y="150" width="10" height="50" rx="4" fill="${look.backpack}"/>`);
    if (look.detective) add(`<circle cx="132" cy="178" r="9" fill="none" stroke="#f5e7b0" stroke-width="4"/><path d="M138 185 L146 195" stroke="#f5e7b0" stroke-width="5" stroke-linecap="round"/>`);
    // neck, ears, head
    add(`<rect x="88" y="126" width="24" height="30" rx="8" fill="${skin}" stroke="${o}" stroke-width="2"/>`);
    add(`<ellipse cx="51" cy="94" rx="8" ry="11" fill="${skin}" stroke="${o}" stroke-width="2"/><ellipse cx="149" cy="94" rx="8" ry="11" fill="${skin}" stroke="${o}" stroke-width="2"/>`);
    add(`<ellipse cx="100" cy="90" rx="48" ry="52" fill="${skin}" stroke="${o}" stroke-width="3"/>`);
    // hair on top
    add(`<path d="M52 84 Q48 36 100 34 Q152 36 148 84 Q138 58 104 60 Q70 56 52 84 Z" fill="${hair}"/>`);
    if (look.style === 'spiky') add(`<path d="M58 52 L64 22 L76 46 L86 14 L98 42 L110 12 L120 44 L134 22 L140 54 Z" fill="${hair}"/>`);
    if (look.headband) add(`<path d="M53 66 Q100 44 147 66 L147 76 Q100 54 53 76 Z" fill="${look.headband}" stroke="rgba(0,0,0,.2)"/>`);
    if (look.hat) {
      const dark = A.shade(look.hat, -0.12);
      add(`<path d="M50 70 Q48 24 100 24 Q152 24 150 70 Z" fill="${look.hat}" stroke="${o}" stroke-width="3"/>`);
      add(`<path d="M44 68 Q100 52 156 68 L160 80 Q100 62 40 80 Z" fill="${dark}" stroke="${o}" stroke-width="3"/>`);
    }
    // cheeks
    add(`<circle cx="70" cy="112" r="8" fill="rgba(240,120,110,.3)"/><circle cx="130" cy="112" r="8" fill="rgba(240,120,110,.3)"/>`);
    // brows, eyes, mouth by mood
    const brow = { neutral: ['M66 76 L86 74', 'M114 74 L134 76'], happy: ['M66 74 Q76 68 86 74', 'M114 74 Q124 68 134 74'],
      worried: ['M66 78 L86 70', 'M114 70 L134 78'], sad: ['M66 78 L86 70', 'M114 70 L134 78'], surprised: ['M66 68 Q76 62 86 68', 'M114 68 Q124 62 134 68'] }[mood] || [];
    for (const d of brow) add(`<path d="${d}" stroke="${look.style === 'cap' ? '#666' : '#3a2518'}" stroke-width="4" stroke-linecap="round" fill="none"/>`);
    if (mood === 'happy') add(`<path d="M68 94 Q76 84 84 94" stroke="#2a1c14" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M116 94 Q124 84 132 94" stroke="#2a1c14" stroke-width="4" fill="none" stroke-linecap="round"/>`);
    else {
      const r = mood === 'surprised' ? 9 : 7;
      add(`<ellipse cx="76" cy="92" rx="${r - 1}" ry="${r}" fill="#fff" stroke="${o}" stroke-width="2"/><ellipse cx="124" cy="92" rx="${r - 1}" ry="${r}" fill="#fff" stroke="${o}" stroke-width="2"/>`);
      const dy = mood === 'sad' || mood === 'worried' ? 2 : 0;
      add(`<circle cx="77" cy="${93 + dy}" r="4" fill="#2a1c14"/><circle cx="125" cy="${93 + dy}" r="4" fill="#2a1c14"/>`);
    }
    if (look.moustache) add(`<path d="M80 116 Q100 106 120 116 Q110 124 100 118 Q90 124 80 116 Z" fill="${hair}"/>`);
    const mouth = { neutral: 'M88 124 Q100 132 112 124', happy: 'M84 120 Q100 142 116 120 Z', worried: 'M90 128 Q100 122 110 128', sad: 'M88 130 Q100 120 112 130' }[mood];
    if (mood === 'surprised') add(`<ellipse cx="100" cy="128" rx="7" ry="9" fill="#7a3a34" stroke="${o}" stroke-width="2"/>`);
    else if (mood === 'happy') add(`<path d="${mouth}" fill="#fff" stroke="#7a3a34" stroke-width="3" stroke-linejoin="round"/>`);
    else add(`<path d="${mouth}" stroke="#7a3a34" stroke-width="4" fill="none" stroke-linecap="round"/>`);
    if (mood === 'worried') add(`<path d="M150 60 Q156 72 150 76 Q144 72 150 60 Z" fill="#9fd0ea" stroke="#5a9ac0" stroke-width="1.5"/>`);
    if (look.glasses) add(`<rect x="60" y="80" width="32" height="26" rx="9" fill="rgba(255,255,255,.25)" stroke="#222" stroke-width="4"/><rect x="108" y="80" width="32" height="26" rx="9" fill="rgba(255,255,255,.25)" stroke="#222" stroke-width="4"/><path d="M92 92 L108 92" stroke="#222" stroke-width="4"/>`);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${p.join('')}</svg>`;
  };

  // Guesses how a line is said from its punctuation and a few words.
  A.moodOf = function (en) {
    const t = String(en).toLowerCase();
    if (/sorry|scared|oh no/.test(t)) return 'sad';
    if (/^(er|oh)\b|…|\bme\?|why\?|ok, ok/.test(t)) return 'worried';
    if (/\?!|missing!|empty!|is here!/.test(t)) return 'surprised';
    if (/well done|good work|great|thank|wow|champions|good luck|found it/.test(t)) return 'happy';
    return 'neutral';
  };

  // Each case registers the pictures of its clues here: TT.art.clues[id] = '<svg…>'
  A.clues = A.clues || {};
  A.clue = id => A.clues[id] || '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120"><rect x="30" y="20" width="100" height="80" rx="8" fill="#ddd" stroke="#888" stroke-width="3"/><text x="80" y="70" font-size="40" text-anchor="middle" fill="#888">?</text></svg>';
})();
