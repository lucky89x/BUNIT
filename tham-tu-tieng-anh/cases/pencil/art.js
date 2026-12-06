// Case "The Red Pencil Case" — pictures of the clues, shown in the notebook and in some challenges.
var TT = globalThis.TT = globalThis.TT || {};
TT.art = TT.art || {};
TT.art.clues = TT.art.clues || {};

(function () {
  const svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">${inner}</svg>`;
  // A cat's face in a round sticker.
  const cat = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#c9c2b0" stroke-width="1.5"/>
    <path d="M${cx - r * 0.62} ${cy - r * 0.1} L${cx - r * 0.55} ${cy - r * 0.78} L${cx - r * 0.12} ${cy - r * 0.42} Z M${cx + r * 0.62} ${cy - r * 0.1} L${cx + r * 0.55} ${cy - r * 0.78} L${cx + r * 0.12} ${cy - r * 0.42} Z" fill="#f2a03d"/>
    <circle cx="${cx}" cy="${cy + r * 0.08}" r="${r * 0.58}" fill="#f2a03d"/>
    <circle cx="${cx - r * 0.24}" cy="${cy}" r="${r * 0.09}" fill="#2a2a2a"/><circle cx="${cx + r * 0.24}" cy="${cy}" r="${r * 0.09}" fill="#2a2a2a"/>
    <path d="M${cx - r * 0.1} ${cy + r * 0.2} L${cx + r * 0.1} ${cy + r * 0.2} L${cx} ${cy + r * 0.32} Z" fill="#d9534f"/>
    <path d="M${cx - r * 0.2} ${cy + r * 0.44} Q${cx} ${cy + r * 0.56} ${cx + r * 0.2} ${cy + r * 0.44}" stroke="#2a2a2a" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
  // A red pencil case with a zip, lying flat.
  const pencilCase = (x, y, w, h) => `<ellipse cx="${x + w / 2}" cy="${y + h + 6}" rx="${w / 2}" ry="6" fill="rgba(0,0,0,.15)"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h * 0.3}" fill="#d64545" stroke="#8f2f2c" stroke-width="3"/>
    <path d="M${x + 8} ${y + 9} H${x + w - 10}" stroke="#f6f1e3" stroke-width="3" stroke-dasharray="4 3" stroke-linecap="round"/>
    <rect x="${x + w - 16}" y="${y + 4}" width="9" height="10" rx="2" fill="#e7c36a" stroke="#8a6a1c" stroke-width="1.5"/>
    <path d="M${x + 10} ${y + h - 9} H${x + w * 0.5}" stroke="rgba(255,255,255,.3)" stroke-width="4" stroke-linecap="round"/>`;

  Object.assign(TT.art.clues, {
    pc_sticker: svg(`<rect x="24" y="14" width="112" height="94" rx="5" fill="#5b84bd" stroke="#2f4a7a" stroke-width="3"/>
      <rect x="24" y="14" width="12" height="94" fill="#2f4a7a"/>
      <rect x="52" y="24" width="70" height="20" rx="3" fill="#fffdf2"/><text x="87" y="39" font-size="12" text-anchor="middle" fill="#2a2a2a" font-weight="700" font-family="Arial">LAN — 6A</text>
      ${cat(64, 74, 17)}${cat(106, 66, 13)}${cat(100, 94, 10)}`),
    pc_timetable: svg(`<rect x="26" y="8" width="108" height="104" rx="3" fill="#fffdf2" stroke="#8a8a80" stroke-width="2"/><circle cx="80" cy="13" r="5" fill="#d9534f"/>
      <rect x="32" y="22" width="96" height="16" rx="2" fill="#3f7fd6"/><text x="80" y="34" font-size="11" text-anchor="middle" fill="#fff" font-weight="700" font-family="Arial">6A — MONDAY</text>
      ${[['7:30', 'Maths'], ['8:20', 'English'], ['9:05', 'Break'], ['9:25', 'PE'], ['10:15', 'Science']].map((r, i) =>
        `<rect x="32" y="${42 + i * 13}" width="96" height="12" fill="${i === 2 ? '#ffe9a8' : i % 2 ? '#f1ede0' : '#fffdf2'}"/><text x="38" y="${51.5 + i * 13}" font-size="9.5" fill="#333" font-family="Arial">${r[0]}</text><text x="72" y="${51.5 + i * 13}" font-size="9.5" fill="#333" font-weight="700" font-family="Arial">${r[1]}</text>`).join('')}`),
    pc_found: svg(`${pencilCase(18, 40, 124, 48)}${cat(62, 66, 16)}`),
    pc_minh: svg(`${pencilCase(18, 40, 124, 48)}
      <rect x="44" y="56" width="52" height="18" rx="3" fill="#fffdf2" stroke="#b9b2a0"/><text x="70" y="69.5" font-size="12" text-anchor="middle" fill="#2a2a2a" font-weight="700" font-family="Arial">MINH</text>`),
  });
})();
