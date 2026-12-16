const EDU_LINE = 'rgba(0,0,0,.28)';
function eduDisc(c, x, y, rx, ry, fill, line) {
  c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  c.fillStyle = fill; c.fill();
  if (line !== false) { c.strokeStyle = EDU_LINE; c.lineWidth = 1; c.stroke(); }
}
function eduPoly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (const q of pts.slice(1)) c.lineTo(q[0], q[1]);
  c.closePath();
  c.fillStyle = fill; c.fill();
  c.strokeStyle = EDU_LINE; c.lineWidth = 1; c.stroke();
}
function eduShadow(c, x, y, rx) {
  eduDisc(c, x, y, rx, rx * 0.22, 'rgba(0,0,0,.13)', false);
}
function drawBall(c, x, y, size) {
  const s = size / 64, r = 22 * s, cy = y + 2 * s;
  eduShadow(c, x, y + 26 * s, 18 * s);
  eduDisc(c, x, cy, r, r, '#d9463b');
  c.save();
  c.beginPath(); c.ellipse(x, cy, r, r, 0, 0, Math.PI * 2); c.clip();
  c.beginPath();
  c.moveTo(x - r, cy - 4 * s);
  c.quadraticCurveTo(x, cy + 6 * s, x + r, cy - 4 * s);
  c.lineTo(x + r, cy + 4 * s);
  c.quadraticCurveTo(x, cy + 14 * s, x - r, cy + 4 * s);
  c.closePath();
  c.fillStyle = '#f6efe2'; c.fill();
  c.strokeStyle = EDU_LINE; c.lineWidth = 1; c.stroke();
  eduDisc(c, x + 7 * s, cy + 7 * s, r, r, 'rgba(60,0,0,.16)', false);
  c.restore();
  c.beginPath(); c.ellipse(x, cy, r, r, 0, 0, Math.PI * 2);
  c.strokeStyle = EDU_LINE; c.lineWidth = 1; c.stroke();
  eduDisc(c, x - 8 * s, cy - 10 * s, 6 * s, 3.5 * s, 'rgba(255,255,255,.55)', false);
}
function drawFlower(c, x, y, size) {
  const s = size / 64, head = [x, y - 8 * s];
  eduShadow(c, x, y + 27 * s, 10 * s);
  c.beginPath(); c.moveTo(x, y + 27 * s);
  c.quadraticCurveTo(x - 3 * s, y + 10 * s, head[0], head[1]);
  c.strokeStyle = '#3f8a3a'; c.lineWidth = 3 * s; c.stroke();
  for (const [dx, dy, a] of [[-7, 16, -0.6], [7, 12, 0.6]]) {
    c.beginPath();
    c.ellipse(x + dx * s, y + dy * s, 7 * s, 3 * s, a, 0, Math.PI * 2);
    c.fillStyle = '#5aa548'; c.fill();
    c.strokeStyle = EDU_LINE; c.lineWidth = 1; c.stroke();
  }
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3 - Math.PI / 2;
    c.beginPath();
    c.ellipse(head[0] + Math.cos(a) * 10 * s, head[1] + Math.sin(a) * 10 * s,
              9 * s, 6 * s, a, 0, Math.PI * 2);
    c.fillStyle = i % 2 ? '#e86a92' : '#f07ea2'; c.fill();
    c.strokeStyle = EDU_LINE; c.lineWidth = 1; c.stroke();
  }
  eduDisc(c, head[0], head[1], 7 * s, 7 * s, '#f2c230');
  eduDisc(c, head[0] - 2 * s, head[1] - 2 * s, 2.5 * s, 2.5 * s, 'rgba(255,255,255,.45)', false);
}
function drawTruck(c, x, y, size) {
  const s = size / 64, P = (dx, dy) => [x + dx * s, y + dy * s];
  eduShadow(c, x, y + 24 * s, 27 * s);
  eduPoly(c, [P(-28, -14), P(6, -14), P(6, 14), P(-28, 14)], '#e09a3a');
  eduPoly(c, [P(-28, -14), P(6, -14), P(6, -10), P(-28, -10)], '#f0b25a');
  eduPoly(c, [P(6, -6), P(18, -6), P(28, 4), P(28, 14), P(6, 14)], '#3f6fb5');
  eduPoly(c, [P(10, -2), P(17, -2), P(24, 5), P(10, 5)], '#bfe0f2');
  eduPoly(c, [P(26, 9), P(30, 9), P(30, 15), P(26, 15)], '#555');
  eduDisc(c, x + 26 * s, y + 7 * s, 1.8 * s, 1.8 * s, '#f6e27a');
  for (const dx of [-17, 17]) {
    eduDisc(c, x + dx * s, y + 16 * s, 7.5 * s, 7.5 * s, '#2b2b2b');
    eduDisc(c, x + dx * s, y + 16 * s, 3 * s, 3 * s, '#b9b9b9');
  }
}
function drawTree(c, x, y, size) {
  const s = size / 64, o = [x, y - 8 * s];
  eduShadow(c, x, y + 27 * s, 16 * s);
  eduPoly(c, [[x - 4 * s, y + 27 * s], [x + 4 * s, y + 27 * s],
              [x + 3 * s, y + 4 * s], [x - 3 * s, y + 4 * s]], '#7a5232');
  const blob = (dx, dy, r, fill) => eduDisc(c, o[0] + dx * s, o[1] + dy * s, r * s, r * s * 0.92, fill);
  for (const [dx, dy, r] of [[-11, 4, 11], [11, 4, 11], [0, -8, 13]]) blob(dx, dy, r, '#2f6b2f');
  for (const [dx, dy, r] of [[-6, 5, 11], [7, 6, 10], [-3, -4, 12], [8, -4, 9]]) blob(dx, dy, r, '#3f8a3a');
  for (const [dx, dy, r] of [[-8, -7, 6], [2, -12, 5], [-12, 0, 4]]) blob(dx, dy, r, '#5aa548');
}
function drawStar(c, x, y, size) {
  const s = size / 64, cy = y - 1 * s, R = 27 * s, r = 11 * s;
  const at = (i, rad) => {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    return [x + rad * Math.cos(a), cy + rad * Math.sin(a)];
  };
  eduShadow(c, x, y + 27 * s, 18 * s);
  eduPoly(c, Array.from({length: 10}, (_, i) => at(i, i % 2 ? r : R)), '#f2c230');
  const facet = (a, b, fill) => {
    c.beginPath(); c.moveTo(x, cy); c.lineTo(a[0], a[1]); c.lineTo(b[0], b[1]);
    c.closePath(); c.fillStyle = fill; c.fill();
  };
  for (let k = 0; k < 5; k++) {
    const tip = at(2 * k, R);
    facet(at(2 * k - 1, r), tip, 'rgba(255,255,255,.22)');
    facet(tip, at(2 * k + 1, r), 'rgba(170,100,0,.22)');
  }
  eduPoly(c, Array.from({length: 10}, (_, i) => at(i, i % 2 ? r : R)), 'rgba(0,0,0,0)');
}
const EDU_OBJECTS = {ball: drawBall, flower: drawFlower, truck: drawTruck, tree: drawTree,
                     star: drawStar};
function drawFace(c, x, y, size, happy, fill = '#f5c542') {
  const s = size / 64;
  eduDisc(c, x, y, 28 * s, 28 * s, fill);
  c.save();
  c.beginPath(); c.ellipse(x, y, 28 * s, 28 * s, 0, 0, Math.PI * 2); c.clip();
  eduDisc(c, x + 6 * s, y + 6 * s, 24 * s, 24 * s, 'rgba(160,90,0,.10)', false);
  c.restore();
  eduDisc(c, x - 10 * s, y - 7 * s, 3.5 * s, 4.5 * s, '#3a2a10', false);
  eduDisc(c, x + 10 * s, y - 7 * s, 3.5 * s, 4.5 * s, '#3a2a10', false);
  c.beginPath();
  if (happy) {
    c.moveTo(x - 13 * s, y + 6 * s);
    c.quadraticCurveTo(x, y + 20 * s, x + 13 * s, y + 6 * s);
  } else {
    c.moveTo(x - 12 * s, y + 15 * s);
    c.quadraticCurveTo(x, y + 4 * s, x + 12 * s, y + 15 * s);
  }
  c.strokeStyle = '#3a2a10'; c.lineWidth = 3 * s; c.lineCap = 'round'; c.stroke();
  if (happy) {
    eduDisc(c, x - 17 * s, y + 5 * s, 4.5 * s, 3 * s, 'rgba(232,106,146,.45)', false);
    eduDisc(c, x + 17 * s, y + 5 * s, 4.5 * s, 3 * s, 'rgba(232,106,146,.45)', false);
  }
}
function eduCanvas(canvas, w, h) {
  const r = window.devicePixelRatio || 1;
  canvas.width = Math.round(w * r); canvas.height = Math.round(h * r);
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  const c = canvas.getContext('2d');
  c.setTransform(r, 0, 0, r, 0, 0);
  return c;
}
