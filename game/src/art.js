// Canvas painting primitives shared by every scene: gradients, soft shapes,
// trees, houses, lanterns, fish and other illustrated building blocks.
export function skyGrad(c, w, h, stops) {
  const g = c.createLinearGradient(0, 0, 0, h);
  for (const [p, col] of stops) g.addColorStop(p, col);
  c.fillStyle = g; c.fillRect(0, 0, w, h);
}
export function circle(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
export function ellipse(c, x, y, rx, ry, col, rot = 0) {
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill();
}
export function rrect(c, x, y, w, h, r, col) {
  c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
export function poly(c, pts, col) {
  c.fillStyle = col; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fill();
}
export function line(c, x1, y1, x2, y2, col, w = 2) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
export function text(c, s, x, y, size, col, align = 'center', font = 'Georgia, serif', weight = 'bold') {
  c.fillStyle = col; c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
export function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}
export function cloud(c, x, y, s, col = 'rgba(255,250,240,.92)') {
  ellipse(c, x, y, 34 * s, 15 * s, col); ellipse(c, x - 26 * s, y + 5 * s, 24 * s, 11 * s, col);
  ellipse(c, x + 27 * s, y + 5 * s, 26 * s, 12 * s, col); ellipse(c, x + 2 * s, y - 9 * s, 22 * s, 13 * s, col);
}
export function bird(c, x, y, s, col = '#33415e') {
  c.strokeStyle = col; c.lineWidth = 2.4 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
  c.beginPath(); c.arc(x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
}
export function star(c, x, y, r, col) {
  c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}
export function pine(c, x, y, s, col = '#1f5c46', snow = false) {
  rrect(c, x - 3 * s, y - 14 * s, 6 * s, 16 * s, 2, '#5b3a26');
  for (let i = 0; i < 3; i++) {
    const w = (30 - i * 7) * s, ty = y - 12 * s - i * 20 * s;
    poly(c, [[x - w / 2, ty], [x + w / 2, ty], [x, ty - 30 * s]], col);
    if (snow) poly(c, [[x - w / 4, ty - 14 * s], [x + w / 4, ty - 14 * s], [x, ty - 30 * s]], 'rgba(255,255,255,.85)');
  }
}
export function leafTree(c, x, y, s, col = '#2e7d4f', col2 = '#46a05e') {
  c.strokeStyle = '#5b3a26'; c.lineWidth = 7 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 4 * s, y - 34 * s, x - 2 * s, y - 58 * s); c.stroke();
  circle(c, x - 22 * s, y - 62 * s, 24 * s, col); circle(c, x + 22 * s, y - 66 * s, 26 * s, col);
  circle(c, x, y - 88 * s, 30 * s, col2); circle(c, x - 8 * s, y - 74 * s, 20 * s, col2);
}
export function house(c, x, y, w, h, wall, roof, litWindows = true) {
  rrect(c, x, y, w, h, 3, wall);
  poly(c, [[x - 8, y + 2], [x + w + 8, y + 2], [x + w / 2, y - h * 0.52]], roof);
  rrect(c, x + w / 2 - 9, y + h - 34, 18, 34, 7, '#4a3220');
  circle(c, x + w / 2 + 5, y + h - 17, 2.2, '#e8b34b');
  for (const wx of [x + 12, x + w - 30]) {
    rrect(c, wx, y + 16, 18, 20, 2, litWindows ? '#ffd97a' : '#33415e');
    line(c, wx + 9, y + 16, wx + 9, y + 36, 'rgba(90,60,30,.8)', 2);
    line(c, wx, y + 26, wx + 18, y + 26, 'rgba(90,60,30,.8)', 2);
  }
}
export function lantern(c, x, y, r, col, glowCol = 'rgba(255,190,90,.35)') {
  glow(c, x, y, r * 3.1, glowCol);
  ellipse(c, x, y, r * 0.82, r, col);
  c.strokeStyle = 'rgba(90,40,20,.45)'; c.lineWidth = 1.4;
  for (const k of [-0.45, 0, 0.45]) { c.beginPath(); c.ellipse(x, y, Math.abs(r * k) + 1, r, 0, 0, 7); c.stroke(); }
  rrect(c, x - r * 0.4, y - r - 4, r * 0.8, 5, 2, '#7a4a22');
  line(c, x, y + r, x, y + r + 9, '#e8b34b', 2.4);
}
export function fishShape(c, x, y, s, col, flip = 1, stripe = null) {
  c.save(); c.translate(x, y); c.scale(flip * s, s);
  ellipse(c, 0, 0, 22, 11, col);
  poly(c, [[-18, 0], [-32, -11], [-32, 11]], col);
  if (stripe) { c.fillStyle = stripe; c.beginPath(); c.ellipse(4, 0, 5, 10.5, 0, 0, 7); c.fill(); }
  circle(c, 13, -3, 2.6, '#14202e'); circle(c, 14, -4, 0.9, '#fff');
  c.strokeStyle = 'rgba(20,32,46,.35)'; c.lineWidth = 1.6;
  c.beginPath(); c.arc(7, 0, 8, -1.1, 1.1); c.stroke();
  c.restore();
}
export function flower(c, x, y, s, petal, centre = '#ffd97a') {
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2;
    ellipse(c, x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 5.5 * s, 4 * s, petal, a);
  }
  circle(c, x, y, 3.4 * s, centre);
}
export function grassTuft(c, x, y, s, col = '#3f9e5f') {
  c.strokeStyle = col; c.lineWidth = 2 * s; c.lineCap = 'round';
  for (const dx of [-7, -3, 0, 3, 7]) {
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dx * s, y - 9 * s, x + dx * 1.7 * s, y - 15 * s); c.stroke();
  }
}
export function sparkleField(c, rng, w, h, n, col = 'rgba(255,255,255,.8)', maxY = null) {
  for (let i = 0; i < n; i++) {
    const x = rng() * w, y = rng() * (maxY ?? h), r = 0.8 + rng() * 1.8;
    circle(c, x, y, r, col);
  }
}
// A soft darkened edge so each picture reads as a framed painting.
export function vignette(c, w, h) {
  const g = c.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, h * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,6,24,.28)');
  c.fillStyle = g; c.fillRect(0, 0, w, h);
}
