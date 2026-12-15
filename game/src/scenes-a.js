// Scenes 1-2, painted fresh on canvas: Harbour Dawn and Alpine Village.
// Each painter receives the set of difference ids the right-hand picture applies.
import { skyGrad, circle, ellipse, rrect, poly, line, text, glow, cloud, bird, star, pine, leafTree, house, lantern, fishShape, flower, grassTuft, sparkleField, vignette } from './art.js';
import { makeRng, rngRange } from './rng.js';

export function paintHarbour(c, alt, seed) {
  const W = 580, H = 504, rng = makeRng(seed + 11);
  skyGrad(c, W, H, [[0, '#2b3a6e'], [0.34, '#7a5a9e'], [0.55, '#e8845f'], [0.68, '#f7c873'], [0.7, '#2e6f8e'], [1, '#173f5e']]);
  // sun (difference: sun-disc) and its reflection path
  glow(c, 462, 92, 96, alt.has('sun-disc') ? 'rgba(190,220,255,.4)' : 'rgba(255,190,90,.5)');
  circle(c, 462, 92, 34, alt.has('sun-disc') ? '#e9f1ff' : '#ffd97a');
  if (alt.has('sun-disc')) { circle(c, 448, 82, 7, '#c9d6ee'); circle(c, 474, 104, 5, '#c9d6ee'); circle(c, 466, 78, 4, '#c9d6ee'); }
  else { circle(c, 462, 92, 27, '#ffe9a8'); }
  cloud(c, 120, 66, 1.05, 'rgba(255,214,190,.9)'); cloud(c, 300, 46, 0.8, 'rgba(255,224,205,.85)');
  cloud(c, 520, 170, 0.72, 'rgba(255,205,180,.8)'); cloud(c, 196, 128, 0.62, 'rgba(255,220,200,.75)');
  bird(c, 238, 96, 1); bird(c, 282, 116, 0.8); bird(c, 352, 78, 0.9);
  if (alt.has('extra-gull')) bird(c, 398, 138, 1.05, '#22304e');
  // distant headland + village shore
  poly(c, [[0, 352], [120, 300], [250, 338], [360, 352], [580, 344], [580, 380], [0, 380]], '#3d4a72');
  poly(c, [[0, 366], [580, 358], [580, 396], [0, 400]], '#54486e');
  house(c, 150, 292, 74, 62, '#f2d8b0', '#a84a3c', true);
  house(c, 232, 306, 62, 52, '#e8b7a0', '#6e4a8e', !alt.has('dark-window'));
  house(c, 392, 300, 68, 56, '#cfe0d8', '#37586e', true);
  house(c, 468, 312, 56, 46, '#f2e3c2', '#a84a3c', true);
  leafTree(c, 132, 360, 0.72); leafTree(c, 372, 362, 0.62, '#256b46', '#37915a'); pine(c, 540, 366, 0.95, '#1d4f42');
  // lighthouse on rocks (difference: lighthouse-band)
  poly(c, [[18, 420], [66, 372], [118, 388], [140, 428], [120, 448], [30, 448]], '#4a4258');
  poly(c, [[42, 402], [86, 380], [112, 404], [96, 430], [52, 430]], '#5d5470');
  const band = alt.has('lighthouse-band') ? '#1f8a8a' : '#c94f42';
  poly(c, [[58, 392], [96, 392], [90, 268], [64, 268]], '#f6efe0');
  poly(c, [[60, 356], [94, 356], [92, 322], [62, 322]], band);
  poly(c, [[63, 292], [91, 292], [90, 268], [64, 268]], band);
  rrect(c, 68, 330, 15, 20, 6, '#33415e'); rrect(c, 70, 372, 13, 20, 6, '#4a3220');
  rrect(c, 56, 252, 42, 18, 3, '#33415e');
  glow(c, 77, 240, 44, 'rgba(255,220,130,.55)');
  rrect(c, 64, 226, 26, 28, 3, '#ffd97a'); line(c, 77, 226, 77, 254, '#8a6a30', 3);
  poly(c, [[58, 228], [96, 228], [77, 204]], '#8e3b34');
  poly(c, [[90, 240], [210, 214], [210, 262]], 'rgba(255,230,160,.16)');
  // water: ripples, sun path, reflections
  for (let i = 0; i < 90; i++) {
    const y = 398 + rng() * 100, x = rng() * W, len = rngRange(rng, 12, 44);
    line(c, x, y, x + len, y, `rgba(255,${190 + Math.floor(rng() * 50)},150,${0.12 + rng() * 0.3})`, 2);
  }
  for (let i = 0; i < 26; i++) {
    const y = 402 + i * 4, w = 18 + i * 2.4 + rng() * 14;
    line(c, 462 - w / 2 + rngRange(rng, -8, 8), y, 462 + w / 2, y, 'rgba(255,214,140,.5)', 2.6);
  }
  // hero sailboat (differences: sail-star, boat-name)
  const bx = 292, by = 408;
  ellipse(c, bx, by + 46, 86, 10, 'rgba(10,30,50,.35)');
  line(c, bx, by - 118, bx, by + 22, '#5b3a26', 5);
  poly(c, [[bx + 6, by - 114], [bx + 6, by + 8], [bx + 78, by + 8]], '#fdf6e3');
  poly(c, [[bx - 6, by - 104], [bx - 6, by + 8], [bx - 62, by + 8]], '#f3dfba');
  c.strokeStyle = 'rgba(160,110,60,.55)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(bx + 6, by - 70); c.lineTo(bx + 50, by + 8); c.stroke();
  c.beginPath(); c.moveTo(bx + 6, by - 34); c.lineTo(bx + 66, by + 8); c.stroke();
  if (!alt.has('sail-star')) star(c, bx + 30, by - 52, 15, '#c94f42');
  else circle(c, bx + 30, by - 52, 4, 'rgba(160,110,60,.4)');
  poly(c, [[bx, by - 118], [bx + 30, by - 110], [bx, by - 100]], '#1f8a8a');
  poly(c, [[bx - 84, by + 10], [bx + 88, by + 10], [bx + 62, by + 42], [bx - 56, by + 42]], '#7a3b2e');
  rrect(c, bx - 84, by + 8, 172, 9, 4, '#a85a3c');
  text(c, alt.has('boat-name') ? 'MILO' : 'MIRA', bx + 2, by + 27, 17, '#ffe9c9', 'center', 'Georgia, serif');
  circle(c, bx - 38, by + 26, 6, '#ffd97a'); circle(c, bx + 44, by + 26, 6, '#ffd97a');
  // small rowboat, buoy (difference: buoy-flag), jumping fish (difference: jumping-fish)
  poly(c, [[128, 452], [206, 452], [190, 472], [144, 472]], '#37586e');
  rrect(c, 128, 448, 78, 7, 3, '#e8b34b'); line(c, 176, 448, 214, 430, '#8a6a44', 4);
  ellipse(c, 512, 452, 30, 7, 'rgba(10,30,50,.35)');
  poly(c, [[496, 452], [528, 452], [520, 424], [504, 424]], '#c94f42');
  rrect(c, 500, 436, 24, 8, 3, '#fdf6e3'); line(c, 512, 424, 512, 398, '#5b3a26', 3.4);
  if (!alt.has('buoy-flag')) poly(c, [[512, 398], [538, 404], [512, 412]], '#e8b34b');
  if (!alt.has('jumping-fish')) {
    c.save(); c.translate(418, 466); c.rotate(-0.7); fishShape(c, 0, 0, 0.85, '#7fc4c9', 1, '#e8845f'); c.restore();
    c.strokeStyle = 'rgba(220,245,255,.75)'; c.lineWidth = 2.4;
    c.beginPath(); c.arc(418, 482, 20, Math.PI * 1.12, Math.PI * 1.88); c.stroke();
    circle(c, 404, 478, 2.6, 'rgba(220,245,255,.8)'); circle(c, 434, 476, 2.2, 'rgba(220,245,255,.8)');
  }
  // distant sails on the horizon + early stars
  for (const [dx, dy, ds] of [[486, 372, 0.5], [150, 380, 0.38]]) {
    poly(c, [[dx, dy - 44 * ds * 2], [dx, dy], [dx + 34 * ds * 2, dy]], 'rgba(253,246,227,.85)');
    poly(c, [[dx - 30 * ds * 2, dy + 4], [dx + 38 * ds * 2, dy + 4], [dx + 24 * ds * 2, dy + 14 * ds * 2], [dx - 18 * ds * 2, dy + 14 * ds * 2]], '#5e3a4e');
  }
  sparkleField(c, rng, W, 150, 34, 'rgba(255,244,214,.65)');
  // foreground dock posts + lanterns
  for (const px of [24, 556]) { rrect(c, px, 448, 10, 56, 4, '#3d2c1e'); lantern(c, px + 5, 436, 10, '#ffb45e'); }
  vignette(c, W, H);
}

export function paintAlpine(c, alt, seed) {
  const W = 580, H = 504, rng = makeRng(seed + 23);
  skyGrad(c, W, H, [[0, '#7fb2dd'], [0.45, '#cfe6f5'], [0.62, '#eef6fb'], [1, '#ffffff']]);
  glow(c, 84, 70, 70, 'rgba(255,240,190,.55)'); circle(c, 84, 70, 27, '#fff3c4'); circle(c, 84, 70, 21, '#fff9dd');
  cloud(c, 250, 58, 0.9, 'rgba(255,255,255,.95)'); cloud(c, 470, 92, 0.75, 'rgba(255,255,255,.9)'); cloud(c, 130, 130, 0.6, 'rgba(255,255,255,.85)');
  // peaks
  poly(c, [[-20, 300], [110, 96], [240, 300]], '#8fa8c4');
  poly(c, [[70, 158], [110, 96], [152, 160], [128, 146], [110, 166], [92, 146]], '#ffffff');
  poly(c, [[150, 310], [320, 70], [500, 310]], '#7d99bd');
  poly(c, [[262, 142], [320, 70], [382, 146], [348, 128], [322, 154], [294, 126]], '#ffffff');
  poly(c, [[380, 310], [500, 140], [610, 310]], '#93aec9');
  poly(c, [[462, 188], [500, 140], [540, 190], [518, 176], [500, 196], [482, 174]], '#ffffff');
  // snowy ground + frozen pond
  poly(c, [[0, 300], [580, 292], [580, 504], [0, 504]], '#f4f9fc');
  ellipse(c, 452, 452, 104, 34, '#bfe0ef'); ellipse(c, 452, 448, 88, 26, '#d6eef8');
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2;
  c.beginPath(); c.ellipse(452, 448, 58, 15, 0, 0.3, 2.6); c.stroke();
  // pine forest (difference: missing-pine at right)
  const pines = [[26, 356, 1.1], [66, 338, 0.85], [104, 362, 1.2], [520, 352, 1.05], [556, 372, 1.25], [486, 334, 0.8]];
  for (const [x, y, s] of pines) pine(c, x, y, s, '#20584a', true);
  if (!alt.has('missing-pine')) pine(c, 446, 356, 0.95, '#20584a', true);
  else { ellipse(c, 446, 356, 20, 6, '#e2eef6'); grassTuft(c, 446, 356, 0.8, '#9db8a8'); }
  // clock tower (difference: clock-hands)
  rrect(c, 252, 196, 56, 150, 4, '#e8dcc4');
  poly(c, [[244, 200], [316, 200], [280, 142]], '#5e4a7a');
  circle(c, 280, 140, 6, '#e8b34b'); line(c, 280, 146, 280, 156, '#5e4a7a', 4);
  if (alt.has('tower-flag')) { line(c, 280, 140, 280, 112, '#5b3a26', 3.4); poly(c, [[280, 112], [306, 119], [280, 128]], '#c94f42'); }
  circle(c, 280, 232, 23, '#fdf8ea'); c.strokeStyle = '#5e4a7a'; c.lineWidth = 4;
  c.beginPath(); c.arc(280, 232, 23, 0, 7); c.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; circle(c, 280 + Math.cos(a) * 17, 232 + Math.sin(a) * 17, 1.8, '#5e4a7a'); }
  if (alt.has('clock-hands')) { line(c, 280, 232, 280, 216, '#33415e', 4); line(c, 280, 232, 294, 240, '#33415e', 3.4); }
  else { line(c, 280, 232, 268, 220, '#33415e', 4); line(c, 280, 232, 280, 214, '#33415e', 3.4); }
  rrect(c, 268, 292, 24, 54, 10, '#4a3220'); rrect(c, 264, 262, 14, 18, 3, '#ffd97a'); rrect(c, 286, 262, 14, 18, 3, '#ffd97a');
  // cabins with snowy roofs + smoke (difference: chimney-smoke)
  house(c, 128, 282, 86, 64, '#b5794e', '#6e3b2e', true);
  poly(c, [[120, 286], [222, 286], [171, 248]], 'rgba(255,255,255,.92)');
  rrect(c, 190, 240, 14, 30, 2, '#7a4a3a');
  if (!alt.has('chimney-smoke')) {
    circle(c, 200, 226, 9, 'rgba(255,255,255,.85)'); circle(c, 212, 208, 12, 'rgba(255,255,255,.75)');
    circle(c, 228, 186, 15, 'rgba(255,255,255,.6)');
  }
  house(c, 336, 290, 78, 58, '#8a9e7a', '#4a3b5e', true);
  poly(c, [[328, 294], [422, 294], [375, 258]], 'rgba(255,255,255,.92)');
  // station sign (difference: station-sign)
  rrect(c, 150, 372, 10, 52, 3, '#5b3a26'); rrect(c, 226, 372, 10, 52, 3, '#5b3a26');
  rrect(c, 128, 344, 130, 34, 7, '#33415e'); rrect(c, 132, 348, 122, 26, 5, '#fdf6e3');
  text(c, alt.has('station-sign') ? 'ALPEN' : 'ALPINE', 193, 362, 21, '#33415e');
  // little train (difference: carriage-colour)
  rrect(c, 286, 396, 96, 44, 8, '#8e3b34'); rrect(c, 286, 388, 96, 14, 6, '#5e2a24');
  rrect(c, 352, 362, 34, 34, 5, '#8e3b34'); rrect(c, 358, 368, 22, 18, 3, '#cfe6f5');
  rrect(c, 298, 406, 20, 18, 3, '#ffd97a'); rrect(c, 326, 406, 20, 18, 3, '#ffd97a');
  rrect(c, 292, 368, 16, 24, 3, '#33415e'); circle(c, 300, 356, 8, 'rgba(255,255,255,.8)'); circle(c, 312, 340, 11, 'rgba(255,255,255,.65)');
  const carriage = alt.has('carriage-colour') ? '#1f8a8a' : '#e8a13c';
  rrect(c, 392, 396, 92, 44, 8, carriage); rrect(c, 392, 388, 92, 14, 6, '#5e4a2a');
  for (const wx of [404, 432, 460]) rrect(c, wx, 406, 20, 18, 3, '#fdf6e3');
  line(c, 382, 424, 392, 424, '#33415e', 5);
  for (const wx of [306, 356, 412, 462]) { circle(c, wx, 446, 11, '#33415e'); circle(c, wx, 446, 4.5, '#aebfd2'); }
  line(c, 60, 458, 540, 458, '#7a8aa0', 4); line(c, 60, 466, 540, 466, '#9db2c8', 3);
  for (let x = 76; x < 540; x += 34) line(c, x, 454, x, 470, '#8a6a4a', 5);
  // snowman (difference: snowman-scarf) + skier (difference: skier-hat)
  circle(c, 84, 446, 26, '#ffffff'); circle(c, 84, 404, 18, '#ffffff');
  c.strokeStyle = 'rgba(160,190,215,.6)'; c.lineWidth = 2;
  c.beginPath(); c.arc(84, 446, 26, 0.4, 2.4); c.stroke();
  circle(c, 78, 400, 2.4, '#22304e'); circle(c, 90, 400, 2.4, '#22304e');
  poly(c, [[84, 404], [102, 408], [84, 411]], '#e8842e');
  rrect(c, 66, 376, 36, 8, 3, '#33415e'); rrect(c, 73, 356, 22, 22, 3, '#33415e');
  rrect(c, 68, 416, 32, 10, 5, alt.has('snowman-scarf') ? '#1f8a8a' : '#c94f42');
  rrect(c, 92, 422, 9, 24, 4, alt.has('snowman-scarf') ? '#1f8a8a' : '#c94f42');
  line(c, 62, 428, 36, 408, '#7a4a2a', 4); line(c, 106, 428, 132, 412, '#7a4a2a', 4);
  circle(c, 84, 438, 3, '#33415e'); circle(c, 84, 452, 3, '#33415e');
  const sx = 512, sy = 414;
  line(c, sx, sy, sx - 8, sy + 30, '#c94f42', 7); line(c, sx - 8, sy + 30, sx - 22, sy + 52, '#33415e', 6);
  line(c, sx - 8, sy + 30, sx + 10, sy + 50, '#33415e', 6);
  circle(c, sx + 2, sy - 12, 10, '#f2c49b');
  poly(c, [[sx - 9, sy - 16], [sx + 13, sy - 16], [sx + 2, sy - 32]], alt.has('skier-hat') ? '#e8b34b' : '#1f8a8a');
  circle(c, sx + 2, sy - 33, 4.5, '#ffffff');
  line(c, sx - 30, sy + 58, sx + 4, sy + 54, '#c94f42', 4); line(c, sx - 4, sy + 62, sx + 30, sy + 58, '#c94f42', 4);
  line(c, sx - 2, sy + 6, sx - 26, sy + 34, '#7a4a2a', 3); line(c, sx + 4, sy + 8, sx + 26, sy + 32, '#7a4a2a', 3);
  sparkleField(c, rng, W, 300, 46, 'rgba(255,255,255,.75)');
  vignette(c, W, H);
}
