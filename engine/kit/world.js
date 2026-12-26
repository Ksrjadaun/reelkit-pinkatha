// Pinkatha sets: ink-outlined flat shapes, golden-hour light with purple shadows, perspective stone path,
// teal palms, petal confetti. Baked once into offscreen layers (far ones pre-blurred), drawn with parallax.
const LW = 1560, LH = 2600, OX = -240, OY = -340;
function bake(fn, blur = 0) {
  const c = mk(LW, LH), x = c.getContext('2d'); x.translate(-OX, -OY); fn(x);
  if (!blur) return c;
  const d = mk(LW, LH), y = d.getContext('2d'); y.filter = `blur(${blur}px)`; y.drawImage(c, 0, 0); return d;
}
const PAL = {
  day: {
    sky: [[0, '#5b4b9c'], [.22, '#9a6fb4'], [.38, '#df93ae'], [.48, '#f6b68a'], [.56, '#ffd39a'], [1, '#ffd39a']], sun: [600, 1010, 'rgba(255,214,150,'],
    hill: ['#a477b4', '#8a63a6'], far: ['#4c4f8f', '#5a5b9c', '#45467f'], tree: ['#1f5c66', '#256b72', '#18505a'], treeHi: '#3f9490', trunk: '#3b2448',
    ground: ['#e3a37e', '#b47d98', '#7d5a96', '#5a3f7c'], slab: ['#d9b4b8', '#c69aaf', '#a982a6'], slabLine: '#6f4f86', light: 'rgba(255,190,110,',
    wall: '#f0a165', wallDk: '#9c5f8a', thatch: ['#f2c25a', '#d99a3c'], door: '#ffcf80', petals: ['#ff5a4a', '#ffb13b', '#ff7aa8', '#fff0c8'],
  },
  dusk: {
    sky: [[0, '#0e0f33'], [.3, '#1d1c55'], [.46, '#3a2a6e'], [.54, '#6a3f84'], [1, '#6a3f84']], sun: [600, 1040, 'rgba(255,170,110,'],
    hill: ['#3a2c6a', '#2f245c'], far: ['#1f1e4c', '#242358', '#1b1a42'], tree: ['#123a48', '#164452', '#0e3040'], treeHi: '#2a6a72', trunk: '#1b1230',
    ground: ['#5c3f7c', '#4a336e', '#3a2860', '#2a1d4c'], slab: ['#6e5594', '#5f4886', '#4f3b74'], slabLine: '#2a1d48', light: 'rgba(255,170,90,',
    wall: '#b0607a', wallDk: '#4f3270', thatch: ['#b57a4a', '#8f5a3a'], door: '#ffb85a', petals: ['#ff5a4a', '#ffb13b', '#ff7aa8', '#fff0c8'],
  }
};
const HORIZON = 1080, VPX = 600;
function skyFill(x, P, c) {
  const off = c ? (c.y - 1100) * -.08 : 0;
  const g = x.createLinearGradient(0, -200 + off, 0, HORIZON * 1.25 + off); for (const [o, col] of P.sky) g.addColorStop(o, col);
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const [sx, sy, sc] = P.sun, r = x.createRadialGradient(W / 2 + (sx - W / 2) * .5, sy * .6 + off + 300, 0, W / 2, sy * .6 + off + 300, 700);
  r.addColorStop(0, sc + '.9)'); r.addColorStop(.25, sc + '.4)'); r.addColorStop(1, sc + '0)'); x.fillStyle = r; x.fillRect(0, 0, W, H);
}
// palm: curved trunk with ring marks + fan of fronds, all ink outlined
function palm(x, X, Y, h, lean, P, r) {
  const top = [X + lean * h * .35, Y - h], ctl = [X + lean * h * .05, Y - h * .55];
  x.beginPath(); x.moveTo(X - 13, Y); x.quadraticCurveTo(ctl[0] - 10, ctl[1], top[0] - 7, top[1]); x.lineTo(top[0] + 7, top[1]); x.quadraticCurveTo(ctl[0] + 10, ctl[1], X + 13, Y); x.closePath();
  x.fillStyle = P.trunk; x.fill(); outline(x, 5);
  x.strokeStyle = P.treeHi; x.lineWidth = 2; for (let k = 1; k < 14; k++) { const f = k / 14, px = (1 - f) * (1 - f) * X + 2 * f * (1 - f) * ctl[0] + f * f * top[0], py = (1 - f) * (1 - f) * Y + 2 * f * (1 - f) * ctl[1] + f * f * top[1]; x.beginPath(); x.moveTo(px - 10, py); x.lineTo(px + 10, py - 3); x.stroke() }
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / (n - 1) - .5) * 3.6 + (r() - .5) * .2, L = h * (.32 + r() * .1), droop = .55;
    const ex = top[0] + Math.cos(a) * L, ey = top[1] + Math.sin(a) * L * .55 + L * droop * Math.abs(Math.cos(a));
    const mx = top[0] + Math.cos(a) * L * .5, my = top[1] + Math.sin(a) * L * .5 - 20;
    x.beginPath(); x.moveTo(top[0], top[1]); x.quadraticCurveTo(mx, my - 18, ex, ey); x.quadraticCurveTo(mx, my + 22, top[0], top[1] + 6); x.closePath();
    x.fillStyle = P.tree[i % 3]; x.fill(); outline(x, 4);
    x.strokeStyle = P.treeHi; x.lineWidth = 2; for (let k = 1; k < 9; k++) { const f = k / 9, px = lerp(top[0], ex, f), py = lerp(top[1], ey, f) - Math.sin(f * Math.PI) * 18; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a + 1.3) * 16, py + Math.sin(a + 1.3) * 16); x.stroke() }
  }
}
// round leafy tree: lobed blob, ink outlined, light leaf strokes
function roundTree(x, X, Y, R, P, r) {
  x.beginPath(); x.moveTo(X - R * .1, Y); x.lineTo(X - R * .06, Y - R * 1.3); x.lineTo(X + R * .06, Y - R * 1.3); x.lineTo(X + R * .1, Y); x.closePath(); x.fillStyle = P.trunk; x.fill(); outline(x, 4);
  const cx = X, cy = Y - R * 1.6, pts = [];
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, rr = R * (.85 + r() * .25); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .85]) }
  x.beginPath(); for (let i = 0; i < pts.length; i++) { const p0 = pts[i], p1 = pts[(i + 1) % pts.length], mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2, a = Math.atan2(my - cy, mx - cx); i ? 0 : x.moveTo(p0[0], p0[1]); x.quadraticCurveTo(mx + Math.cos(a) * R * .25, my + Math.sin(a) * R * .25, p1[0], p1[1]) } x.closePath();
  x.fillStyle = P.tree[(r() * 3) | 0]; x.fill();
  x.save(); x.clip(); x.fillStyle = 'rgba(20,10,50,.25)'; x.beginPath(); x.ellipse(cx + R * .5, cy + R * .4, R, R * .8, 0, 0, TAU); x.fill(); x.restore(); outline(x, 4.5);
  x.strokeStyle = P.treeHi; x.lineWidth = 2.5; x.lineCap = 'round'; for (let i = 0; i < 22; i++) { const a = r() * TAU, d = r() * R * .75, px = cx + Math.cos(a) * d, py = cy + Math.sin(a) * d * .8; x.beginPath(); x.arc(px, py, 9, Math.PI * 1.1, Math.PI * 1.7); x.stroke() }
}
function cloud(x, X, Y, s, P) {   // flat ink-outlined cartoon cloud, lit underside
  x.save(); x.translate(X, Y); x.scale(s, s);
  const pf = [[-120, 0, 60], [-50, -40, 80], [40, -50, 90], [120, -10, 66], [180, 10, 46]];
  const path = () => { x.beginPath(); for (const [a, b, r] of pf) { x.moveTo(a + r, b); x.arc(a, b, r, 0, TAU) } x.rect(-170, 0, 390, 50) };
  path(); outline(x, 10); path(); x.fillStyle = P === PAL.dusk ? '#3b2f72' : '#f6d2d6'; x.fill();
  x.beginPath(); x.rect(-180, 20, 410, 40); x.fillStyle = P === PAL.dusk ? '#2c2360' : '#f2a99a'; x.fill();
  x.restore();
}
function farLayer(P) {
  return bake(x => {
    const r = RNG(11);
    for (const [X, Y, s] of [[60, 380, 1], [820, 250, 1.2], [420, 620, .8], [1180, 700, .9], [-120, 820, .7]]) cloud(x, X, Y, s, P);
    x.beginPath(); x.moveTo(OX, HORIZON); for (let X = OX; X <= OX + LW; X += 60) x.lineTo(X, HORIZON - 150 - Math.sin(X * .006) * 70 - Math.sin(X * .017) * 30); x.lineTo(OX + LW, HORIZON + 40); x.lineTo(OX, HORIZON + 40); x.closePath(); x.fillStyle = P.hill[0]; x.fill(); outline(x, 3);
    for (let i = 0; i < 26; i++) roundTree(x, OX + i * 62 + r() * 30, HORIZON + 10, 34 + r() * 18, { ...P, tree: P.far, treeHi: P.hill[0] }, r);
  }, 3);
}
function midLayer(P) {
  return bake(x => {
    const r = RNG(21);
    for (const [X, h, l] of [[-120, 1150, .35], [40, 1020, .2], [1040, 1100, -.3], [1210, 1240, -.4]]) palm(x, X, HORIZON + 140, h, l, P, r);
    for (const [X, R] of [[200, 110], [930, 125], [-30, 100], [1300, 120]]) roundTree(x, X, HORIZON + 60, R, P, r);
  }, 1.5);
}
// straight stone path converging to the vanishing point
const PATH_C = [[560, 2600, 820], [565, 2100, 600], [572, 1700, 420], [580, 1400, 280], [590, 1200, 160], [598, 1090, 40]];
function pathEdges(pts = PATH_C) { const Lp = [], Rp = []; for (const [X, Y, w] of pts) { Lp.push([X - w / 2, Y]); Rp.push([X + w / 2, Y]) } return [Lp, Rp] }
const pathAt = (Y, pts = PATH_C) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, y0, w0] = pts[i], [x1, y1, w1] = pts[i + 1]; if (Y <= y0 && Y >= y1) { const f = (y0 - Y) / (y0 - y1); return [lerp(x0, x1, f), lerp(w0, w1, f)] } } return Y > pts[0][1] ? [pts[0][0], pts[0][2]] : [pts.at(-1)[0], pts.at(-1)[2]] };
function groundBase(x, P, r, path = PATH_C) {
  const g = x.createLinearGradient(0, HORIZON, 0, OY + LH); g.addColorStop(0, P.ground[0]); g.addColorStop(.12, P.ground[1]); g.addColorStop(.4, P.ground[2]); g.addColorStop(1, P.ground[3]);
  x.fillStyle = g; x.fillRect(OX, HORIZON, LW, LH);
  x.beginPath(); x.moveTo(OX, HORIZON); x.lineTo(OX + LW, HORIZON); outline(x, 4);
  // warm light pools
  for (const [X, Y, R] of [[600, 1150, 520], [250, 1500, 300], [900, 1600, 320]]) { const lg = x.createRadialGradient(X, Y, 0, X, Y, R); lg.addColorStop(0, P.light + '.32)'); lg.addColorStop(1, P.light + '0)'); x.fillStyle = lg; x.beginPath(); x.ellipse(X, Y, R * 1.4, R * .5, 0, 0, TAU); x.fill() }
  // grass tufts as ink strokes
  for (let i = 0; i < 260; i++) {
    const Y = HORIZON + 20 + Math.pow(r(), 1.3) * 1500, s = .35 + (Y - HORIZON) / 900, X = OX + r() * LW, [px, pw] = pathAt(Y, path);
    if (Math.abs(X - px) < pw / 2 + 20 * s) continue;
    x.strokeStyle = r() < .5 ? P.tree[0] : P.treeHi; x.lineWidth = 2.5 * s; x.lineCap = 'round';
    for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(X + k * 4 * s, Y); x.quadraticCurveTo(X + k * 5 * s, Y - 12 * s, X + k * 10 * s, Y - (16 + r() * 12) * s); x.stroke() }
  }
  // stone path: slabs in perspective
  const [Lp, Rp] = pathEdges(path);
  x.beginPath(); smoothLine(x, Lp); smoothLine(x, Rp.slice().reverse(), false); x.closePath(); x.fillStyle = P.slab[1]; x.fill();
  x.save(); x.clip();
  const pg = x.createLinearGradient(0, HORIZON, 0, 2600); pg.addColorStop(0, P.slab[0]); pg.addColorStop(1, P.slab[2]); x.fillStyle = pg; x.fillRect(OX, HORIZON, LW, LH);
  x.strokeStyle = P.slabLine; x.lineWidth = 2.5;
  let Y = HORIZON + 8, k = 0;
  while (Y < 2700) { const nY = Y + 6 + (Y - HORIZON) * .16; const [px, pw] = pathAt(Y, path); x.beginPath(); x.moveTo(px - pw, Y); x.lineTo(px + pw, Y); x.stroke();
    const n = 3, off = k % 2 ? .5 : 0; for (let j = 0; j <= n; j++) { const f = (j + off) / n - .5; const [qx, qw] = pathAt(nY, path); x.beginPath(); x.moveTo(px + f * pw, Y); x.lineTo(qx + f * qw, nY); x.stroke() }
    if (r() < .5) { x.fillStyle = 'rgba(255,230,210,.18)'; x.fillRect(px - pw / 2 + r() * pw * .6, Y + 1, pw * .2, nY - Y - 2) }
    Y = nY; k++ }
  x.restore();
  x.lineWidth = 5; x.strokeStyle = C.ink; x.beginPath(); smoothLine(x, Lp); x.stroke(); x.beginPath(); smoothLine(x, Rp); x.stroke();
  // bamboo fence along both path edges, posts in perspective
  for (const side of [-1, 1]) {
    const posts = []; for (let k = 0; k < 9; k++) { const Y = HORIZON + 40 + Math.pow(k / 8, 1.8) * 900; const [px, pw] = pathAt(Y, path); posts.push([px + side * (pw / 2 + 60 + (Y - HORIZON) * .25), Y, .3 + (Y - HORIZON) / 700]) }
    for (const rail of [.45, .8]) { x.beginPath(); posts.forEach(([X, Y, s], i) => i ? x.lineTo(X, Y - 110 * s * rail) : x.moveTo(X, Y - 110 * s * rail)); x.lineWidth = 6 + 4; x.strokeStyle = C.ink; x.stroke(); x.lineWidth = 6; x.strokeStyle = '#d6a45a'; x.stroke() }
    for (const [X, Y, s] of posts) { x.beginPath(); x.roundRect(X - 7 * s, Y - 130 * s, 14 * s, 130 * s, 4 * s); x.fillStyle = '#c99048'; x.fill(); outline(x, 3.5 * s + 1) }
  }
  // petal confetti
  for (let i = 0; i < 380; i++) { const Y = HORIZON + 30 + Math.pow(r(), 1.2) * 1550, s = .3 + (Y - HORIZON) / 700; x.save(); x.translate(OX + r() * LW, Y); x.rotate(r() * TAU); x.fillStyle = P.petals[(r() * 4) | 0]; x.globalAlpha = .85; x.fillRect(-7 * s, -3 * s, 14 * s, 6 * s); x.restore() }
}
function smoothLine(x, pts, move = true) {
  if (move) x.moveTo(...pts[0]);
  for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; x.quadraticCurveTo(pts[i][0], pts[i][1], mx, my) }
  x.lineTo(...pts[pts.length - 1]);
}
// mud hut with thatch, ink outlined; lit front, purple side
function hut(x, X, Y, s, P, glow = 0) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  x.beginPath(); x.ellipse(0, 8, 300, 40, 0, 0, TAU); x.fillStyle = 'rgba(30,10,60,.3)'; x.fill();
  // side wall (shadow) + front wall
  x.beginPath(); x.moveTo(120, 0); x.lineTo(250, -40); x.lineTo(250, -250); x.lineTo(120, -230); x.closePath(); x.fillStyle = P.wallDk; x.fill(); outline(x, 5);
  x.beginPath(); x.rect(-220, -230, 340, 230); x.fillStyle = P.wall; x.fill(); outline(x, 5);
  x.strokeStyle = 'rgba(120,50,40,.35)'; x.lineWidth = 3; for (const [a, b, c] of [[-190, -150, 70], [-40, -90, 50], [40, -190, 40], [-150, -60, 50]]) { x.beginPath(); x.moveTo(a, b); x.lineTo(a + c, b); x.stroke() }
  // door
  x.beginPath(); x.moveTo(-90, 0); x.lineTo(-90, -130); x.quadraticCurveTo(-50, -170, -10, -130); x.lineTo(-10, 0); x.closePath();
  const dg = x.createLinearGradient(0, -160, 0, 0); dg.addColorStop(0, P.door); dg.addColorStop(1, '#ff9a4a'); x.fillStyle = dg; x.fill(); outline(x, 5);
  if (glow) { const gg = x.createRadialGradient(-50, -60, 0, -50, -60, 260); gg.addColorStop(0, 'rgba(255,190,100,.5)'); gg.addColorStop(1, 'rgba(255,150,60,0)'); x.fillStyle = gg; x.fillRect(-320, -330, 540, 400) }
  // toran across the door
  x.beginPath(); x.moveTo(-100, -150); x.quadraticCurveTo(-50, -130, 0, -150); outline(x, 4); for (let i = 0; i < 6; i++) { const px = -95 + i * 19, py = -146 + Math.sin(i / 5 * Math.PI) * 9; x.beginPath(); x.moveTo(px, py); x.lineTo(px - 6, py + 18); x.lineTo(px + 6, py + 18); x.closePath(); x.fillStyle = i % 2 ? '#2f9e5a' : '#f7a52a'; x.fill(); outline(x, 2.5) }
  // window
  x.beginPath(); x.rect(30, -170, 60, 60); x.fillStyle = P.door; x.fill(); outline(x, 4); x.beginPath(); x.moveTo(60, -170); x.lineTo(60, -110); x.moveTo(30, -140); x.lineTo(90, -140); outline(x, 4);
  // thatch roof
  x.beginPath(); x.moveTo(-270, -205); x.lineTo(-60, -400); x.lineTo(160, -230); x.lineTo(300, -270); x.lineTo(70, -420); x.lineTo(-60, -400); x.moveTo(-270, -205); x.lineTo(160, -230); x.lineTo(-60, -400); x.closePath();
  x.beginPath(); x.moveTo(-275, -200); x.lineTo(-60, -405); x.lineTo(165, -226); x.closePath(); x.fillStyle = P.thatch[0]; x.fill(); outline(x, 5.5);
  x.beginPath(); x.moveTo(-60, -405); x.lineTo(80, -425); x.lineTo(300, -265); x.lineTo(165, -226); x.closePath(); x.fillStyle = P.thatch[1]; x.fill(); x.save(); x.clip(); x.fillStyle = 'rgba(70,30,100,.3)'; x.fillRect(-100, -450, 450, 260); x.restore(); outline(x, 5.5);
  x.strokeStyle = 'rgba(120,60,20,.6)'; x.lineWidth = 2.5; for (let i = 1; i < 16; i++) { const f = i / 16; x.beginPath(); x.moveTo(lerp(-275, 165, f), lerp(-200, -226, f)); x.lineTo(lerp(-275, 165, f) * .7 - 60 * .3 + (f - .5) * 40, lerp(-200, -226, f) - 70); x.stroke() }
  x.beginPath(); x.moveTo(-275, -200); for (let i = 0; i <= 22; i++) x.lineTo(lerp(-275, 165, i / 22), lerp(-200, -226, i / 22) + (i % 2 ? 12 : 0)); outline(x, 4);
  // clay pot + tulsi
  x.beginPath(); x.ellipse(190, -36, 38, 40, 0, 0, TAU); x.fillStyle = '#c05a33'; x.fill(); outline(x, 4.5); x.beginPath(); x.ellipse(190, -74, 20, 6, 0, 0, TAU); x.fillStyle = '#7d3a20'; x.fill(); outline(x, 4);
  x.restore();
}
const BER = [];
function berTree(x, X, Y, s, P) {
  const r = RNG(41); BER.length = 0;
  x.save(); x.translate(X, Y); x.scale(s, s);
  x.save(); x.scale(1, .2); circle(x, 0, 0, 240); x.fillStyle = 'rgba(30,10,60,.3)'; x.fill(); x.restore();
  const br = [[0, 0, -20, -330, 40], [-10, -230, -240, -200, 15], [-20, -330, -190, -500, 20], [-20, -330, 160, -540, 20], [-10, -300, 30, -620, 16]];
  for (const [a, b, c, d, w] of br) { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + c) / 2 + 30, (b + d) / 2, c, d); x.lineCap = 'round'; x.lineWidth = w + 12; x.strokeStyle = C.ink; x.stroke(); x.lineWidth = w; x.strokeStyle = '#7a4636'; x.stroke() }
  for (const [cx, cy, R] of [[-250, -220, 100], [-170, -540, 160], [160, -580, 160], [10, -680, 170], [-30, -500, 140], [220, -470, 100]]) {
    roundTreeBlob(x, cx, cy, R, P, r);
    for (let i = 0; i < 8; i++) { const a = r() * TAU, d = r() * R * .8, bx = cx + Math.cos(a) * d, by = cy + Math.sin(a) * d * .7; BER.push([X + bx * s, Y + by * s]); berry(x, bx, by, 13) }
  }
  x.restore();
}
function roundTreeBlob(x, cx, cy, R, P, r) {
  x.beginPath(); for (let i = 0; i <= 12; i++) { const a = i / 12 * TAU, rr = R * (.85 + (i % 2) * .15); const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr * .8; i ? x.quadraticCurveTo(cx + Math.cos(a - .26) * rr * 1.2, cy + Math.sin(a - .26) * rr * .96, px, py) : x.moveTo(px, py) } x.closePath();
  x.fillStyle = P.tree[(r() * 3) | 0]; x.fill(); x.save(); x.clip(); x.fillStyle = 'rgba(20,10,50,.25)'; x.beginPath(); x.ellipse(cx + R * .5, cy + R * .4, R, R * .8, 0, 0, TAU); x.fill(); x.restore(); outline(x, 5);
  x.strokeStyle = P.treeHi; x.lineWidth = 2.5; for (let i = 0; i < 12; i++) { const a = r() * TAU, d = r() * R * .7; x.beginPath(); x.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * .8, 9, Math.PI * 1.1, Math.PI * 1.7); x.stroke() }
}
function foreLayer(P) {
  return bake(x => {
    const r = RNG(57);
    const frond = (X, Y, n, R, dir) => { for (let i = 0; i < n; i++) { const a = dir + (r() - .5) * 1.4, L = R * (.6 + r() * .5); x.save(); x.translate(X + (r() - .5) * R * .5, Y + (r() - .5) * R * .3); x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * .5, -L * .2, L, 0); x.quadraticCurveTo(L * .5, L * .2, 0, 0); x.fillStyle = P.tree[(r() * 3) | 0]; x.fill(); outline(x, 4); x.restore() } };
    frond(-160, 2150, 22, 420, -.6); frond(1240, 2150, 22, 420, -2.5); frond(-140, -200, 14, 360, .6); frond(1220, -220, 14, 360, 2.5);
  }, 7);
}
const WORLD = {};
const RIVER_PATH = [[290, 2600, 620], [310, 2050, 440], [340, 1600, 290], [380, 1300, 170], [430, 1090, 40]];
function riverBank(x, P) {
  x.beginPath(); x.moveTo(640, HORIZON);
  x.bezierCurveTo(610, HORIZON + 180, 560, HORIZON + 420, 500, OY + LH);
  x.lineTo(OX + LW, OY + LH); x.lineTo(OX + LW, HORIZON); x.closePath();
  const rg = x.createLinearGradient(500, HORIZON, OX + LW, OY + LH);
  if (P === PAL.dusk) { rg.addColorStop(0, '#2a3a6a'); rg.addColorStop(.5, '#1d2b54'); rg.addColorStop(1, '#121a38') }
  else { rg.addColorStop(0, '#df93ae'); rg.addColorStop(.35, '#8a72a8'); rg.addColorStop(1, '#3b4f82') }
  x.fillStyle = rg; x.fill();
  x.save(); x.clip();
  const sg = x.createRadialGradient(840, HORIZON + 120, 0, 840, HORIZON + 120, 340);
  sg.addColorStop(0, P.light + '.48)'); sg.addColorStop(1, P.light + '0)');
  x.fillStyle = sg; x.fillRect(480, HORIZON, 840, 900);
  x.strokeStyle = 'rgba(255,225,180,.38)'; x.lineWidth = 4;
  for (let i = 0; i < 24; i++) { const y = HORIZON + 60 + i * 54, rx = 680 + (i % 4) * 90; x.beginPath(); x.moveTo(rx - 48, y); x.quadraticCurveTo(rx, y - 5, rx + 48, y); x.stroke() }
  x.restore();
  x.beginPath(); x.moveTo(640, HORIZON); x.bezierCurveTo(610, HORIZON + 180, 560, HORIZON + 420, 500, OY + LH);
  outline(x, 6, C.ink);
}
function setuStones(x, P) {
  const r = RNG(88);
  for (let i = 0; i < 12; i++) {
    const u = i / 11, X = lerp(575, 1020, u), Y = lerp(1555, 1140, u), sc = lerp(1.05, .36, u);
    x.save(); x.translate(X + (r() - .5) * 28, Y + (r() - .5) * 16); x.scale(sc, sc);
    x.beginPath(); x.ellipse(0, 0, 54, 26, (r() - .5) * .25, 0, TAU);
    x.fillStyle = P === PAL.dusk ? '#6e5594' : '#8a72a8'; x.fill(); outline(x, 5, C.ink);
    x.restore();
  }
}
function boat(x, t, X, Y, s = 1, o = {}) {
  x.save(); x.translate(X, Y + sw(t, .8, 4)); x.scale(s, s);
  x.strokeStyle = 'rgba(255,225,190,.45)'; x.lineWidth = 4;
  for (const w of [0, 1]) { const ww = 210 + w * 40 + sw(t, .7, 10, w); x.beginPath(); x.ellipse(0, 18 + w * 14, ww, 14, 0, 0.08 * Math.PI, 0.92 * Math.PI); x.stroke() }
  x.beginPath(); x.moveTo(-220, -24); x.quadraticCurveTo(-185, 34, 0, 34); x.quadraticCurveTo(185, 34, 220, -24);
  x.quadraticCurveTo(0, 0, -220, -24); x.closePath(); x.fillStyle = C.wood; x.fill();
  x.save(); x.clip(); x.fillStyle = 'rgba(60,20,90,.28)'; x.fillRect(10, -40, 230, 90);
  x.strokeStyle = C.woodDk; x.lineWidth = 3.5; for (const py of [-4, 12]) { x.beginPath(); x.moveTo(-210, py); x.lineTo(210, py); x.stroke() } x.restore();
  outline(x, 6, C.ink);
  x.beginPath(); x.ellipse(0, -16, 200, 16, 0, 0, TAU); x.fillStyle = C.woodDk; x.fill(); outline(x, 5, C.ink);
  if (o.passengers) o.passengers(x);
  x.restore();
}
function palaceCourtyard(x, P) {
  const g = x.createLinearGradient(0, HORIZON, 0, OY + LH);
  g.addColorStop(0, P.slab[0]); g.addColorStop(.3, P.slab[1]); g.addColorStop(1, P.slab[2]);
  x.fillStyle = g; x.fillRect(OX, HORIZON, LW, LH);
  // courtyard flagstones in perspective
  x.strokeStyle = P.slabLine; x.lineWidth = 2.5;
  let Y = HORIZON + 18;
  while (Y < 2650) {
    x.beginPath(); x.moveTo(OX, Y); x.lineTo(OX + LW, Y); x.stroke();
    const step = 120 + (Y - HORIZON) * .22;
    for (let X = 600 % step - step * 6; X < OX + LW; X += step) {
      x.beginPath(); x.moveTo(X, Y); x.lineTo(600 + (X - 600) * 1.18, Y + 10 + (Y - HORIZON) * .16); x.stroke();
    }
    Y += 10 + (Y - HORIZON) * .16;
  }
  // central crimson ceremonial carpet leading to the throne pavilion
  x.beginPath(); x.moveTo(490, HORIZON + 20); x.lineTo(650, HORIZON + 20); x.lineTo(840, 2600); x.lineTo(300, 2600); x.closePath();
  x.fillStyle = P === PAL.dusk ? '#3a2a6e' : '#9c2338'; x.fill();
  x.lineWidth = 6; x.strokeStyle = C.goldDk; x.stroke(); outline(x, 4, C.ink);
  // distant royal sandstone colonnade + dome shikhara along HORIZON
  x.beginPath(); x.rect(OX, HORIZON - 26, LW, 34); x.fillStyle = P.wallDk; x.fill(); outline(x, 4, C.ink);
  for (const px of [120, 320, 820, 1020]) {
    x.beginPath(); x.roundRect(px - 22, HORIZON - 235, 44, 215, 6); x.fillStyle = P.wall; x.fill(); outline(x, 4.5, C.ink);
    x.beginPath(); x.roundRect(px - 30, HORIZON - 245, 60, 18, 6); x.fillStyle = C.goldDk; x.fill(); outline(x, 4, C.ink);
  }
  // central royal arch + dome behind the throne spot
  x.beginPath(); x.rect(360, HORIZON - 270, 420, 270); x.fillStyle = P.wallDk; x.fill(); outline(x, 5, C.ink);
  x.beginPath(); x.moveTo(430, HORIZON); x.lineTo(430, HORIZON - 150); x.quadraticCurveTo(570, HORIZON - 235, 710, HORIZON - 150); x.lineTo(710, HORIZON); x.closePath();
  x.fillStyle = P.door; x.fill(); outline(x, 5, C.ink);
  x.beginPath(); x.moveTo(430, HORIZON - 270); x.quadraticCurveTo(570, HORIZON - 395, 710, HORIZON - 270); x.closePath();
  x.fillStyle = P.wall; x.fill(); outline(x, 5, C.ink);
  x.beginPath(); x.moveTo(570, HORIZON - 348); x.lineTo(570, HORIZON - 392); outline(x, 5, C.ink);
  circle(x, 570, HORIZON - 396, 10); x.fillStyle = C.gold; x.fill(); outline(x, 3.5, C.ink);
}
function throne(x, X, Y, s = 1, o = {}) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  x.save(); x.scale(1, .22); circle(x, 0, 8, 175); x.fillStyle = 'rgba(30,10,50,.32)'; x.fill(); x.restore();
  // ornate gold backrest arch
  x.beginPath(); x.moveTo(-104, -108); x.lineTo(-104, -270); x.quadraticCurveTo(0, -355, 104, -270); x.lineTo(104, -108); x.closePath();
  x.fillStyle = C.goldDk; x.fill(); outline(x, 6, C.ink);
  x.beginPath(); x.moveTo(-82, -112); x.lineTo(-82, -256); x.quadraticCurveTo(0, -322, 82, -256); x.lineTo(82, -112); x.closePath();
  x.fillStyle = '#9c2338'; x.fill(); outline(x, 4.5, C.ink);
  circle(x, 0, -248, 22); x.fillStyle = C.gold; x.fill(); outline(x, 4, C.ink);
  // stepped base + seat + cushion
  x.beginPath(); x.roundRect(-146, -42, 292, 42, 8); x.fillStyle = C.goldDk; x.fill(); outline(x, 5.5, C.ink);
  x.beginPath(); x.roundRect(-124, -108, 248, 68, 10); x.fillStyle = C.gold; x.fill(); outline(x, 6, C.ink);
  x.beginPath(); x.ellipse(0, -108, 92, 20, 0, 0, TAU); x.fillStyle = '#e2463a'; x.fill(); outline(x, 4.5, C.ink);
  for (const sx of [-1, 1]) {
    x.beginPath(); x.roundRect(sx * 102 - 14, -168, 28, 64, 10); x.fillStyle = C.gold; x.fill(); outline(x, 5, C.ink);
  }
  if (o.padukas) padukaPair(x, 0, -120, .92, typeof o.padukas === 'object' ? o.padukas.glow : .85);
  x.restore();
}
function swarnaMahal(x, X, Y, s, P, glow = 1) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  if (glow > .05) {
    const gg = x.createRadialGradient(-20, -210, 0, -20, -210, 420);
    gg.addColorStop(0, `rgba(255,215,120,${.5 * glow})`); gg.addColorStop(1, 'rgba(255,215,120,0)');
    x.fillStyle = gg; x.fillRect(-440, -640, 880, 700);
  }
  x.beginPath(); x.ellipse(0, 8, 310, 42, 0, 0, TAU); x.fillStyle = 'rgba(30,10,60,.3)'; x.fill();
  // side shadow wing + glowing gold facade
  x.beginPath(); x.moveTo(130, 0); x.lineTo(255, -42); x.lineTo(255, -260); x.lineTo(130, -240); x.closePath();
  x.fillStyle = C.goldDk; x.fill(); outline(x, 5);
  x.beginPath(); x.rect(-230, -240, 360, 240); x.fillStyle = C.gold; x.fill(); outline(x, 5.5);
  // arched doorway
  x.beginPath(); x.moveTo(-105, 0); x.lineTo(-105, -140); x.quadraticCurveTo(-50, -195, 5, -140); x.lineTo(5, 0); x.closePath();
  x.fillStyle = '#9c2338'; x.fill(); outline(x, 5);
  x.beginPath(); x.moveTo(-88, 0); x.lineTo(-88, -132); x.quadraticCurveTo(-50, -172, -12, -132); x.lineTo(-12, 0); x.closePath();
  x.fillStyle = P.door; x.fill(); outline(x, 4);
  // pillars + windows + triple golden domes
  for (const px of [-210, 105]) { x.beginPath(); x.roundRect(px, -240, 24, 240, 4); x.fillStyle = C.goldDk; x.fill(); outline(x, 4) }
  for (const [wx, wy] of [[-162, -165], [46, -165]]) {
    x.beginPath(); x.roundRect(wx, wy, 36, 56, [18, 18, 4, 4]); x.fillStyle = P.door; x.fill(); outline(x, 3.5);
  }
  for (const [dx, dy, rw] of [[-130, -240, 75], [50, -240, 75], [-45, -240, 115]]) {
    x.beginPath(); x.moveTo(dx - rw, dy); x.quadraticCurveTo(dx, dy - rw * 1.35, dx + rw, dy); x.closePath();
    x.fillStyle = C.gold; x.fill(); outline(x, 5);
    x.beginPath(); x.moveTo(dx, dy - rw * .78); x.lineTo(dx, dy - rw * 1.18); outline(x, 4);
    circle(x, dx, dy - rw * 1.24, 9); x.fillStyle = '#fff4dc'; x.fill(); ink(x, 3.5);
  }
  x.restore();
}
function mountainPeak(x, P) {
  const g = x.createLinearGradient(0, HORIZON, 0, OY + LH);
  g.addColorStop(0, P.ground[0]); g.addColorStop(.3, P.ground[2]); g.addColorStop(1, P.ground[3]);
  x.fillStyle = g; x.fillRect(OX, HORIZON, LW, LH);
  // dramatic Himalayan jagged mountain range across horizon
  x.beginPath(); x.moveTo(OX, HORIZON + 40);
  x.lineTo(-100, HORIZON - 240); x.lineTo(140, HORIZON - 120); x.lineTo(540, HORIZON - 390);
  x.lineTo(860, HORIZON - 150); x.lineTo(1160, HORIZON - 280); x.lineTo(OX + LW, HORIZON + 40);
  x.closePath(); x.fillStyle = P.hill[1]; x.fill(); outline(x, 5.5, C.ink);
  x.beginPath(); x.moveTo(540, HORIZON - 390); x.lineTo(440, HORIZON - 120); x.lineTo(860, HORIZON - 150); x.closePath();
  x.fillStyle = P === PAL.dusk ? '#3a2a6e' : '#7d5a96'; x.fill();
  // rocky mountain ridge terrace foreground + glowing medicinal herbs
  x.beginPath(); x.moveTo(OX, HORIZON + 20); x.lineTo(OX + LW, HORIZON + 20); outline(x, 4, C.ink);
  for (const [hx, hy] of [[180, 1280], [340, 1210], [790, 1240], [930, 1340], [250, 1460], [870, 1520]]) {
    const hg = x.createRadialGradient(hx, hy - 14, 0, hx, hy - 14, 48);
    hg.addColorStop(0, 'rgba(255,215,120,.45)'); hg.addColorStop(1, 'rgba(63,148,144,0)');
    x.fillStyle = hg; circle(x, hx, hy - 14, 48); x.fill();
    x.beginPath(); x.moveTo(hx, hy); x.quadraticCurveTo(hx - 14, hy - 16, hx - 12, hy - 24);
    x.moveTo(hx, hy); x.quadraticCurveTo(hx + 14, hy - 16, hx + 12, hy - 24);
    outline(x, 3.5, P.treeHi);
    circle(x, hx, hy - 22, 4.5); x.fillStyle = '#ffd23a'; x.fill();
  }
}
function kailashPeak(x, P) {
  const g = x.createLinearGradient(0, HORIZON, 0, OY + LH);
  g.addColorStop(0, P === PAL.dusk ? '#3a2a6e' : '#d9b4b8'); g.addColorStop(.35, P.slab[1]); g.addColorStop(1, P.ground[3]);
  x.fillStyle = g; x.fillRect(OX, HORIZON, LW, LH);
  // snow-capped Kailash peaks on the horizon
  x.beginPath(); x.moveTo(OX, HORIZON + 40);
  x.lineTo(-120, HORIZON - 210); x.lineTo(130, HORIZON - 110); x.lineTo(540, HORIZON - 410);
  x.lineTo(890, HORIZON - 130); x.lineTo(1180, HORIZON - 260); x.lineTo(OX + LW, HORIZON + 40);
  x.closePath(); x.fillStyle = P === PAL.dusk ? '#5c3f7c' : '#8a72a8'; x.fill(); outline(x, 5.5, C.ink);
  // luminous snow cap triangle on central Mount Kailash
  x.beginPath(); x.moveTo(540, HORIZON - 410); x.lineTo(395, HORIZON - 220); x.lineTo(485, HORIZON - 245); x.lineTo(540, HORIZON - 205); x.lineTo(615, HORIZON - 248); x.lineTo(695, HORIZON - 215); x.closePath();
  x.fillStyle = P === PAL.dusk ? '#8a72a8' : '#fff4dc'; x.fill(); outline(x, 4, C.ink);
  // wide circular snow-stone meditation terrace at foreground
  x.beginPath(); x.moveTo(OX, HORIZON + 20); x.lineTo(OX + LW, HORIZON + 20); outline(x, 4, C.ink);
  x.beginPath(); x.ellipse(540, 1525, 480, 165, 0, 0, TAU);
  x.fillStyle = P === PAL.dusk ? '#5c3f7c' : '#d9b4b8'; x.fill(); outline(x, 5, C.ink);
  x.beginPath(); x.ellipse(540, 1525, 430, 138, 0, 0, TAU);
  x.strokeStyle = C.goldDk; x.lineWidth = 4; x.stroke();
}
function divineAsan(x, X, Y, s = 1) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  x.save(); x.scale(1, .22); circle(x, 0, 10, 225); x.fillStyle = 'rgba(30,10,50,.32)'; x.fill(); x.restore();
  // twin royal backrest arch for Shiva & Parvati
  x.beginPath(); x.moveTo(-180, -108); x.lineTo(-180, -250); x.quadraticCurveTo(0, -345, 180, -250); x.lineTo(180, -108); x.closePath();
  x.fillStyle = C.goldDk; x.fill(); outline(x, 6, C.ink);
  x.beginPath(); x.moveTo(-155, -112); x.lineTo(-155, -238); x.quadraticCurveTo(0, -315, 155, -238); x.lineTo(155, -112); x.closePath();
  x.fillStyle = '#9c2338'; x.fill(); outline(x, 4.5, C.ink);
  // golden seat platform + plush cushion
  x.beginPath(); x.roundRect(-210, -40, 420, 40, 8); x.fillStyle = C.goldDk; x.fill(); outline(x, 5.5, C.ink);
  x.beginPath(); x.roundRect(-190, -108, 380, 70, 10); x.fillStyle = C.gold; x.fill(); outline(x, 6, C.ink);
  x.beginPath(); x.ellipse(0, -108, 165, 22, 0, 0, TAU); x.fillStyle = '#e2463a'; x.fill(); outline(x, 4.5, C.ink);
  x.restore();
}
function oceanShore(x, P) {
  // shimmering deep Ksheer Sagar / Samudra horizon + calm sandy shore foreground
  const og = x.createLinearGradient(0, HORIZON, 0, HORIZON + 420);
  if (P === PAL.dusk) { og.addColorStop(0, '#2a3a6a'); og.addColorStop(.55, '#1d2b54'); og.addColorStop(1, '#121a38') }
  else { og.addColorStop(0, '#df93ae'); og.addColorStop(.32, '#5c6aa8'); og.addColorStop(1, '#2a3e72') }
  x.fillStyle = og; x.fillRect(OX, HORIZON, LW, 420);
  x.beginPath(); x.moveTo(OX, HORIZON); x.lineTo(OX + LW, HORIZON); outline(x, 4.5, C.ink);
  // sun-path glitter & wave crests across the ocean
  const sg = x.createRadialGradient(540, HORIZON + 70, 0, 540, HORIZON + 70, 360);
  sg.addColorStop(0, P.light + '.55)'); sg.addColorStop(1, P.light + '0)');
  x.fillStyle = sg; x.fillRect(OX, HORIZON, LW, 390);
  x.strokeStyle = 'rgba(255,230,200,.42)'; x.lineWidth = 4; x.lineCap = 'round';
  for (let i = 0; i < 22; i++) {
    const wy = HORIZON + 45 + i * 16, wx = 120 + (i * 173) % 860, ww = 38 + (i % 3) * 26;
    x.beginPath(); x.moveTo(wx - ww, wy); x.quadraticCurveTo(wx, wy - 6, wx + ww, wy); x.stroke();
  }
  // shoreline curve separating sea and golden-purple beach ground
  x.beginPath(); x.moveTo(OX, HORIZON + 360);
  x.bezierCurveTo(180, HORIZON + 325, 460, HORIZON + 380, 760, HORIZON + 340);
  x.bezierCurveTo(960, HORIZON + 320, 1140, HORIZON + 350, OX + LW, HORIZON + 355);
  x.lineTo(OX + LW, OY + LH); x.lineTo(OX, OY + LH); x.closePath();
  const gg = x.createLinearGradient(0, HORIZON + 330, 0, OY + LH);
  gg.addColorStop(0, P.ground[0]); gg.addColorStop(.18, P.ground[1]); gg.addColorStop(.5, P.ground[2]); gg.addColorStop(1, P.ground[3]);
  x.fillStyle = gg; x.fill();
  x.beginPath(); x.moveTo(OX, HORIZON + 360);
  x.bezierCurveTo(180, HORIZON + 325, 460, HORIZON + 380, 760, HORIZON + 340);
  x.bezierCurveTo(960, HORIZON + 320, 1140, HORIZON + 350, OX + LW, HORIZON + 355);
  outline(x, 6, C.ink);
  // subtle surf foam along shore
  x.strokeStyle = 'rgba(255,244,220,.65)'; x.lineWidth = 7;
  x.beginPath(); x.moveTo(OX, HORIZON + 352);
  x.bezierCurveTo(180, HORIZON + 317, 460, HORIZON + 372, 760, HORIZON + 332);
  x.bezierCurveTo(960, HORIZON + 312, 1140, HORIZON + 342, OX + LW, HORIZON + 347);
  x.stroke();
}
function mandaraPeak(x, t, X, Y, s = 1, swirl = 1, ropeY = -125, span = 0) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  const rock = Math.sin(t * 2.8) * .045 * swirl;
  if (span > 0) {
    const pullY = ropeY + Math.sin(t * 2.8) * 8 * swirl;
    x.beginPath(); x.moveTo(-span, pullY + 12); x.quadraticCurveTo(-span * .5, pullY + 26, -64, ropeY + 6);
    x.moveTo(64, ropeY + 6); x.quadraticCurveTo(span * .5, pullY + 26, span, pullY + 12);
    x.lineCap = 'round'; x.lineWidth = 22; x.strokeStyle = C.ink; x.stroke();
    x.lineWidth = 12; x.strokeStyle = '#256b72'; x.stroke();
  }
  // swirling foam rings in ocean water
  for (let i = 0; i < 3; i++) {
    const rw = 165 + i * 44 + sw(t, 1.3, 12 * swirl, i);
    x.beginPath(); x.ellipse(0, 10 + i * 10, rw, 22 + i * 5, 0, 0, TAU);
    x.strokeStyle = `rgba(255,244,220,${(.7 - i * .18) * clamp(swirl + .35)})`; x.lineWidth = 5; x.stroke();
  }
  x.save(); x.rotate(rock);
  // Mandarachal peak silhouette (inverted mountain churning rod)
  x.beginPath(); x.moveTo(-118, -285); x.lineTo(-42, -320); x.lineTo(18, -335); x.lineTo(116, -278);
  x.lineTo(66, 0); x.quadraticCurveTo(0, 14, -66, 0); x.closePath();
  x.fillStyle = '#7d5a96'; x.fill();
  x.save(); x.clip(); x.fillStyle = '#5c3f7c'; x.fillRect(4, -340, 130, 360); x.restore();
  ink(x, 6);
  // Vasuki serpent coiled around Mandarachal + left/right rope tails
  for (const py of [ropeY - 38, ropeY, ropeY + 38]) {
    x.beginPath(); x.ellipse(0, py, 82, 18, .12, 0, TAU);
    x.fillStyle = '#256b72'; x.fill(); ink(x, 5);
    x.beginPath(); x.ellipse(0, py - 4, 62, 7, .12, 0, Math.PI); outline(x, 3, '#ffd23a');
  }
  x.restore(); x.restore();
}
function buildWorlds() {
  for (const k of ['day', 'dusk']) { const P = PAL[k]; WORLD[k] = { P, far: farLayer(P), mid: midLayer(P), fg: foreLayer(P) } }
  const D = PAL.day, N = PAL.dusk;
  WORLD.day.hut = bake(x => { groundBase(x, D, RNG(3)); hut(x, 230, 1250, 1, D) });
  WORLD.day.swarna = bake(x => { groundBase(x, D, RNG(3)); swarnaMahal(x, 250, 1255, .95, D, 1) });
  WORLD.day.path = bake(x => { groundBase(x, D, RNG(4)) });
  WORLD.day.ber = bake(x => { groundBase(x, D, RNG(5), [[300, 2600, 600], [310, 2050, 420], [330, 1600, 260], [350, 1300, 150], [370, 1090, 36]]); berTree(x, 720, 1300, 1.0, D) });
  WORLD.day.river = bake(x => { groundBase(x, D, RNG(7), RIVER_PATH); riverBank(x, D) });
  WORLD.day.setu = bake(x => { groundBase(x, D, RNG(8), RIVER_PATH); riverBank(x, D); setuStones(x, D) });
  WORLD.day.palace = bake(x => { palaceCourtyard(x, D) });
  WORLD.day.mountain = bake(x => { mountainPeak(x, D) });
  WORLD.day.kailash = bake(x => { kailashPeak(x, D) });
  WORLD.day.ocean = bake(x => { oceanShore(x, D) });
  WORLD.dusk.hut = bake(x => { groundBase(x, N, RNG(3)); hut(x, 230, 1250, 1, N, 1) });
  WORLD.dusk.path = bake(x => { groundBase(x, N, RNG(4)) });
  WORLD.dusk.swarna = bake(x => { groundBase(x, N, RNG(3)); swarnaMahal(x, 250, 1255, .95, N, 1) });
  WORLD.dusk.river = bake(x => { groundBase(x, N, RNG(7), RIVER_PATH); riverBank(x, N) });
  WORLD.dusk.setu = bake(x => { groundBase(x, N, RNG(8), RIVER_PATH); riverBank(x, N); setuStones(x, N) });
  WORLD.dusk.palace = bake(x => { palaceCourtyard(x, N) });
  WORLD.dusk.mountain = bake(x => { mountainPeak(x, N) });
  WORLD.dusk.kailash = bake(x => { kailashPeak(x, N) });
  WORLD.dusk.ocean = bake(x => { oceanShore(x, N) });
}
function drawWorld(x, t, set, ground, c, o = {}) {
  const Wd = WORLD[set], P = Wd.P;
  x.save(); skyFill(x, P, c); x.restore();
  if (set === 'dusk') { stars(x, t); moon(x, c) }
  const lay = (img, f, blur = 0) => { x.save(); cam(x, c, f); if (blur) x.filter = `blur(${blur}px)`; x.drawImage(img, OX, OY); x.restore() };
  const d = o.dof || 0;
  lay(Wd.far, .3, d * .6); lay(Wd.mid, .6, d * .8);
  lay(Wd[ground], 1, d * .55);
}
function drawFore(x, c, set, o = {}) { if (o.noFg) return; x.save(); cam(x, c, 1.3); x.drawImage(WORLD[set].fg, OX, OY); x.restore() }
function stars(x, t) { const r = RNG(91); for (let i = 0; i < 80; i++) { const X = r() * W, Y = r() * 800, a = .3 + .5 * (.5 + .5 * Math.sin(t * (1 + r() * 2) + i)); circle(x, X, Y, 1 + r() * 2.2); x.fillStyle = `rgba(255,240,220,${a})`; x.fill() } }
function moon(x, c) { const Y = 300 + (c.y - 1100) * -.05; const g = x.createRadialGradient(820, Y, 0, 820, Y, 160); g.addColorStop(0, 'rgba(255,240,210,.5)'); g.addColorStop(1, 'rgba(255,240,210,0)'); x.fillStyle = g; x.fillRect(620, Y - 200, 400, 400); circle(x, 820, Y, 34); x.fillStyle = '#fff4dc'; x.fill() }
function godRays() { }
function diya(x, t, X, Y, s = 1, ph = 0) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  const fl = 1 + sw(t, 3.1, .08, ph) + sw(t, 7.3, .05, ph * 2);
  const g = x.createRadialGradient(0, -26, 0, 0, -26, 120); g.addColorStop(0, 'rgba(255,200,110,.6)'); g.addColorStop(1, 'rgba(255,140,60,0)'); x.fillStyle = g; x.fillRect(-120, -146, 240, 240);
  x.beginPath(); x.moveTo(-30, -8); x.quadraticCurveTo(0, 22, 30, -8); x.closePath(); x.fillStyle = '#c0502e'; x.fill(); outline(x, 4);
  x.beginPath(); x.ellipse(0, -8, 30, 7, 0, 0, TAU); x.fillStyle = '#7d2e1a'; x.fill(); outline(x, 3.5);
  x.save(); x.translate(0, -12); x.scale(1, fl); x.rotate(sw(t, 1.7, .08, ph));
  x.beginPath(); x.moveTo(0, -34); x.quadraticCurveTo(13, -10, 0, 0); x.quadraticCurveTo(-13, -10, 0, -34); x.fillStyle = '#ffd24a'; x.fill();
  x.beginPath(); x.moveTo(0, -22); x.quadraticCurveTo(6, -8, 0, -2); x.quadraticCurveTo(-6, -8, 0, -22); x.fillStyle = '#fffbe0'; x.fill();
  x.restore(); x.restore();
}

// ── shot helpers used by every episode ──
// pose presets: spread into put() options, e.g. put(x,'ram',X,Y,s,{...namaste, eyes:'soft'},t)
const namaste = { L: { to: [-6, -300] }, R: { to: [6, -300] } };
const clasp = { L: { to: [-12, -235] }, R: { to: [12, -235] } };
function frame(x, t, set, ground, c, o, chars) {
  drawWorld(x, t, set, ground, c, o);
  x.save(); cam(x, c, 1); chars(x); x.restore();
  if (o.bokeh !== 0) bokeh(x, t, c, set === 'dusk' ? '255,190,120' : '255,236,170', o.bokeh ?? 1);
  drawFore(x, c, set, o);
  motes(x, t, o.motes ?? .8);
}
