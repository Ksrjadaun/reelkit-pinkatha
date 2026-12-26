// Pinman characters (golden-hour pin-figure look): one tall pin silhouette, round head sitting on a capsule body,
// thin rubber-hose arms, dot eyes + dash brows, thick dark ink line, cel shade + warm rim light.
// Local units: feet at (0,0), y up is negative. Head radius 80, head centre HEAD_Y.
// pose p: {look, lookY, tilt, bob, eyes, mouth, brows, L, R, walk, basket, broom, berryL, berryR, tear, jump, flip}
const HEAD_Y = -385, HR = 80, SH_Y = -292, SH_X = 50, LA = 64, LB = 60, LINE = 7;
const SPEC = {
  shabari: { skin: C.skin, arm: C.skin, saree: 1 },
  ram: { skin: C.ram, arm: C.ram, crown: 'ram', hair: 1, tilak: 1, bow: 1, earring: 1, dhoti: C.yellow, dhotiDk: C.yellowDk, top: C.ram },
  lakshman: { skin: C.skin, arm: C.skin, crown: 'lak', hair: 1, tilak: 1, moustache: 1, bow: 1, quiver: 1, earring: 1, dhoti: C.red, dhotiDk: C.maroon, top: C.skin },
  // village elders + kids (promo/daadi.html): recoloured saree, round glasses; frock = no drape/hood, kid hair, bigger head
  daadi: { skin: C.skin, arm: C.skin, saree: 1, sareeCol: '#b8456a', sareeDk: '#8c2f55', borderCol: C.maroonDk, glasses: 1 },
  bacchi: { skin: C.skin, arm: C.skin, saree: 1, frock: 1, sareeCol: C.saffronLt, sareeDk: C.saffron, borderCol: C.red, kidHair: 1, head: 1.18 },
  sita: { skin: C.skin, arm: C.skin, saree: 1, sareeCol: '#e98052', sareeDk: '#c25144', borderCol: C.goldDk, noHood: 1, darkHair: 1, hairBun: 1, tiara: 1, earring: 1 },
  kevat: { skin: C.skin, arm: C.skin, dhoti: '#c77c45', dhotiDk: '#8d552a', top: C.skin, simple: 1, gamchha: 1, headband: 1 },
  vanar: { skin: '#f6b68a', arm: '#c77c45', dhoti: '#e2463a', dhotiDk: '#9c2338', top: '#c77c45', simple: 1, ears: 1, tail: 1, snout: 1 },
  bharat: { skin: C.skin, arm: C.skin, dhoti: '#c77c45', dhotiDk: '#8d552a', top: C.skin, simple: 1, hair: 1, tilak: 1, jata: 1 },
  krishna: { skin: C.ram, arm: C.ram, crown: 'krishna', hair: 1, tilak: 1, earring: 1, dhoti: C.yellow, dhotiDk: C.yellowDk, top: C.ram },
  sudama: { skin: C.skin, arm: C.skin, dhoti: '#c77c45', dhotiDk: '#8d552a', top: C.skin, simple: 1, tilak: 1, shikha: 1 },
  hanuman: { skin: '#f6b68a', arm: '#f6b68a', dhoti: '#e2463a', dhotiDk: '#9c2338', top: '#f6b68a', crown: 'lak', tilak: 1, ears: 1, tail: 1, snout: 1, hair: 1 },
  shiva: { skin: C.skin, arm: C.skin, dhoti: '#ef8f2c', dhotiDk: '#c77c45', top: C.skin, simple: 1, hair: 1, jata: 1, crescent: 1, shivaTilak: 1, neelkanth: 1, trishul: 1 },
  parvati: { skin: C.skin, arm: C.skin, saree: 1, sareeCol: '#e2463a', sareeDk: '#9c2338', borderCol: C.gold, noHood: 1, darkHair: 1, hairBun: 1, tiara: 1, earring: 1 },
  kartikeya: { skin: C.skin, arm: C.skin, crown: 'lak', hair: 1, tilak: 1, earring: 1, dhoti: '#1f5c66', dhotiDk: '#3b4f82', top: C.skin },
  ganesh: { skin: '#f6b68a', arm: '#f6b68a', dhoti: '#f6c429', dhotiDk: '#d36a1e', top: '#f6b68a', crown: 'lak', tilak: 1, ears: 'ganesh', trunk: 1, head: 1.08 },
  indra: { skin: C.skin, arm: C.skin, crown: 'ram', hair: 1, moustache: 1, tilak: 1, earring: 1, dhoti: '#5b4b9c', dhotiDk: '#3a2a6e', top: C.skin },
  yashoda: { skin: C.skin, arm: C.skin, saree: 1, sareeCol: '#ef8f2c', sareeDk: '#c25144', borderCol: C.gold, noHood: 1, darkHair: 1, hairBun: 1, earring: 1 },
  balram: { skin: C.skin, arm: C.skin, headband: 1, hair: 1, tilak: 1, earring: 1, dhoti: '#5c96c9', dhotiDk: '#3b4f82', top: C.skin },
  asura: { skin: '#7ba690', arm: '#7ba690', dhoti: '#9c2338', dhotiDk: '#6a1428', top: '#7ba690', crown: 'lak', horns: 1, fangs: 1, moustache: 1, simple: 1, earring: 1 },
};
const SIT = 105;   // p.sit: body drops by SIT, cross-legged lap on the ground
const SHADE = (c, k) => { const n = parseInt(c.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, f = v => Math.round(clamp(v * k, 0, 255)); return `rgb(${f(r)},${f(g)},${f(b)})` };
const ink = (x, w = LINE) => outline(x, w, C.ink);

// cel shade (cool, right side) + warm rim (left edge) inside the current path
function celShade(x, X0, X1, Y0, Y1, k = 1) {
  x.save(); x.clip();
  const g = x.createLinearGradient(X0, 0, X1, 0);
  g.addColorStop(0, `rgba(255,190,120,${.22 * k})`); g.addColorStop(.18, 'rgba(255,190,120,0)'); g.addColorStop(.62, 'rgba(60,20,90,0)'); g.addColorStop(.66, `rgba(60,20,90,${.2 * k})`); g.addColorStop(1, `rgba(60,20,90,${.26 * k})`);
  x.fillStyle = g; x.fillRect(X0 - 10, Y0, X1 - X0 + 20, Y1 - Y0); x.restore();
}
// saree: one capsule to the ground
function sareePath(x) {
  x.beginPath(); x.moveTo(-60, -330);
  x.bezierCurveTo(-64, -220, -74, -90, -74, -30); x.quadraticCurveTo(-74, 0, -44, 0); x.lineTo(44, 0); x.quadraticCurveTo(74, 0, 74, -30);
  x.bezierCurveTo(74, -90, 64, -220, 60, -330); x.closePath();
}
// kids' frock: A-line flare from a narrow yoke
function frockPath(x) {
  x.beginPath(); x.moveTo(-54, -330); x.bezierCurveTo(-60, -260, -96, -150, -100, -30); x.quadraticCurveTo(-100, 0, -70, 0); x.lineTo(70, 0); x.quadraticCurveTo(100, 0, 100, -30);
  x.bezierCurveTo(96, -150, 60, -260, 54, -330); x.closePath();
}
// men: torso capsule + dhoti ending in two rounded legs, stick shins below
function torsoPath(x) { x.beginPath(); x.moveTo(-60, -330); x.bezierCurveTo(-64, -270, -66, -230, -66, -190); x.lineTo(66, -190); x.bezierCurveTo(66, -230, 64, -270, 60, -330); x.closePath() }
function dhotiPath(x) {
  x.beginPath(); x.moveTo(-68, -200); x.bezierCurveTo(-72, -150, -70, -110, -64, -66); x.quadraticCurveTo(-60, -50, -40, -52); x.lineTo(-8, -56);
  x.lineTo(0, -96); x.lineTo(8, -56); x.lineTo(40, -52); x.quadraticCurveTo(60, -50, 64, -66); x.bezierCurveTo(70, -110, 72, -150, 68, -200); x.closePath();
}
function armPts(s, a1, a2) {
  const S = [s * SH_X, SH_Y], r1 = a1 * DEG, r2 = (a1 + a2) * DEG;
  const E = [S[0] + s * Math.sin(r1) * LA, S[1] + Math.cos(r1) * LA];
  return [S, E, [E[0] + s * Math.sin(r2) * LB, E[1] + Math.cos(r2) * LB]];
}
function reach(s, tx, ty, up = 0) {   // IK: elbow bends outward
  const Sx = s * SH_X, Sy = SH_Y; let dx = tx - Sx, dy = ty - Sy, d = Math.hypot(dx, dy);
  const dc = clamp(d, Math.abs(LA - LB) + 2, LA + LB - 1); dx *= dc / d; dy *= dc / d; d = dc;
  const base = Math.atan2(dy, dx), off = Math.acos(clamp((LA * LA + d * d - LB * LB) / (2 * LA * d), -1, 1));
  let best = null;
  for (const sg of [1, -1]) { const ea = base + sg * off, E = [Sx + Math.cos(ea) * LA, Sy + Math.sin(ea) * LA]; const score = s * E[0] + (up ? -E[1] : E[1]) * .3; if (!best || score > best.score) best = { score, E } }
  const E = best.E, ang = (ax, ay) => Math.atan2(s * ax, ay) / DEG, a1 = ang(E[0] - Sx, E[1] - Sy), af = ang(Sx + dx - E[0], Sy + dy - E[1]);
  return [a1, af - a1];
}
function hose(x, pts, w, col) {   // smooth rubber-hose limb through shoulder/elbow/hand
  const [a, b, c] = pts; x.beginPath(); x.moveTo(...a); x.quadraticCurveTo(b[0] * 2 - (a[0] + c[0]) / 2, b[1] * 2 - (a[1] + c[1]) / 2, c[0], c[1]);
  x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = w + LINE * 2 - 2; x.strokeStyle = C.ink; x.stroke(); x.lineWidth = w; x.strokeStyle = col; x.stroke();
}
function tube(x, pts, w, col) {
  x.beginPath(); x.moveTo(...pts[0]); for (let i = 1; i < pts.length; i++) x.lineTo(...pts[i]);
  x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = w + LINE * 2 - 2; x.strokeStyle = C.ink; x.stroke(); x.lineWidth = w; x.strokeStyle = col; x.stroke();
}
function berry(x, X, Y, r = 11, sour = false) {
  circle(x, X, Y, r); x.fillStyle = sour ? '#9c3a1c' : C.berry; x.fill(); outline(x, 3.5);
  circle(x, X - r * .35, Y - r * .35, r * .28); x.fillStyle = 'rgba(255,220,200,.85)'; x.fill();
}
function basket(x, X, Y, s = 1, n = 12) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  const r = RNG(77);
  for (let i = 0; i < n; i++) { const a = r() * Math.PI, rr = r(); berry(x, Math.cos(a) * 46 * rr, -Math.sin(a) * 22 * rr - 6, 12) }
  x.beginPath(); x.moveTo(-62, 0); x.bezierCurveTo(-58, 54, 58, 54, 62, 0); x.closePath(); x.fillStyle = C.basket; x.fill();
  x.save(); x.clip(); x.strokeStyle = C.basketDk; x.lineWidth = 3; for (let i = -70; i < 70; i += 13) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 20, 54); x.stroke() } x.fillStyle = 'rgba(60,20,90,.25)'; x.fillRect(15, 0, 60, 60); x.restore();
  x.beginPath(); x.moveTo(-62, 0); x.bezierCurveTo(-58, 54, 58, 54, 62, 0); x.closePath(); ink(x, 6);
  x.beginPath(); x.ellipse(0, 0, 64, 9, 0, 0, TAU); x.fillStyle = C.basketDk; x.fill(); ink(x, 5);
  for (let i = 0; i < 5; i++) berry(x, -36 + i * 18, -7 - (i % 2) * 7, 12);
  x.restore();
}
function broom(x, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const top = [a[0] - ux * 50, a[1] - uy * 50], bot = [b[0] + ux * 130, b[1] + uy * 130];
  tube(x, [top, bot], 7, C.wood);
  const nx = -uy, ny = ux, end = [bot[0] + ux * 110, bot[1] + uy * 110];
  x.beginPath(); x.moveTo(bot[0] + nx * 9, bot[1] + ny * 9); x.lineTo(end[0] + nx * 48, end[1] + ny * 48);
  x.quadraticCurveTo(end[0] + ux * 12, end[1] + uy * 12, end[0] - nx * 48, end[1] - ny * 48); x.lineTo(bot[0] - nx * 9, bot[1] - ny * 9); x.closePath();
  x.fillStyle = '#e0b660'; x.fill(); ink(x, 5);
  x.strokeStyle = 'rgba(130,70,40,.7)'; x.lineWidth = 2.5; for (let k = -3; k <= 3; k++) { x.beginPath(); x.moveTo(bot[0], bot[1]); x.lineTo(end[0] + nx * k * 13, end[1] + ny * k * 13); x.stroke() }
}
function oar(x, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const top = [a[0] - ux * 75, a[1] - uy * 75], bot = [b[0] + ux * 155, b[1] + uy * 155];
  tube(x, [top, bot], 8, C.wood);
  const tip = [bot[0] + ux * 105, bot[1] + uy * 105];
  x.beginPath(); x.moveTo(bot[0] + nx * 8, bot[1] + ny * 8); x.quadraticCurveTo(bot[0] + ux * 55 + nx * 34, bot[1] + uy * 55 + ny * 34, tip[0], tip[1]);
  x.quadraticCurveTo(bot[0] + ux * 55 - nx * 34, bot[1] + uy * 55 - ny * 34, bot[0] - nx * 8, bot[1] - ny * 8); x.closePath();
  x.fillStyle = C.woodDk; x.fill(); ink(x, 5);
}
function waterBowl(x, X, Y, s = 1, glow = 0) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  if (glow) { const g = x.createRadialGradient(0, -10, 0, 0, -10, 80); g.addColorStop(0, 'rgba(255,215,120,.55)'); g.addColorStop(1, 'rgba(255,215,120,0)'); x.fillStyle = g; circle(x, 0, -10, 80); x.fill() }
  x.beginPath(); x.moveTo(-48, 0); x.bezierCurveTo(-44, 40, 44, 40, 48, 0); x.closePath(); x.fillStyle = C.goldDk; x.fill(); ink(x, 5);
  x.beginPath(); x.ellipse(0, 0, 48, 10, 0, 0, TAU); x.fillStyle = '#5c96c9'; x.fill(); ink(x, 4.5);
  x.beginPath(); x.ellipse(-8, 1, 20, 4, 0, 0, TAU); x.fillStyle = 'rgba(255,245,220,.55)'; x.fill();
  x.restore();
}
function bowBack(x, flip) {
  x.save(); x.translate(flip ? 30 : -30, -250); x.rotate(flip ? .4 : -.4);
  x.beginPath(); x.moveTo(0, -165); x.quadraticCurveTo(-90, 0, 0, 165); x.lineCap = 'round'; x.lineWidth = 9 + LINE * 2 - 2; x.strokeStyle = C.ink; x.stroke(); x.lineWidth = 9; x.strokeStyle = '#a5622a'; x.stroke();
  x.beginPath(); x.moveTo(0, -165); x.lineTo(0, 165); outline(x, 3, C.ink); x.restore();
}
function quiver(x) {
  x.save(); x.translate(-48, -300); x.rotate(-.35);
  for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(-12 + i * 12, -48); x.lineTo(-12 + i * 12, -80); outline(x, 4, C.ink); x.beginPath(); x.moveTo(-12 + i * 12, -94); x.lineTo(-19 + i * 12, -78); x.lineTo(-5 + i * 12, -78); x.closePath(); x.fillStyle = '#fbe9d0'; x.fill(); ink(x, 3) }
  x.beginPath(); x.roundRect(-22, -54, 44, 120, 12); x.fillStyle = '#8f4a25'; x.fill(); ink(x, 6); x.restore();
}
function crown(x, kind) {   // ref-style mukut: tall rounded gold dome with band + jewel
  const tall = (kind === 'ram' || kind === 'krishna') ? .78 : .8;
  x.beginPath(); x.moveTo(-74, -38);
  if (kind === 'ram' || kind === 'krishna') { x.bezierCurveTo(-74, -120, -46, -160 * tall, 0, -168 * tall); x.bezierCurveTo(46, -160 * tall, 74, -120, 74, -38) }
  else { x.lineTo(-70, -110); x.lineTo(-40, -86); x.lineTo(-20, -132); x.lineTo(0, -100); x.lineTo(20, -132); x.lineTo(40, -86); x.lineTo(70, -110); x.lineTo(74, -38) }
  x.closePath(); x.fillStyle = C.gold; x.fill();
  x.save(); x.clip(); x.fillStyle = 'rgba(200,110,20,.45)'; x.fillRect(22, -200, 80, 200); x.fillStyle = 'rgba(255,250,210,.5)'; x.fillRect(-60, -200, 16, 200);
  x.strokeStyle = 'rgba(170,90,10,.8)'; x.lineWidth = 3; for (let y = -70; y > -170; y -= 26) { x.beginPath(); x.moveTo(-80, y); x.lineTo(80, y); x.stroke() }
  x.fillStyle = '#e8402f'; for (let y = -84; y > -150 * tall; y -= 26) for (let k = -2; k <= 2; k++) { circle(x, k * 22 + (y / 26 % 2 ? 11 : 0), y, 3.5); x.fill() }
  x.restore(); ink(x, 6);
  if (kind === 'ram') { x.beginPath(); x.moveTo(0, -166); x.lineTo(-10, -186); x.lineTo(0, -214); x.lineTo(10, -186); x.closePath(); x.fillStyle = C.gold; x.fill(); ink(x, 5) }
  if (kind === 'krishna') {   // peacock feather (morpankh)
    x.save(); x.translate(8, -126); x.rotate(.28);
    x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(8, -42, 4, -84); outline(x, 4, C.goldDk);
    x.beginPath(); x.ellipse(4, -76, 18, 28, 0, 0, TAU); x.fillStyle = '#1f5c66'; x.fill(); ink(x, 4.5);
    x.beginPath(); x.ellipse(4, -76, 11, 18, 0, 0, TAU); x.fillStyle = '#3f9490'; x.fill();
    circle(x, 4, -76, 7); x.fillStyle = C.gold; x.fill();
    circle(x, 4, -76, 3.5); x.fillStyle = C.ink; x.fill();
    x.restore();
  }
  x.beginPath(); x.roundRect(-80, -50, 160, 26, 11); x.fillStyle = C.goldDk; x.fill(); ink(x, 6);
  for (let k = -3; k <= 3; k++) { circle(x, k * 20, -37, 4); x.fillStyle = k % 2 ? '#2f9e5a' : '#e8402f'; x.fill() }
  x.beginPath(); x.ellipse(0, -62, 13, 16, 0, 0, TAU); x.fillStyle = C.gem; x.fill(); ink(x, 5);
}
function blinkAt(t, seed) { const per = 2.7 + (seed % 7) * .2, ph = (t + seed * .37) % per; return ph < .12 }
function beads(x, y, r, k) {   // bead mala hanging on the chest
  x.beginPath(); x.ellipse(0, y, r * .8, r, 0, .12 * Math.PI, .88 * Math.PI); outline(x, 7, C.ink); x.beginPath(); x.ellipse(0, y, r * .8, r, 0, .12 * Math.PI, .88 * Math.PI); outline(x, 4, C.gold);
  for (let i = 0; i < k; i++) { const a = (.15 + i * .7 / (k - 1)) * Math.PI; circle(x, Math.cos(a) * r * .8, y + Math.sin(a) * r, 5.5); x.fillStyle = ['#e8402f', '#2f9e5a', '#f5a524'][i % 3]; x.fill(); outline(x, 2) }
}

function setuBoulder(x, X, Y, s = 1) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  x.beginPath(); x.moveTo(-48, 20); x.lineTo(-54, -12); x.lineTo(-18, -36); x.lineTo(34, -30); x.lineTo(54, 4); x.lineTo(30, 26); x.closePath();
  x.fillStyle = '#8a72a8'; x.fill(); x.save(); x.clip(); x.fillStyle = 'rgba(60,20,90,.28)'; x.fillRect(6, -42, 60, 80); x.restore();
  ink(x, 5); x.restore();
}
function padukaPair(x, X, Y, s = 1, glow = 0) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  if (glow > .02) {
    const g = x.createRadialGradient(0, -10, 0, 0, -10, 105);
    g.addColorStop(0, `rgba(255,215,120,${.68 * glow})`); g.addColorStop(1, 'rgba(255,215,120,0)');
    x.fillStyle = g; circle(x, 0, -10, 105); x.fill();
  }
  for (const sx of [-1, 1]) {
    x.save(); x.translate(sx * 26, 0); x.rotate(sx * -.09);
    x.beginPath(); x.ellipse(0, 0, 16, 30, 0, 0, TAU);
    x.fillStyle = '#8d552a'; x.fill(); ink(x, 4.5);
    x.beginPath(); x.ellipse(0, -1, 10, 22, 0, 0, TAU);
    x.fillStyle = '#c77c45'; x.fill(); outline(x, 2.5, C.gold);
    // raised toe knob (khunt)
    x.beginPath(); x.moveTo(0, -8); x.lineTo(0, -21); outline(x, 5, C.ink);
    circle(x, 0, -22, 6.5); x.fillStyle = C.gold; x.fill(); ink(x, 3.5);
    x.restore();
  }
  x.restore();
}
function potli(x, X, Y, s = 1, glow = 0) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  if (glow > .02) {
    const g = x.createRadialGradient(0, 6, 0, 0, 6, 75);
    g.addColorStop(0, `rgba(255,215,120,${.6 * glow})`); g.addColorStop(1, 'rgba(255,215,120,0)');
    x.fillStyle = g; circle(x, 0, 6, 75); x.fill();
  }
  x.beginPath(); x.moveTo(-14, -28); x.lineTo(-24, -40); x.lineTo(24, -40); x.lineTo(14, -28);
  x.bezierCurveTo(40, -14, 38, 32, 0, 34); x.bezierCurveTo(-38, 32, -40, -14, -14, -28); x.closePath();
  x.fillStyle = '#d9b4b8'; x.fill();
  x.save(); x.clip(); x.fillStyle = 'rgba(60,20,90,.2)'; x.fillRect(4, -44, 44, 86); x.restore();
  ink(x, 4.5);
  x.beginPath(); x.roundRect(-16, -32, 32, 9, 4); x.fillStyle = '#8d552a'; x.fill(); ink(x, 3.5);
  x.restore();
}
function sanjeevaniPeak(x, X, Y, s = 1, glow = 1) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  if (glow > .02) {
    const g = x.createRadialGradient(0, -100, 0, 0, -100, 170);
    g.addColorStop(0, `rgba(255,215,120,${.62 * glow})`); g.addColorStop(1, 'rgba(63,148,144,0)');
    x.fillStyle = g; circle(x, 0, -100, 170); x.fill();
  }
  // craggy Dronagiri summit silhouette
  x.beginPath(); x.moveTo(-110, 26); x.lineTo(-92, -32); x.lineTo(-56, -74); x.lineTo(-34, -148); x.lineTo(6, -182);
  x.lineTo(44, -134); x.lineTo(84, -70); x.lineTo(108, 22); x.closePath();
  x.fillStyle = '#5c3f7c'; x.fill();
  x.save(); x.clip();
  x.fillStyle = '#7d5a96'; x.fillRect(-120, -195, 118, 240);
  x.fillStyle = 'rgba(255,210,130,.28)'; x.beginPath(); x.moveTo(-6, -182); x.lineTo(-42, -130); x.lineTo(-8, -92); x.lineTo(28, -136); x.closePath(); x.fill();
  x.restore();
  ink(x, 5.5);
  // glowing medicinal Sanjeevani herbs on upper ledges
  for (const [hx, hy, hs] of [[-26, -112, 1], [12, -134, 1.15], [38, -86, .9]]) {
    x.save(); x.translate(hx, hy); x.scale(hs, hs);
    circle(x, 0, -12, 18 * glow); x.fillStyle = 'rgba(255,215,120,.45)'; x.fill();
    x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-16, -16, -14, -26); x.quadraticCurveTo(-2, -18, 0, 0);
    x.moveTo(0, 0); x.quadraticCurveTo(16, -16, 14, -26); x.quadraticCurveTo(2, -18, 0, 0);
    x.fillStyle = '#3f9490'; x.fill(); ink(x, 3);
    circle(x, 0, -24, 5.5); x.fillStyle = '#ffd23a'; x.fill(); ink(x, 2.5);
    x.restore();
  }
  x.restore();
}
function trishulBack(x) {
  x.save(); x.translate(58, -280); x.rotate(.24);
  x.beginPath(); x.moveTo(0, 145); x.lineTo(0, -175); outline(x, 8, C.ink);
  x.beginPath(); x.moveTo(0, 145); x.lineTo(0, -175); outline(x, 4, C.goldDk);
  x.beginPath(); x.moveTo(-28, -170); x.quadraticCurveTo(-26, -128, 0, -128); x.quadraticCurveTo(26, -128, 28, -170); outline(x, 8, C.ink);
  x.beginPath(); x.moveTo(-28, -170); x.quadraticCurveTo(-26, -128, 0, -128); x.quadraticCurveTo(26, -128, 28, -170); outline(x, 4.5, C.gold);
  x.beginPath(); x.moveTo(0, -195); x.lineTo(-9, -162); x.lineTo(9, -162); x.closePath(); x.fillStyle = C.gold; x.fill(); ink(x, 3.5);
  x.restore();
}
function mayoor(x, X, Y, s = 1, p = {}, t = 0) {
  x.save(); x.translate(X, Y + (p.jump || 0)); x.scale(s * (p.flip ? -1 : 1), s);
  const flap = p.fly ? Math.sin(t * 14) * .28 : sw(t, .8, .05);
  // fanned teal-and-gold peacock tail feathers behind
  for (let i = -3; i <= 3; i++) {
    x.save(); x.translate(-26, -58); x.rotate(-1.05 + i * .22 + flap * .25);
    x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -112); outline(x, 5, '#1f5c66');
    x.beginPath(); x.ellipse(0, -116, 15, 22, 0, 0, TAU); x.fillStyle = '#3f9490'; x.fill(); ink(x, 3.5);
    circle(x, 0, -116, 7); x.fillStyle = C.gold; x.fill();
    circle(x, 0, -116, 3.5); x.fillStyle = C.ink; x.fill();
    x.restore();
  }
  if (!p.fly) {
    for (const lx of [-10, 14]) { x.beginPath(); x.moveTo(lx, -34); x.lineTo(lx, -4); outline(x, 5, C.goldDk) }
  }
  // peacock plump body + arched neck + head crest
  x.beginPath(); x.ellipse(-8, -58, 48, 28, -.1, 0, TAU); x.fillStyle = '#1f5c66'; x.fill(); ink(x, 5.5);
  // wing
  x.save(); x.translate(-4, -64); x.rotate(flap);
  x.beginPath(); x.ellipse(-18, 6, 34, 16, -.25, 0, TAU); x.fillStyle = '#3f9490'; x.fill(); ink(x, 4.5);
  x.restore();
  x.beginPath(); x.moveTo(22, -68); x.quadraticCurveTo(50, -108, 42, -138); outline(x, 20, C.ink);
  x.beginPath(); x.moveTo(22, -68); x.quadraticCurveTo(50, -108, 42, -138); outline(x, 12, '#3b4f82');
  circle(x, 44, -142, 18); x.fillStyle = '#3b4f82'; x.fill(); ink(x, 4.5);
  // beak + eye + three crown plumes
  x.beginPath(); x.moveTo(58, -145); x.lineTo(76, -139); x.lineTo(58, -134); x.closePath(); x.fillStyle = C.gold; x.fill(); ink(x, 3);
  circle(x, 49, -145, 3.5); x.fillStyle = '#fff4dc'; x.fill();
  for (const dx of [-8, 0, 8]) { x.beginPath(); x.moveTo(42, -158); x.lineTo(38 + dx, -180); outline(x, 3, C.ink); circle(x, 38 + dx, -182, 4); x.fillStyle = C.gold; x.fill(); ink(x, 2) }
  x.restore();
}
function vajra(x, X, Y, s = 1, glow = 1) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  if (glow > .05) {
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 56);
    g.addColorStop(0, `rgba(255,215,120,${.6 * glow})`); g.addColorStop(1, 'rgba(255,215,120,0)');
    x.fillStyle = g; circle(x, 0, 0, 56); x.fill();
  }
  x.beginPath(); x.moveTo(0, -48); x.lineTo(18, -14); x.lineTo(6, -12); x.lineTo(16, 42); x.lineTo(-16, 8); x.lineTo(-4, 6); x.closePath();
  x.fillStyle = '#ffd23a'; x.fill(); ink(x, 4.5);
  x.restore();
}
function govardhanPeak(x, X, Y, s = 1, glow = 1) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  if (glow > .05) {
    const g = x.createRadialGradient(0, -40, 0, 0, -40, 260);
    g.addColorStop(0, `rgba(255,215,120,${.5 * glow})`); g.addColorStop(1, 'rgba(255,215,120,0)');
    x.fillStyle = g; circle(x, 0, -40, 260); x.fill();
  }
  // wide umbrella mountain ridge
  x.beginPath(); x.moveTo(-215, 14); x.quadraticCurveTo(-185, -80, -110, -125); x.lineTo(-35, -195); x.lineTo(25, -218);
  x.lineTo(105, -135); x.quadraticCurveTo(185, -85, 215, 14); x.quadraticCurveTo(0, -14, -215, 14); x.closePath();
  x.fillStyle = '#3f9490'; x.fill();
  x.save(); x.clip();
  x.fillStyle = '#1f5c66'; x.fillRect(10, -230, 220, 260);
  x.beginPath(); x.moveTo(-220, 20); x.lineTo(-220, -45); x.quadraticCurveTo(0, -72, 220, -45); x.lineTo(220, 20); x.closePath();
  x.fillStyle = '#7d5a96'; x.fill();
  x.restore();
  ink(x, 6);
  // tiny hillside trees on upper crest
  for (const [tx, ty, tr] of [[-125, -108, 18], [85, -122, 20], [-20, -196, 16]]) {
    circle(x, tx, ty, tr); x.fillStyle = '#1f5c66'; x.fill(); ink(x, 3.5);
  }
  x.restore();
}
function gau(x, X, Y, s = 1, p = {}, t = 0) {
  x.save(); x.translate(X, Y); x.scale(s * (p.flip ? -1 : 1), s);
  const bob = sw(t, .6, 2.5, 4);
  x.save(); x.scale(1, .22); circle(x, 0, 8, 95); x.fillStyle = 'rgba(30,10,50,.28)'; x.fill(); x.restore();
  // swishing tail
  x.beginPath(); x.moveTo(-66, -74 + bob); x.quadraticCurveTo(-96, -54, -84, -18 + sw(t, 1.4, 8)); outline(x, 5, C.ink);
  // four legs
  for (const lx of [-48, -28, 28, 48]) { x.beginPath(); x.moveTo(lx, -52); x.lineTo(lx, -4); outline(x, 8, C.ink); outline(x, 4, '#fff4dc') }
  // plump cream cow body + warm brown patch
  x.beginPath(); x.ellipse(0, -68 + bob, 68, 38, 0, 0, TAU); x.fillStyle = '#fff4dc'; x.fill();
  x.save(); x.clip(); circle(x, -18, -74 + bob, 26); x.fillStyle = '#c77c45'; x.fill(); x.restore();
  ink(x, 5.5);
  // golden bell at collar
  x.beginPath(); x.moveTo(38, -94 + bob); x.lineTo(54, -46 + bob); outline(x, 5, C.red);
  circle(x, 54, -40 + bob, 8); x.fillStyle = C.gold; x.fill(); ink(x, 3);
  // head + ears + small golden horns
  x.save(); x.translate(64, -92 + bob); x.rotate(p.tilt || 0);
  x.beginPath(); x.ellipse(-18, -12, 16, 8, -.5, 0, TAU); x.fillStyle = '#c77c45'; x.fill(); ink(x, 4);
  for (const hs of [-1, 1]) { x.beginPath(); x.moveTo(hs * 10 - 6, -24); x.quadraticCurveTo(hs * 18 - 6, -42, hs * 6 - 6, -44); outline(x, 6, C.ink); outline(x, 3, C.gold) }
  x.beginPath(); x.ellipse(4, 0, 30, 26, .15, 0, TAU); x.fillStyle = '#fff4dc'; x.fill(); ink(x, 5.5);
  x.beginPath(); x.ellipse(18, 12, 18, 12, .15, 0, TAU); x.fillStyle = '#f6b68a'; x.fill(); ink(x, 3.5);
  circle(x, 4, -6, 4.2); x.fillStyle = C.ink; x.fill();
  x.beginPath(); x.arc(18, 14, 6, Math.PI * .2, Math.PI * .8); outline(x, 3);
  x.restore(); x.restore();
}
function gilahri(x, X, Y, s = 1, p = {}, t = 0) {
  x.save(); x.translate(X, Y + (p.jump || 0)); x.scale(s * (p.flip ? -1 : 1), s);
  const bob = p.bob ?? sw(t, .8, 3, 2); x.translate(0, bob * .35);
  // curved bushy squirrel tail behind
  x.save(); x.rotate(sw(t, .9, .05));
  x.beginPath(); x.moveTo(22, -26); x.bezierCurveTo(105, -24, 138, -145, 76, -182); x.bezierCurveTo(42, -200, 14, -160, 44, -128);
  x.bezierCurveTo(72, -104, 52, -55, 22, -46); x.closePath(); x.fillStyle = '#c77c45'; x.fill(); ink(x, 6);
  x.restore();
  // chubby pin torso + cream belly + feet
  for (const sx of [-1, 1]) { x.beginPath(); x.ellipse(sx * 18, -6, 16, 7, 0, 0, TAU); x.fillStyle = '#8d552a'; x.fill(); ink(x, 4.5) }
  x.beginPath(); x.ellipse(0, -56, 38, 48, 0, 0, TAU); x.fillStyle = '#c77c45'; x.fill(); ink(x, 6);
  x.beginPath(); x.ellipse(-8, -50, 22, 34, 0, 0, TAU); x.fillStyle = '#f9dcc0'; x.fill(); ink(x, 3.5);
  // three sacred stripes along back (`stripes: 0..1`)
  if (p.stripes > 0.05) {
    x.save(); x.globalAlpha = clamp(p.stripes); x.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      x.beginPath(); x.moveTo(14 + i * 7, -86 + i * 5); x.quadraticCurveTo(28 + i * 7, -56, 16 + i * 7, -26);
      outline(x, 5, '#ffd39a');
    }
    x.restore();
  }
  // tiny arms
  const paw = p.armsUp ? [-18, -94] : [-32, -56];
  hose(x, [[-18, -70], [-28, -60], paw], 9, '#c77c45');
  circle(x, paw[0], paw[1], 7); x.fillStyle = '#f9dcc0'; x.fill(); ink(x, 3);
  // round squirrel head + ears + dot eyes
  x.save(); x.translate(-2, -124); x.rotate(p.tilt || 0);
  for (const ex of [-18, 18]) { x.beginPath(); x.ellipse(ex, -34, 11, 18, ex * .01, 0, TAU); x.fillStyle = '#c77c45'; x.fill(); ink(x, 4.5) }
  circle(x, 0, 0, 38); x.fillStyle = '#c77c45'; x.fill(); ink(x, 6);
  x.beginPath(); x.ellipse(-6, 10, 24, 18, 0, 0, TAU); x.fillStyle = '#f9dcc0'; x.fill();
  const lx = (p.look || 0) * 6;
  for (const sx of [-1, 1]) {
    if (p.eyes === 'happy') { x.beginPath(); x.arc(sx * 12 + lx, -2, 6, Math.PI * 1.1, Math.PI * 1.9); outline(x, 3.5) }
    else { circle(x, sx * 12 + lx, -4, 4.5); x.fillStyle = C.ink; x.fill() }
  }
  circle(x, -6 + lx * .5, 6, 4); x.fillStyle = '#9c2338'; x.fill();
  x.beginPath(); x.arc(-4 + lx * .5, 13, 7, Math.PI * .2, Math.PI * .8); outline(x, 3.2);
  x.restore(); x.restore();
}
function pinman(x, who, p = {}, t = 0) {
  const S = SPEC[who], bob = p.bob ?? (p.lie ? 0 : sw(t, .5, 3, who.length)), hands = {};
  x.save();
  const sit = p.sit ? SIT : 0, bodyCol = S.sareeCol || C.saffron, bodyDk = S.sareeDk || C.saffronDk;
  x.save(); x.scale(1, .2); circle(x, p.lie ? -80 : 0, 0, p.lie ? 210 : (sit ? 150 : 92)); x.fillStyle = 'rgba(30,10,50,.32)'; x.filter = 'blur(5px)'; x.fill(); x.restore();
  if (p.lie) { x.translate(0, -42); x.rotate(-Math.PI / 2 * (p.lie < 0 ? -1 : 1)); x.translate(0, 180) }
  x.translate(0, p.jump || 0);
  const wk = p.walk;
  // feet / shins
  if (sit) { }
  else if (S.saree) {
    for (const s of [-1, 1]) { const lift = wk == null ? 0 : Math.max(0, Math.sin(wk + (s > 0 ? Math.PI : 0))) * 6; x.beginPath(); x.ellipse(s * 26, -4 - lift, 20, 8, 0, 0, TAU); x.fillStyle = '#9c4a2a'; x.fill(); ink(x, 5) }
  } else {
    for (const s of [-1, 1]) {
      const ph = wk == null ? 0 : Math.sin(wk + (s > 0 ? Math.PI : 0)), fx = s * 26 + ph * 10, lift = wk == null ? 0 : Math.max(0, -Math.cos(wk + (s > 0 ? Math.PI : 0))) * 7;
      x.beginPath(); x.moveTo(s * 25, -60); x.lineTo(fx, -8 - lift); outline(x, 6, C.ink);
      x.beginPath(); x.ellipse(fx + s * 8, -6 - lift, 17, 7, 0, 0, TAU); x.fillStyle = (who === 'ram' || who === 'krishna') ? C.ram : '#9c4a2a'; x.fill(); ink(x, 5);
    }
  }
  x.translate(0, bob * .4 + sit);
  if (S.tail) {
    x.beginPath(); x.moveTo(-48, -110); x.bezierCurveTo(-125, -135, -148, -260, -104, -278);
    x.lineCap = 'round'; x.lineWidth = 14 + LINE * 2 - 2; x.strokeStyle = C.ink; x.stroke(); x.lineWidth = 14; x.strokeStyle = C.wood; x.stroke();
  }
  if (S.bow) bowBack(x, who === 'lakshman');
  if (S.quiver) quiver(x);
  if (S.trishul) trishulBack(x);
  const hx = p.tilt || 0;
  if (S.hair) {   // long hair behind the head, falling to the shoulders
    x.save(); x.translate(0, HEAD_Y + 50); x.rotate(hx * .5); x.translate(0, -(HEAD_Y + 50));
    x.beginPath(); x.moveTo(-84, HEAD_Y - 20); x.bezierCurveTo(-104, HEAD_Y + 80, -96, HEAD_Y + 140, -74, HEAD_Y + 158); x.lineTo(74, HEAD_Y + 158); x.bezierCurveTo(96, HEAD_Y + 140, 104, HEAD_Y + 80, 84, HEAD_Y - 20); x.closePath();
    x.fillStyle = C.hairB; x.fill(); ink(x); x.restore();
  }
  // body
  if (sit) { x.save(); x.beginPath(); x.rect(-300, -900, 600, 900 - sit - 20); x.clip() }
  if (S.saree) {
    const bp = S.frock ? frockPath : sareePath;
    bp(x); x.fillStyle = bodyCol; x.fill();
    x.save(); bp(x); x.clip();
    x.strokeStyle = 'rgba(150,60,10,.45)'; x.lineWidth = 3; for (const px of [-24, -6, 12, 30]) { x.beginPath(); x.moveTo(px * .7, -170); x.lineTo(px * 1.1, 0); x.stroke() }
    x.fillStyle = S.borderCol || C.maroon; x.fillRect(-90, -24, 180, 24); x.fillStyle = C.gold; x.fillRect(-90, -30, 180, 6);
    if (S.frock) {   // yoke + waist band, no drape
      x.beginPath(); x.ellipse(0, -330, 40, 22, 0, 0, Math.PI); outline(x, 5); x.fillStyle = S.borderCol; x.fillRect(-90, -232, 180, 14); x.fillStyle = C.gold; for (const by of [-300, -272]) { circle(x, 0, by, 5); x.fill() }
    } else {
      x.beginPath(); x.moveTo(-70, -300); x.lineTo(-20, -330); x.lineTo(90, -140); x.lineTo(90, -90); x.closePath(); x.fillStyle = bodyDk; x.fill(); ink(x, 5);
      x.beginPath(); x.moveTo(-64, -296); x.lineTo(90, -96); outline(x, 6, S.borderCol || C.maroon);
    }
    x.restore();
    const bw = S.frock ? 100 : 76; bp(x); celShade(x, -bw, bw, -340, 0); bp(x); ink(x);
  } else {
    dhotiPath(x); x.fillStyle = S.dhoti; x.fill();
    x.save(); dhotiPath(x); x.clip(); x.strokeStyle = SHADE(S.dhotiDk, .95); x.lineWidth = 3; for (const px of [-14, 0, 14]) { x.beginPath(); x.moveTo(px, -180); x.lineTo(px * 1.6, -60); x.stroke() } x.fillStyle = C.goldDk; x.fillRect(-90, -78, 180, 10); x.restore();
    dhotiPath(x); celShade(x, -72, 72, -210, -40); dhotiPath(x); ink(x);
    torsoPath(x); x.fillStyle = S.top; x.fill(); torsoPath(x); celShade(x, -66, 66, -340, -190); torsoPath(x); ink(x);
    x.beginPath(); x.roundRect(-70, -212, 140, 22, 8); x.fillStyle = S.simple ? C.wood : C.gold; x.fill(); ink(x, 5);
    x.beginPath(); x.moveTo(-58, -318); x.lineTo(-38, -326); x.lineTo(66, -232); x.lineTo(64, -212); x.closePath(); x.fillStyle = S.gamchha ? C.red : who === 'bharat' ? C.saffron : who === 'sudama' ? '#d9b4b8' : who === 'shiva' ? '#5c96c9' : ((who === 'ram' || who === 'krishna') ? C.saffronLt : '#f2a33a'); x.fill(); ink(x, 4.5);
    if (S.neelkanth && !p.beforeNeelkanth) {
      if (p.neelkanthGlow > .05) {
        const ng = x.createRadialGradient(0, -322, 0, 0, -322, 52);
        ng.addColorStop(0, `rgba(92,190,255,${.72 * p.neelkanthGlow})`); ng.addColorStop(1, 'rgba(92,190,255,0)');
        x.fillStyle = ng; circle(x, 0, -322, 52); x.fill();
      }
      x.beginPath(); x.ellipse(0, -325, 24, 11, 0, 0, Math.PI); x.fillStyle = p.neelkanthGlow > .3 ? '#4da8ff' : '#5c96c9'; x.fill(); ink(x, 3.5);
    }
    if (!S.simple) beads(x, -312, 58, 9);
  }
  if (sit) {   // cross-legged lap: one wide capsule on the ground, toes peeking out
    x.restore(); const gy = -sit;
    const lap = () => { x.beginPath(); x.moveTo(-132, gy); x.bezierCurveTo(-140, gy - 60, -110, gy - 92, -60, gy - 86); x.quadraticCurveTo(0, gy - 70, 60, gy - 86); x.bezierCurveTo(110, gy - 92, 140, gy - 60, 132, gy); x.closePath() };
    for (const s of [-1, 1]) { x.beginPath(); x.ellipse(s * 34, gy - 8, 18, 9, s * .3, 0, TAU); x.fillStyle = S.skin; x.fill(); ink(x, 5) }
    lap(); x.fillStyle = S.saree ? bodyCol : S.dhoti; x.fill();
    x.save(); lap(); x.clip(); x.fillStyle = S.saree ? (S.borderCol || C.maroon) : S.dhotiDk; x.fillRect(-150, gy - 20, 300, 20); x.fillStyle = C.gold; x.fillRect(-150, gy - 25, 300, 5);
    x.strokeStyle = 'rgba(80,20,40,.35)'; x.lineWidth = 3; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(s * 20, gy - 70); x.quadraticCurveTo(s * 60, gy - 40, s * 110, gy - 30); x.stroke() } x.restore();
    lap(); celShade(x, -140, 140, gy - 100, gy); lap(); ink(x);
  }
  // arms
  const arg = (v, s) => !v ? [10, -6] : v.to ? reach(s, v.to[0], v.to[1] - sit, v.up) : v;
  const aL = armPts(-1, ...arg(p.L, -1)), aR = armPts(1, ...arg(p.R, 1));
  hands.L = aL[2]; hands.R = aR[2];
  const drawArm = (a) => { hose(x, a, 15, S.arm); if (!S.saree && !S.simple) { const m = [lerp(a[0][0], a[1][0], .6), lerp(a[0][1], a[1][1], .6)]; circle(x, m[0], m[1], 8); x.fillStyle = C.gold; x.fill(); ink(x, 3) } };
  const back = p.armsBack || {};
  if (back.L) drawArm(aL); if (back.R) drawArm(aR);
  // head
  x.save(); x.translate(0, HEAD_Y + 60 + bob * .2); x.rotate(hx); x.translate(0, -(HEAD_Y + 60)); x.translate(0, HEAD_Y); if (S.head) { x.translate(0, 60); x.scale(S.head, S.head); x.translate(0, -60) }
  if (S.hairBun) { circle(x, -56, -54, 28); x.fillStyle = C.hairB; x.fill(); ink(x, 5); circle(x, -56, -54, 10); x.fillStyle = C.gold; x.fill(); ink(x, 3) }
  if (S.kidHair) for (const s of [-1, 1]) {   // two short pigtails with ribbons
    x.beginPath(); x.ellipse(s * 92, 14, 22, 32, s * -.35, 0, TAU); x.fillStyle = C.hairB; x.fill(); ink(x, 5);
    x.beginPath(); x.ellipse(s * 80, -12, 12, 9, s * .5, 0, TAU); x.fillStyle = C.red; x.fill(); ink(x, 4);
  }
  if (S.saree && !S.frock && !S.noHood) {   // pallu draped over the head, white hair peeking out, small bun bump
    x.beginPath(); x.moveTo(-92, 40); x.bezierCurveTo(-112, -70, -62, -112, 0, -112); x.bezierCurveTo(62, -112, 112, -70, 92, 40); x.quadraticCurveTo(96, 80, 84, 96); x.lineTo(-84, 96); x.quadraticCurveTo(-96, 80, -92, 40); x.closePath();
    x.fillStyle = bodyDk; x.fill(); x.save(); x.clip(); x.fillStyle = 'rgba(60,20,90,.22)'; x.fillRect(30, -130, 90, 240); x.restore(); ink(x);
  }
  circle(x, 0, 0, HR); x.fillStyle = S.skin; x.fill();
  if (S.ears === 'ganesh') for (const es of [-1, 1]) {
    x.beginPath(); x.ellipse(es * 88, 6, 32, 46, es * -.22, 0, TAU); x.fillStyle = '#f6b68a'; x.fill(); ink(x, 5.5);
    x.beginPath(); x.ellipse(es * 86, 8, 18, 28, es * -.22, 0, TAU); x.fillStyle = '#df93ae'; x.fill();
  } else if (S.ears) for (const es of [-1, 1]) { circle(x, es * 82, -6, 22); x.fillStyle = '#c77c45'; x.fill(); ink(x, 5); circle(x, es * 82, -6, 11); x.fillStyle = '#f6b68a'; x.fill() }
  if (S.snout) { x.beginPath(); x.ellipse(0, 26, 46, 30, 0, 0, TAU); x.fillStyle = '#f9dcc0'; x.fill(); ink(x, 4) }
  x.save(); circle(x, 0, 0, HR); x.clip();
  const sh = x.createLinearGradient(-HR, 0, HR, 0); sh.addColorStop(0, 'rgba(255,190,120,.28)'); sh.addColorStop(.22, 'rgba(255,190,120,0)'); sh.addColorStop(.68, 'rgba(60,20,90,0)'); sh.addColorStop(.72, 'rgba(60,20,90,.16)'); sh.addColorStop(1, 'rgba(60,20,90,.22)'); x.fillStyle = sh; x.fillRect(-HR, -HR, HR * 2, HR * 2);
  if (S.kidHair) { x.beginPath(); x.moveTo(-92, 20); x.bezierCurveTo(-88, -30, -70, -44, -50, -40); for (let i = 0; i < 5; i++) x.quadraticCurveTo(-40 + i * 20, -54 + (i % 2) * 8, -30 + i * 20, -44); x.quadraticCurveTo(70, -44, 88, -10); x.lineTo(92, 20); x.lineTo(92, -100); x.lineTo(-92, -100); x.closePath(); x.fillStyle = C.hairB; x.fill(); x.beginPath(); x.arc(-20, -40, 46, Math.PI * 1.15, Math.PI * 1.45); outline(x, 4, 'rgba(255,220,240,.35)') }
  else if (S.saree) { x.beginPath(); x.moveTo(-90, -20); x.bezierCurveTo(-70, -64, -30, -70, 0, -66); x.bezierCurveTo(30, -70, 70, -64, 90, -20); x.lineTo(90, -100); x.lineTo(-90, -100); x.closePath(); x.fillStyle = S.darkHair ? C.hairB : C.hairW; x.fill(); if (!S.darkHair) { ink(x, 4); x.beginPath(); x.moveTo(0, -84); x.lineTo(0, -66); outline(x, 3, '#bdb3c4') } }
  else if (S.hair || S.headband) { x.beginPath(); x.moveTo(-90, -10); x.bezierCurveTo(-70, -48, -30, -54, 0, -50); x.bezierCurveTo(30, -54, 70, -48, 90, -10); x.lineTo(90, -100); x.lineTo(-90, -100); x.closePath(); x.fillStyle = C.hairB; x.fill() }
  x.restore();
  circle(x, 0, 0, HR); ink(x);
  if (S.headband) { x.beginPath(); x.ellipse(0, -42, 76, 15, 0, Math.PI, TAU); x.fillStyle = C.red; x.fill(); ink(x, 4.5) }
  if (S.tiara) { x.beginPath(); x.moveTo(-36, -54); x.lineTo(-18, -82); x.lineTo(0, -62); x.lineTo(18, -82); x.lineTo(36, -54); x.closePath(); x.fillStyle = C.gold; x.fill(); ink(x, 4.5); circle(x, 0, -68, 6); x.fillStyle = C.gem; x.fill(); ink(x, 2.5) }
  // face
  const lx = (p.look || 0) * 14, ly = (p.lookY || 0) * 9, ex = 29, ey = 2 + ly;
  const blink = p.blink ?? blinkAt(t, who.length * 3), eyes = p.eyes || 'dot', br = p.brows || 'calm';
  x.fillStyle = C.ink; x.strokeStyle = C.ink; x.lineCap = 'round';
  for (const s of [-1, 1]) {
    const X = s * ex + lx, Y = ey; x.lineWidth = 5;
    if (eyes === 'happy') { x.beginPath(); x.arc(X, Y + 5, 10, Math.PI * 1.12, Math.PI * 1.88); x.stroke() }
    else if (eyes === 'squint') { x.beginPath(); x.moveTo(X - s * 10, Y - 9); x.lineTo(X + s * 7, Y); x.lineTo(X - s * 10, Y + 9); x.stroke() }
    else if (eyes === 'wide') { circle(x, X, Y, 14); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 4; x.stroke(); circle(x, X, Y + 1, 6); x.fillStyle = C.ink; x.fill() }
    else if (eyes === 'soft' || blink) { x.beginPath(); x.moveTo(X - 9, Y + 1); x.quadraticCurveTo(X, Y + 6, X + 9, Y + 1); x.stroke() }
    else if (eyes === 'big') { x.beginPath(); x.ellipse(X, Y, 9, 11.5, 0, 0, TAU); x.fill(); circle(x, X - 3, Y - 4, 3.2); x.fillStyle = '#fff'; x.fill(); x.fillStyle = C.ink }
    else if (eyes === 'lid') { x.beginPath(); x.ellipse(X, Y + 2, 6, 7, 0, 0, TAU); x.fill(); x.beginPath(); x.moveTo(X - 10, Y - 2); x.lineTo(X + 10, Y - 2); x.lineWidth = 4.5; x.stroke() }
    else { x.beginPath(); x.ellipse(X, Y, 6.5, 8.5, 0, 0, TAU); x.fill() }
    x.lineWidth = 6;   // thick dash brows
    if (br === 'up') { x.beginPath(); x.moveTo(X - 10, Y - 30); x.lineTo(X + 10, Y - 32); x.stroke() }
    else if (br === 'worry') { x.beginPath(); x.moveTo(X - s * 11, Y - 20); x.lineTo(X + s * 9, Y - 28); x.stroke() }
    else if (br === 'calm') { x.beginPath(); x.moveTo(X - 9, Y - 21); x.lineTo(X + 9, Y - 22); x.stroke() }
    
  }
  if (S.saree) { circle(x, lx * .4, -26, S.frock ? 4 : 5.5); x.fillStyle = C.red; x.fill() }
  if (S.glasses) {   // round gold-rim spectacles
    for (const s of [-1, 1]) { circle(x, s * ex + lx, ey + 1, 17); x.fillStyle = 'rgba(255,240,220,.16)'; x.fill(); x.lineWidth = 7; x.strokeStyle = C.ink; x.stroke(); x.lineWidth = 3; x.strokeStyle = C.gold; x.stroke() }
    x.beginPath(); x.moveTo(lx - 12, ey - 2); x.quadraticCurveTo(lx, ey - 8, lx + 12, ey - 2); outline(x, 4.5); x.fillStyle = C.ink; x.strokeStyle = C.ink;
  }
  if (S.tilak) { x.beginPath(); x.moveTo(lx * .4 - 7, -44); x.quadraticCurveTo(lx * .4, -20, lx * .4 + 7, -44); outline(x, 3.5, '#fff1d0'); x.beginPath(); x.moveTo(lx * .4, -42); x.lineTo(lx * .4, -26); outline(x, 4, C.red) }
  if (S.shivaTilak) { for (const ty of [-40, -32, -24]) { x.beginPath(); x.moveTo(lx * .4 - 18, ty); x.lineTo(lx * .4 + 18, ty); outline(x, 3, '#d9b4b8') } circle(x, lx * .4, -32, 4.5); x.fillStyle = C.red; x.fill() }
  if (S.earring) for (const s of [-1, 1]) { circle(x, s * 80, 22, 7); x.fillStyle = C.gold; x.fill(); ink(x, 3) }
  const mx = lx * .9, my = 36 + ly; let mouth = p.mouth || 'smile';
  if (mouth === 'chew') mouth = Math.sin(t * 22) > 0 ? 'soft' : 'o';
  if (S.moustache) for (const s of [-1, 1]) { x.beginPath(); x.moveTo(mx, my - 14); x.bezierCurveTo(mx + s * 12, my - 22, mx + s * 26, my - 10, mx + s * 30, my - 22); outline(x, 5.5); x.beginPath(); x.arc(mx + s * 30, my - 26, 3.5, 0, TAU); x.fill() }
  x.lineWidth = 4.5;
  if (mouth === 'smile') { x.beginPath(); x.arc(mx, my - 10, 14, Math.PI * .22, Math.PI * .78); x.stroke() }
  else if (mouth === 'soft') { x.beginPath(); x.arc(mx, my - 4, 8, Math.PI * .22, Math.PI * .78); x.stroke() }
  else if (mouth === 'grin') { x.beginPath(); x.moveTo(mx - 19, my - 4); x.quadraticCurveTo(mx, my + 30, mx + 19, my - 4); x.closePath(); x.fillStyle = '#5a1420'; x.fill(); x.save(); x.clip(); circle(x, mx, my + 17, 11); x.fillStyle = '#ff6b7a'; x.fill(); x.restore(); x.beginPath(); x.moveTo(mx - 19, my - 4); x.quadraticCurveTo(mx, my + 30, mx + 19, my - 4); x.closePath(); ink(x, 4) }
  else if (mouth === 'O' || mouth === 'o') { const k = mouth === 'O' ? 1 : .55; x.beginPath(); x.ellipse(mx, my + 2, 10 * k + 2, 14 * k, 0, 0, TAU); x.fillStyle = '#5a1420'; x.fill(); ink(x, 4) }
  else if (mouth === 'pucker') { x.beginPath(); x.moveTo(mx - 16, my); for (let i = 0; i <= 8; i++) x.lineTo(mx - 16 + i * 4, my + (i % 2 ? -5 : 3)); x.stroke() }
  if (p.tear) for (const s of [-1, 1]) { const ty = ey + 16 + ((t * 1.2 + (s > 0 ? .5 : 0)) % 1) * 26; x.beginPath(); x.moveTo(s * ex + lx, ty - 10); x.quadraticCurveTo(s * ex + lx + 8, ty + 4, s * ex + lx, ty + 6); x.quadraticCurveTo(s * ex + lx - 8, ty + 4, s * ex + lx, ty - 10); x.fillStyle = 'rgba(150,210,255,.95)'; x.fill(); outline(x, 2.5, '#2e5d9a') }
  if (S.jata) {   // ascetic topknot coiled on crown
    circle(x, 0, -84, 25); x.fillStyle = C.hairB; x.fill(); ink(x, 5.5);
    circle(x, 0, -104, 13); x.fillStyle = C.hairB; x.fill(); ink(x, 4.5);
    x.beginPath(); x.ellipse(0, -68, 28, 7.5, 0, 0, TAU); x.fillStyle = S.crescent ? '#5c96c9' : C.saffron; x.fill(); ink(x, 4);
    if (S.crescent) { x.beginPath(); x.arc(10, -88, 14, Math.PI * .7, Math.PI * 1.9); x.fillStyle = '#fff4dc'; x.fill(); outline(x, 3, C.ink) }
  }
  if (S.trunk) {   // curved elephant trunk + tiny ivory tusks
    for (const ts of [-1, 1]) { x.beginPath(); x.moveTo(ts * 18, 26); x.lineTo(ts * 22, 42); x.lineTo(ts * 12, 32); x.closePath(); x.fillStyle = '#fff4dc'; x.fill(); ink(x, 3) }
    x.beginPath(); x.moveTo(-11 + lx * .5, 16); x.bezierCurveTo(-14 + lx * .5, 42, -8, 66, 16, 62); x.bezierCurveTo(28, 60, 26, 46, 16, 47); x.bezierCurveTo(4, 48, 8, 30, 11 + lx * .5, 16); x.closePath();
    x.fillStyle = '#f6b68a'; x.fill(); ink(x, 4.5);
  }
  if (S.shikha) {   // humble sage hair-tuft (choti)
    circle(x, 12, -84, 14); x.fillStyle = C.hairB; x.fill(); ink(x, 4.5);
    x.beginPath(); x.moveTo(18, -76); x.quadraticCurveTo(34, -84, 30, -62); outline(x, 4, C.ink);
  }
  if (S.horns) for (const hs of [-1, 1]) {
    x.beginPath(); x.moveTo(hs * 44, -58); x.quadraticCurveTo(hs * 76, -86, hs * 64, -118); x.quadraticCurveTo(hs * 44, -88, hs * 26, -64); x.closePath();
    x.fillStyle = '#fff4dc'; x.fill(); ink(x, 4.5);
  }
  if (S.crown) crown(x, S.crown);
  if (S.fangs) for (const fs of [-1, 1]) {
    x.beginPath(); x.moveTo(mx + fs * 12, my + 2); x.lineTo(mx + fs * 16, my - 12); x.lineTo(mx + fs * 6, my + 1); x.closePath();
    x.fillStyle = '#fff4dc'; x.fill(); ink(x, 2.5);
  }
  x.restore();
  // front arms + props
  if (p.broom) broom(x, hands[p.broom[0]], hands[p.broom[1]]);
  if (p.oar) oar(x, hands[p.oar[0]], hands[p.oar[1]]);
  if (!back.L) drawArm(aL); if (!back.R) drawArm(aR);
  if (p.basket) { const b = p.basket, at = b.at === 'both' ? [(hands.L[0] + hands.R[0]) / 2, (hands.L[1] + hands.R[1]) / 2 + 4] : b.at === 'L' || b.at === 'R' ? [hands[b.at][0], hands[b.at][1] + 22] : b.at; basket(x, at[0], at[1], b.s || .85, b.n ?? 12); hands.basket = at }
  if (p.bowl) { const b = p.bowl, at = b.at === 'both' ? [(hands.L[0] + hands.R[0]) / 2, (hands.L[1] + hands.R[1]) / 2 + 6] : [hands[b.at || 'R'][0], hands[b.at || 'R'][1] + 18]; waterBowl(x, at[0], at[1], b.s || .85, b.glow); hands.bowl = at }
  if (p.boulder) { const b = p.boulder, at = [(hands.L[0] + hands.R[0]) / 2, Math.min(hands.L[1], hands.R[1]) - 86]; setuBoulder(x, at[0], at[1], b.s || 1.05) }
  if (p.paduka) { const b = p.paduka, at = b.at === 'both' ? [(hands.L[0] + hands.R[0]) / 2, (hands.L[1] + hands.R[1]) / 2 - 12] : [hands[b.at || 'R'][0], hands[b.at || 'R'][1] - 8]; padukaPair(x, at[0], at[1], b.s || .82, b.glow || 0); hands.paduka = at }
  if (p.potli) { const b = p.potli, at = b.at === 'both' ? [(hands.L[0] + hands.R[0]) / 2, (hands.L[1] + hands.R[1]) / 2 + 12] : [hands[b.at || 'R'][0], hands[b.at || 'R'][1] + 22]; potli(x, at[0], at[1], b.s || .9, b.glow || 0); hands.potli = at }
  if (p.parvat) { const b = p.parvat, side = b.at === 'L' || b.at === 'R' ? b.at : null, at = side ? [hands[side][0], hands[side][1] - 34] : [(hands.L[0] + hands.R[0]) / 2, Math.min(hands.L[1], hands.R[1]) - 108]; sanjeevaniPeak(x, at[0], at[1], b.s || 1.0, b.glow ?? 1); hands.parvat = at }
  if (p.vajra) { const s = typeof p.vajra === 'string' ? p.vajra : 'R', at = [hands[s][0], hands[s][1] - 10]; vajra(x, at[0], at[1], .9, 1); hands.vajra = at }
  if (p.govardhan) { const b = p.govardhan, s = b.at === 'L' || b.at === 'R' ? b.at : 'L', at = [hands[s][0] + (b.dx ?? -15), hands[s][1] + (b.dy ?? -22)]; govardhanPeak(x, at[0], at[1], b.s || 1.0, b.glow ?? 1); hands.govardhan = at }
  if (p.vish) { const b = p.vish, at = b.at === 'both' ? [(hands.L[0] + hands.R[0]) / 2, (hands.L[1] + hands.R[1]) / 2 - 4] : [hands[b.at || 'R'][0], hands[b.at || 'R'][1] - 12]; vishOrb(x, at[0], at[1], b.s || .95, b.glow ?? 1, t); hands.vish = at }
  if (p.kalash) { const b = p.kalash, at = b.at === 'both' ? [(hands.L[0] + hands.R[0]) / 2, (hands.L[1] + hands.R[1]) / 2 + 8] : [hands[b.at || 'R'][0], hands[b.at || 'R'][1] + 10]; amritKalash(x, at[0], at[1], b.s || .9, b.glow ?? 1); hands.kalash = at }
  for (const s of ['L', 'R']) { const h = hands[s]; circle(x, h[0], h[1], 10); x.fillStyle = S.arm; x.fill(); ink(x, 4) }
  if (p.berryL) berry(x, hands.L[0], hands.L[1] - 12, 11, p.berryL === 'sour');
  if (p.berryR) berry(x, hands.R[0], hands.R[1] - 12, 11, p.berryR === 'sour');
  x.restore();
  return sit ? { ...hands, L: [hands.L[0], hands.L[1] + sit], R: [hands.R[0], hands.R[1] + sit] } : hands;
}
function vishOrb(x, X, Y, s = 1, glow = 1, t = 0) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  const pulse = 1 + sw(t, 2.2, .08);
  if (glow > .04) {
    const g = x.createRadialGradient(0, -6, 0, 0, -6, 78 * pulse);
    g.addColorStop(0, `rgba(92,220,160,${.62 * glow})`); g.addColorStop(.55, `rgba(91,45,140,${.45 * glow})`); g.addColorStop(1, 'rgba(30,10,60,0)');
    x.fillStyle = g; circle(x, 0, -6, 78 * pulse); x.fill();
  }
  x.beginPath(); x.moveTo(-22, -4); x.bezierCurveTo(-28, -32, -8, -48, 0, -54 + sw(t, 3, 5));
  x.bezierCurveTo(10, -44, 28, -28, 22, -4); x.quadraticCurveTo(0, 14, -22, -4); x.closePath();
  const fg = x.createLinearGradient(0, -54, 0, 12);
  fg.addColorStop(0, '#5fd69a'); fg.addColorStop(.55, '#2b4d7e'); fg.addColorStop(1, '#3a1a5e');
  x.fillStyle = fg; x.fill(); ink(x, 4.5);
  circle(x, -4, -18, 8); x.fillStyle = 'rgba(180,255,215,.65)'; x.fill();
  x.restore();
}
function amritKalash(x, X, Y, s = 1, glow = 1) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  if (glow > .04) {
    const g = x.createRadialGradient(0, -14, 0, 0, -14, 92);
    g.addColorStop(0, `rgba(255,215,120,${.68 * glow})`); g.addColorStop(1, 'rgba(255,215,120,0)');
    x.fillStyle = g; circle(x, 0, -14, 92); x.fill();
  }
  x.beginPath(); x.moveTo(-18, -34); x.bezierCurveTo(-48, -14, -46, 30, 0, 34); x.bezierCurveTo(46, 30, 48, -14, 18, -34); x.closePath();
  x.fillStyle = C.gold; x.fill(); ink(x, 5);
  x.beginPath(); x.ellipse(0, -34, 22, 7, 0, 0, TAU); x.fillStyle = C.goldDk; x.fill(); ink(x, 4);
  x.beginPath(); x.ellipse(0, -44, 16, 12, 0, Math.PI, TAU); x.fillStyle = '#fff4dc'; x.fill(); ink(x, 4);
  x.restore();
}
function put(x, who, X, Y, s, p, t) {
  x.save(); x.translate(X, Y); x.scale(s * (p.flip ? -1 : 1), s); const h = pinman(x, who, p, t); x.restore();
  const m = k => [X + h[k][0] * s * (p.flip ? -1 : 1), Y + h[k][1] * s];
  const hy = p.lie ? -42 : (HEAD_Y + (p.sit ? SIT : 0)), hx = p.lie ? -205 * (p.lie < 0 ? -1 : 1) * (p.flip ? -1 : 1) : 0;
  return { L: m('L'), R: m('R'), head: [X + hx * s, Y + hy * s] };
}
