// Close-up portraits for conversations, drawn as SVG from the same "look" used for the walking figures.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};

(function () {
  const A = TT.art;

  // A cat's face, for a cat that takes part in a story (look.animal === 'cat').
  function catPortrait(look, mood) {
    const o = '#5a3214', fur = look.fur || '#e8973a', dark = A.shade(fur, -0.22), lite = '#fff7ea';
    const eyes = mood === 'happy'
      ? '<path d="M62 98 Q74 86 86 98 M114 98 Q126 86 138 98" stroke="#2a1c14" stroke-width="5" fill="none" stroke-linecap="round"/>'
      : [74, 126].map(cx => `<ellipse cx="${cx}" cy="96" rx="13" ry="${mood === 'surprised' ? 16 : 13}" fill="#bfe08a" stroke="${o}" stroke-width="3"/><ellipse cx="${cx}" cy="96" rx="${mood === 'surprised' ? 7 : 4}" ry="11" fill="#1e120c"/><circle cx="${cx - 4}" cy="90" r="3" fill="#fff"/>`).join('');
    const mouth = mood === 'sad' || mood === 'worried' ? 'M88 132 Q100 124 112 132' : 'M86 124 Q93 134 100 124 Q107 134 114 124';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <path d="M30 204 Q30 150 70 144 L130 144 Q170 150 170 204 Z" fill="${fur}" stroke="${o}" stroke-width="3"/><path d="M78 204 Q80 164 100 160 Q120 164 122 204 Z" fill="${lite}"/>
      <path d="M42 70 L48 14 L88 46 Z M158 70 L152 14 L112 46 Z" fill="${fur}" stroke="${o}" stroke-width="3" stroke-linejoin="round"/><path d="M52 52 L55 30 L72 44 Z M148 52 L145 30 L128 44 Z" fill="#f4b6b0"/>
      <ellipse cx="100" cy="98" rx="62" ry="54" fill="${fur}" stroke="${o}" stroke-width="3"/>
      <path d="M100 46 L100 66 M84 48 L88 64 M116 48 L112 64" stroke="${dark}" stroke-width="5" stroke-linecap="round"/><path d="M42 92 L56 96 M42 106 L56 106 M158 92 L144 96 M158 106 L144 106" stroke="${dark}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="100" cy="122" rx="30" ry="22" fill="${lite}"/>${eyes}
      <path d="M92 110 L108 110 L100 120 Z" fill="#e8716a" stroke="${o}" stroke-width="2" stroke-linejoin="round"/><path d="${mouth}" stroke="${o}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M72 118 L34 110 M72 124 L34 128 M128 118 L166 110 M128 124 L166 128" stroke="rgba(90,50,20,.55)" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }

  // A dog's face (look.animal === 'dog'): soft ears, a long light snout, a red collar.
  function dogPortrait(look, mood) {
    const o = '#5a3214', fur = look.fur || '#e0b040', dark = A.shade(fur, -0.25), lite = '#fbf0d6', collar = look.collar || '#d6362b';
    const eyes = mood === 'happy'
      ? '<path d="M64 92 Q76 80 88 92 M112 92 Q124 80 136 92" stroke="#2a1c14" stroke-width="5" fill="none" stroke-linecap="round"/>'
      : [76, 124].map(cx => `<ellipse cx="${cx}" cy="90" rx="10" ry="${mood === 'surprised' ? 13 : 10}" fill="#5a3a1c" stroke="${o}" stroke-width="3"/><circle cx="${cx - 3}" cy="86" r="3" fill="#fff"/>`).join('');
    const down = mood === 'sad' || mood === 'worried';
    const ears = down
      ? `<path d="M46 70 Q20 100 40 140 Q58 128 62 84 Z M154 70 Q180 100 160 140 Q142 128 138 84 Z" fill="${dark}" stroke="${o}" stroke-width="3"/>`
      : `<path d="M50 74 L40 22 L84 50 Z M150 74 L160 22 L116 50 Z" fill="${dark}" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>`;
    const mouth = down ? 'M88 146 Q100 138 112 146' : 'M84 138 Q100 152 116 138';
    const tongue = mood === 'happy' ? '<path d="M94 144 Q100 166 106 144 Z" fill="#e8716a" stroke="#5a3214" stroke-width="2"/>' : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <path d="M30 204 Q30 156 70 150 L130 150 Q170 156 170 204 Z" fill="${fur}" stroke="${o}" stroke-width="3"/><path d="M80 204 Q82 170 100 166 Q118 170 120 204 Z" fill="${lite}"/>
      <rect x="62" y="152" width="76" height="12" rx="6" fill="${collar}" stroke="${o}" stroke-width="2"/>
      ${ears}
      <ellipse cx="100" cy="96" rx="58" ry="56" fill="${fur}" stroke="${o}" stroke-width="3"/>
      <ellipse cx="100" cy="128" rx="34" ry="26" fill="${lite}" stroke="${o}" stroke-width="2"/>${eyes}
      <ellipse cx="100" cy="116" rx="12" ry="9" fill="#2a1c14"/><circle cx="96" cy="113" r="3" fill="#fff" opacity=".7"/>
      <path d="${mouth}" stroke="${o}" stroke-width="3" fill="none" stroke-linecap="round"/>${tongue}
    </svg>`;
  }

  // mood: neutral | happy | worried | surprised | sad
  A.portrait = function (look, mood) {
    if (look.animal === 'cat') return catPortrait(look, mood);
    if (look.animal === 'dog') return dogPortrait(look, mood);
    const o = '#3a2518', hair = look.hair, skin = look.skin;
    const hairL = A.shade(hair, 0.28), hairD = A.shade(hair, -0.25), skinD = A.shade(skin, -0.14), shirtD = A.shade(look.shirt, -0.16), shirtL = A.shade(look.shirt, 0.16);
    const p = [];
    const add = s => p.push(s);
    const lineOf = (d, col, w) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

    // ---- hair behind the head ----
    if (look.style === 'long') add(`<path d="M44 84 Q34 168 58 184 L142 184 Q166 168 156 84 Z" fill="${hairD}" stroke="${o}" stroke-width="3"/>`);
    if (look.style === 'bob') add(`<path d="M44 84 Q36 142 58 150 L142 150 Q164 142 156 84 Z" fill="${hairD}" stroke="${o}" stroke-width="3"/>`);
    if (look.style === 'pony') add(`<path d="M144 62 Q186 70 178 132 Q172 164 156 152 Q166 112 140 92 Z" fill="${hair}" stroke="${o}" stroke-width="3"/>${lineOf('M160 84 Q172 104 166 136', hairL, 3)}<circle cx="147" cy="70" r="7" fill="#f47fa4" stroke="${o}" stroke-width="2"/>`);
    if (look.style === 'pigtails') add(`<path d="M56 66 Q26 80 30 120 Q34 140 46 132 Q40 106 56 92 Z" fill="${hair}" stroke="${o}" stroke-width="3"/><path d="M144 66 Q174 80 170 120 Q166 140 154 132 Q160 106 144 92 Z" fill="${hair}" stroke="${o}" stroke-width="3"/><circle cx="40" cy="86" r="7" fill="#f2c230" stroke="${o}" stroke-width="2"/>`);
    if (look.style === 'bun') add(`<circle cx="100" cy="27" r="21" fill="${hair}" stroke="${o}" stroke-width="3"/>${lineOf('M88 18 Q100 10 112 18', hairL, 3)}`);

    // ---- shoulders ----
    if (look.backpack) add(`<path d="M28 204 Q26 150 60 142 L140 142 Q174 150 172 204 Z" fill="${look.backpack}" stroke="${o}" stroke-width="3"/>`);
    add(`<path d="M32 204 Q32 156 72 148 L128 148 Q168 156 168 204 Z" fill="${look.shirt}" stroke="${o}" stroke-width="3"/>`);
    add(`<path d="M34 204 Q34 164 56 154 Q46 176 50 204 Z" fill="${shirtD}"/><path d="M166 204 Q166 164 144 154 Q154 176 150 204 Z" fill="${shirtD}"/>`);
    add(`<path d="M76 149 L100 174 L124 149 L116 147 L100 160 L84 147 Z" fill="${shirtL}" stroke="${o}" stroke-width="2" stroke-linejoin="round"/>`);
    if (look.apron) add(`<path d="M68 204 L73 166 L127 166 L132 204 Z" fill="${look.apron}" stroke="${o}" stroke-width="2"/><circle cx="88" cy="186" r="4" fill="#e8716a"/><circle cx="112" cy="192" r="3.5" fill="#5aa0e0"/>${lineOf('M73 166 L82 150', look.apron, 5)}${lineOf('M127 166 L118 150', look.apron, 5)}`);
    if (look.backpack) add(`<rect x="54" y="150" width="11" height="54" rx="4" fill="${look.backpack}" stroke="${o}" stroke-width="2"/><rect x="135" y="150" width="11" height="54" rx="4" fill="${look.backpack}" stroke="${o}" stroke-width="2"/>`);
    if (look.detective) {
      add(lineOf('M62 152 L138 204', '#6a4a2a', 9) + lineOf('M62 152 L138 204', '#8a6238', 5));
      add(`<path d="M150 190 L160 203" stroke="#6a4a2a" stroke-width="7" stroke-linecap="round"/><circle cx="141" cy="179" r="13" fill="rgba(200,235,255,.75)" stroke="#e8c860" stroke-width="5"/><circle cx="141" cy="179" r="15.5" fill="none" stroke="${o}" stroke-width="1.5"/>${lineOf('M134 174 Q138 169 144 170', '#fff', 3)}`);
    }

    // ---- neck, ears, head ----
    add(`<path d="M86 128 L86 150 Q100 162 114 150 L114 128 Z" fill="${skin}" stroke="${o}" stroke-width="2.5"/><path d="M87 138 Q100 150 113 138 L113 130 L87 130 Z" fill="${skinD}"/>`);
    add(`<ellipse cx="50" cy="98" rx="9" ry="12" fill="${skin}" stroke="${o}" stroke-width="2.5"/><ellipse cx="150" cy="98" rx="9" ry="12" fill="${skin}" stroke="${o}" stroke-width="2.5"/>${lineOf('M47 94 Q52 98 48 104', skinD, 2.5)}${lineOf('M153 94 Q148 98 152 104', skinD, 2.5)}`);
    add(`<path d="M50 90 Q50 38 100 38 Q150 38 150 90 Q150 128 122 140 Q100 148 78 140 Q50 128 50 90 Z" fill="${skin}" stroke="${o}" stroke-width="3"/>`);
    add(`<path d="M54 108 Q62 132 82 138 Q100 144 118 138 Q138 132 146 108 Q136 126 118 131 Q100 135 82 131 Q64 126 54 108 Z" fill="${skinD}" opacity=".7"/>`);

    // ---- hair on top ----
    const fringe = {
      short: 'M50 88 Q44 34 100 32 Q156 34 150 88 Q146 66 132 58 Q112 66 84 60 Q64 62 50 88 Z',
      spiky: 'M50 88 Q46 40 100 38 Q154 40 150 88 Q144 68 134 62 L126 74 L116 58 L106 74 L94 58 L84 74 L72 60 Q58 66 50 88 Z',
      long: 'M48 96 Q40 32 100 30 Q160 32 152 96 Q150 70 128 58 Q112 52 100 56 Q84 52 70 60 Q52 72 48 96 Z',
      bob: 'M48 96 Q40 32 100 30 Q160 32 152 96 Q150 74 142 66 L58 66 Q50 74 48 96 Z',
      pony: 'M50 88 Q44 34 100 32 Q156 34 150 88 Q146 64 126 58 Q100 72 72 60 Q56 66 50 88 Z',
      pigtails: 'M50 88 Q44 34 100 32 Q156 34 150 88 Q146 64 126 58 Q100 72 72 60 Q56 66 50 88 Z',
      bun: 'M50 86 Q46 34 100 32 Q154 34 150 86 Q144 60 100 56 Q56 60 50 86 Z',
      cap: 'M50 96 Q46 60 60 58 L64 84 Q56 86 50 96 Z M150 96 Q154 60 140 58 L136 84 Q144 86 150 96 Z',
    }[look.style] || 'M50 88 Q44 34 100 32 Q156 34 150 88 Q146 66 132 58 Q112 66 84 60 Q64 62 50 88 Z';
    add(`<path d="${fringe}" fill="${hair}" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>`);
    if (look.style === 'spiky') add(`<path d="M52 60 L56 24 L72 44 L82 10 L98 38 L112 8 L122 40 L138 18 L146 60 Q100 30 52 60 Z" fill="${hair}" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>`);
    if (look.style === 'bob') add(lineOf('M70 66 L70 54 M86 66 L86 50 M114 66 L114 50 M130 66 L130 54', hairD, 2.5));
    if (look.style === 'long') add(lineOf('M100 56 Q100 44 104 34', hairD, 2.5));
    if (look.style !== 'cap' && !look.hat) add(lineOf('M68 50 Q88 38 116 42', hairL, 5) + lineOf('M124 44 Q132 46 138 52', hairL, 4));
    if (look.headband) add(`<path d="M51 70 Q100 48 149 70 L150 82 Q100 60 50 82 Z" fill="${look.headband}" stroke="${o}" stroke-width="2.5" stroke-linejoin="round"/>`);

    // ---- hat ----
    if (look.hat) {
      const dark = A.shade(look.hat, -0.2), lite = A.shade(look.hat, 0.16);
      if (look.detective) {                                 // soft cap in panels with a button and a short peak
        add(`<path d="M46 74 Q42 18 100 18 Q158 18 154 74 Q100 56 46 74 Z" fill="${look.hat}" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>`);
        add(lineOf('M100 20 L100 60 M74 24 Q68 44 66 66 M126 24 Q132 44 134 66', dark, 2.5) + lineOf('M60 40 Q70 28 84 24', lite, 4));
        add(`<path d="M40 76 Q100 50 160 76 Q164 88 156 90 Q100 66 44 90 Q36 88 40 76 Z" fill="${dark}" stroke="${o}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="18" r="6" fill="${dark}" stroke="${o}" stroke-width="2.5"/>`);
      } else {                                              // uniform cap: crown, band, badge, shiny peak
        add(`<path d="M44 66 Q36 22 100 20 Q164 22 156 66 Z" fill="${look.hat}" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>${lineOf('M58 36 Q76 26 96 26', lite, 4)}`);
        add(`<path d="M46 62 Q100 50 154 62 L154 76 Q100 62 46 76 Z" fill="${dark}" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>`);
        add(`<path d="M40 76 Q100 58 160 76 Q166 90 154 90 Q100 72 46 90 Q34 90 40 76 Z" fill="#1c2438" stroke="${o}" stroke-width="3" stroke-linejoin="round"/>${lineOf('M58 80 Q100 68 142 80', 'rgba(255,255,255,.25)', 3)}`);
        add(`<circle cx="100" cy="46" r="13" fill="#ffd24a" stroke="#8a6410" stroke-width="2.5"/><path d="M100 37 L103 43.5 L110 44.5 L105 49.5 L106.5 56.5 L100 53 L93.500 56.5 L95 49.5 L90 44.5 L97 43.500 Z" fill="#fff3c4" stroke="#8a6410" stroke-width="1.5" stroke-linejoin="round"/>`);
      }
    }

    // ---- face ----
    add(`<ellipse cx="68" cy="116" rx="10" ry="6.5" fill="rgba(240,110,100,.32)"/><ellipse cx="132" cy="116" rx="10" ry="6.5" fill="rgba(240,110,100,.32)"/>`);
    const by = look.hat ? 4 : 0;                            // brows sit lower under a hat so the peak does not hide them
    const brow = { neutral: ['M64 80 Q75 76 86 79', 'M114 79 Q125 76 136 80'], happy: ['M64 80 Q75 73 86 79', 'M114 79 Q125 73 136 80'],
      worried: ['M64 84 Q74 78 86 75', 'M114 75 Q126 78 136 84'], sad: ['M64 85 Q74 79 86 76', 'M114 76 Q126 79 136 85'], surprised: ['M64 74 Q75 67 86 73', 'M114 73 Q125 67 136 74'] }[mood] || [];
    for (const d of brow) add(`<g transform="translate(0 ${by})">${lineOf(d, look.style === 'cap' ? '#6d6f76' : hairD, 4.5)}</g>`);
    if (mood === 'happy') add(lineOf('M65 100 Q76 86 87 100', '#2a1c14', 4.5) + lineOf('M113 100 Q124 86 135 100', '#2a1c14', 4.5));
    else {
      const big = mood === 'surprised', ry = big ? 13 : 11.5, rx = big ? 10 : 9, ir = big ? 5.5 : 7.5;
      const dy = mood === 'sad' || mood === 'worried' ? 2.5 : 0;
      for (const cx of [76, 124]) {
        add(`<ellipse cx="${cx}" cy="98" rx="${rx}" ry="${ry}" fill="#fff" stroke="${o}" stroke-width="2.5"/>`);
        add(`<circle cx="${cx}" cy="${99 + dy}" r="${ir}" fill="#5a3520"/><circle cx="${cx}" cy="${99 + dy}" r="${ir - 3}" fill="#1e120c"/><circle cx="${cx - 2.5}" cy="${95.5 + dy}" r="2.6" fill="#fff"/><circle cx="${cx + 2.5}" cy="${102 + dy}" r="1.3" fill="rgba(255,255,255,.8)"/>`);
        add(lineOf(`M${cx - rx} 93 Q${cx} ${82 - (big ? 3 : 0)} ${cx + rx} 93`, o, 3.5));
      }
    }
    add(lineOf('M97 112 Q100 115 103 112', skinD, 2.5));
    if (look.moustache) add(`<path d="M76 121 Q88 112 100 118 Q112 112 124 121 Q112 130 100 123 Q88 130 76 121 Z" fill="${hair}" stroke="${o}" stroke-width="2" stroke-linejoin="round"/>`);
    const my = look.moustache ? 6 : 0;
    const mouth = { neutral: 'M89 126 Q100 134 111 126', worried: 'M90 131 Q100 125 110 131', sad: 'M88 133 Q100 123 112 133' }[mood];
    if (mood === 'surprised') add(`<ellipse cx="100" cy="${129 + my}" rx="6.5" ry="8.5" fill="#7a3a34" stroke="${o}" stroke-width="2.5"/>`);
    else if (mood === 'happy') add(`<path d="M84 ${122 + my} Q100 ${146 + my} 116 ${122 + my} Z" fill="#8a3a36" stroke="${o}" stroke-width="2.5" stroke-linejoin="round"/><path d="M88 ${124 + my} L112 ${124 + my} Q100 ${131 + my} 88 ${124 + my} Z" fill="#fff"/><path d="M92 ${135 + my} Q100 ${131 + my} 108 ${135 + my} Q100 ${142 + my} 92 ${135 + my} Z" fill="#f08a8a"/>`);
    else add(`<g transform="translate(0 ${my})">${lineOf(mouth, '#7a3a34', 4)}</g>`);
    if (mood === 'worried') add(`<path d="M158 52 Q166 68 158 73 Q150 68 158 52 Z" fill="#9fd0ea" stroke="#5a9ac0" stroke-width="2"/>`);
    if (look.glasses) add(`<rect x="58" y="84" width="36" height="30" rx="11" fill="rgba(210,235,255,.28)" stroke="#23272e" stroke-width="4"/><rect x="106" y="84" width="36" height="30" rx="11" fill="rgba(210,235,255,.28)" stroke="#23272e" stroke-width="4"/>${lineOf('M94 96 Q100 92 106 96', '#23272e', 4)}${lineOf('M65 91 L73 89', 'rgba(255,255,255,.9)', 3)}${lineOf('M113 91 L121 89', 'rgba(255,255,255,.9)', 3)}`);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${p.join('')}</svg>`;
  };

  // Guesses how a line is said from its punctuation and a few words.
  A.moodOf = function (en) {
    const t = String(en).toLowerCase();
    if (/sorry|scared|oh no/.test(t)) return 'sad';
    if (/^(er|oh)\b|…|\bme\?|why\?|ok, ok|^meow\?/.test(t)) return 'worried';
    if (/\?!|missing!|empty!|is here!/.test(t)) return 'surprised';
    if (/well done|good work|great|thank|wow|champions|good luck|found it/.test(t)) return 'happy';
    return 'neutral';
  };

  // Each case registers the pictures of its clues here: TT.art.clues[id] = '<svg…>'
  A.clues = A.clues || {};
  A.clue = id => A.clues[id] || '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120"><rect x="30" y="20" width="100" height="80" rx="8" fill="#ddd" stroke="#888" stroke-width="3"/><text x="80" y="70" font-size="40" text-anchor="middle" fill="#888">?</text></svg>';
})();
