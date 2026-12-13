// Case 1 — pictures of the clues, shown in the notebook and in some challenges.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  const star = (cx, cy, r, fill) => {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1); }
    return `<path d="${d}Z" fill="${fill}"/>`;
  };
  const paper = (x, y, w, h, extra) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#fffdf2" stroke="#8a8a80" stroke-width="2"/>${extra || ''}`;
  const lines = (x, y, w, n, gap) => Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * gap} h${w - (i % 3) * 8}" stroke="#9a9a90" stroke-width="2.5" stroke-linecap="round"/>`).join('');
  const sparkle = (x, y) => `<path d="M${x} ${y - 9} L${x + 2.5} ${y - 2.5} L${x + 9} ${y} L${x + 2.5} ${y + 2.5} L${x} ${y + 9} L${x - 2.5} ${y + 2.5} L${x - 9} ${y} L${x - 2.5} ${y - 2.5} Z" fill="#fff4b0"/>`;

  Object.assign(TT.art.clues, {
    cabinet: svg(`<rect x="34" y="8" width="84" height="104" rx="5" fill="#6b4a2f" stroke="#3b2717" stroke-width="3"/>
      <rect x="42" y="16" width="68" height="74" rx="3" fill="#cfe9f5" stroke="#3b2717" stroke-width="2"/>
      <path d="M110 16 L142 26 L142 96 L110 90 Z" fill="rgba(255,255,255,.55)" stroke="#3b2717" stroke-width="2"/>
      <rect x="56" y="74" width="40" height="10" rx="2" fill="#8a623f" stroke="#3b2717" stroke-width="2"/><rect x="64" y="66" width="24" height="8" rx="2" fill="#a87b52" stroke="#3b2717" stroke-width="2"/>
      <path d="M50 24 L62 40" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <circle cx="113" cy="56" r="4" fill="#e7c36a" stroke="#7a5a10"/>
      <text x="76" y="50" font-size="22" text-anchor="middle" fill="#7aa" font-weight="700">?</text>`),
    chip: svg(`<ellipse cx="80" cy="96" rx="52" ry="10" fill="rgba(0,0,0,.15)"/>
      <path d="M48 88 L70 34 L104 46 L112 70 L92 94 Z" fill="#f2c230" stroke="#8a6a10" stroke-width="3" stroke-linejoin="round"/>
      <path d="M70 34 L82 62 L104 46 M82 62 L92 94 M82 62 L48 88" stroke="#c99a1a" stroke-width="2" fill="none"/>
      ${sparkle(118, 34)}${sparkle(40, 52)}`),
    footprint: svg(`<g transform="rotate(-18 80 60)">
      <rect x="52" y="6" width="54" height="68" rx="27" fill="#6e4a28"/><rect x="58" y="80" width="42" height="32" rx="18" fill="#6e4a28"/>
      ${star(68, 26, 8, '#d8c3a0')}${star(90, 26, 8, '#d8c3a0')}${star(79, 44, 8, '#d8c3a0')}${star(68, 60, 7, '#d8c3a0')}${star(90, 60, 7, '#d8c3a0')}${star(79, 96, 8, '#d8c3a0')}
      </g><circle cx="128" cy="92" r="7" fill="#6e4a28"/><circle cx="140" cy="76" r="4" fill="#6e4a28"/><circle cx="26" cy="38" r="5" fill="#6e4a28"/>`),
    lens_cap: svg(`<ellipse cx="80" cy="100" rx="44" ry="8" fill="rgba(0,0,0,.15)"/>
      <circle cx="80" cy="58" r="44" fill="#22252b" stroke="#000" stroke-width="3"/><circle cx="80" cy="58" r="34" fill="none" stroke="#555a66" stroke-width="3"/>
      <circle cx="80" cy="58" r="20" fill="#2d313a"/><path d="M52 36 Q64 24 80 22" stroke="#7b8190" stroke-width="4" fill="none" stroke-linecap="round"/>
      <text x="80" y="63" font-size="11" text-anchor="middle" fill="#9aa0ad" font-weight="700" font-family="Arial">LENS CAP</text>`),
    key_log: svg(`<rect x="26" y="14" width="108" height="92" rx="6" fill="#2f5d3a" stroke="#1c3a24" stroke-width="3"/>
      <rect x="38" y="26" width="84" height="26" rx="3" fill="#f4efdf"/><text x="80" y="44" font-size="14" text-anchor="middle" fill="#2a2a2a" font-weight="700" font-family="Arial">KEY BOOK</text>
      <circle cx="62" cy="80" r="11" fill="none" stroke="#e7c36a" stroke-width="5"/><path d="M73 80 H108 M96 80 V90 M104 80 V88" stroke="#e7c36a" stroke-width="5" stroke-linecap="round"/>`),
    notice: svg(`${paper(30, 8, 100, 104)}<circle cx="80" cy="14" r="5" fill="#d9534f"/>
      <text x="80" y="36" font-size="13" text-anchor="middle" fill="#2a2a2a" font-weight="700" font-family="Arial">LIBRARY</text>${lines(42, 48, 76, 2, 9)}
      <rect x="42" y="64" width="76" height="20" rx="3" fill="#ffe9a8"/><text x="80" y="79" font-size="13" text-anchor="middle" fill="#8a2a27" font-weight="700" font-family="Arial">Thu: 4:30 p.m.</text>${lines(42, 94, 76, 2, 9)}`),
    poster: svg(`<rect x="28" y="6" width="104" height="108" rx="4" fill="#3f7fd6" stroke="#234a85" stroke-width="3"/>
      <text x="80" y="28" font-size="14" text-anchor="middle" fill="#fff" font-weight="700" font-family="Arial">PHOTO</text><text x="80" y="44" font-size="14" text-anchor="middle" fill="#ffd84a" font-weight="700" font-family="Arial">CONTEST!</text>
      <rect x="54" y="54" width="52" height="34" rx="5" fill="#fff"/><circle cx="80" cy="72" r="11" fill="#3f7fd6" stroke="#234a85" stroke-width="3"/><rect x="60" y="50" width="14" height="6" rx="2" fill="#fff"/>
      <text x="80" y="104" font-size="10" text-anchor="middle" fill="#fff" font-weight="700" font-family="Arial">1st prize: robot kit</text>`),
    glue: svg(`<ellipse cx="80" cy="98" rx="56" ry="8" fill="rgba(0,0,0,.15)"/><g transform="rotate(-14 80 60)">
      <rect x="24" y="42" width="92" height="36" rx="8" fill="#f4f4f4" stroke="#777" stroke-width="3"/><path d="M24 46 L12 60 L24 74 Z" fill="#ddd" stroke="#777" stroke-width="3"/>
      <path d="M116 50 L132 54 L132 66 L116 70 Z" fill="#ccc" stroke="#777" stroke-width="3"/>
      <text x="70" y="58" font-size="11" text-anchor="middle" fill="#c33" font-weight="700" font-family="Arial">STRONG</text><text x="70" y="71" font-size="11" text-anchor="middle" fill="#c33" font-weight="700" font-family="Arial">GLUE</text>
      <path d="M92 44 Q100 38 108 46 Q112 56 104 60 Q94 58 92 44 Z" fill="#e6b422"/></g>
      <ellipse cx="140" cy="86" rx="8" ry="5" fill="#f0f0e0" stroke="#aaa"/>`),
    gold_paint: svg(`<ellipse cx="74" cy="104" rx="42" ry="7" fill="rgba(0,0,0,.15)"/>
      <path d="M44 44 L48 100 Q74 108 100 100 L104 44 Z" fill="#eee" stroke="#777" stroke-width="3"/><ellipse cx="74" cy="44" rx="30" ry="10" fill="#e6b422" stroke="#777" stroke-width="3"/>
      <rect x="52" y="62" width="44" height="22" rx="3" fill="#fff" stroke="#bbb"/><text x="74" y="78" font-size="13" text-anchor="middle" fill="#9a7410" font-weight="700" font-family="Arial">GOLD</text>
      <path d="M112 16 L92 46" stroke="#6b4a2f" stroke-width="6" stroke-linecap="round"/><path d="M92 46 L84 58 L96 52 Z" fill="#e6b422" stroke="#9a7410"/>${sparkle(126, 60)}`),
    star_shoes: svg(`<path d="M12 62 Q14 40 34 38 L52 22 Q62 18 66 30 L72 46 Q96 50 104 62 L104 72 L12 72 Z" fill="#3f7fd6" stroke="#234a85" stroke-width="3" stroke-linejoin="round"/>
      <rect x="10" y="70" width="96" height="10" rx="5" fill="#fff" stroke="#234a85" stroke-width="2"/><path d="M40 40 L60 48 M44 34 L62 42" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <rect x="112" y="14" width="38" height="62" rx="19" fill="#6e4a28"/><rect x="116" y="82" width="30" height="26" rx="13" fill="#6e4a28"/>
      ${star(123, 30, 6, '#d8c3a0')}${star(139, 30, 6, '#d8c3a0')}${star(131, 46, 6, '#d8c3a0')}${star(131, 62, 6, '#d8c3a0')}${star(131, 95, 6, '#d8c3a0')}
      <circle cx="30" cy="98" r="6" fill="#6e4a28"/><circle cx="52" cy="104" r="4" fill="#6e4a28"/><circle cx="78" cy="96" r="5" fill="#6e4a28"/>`),
    camera: svg(`<rect x="14" y="34" width="92" height="62" rx="9" fill="#2b2e36" stroke="#000" stroke-width="3"/><rect x="26" y="24" width="26" height="12" rx="3" fill="#2b2e36" stroke="#000" stroke-width="3"/>
      <circle cx="60" cy="66" r="24" fill="#555a66" stroke="#000" stroke-width="3"/><circle cx="60" cy="66" r="14" fill="#9fd0ea" stroke="#234" stroke-width="2"/><circle cx="54" cy="60" r="4" fill="#fff"/>
      <circle cx="92" cy="46" r="4" fill="#d9534f"/>
      <g transform="rotate(8 126 70)">${paper(108, 44, 44, 52)}<rect x="113" y="49" width="34" height="30" fill="#bfe0f0"/><rect x="124" y="60" width="12" height="12" rx="3" fill="#e6b422"/><rect x="118" y="72" width="24" height="5" fill="#8a623f"/>
      <text x="130" y="91" font-size="9" text-anchor="middle" fill="#333" font-weight="700" font-family="Arial">4:47</text>
      <circle cx="117" cy="56" r="3" fill="#3a2a22"/><rect x="114.2" y="56" width="5.6" height="9" rx="2" fill="#3a2a22"/><rect x="114.8" y="59" width="4.4" height="9" rx="2" fill="#7ec8c0"/>
      <path d="M118 66 L123 62 L121 67 Z" fill="#fff" stroke="#8a8f98" stroke-width=".6"/></g>`),
    receipt: svg(`<path d="M44 8 H116 V104 L107 98 L98 104 L89 98 L80 104 L71 98 L62 104 L53 98 L44 104 Z" fill="#fffdf2" stroke="#8a8a80" stroke-width="2"/>
      <text x="80" y="26" font-size="10" text-anchor="middle" fill="#333" font-weight="700" font-family="Arial">XU DONG CANTEEN</text>
      <path d="M52 34 H108" stroke="#aaa" stroke-dasharray="3 3"/><text x="80" y="52" font-size="15" text-anchor="middle" fill="#8a2a27" font-weight="700" font-family="Arial">4:55 p.m.</text>
      <text x="54" y="70" font-size="10" fill="#333" font-family="Arial">1 milk tea</text><text x="54" y="84" font-size="10" fill="#333" font-family="Arial">Name: Lan</text>`),
    trophy: svg(`<ellipse cx="80" cy="110" rx="46" ry="6" fill="rgba(0,0,0,.15)"/>
      <rect x="56" y="96" width="48" height="12" rx="3" fill="#8a623f" stroke="#4a3220" stroke-width="2"/><rect x="70" y="80" width="20" height="18" fill="#e6b422" stroke="#9a7410" stroke-width="2"/>
      <path d="M50 14 H110 Q112 66 80 82 Q48 66 50 14 Z" fill="#f2c230" stroke="#9a7410" stroke-width="3"/>
      <path d="M50 22 Q24 24 30 46 Q36 60 54 58" fill="none" stroke="#e6b422" stroke-width="8" stroke-linecap="round"/>
      <path d="M110 22 Q122 22 126 28" fill="none" stroke="#e6b422" stroke-width="8" stroke-linecap="round"/><path d="M108 58 Q116 58 120 54" fill="none" stroke="#e6b422" stroke-width="8" stroke-linecap="round"/>
      <path d="M134 40 Q146 52 138 68" fill="none" stroke="#e6b422" stroke-width="8" stroke-linecap="round" transform="rotate(24 138 54) translate(8 10)"/>
      <path d="M124 26 L130 20 M126 32 L134 30 M122 52 L128 58" stroke="#c33" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M62 24 Q60 50 72 64" stroke="#fff6c0" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="112" cy="40" rx="5" ry="7" fill="#f0f0e0" opacity=".8"/>`),
  });
})();
