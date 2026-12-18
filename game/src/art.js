// Procedural SVG art: big expressive characters and bold card icons,
// drawn from shapes only — no image files, no network.
const P = {
  skin: '#f2b183', hair: '#5b3a29', hat: '#f4c542', overall: '#2e7d6b',
  leaf: '#3da35d', leafDark: '#26734a', pink: '#ff7fa5', pinkDark: '#d94f7e',
  cream: '#fff6e3', ink: '#263238', red: '#e4572e', blue: '#1d7fd1', gold: '#f4b400',
};

export function gardenerSvg(mood = 'ready') {
  const mouth = mood === 'hurt' ? 'M86 96 q10 -8 20 0' : 'M84 92 q12 10 24 0';
  return `<svg viewBox="0 0 200 260" class="char gardener" aria-label="You, the gardener">
    <ellipse cx="100" cy="248" rx="62" ry="10" fill="#000" opacity="0.14"/>
    <path d="M62 150 L52 240 h34 l10 -58 10 58 h34 L138 150 Z" fill="${P.overall}"/>
    <rect x="58" y="118" width="84" height="52" rx="14" fill="#ff8a5c"/>
    <rect x="72" y="128" width="56" height="46" rx="8" fill="${P.overall}"/>
    <circle cx="84" cy="138" r="5" fill="${P.gold}"/><circle cx="116" cy="138" r="5" fill="${P.gold}"/>
    <path d="M60 128 Q26 150 34 188" stroke="${P.skin}" stroke-width="17" fill="none" stroke-linecap="round"/>
    <path d="M140 128 Q176 108 172 74" stroke="${P.skin}" stroke-width="17" fill="none" stroke-linecap="round"/>
    <g transform="rotate(-24 172 66)"><path d="M172 66 L196 34 M172 66 L150 36" stroke="#90a4ae" stroke-width="7" stroke-linecap="round"/>
    <circle cx="166" cy="76" r="8" fill="none" stroke="${P.red}" stroke-width="5"/><circle cx="180" cy="76" r="8" fill="none" stroke="${P.red}" stroke-width="5"/></g>
    <circle cx="100" cy="76" r="42" fill="${P.skin}"/>
    <path d="M58 70 Q100 18 142 70 L142 58 Q100 30 58 58Z" fill="${P.hair}"/>
    <ellipse cx="100" cy="44" rx="66" ry="15" fill="${P.hat}"/>
    <path d="M66 44 Q72 8 100 8 Q128 8 134 44Z" fill="${P.hat}"/>
    <rect x="66" y="36" width="68" height="10" fill="${P.pinkDark}"/>
    <circle cx="84" cy="78" r="5" fill="${P.ink}"/><circle cx="116" cy="78" r="5" fill="${P.ink}"/>
    <circle cx="70" cy="90" r="8" fill="${P.pink}" opacity="0.65"/><circle cx="130" cy="90" r="8" fill="${P.pink}" opacity="0.65"/>
    <path d="${mouth}" stroke="${P.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M40 240 h40 l-6 14 h-28Z M120 240 h40 l-6 14 h-28Z" fill="#6d4c2f"/>
  </svg>`;
}

export function bossSvg(id, wilted = false) {
  if (id === 'imp') return impSvg(wilted);
  if (id === 'compost') return compostSvg(wilted);
  return venusSvg(wilted);
}

function venusSvg(wilted) {
  const head = wilted ? '#b98a9a' : P.pink;
  const leaf = wilted ? '#8aa382' : P.leaf;
  const droop = wilted ? 'rotate(14 160 120)' : '';
  return `<svg viewBox="0 0 320 330" class="char boss" aria-label="Madame Venus, giant flytrap">
    <ellipse cx="160" cy="316" rx="105" ry="13" fill="#000" opacity="0.15"/>
    <path d="M84 316 L98 238 h124 l14 78Z" fill="#c96f4a"/><rect x="88" y="222" width="144" height="26" rx="8" fill="#a8542f"/>
    <path d="M160 236 Q146 176 158 128" stroke="${leaf}" stroke-width="24" fill="none" stroke-linecap="round"/>
    <path d="M154 214 Q62 214 30 150 Q116 138 154 188Z" fill="${leaf}"/>
    <path d="M166 202 Q258 200 290 134 Q204 124 168 176Z" fill="${leaf}"/>
    <path d="M66 148 q-16 26 4 40 M254 138 q18 24 0 42" stroke="${leaf}" stroke-width="13" fill="none" stroke-linecap="round"/>
    <g transform="${droop}">
      <path d="M52 118 Q58 22 160 14 Q262 22 268 118 Q214 84 160 88 Q106 84 52 118Z" fill="${head}"/>
      <path d="M52 118 Q106 152 160 148 Q214 152 268 118 Q262 196 160 204 Q58 196 52 118Z" fill="${wilted ? '#a97a8c' : P.pinkDark}"/>
      <ellipse cx="160" cy="126" rx="88" ry="34" fill="#7e2145"/>
      ${teethRow(84, 108, 9, 1)}${teethRow(84, 146, 9, -1)}
      <circle cx="112" cy="62" r="13" fill="#fff"/><circle cx="208" cy="62" r="13" fill="#fff"/>
      <circle cx="116" cy="66" r="6" fill="${P.ink}"/><circle cx="204" cy="66" r="6" fill="${P.ink}"/>
      <path d="M96 44 l-14 -12 M110 40 l-8 -16 M224 44 l14 -12 M210 40 l8 -16" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="82" cy="88" r="11" fill="#ff9ebb"/><circle cx="238" cy="88" r="11" fill="#ff9ebb"/>
      <path d="M236 22 q22 -20 40 -6 q-16 20 -40 6Z" fill="${leaf}"/>
      <circle cx="252" cy="26" r="9" fill="${P.gold}"/>
    </g>
  </svg>`;
}
function teethRow(x, y, n, dir) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const tx = x + i * 19;
    out += `<path d="M${tx} ${y} l8 ${dir * 20} l8 ${-dir * 20}Z" fill="#fff8ec"/>`;
  }
  return out;
}
function impSvg(wilted) {
  const body = wilted ? '#9db38f' : '#6fbf57';
  return `<svg viewBox="0 0 320 330" class="char boss" aria-label="Sprout Imp">
    <ellipse cx="160" cy="316" rx="95" ry="13" fill="#000" opacity="0.15"/>
    <path d="M92 316 L104 244 h112 l12 72Z" fill="#b5651d"/><rect x="96" y="228" width="128" height="24" rx="8" fill="#8a4b12"/>
    <ellipse cx="160" cy="168" rx="78" ry="86" fill="${body}"/>
    <path d="M160 86 Q140 34 96 30 Q118 78 152 92Z M160 84 Q182 28 228 30 Q204 80 168 92Z" fill="${wilted ? '#8aa382' : P.leaf}"/>
    <circle cx="128" cy="150" r="15" fill="#fff"/><circle cx="192" cy="150" r="15" fill="#fff"/>
    <circle cx="132" cy="156" r="7" fill="${P.ink}"/><circle cx="188" cy="156" r="7" fill="${P.ink}"/>
    <path d="M112 126 l34 10 M208 126 l-34 10" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
    <path d="M122 196 Q160 226 198 196 Q186 236 160 236 Q134 236 122 196Z" fill="#33551f"/>
    <path d="M136 204 l8 16 l8 -14 M168 206 l8 14 l8 -16" fill="#fff8ec"/>
    <path d="M88 180 Q40 196 34 240 M232 180 Q282 164 288 118" stroke="${body}" stroke-width="20" fill="none" stroke-linecap="round"/>
    <circle cx="288" cy="108" r="17" fill="#c96f4a"/>
  </svg>`;
}
function compostSvg(wilted) {
  const heap = wilted ? '#a08b6d' : '#7a5a33';
  return `<svg viewBox="0 0 320 330" class="char boss" aria-label="King Compost">
    <ellipse cx="160" cy="316" rx="118" ry="13" fill="#000" opacity="0.15"/>
    <path d="M36 316 Q52 190 118 140 Q160 108 204 140 Q270 192 284 316Z" fill="${heap}"/>
    <path d="M70 280 q30 -26 58 -4 M176 292 q34 -22 62 0 M96 214 q26 -20 52 -2" stroke="#5d4225" stroke-width="12" fill="none" stroke-linecap="round"/>
    <circle cx="96" cy="248" r="14" fill="#e4572e"/><path d="M96 234 q4 -14 18 -16" stroke="${P.leafDark}" stroke-width="6" fill="none"/>
    <path d="M216 238 q26 -8 34 14 q-24 10 -34 -14Z" fill="#f4c542"/>
    <circle cx="126" cy="168" r="16" fill="#fff"/><circle cx="194" cy="168" r="16" fill="#fff"/>
    <circle cx="130" cy="174" r="7" fill="${P.ink}"/><circle cx="190" cy="174" r="7" fill="${P.ink}"/>
    <path d="M104 142 l42 12 M216 142 l-42 12" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/>
    <path d="M116 216 Q160 188 204 216 Q192 252 160 252 Q128 252 116 216Z" fill="#3d2a14"/>
    <path d="M132 210 l9 18 l9 -16 M170 210 l9 16 l9 -18" fill="#fff8ec"/>
    <path d="M112 108 L126 62 L152 96 L172 52 L192 96 L214 64 L214 112Z" fill="${P.gold}" stroke="#c98a00" stroke-width="4"/>
    <circle cx="162" cy="88" r="9" fill="${P.pinkDark}"/>
    <path d="M52 238 Q10 226 8 184 M268 238 Q310 220 312 176" stroke="${heap}" stroke-width="22" fill="none" stroke-linecap="round"/>
  </svg>`;
}

export function plantSvg(bed) {
  if (!bed) return `<svg viewBox="0 0 120 110" class="plant empty"><path d="M30 78 q30 -14 60 0" stroke="#8a5a2b" stroke-width="6" fill="none" stroke-dasharray="3 8" stroke-linecap="round"/><text x="60" y="58" text-anchor="middle" font-size="26" fill="#a9825a">?</text></svg>`;
  const blooming = bed.stage >= bed.need;
  const h = 34 + bed.stage * 20;
  const petal = { sunflower: '#f4b400', chili: '#e4572e', pumpkin: '#f08c1e', mint: '#7fe0c3' }[bed.cardId] || '#ff7fa5';
  let head = '';
  if (blooming) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      head += `<ellipse cx="${60 + Math.cos(a) * 20}" cy="${104 - h + Math.sin(a) * 20}" rx="13" ry="9" fill="${petal}" transform="rotate(${i * 45} ${60 + Math.cos(a) * 20} ${104 - h + Math.sin(a) * 20})"/>`;
    }
    head += `<circle cx="60" cy="${104 - h}" r="14" fill="#7a4a21"/><circle cx="55" cy="${100 - h}" r="3" fill="#263238"/><circle cx="65" cy="${100 - h}" r="3" fill="#263238"/><path d="M52 ${108 - h} q8 7 16 0" stroke="#263238" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  } else if (bed.stage === 0) {
    head = `<ellipse cx="60" cy="${100 - h}" rx="10" ry="13" fill="#b08968"/><path d="M60 ${88 - h} q-2 -12 -14 -14 M60 ${88 - h} q4 -12 16 -12" stroke="${P.leaf}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  } else {
    head = `<circle cx="60" cy="${100 - h}" r="15" fill="${petal}"/><path d="M48 ${96 - h} q12 -16 24 0 q-12 8 -24 0Z" fill="${P.leaf}"/>`;
  }
  return `<svg viewBox="0 0 120 110" class="plant ${blooming ? 'blooming' : ''}">
    <path d="M60 104 Q56 ${104 - h / 2} 60 ${104 - h}" stroke="${P.leafDark}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M58 ${96 - h / 3} Q30 ${88 - h / 3} 26 ${66 - h / 3} Q52 ${66 - h / 3} 58 ${84 - h / 3}Z" fill="${P.leaf}"/>
    <path d="M62 ${90 - h / 3} Q90 ${82 - h / 3} 94 ${60 - h / 3} Q68 ${60 - h / 3} 62 ${78 - h / 3}Z" fill="#57b24a"/>
    ${head}</svg>`;
}

const ICONS = {
  shears: '<path d="M14 14 L44 44 M44 14 L14 44" stroke="#607d8b" stroke-width="6" stroke-linecap="round"/><circle cx="14" cy="48" r="7" fill="none" stroke="#e4572e" stroke-width="5"/><circle cx="44" cy="48" r="7" fill="none" stroke="#e4572e" stroke-width="5"/>',
  spade: '<path d="M30 6 v22" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M16 28 h28 q0 24 -14 28 q-14 -4 -14 -28Z" fill="#78909c"/><path d="M20 6 h20" stroke="#e4572e" stroke-width="7" stroke-linecap="round"/>',
  fork: '<path d="M16 8 v18 M30 8 v18 M44 8 v18 M16 26 q14 10 28 0 M30 32 v22" stroke="#607d8b" stroke-width="6" fill="none" stroke-linecap="round"/>',
  saw: '<path d="M8 40 L46 14 l6 10 L18 50Z" fill="#b0bec5"/><path d="M12 48 l6 -4 4 6 6 -5 4 6 6 -5" stroke="#607d8b" stroke-width="4" fill="none"/><rect x="6" y="40" width="14" height="12" rx="3" fill="#e4572e"/>',
  sunflower: '<g fill="#f4b400"><circle cx="30" cy="12" r="8"/><circle cx="46" cy="22" r="8"/><circle cx="46" cy="40" r="8"/><circle cx="30" cy="50" r="8"/><circle cx="14" cy="40" r="8"/><circle cx="14" cy="22" r="8"/></g><circle cx="30" cy="31" r="13" fill="#7a4a21"/>',
  chili: '<path d="M18 22 Q48 26 44 46 Q30 58 14 44 Q30 40 26 26Z" fill="#e4572e"/><path d="M18 22 q-4 -12 8 -14" stroke="#2e9e4f" stroke-width="6" fill="none" stroke-linecap="round"/>',
  pumpkin: '<ellipse cx="30" cy="36" rx="22" ry="18" fill="#f08c1e"/><path d="M18 22 q-6 14 0 28 M42 22 q6 14 0 28" stroke="#c96a10" stroke-width="4" fill="none"/><path d="M30 18 q2 -10 12 -12" stroke="#2e9e4f" stroke-width="6" fill="none" stroke-linecap="round"/>',
  mint: '<path d="M30 54 V26 M30 34 Q12 34 10 14 Q30 14 30 34 M30 28 Q48 28 50 8 Q30 8 30 28" stroke="#2e9e4f" stroke-width="6" fill="#7fe0c3" stroke-linecap="round"/>',
  can: '<path d="M16 24 h26 l4 28 H20Z" fill="#1d7fd1"/><path d="M16 30 L4 18 M4 18 l-2 8 M42 28 q14 2 10 16" stroke="#1d7fd1" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M2 34 v6 M8 36 v6" stroke="#7cc4ff" stroke-width="4" stroke-linecap="round"/>',
  hose: '<path d="M8 52 Q8 20 34 20 h14" stroke="#2e9e4f" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M48 20 l8 -6 M50 28 l9 -2 M46 12 l6 -7" stroke="#1d7fd1" stroke-width="5" stroke-linecap="round"/>',
  jar: '<path d="M18 14 h24 l3 38 H15Z" fill="#bfe3ff" stroke="#1d7fd1" stroke-width="4"/><path d="M16 34 q8 -6 14 0 q8 6 14 0 v18 H16Z" fill="#1d7fd1"/>',
  bee: '<ellipse cx="30" cy="36" rx="17" ry="14" fill="#f4b400"/><path d="M24 24 v24 M36 24 v24" stroke="#263238" stroke-width="6"/><ellipse cx="20" cy="18" rx="12" ry="7" fill="#dff3ff" opacity="0.9"/><ellipse cx="42" cy="18" rx="12" ry="7" fill="#dff3ff" opacity="0.9"/><circle cx="44" cy="34" r="3" fill="#263238"/>',
  swarm: '<circle cx="20" cy="24" r="11" fill="#f4b400"/><circle cx="42" cy="20" r="10" fill="#f4b400"/><circle cx="32" cy="42" r="12" fill="#f4b400"/><path d="M20 14 v20 M42 11 v18 M32 31 v22" stroke="#263238" stroke-width="5"/><ellipse cx="14" cy="10" rx="9" ry="5" fill="#dff3ff"/><ellipse cx="48" cy="8" rx="9" ry="5" fill="#dff3ff"/>',
  pot: '<path d="M14 20 h32 l-4 30 H18Z" fill="#c96f4a"/><rect x="10" y="12" width="40" height="11" rx="4" fill="#a8542f"/><path d="M22 34 h16" stroke="#8a3f1d" stroke-width="5" stroke-linecap="round"/>',
  thorns: '<path d="M30 54 Q26 30 30 8" stroke="#2e7d32" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M29 40 l-14 -8 M30 28 l14 -9 M30 16 l-12 -7" stroke="#7b4fd0" stroke-width="6" stroke-linecap="round"/>',
  trellis: '<path d="M14 54 V10 M30 54 V10 M46 54 V10 M8 24 h44 M8 40 h44" stroke="#7b4fd0" stroke-width="6" stroke-linecap="round"/><circle cx="22" cy="32" r="6" fill="#ff7fa5"/><circle cx="40" cy="16" r="6" fill="#ff7fa5"/>',
  peel: '<path d="M30 12 q-4 22 -18 32 M30 12 q2 24 -4 40 M30 12 q10 20 22 28" stroke="#f4c542" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M30 12 v-6" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>',
  grounds: '<path d="M14 22 h30 l-4 30 H18Z" fill="#fff"/><path d="M44 28 q12 2 8 12 q-3 8 -12 6" fill="none" stroke="#b08968" stroke-width="5"/><ellipse cx="29" cy="24" rx="13" ry="5" fill="#5d3a1a"/><path d="M24 14 q3 -6 0 -10 M34 14 q3 -6 0 -10" stroke="#b08968" stroke-width="4" fill="none" stroke-linecap="round"/>',
  feast: '<ellipse cx="30" cy="42" rx="24" ry="9" fill="#b0bec5"/><path d="M12 42 a18 14 0 0 1 36 0Z" fill="#f08c1e"/><circle cx="30" cy="24" r="6" fill="#e4572e"/><path d="M30 24 q2 -10 12 -12" stroke="#2e9e4f" stroke-width="5" fill="none"/>',
  tonic: '<path d="M24 16 h12 v8 l6 8 v22 H18 V32 l6 -8Z" fill="#9be15d" stroke="#2e7d32" stroke-width="4"/><rect x="22" y="6" width="16" height="10" rx="3" fill="#e4572e"/><circle cx="30" cy="40" r="6" fill="#2e7d32"/>',
  gloves: '<path d="M18 54 V24 a6 6 0 0 1 12 0 V16 a6 6 0 0 1 12 0 v22 q0 16 -12 16Z" fill="#ff8a5c"/><rect x="16" y="48" width="28" height="9" rx="3" fill="#2e7d6b"/>',
  goldcan: '<path d="M16 24 h26 l4 28 H20Z" fill="#f4b400"/><path d="M16 30 L4 18 M42 28 q14 2 10 16" stroke="#d99a00" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M28 30 l2.5 6 6 .5 -4.5 4 1.5 6 -5.5 -3.5 -5.5 3.5 1.5 -6 -4.5 -4 6 -.5Z" fill="#fff3c4"/>',
  chime: '<path d="M10 12 h40" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><path d="M18 12 v24 M30 12 v32 M42 12 v24" stroke="#90a4ae" stroke-width="7" stroke-linecap="round"/><circle cx="30" cy="50" r="6" fill="#ff7fa5"/>',
  hive: '<path d="M16 20 q14 -12 28 0 l-3 30 H19Z" fill="#f4b400"/><path d="M15 30 h30 M17 42 h26" stroke="#c98a00" stroke-width="5"/><circle cx="30" cy="38" r="6" fill="#7a4a21"/>',
  bin: '<path d="M14 18 h32 l-4 36 H18Z" fill="#2e7d6b"/><rect x="10" y="10" width="40" height="10" rx="4" fill="#1f5c4f"/><path d="M30 44 q-12 -4 -12 -18 q14 0 12 18 M30 44 q12 -4 12 -18 q-14 0 -12 18" fill="#7fe0c3"/>',
  apron: '<path d="M20 10 h20 l6 44 H14Z" fill="#7b4fd0"/><path d="M20 10 q10 12 20 0" fill="none" stroke="#5e35b1" stroke-width="6"/><path d="M24 34 l-8 -6 M36 34 l8 -6 M30 46 v-14" stroke="#d9c8ff" stroke-width="5" stroke-linecap="round"/>',
  boots: '<path d="M16 8 h16 v28 l14 6 v12 H16Z" fill="#6d4c2f"/><rect x="14" y="48" width="34" height="8" rx="3" fill="#4e342e"/>',
  sunlamp: '<circle cx="30" cy="28" r="14" fill="#f4b400"/><path d="M30 6 v6 M30 44 v6 M8 28 h6 M46 28 h6 M14 12 l4 4 M42 40 l4 4 M46 12 l-4 4 M18 40 l-4 4" stroke="#f4b400" stroke-width="5" stroke-linecap="round"/>',
  sun: '<circle cx="30" cy="30" r="15" fill="#f4b400"/><path d="M30 4 v8 M30 48 v8 M4 30 h8 M48 30 h8 M12 12 l6 6 M42 42 l6 6 M48 12 l-6 6 M18 42 l-6 6" stroke="#f4b400" stroke-width="6" stroke-linecap="round"/>',
  rain: '<path d="M16 34 a12 10 0 0 1 4 -19 a14 12 0 0 1 24 4 a10 9 0 0 1 -2 15Z" fill="#90caf9"/><path d="M18 42 l-3 10 M30 42 l-3 10 M42 42 l-3 10" stroke="#1d7fd1" stroke-width="6" stroke-linecap="round"/>',
  wind: '<path d="M6 22 h30 a8 8 0 1 0 -8 -8 M6 36 h38 a8 8 0 1 1 -8 8 M6 50 h20" stroke="#26a6a0" stroke-width="6" fill="none" stroke-linecap="round"/>',
  fang: '<path d="M14 10 h32 q0 20 -16 20 q-16 0 -16 -20Z" fill="#7e2145"/><path d="M20 14 l5 18 l6 -16 M34 16 l5 14 l5 -16" fill="#fff8ec"/>',
  spore: '<circle cx="22" cy="24" r="11" fill="#9be15d"/><circle cx="42" cy="20" r="8" fill="#7bc950"/><circle cx="34" cy="42" r="10" fill="#b5e48c"/><circle cx="20" cy="22" r="3" fill="#2e7d32"/><circle cx="36" cy="40" r="3" fill="#2e7d32"/>',
  boot: '<path d="M18 6 h20 v26 l16 8 v14 H18Z" fill="#8a5a2b"/><rect x="14" y="48" width="42" height="8" rx="3" fill="#5d3a1a"/>',
  leafshield: '<path d="M30 54 Q8 44 10 12 Q42 8 50 14 Q50 46 30 54Z" fill="#3da35d"/><path d="M16 48 Q30 30 44 16" stroke="#26734a" stroke-width="5" fill="none"/>',
  heart: '<path d="M30 52 Q6 34 10 18 Q14 6 30 16 Q46 6 50 18 Q54 34 30 52Z" fill="#ff5c7a"/>',
  shield: '<path d="M30 6 L50 14 V30 Q50 48 30 56 Q10 48 10 30 V14Z" fill="#7b4fd0"/><path d="M30 14 L42 19 V30 Q42 42 30 48 Q18 42 18 30 V19Z" fill="#b39ddb"/>',
  poison: '<circle cx="30" cy="34" r="16" fill="#7bc950"/><circle cx="24" cy="28" r="4" fill="#dff5c8"/><path d="M30 18 q0 -10 10 -12" stroke="#2e7d32" stroke-width="5" fill="none"/>',
};
export function iconSvg(name, cls = 'icon') {
  return `<svg viewBox="0 0 60 60" class="${cls}" aria-hidden="true">${ICONS[name] || ICONS.sun}</svg>`;
}
