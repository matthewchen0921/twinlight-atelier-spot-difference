// Rendering: the gallery frame, twin pictures, markers, the remaining counter,
// HUD buttons and every screen (title, help, pause, scene cleared, final grade).
import { LEVELS, PANEL_W, PANEL_H } from './levels.js';
import { circle, ellipse, rrect, poly, line, text, glow, star, lantern } from './art.js';
import { isMuted } from './audio.js';

export const VIEW_W = 1280, VIEW_H = 720;
export const PANEL_L = { x: 28, y: 118 }, PANEL_R = { x: 672, y: 118 };
export const HUD_BUTTONS = [
  { id: 'hint', label: '💡 Hint', x: 892, y: 58, w: 84, h: 36 },
  { id: 'zoom', label: '🔍 Lens', x: 984, y: 58, w: 84, h: 36 },
  { id: 'pause', label: '❚❚ Pause', x: 1076, y: 58, w: 84, h: 36 },
  { id: 'mute', label: '♪ Sound', x: 1168, y: 58, w: 84, h: 36 },
];
export const PLAY_BTN = { id: 'play', x: 490, y: 492, w: 300, h: 62 };
export const NEXT_BTN = { id: 'next', x: 500, y: 500, w: 280, h: 56 };
export const RESUME_BTN = { id: 'resume', x: 500, y: 430, w: 280, h: 54 };
export function inRect(x, y, r) { return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h; }
export function panelAt(x, y) {
  if (x >= PANEL_L.x && x < PANEL_L.x + PANEL_W && y >= PANEL_L.y && y < PANEL_L.y + PANEL_H) return 0;
  if (x >= PANEL_R.x && x < PANEL_R.x + PANEL_W && y >= PANEL_R.y && y < PANEL_R.y + PANEL_H) return 1;
  return -1;
}
export function toPanel(x, y, panel) {
  const o = panel === 0 ? PANEL_L : PANEL_R;
  return { x: x - o.x, y: y - o.y };
}
function fmtTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
function frameBackground(c) {
  const g = c.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#241a42'); g.addColorStop(0.55, '#1a1332'); g.addColorStop(1, '#120d24');
  c.fillStyle = g; c.fillRect(0, 0, VIEW_W, VIEW_H);
  for (let i = 0; i < 70; i++) {
    const x = (i * 173) % VIEW_W, y = (i * 97) % 110;
    circle(c, x, y, i % 5 === 0 ? 1.9 : 1.1, 'rgba(255,240,200,.35)');
  }
}
function drawHud(c, s) {
  const level = LEVELS[s.levelIdx];
  const total = level.diffs.length, found = s.found.size, remain = total - found;
  text(c, 'TWINLIGHT ATELIER', 30, 30, 25, '#f3e9d2', 'left');
  text(c, `${level.name} — ${level.subtitle}`, 30, 62, 17, level.accent, 'left', 'Georgia, serif', 'italic');
  text(c, `Scene ${s.levelIdx + 1} of ${LEVELS.length} · Score ${s.score} · streak ×${s.streak}`, 30, 88, 15, 'rgba(243,233,210,.8)', 'left');
  // the counter the whole game turns on: how many remain
  const pulse = 1 + Math.sin(s.now / 380) * 0.02;
  c.save(); c.translate(640, 52); c.scale(pulse, pulse);
  rrect(c, -168, -42, 336, 84, 20, remain === 0 ? '#1f8a5e' : '#3a2b5c');
  c.strokeStyle = '#e8b34b'; c.lineWidth = 3; c.beginPath(); c.roundRect(-168, -42, 336, 84, 20); c.stroke();
  text(c, remain === 0 ? 'ALL FOUND!' : `${remain} REMAINING`, 0, -12, 37, '#ffe9a8');
  text(c, `found ${found} of ${total} differences`, 0, 22, 16, 'rgba(243,233,210,.9)');
  c.restore();
  const urgent = s.timeLeft <= 30 && s.screen === 'play';
  text(c, `⏱ ${fmtTime(s.timeLeft)}`, 1252, 28, 27, urgent ? '#ff8a7a' : '#f3e9d2', 'right');
  for (const b of HUD_BUTTONS) {
    const active = (b.id === 'zoom' && s.magnifier) || (b.id === 'mute' && isMuted());
    rrect(c, b.x, b.y, b.w, b.h, 10, active ? '#e8b34b' : 'rgba(243,233,210,.12)');
    c.strokeStyle = 'rgba(232,179,75,.65)'; c.lineWidth = 1.6;
    c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 10); c.stroke();
    text(c, b.id === 'mute' && isMuted() ? '♪ Muted' : b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 15, active ? '#241a42' : '#f3e9d2');
  }
}
function drawPanelFrame(c, origin, label, accent) {
  rrect(c, origin.x - 7, origin.y - 7, PANEL_W + 14, PANEL_H + 14, 14, '#0e0a1e');
  c.strokeStyle = accent; c.lineWidth = 3;
  c.beginPath(); c.roundRect(origin.x - 7, origin.y - 7, PANEL_W + 14, PANEL_H + 14, 14); c.stroke();
  rrect(c, origin.x + 12, origin.y + 10, 118, 28, 14, 'rgba(14,10,30,.72)');
  text(c, label, origin.x + 71, origin.y + 25, 15, '#ffe9a8');
}
function markerRing(c, x, y, r, now, n) {
  const pulse = r + Math.sin(now / 240) * 2.2;
  glow(c, x, y, pulse + 16, 'rgba(255,90,90,.30)');
  c.strokeStyle = '#ff4d4d'; c.lineWidth = 5;
  c.beginPath(); c.arc(x, y, pulse, 0, 7); c.stroke();
  c.strokeStyle = '#ffe9a8'; c.lineWidth = 2.2;
  c.beginPath(); c.arc(x, y, pulse + 5, 0, 7); c.stroke();
  circle(c, x + pulse * 0.72, y - pulse * 0.72, 13, '#ff4d4d');
  c.strokeStyle = '#ffe9a8'; c.lineWidth = 2; c.beginPath(); c.arc(x + pulse * 0.72, y - pulse * 0.72, 13, 0, 7); c.stroke();
  text(c, '✓', x + pulse * 0.72, y - pulse * 0.72 + 1, 15, '#ffffff');
  if (n) text(c, String(n), x, y - pulse - 14, 13, 'rgba(255,233,168,.95)');
}
function drawPanels(c, s, panels) {
  const level = LEVELS[s.levelIdx];
  drawPanelFrame(c, PANEL_L, '◐ ORIGINAL', level.accent);
  drawPanelFrame(c, PANEL_R, '◑ TWIN', level.accent);
  c.save(); c.beginPath(); c.roundRect(PANEL_L.x, PANEL_L.y, PANEL_W, PANEL_H, 9); c.clip();
  c.drawImage(panels[0], PANEL_L.x, PANEL_L.y); c.restore();
  c.save(); c.beginPath(); c.roundRect(PANEL_R.x, PANEL_R.y, PANEL_W, PANEL_H, 9); c.clip();
  c.drawImage(panels[1], PANEL_R.x, PANEL_R.y); c.restore();
  // centre divider ornament
  line(c, 640, 132, 640, 608, 'rgba(232,179,75,.4)', 2.4);
  circle(c, 640, 370, 27, '#3a2b5c');
  c.strokeStyle = '#e8b34b'; c.lineWidth = 2.6; c.beginPath(); c.arc(640, 370, 27, 0, 7); c.stroke();
  text(c, '≠', 640, 372, 30, '#ffe9a8');
  lantern(c, 640, 196, 12, '#ffb45e'); lantern(c, 640, 548, 12, '#ff8ab0');
  // hint ring (a region, not the exact spot)
  if (s.hintId && s.now < s.hintUntil) {
    const d = level.diffs.find(v => v.id === s.hintId);
    if (d && !s.found.has(d.id)) {
      for (const o of [PANEL_L, PANEL_R]) {
        c.strokeStyle = 'rgba(255,217,77,.95)'; c.lineWidth = 3.4; c.setLineDash([10, 8]);
        c.beginPath(); c.arc(o.x + d.x + 18, o.y + d.y - 12, 72 + Math.sin(s.now / 200) * 5, 0, 7); c.stroke();
        c.setLineDash([]);
      }
    }
  }
  // found markers on BOTH pictures
  let n = 0;
  for (const d of level.diffs) {
    if (!s.found.has(d.id)) continue;
    n++;
    markerRing(c, PANEL_L.x + d.x, PANEL_L.y + d.y, Math.max(27, d.r * 0.78), s.now, n);
    markerRing(c, PANEL_R.x + d.x, PANEL_R.y + d.y, Math.max(27, d.r * 0.78), s.now, 0);
  }
  // wrong-click crosses
  for (const w of s.wrongMarks) {
    const age = (s.now - w.at) / 900;
    if (age > 1) continue;
    const o = w.panel === 0 ? PANEL_L : PANEL_R, x = o.x + w.x, y = o.y + w.y, r = 15;
    c.strokeStyle = `rgba(255,80,80,${1 - age})`; c.lineWidth = 5; c.lineCap = 'round';
    line(c, x - r, y - r, x + r, y + r, `rgba(255,80,80,${1 - age})`, 5);
    line(c, x + r, y - r, x - r, y + r, `rgba(255,80,80,${1 - age})`, 5);
    text(c, '−5s', x, y - 28 - age * 14, 17, `rgba(255,150,140,${1 - age})`);
  }
  // score popups
  for (const p of s.popups) {
    const age = (s.now - p.at) / 1300;
    if (age > 1) continue;
    text(c, p.text, p.x, p.y - age * 44, 24, `rgba(255,233,168,${1 - age})`);
  }
  // keyboard cursor + mouse hover ring
  if (s.screen === 'play') {
    const cur = s.cursor;
    if (cur.visible) {
      const o = cur.panel === 0 ? PANEL_L : PANEL_R, x = o.x + cur.x, y = o.y + cur.y;
      c.strokeStyle = '#ffe9a8'; c.lineWidth = 2.6;
      c.beginPath(); c.arc(x, y, 21, 0, 7); c.stroke();
      line(c, x - 30, y, x - 12, y, '#ffe9a8', 2.6); line(c, x + 12, y, x + 30, y, '#ffe9a8', 2.6);
      line(c, x, y - 30, x, y - 12, '#ffe9a8', 2.6); line(c, x, y + 12, x, y + 30, '#ffe9a8', 2.6);
      circle(c, x, y, 2.6, '#ffe9a8');
    } else if (s.mouse.inside) {
      c.strokeStyle = 'rgba(255,233,168,.75)'; c.lineWidth = 2.2;
      c.beginPath(); c.arc(s.mouse.x, s.mouse.y, 18, 0, 7); c.stroke();
      circle(c, s.mouse.x, s.mouse.y, 2.2, 'rgba(255,233,168,.9)');
    }
  }
  // magnifier lens: a 2x crop of the picture under the mouse
  if (s.magnifier && s.mouse.inside && s.screen === 'play') {
    const panel = panelAt(s.mouse.x, s.mouse.y);
    if (panel >= 0) {
      const p = toPanel(s.mouse.x, s.mouse.y, panel), R = 92, zoom = 2.1, src = R / zoom;
      c.save();
      c.beginPath(); c.arc(s.mouse.x, s.mouse.y, R, 0, 7); c.clip();
      c.fillStyle = '#120d24'; c.fillRect(s.mouse.x - R, s.mouse.y - R, R * 2, R * 2);
      c.drawImage(panels[panel], p.x - src, p.y - src, src * 2, src * 2, s.mouse.x - R, s.mouse.y - R, R * 2, R * 2);
      c.restore();
      c.strokeStyle = '#e8b34b'; c.lineWidth = 6;
      c.beginPath(); c.arc(s.mouse.x, s.mouse.y, R, 0, 7); c.stroke();
      line(c, s.mouse.x + R * 0.72, s.mouse.y + R * 0.72, s.mouse.x + R * 1.18, s.mouse.y + R * 1.18, '#8a5a34', 13);
      text(c, '2× LENS', s.mouse.x, s.mouse.y - R - 16, 15, '#ffe9a8');
    }
  }
}
function drawBottom(c, s) {
  const level = LEVELS[s.levelIdx];
  rrect(c, 28, 636, 1224, 68, 14, 'rgba(243,233,210,.07)');
  c.strokeStyle = 'rgba(232,179,75,.35)'; c.lineWidth = 1.6;
  c.beginPath(); c.roundRect(28, 636, 1224, 68, 14); c.stroke();
  // progress dots: one per difference
  level.diffs.forEach((d, i) => {
    const x = 66 + i * 34, y = 662;
    if (s.found.has(d.id)) { circle(c, x, y, 13, '#1f8a5e'); text(c, '✓', x, y + 1, 15, '#fff'); }
    else { circle(c, x, y, 13, 'rgba(243,233,210,.14)'); text(c, '?', x, y + 1, 15, 'rgba(243,233,210,.75)'); }
  });
  text(c, s.message, 640, 660, 20, s.messageKind === 'bad' ? '#ff9a8a' : s.messageKind === 'good' ? '#9ae8b8' : '#f3e9d2');
  text(c, 'Click either picture where they differ · Arrows/WASD + Enter · Tab switches picture · H hint (−15s) · Z lens · P pause · M mute',
    640, 690, 14.5, 'rgba(243,233,210,.62)');
  text(c, `hints ${s.hintsUsed} · misses ${s.mistakes}`, 1228, 662, 15, 'rgba(243,233,210,.75)', 'right');
}

function overlayCard(c, w, h) {
  c.fillStyle = 'rgba(10,6,24,.62)'; c.fillRect(0, 0, VIEW_W, VIEW_H);
  const x = (VIEW_W - w) / 2, y = (VIEW_H - h) / 2;
  rrect(c, x, y, w, h, 22, '#241a42');
  c.strokeStyle = '#e8b34b'; c.lineWidth = 3;
  c.beginPath(); c.roundRect(x, y, w, h, 22); c.stroke();
  return { x, y };
}
function bigButton(c, b, label, fill = '#e8b34b', col = '#241a42') {
  glow(c, b.x + b.w / 2, b.y + b.h / 2, b.w * 0.62, 'rgba(232,179,75,.22)');
  rrect(c, b.x, b.y, b.w, b.h, 16, fill);
  text(c, label, b.x + b.w / 2, b.y + b.h / 2 + 1, label.length > 24 ? 20 : 25, col);
}
function drawTitle(c, s) {
  const { x, y } = overlayCard(c, 880, 560);
  lantern(c, x + 66, y + 74, 17, '#ffb45e'); lantern(c, x + 814, y + 74, 17, '#ff8ab0');
  text(c, 'TWINLIGHT ATELIER', 640, y + 76, 54, '#ffe9a8');
  text(c, '— Seven Small Lies —', 640, y + 122, 25, '#f3e9d2', 'center', 'Georgia, serif', 'italic');
  text(c, 'Every scene is painted twice. The twin hides small lies:', 640, y + 166, 20, 'rgba(243,233,210,.92)');
  text(c, 'a missing star, a renamed boat, a cat with a different tail.', 640, y + 194, 20, 'rgba(243,233,210,.92)');
  text(c, 'Click either picture where they differ. Watch the counter —', 640, y + 230, 20, '#ffe9a8');
  text(c, 'when it reaches zero, the scene is yours.', 640, y + 258, 20, '#ffe9a8');
  // scene cards
  LEVELS.forEach((lv, i) => {
    const cx = 640 - 370 + i * 152, cy = y + 292;
    const done = s.grades[i];
    rrect(c, cx, cy, 140, 104, 14, i <= s.unlocked ? 'rgba(243,233,210,.10)' : 'rgba(243,233,210,.04)');
    c.strokeStyle = lv.accent; c.lineWidth = 2.2;
    c.beginPath(); c.roundRect(cx, cy, 140, 104, 14); c.stroke();
    text(c, ['I', 'II', 'III', 'IV', 'V'][i], cx + 70, cy + 24, 19, lv.accent);
    const words = lv.name.split(' ');
    text(c, words.slice(0, -1).join(' ') || lv.name, cx + 70, cy + 50, 16.5, '#f3e9d2');
    if (words.length > 1) text(c, words[words.length - 1], cx + 70, cy + 70, 16.5, '#f3e9d2');
    text(c, done ? `grade ${done}` : `${lv.diffs.length} lies`, cx + 70, cy + 92, 14, done ? '#9ae8b8' : 'rgba(243,233,210,.7)');
  });
  bigButton(c, PLAY_BTN, s.levelIdx === 0 && !s.grades[0] ? '▶  Enter the Atelier' : `▶  Continue · Scene ${s.levelIdx + 1}`);
  text(c, 'Wrong clicks cost 5 seconds · hints ring a region for 15 · streaks multiply your score', 640, y + 532, 15, 'rgba(243,233,210,.7)');
}
function drawHelp(c) {
  const { y } = overlayCard(c, 820, 520);
  text(c, 'How to hunt the lies', 640, y + 58, 38, '#ffe9a8');
  const rows = [
    ['Click either picture', 'mark a difference — rings appear on both twins'],
    ['The big counter', 'shows how many differences still remain'],
    ['Wrong click', '−5 seconds and your streak breaks'],
    ['💡 Hint (H)', 'rings the region of one lie, −15 seconds'],
    ['🔍 Lens (Z)', 'a 2× magnifier follows your mouse'],
    ['Arrows / WASD + Enter', 'move the brass cursor and mark with the keyboard'],
    ['Tab', 'switch the cursor between the two pictures'],
    ['P · M', 'pause · mute the gallery chimes'],
  ];
  rows.forEach(([a, b], i) => {
    text(c, a, 330, y + 122 + i * 42, 19, '#ffe9a8', 'left');
    text(c, b, 590, y + 122 + i * 42, 18, 'rgba(243,233,210,.92)', 'left');
  });
  text(c, 'Click anywhere or press Esc to return', 640, y + 482, 16, 'rgba(243,233,210,.7)');
}
function drawPause(c) {
  const { y } = overlayCard(c, 640, 420);
  text(c, '❚❚  Paused', 640, y + 92, 44, '#ffe9a8');
  text(c, 'The twins wait. The clock is stopped.', 640, y + 146, 20, 'rgba(243,233,210,.9)');
  text(c, 'Press P or click Resume to keep hunting.', 640, y + 182, 18, 'rgba(243,233,210,.75)');
  bigButton(c, RESUME_BTN, '▶  Resume');
}
function drawComplete(c, s) {
  const level = LEVELS[s.levelIdx];
  const { y } = overlayCard(c, 760, 500);
  for (let i = 0; i < 9; i++) star(c, 360 + i * 70, y + 52 + (i % 2) * 16, 11, i % 2 ? '#ffb45e' : '#ffe9a8');
  text(c, `${level.name} — every lie found!`, 640, y + 104, 36, '#ffe9a8');
  circle(c, 640, y + 196, 56, '#3a2b5c');
  c.strokeStyle = '#e8b34b'; c.lineWidth = 4; c.beginPath(); c.arc(640, y + 196, 56, 0, 7); c.stroke();
  text(c, s.lastGrade || 'A', 640, y + 200, 62, '#ffe9a8');
  text(c, `time left ${fmtTime(s.timeLeft)} · misses ${s.mistakes} · hints ${s.hintsUsed} · best streak ×${s.bestStreak}`,
    640, y + 292, 20, 'rgba(243,233,210,.94)');
  text(c, `scene score ${s.lastSceneScore} · total ${s.score}`, 640, y + 328, 21, '#9ae8b8');
  const last = s.levelIdx >= LEVELS.length - 1;
  bigButton(c, NEXT_BTN, last ? '★  See your final grade' : `▶  Next scene · ${LEVELS[s.levelIdx + 1].name}`);
  text(c, 'or press Enter', 640, y + 472, 15, 'rgba(243,233,210,.65)');
}
function drawFinal(c, s) {
  const { y } = overlayCard(c, 800, 520);
  for (let i = 0; i < 11; i++) star(c, 320 + i * 64, y + 48 + (i % 2) * 14, 11, i % 2 ? '#ff8ab0' : '#ffe9a8');
  text(c, 'The Atelier is yours', 640, y + 102, 44, '#ffe9a8');
  text(c, 'All five twins confessed every lie.', 640, y + 146, 21, 'rgba(243,233,210,.92)');
  circle(c, 640, y + 238, 58, '#3a2b5c');
  c.strokeStyle = '#e8b34b'; c.lineWidth = 4; c.beginPath(); c.arc(640, y + 238, 58, 0, 7); c.stroke();
  text(c, s.finalGrade || 'A', 640, y + 242, 64, '#ffe9a8');
  text(c, LEVELS.map((lv, i) => `${lv.name} ${s.grades[i] || '–'}`).join('   ·   '), 640, y + 336, 17, 'rgba(243,233,210,.9)');
  text(c, `final score ${s.score}${s.bestScore ? ` · best ${s.bestScore}` : ''}`, 640, y + 374, 23, '#9ae8b8');
  bigButton(c, NEXT_BTN, '↻  Paint them again');
}
export function drawGame(c, s, panels) {
  frameBackground(c);
  drawHud(c, s);
  drawPanels(c, s, panels);
  drawBottom(c, s);
  if (s.screen === 'title') drawTitle(c, s);
  else if (s.screen === 'help') drawHelp(c);
  else if (s.screen === 'pause') drawPause(c);
  else if (s.screen === 'complete') drawComplete(c, s);
  else if (s.screen === 'final') drawFinal(c, s);
}
