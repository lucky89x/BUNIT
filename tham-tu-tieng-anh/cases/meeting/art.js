// Case "The Meeting at the Town Hall" — the pictures of its clues (notebook, map, newspaper, challenges), the
// furniture of its six rooms and their own looks: the detective's room with the investigation board, Bach Dang
// Street after the morning rain, Mr. Thanh's old bookshop, the town hall lobby, the records room and the meeting room.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const A = TT.art, D = A.draw;
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  const txt = (x, y, s, size, fill, extra) => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${fill}" font-family="Arial" ${extra || ''}>${s}</text>`;
  const ltxt = (x, y, s, size, fill, extra) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-family="Arial" ${extra || ''}>${s}</text>`;
  const B = 'font-weight="700"';
  const INK = '#2f5fb0';

  // ---- small pieces of the clue pictures -------------------------------------------------------------
  // The crane letter A: two strokes and a small dot in the middle, no line. (x, y) is the foot of the letter.
  const aDot = (x, y, s, col) => `<path d="M${x - s * 0.45} ${y} L${x} ${y - s} L${x + s * 0.45} ${y}" stroke="${col}" stroke-width="${s * 0.14}" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x}" cy="${y - s * 0.38}" r="${s * 0.1}" fill="${col}"/>`;
  // Everybody else's A: two strokes and a line across.
  const aLine = (x, y, s, col) => `<path d="M${x - s * 0.45} ${y} L${x} ${y - s} L${x + s * 0.45} ${y} M${x - s * 0.24} ${y - s * 0.4} L${x + s * 0.24} ${y - s * 0.4}" stroke="${col}" stroke-width="${s * 0.14}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  // A word in capitals, letter by letter, every A drawn by hand: with a dot (the crane writer) or with a line.
  const word = (x, y, str, size, col, dot) => [...str].map((ch, i) => {
    const cx = x + i * size * 0.72;
    if (ch === 'A') return (dot ? aDot : aLine)(cx, y, size * 0.72, col);
    return ch === ' ' ? '' : `<text x="${cx}" y="${y}" font-size="${size}" text-anchor="middle" fill="${col}" font-weight="700" font-family="Arial">${ch}</text>`;
  }).join('');
  // A folded paper crane; paper colour p; one short word on its wing.
  const crane = (x, y, k, word, p) => {
    const f = p || '#fff', g = p ? '#e6dcc2' : '#e6eaf0';
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <path d="M-30 8 L-4 -30 L8 4 Z" fill="${f}" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M-8 6 L26 -26 L22 8 Z" fill="${g}" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M-30 8 L22 8 L-4 22 Z" fill="${g}" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M22 8 L42 -16 L34 10 Z M42 -16 L52 -10 L42 -9 Z" fill="${f}" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M-30 8 L-50 -8 L-26 0 Z" fill="${g}" stroke="#8a8f98" stroke-width="1.5" stroke-linejoin="round"/>
      ${word ? `<text x="-8" y="0" font-size="${word.length > 5 ? 6 : 8}" text-anchor="middle" fill="${INK}" font-weight="700" font-family="Arial" transform="rotate(-52 -8 0)">${word}</text>` : ''}</g>`;
  };
  const pin = (x, y) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#d63a2f" stroke="#7a1a12" stroke-width="1"/><circle cx="${x - 1}" cy="${y - 1}" r="1" fill="#ffb0a8"/>`;
  // A copy pinned on the board: cork behind, a red pin at the top.
  const pinned = inner => `<rect width="160" height="120" fill="#c89a62"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 37) % 160}" cy="${(i * 53) % 120}" r="1.2" fill="#a87a44"/>`).join('')}${inner}`;
  const print = (x, y, w, n, gap, col) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${w - (i * 13) % 22}" height="2.2" rx="1" fill="${col || '#9a958a'}"/>`).join('');
  // A plain person seen in a photo: head, hair, body in a colour.
  const kid = (x, y, shirt, hair) => `<rect x="${x - 6}" y="${y}" width="12" height="16" rx="4" fill="${shirt}"/><circle cx="${x}" cy="${y - 5}" r="5.5" fill="#f0c8a0"/><path d="M${x - 6} ${y - 6} Q${x} ${y - 14} ${x + 6} ${y - 6}" fill="${hair || '#2a1d16'}"/>`;

  Object.assign(TT.art.clues, {
    // The seventh crane: cream and a bit bigger, on the wet stone step; TODAY · 4 P.M. · TOWN HALL with dotted As.
    mt_crane7: svg(`<rect width="160" height="120" fill="#8a8f86"/>
      <rect x="0" y="70" width="160" height="50" fill="#a9ada4"/><path d="M0 70 H160" stroke="#6f736b" stroke-width="2"/>
      <ellipse cx="40" cy="96" rx="22" ry="5" fill="rgba(140,170,200,.45)"/><ellipse cx="128" cy="104" rx="18" ry="4" fill="rgba(140,170,200,.4)"/>
      ${crane(78, 62, 1.25, '', '#f3e6c4')}
      <g transform="rotate(-10 80 30)"><rect x="34" y="14" width="92" height="30" rx="3" fill="#fbf4e0" stroke="#c9b88a"/>
      ${word(43, 27, 'TODAY · 4 P.M.', 8, INK, true)}${word(55, 39, 'TOWN HALL', 8, INK, true)}</g>
      ${txt(80, 114, 'thick cream paper', 7, '#2a2a2a', B)}`),
    // A copy of Khang's card, as in "review" and "stone", pinned on the board.
    mt_card: svg(pinned(`<g transform="rotate(-4 80 60)"><rect x="22" y="28" width="116" height="64" rx="3" fill="#fff" stroke="#9a958a" stroke-width="1.2"/>
      <rect x="30" y="38" width="16" height="16" fill="#1f3f6a"/>${txt(38, 50, 'Q', 11, '#fff', B)}
      ${ltxt(52, 46, 'QUACH PHAT', 9, '#1f3f6a', B)}${ltxt(52, 56, 'COMPANY', 8, '#1f3f6a', B)}
      <path d="M30 64 H130" stroke="#c9c4b8"/>${txt(80, 76, 'Khang', 10, '#2a2a2a', B)}${txt(80, 86, 'Assistant', 7.5, '#555')}</g>${pin(80, 30)}
      ${txt(80, 112, 'COPY', 8, '#fff', B)}`)),
    // A copy of Luc's words on lined paper.
    mt_luc: svg(pinned(`<g transform="rotate(3 80 60)"><rect x="24" y="12" width="112" height="96" fill="#fdfbf2" stroke="#9a958a"/>
      ${Array.from({ length: 8 }, (_, i) => `<path d="M28 ${30 + i * 10} H132" stroke="#b8d0e8" stroke-width="0.8"/>`).join('')}<path d="M36 14 V106" stroke="#e8a0a0"/>
      ${ltxt(40, 27, 'Luc:', 8, '#2a2a2a', B)}${ltxt(40, 38, '“Khang pays me money.', 7, '#2a3a6a', 'font-style="italic"')}
      ${ltxt(40, 48, 'He says: make trouble', 7, '#2a3a6a', 'font-style="italic"')}${ltxt(40, 58, 'for the shops that', 7, '#2a3a6a', 'font-style="italic"')}
      ${ltxt(40, 68, 'don’t want to go.”', 7, '#2a3a6a', 'font-style="italic"')}</g>${pin(80, 14)}`)),
    // A copy of the real TV schedule: the football line struck out and stamped OFF.
    mt_schedule: svg(pinned(`<rect x="18" y="10" width="124" height="100" rx="2" fill="#fffdf6" stroke="#9a958a"/>
      ${txt(80, 22, 'FRIDAY EVENING ON TV', 7.5, '#2a2a2a', B)}<path d="M24 26 H136" stroke="#2a2a2a"/>
      ${[['7:00', 'Kids TV', 'Robot Max'], ['7:30', 'Channel 1', 'Happy Kitchen'], ['8:00', 'Xu Dong TV', 'Xu Dong Tonight'], ['8:00', 'Sport TV', 'Football'], ['8:00', 'Sport TV', 'Swimming'], ['8:30', 'Sport TV', 'Sport news']].map((r, i) => {
        const y = 37 + i * 12;
        return ltxt(24, y, r[0], 6, '#2a2a2a', B) + ltxt(44, y, r[1], 6, '#555') + ltxt(84, y, r[2], 6.3, '#1f3f6a', B);
      }).join('')}
      <path d="M82 71 H126" stroke="#d63a2f" stroke-width="1.8"/>
      <g transform="rotate(-12 104 74)"><rect x="84" y="64" width="44" height="14" rx="2" fill="none" stroke="#d63a2f" stroke-width="2"/>${txt(106, 74.5, 'OFF', 9, '#d63a2f', B)}</g>${pin(80, 12)}`)),
    // Seven cranes in a row (the last one cream), a magnifying glass on the A: a dot in the middle, no line.
    mt_cranes: svg(`<rect width="160" height="120" fill="#e9e2d0"/>
      ${['SAVE', 'THE', 'OLD', 'SHOPS', 'ON', 'BACH', 'TODAY'].map((w, i) => crane(14 + i * 22, 44 + (i % 2) * 14, 0.36, '', i === 6 ? '#f3e6c4' : '')).join('')}
      ${['SAVE', 'THE', 'OLD', 'SHOPS', 'ON', 'BACH…', 'TODAY…'].map((w, i) => txt(12 + i * 22, 70 + (i % 2) * 14, w, 5, INK, B)).join('')}
      <circle cx="112" cy="94" r="20" fill="#fff" stroke="#5a4a2a" stroke-width="4"/>
      ${aDot(112, 104, 22, INK)}<path d="M126 108 L146 118" stroke="#5a4a2a" stroke-width="6" stroke-linecap="round"/>
      ${ltxt(14, 104, 'A: a dot,', 8, '#2a2a2a', B)}${ltxt(14, 114, 'not a line', 8, '#2a2a2a', B)}`),
    // Tuan's chalk board next to a crane wing: his A has a line, the crane A has a dot.
    mt_menu_art: svg(`<rect width="160" height="120" fill="#d7d2c4"/>
      <rect x="6" y="10" width="70" height="92" rx="3" fill="#2f3a34" stroke="#7a5a36" stroke-width="4"/>
      ${word(17, 28, 'HANH’S', 9, '#8fc4ff')}${word(14, 44, 'CAKES 5,000', 7, '#8fc4ff')}${word(14, 60, 'BREAD 3,000', 7, '#8fc4ff')}
      <circle cx="41" cy="84" r="13" fill="#2f3a34" stroke="#f2c94c" stroke-width="2"/>${aLine(41, 91, 14, '#8fc4ff')}
      ${txt(41, 114, 'Tuan: a line', 7.5, '#2a2a2a', B)}
      ${crane(120, 52, 0.7, '', '')}
      <circle cx="120" cy="84" r="13" fill="#fff" stroke="#f2c94c" stroke-width="2"/>${aDot(120, 91, 14, INK)}
      ${txt(120, 114, 'crane: a dot', 7.5, '#2a2a2a', B)}`),
    // Grandma Hanh's helpers' book: Tuan, Saturday, 7:00 – 6:00, All day!
    mt_worklist: svg(`<rect width="160" height="120" fill="#b87a4a"/>
      <rect x="12" y="8" width="136" height="104" rx="2" fill="#fbf6e6" stroke="#8a7a5a"/>
      ${txt(80, 20, 'HANH’S BAKERY — HELPERS’ BOOK', 6.8, '#5a2a12', B)}
      ${Array.from({ length: 5 }, (_, i) => `<path d="M16 ${28 + i * 16} H144" stroke="#d8cfb8"/>`).join('')}<path d="M58 26 V100 M90 26 V100" stroke="#d8cfb8"/>
      ${ltxt(18, 39, 'Sunday', 6.5, '#2a4a8a', 'font-style="italic"')}${ltxt(62, 39, 'Tuan', 6.5, '#2a4a8a', 'font-style="italic"')}${ltxt(94, 39, '7:00 – 12:00', 6.5, '#2a4a8a', 'font-style="italic"')}
      <rect x="16" y="45" width="128" height="14" fill="rgba(242,201,76,.45)"/>
      ${ltxt(18, 55, 'Saturday', 6.5, '#2a4a8a', 'font-style="italic" font-weight="700"')}${ltxt(62, 55, 'Tuan', 6.5, '#2a4a8a', 'font-style="italic" font-weight="700"')}${ltxt(94, 55, '7:00 – 6:00', 6.5, '#2a4a8a', 'font-style="italic" font-weight="700"')}
      ${ltxt(62, 71, 'All day!', 8, '#c0392b', 'font-style="italic" font-weight="700"')}
      ${ltxt(18, 87, 'Monday', 6.5, '#2a4a8a', 'font-style="italic"')}${ltxt(62, 87, 'closed', 6.5, '#2a4a8a', 'font-style="italic"')}`),
    // Thu Ha's visitor card from the hospital, on a blue cord: IN 9:00, OUT 12:40.
    mt_pass: svg(`<rect width="160" height="120" fill="#cfe0e8"/>
      <path d="M60 0 L74 22 M100 0 L86 22" stroke="#2f7fc0" stroke-width="5"/>
      <rect x="30" y="20" width="100" height="92" rx="6" fill="#fff" stroke="#6f8a9a" stroke-width="1.5"/>
      <rect x="30" y="20" width="100" height="20" rx="6" fill="#2f9a8a"/><rect x="74" y="16" width="12" height="8" rx="2" fill="#9aa0a8"/>
      ${txt(80, 34, 'CITY HOSPITAL', 8, '#fff', B)}<path d="M40 30 h6 M43 27 v6" stroke="#fff" stroke-width="2"/>
      ${txt(80, 50, 'VISITOR CARD', 7, '#2a2a2a', B)}${txt(80, 61, 'Thu Ha', 9, '#1f3f6a', B)}${txt(80, 70, 'Bach Dang Street News', 5.5, '#555')}
      <rect x="38" y="76" width="38" height="28" rx="3" fill="#eaf4ea" stroke="#5a9a5a"/>${txt(57, 86, 'IN', 7, '#2a6a2a', B)}${txt(57, 99, '9:00', 9, '#2a2a2a', B)}
      <rect x="84" y="76" width="38" height="28" rx="3" fill="#fbeaea" stroke="#c05a5a"/>${txt(103, 86, 'OUT', 7, '#a03a3a', B)}${txt(103, 99, '12:40', 9, '#2a2a2a', B)}`),
    // Nam's robot team photo: four children and a small dancing robot, ROBOT CLUB · 9:50 a.m.
    mt_robot: svg(`<rect width="160" height="120" fill="#fff"/><rect x="6" y="6" width="148" height="100" fill="#cfe4f2"/>
      <rect x="6" y="70" width="148" height="36" fill="#9ab8c8"/>
      ${kid(26, 52, '#e86a4a')}${kid(48, 50, '#4a9a5a')}${kid(112, 50, '#f2c94c')}${kid(134, 52, '#7a6ab8')}
      <rect x="68" y="48" width="24" height="22" rx="3" fill="#c9ccd2" stroke="#5a6066" stroke-width="1.5"/><rect x="72" y="36" width="16" height="12" rx="2" fill="#c9ccd2" stroke="#5a6066" stroke-width="1.5"/>
      <circle cx="77" cy="42" r="2" fill="#2f7fc0"/><circle cx="83" cy="42" r="2" fill="#2f7fc0"/><path d="M80 36 V30" stroke="#5a6066" stroke-width="1.5"/><circle cx="80" cy="29" r="2" fill="#d63a2f"/>
      <path d="M68 54 L60 46 M92 54 L100 46 M74 70 L72 80 M86 70 L90 80" stroke="#5a6066" stroke-width="3" stroke-linecap="round"/>
      <rect x="6" y="92" width="80" height="14" fill="rgba(0,0,0,.55)"/>${ltxt(10, 102, 'ROBOT CLUB · 9:50 a.m.', 6.5, '#ffd27a', B)}
      ${txt(80, 116, 'Nam’s photo', 7, '#555', B)}`),
    // The 4:47 photo: the trophy room, gold cups; in the corner a girl with long hair, teal shirt, folding a white
    // crane, face down; next to her a pink bag with a white paper star. THU 4:47 PM in the corner.
    mt_photo447: svg(`<rect width="160" height="120" fill="#fff"/><rect x="6" y="6" width="148" height="100" fill="#d9cdb0"/>
      <rect x="6" y="80" width="148" height="26" fill="#a88a5a"/>
      <rect x="12" y="20" width="70" height="56" fill="#7a5a36"/><path d="M12 40 H82 M12 58 H82" stroke="#5a3e22" stroke-width="3"/>
      ${[20, 38, 56, 70].map((x, i) => `<path d="M${x} ${36 - (i % 2) * 2} h10 l-2 -10 h-6 z" fill="#e8c040" stroke="#9a7a1a"/>`).join('')}
      ${[24, 44, 64].map(x => `<rect x="${x}" y="46" width="8" height="10" fill="#e8c040" stroke="#9a7a1a"/>`).join('')}
      <path d="M108 56 Q104 92 112 96 L134 96 Q140 90 136 56 Z" fill="#7ec8c0"/>
      <path d="M106 40 Q104 74 110 84 L114 60 Z M138 40 Q142 74 134 84 L130 60 Z" fill="#2a1d16"/>
      <circle cx="122" cy="46" r="10" fill="#2a1d16"/><path d="M114 48 Q122 58 130 48" fill="#e8bd94"/>
      ${crane(122, 74, 0.22, '', '')}
      <path d="M120 72 L114 78 M124 72 L130 78" stroke="#e8bd94" stroke-width="3" stroke-linecap="round"/>
      <rect x="88" y="68" width="18" height="24" rx="4" fill="#e86aa0" stroke="#a03a6a"/><path d="M92 68 Q97 60 102 68" stroke="#a03a6a" fill="none" stroke-width="1.5"/>
      <path d="M97 72 l1.8 4 4.2 .4 -3.2 2.8 1 4.2 -3.8 -2.2 -3.8 2.2 1 -4.2 -3.2 -2.8 4.2 -.4 z" fill="#fff" stroke="#bbb" stroke-width=".5"/>
      <rect x="104" y="94" width="50" height="12" fill="rgba(0,0,0,.5)"/>${ltxt(107, 103, 'THU 4:47 PM', 7, '#ffb04a', B)}`),
    // The last piece of White Crane paper held up to the window: a tiny crane mark shows in its corner.
    mt_paper: svg(`<rect width="160" height="120" fill="#6a8aa8"/>
      <rect x="20" y="8" width="120" height="104" fill="#dfeefa"/><path d="M80 8 V112 M20 60 H140" stroke="#5a4a2a" stroke-width="4"/>
      <rect x="36" y="20" width="86" height="80" fill="rgba(255,255,255,.93)" stroke="#c9ccd2" transform="rotate(-6 79 60)"/>
      <path d="M44 34 q4 -4 8 0 t8 0" fill="none" stroke="rgba(0,0,0,0)"/>
      <g opacity=".35">${crane(104, 86, 0.18, '', '')}</g>
      <circle cx="104" cy="84" r="12" fill="none" stroke="#f2c94c" stroke-width="2" stroke-dasharray="3 2"/>
      <path d="M20 112 L36 96 L52 112 Z M110 112 L124 98 L140 112 Z" fill="#e8b88a"/>
      ${txt(78, 52, 'WHITE CRANE', 9, '#9aa0a8', B)}`),
    // The order book: NAM 6A in black (A with a line), THU HA in blue (A with a line), and the new line in blue:
    // WHITE CRANE PAPER · 2 PACKS · PLEASE! — every A with a dot, two of them circled.
    mt_order: svg(`<rect width="160" height="120" fill="#8a6a46"/>
      <rect x="10" y="8" width="140" height="104" rx="2" fill="#fbf7ea" stroke="#7a6a4a"/>
      ${txt(80, 19, 'ORDER BOOK', 8, '#5a3a1a', B)}${Array.from({ length: 4 }, (_, i) => `<path d="M14 ${26 + i * 24} H146" stroke="#d8cfb8"/>`).join('')}
      ${ltxt(16, 40, 'ROBOT WORLD MAG…', 6.5, '#1a1a1a', B)}${word(108, 40, 'NAM 6A', 7, '#1a1a1a')}
      ${ltxt(16, 64, '5 BLUE PENS', 6.5, INK, B)}${word(108, 64, 'THU HA', 7, INK)}
      ${word(18, 88, 'WHITE CRANE PAPER', 7.5, INK, true)}${word(18, 104, '2 PACKS · PLEASE!', 7.5, INK, true)}
      <circle cx="${18 + 8 * 5.4}" cy="85" r="6.5" fill="none" stroke="#f2a03a" stroke-width="1.5"/><circle cx="${18 + 13 * 5.4}" cy="101" r="6.5" fill="none" stroke="#f2a03a" stroke-width="1.5"/>`),
    // Inside the seventh crane: cream letter paper opened flat, fold lines, QUACH PHAT COMPANY, the note to Khang.
    mt_inside: svg(`<rect width="160" height="120" fill="#5a6a5a"/>
      <rect x="16" y="6" width="128" height="108" fill="#f6ecd0" stroke="#c9b88a"/>
      <path d="M16 6 L144 114 M144 6 L16 114 M80 6 V114 M16 60 H144" stroke="rgba(150,130,90,.35)" stroke-width="1"/>
      <rect x="24" y="12" width="14" height="14" fill="#1f3f6a"/><path d="M27 24 V17 h3 v7 M32 24 V15 h3 v9" stroke="#fff" stroke-width="1.2" fill="none"/>
      ${ltxt(42, 23, 'QUACH PHAT COMPANY', 7.5, '#1f3f6a', B)}<path d="M24 30 H136" stroke="#1f3f6a"/>
      ${ltxt(24, 44, 'To: Khang', 7, '#2a2a2a', 'font-style="italic"')}${ltxt(24, 56, 'Please talk to the old shops', 6.5, '#2a2a2a', 'font-style="italic"')}
      ${ltxt(24, 66, 'again. Be polite!', 6.5, '#2a2a2a', 'font-style="italic"')}${ltxt(24, 78, 'Don’t make any trouble.', 6.5, '#c0392b', 'font-style="italic" font-weight="700"')}
      ${ltxt(24, 90, 'Saturday, 4 p.m.', 6.5, '#2a2a2a', 'font-style="italic"')}${ltxt(116, 104, '— Q.', 9, '#2a2a2a', 'font-style="italic" font-weight="700"')}`),
    // The town hall visitor book: ordinary names, and in blue capitals QUACH TUONG VY (6B) with the dotted A.
    mt_visitors: svg(`<rect width="160" height="120" fill="#7a2a2a"/>
      <rect x="8" y="8" width="144" height="104" rx="2" fill="#fbf8ee" stroke="#9a8a6a"/>
      ${txt(80, 19, 'VISITOR BOOK · SATURDAY', 7, '#5a2a12', B)}${Array.from({ length: 5 }, (_, i) => `<path d="M12 ${24 + i * 17} H148" stroke="#e0d8c4"/>`).join('')}
      ${ltxt(14, 36, '1:00', 6, '#555')}${ltxt(36, 36, 'Long', 7, '#333', 'font-style="italic"')}
      ${ltxt(14, 53, '1:30', 6, '#555')}${ltxt(36, 53, 'Thu Ha', 7, '#333', 'font-style="italic"')}
      ${ltxt(14, 70, '2:10', 6, '#555')}${ltxt(36, 70, 'Quach, Quach Phat Co.', 7, '#333', 'font-style="italic"')}
      <rect x="12" y="76" width="136" height="16" fill="rgba(242,201,76,.35)"/>
      ${ltxt(14, 87, '2:10', 6, '#555')}${word(40, 88, 'QUACH TUONG VY (6B)', 7.5, INK, true)}
      <circle cx="${42 + 2 * 5.4}" cy="85" r="6.5" fill="none" stroke="#f2a03a" stroke-width="1.5"/>
      ${ltxt(14, 104, '2:20', 6, '#555')}${ltxt(36, 104, 'Hanh and Tuan, Hanh’s Bakery', 7, '#333', 'font-style="italic"')}`),
    // Quach Phat's plan, page 4: every answer NO in red, the last column "Khang, our assistant".
    mt_plan: svg(`<rect width="160" height="120" fill="#2f5f9a"/>
      <rect x="10" y="8" width="140" height="104" fill="#fff" stroke="#1f3f6a"/>
      ${txt(80, 18, 'QUACH PHAT — PLAN · PAGE 4', 6.5, '#1f3f6a', B)}<path d="M14 22 H146" stroke="#1f3f6a"/>
      ${ltxt(14, 30, 'Shop', 5.5, '#555', B)}${ltxt(66, 30, 'Answer', 5.5, '#555', B)}${ltxt(96, 30, 'Who visits?', 5.5, '#555', B)}
      ${['Tu’s Kitchen', 'Mrs. Nam’s stall', 'Sao Mai Cinema', 'Hanh’s Bakery', 'Thanh’s Bookshop', 'Kim’s Tea'].map((s, i) => {
        const y = 42 + i * 12;
        return ltxt(14, y, s, 5.8, '#2a2a2a') + ltxt(70, y, 'NO', 6.5, '#d63a2f', B) + ltxt(96, y, 'Khang, our assistant', 5.2, '#1f3f6a', 'font-style="italic"') + `<path d="M14 ${y + 3} H146" stroke="#e6e6e6"/>`;
      }).join('')}
      <rect x="93" y="34" width="54" height="74" fill="none" stroke="#f2a03a" stroke-width="1.5" rx="2"/>`),
    // The police photo of Khang's things: the big black helmet with a red star, yellow cards, envelopes 100,000.
    mt_helmet: svg(`<rect width="160" height="120" fill="#5a5f66"/><rect x="6" y="6" width="148" height="108" fill="#8f949a"/>
      <path d="M22 76 Q22 30 60 30 Q96 30 96 76 Z" fill="#1d1f22" stroke="#000" stroke-width="1.5"/><path d="M30 62 Q60 50 92 62 L92 74 L30 74 Z" fill="#3a4a5a"/>
      <path d="M56 40 l3 6.5 7 .6 -5.3 4.6 1.6 6.9 -6.3 -3.7 -6.3 3.7 1.6 -6.9 -5.3 -4.6 7 -.6 z" fill="#d63a2f"/>
      <path d="M40 40 Q50 34 60 34" stroke="rgba(255,255,255,.4)" stroke-width="2" fill="none"/>
      ${[0, 1, 2].map(i => `<rect x="${104 + i * 4}" y="${26 + i * 4}" width="36" height="24" rx="2" fill="#f2d24a" stroke="#a08a1a"/>`).join('')}
      ${[0, 1, 2].map(i => `<g transform="rotate(${-8 + i * 8} ${120} ${86})"><rect x="${100 + i * 6}" y="${74 + i * 4}" width="40" height="22" fill="#f4efe0" stroke="#9a958a"/><path d="M${100 + i * 6} ${74 + i * 4} L${120 + i * 6} ${86 + i * 4} L${140 + i * 6} ${74 + i * 4}" stroke="#9a958a" fill="none"/>${txt(120 + i * 6, 93 + i * 4, '100,000', 6, '#2a2a2a', B)}</g>`).join('')}
      <rect x="14" y="90" width="44" height="16" fill="#1f3f6a"/>${txt(36, 101, 'POLICE', 8, '#fff', B)}`),
  });

  // ---- furniture of its own -----------------------------------------------------------------------
  const block = (c, x, y, w, h, z, col, r) => {
    const edge = D.shade(col, -0.36);
    D.shadow(c, x + w / 2, y + h - 1, w / 2 + 5, 8);
    D.rr(c, x, y - z + h * 0.5, w, h * 0.5 + z, r || 4, D.grad(c, y + h - z, y + h, [D.shade(col, -0.15), D.shade(col, -0.3)]), edge, 1.5);
    D.rr(c, x, y - z, w, h, r || 4, D.grad(c, y - z, y - z + h, [D.shade(col, 0.07), col, D.shade(col, -0.05)]), edge, 1.5);
    D.line(c, [x + 4, y - z + 2.5, x + w - 4, y - z + 2.5], 'rgba(255,255,255,.4)', 2);
  };
  const rngOf = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  // A small crane drawn on the canvas; (x, y) its bottom; p its paper colour.
  const tinyCrane = (c, x, y, k, p) => {
    const s = k || 1, f = p || '#fff';
    D.poly(c, [x - 9 * s, y, x - 2 * s, y - 10 * s, x + 2 * s, y - s], f, '#8a8f98', 1);
    D.poly(c, [x - 3 * s, y - s, x + 7 * s, y - 9 * s, x + 6 * s, y], D.shade(f, -0.06), '#8a8f98', 1);
    D.poly(c, [x + 6 * s, y, x + 12 * s, y - 7 * s, x + 10 * s, y + s], f, '#8a8f98', 1);
    D.poly(c, [x - 9 * s, y, x - 14 * s, y - 4 * s, x - 8 * s, y - 2 * s], D.shade(f, -0.06), '#8a8f98', 1);
  };
  const paperNote = (c, x, y, w, h, col, rot) => {
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(rot || 0);
    D.rr(c, -w / 2, -h / 2, w, h, 1, col || '#fffdf4', 'rgba(0,0,0,.35)', 1);
    c.restore();
  };
  const redPin = (c, x, y) => { D.circle(c, x, y, 3.2, '#d63a2f', '#7a1a12', 1); D.circle(c, x - 1, y - 1, 1, '#ffb0a8'); };

  A.addProps({
    // The big cork investigation board across the top wall: photos, papers and red strings (flat).
    meeting_board(c, x, y, w, h) {
      D.rr(c, x - 4, y - 4, w + 8, h + 4, 4, '#7a5432', '#4a3018', 2);
      D.rr(c, x + 2, y + 2, w - 4, h - 8, 2, D.grad(c, y, y + h, ['#d0a46a', '#b88a52']));
      const r = rngOf(17);
      for (let i = 0; i < 160; i++) D.circle(c, x + 4 + r() * (w - 8), y + 4 + r() * (h - 12), 0.9 + r(), 'rgba(120,80,40,.35)');
      // three case photos along the top: the restaurant, the Tet market, the cinema
      const photo = (px, col, label) => { D.rr(c, px - 18, y + 6, 36, 22, 1, '#fff', '#888', 1); D.rr(c, px - 15, y + 8, 30, 15, 1, col); D.text(c, label, px, y + 26, 5, '#333', 'center', true); redPin(c, px, y + 6); };
      photo(x + 0.18 * w, '#c4703a', 'KITCHEN'); photo(x + 0.40 * w, '#d64040', 'TET'); photo(x + 0.62 * w, '#6a3a8a', 'CINEMA');
      // Khang's photo at the far left, a question mark at the far right
      D.rr(c, x + 10, y + 10, 22, 28, 1, '#fff', '#888', 1); D.circle(c, x + 21, y + 20, 5, '#e4b48a'); D.rr(c, x + 14, y + 26, 14, 9, 3, '#2b2f3a'); D.rr(c, x + 15, y + 13, 12, 4, 2, '#16171b'); redPin(c, x + 21, y + 10);
      D.text(c, '?', x + w - 22, y + 30, 22, '#c0392b', 'center', true);
      // red strings from Khang to the three photos and on to the crane box
      c.strokeStyle = '#d02a2a'; c.lineWidth = 1.5;
      for (const k of [0.18, 0.40, 0.62]) { c.beginPath(); c.moveTo(x + 21, y + 10); c.quadraticCurveTo(x + k * w / 2, y + h * 0.75, x + k * w, y + 6); c.stroke(); }
      c.beginPath(); c.moveTo(x + 0.62 * w, y + 6); c.quadraticCurveTo(x + 0.75 * w, y + h * 0.7, x + w - 22, y + 14); c.stroke();
    },
    // Khang's business card pinned under the restaurant photo (flat, a thing).
    meeting_pin_card(c, x, y, w, h) {
      paperNote(c, x + w / 2 - 22, y + h / 2 - 8, 44, 26, '#fff', -0.06);
      D.rr(c, x + w / 2 - 18, y + h / 2 - 4, 7, 7, 0, '#1f3f6a');
      D.text(c, 'QUACH PHAT', x + w / 2 + 4, y + h / 2 - 1, 5.5, '#1f3f6a', 'center', true);
      D.text(c, 'Khang', x + w / 2, y + h / 2 + 9, 6.5, '#2a2a2a', 'center', true);
      redPin(c, x + w / 2, y + h / 2 - 8);
    },
    // A lined page with Luc's words under the Tet market photo (flat, a thing).
    meeting_pin_luc(c, x, y, w, h) {
      paperNote(c, x + w / 2 - 18, y + h / 2 - 14, 36, 34, '#fdfbf2', 0.05);
      for (let i = 0; i < 5; i++) D.line(c, [x + w / 2 - 13, y + h / 2 - 6 + i * 5, x + w / 2 + 13 - (i % 2) * 6, y + h / 2 - 6 + i * 5], '#5a6aa0', 1);
      redPin(c, x + w / 2, y + h / 2 - 14);
    },
    // The TV schedule with the football line struck out in red, under the cinema photo (flat, a thing).
    meeting_pin_tv(c, x, y, w, h) {
      paperNote(c, x + w / 2 - 19, y + h / 2 - 14, 38, 34, '#fffdf6', -0.04);
      D.text(c, 'TV', x + w / 2, y + h / 2 - 5, 6, '#2a2a2a', 'center', true);
      for (let i = 0; i < 4; i++) D.line(c, [x + w / 2 - 14, y + h / 2 + i * 5, x + w / 2 + 14, y + h / 2 + i * 5], '#9a958a', 1.2);
      D.line(c, [x + w / 2 - 15, y + h / 2 + 10, x + w / 2 + 15, y + h / 2 + 10], '#d63a2f', 2);
      redPin(c, x + w / 2, y + h / 2 - 14);
    },
    // The clear crane box on the investigation board, empty (flat, part of the room: the cranes are a thing).
    meeting_cranebox(c, x, y, w, h) {
      D.rr(c, x + 8, y + 4, w - 16, 26, 3, 'rgba(230,245,255,.55)', '#7a8a9a', 1.5);
      D.line(c, [x + 10, y + 7, x + w - 10, y + 7], 'rgba(255,255,255,.7)', 2);
    },
    // The six white cranes in a row inside that box (flat, a thing; gone once the detective takes them).
    meeting_pin_cranes(c, x, y, w, h) {
      for (let i = 0; i < 6; i++) tinyCrane(c, x + 22 + i * (w - 40) / 5, y + 24, 0.8);
    },
    // Phong's four photos pinned just under the crane box (flat, a thing; they come with Phong).
    meeting_pin_photos(c, x, y, w, h) {
      for (let i = 0; i < 4; i++) { const px = x + 22 + i * (w - 44) / 3; D.rr(c, px - 9, y - 9, 18, 20, 1, '#fff', '#888', 1); D.circle(c, px, y - 1, 4, '#e8bd94'); D.rr(c, px - 6, y + 4, 12, 6, 2, ['#3a6a8a', '#d7a84a', '#3f7fd6', '#7ec8c0'][i]); redPin(c, px, y - 9); }
    },
    // The stone step under the detective's door (flat, part of the street).
    meeting_step(c, x, y, w, h) {
      D.rr(c, x + 2, y + 2, w - 4, h - 4, 3, D.grad(c, y, y + h, ['#b9b4a8', '#9a958a']), '#6b6658', 1.5);
      D.line(c, [x + 6, y + 6, x + w - 6, y + 6], 'rgba(255,255,255,.35)', 2);
    },
    // The cream paper crane lying on that step (flat, a thing; gone once the detective picks it up).
    meeting_stepcrane(c, x, y, w, h) {
      D.ell(c, x + w / 2 + 2, y + h - 8, 14, 3, 'rgba(0,0,0,.2)');
      tinyCrane(c, x + w / 2 + 2, y + h - 9, 1.5, '#f3e6c4');
    },
    // The little cream crane the figure carries in the opening film.
    meeting_crane(c, x, y, w, h) { tinyCrane(c, x + w / 2, y + h, 1.3, '#f3e6c4'); },
    // Tuan's chalk A-board: HANH'S BAKERY · CAKES 5,000 · BREAD 3,000 · CLOSED TODAY in blue chalk.
    meeting_menu(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 2, w / 2, 7);
      D.line(c, [x + 8, y + h - 2, x + w / 2, y - 64], '#7a5a36', 4); D.line(c, [x + w - 8, y + h - 2, x + w / 2, y - 64], '#7a5a36', 4);
      D.rr(c, x + 6, y - 58, w - 12, 66, 3, '#2f3a34', '#7a5a36', 3);
      const cx = x + w / 2;
      D.text(c, 'HANH’S', cx, y - 46, 7, '#8fc4ff', 'center', true); D.text(c, 'BAKERY', cx, y - 37, 7, '#8fc4ff', 'center', true);
      D.text(c, 'CAKES 5,000', cx, y - 25, 5.5, '#cfe4ff', 'center', true); D.text(c, 'BREAD 3,000', cx, y - 16, 5.5, '#cfe4ff', 'center', true);
      D.text(c, 'CLOSED', cx, y - 4, 6, '#ffb0a0', 'center', true);
    },
    // The FOR SALE sign on the half-closed shutter of the bakery (flat, a thing): a small chalk heart in a corner.
    meeting_forsale(c, x, y, w, h) {
      D.rr(c, x + 2, y + 4, w - 4, h - 8, 3, '#fff', '#c0392b', 3);
      D.text(c, 'FOR', x + w / 2, y + h / 2 - 5, 9, '#c0392b', 'center', true);
      D.text(c, 'SALE', x + w / 2, y + h / 2 + 7, 10, '#c0392b', 'center', true);
      D.line(c, [x + 14, y + 4, x + w / 2, y - 6, x + w - 14, y + 4], '#555', 1.2);
      c.save(); c.translate(x + w - 10, y + h - 12); c.strokeStyle = '#e86aa0'; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(0, 3); c.bezierCurveTo(-5, -1, -2, -5, 0, -2); c.bezierCurveTo(2, -5, 5, -1, 0, 3); c.stroke(); c.restore();
    },
    // A pile of white cake boxes, folded by Tuan.
    meeting_boxes(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 4, 7);
      for (let i = 0; i < 4; i++) {
        const bx = x + 4 + (i % 2) * 4, by = y + h - 18 - i * 16;
        D.rr(c, bx, by, w - 12, 16, 2, i % 2 ? '#f6f4ee' : '#fff', '#a8a49a', 1.2);
        D.line(c, [bx + (w - 12) / 2, by, bx + (w - 12) / 2, by + 16], '#e86a6a', 1.5);
      }
    },
    // The TOWN HALL → signpost at the end of the street.
    meeting_signpost(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 2, 10, 4);
      D.rr(c, x + w / 2 - 3, y - 70, 6, 70 + h - 4, 2, '#5a6066', '#2a2c30', 1);
      D.poly(c, [x - 22, y - 70, x + w + 12, y - 70, x + w + 26, y - 59, x + w + 12, y - 48, x - 22, y - 48], '#2f6aa8', '#1a3a60', 1.5);
      D.text(c, 'TOWN HALL', x + w / 2 + 2, y - 59, 7.5, '#fff', 'center', true);
    },
    // Mr. Thanh's old wooden counter: an iron cash register and a small white crane on top.
    meeting_counter(c, x, y, w, h) {
      block(c, x, y, w, h, 34, '#8a5a32', 3);
      D.rr(c, x + 18, y - 58, 44, 28, 3, '#4a4f55', '#1a1c20', 1.5); D.rr(c, x + 22, y - 54, 36, 8, 1, '#c9e0b0');
      for (let i = 0; i < 6; i++) D.circle(c, x + 26 + (i % 3) * 12, y - 40 + Math.floor(i / 3) * 6, 2.5, '#d8d8dc');
      tinyCrane(c, x + w / 2 + 20, y - 34, 1.2);
      for (let i = 0; i < 3; i++) D.rr(c, x + w - 54 + i * 12, y - 44, 10, 12, 1, ['#c0392b', '#2f6aa8', '#2f9a5e'][i], '#333', 0.8);
    },
    // The shelf of coloured paper: packs of red, yellow, blue, green…; an empty WHITE CRANE PAPER box, a note.
    meeting_papershelf(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 4, 8);
      D.rr(c, x, y - 64, w, h + 64, 3, D.grad(c, y - 64, y + h, ['#8a5a36', '#6b4422']), '#3a2412', 2);
      const cols = ['#d64040', '#f2c94c', '#3f7fd6', '#3fa060', '#e86aa0', '#f28a3a', '#8a5ab8', '#4ac0c0'];
      for (let s = 0; s < 3; s++) {
        const sy = y - 58 + s * 30;
        D.rr(c, x + 4, sy + 24, w - 8, 4, 1, '#4a2e16');
        for (let i = 0; i < 8; i++) {
          const px = x + 8 + i * (w - 16) / 8, pw = (w - 16) / 8 - 3;
          if (s === 1 && (i === 3 || i === 4)) continue;
          for (let k = 0; k < 4; k++) D.rr(c, px, sy + 20 - k * 4, pw, 4, 0.5, D.shade(cols[(i + s * 3) % 8], -k * 0.04), 'rgba(0,0,0,.2)', 0.5);
        }
      }
      const ex = x + 8 + 3 * (w - 16) / 8, ew = 2 * (w - 16) / 8 - 3;
      D.rr(c, ex, y - 34, ew, 22, 1, '#3a2412');
      D.rr(c, ex + 2, y - 30, ew - 4, 8, 1, '#fff'); D.text(c, 'WHITE CRANE', ex + ew / 2, y - 26, 5, '#555', 'center', true);
      paperNote(c, ex + 4, y - 21, ew - 8, 8, '#fff6a8', 0.05); D.text(c, 'Sorry!', ex + ew / 2, y - 17, 5, '#c0392b', 'center', true);
    },
    // The small wooden stand by the door with the ORDER BOOK tied to it with string.
    meeting_orderstand(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 2, w / 2, 6);
      D.rr(c, x + w / 2 - 3, y - 20, 6, h + 16, 2, '#7a4f2a', '#3a2412', 1);
      D.rr(c, x + w / 2 - 14, y + h - 8, 28, 6, 2, '#7a4f2a', '#3a2412', 1);
      D.poly(c, [x + 2, y - 30, x + w - 2, y - 30, x + w + 2, y - 16, x - 2, y - 16], '#8a5a36', '#3a2412', 1.5);
      D.rr(c, x + 6, y - 32, w - 12, 14, 1, '#fbf7ea', '#7a6a4a', 1);
      D.line(c, [x + w / 2, y - 32, x + w / 2, y - 18], '#7a6a4a', 1);
      for (let i = 0; i < 3; i++) D.line(c, [x + 9, y - 28 + i * 3, x + w / 2 - 3, y - 28 + i * 3], i === 2 ? '#2f5fb0' : '#888', 1);
      D.line(c, [x + w - 6, y - 24, x + w + 2, y - 10, x + w - 2, y], '#c9a24a', 1);
    },
    // A pile of old books on the floor.
    meeting_bookpile(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 4, 7);
      const cols = ['#8a3a2a', '#2f5a8a', '#3a6a3a', '#a8862a', '#5a3a6a', '#7a2a3a'];
      for (let i = 0; i < 6; i++) { const bw = w - 10 - (i * 7) % 16, bx = x + (w - bw) / 2 + ((i % 2) ? 3 : -3); D.rr(c, bx, y + h - 12 - i * 9, bw, 9, 1.5, cols[i], D.shade(cols[i], -0.35), 1); D.line(c, [bx + 4, y + h - 8 - i * 9, bx + bw - 4, y + h - 8 - i * 9], 'rgba(255,255,255,.35)', 1); }
    },
    // The light wooden reception desk with a small RECEPTION sign.
    meeting_reception(c, x, y, w, h) {
      block(c, x, y, w, h, 36, '#d4a86a', 4);
      D.rr(c, x + 10, y - 26, w - 20, 22, 2, 'rgba(255,255,255,.15)');
      D.rr(c, x + w / 2 - 34, y - 54, 68, 14, 3, '#1f3f6a', '#0f1f3a', 1);
      D.text(c, 'RECEPTION', x + w / 2, y - 47, 7, '#f2d27a', 'center', true);
      D.rr(c, x + w - 46, y - 46, 22, 10, 2, '#3a3f45'); D.rr(c, x + 18, y - 44, 18, 8, 1, '#fff', '#999', 0.8);
    },
    // The visitor book open on a small lectern, a pen on a little chain.
    meeting_visitorbook(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 2, w / 2 + 2, 6);
      D.rr(c, x + w / 2 - 4, y - 18, 8, h + 14, 2, '#7a4f2a', '#3a2412', 1);
      D.rr(c, x + w / 2 - 14, y + h - 8, 28, 6, 2, '#7a4f2a', '#3a2412', 1);
      D.poly(c, [x - 4, y - 40, x + w + 4, y - 40, x + w + 8, y - 18, x - 8, y - 18], '#8a5a36', '#3a2412', 1.5);
      D.poly(c, [x, y - 38, x + w / 2, y - 36, x + w / 2, y - 20, x - 3, y - 22], '#fbf8ee', '#9a8a6a', 1);
      D.poly(c, [x + w / 2, y - 36, x + w, y - 38, x + w + 3, y - 22, x + w / 2, y - 20], '#f4efe0', '#9a8a6a', 1);
      for (let i = 0; i < 3; i++) { D.line(c, [x + 3, y - 33 + i * 4, x + w / 2 - 3, y - 32 + i * 4], '#888', 0.8); D.line(c, [x + w / 2 + 3, y - 32 + i * 4, x + w - 2, y - 33 + i * 4], i === 1 ? '#2f5fb0' : '#888', 0.8); }
      D.line(c, [x + w - 4, y - 26, x + w + 6, y - 32], '#2f5fb0', 2);
    },
    // The notice board on the wall: the meeting notice and the rules (flat, a thing).
    meeting_noticeboard(c, x, y, w, h) {
      D.rr(c, x + 2, y - 2, w - 4, h, 3, '#7a5432', '#4a3018', 2);
      D.rr(c, x + 6, y + 2, w - 12, h - 8, 2, '#c89a62');
      paperNote(c, x + 12, y + 6, w / 2 - 16, h - 18, '#fff', -0.03);
      D.text(c, 'MEETING', x + w / 4 + 2, y + 13, 6, '#c0392b', 'center', true); D.text(c, '4:00', x + w / 4 + 2, y + 23, 8, '#2a2a2a', 'center', true);
      paperNote(c, x + w / 2 + 4, y + 8, w / 2 - 16, h - 20, '#fff6d8', 0.04);
      for (let i = 0; i < 4; i++) D.line(c, [x + w / 2 + 9, y + 14 + i * 6, x + w - 18, y + 14 + i * 6], '#888', 1);
      redPin(c, x + w / 4 + 2, y + 6); redPin(c, x + 3 * w / 4 - 6, y + 8);
    },
    // The big round clock (flat, on the wall).
    meeting_clock(c, x, y, w, h) {
      const cx = x + w / 2, cy = y + h / 2, r = Math.min(w, h) / 2 + 2;
      D.circle(c, cx, cy, r, '#fffdf4', '#7a5a1c', 4);
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; D.line(c, [cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6), cx + Math.cos(a) * (r - 2), cy + Math.sin(a) * (r - 2)], '#333', 2); }
      D.line(c, [cx, cy, cx + r * 0.45, cy + 2], '#222', 3); D.line(c, [cx, cy, cx - 2, cy - r * 0.72], '#222', 2);
      D.circle(c, cx, cy, 2.5, '#c0392b');
    },
    // The long records table with Quach Phat's thick blue file open on it and a map of the street (a thing).
    meeting_filetable(c, x, y, w, h) {
      block(c, x, y, w, h, 30, '#9a7a5a', 3);
      const tx = x, ty = y - 30;
      D.rr(c, tx + w * 0.3, ty + 6, w * 0.38, h - 16, 2, '#2f5f9a', '#1f3f6a', 1.5);
      D.rr(c, tx + w * 0.31, ty + 8, w * 0.17, h - 20, 1, '#fff'); D.rr(c, tx + w * 0.50, ty + 8, w * 0.17, h - 20, 1, '#fff');
      for (let i = 0; i < 5; i++) { D.line(c, [tx + w * 0.32, ty + 14 + i * 7, tx + w * 0.46, ty + 14 + i * 7], '#999', 1.2); D.text(c, 'NO', tx + w * 0.61, ty + 16 + i * 7, 5, '#d63a2f', 'center', true); }
      D.rr(c, tx + 14, ty + 10, w * 0.22, h - 24, 1, '#e8e2c8', '#9a958a', 1);
      D.line(c, [tx + 18, ty + h / 2 - 4, tx + 14 + w * 0.22 - 4, ty + h / 2 - 4], '#9a958a', 4);
      for (let i = 0; i < 5; i++) D.rr(c, tx + 20 + i * 16, ty + 14, 10, 8, 1, ['#c0392b', '#f2c94c', '#2f6aa8', '#2f9a5e', '#8a5ab8'][i]);
      D.rr(c, x + w - 70, ty + 12, 40, 26, 2, '#c9ccd2', '#5a6066', 1);
    },
    // A grey iron filing cabinet with three drawers and little white labels.
    meeting_filecab(c, x, y, w, h) {
      D.shadow(c, x + w / 2, y + h - 1, w / 2 + 3, 7);
      D.rr(c, x + 2, y - 62, w - 4, h + 60, 3, D.grad(c, y - 62, y + h, ['#a3aab0', '#80878d']), '#4f565c', 1.5);
      for (let k = 0; k < 4; k++) { const dy = y - 56 + k * 18; D.rr(c, x + 7, dy, w - 14, 15, 1.5, '#959ca2', '#5f666c', 1); D.rr(c, x + w / 2 - 9, dy + 9, 18, 3, 1, '#4f565c'); D.rr(c, x + w / 2 - 8, dy + 2, 16, 5, 0.5, '#fff'); }
    },
    // A brown cardboard box of old papers with a RECORDS label.
    meeting_filebox(c, x, y, w, h) {
      block(c, x + 4, y + 4, w - 8, h - 8, 26, '#b8874f', 2);
      D.rr(c, x + w / 2 - 18, y - 12, 36, 12, 1, '#fffdf4', '#7a6a4a', 1);
      D.text(c, 'RECORDS', x + w / 2, y - 6, 6, '#5a3a1a', 'center', true);
      for (let i = 0; i < 3; i++) D.rr(c, x + 12 + i * 10, y - 26, 8, 6, 0.5, '#f4efe0', '#9a958a', 0.6);
    },
    // A big black-and-white photo in a frame: the street fifty years ago, a young woman in front of a bakery (flat).
    meeting_oldphoto(c, x, y, w, h) {
      D.rr(c, x + 2, y - 2, w - 4, h, 2, '#4a3a2a', '#2a1a0a', 2);
      D.rr(c, x + 7, y + 3, w - 14, h - 10, 1, D.grad(c, y, y + h, ['#d8d4cc', '#a8a49c']));
      const fx = x + 10;
      D.rr(c, fx + 6, y + 14, 44, 26, 1, '#7a7670');
      for (let i = 0; i < 5; i++) D.rr(c, fx + 4 + i * 10, y + 9, 10, 6, 0, i % 2 ? '#ffffff' : '#5a5650');
      D.circle(c, fx + 62, y + 22, 4, '#e8e4dc'); D.rr(c, fx + 58, y + 26, 8, 14, 2, '#5a5650');
      D.rr(c, fx + 54, y + 28, 16, 3, 1, '#e8e4dc');
    },
    // The long meeting table under a green cloth: little microphones, water bottles, papers.
    meeting_longtable(c, x, y, w, h) {
      block(c, x, y, w, h, 30, '#2f6a4a', 3);
      const ty = y - 30;
      D.rr(c, x - 2, ty + h - 4, w + 4, 12, 2, '#25553b');
      for (let i = 0; i < 6; i++) {
        const px = x + 40 + i * (w - 80) / 5;
        D.line(c, [px, ty + 14, px + 6, ty + 4], '#222', 2); D.circle(c, px + 6, ty + 4, 3, '#333');
        D.rr(c, px + 14, ty + 4, 6, 16, 2, 'rgba(180,220,255,.8)', '#5a8aaa', 1); D.rr(c, px + 15, ty + 2, 4, 3, 1, '#2f7fc0');
        paperNote(c, px - 16, ty + 12, 14, 18, '#fff', 0.1);
      }
    },
    // The white projection screen on the wall (flat).
    meeting_screen(c, x, y, w, h) {
      D.rr(c, x - 4, y - 8, w + 8, 8, 3, '#3a3f45');
      D.rr(c, x, y - 2, w, h + 2, 1, D.grad(c, y, y + h, ['#f8f8f4', '#e0e0da']), '#999', 1.5);
      D.text(c, 'BACH DANG WARD', x + w / 2, y + h / 2 + 2, 9, '#9aa0a8', 'center', true);
    },
  }, {
    meeting_board: 8, meeting_pin_card: 8, meeting_pin_luc: 8, meeting_pin_tv: 8, meeting_pin_cranes: 8, meeting_cranebox: 8, meeting_pin_photos: 8, meeting_step: 8, meeting_stepcrane: 8, meeting_crane: 20,
    meeting_menu: 70, meeting_forsale: 8, meeting_boxes: 60, meeting_signpost: 76, meeting_counter: 64, meeting_papershelf: 68, meeting_orderstand: 36,
    meeting_bookpile: 50, meeting_reception: 58, meeting_visitorbook: 44, meeting_noticeboard: 8, meeting_clock: 8, meeting_filetable: 36,
    meeting_oldphoto: 8, meeting_longtable: 36, meeting_filecab: 66, meeting_filebox: 34, meeting_screen: 12,
  });

  // ---- the looks of the six rooms -------------------------------------------------------------------
  A.addStyles({
    floors: {
      // Warm honey boards with a round navy rug drawn in the middle: the detective's room.
      meeting_homefloor(c, T) {
        c.fillStyle = '#d8a866'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(5);
        for (let y = T; y < 8 * T; y += 22) {
          c.fillStyle = r() < 0.5 ? '#dcae6c' : '#d2a05e'; c.fillRect(T, y + 1, 18 * T, 21);
          D.line(c, [T, y, 19 * T, y], 'rgba(120,70,30,.3)', 1.2);
          for (let x = T + r() * 160; x < 19 * T; x += 150 + r() * 120) D.line(c, [x, y, x, y + 22], 'rgba(120,70,30,.25)', 1.2);
        }
        D.ell(c, 10 * T, 4.8 * T, 3.6 * T, 1.7 * T, '#2c3e66', '#1c2a4a', 3);
        D.ell(c, 10 * T, 4.8 * T, 3.0 * T, 1.3 * T, null, 'rgba(242,210,122,.6)', 2);
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; D.circle(c, 10 * T + Math.cos(a) * 2.2 * T, 4.8 * T + Math.sin(a) * 0.9 * T, 4, 'rgba(242,210,122,.6)'); }
      },
      // Grey-blue square paving stones after the morning rain, small puddles, red bricks along the bottom: the street.
      meeting_pavement(c, T) {
        c.fillStyle = '#9aa6aa'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(29), S = 32;
        for (let j = 0; j * S < 7 * T; j++) for (let i = 0; i * S < 18 * T; i++) {
          const x = T + i * S, y = T + j * S;
          D.rr(c, x + 1, y + 1, S - 2, S - 2, 2, ['#a3aeb2', '#9ca8ac', '#a8b2b4'][Math.floor(r() * 3)]);
        }
        c.fillStyle = '#b05a40'; c.fillRect(T, 8 * T - 18, 18 * T, 18);
        for (let x = T; x < 19 * T; x += 24) D.line(c, [x, 8 * T - 18, x, 8 * T], 'rgba(0,0,0,.25)', 1);
        for (let i = 0; i < 9; i++) { const px = T + 30 + r() * (18 * T - 60), py = T + 30 + r() * (7 * T - 80); D.ell(c, px, py, 20 + r() * 18, 6 + r() * 4, 'rgba(120,150,180,.4)'); D.ell(c, px - 6, py - 1, 8, 1.5, 'rgba(255,255,255,.45)'); }
      },
      // Narrow dark boards, worn shiny along the path from the door: the bookshop.
      meeting_oldboards(c, T) {
        c.fillStyle = '#5a3a24'; c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(37);
        for (let x = T; x < 19 * T; x += 18) {
          c.fillStyle = r() < 0.5 ? '#5e3e26' : '#553620'; c.fillRect(x + 1, T, 17, 7 * T);
          D.line(c, [x, T, x, 8 * T], 'rgba(20,10,5,.4)', 1.2);
          for (let y = T + r() * 120; y < 8 * T; y += 120 + r() * 100) D.line(c, [x, y, x + 18, y], 'rgba(20,10,5,.35)', 1.2);
        }
        const g = c.createLinearGradient(9 * T, 0, 12 * T, 0);
        g.addColorStop(0, 'rgba(255,220,170,0)'); g.addColorStop(0.5, 'rgba(255,220,170,.16)'); g.addColorStop(1, 'rgba(255,220,170,0)');
        c.fillStyle = g; c.fillRect(9 * T, 3 * T, 3 * T, 5 * T);
      },
      // Cream marble with soft grey veins, a red carpet from the left door to the right door: the lobby.
      meeting_marble(c, T) {
        c.fillStyle = '#efe8d8'; c.fillRect(T, T, 18 * T, 7 * T);
        for (let x = T; x < 19 * T; x += 2 * T) for (let y = T; y < 8 * T; y += 2 * T) D.rr(c, x + 1, y + 1, 2 * T - 2, 2 * T - 2, 1, (x / T + y / T) % 4 ? '#f2ecde' : '#e8e0ce');
        const r = rngOf(41);
        for (let i = 0; i < 18; i++) { c.beginPath(); const sx = T + r() * 18 * T, sy = T + r() * 7 * T; c.moveTo(sx, sy); c.quadraticCurveTo(sx + 40, sy + (r() - 0.5) * 60, sx + 80 + r() * 60, sy + (r() - 0.5) * 40); c.strokeStyle = 'rgba(150,150,150,.25)'; c.lineWidth = 1.2; c.stroke(); }
        c.fillStyle = '#a8242e'; c.fillRect(T, 3.6 * T, 18 * T, 0.9 * T);
        c.fillStyle = '#c9a24a'; c.fillRect(T, 3.6 * T, 18 * T, 3); c.fillRect(T, 4.5 * T - 3, 18 * T, 3);
      },
      // Faded grey-green lino in squares: the records room.
      meeting_lino(c, T) {
        c.fillStyle = '#a4b0a6'; c.fillRect(T, T, 18 * T, 7 * T);
        for (let x = T; x < 19 * T; x += T / 2) for (let y = T; y < 8 * T; y += T / 2) if (((x + y) / (T / 2)) % 2) { c.fillStyle = '#98a59a'; c.fillRect(x, y, T / 2, T / 2); }
        const r = rngOf(53);
        for (let i = 0; i < 20; i++) D.ell(c, T + r() * 18 * T, T + r() * 7 * T, 10 + r() * 20, 4 + r() * 8, 'rgba(255,255,255,.08)');
      },
      // A deep blue carpet with a thin gold border: the meeting room.
      meeting_bluecarpet(c, T) {
        c.fillStyle = D.grad(c, T, 8 * T, ['#2a4a8a', '#22407a']); c.fillRect(T, T, 18 * T, 7 * T);
        const r = rngOf(61);
        for (let i = 0; i < 500; i++) D.circle(c, T + r() * 18 * T, T + r() * 7 * T, 0.8 + r(), 'rgba(255,255,255,.05)');
        c.strokeStyle = '#d8b04a'; c.lineWidth = 3; c.strokeRect(T + 12, T + 12, 18 * T - 24, 7 * T - 24);
      },
    },
    walls: {
      // Pale mint wallpaper with small white stars, a little window with yellow curtains top left: the detective's room.
      meeting_homewall(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, [D.shade(room.wall, 0.06), room.wall]); c.fillRect(0, 0, W, T);
        for (let x = 10; x < W; x += 28) for (let y = 8; y < T - 12; y += 18) D.star ? D.star(c, x + ((y / 18) % 2) * 14, y, 3, 'rgba(255,255,255,.7)') : D.circle(c, x, y, 1.5, 'rgba(255,255,255,.7)');
        const wx = 1.4 * T;
        D.rr(c, wx, 8, 44, 40, 2, '#cfe8f8', '#fff', 3); D.line(c, [wx + 22, 8, wx + 22, 48], '#fff', 2); D.line(c, [wx, 28, wx + 44, 28], '#fff', 2);
        D.poly(c, [wx - 6, 4, wx + 14, 4, wx + 6, 52, wx - 6, 52], '#f2c94c'); D.poly(c, [wx + 50, 4, wx + 30, 4, wx + 38, 52, wx + 50, 52], '#f2c94c');
        c.fillStyle = D.shade(room.wall, -0.15); c.fillRect(T, T - 8, W - 2 * T, 8);
      },
      // Bookshelves from floor to ceiling, spines of every colour, a wooden ladder: the bookshop.
      meeting_books(c, room, W, T) {
        c.fillStyle = room.wall; c.fillRect(0, 0, W, T);
        const r = rngOf(67), cols = ['#8a3a2a', '#2f5a8a', '#3a6a3a', '#a8862a', '#5a3a6a', '#7a2a3a', '#c9b48a', '#3a4a5a'];
        for (let row = 0; row < 3; row++) {
          const y0 = 4 + row * 19;
          for (let x = 4; x < W - 4;) { const bw = 5 + Math.floor(r() * 6), bh = 12 + Math.floor(r() * 4); D.rr(c, x, y0 + 16 - bh, bw - 1, bh, 0.5, cols[Math.floor(r() * cols.length)]); x += bw; }
          c.fillStyle = '#3a2412'; c.fillRect(0, y0 + 16, W, 3);
        }
        const lx = 15.6 * T;
        D.line(c, [lx, 0, lx - 12, T], '#a87a4a', 4); D.line(c, [lx + 22, 0, lx + 10, T], '#a87a4a', 4);
        for (let k = 1; k < 5; k++) D.line(c, [lx - k * 2.4, k * 12, lx + 22 - k * 2.4, k * 12], '#a87a4a', 3);
      },
      // Pale yellow wall, white columns, a gold strip: the town hall lobby.
      meeting_hallwall(c, room, W, T) {
        c.fillStyle = D.grad(c, 0, T, [D.shade(room.wall, 0.05), room.wall]); c.fillRect(0, 0, W, T);
        const free = tx => !room.doors.some(d => d.y === 0 && Math.abs(d.x + 0.5 - tx) < 1.4);
        for (const tx of [2.6, 6.4, 16.6]) if (free(tx)) { const px = tx * T; D.rr(c, px - 10, 0, 20, T, 1, D.grad(c, 0, T, ['#ffffff', '#e8e2d2']), '#cfc6b0', 1); D.rr(c, px - 13, 0, 26, 6, 1, '#f4f0e4'); D.rr(c, px - 13, T - 10, 26, 6, 1, '#f4f0e4'); }
        D.rr(c, 7.3 * T, 14, 26, 18, 2, '#c0392b'); D.star ? D.star(c, 7.3 * T + 13, 23, 5, '#f2d24a') : D.circle(c, 7.3 * T + 13, 23, 4, '#f2d24a');
        c.fillStyle = '#c9a24a'; c.fillRect(T, T - 14, W - 2 * T, 3);
        c.fillStyle = D.shade(room.wall, -0.14); c.fillRect(T, T - 11, W - 2 * T, 11);
      },
      // Grey iron filing cabinets and labelled boxes, a small high window: the records room.
      meeting_files(c, room, W, T) {
        c.fillStyle = room.wall; c.fillRect(0, 0, W, T);
        const free = tx => !room.doors.some(d => d.y === 0 && Math.abs(d.x + 0.5 - tx) < 1.4);
        for (let tx = 6.5; tx < 18.5; tx += 1.2) if (free(tx) && (tx < 9 || tx > 11.5)) {
          const px = tx * T;
          D.rr(c, px - 30, 6, 60, T - 10, 2, '#8f969c', '#4f565c', 1.5);
          for (let k = 0; k < 3; k++) { D.rr(c, px - 26, 10 + k * 16, 52, 13, 1, '#a3aab0', '#5f666c', 1); D.rr(c, px - 8, 15 + k * 16, 16, 3, 1, '#5f666c'); D.rr(c, px - 18, 12 + k * 16, 12, 6, 0.5, '#fff'); }
        }
        D.rr(c, 9.7 * T, 6, 1.6 * T, 22, 2, '#cfe8f8', '#5f666c', 2);
        for (let i = 0; i < 6; i++) D.rr(c, 1.2 * T + i * 24, 30, 20, 24, 1, '#c9a86a', '#7a6a4a', 1);
        c.fillStyle = D.shade(room.wall, -0.15); c.fillRect(T, T - 8, W - 2 * T, 8);
      },
      // Warm wood panels below, cream above, dark red velvet curtains at both sides: the meeting room.
      meeting_panel(c, room, W, T) {
        c.fillStyle = room.wall; c.fillRect(0, 0, W, T);
        c.fillStyle = D.grad(c, T * 0.55, T, ['#8a5a36', '#6b4422']); c.fillRect(0, T * 0.55, W, T * 0.45);
        for (let x = T; x < W - T; x += 48) D.rr(c, x + 4, T * 0.6, 40, T * 0.32, 2, null, 'rgba(0,0,0,.25)', 1.5);
        for (const side of [0, 1]) {
          const x0 = side ? W - 3.2 * T : 1.0 * T, w = 2.2 * T;
          c.fillStyle = D.grad(c, 0, T, ['#8a1a2a', '#6a1420']); c.fillRect(x0, 0, w, T);
          for (let x = x0 + 10; x < x0 + w; x += 16) D.line(c, [x, 0, x + (side ? -3 : 3), T], 'rgba(0,0,0,.22)', 3);
        }
        c.fillStyle = '#c9a24a'; c.fillRect(T, 0, W - 2 * T, 4);
      },
    },
    around: {
      // Bach Dang Street from the pavement: along the top, the detective's little yellow house (green door at x 3),
      // Hanh's Bakery with its red and white awning and half-closed shutter, the dark blue BOOKS shop (door at x 11),
      // the green KIM'S TEA with an old clock, trees and a lamp post; neighbours' walls at the sides, the road with
      // parked motorbikes at the bottom.
      meeting_street(c, room, W, H, T) {
        c.fillStyle = '#6f7a80'; c.fillRect(0, 0, W, T);
        // the detective's house: x 1.5..4.6
        D.rr(c, 1.4 * T, 0, 3.2 * T, T, 0, '#f2d27a', '#b89a3a', 1.5);
        D.rr(c, 1.8 * T, 12, 0.8 * T, 22, 2, '#cfe8f8', '#fff', 2);
        // Hanh's Bakery: x 4.6..9.4
        D.rr(c, 4.6 * T, 0, 4.8 * T, T, 0, '#f4e8d2', '#b8a88a', 1.5);
        for (let i = 0; i < 12; i++) D.poly(c, [4.6 * T + i * 0.4 * T, 0, 4.6 * T + (i + 1) * 0.4 * T, 0, 4.6 * T + (i + 1) * 0.4 * T, 14, 4.6 * T + i * 0.4 * T, 14], i % 2 ? '#fff' : '#d63a2f');
        D.rr(c, 6.6 * T, 16, 2.2 * T, T - 16, 1, '#a8acb0', '#6f767c', 1.5);
        for (let k = 0; k < 6; k++) D.line(c, [6.6 * T, 20 + k * 7, 8.8 * T, 20 + k * 7], 'rgba(0,0,0,.2)', 1.5);
        D.rr(c, 6.9 * T, 1, 1.9 * T, 13, 3, '#fffdf4', '#d63a2f', 1.5); D.text(c, 'HANH’S BAKERY', 7.85 * T, 8, 7, '#7a3a1a', 'center', true);
        D.rr(c, 4.9 * T, 32, 1.4 * T, 26, 2, '#cfe8f8', '#7a5a36', 2);
        // the bookshop: x 9.4..12.6
        D.rr(c, 9.4 * T, 0, 3.2 * T, T, 0, '#1f3f5a', '#0f1f2a', 1.5);
        D.rr(c, 9.7 * T, 4, 2.6 * T, 12, 2, '#f2d27a'); D.text(c, 'BOOKS', 11 * T, 10.5, 8, '#1f3f5a', 'center', true);
        D.rr(c, 9.6 * T, 22, 1.2 * T, 30, 2, '#cfe8f8', '#c9a24a', 1.5); D.rr(c, 12.1 * T, 22, 0.4 * T, 30, 2, '#cfe8f8', '#c9a24a', 1.5);
        // Kim's tea: x 12.6..16.6
        D.rr(c, 12.6 * T, 0, 4.0 * T, T, 0, '#3f7a4a', '#1f4a2a', 1.5);
        D.rr(c, 13.0 * T, 4, 2.6 * T, 12, 2, '#fffdf4'); D.text(c, 'KIM’S TEA', 14.3 * T, 10.5, 7.5, '#2f6a3a', 'center', true);
        D.circle(c, 16.1 * T, 14, 9, '#fffdf4', '#5a3a1a', 2); D.line(c, [16.1 * T, 14, 16.1 * T, 8], '#222', 1.5); D.line(c, [16.1 * T, 14, 16.1 * T + 5, 14], '#222', 1.5);
        D.rr(c, 13.2 * T, 24, 2.4 * T, 34, 2, '#e8d8a8', '#2f5a3a', 1.5);
        // trees and a lamp post: x 16.6..19
        for (const tx of [17.2, 18.5]) { D.rr(c, tx * T - 4, 20, 8, T - 20, 2, '#6b4a2a'); D.circle(c, tx * T, 18, 18, '#4f9a52'); D.circle(c, tx * T - 8, 24, 12, '#3f8a42'); }
        D.rr(c, 17.85 * T - 2, 0, 4, T, 1, '#2a2c30'); D.rr(c, 17.85 * T - 7, 2, 14, 8, 2, '#f2e2a8', '#2a2c30', 1);
        // doors in the top wall: wooden frames
        for (const d of room.doors) if (d.y === 0) { const dx = d.x * T; D.rr(c, dx + 4, 10, T - 8, T - 10, 2, d.x === 3 ? '#3f8a4a' : '#5a3a24', '#2a1a0a', 2); D.circle(c, dx + T - 14, 36, 2.5, '#c9a24a'); }
        // the neighbours' walls at the sides, the road at the bottom
        c.fillStyle = '#b8a890'; c.fillRect(0, T, T, H - T);
        c.fillStyle = '#d8d0b8'; c.fillRect(W - T, T, T, H - T);
        c.fillStyle = '#4a4f54'; c.fillRect(0, H - T, W, T);
        for (let x = 20; x < W; x += 60) D.rr(c, x, H - T / 2 - 2, 30, 4, 1, '#e8e4dc');
        for (const mx of [3.2, 7.8, 12.4]) { const px = mx * T; D.circle(c, px - 12, H - 12, 7, '#222'); D.circle(c, px + 14, H - 12, 7, '#222'); D.rr(c, px - 14, H - 30, 30, 14, 5, ['#c0392b', '#2f6aa8', '#e8e4dc'][Math.round(mx) % 3], '#333', 1); D.rr(c, px - 4, H - 38, 14, 6, 2, '#2a2a2a'); }
        c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(T - 6, T, 6, H - 2 * T + 6); c.fillRect(W - T, T, 6, H - 2 * T + 6); c.fillRect(T - 6, H - T, W - 2 * T + 12, 6);
        // the way to the town hall at the right
        for (const d of room.doors) if (d.x === 19) { const dy = d.y * T; D.rr(c, W - T + 4, dy - 6, T - 8, T + 12, 2, '#efe2b4', '#a8945a', 1.5); D.text(c, '→', W - T / 2, dy + T / 2, 14, '#7a5a1c', 'center', true); }
      },
    },
  });
})();
