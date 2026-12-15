// Twinlight Atelier game state and input: hunting differences across five
// painted twins, with timer, streaks, hints, magnifier and keyboard cursor.
import { LEVELS, PANEL_W, PANEL_H } from './levels.js';
import { drawGame, HUD_BUTTONS, PLAY_BTN, NEXT_BTN, RESUME_BTN, inRect, panelAt, toPanel, PANEL_L, PANEL_R } from './render.js';
import { playFind, playMiss, playHint, playClick, playClear, playTick, toggleMute } from './audio.js';
import { seedFromQuery, makeRng } from './rng.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
document.getElementById('fallback')?.remove();
canvas.tabIndex = 0;

const state = {
  screen: 'title', levelIdx: 0, found: new Set(), score: 0, streak: 0, bestStreak: 0,
  timeLeft: LEVELS[0].time, hintsUsed: 0, mistakes: 0, message: 'Two pictures, small lies. Find them all.',
  messageKind: '', mouse: { x: 0, y: 0, inside: false }, magnifier: false,
  cursor: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  hintId: null, hintUntil: 0, wrongMarks: [], popups: [], now: performance.now(),
  unlocked: 0, grades: [], lastGrade: '', lastSceneScore: 0, finalGrade: '', bestScore: 0,
  seed: seedFromQuery(), sceneScoreAtStart: 0,
};
try { state.bestScore = Number(localStorage.getItem('twinlight-best') || 0) || 0; } catch { /* offline file */ }

let panels = [null, null];
function paintPanels() {
  const level = LEVELS[state.levelIdx];
  panels = [new Set(), new Set(level.diffs.map(d => d.id))].map(alt => {
    const cv = document.createElement('canvas');
    cv.width = PANEL_W; cv.height = PANEL_H;
    level.paint(cv.getContext('2d'), alt, state.seed);
    return cv;
  });
}
export function startLevel(idx, keepScore = true) {
  state.levelIdx = Math.max(0, Math.min(LEVELS.length - 1, idx));
  state.found = new Set();
  state.timeLeft = LEVELS[state.levelIdx].time;
  state.hintsUsed = 0; state.mistakes = 0; state.streak = 0;
  state.hintId = null; state.wrongMarks = []; state.popups = [];
  state.sceneScoreAtStart = state.score;
  if (!keepScore) { state.score = 0; state.sceneScoreAtStart = 0; }
  state.message = `${LEVELS[state.levelIdx].name}: ${LEVELS[state.levelIdx].diffs.length} differences hide in the twin.`;
  state.messageKind = '';
  state.screen = 'play';
  paintPanels();
}
function gradeFor() {
  const level = LEVELS[state.levelIdx];
  const frac = state.timeLeft / level.time;
  let pts = frac * 60 + 40 - state.mistakes * 4 - state.hintsUsed * 6;
  if (pts >= 82) return 'S';
  if (pts >= 66) return 'A';
  if (pts >= 50) return 'B';
  if (pts >= 34) return 'C';
  return 'D';
}
function completeScene() {
  const bonus = Math.max(0, Math.round(state.timeLeft)) * 5;
  state.score += bonus;
  state.lastSceneScore = state.score - state.sceneScoreAtStart;
  state.lastGrade = gradeFor();
  state.grades[state.levelIdx] = state.lastGrade;
  state.unlocked = Math.max(state.unlocked, Math.min(LEVELS.length - 1, state.levelIdx + 1));
  state.screen = 'complete';
  state.message = 'Every lie found. The twin confesses.';
  state.messageKind = 'good';
  playClear();
}
export function markAt(panel, x, y) {
  if (state.screen !== 'play') return 'ignored';
  const level = LEVELS[state.levelIdx];
  let best = null, bestDist = 1e9;
  for (const d of level.diffs) {
    if (state.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = d; bestDist = dist; }
  }
  const origin = panel === 0 ? PANEL_L : PANEL_R;
  if (best) {
    state.found.add(best.id);
    state.streak++; state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 200 + (state.streak - 1) * 40;
    state.score += gained;
    if (state.hintId === best.id) state.hintId = null;
    const remain = level.diffs.length - state.found.size;
    state.message = remain ? `Found: ${best.label} — ${remain} remain.` : `Found: ${best.label}!`;
    state.messageKind = 'good';
    state.popups.push({ text: `+${gained}`, x: origin.x + best.x, y: origin.y + best.y - 34, at: state.now });
    playFind(state.streak);
    if (remain === 0) completeScene();
    return 'found:' + best.id;
  }
  // clicking an already-found ring is not a miss
  for (const d of level.diffs) {
    if (state.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r) {
      state.message = `Already found: ${d.label}.`;
      state.messageKind = '';
      return 'already';
    }
  }
  state.mistakes++; state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.wrongMarks.push({ panel, x, y, at: state.now });
  state.message = 'No lie there — the twins agree. −5 seconds.';
  state.messageKind = 'bad';
  playMiss();
  return 'miss';
}
export function useHint() {
  if (state.screen !== 'play') return 'ignored';
  const level = LEVELS[state.levelIdx];
  const left = level.diffs.filter(d => !state.found.has(d.id));
  if (!left.length) return 'none';
  const rng = makeRng(state.seed + state.levelIdx * 101 + state.hintsUsed * 17 + state.found.size * 7);
  const pick = left[Math.floor(rng() * left.length) % left.length];
  state.hintsUsed++;
  state.timeLeft = Math.max(0, state.timeLeft - 15);
  state.hintId = pick.id;
  state.hintUntil = state.now + 4500;
  state.message = `Hint: ${pick.hint} (−15s)`;
  state.messageKind = '';
  playHint();
  return 'hint:' + pick.id;
}
function nextScene() {
  playClick();
  if (state.screen === 'final') {
    state.grades = []; state.unlocked = 0; state.score = 0;
    startLevel(0, false);
    return;
  }
  if (state.levelIdx >= LEVELS.length - 1) {
    const rank = { S: 5, A: 4, B: 3, C: 2, D: 1 };
    const avg = state.grades.reduce((n, g) => n + (rank[g] || 2), 0) / LEVELS.length;
    state.finalGrade = avg >= 4.6 ? 'S' : avg >= 3.7 ? 'A' : avg >= 2.8 ? 'B' : avg >= 1.9 ? 'C' : 'D';
    if (state.score > state.bestScore) {
      state.bestScore = state.score;
      try { localStorage.setItem('twinlight-best', String(state.bestScore)); } catch { /* ignore */ }
    }
    state.screen = 'final';
    playClear();
    return;
  }
  startLevel(state.levelIdx + 1);
}
function hudAction(id) {
  if (id === 'hint') useHint();
  else if (id === 'zoom') { state.magnifier = !state.magnifier; playClick(); }
  else if (id === 'pause') { if (state.screen === 'play') state.screen = 'pause'; playClick(); }
  else if (id === 'mute') { toggleMute(); playClick(); }
}
function canvasPos(ev) {
  const r = canvas.getBoundingClientRect();
  return { x: (ev.clientX - r.left) * canvas.width / r.width, y: (ev.clientY - r.top) * canvas.height / r.height };
}
canvas.addEventListener('pointermove', ev => {
  const p = canvasPos(ev);
  state.mouse = { x: p.x, y: p.y, inside: panelAt(p.x, p.y) >= 0 };
  if (state.mouse.inside) state.cursor.visible = false;
});
canvas.addEventListener('pointerleave', () => { state.mouse.inside = false; });
canvas.addEventListener('pointerdown', ev => {
  canvas.focus();
  const p = canvasPos(ev);
  state.mouse = { x: p.x, y: p.y, inside: panelAt(p.x, p.y) >= 0 };
  if (state.screen === 'title') {
    // scene cards on the title screen
    for (let i = 0; i < LEVELS.length; i++) {
      const cx = 640 - 370 + i * 152, cy = 80 + 292;
      if (p.x >= cx && p.x <= cx + 140 && p.y >= cy && p.y <= cy + 104 && i <= state.unlocked) {
        state.score = 0; startLevel(i, false); playClick(); return;
      }
    }
    if (inRect(p.x, p.y, PLAY_BTN)) { startLevel(state.levelIdx, state.grades.length > 0); playClick(); }
    return;
  }
  if (state.screen === 'help') { state.screen = state.helpFrom || 'play'; return; }
  if (state.screen === 'pause') { if (inRect(p.x, p.y, RESUME_BTN)) { state.screen = 'play'; playClick(); } return; }
  if (state.screen === 'complete' || state.screen === 'final') {
    if (inRect(p.x, p.y, NEXT_BTN)) nextScene();
    return;
  }
  for (const b of HUD_BUTTONS) if (inRect(p.x, p.y, b)) { hudAction(b.id); return; }
  const panel = panelAt(p.x, p.y);
  if (panel >= 0) {
    const q = toPanel(p.x, p.y, panel);
    markAt(panel, q.x, q.y);
  }
});
window.addEventListener('keydown', ev => {
  const k = ev.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) ev.preventDefault();
  if (k === 'm') { toggleMute(); return; }
  if (state.screen === 'title') {
    if (k === 'enter' || k === ' ') { startLevel(state.levelIdx, state.grades.length > 0); playClick(); }
    if (k === 'h' || k === '?') { state.helpFrom = 'title'; state.screen = 'help'; }
    return;
  }
  if (state.screen === 'help') { if (k === 'escape' || k === 'enter') state.screen = state.helpFrom || 'play'; return; }
  if (state.screen === 'complete' || state.screen === 'final') { if (k === 'enter' || k === ' ') nextScene(); return; }
  if (k === 'p' || k === 'escape') {
    state.screen = state.screen === 'pause' ? 'play' : 'pause';
    return;
  }
  if (state.screen !== 'play') return;
  if (k === 'h') { useHint(); return; }
  if (k === 'z') { state.magnifier = !state.magnifier; return; }
  if (k === '?') { state.helpFrom = 'play'; state.screen = 'help'; return; }
  if (k === 'tab') { ev.preventDefault(); state.cursor.panel = 1 - state.cursor.panel; state.cursor.visible = true; return; }
  const step = ev.shiftKey ? 34 : 14;
  const cur = state.cursor;
  if (k === 'arrowleft' || k === 'a') { cur.x = Math.max(8, cur.x - step); cur.visible = true; }
  else if (k === 'arrowright' || k === 'd') { cur.x = Math.min(PANEL_W - 8, cur.x + step); cur.visible = true; }
  else if (k === 'arrowup' || k === 'w') { cur.y = Math.max(8, cur.y - step); cur.visible = true; }
  else if (k === 'arrowdown' || k === 's') { cur.y = Math.min(PANEL_H - 8, cur.y + step); cur.visible = true; }
  else if (k === 'enter' || k === ' ') { cur.visible = true; markAt(cur.panel, cur.x, cur.y); }
});
let last = performance.now(), lastTickSec = -1;
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now; state.now = now;
  if (state.screen === 'play') {
    state.timeLeft -= dt;
    const sec = Math.ceil(state.timeLeft);
    if (sec <= 10 && sec > 0 && sec !== lastTickSec) { lastTickSec = sec; playTick(); }
    if (state.timeLeft <= 0) {
      state.timeLeft = 60;
      state.score = Math.max(0, state.score - 300);
      state.streak = 0;
      state.message = 'The gallery lights dimmed — +60 seconds, −300 points. Keep hunting!';
      state.messageKind = 'bad';
      playMiss();
    }
  }
  state.wrongMarks = state.wrongMarks.filter(w => now - w.at < 1000);
  state.popups = state.popups.filter(p => now - p.at < 1400);
  drawGame(ctx, state, panels);
  requestAnimationFrame(frame);
}

// Screenshot staging (?shot=cover|market|reef|complete|title) and a small
// play-test handle. Staged states are real game states, rendered by the game.
function stageShot(name) {
  const find = ids => { for (const id of ids) state.found.add(id); };
  if (name === 'cover') {
    startLevel(0, false);
    find(['lighthouse-band', 'sail-star', 'jumping-fish']);
    state.score = 1240; state.streak = 3; state.bestStreak = 3; state.timeLeft = 161;
    state.message = 'Found: the sail lost its red star — 5 remain.';
    state.messageKind = 'good';
    state.mouse = { x: PANEL_R.x + 462, y: PANEL_R.y + 92, inside: true };
  } else if (name === 'market') {
    state.unlocked = 4; startLevel(2, false);
    find(['lantern-colour', 'noodle-sign', 'missing-melon', 'balloon-count']);
    state.score = 2680; state.streak = 4; state.bestStreak = 4; state.timeLeft = 188;
    state.hintsUsed = 1; state.mistakes = 1;
    state.message = 'Found: the middle lantern turned blue — 5 remain.';
    state.messageKind = 'good';
    state.mouse = { x: PANEL_L.x + 76, y: PANEL_L.y + 362, inside: true };
  } else if (name === 'reef') {
    state.unlocked = 4; startLevel(4, false);
    find(['turtle-spots', 'chest-gem', 'clown-stripe']);
    state.score = 3120; state.streak = 3; state.bestStreak = 5; state.timeLeft = 204;
    state.message = 'Found: the turtle lost its golden spots — 5 remain.';
    state.messageKind = 'good';
    state.magnifier = true;
    state.mouse = { x: PANEL_R.x + 172, y: PANEL_R.y + 128, inside: true };
  } else if (name === 'alpine') {
    state.unlocked = 4; startLevel(1, false);
    find(['clock-hands', 'carriage-colour', 'snowman-scarf']);
    state.score = 1980; state.streak = 3; state.bestStreak = 3; state.timeLeft = 176;
    state.message = 'Found: the carriage was repainted — 5 remain.';
    state.messageKind = 'good';
    state.mouse = { x: PANEL_R.x + 193, y: PANEL_R.y + 361, inside: true };
  } else if (name === 'complete') {
    state.unlocked = 4; startLevel(3, false);
    find(LEVELS[3].diffs.map(d => d.id));
    state.score = 3980; state.streak = 8; state.bestStreak = 8; state.timeLeft = 132;
    state.mistakes = 1; state.hintsUsed = 1;
    state.lastGrade = 'S'; state.lastSceneScore = 2320; state.grades[3] = 'S';
    state.screen = 'complete';
    state.message = 'Every lie found. The twin confesses.';
    state.messageKind = 'good';
  } else if (name === 'title') {
    state.screen = 'title'; paintPanels();
  }
}
const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot); else paintPanels();
window.__twinlight = { state, markAt, useHint, startLevel, LEVELS };
requestAnimationFrame(frame);
