// Scenes 3-5, painted fresh on canvas: Night Market, Botanical Glasshouse, Coral Reef.
import { skyGrad, circle, ellipse, rrect, poly, line, text, glow, cloud, star, pine, leafTree, lantern, fishShape, flower, grassTuft, sparkleField, vignette } from './art.js';
import { makeRng, rngRange } from './rng.js';

function awning(c, x, y, w, colA, colB) {
  for (let i = 0; i < 6; i++) {
    const sx = x + i * w / 6;
    poly(c, [[sx, y], [sx + w / 6, y], [sx + w / 6 - 4, y + 26], [sx + 4, y + 26]], i % 2 ? colB : colA);
    circle(c, sx + w / 12, y + 27, w / 12 - 1, i % 2 ? colB : colA);
  }
}
function stall(c, x, y, w, awnA, awnB, body) {
  rrect(c, x + 8, y + 70, w - 16, 92, 4, body);
  rrect(c, x, y + 62, w, 16, 4, '#7a4a2a');
  line(c, x + 10, y + 26, x + 10, y + 164, '#5b3a26', 6); line(c, x + w - 10, y + 26, x + w - 10, y + 164, '#5b3a26', 6);
  awning(c, x - 6, y, w + 12, awnA, awnB);
  for (let i = 1; i < 5; i++) line(c, x + 8 + i * (w - 16) / 5, y + 82, x + 8 + i * (w - 16) / 5, y + 158, 'rgba(0,0,0,.22)', 2.4);
  for (let i = 0; i < 8; i++) circle(c, x + 18 + i * (w - 36) / 7, y + 86 + Math.sin(i / 7 * Math.PI) * 9, 4.6, ['#ffb45e', '#ff8ab0', '#7ad0c2'][i % 3]);
}
export function paintMarket(c, alt, seed) {
  const W = 580, H = 504, rng = makeRng(seed + 37);
  skyGrad(c, W, H, [[0, '#171233'], [0.5, '#33235e'], [0.78, '#5e3560'], [1, '#2a1c3e']]);
  sparkleField(c, rng, W, 240, 90, 'rgba(255,244,214,.85)');
  glow(c, 512, 66, 66, 'rgba(240,240,255,.35)'); circle(c, 512, 66, 26, '#f4f0dc'); circle(c, 500, 58, 22, '#241a4a');
  // rooftops silhouette
  poly(c, [[0, 210], [70, 160], [150, 210], [230, 150], [330, 210], [420, 158], [510, 210], [580, 170], [580, 280], [0, 280]], '#241a44');
  for (let i = 0; i < 22; i++) rrect(c, 16 + rng() * 540, 196 + rng() * 56, 10, 13, 2, rng() > 0.4 ? 'rgba(255,205,110,.9)' : 'rgba(120,130,180,.5)');
  // string lanterns (difference: lantern-colour, middle one)
  const cols = ['#ff7a59', '#ffb45e', '#ff5e7a', '#7ad0c2', '#ffb45e', '#ff7a59', '#c99aff'];
  c.strokeStyle = 'rgba(20,14,40,.9)'; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(-6, 96); c.quadraticCurveTo(290, 168, 586, 88); c.stroke();
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7, x = -6 + t * 592, y = 96 + (168 - 96) * 2 * t * (1 - t) + (88 - 96) * t * t + 26;
    line(c, x, y - 24, x, y - 12, '#171233', 2.4);
    lantern(c, x, y, 15, i === 3 && alt.has('lantern-colour') ? '#5ec8ff' : cols[i]);
  }
  // ground
  poly(c, [[0, 428], [580, 420], [580, 504], [0, 504]], '#3a2a4e');
  for (let i = 0; i < 40; i++) ellipse(c, rng() * W, 436 + rng() * 62, rngRange(rng, 14, 34), 5, 'rgba(255,200,150,.07)');
  // left stall: fruit (difference: missing-melon)
  stall(c, 26, 252, 168, '#c94f42', '#fdf0d8', '#6e4630');
  rrect(c, 44, 300, 58, 30, 4, '#8a5a34'); rrect(c, 112, 300, 58, 30, 4, '#8a5a34');
  for (let i = 0; i < 7; i++) circle(c, 54 + (i % 4) * 15, 296 - Math.floor(i / 4) * 12, 8.5, i % 2 ? '#ff9a3c' : '#ffb45e');
  for (let i = 0; i < 7; i++) circle(c, 122 + (i % 4) * 15, 296 - Math.floor(i / 4) * 12, 8.5, i % 2 ? '#c94f6e' : '#e86a8a');
  if (!alt.has('missing-melon')) { ellipse(c, 76, 362, 30, 21, '#2e7d4f'); c.strokeStyle = '#1f5c38'; c.lineWidth = 3; for (const dx of [-16, 0, 16]) { c.beginPath(); c.ellipse(76 + dx / 2, 362, 10, 20, 0, 0, 7); c.stroke(); } }
  ellipse(c, 140, 364, 26, 18, '#e8a13c'); line(c, 140, 346, 146, 336, '#2e7d4f', 4);
  lantern(c, 44, 292, 10, '#ffb45e'); lantern(c, 178, 292, 10, '#ff7a59');
  // centre noodle stall (differences: noodle-sign, steam-swirl)
  stall(c, 212, 238, 176, '#1f8a8a', '#fdf0d8', '#5e3a4e');
  rrect(c, 238, 262, 124, 34, 6, '#2a1c3e'); rrect(c, 242, 266, 116, 26, 4, '#fdf0d8');
  text(c, alt.has('noodle-sign') ? 'DUMPLINGS' : 'NOODLES', 300, 280, alt.has('noodle-sign') ? 19 : 23, '#8e3b34');
  ellipse(c, 262, 352, 34, 15, '#fdf6e3'); ellipse(c, 262, 346, 30, 11, '#f2c46e');
  c.strokeStyle = '#e8a13c'; c.lineWidth = 3;
  for (const dx of [-14, 0, 14]) { c.beginPath(); c.arc(262 + dx, 344, 8, Math.PI, 0); c.stroke(); }
  line(c, 286, 340, 316, 316, '#7a4a2a', 3.4); line(c, 292, 346, 320, 324, '#7a4a2a', 3.4);
  if (!alt.has('steam-swirl')) {
    c.strokeStyle = 'rgba(255,250,240,.85)'; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(252, 330); c.quadraticCurveTo(240, 314, 254, 302); c.quadraticCurveTo(266, 292, 258, 282); c.stroke();
    c.beginPath(); c.moveTo(276, 330); c.quadraticCurveTo(288, 316, 276, 304); c.stroke();
  }
  rrect(c, 322, 330, 44, 34, 5, '#33415e'); ellipse(c, 344, 330, 24, 7, '#aebfd2');
  circle(c, 344, 322, 5, '#e8b34b');
  lantern(c, 228, 330, 11, '#ff5e7a'); lantern(c, 374, 330, 11, '#7ad0c2');
  // right stall: toys & balloons (difference: balloon-count)
  stall(c, 408, 252, 152, '#7a4a9e', '#fdf0d8', '#4e3a5e');
  for (let i = 0; i < 5; i++) { const x = 432 + i * 28; circle(c, x, 330, 13, ['#ff7a59', '#ffb45e', '#7ad0c2', '#ff5e7a', '#c99aff'][i]); star(c, x, 330, 6, 'rgba(255,255,255,.85)'); }
  rrect(c, 428, 362, 34, 34, 4, '#c94f42'); text(c, 'A', 445, 380, 22, '#fdf0d8');
  rrect(c, 466, 362, 34, 34, 4, '#1f8a8a'); text(c, 'B', 483, 380, 22, '#fdf0d8');
  rrect(c, 504, 362, 34, 34, 4, '#e8a13c'); text(c, alt.has('toy-block') ? 'C' : '★', 521, 380, 20, '#fdf0d8');
  const balloons = alt.has('balloon-count') ? 2 : 3;
  const bcols = ['#ff5e7a', '#5ec8ff', '#ffd94d'];
  for (let i = 0; i < balloons; i++) {
    const x = 512 + i * 26 - 20, y = 196 - (i % 2) * 22;
    line(c, 500, 268, x, y + 24, 'rgba(253,240,216,.7)', 1.8);
    ellipse(c, x, y, 17, 21, bcols[i]); ellipse(c, x - 6, y - 8, 5, 8, 'rgba(255,255,255,.55)');
    poly(c, [[x - 4, y + 20], [x + 4, y + 20], [x, y + 27]], bcols[i]);
  }
  // cat on crates (difference: cat-position is tail side / stripe)
  rrect(c, 176, 430, 52, 40, 4, '#7a4a2a'); rrect(c, 184, 402, 40, 30, 4, '#8a5a34');
  const cx = 204, cy = 392;
  ellipse(c, cx, cy, 20, 13, '#e8913c'); circle(c, cx - 16, cy - 10, 11, '#f0a04a');
  poly(c, [[cx - 25, cy - 16], [cx - 21, cy - 27], [cx - 14, cy - 18]], '#e8913c');
  poly(c, [[cx - 12, cy - 18], [cx - 6, cy - 27], [cx - 3, cy - 15]], '#e8913c');
  circle(c, cx - 19, cy - 11, 2.2, '#22304e'); circle(c, cx - 12, cy - 11, 2.2, '#22304e');
  c.strokeStyle = '#e8913c'; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(cx + 18, cy + 4);
  if (alt.has('cat-tail')) c.quadraticCurveTo(cx + 38, cy + 10, cx + 34, cy - 14);
  else c.quadraticCurveTo(cx + 38, cy - 2, cx + 30, cy - 24);
  c.stroke();
  rrect(c, cx - 22, cy - 2, 12, 6, 3, '#c94f42');
  // price tag + extra star (differences: price-tag)
  rrect(c, 96, 404, 52, 26, 5, '#fdf0d8'); text(c, alt.has('price-tag') ? '3 coins' : '5 coins', 122, 418, 15, '#8e3b34');
  if (alt.has('extra-star')) star(c, 392, 120, 11, '#ffe9a8');
  else star(c, 392, 120, 4, 'rgba(255,233,168,.6)');
  vignette(c, W, H);
}

export function paintGlasshouse(c, alt, seed) {
  const W = 580, H = 504, rng = makeRng(seed + 41);
  skyGrad(c, W, H, [[0, '#bfe3d8'], [0.55, '#e6f2df'], [1, '#cfe3c2']]);
  glow(c, 470, 84, 90, 'rgba(255,240,180,.6)'); circle(c, 470, 84, 30, '#fff3c4');
  cloud(c, 130, 80, 0.85, 'rgba(255,255,255,.9)'); cloud(c, 330, 56, 0.65, 'rgba(255,255,255,.85)');
  // arched glasshouse frame
  c.strokeStyle = 'rgba(70,110,95,.85)'; c.lineWidth = 7;
  c.beginPath(); c.moveTo(36, 470); c.lineTo(36, 210); c.quadraticCurveTo(36, 40, 290, 34); c.quadraticCurveTo(544, 40, 544, 210); c.lineTo(544, 470); c.stroke();
  c.lineWidth = 3.4; c.strokeStyle = 'rgba(70,110,95,.5)';
  for (const x of [128, 218, 362, 452]) { c.beginPath(); c.moveTo(x, 470); c.lineTo(x, 96 + Math.abs(x - 290) * 0.28); c.stroke(); }
  for (const y of [150, 250, 350]) { c.beginPath(); c.moveTo(36, y); c.quadraticCurveTo(290, y - 34, 544, y); c.stroke(); }
  poly(c, [[0, 452], [580, 452], [580, 504], [0, 504]], '#8a6a4a');
  for (let x = 0; x < 580; x += 58) line(c, x, 452, x - 18, 504, 'rgba(90,60,35,.55)', 3);
  // back trees through glass
  leafTree(c, 96, 420, 1.25, '#2e7d4f', '#46a05e'); leafTree(c, 492, 424, 1.15, '#256b46', '#37915a');
  pine(c, 180, 428, 1.5, '#1f5c46'); pine(c, 410, 430, 1.35, '#1f5c46');
  // fountain centre (difference: fountain-fish)
  ellipse(c, 290, 448, 104, 26, '#7fb8c9'); ellipse(c, 290, 442, 92, 20, '#a8d8e8');
  rrect(c, 278, 372, 24, 62, 6, '#9db2a8'); ellipse(c, 290, 374, 44, 12, '#b8ccc2'); ellipse(c, 290, 370, 36, 9, '#a8d8e8');
  circle(c, 290, 348, 11, '#9db2a8');
  c.strokeStyle = 'rgba(140,210,235,.9)'; c.lineWidth = 3.4; c.lineCap = 'round';
  for (const dx of [-52, -26, 0, 26, 52]) { c.beginPath(); c.moveTo(290, 344); c.quadraticCurveTo(290 + dx * 0.7, 316, 290 + dx * 1.35, 438); c.stroke(); }
  if (!alt.has('fountain-fish')) fishShape(c, 248, 444, 0.62, '#ff9a3c', 1, '#fdf0d8');
  fishShape(c, 332, 448, 0.55, '#ff7a59', -1, '#fdf0d8');
  if (!alt.has('fountain-frog')) {
    ellipse(c, 358, 440, 15, 10, '#46a05e'); circle(c, 350, 430, 6, '#46a05e'); circle(c, 364, 430, 6, '#46a05e');
    circle(c, 350, 429, 2.6, '#ffffff'); circle(c, 364, 429, 2.6, '#ffffff');
    circle(c, 350, 429, 1.3, '#22304e'); circle(c, 364, 429, 1.3, '#22304e');
    c.strokeStyle = '#256b46'; c.lineWidth = 2.2; c.beginPath(); c.arc(357, 440, 7, 0.3, Math.PI - 0.3); c.stroke();
  }
  // flower beds (difference: flower-colour, left bed)
  for (const [bx, cols] of [[70, alt.has('flower-colour') ? ['#5ec8ff', '#c99aff', '#fdf0d8'] : ['#ff5e7a', '#ffb45e', '#ff8ab0']],
                            [430, ['#c99aff', '#ff5e7a', '#ffd94d']]]) {
    ellipse(c, bx + 40, 470, 62, 17, '#4a7a4e');
    for (let i = 0; i < 16; i++) {
      const x = bx + rng() * 84, y = 448 + rng() * 30;
      line(c, x, y + 12, x, y, '#2e7d4f', 2.4); flower(c, x, y, 0.95, cols[i % 3]);
    }
  }
  // potted plants + watering can (difference: watering-can)
  for (const [x, s] of [[150, 1], [404, 0.9]]) {
    poly(c, [[x - 24 * s, 430], [x + 24 * s, 430], [x + 17 * s, 466], [x - 17 * s, 466]], '#b5633c');
    rrect(c, x - 27 * s, 420, 54 * s, 13, 4, '#c9744a');
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.36;
      ellipse(c, x + Math.cos(a) * 30 * s, 414 + Math.sin(a) * 34 * s, 17 * s, 7 * s, i % 2 ? '#37915a' : '#2e7d4f', a);
    }
  }
  if (!alt.has('watering-can')) {
    rrect(c, 186, 440, 40, 30, 7, '#1f8a8a'); poly(c, [[186, 448], [158, 430], [152, 440], [186, 462]], '#17706f');
    c.strokeStyle = '#17706f'; c.lineWidth = 5; c.beginPath(); c.arc(206, 438, 15, Math.PI, 0); c.stroke();
    circle(c, 150, 434, 6, '#e8b34b');
  }
  // hanging baskets (difference: basket-count via missing right basket flowers? use sign instead)
  for (const x of [140, 290, 440]) {
    line(c, x, 66 + Math.abs(x - 290) * 0.12, x, 128, '#5b3a26', 2.6);
    poly(c, [[x - 30, 128], [x + 30, 128], [x + 20, 152], [x - 20, 152]], '#8a5a34');
    for (let i = 0; i < 6; i++) flower(c, x - 24 + i * 10, 122 - (i % 2) * 7, 0.8, ['#ff5e7a', '#ffb45e', '#c99aff'][i % 3]);
    for (const dx of [-22, 0, 22]) { c.strokeStyle = '#37915a'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x + dx, 140); c.quadraticCurveTo(x + dx + 6, 168, x + dx - 2, 188); c.stroke(); }
  }
  // butterflies (difference: butterfly-wing), bird (difference: glass-bird), sign (difference: fern-sign), bench book (difference: bench-book)
  function butterfly(x, y, colA, colB) {
    ellipse(c, x - 11, y - 6, 12, 8, colA, -0.6); ellipse(c, x + 11, y - 6, 12, 8, colB, 0.6);
    ellipse(c, x - 9, y + 7, 9, 6, colA, 0.5); ellipse(c, x + 9, y + 7, 9, 6, colB, -0.5);
    ellipse(c, x, y, 3.4, 11, '#33415e'); line(c, x, y - 10, x - 8, y - 20, '#33415e', 1.8); line(c, x, y - 10, x + 8, y - 20, '#33415e', 1.8);
  }
  butterfly(212, 216, '#ff8ab0', alt.has('butterfly-wing') ? '#5ec8ff' : '#ff8ab0');
  butterfly(392, 262, '#c99aff', '#c99aff'); butterfly(96, 300, '#ffb45e', '#ffb45e');
  if (!alt.has('glass-bird')) {
    ellipse(c, 486, 238, 17, 12, '#5ec8ff', -0.3); circle(c, 500, 228, 9, '#7ad0ff');
    poly(c, [[508, 228], [520, 232], [508, 236]], '#e8a13c'); circle(c, 502, 226, 2.2, '#22304e');
    ellipse(c, 484, 240, 11, 6, '#2e8ac9', -0.5); poly(c, [[470, 244], [452, 254], [472, 252]], '#2e8ac9');
    line(c, 486, 250, 486, 262, '#7a4a2a', 2.6);
  }
  rrect(c, 66, 348, 86, 30, 5, '#5e4630'); text(c, alt.has('fern-sign') ? 'FERNS →' : 'FERNS ←', 109, 364, 17, '#fdf0d8');
  rrect(c, 96, 378, 8, 34, 3, '#5b3a26');
  // bench with book
  rrect(c, 436, 398, 104, 12, 4, '#7a4a2a'); rrect(c, 436, 372, 104, 10, 4, '#8a5a34');
  line(c, 448, 410, 448, 438, '#33415e', 6); line(c, 528, 410, 528, 438, '#33415e', 6);
  if (!alt.has('bench-book')) { rrect(c, 472, 382, 34, 14, 2, '#c94f42'); rrect(c, 476, 385, 26, 8, 1, '#fdf6e3'); }
  else { rrect(c, 472, 382, 34, 14, 2, '#1f8a8a'); rrect(c, 476, 385, 26, 8, 1, '#fdf6e3'); }
  // sunbeam + spores
  poly(c, [[380, 40], [470, 40], [340, 452], [240, 452]], 'rgba(255,244,190,.13)');
  sparkleField(c, rng, W, 420, 36, 'rgba(255,250,220,.65)');
  vignette(c, W, H);
}

export function paintReef(c, alt, seed) {
  const W = 580, H = 504, rng = makeRng(seed + 53);
  skyGrad(c, W, H, [[0, '#2e9ec9'], [0.4, '#1f7aa8'], [0.75, '#14567e'], [1, '#0d3d5e']]);
  for (const [x, w] of [[70, 60], [210, 84], [380, 70], [500, 52]]) {
    poly(c, [[x, 0], [x + w, 0], [x + w + 70, 504], [x + 30, 504]], 'rgba(190,240,255,.10)');
  }
  ellipse(c, 290, -26, 330, 52, 'rgba(220,250,255,.5)');
  // distant reef silhouettes + sand
  poly(c, [[0, 392], [90, 330], [190, 382], [300, 340], [420, 388], [580, 348], [580, 504], [0, 504]], '#14506e');
  poly(c, [[0, 448], [160, 428], [340, 446], [580, 430], [580, 504], [0, 504]], '#e8d29a');
  for (let i = 0; i < 50; i++) ellipse(c, rng() * W, 452 + rng() * 46, rngRange(rng, 8, 26), 3.4, 'rgba(180,150,90,.35)');
  // corals
  function coral(x, y, s, col) {
    c.strokeStyle = col; c.lineCap = 'round';
    for (const [dx, dy, w] of [[0, -58, 11], [-24, -42, 9], [24, -46, 9], [-40, -24, 7], [40, -26, 7]]) {
      c.lineWidth = w * s; c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + dx * s * 0.4, y + dy * s * 0.6, x + dx * s, y + dy * s); c.stroke();
      circle(c, x + dx * s, y + dy * s, w * s * 0.62, col);
    }
  }
  coral(74, 462, 1.15, '#ff7a8a'); coral(516, 466, 1.05, '#ff9a5e'); coral(168, 476, 0.8, '#c99aff');
  for (const [x, col] of [[118, '#ffb45e'], [452, '#ff5e7a'], [262, '#7ad0c2']]) {
    for (let i = 0; i < 5; i++) ellipse(c, x + (i - 2) * 13, 468 - Math.abs(i - 2) * -4, 9, 16, col);
  }
  // seaweed (difference: seaweed-height, right clump shorter)
  function weed(x, hgt, col) {
    c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round';
    for (const dx of [-14, 0, 14]) {
      c.beginPath(); c.moveTo(x + dx, 478);
      c.bezierCurveTo(x + dx - 16, 478 - hgt * 0.4, x + dx + 16, 478 - hgt * 0.7, x + dx - 6, 478 - hgt); c.stroke();
    }
  }
  weed(36, 150, '#1f8a5e'); weed(548, alt.has('seaweed-height') ? 78 : 138, '#1f8a5e'); weed(212, 92, '#27a06e');
  // turtle (difference: turtle-spots)
  const tx = 392, ty = 168;
  ellipse(c, tx - 52, ty + 22, 26, 11, '#3f9e7a', 0.7); ellipse(c, tx + 46, ty + 26, 26, 11, '#3f9e7a', -0.6);
  ellipse(c, tx + 52, ty - 20, 22, 10, '#46b086', -0.8);
  ellipse(c, tx, ty, 62, 42, '#2e7d5e'); ellipse(c, tx, ty - 4, 50, 33, '#46a07a');
  c.strokeStyle = 'rgba(20,70,50,.55)'; c.lineWidth = 3;
  for (const dx of [-30, 0, 30]) { c.beginPath(); c.ellipse(tx + dx, ty - 4, 15, 30, 0, 0, 7); c.stroke(); }
  if (!alt.has('turtle-spots')) { circle(c, tx - 18, ty - 18, 6, '#ffd94d'); circle(c, tx + 16, ty + 8, 5, '#ffd94d'); circle(c, tx + 30, ty - 16, 4.4, '#ffd94d'); }
  circle(c, tx + 72, ty - 8, 16, '#46b086'); circle(c, tx + 78, ty - 12, 3, '#12303e');
  c.strokeStyle = '#12303e'; c.lineWidth = 2.4; c.beginPath(); c.arc(tx + 80, ty - 2, 6, 0.2, 1.6); c.stroke();
  // fish school (difference: school-fish, one missing) + clownfish (difference: clown-stripe)
  const school = [[120, 120], [162, 96], [204, 122], [146, 152], [196, 160], [238, 104]];
  school.forEach(([x, y], i) => { if (!(alt.has('school-fish') && i === 4)) fishShape(c, x, y, 0.72, i % 2 ? '#ffd94d' : '#ffb45e', 1, '#2e7aa8'); });
  fishShape(c, 116, 300, 1.05, '#ff8a3c', 1, alt.has('clown-stripe') ? '#33415e' : '#ffffff');
  fishShape(c, 486, 292, 0.9, '#5ec8ff', -1, '#fdf0d8');
  fishShape(c, 300, 92, 0.66, '#ff8ab0', 1, '#8e3b6e');
  // treasure chest (difference: chest-gem)
  rrect(c, 268, 404, 96, 56, 7, '#7a4a2a');
  c.fillStyle = '#8a5a34'; c.beginPath(); c.ellipse(316, 406, 48, 26, 0, Math.PI, 0); c.fill();
  rrect(c, 268, 400, 96, 12, 4, '#5b3a26'); rrect(c, 306, 392, 20, 34, 4, '#e8b34b');
  circle(c, 316, 412, 6, '#8a6a1e');
  for (let i = 0; i < 9; i++) circle(c, 282 + i * 9, 398 - (i % 3) * 4, 6.5, '#ffd94d');
  if (!alt.has('chest-gem')) { poly(c, [[316, 372], [330, 386], [316, 402], [302, 386]], '#ff5e7a'); poly(c, [[316, 372], [324, 386], [316, 402], [308, 386]], '#ff8aa0'); }
  glow(c, 316, 392, 52, 'rgba(255,217,77,.28)');
  // anchor + starfish (difference: starfish-colour) + shells
  c.strokeStyle = '#3d4a5e'; c.lineWidth = 9; c.lineCap = 'round';
  c.beginPath(); c.moveTo(452, 396); c.lineTo(452, 462); c.stroke();
  c.beginPath(); c.arc(452, 446, 30, 0.25, Math.PI - 0.25); c.stroke();
  circle(c, 452, 388, 11, 'rgba(0,0,0,0)'); c.lineWidth = 6; c.beginPath(); c.arc(452, 388, 11, 0, 7); c.stroke();
  line(c, 424, 412, 480, 412, '#3d4a5e', 8);
  star(c, 196, 462, 21, alt.has('starfish-colour') ? '#5ec8ff' : '#ff9a5e');
  circle(c, 196, 462, 4, 'rgba(255,255,255,.7)');
  for (const [x, y] of [[96, 482], [380, 480], [520, 486]]) {
    c.fillStyle = '#f6d8e8'; c.beginPath(); c.ellipse(x, y, 15, 10, 0, Math.PI, 0); c.fill();
    c.strokeStyle = 'rgba(190,130,170,.7)'; c.lineWidth = 2;
    for (const dx of [-8, 0, 8]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx, y - 10); c.stroke(); }
  }
  // bubbles (difference: bubble-count, big bubble) + jellyfish (difference: jellyfish)
  for (let i = 0; i < 26; i++) {
    const x = rng() * W, y = rng() * 420, r = rngRange(rng, 2.5, 7);
    c.strokeStyle = 'rgba(220,250,255,.75)'; c.lineWidth = 1.8;
    c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); circle(c, x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,.9)');
  }
  if (!alt.has('big-bubble')) {
    c.strokeStyle = 'rgba(220,250,255,.9)'; c.lineWidth = 3;
    c.beginPath(); c.arc(84, 208, 21, 0, 7); c.stroke(); circle(c, 76, 200, 4.5, 'rgba(255,255,255,.95)');
  }
  if (!alt.has('jellyfish')) {
    const jx = 512, jy = 116;
    glow(c, jx, jy, 54, 'rgba(255,150,200,.3)');
    c.fillStyle = 'rgba(255,150,200,.82)'; c.beginPath(); c.ellipse(jx, jy, 30, 24, 0, Math.PI, 0); c.fill();
    ellipse(c, jx, jy + 2, 30, 8, 'rgba(255,180,220,.82)');
    c.strokeStyle = 'rgba(255,150,200,.8)'; c.lineWidth = 4; c.lineCap = 'round';
    for (const dx of [-20, -7, 7, 20]) { c.beginPath(); c.moveTo(jx + dx, jy + 6); c.bezierCurveTo(jx + dx - 10, jy + 34, jx + dx + 10, jy + 52, jx + dx - 4, jy + 78); c.stroke(); }
    circle(c, jx - 9, jy - 8, 3, '#5e2a4e'); circle(c, jx + 9, jy - 8, 3, '#5e2a4e');
  }
  vignette(c, W, H);
}
