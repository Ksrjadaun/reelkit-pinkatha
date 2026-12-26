// Particles, glow and finishing passes.
const SMALL = mk(W / 4, H / 4), SX = SMALL.getContext('2d');
const BOKEH = (() => { const r = RNG(5); return Array.from({ length: 34 }, () => [r() * W, r() * H, 12 + r() * 38, r(), r()]) })();
function bokeh(x, t, c, col = '255,236,170', k = 1) {
  x.save(); x.globalCompositeOperation = 'lighter';
  for (const [bx, by, R, a, ph] of BOKEH) {
    const X = ((bx - (c.x - 540) * .4 + sw(t, .05 + a * .05, 30, ph * 9)) % W + W) % W, Y = ((by - (c.y - 1100) * .4 - t * (8 + a * 14)) % H + H) % H;
    const al = (.06 + a * .12) * k * (.6 + .4 * Math.sin(t * 1.3 + ph * 7));
    const g = x.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, `rgba(${col},${al})`); g.addColorStop(.7, `rgba(${col},${al * .7})`); g.addColorStop(1, `rgba(${col},0)`);
    x.fillStyle = g; circle(x, X, Y, R); x.fill();
  }
  x.restore();
}
function motes(x, t, k = 1) {
  const r = RNG(8); x.save(); x.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 60; i++) { const X = (r() * W + sw(t, .1 + r() * .1, 40, i)) % W, Y = (r() * H - t * 20 * (r() + .3) + H * 4) % H; circle(x, X, Y, 1.5 + r() * 2.5); x.fillStyle = `rgba(255,240,190,${(.25 + .35 * Math.sin(t * 2 + i)) * k})`; x.fill() }
  x.restore();
}
function sparkle(x, X, Y, R, a = 1, col = '#fff6c8') {
  if (a <= 0 || R <= 0) return;
  x.save(); x.translate(X, Y); x.globalAlpha = clamp(a);
  const g = x.createRadialGradient(0, 0, 0, 0, 0, R * 1.6); g.addColorStop(0, 'rgba(255,240,170,.8)'); g.addColorStop(1, 'rgba(255,200,80,0)'); x.fillStyle = g; circle(x, 0, 0, R * 1.6); x.fill();
  x.beginPath(); x.moveTo(0, -R); x.quadraticCurveTo(0, 0, R, 0); x.quadraticCurveTo(0, 0, 0, R); x.quadraticCurveTo(0, 0, -R, 0); x.quadraticCurveTo(0, 0, 0, -R);
  x.fillStyle = col; x.fill(); x.restore();
}
function sparkles(x, t, cx, cy, spread, n = 14, seed = 1, k = 1) {
  const r = RNG(seed);
  for (let i = 0; i < n; i++) { const X = cx + (r() - .5) * spread * 2, Y = cy + (r() - .5) * spread * 1.6 - ((t * 30 * (r() + .5)) % 120), ph = r() * TAU, sp = 2 + r() * 3; const tw = Math.max(0, Math.sin(t * sp + ph)); sparkle(x, X, Y, (10 + r() * 22) * tw, k * tw) }
}
function burst(x, p, cx, cy, n = 12, R = 300, seed = 3) {   // radial sparkle burst, p 0..1
  if (p <= 0 || p >= 1) return; const r = RNG(seed);
  for (let i = 0; i < n; i++) { const a = i / n * TAU + r() * .3, d = easeOut(p) * R * (.6 + r() * .5); sparkle(x, cx + Math.cos(a) * d, cy + Math.sin(a) * d * .9, 26 * (1 - p) + 6, 1 - p * p) }
}
function heart(x, X, Y, s, a = 1) {
  x.save(); x.translate(X, Y); x.scale(s, s); x.globalAlpha = a;
  x.beginPath(); x.moveTo(0, 12); x.bezierCurveTo(-26, -6, -14, -26, 0, -12); x.bezierCurveTo(14, -26, 26, -6, 0, 12); x.fillStyle = '#ff5a78'; x.fill(); outline(x, 3.5); x.restore();
}
function thoughtBubble(x, X, Y, R, p) {   // cloud bubble with trailing dots, p = pop-in 0..1
  if (p <= 0) return; const s = easeBack(p);
  x.save(); x.translate(X, Y); x.scale(s, s);
  const puffs = []; for (let i = 0; i < 11; i++) { const a = i / 11 * TAU; puffs.push([Math.cos(a) * R * .9, Math.sin(a) * R * .75, R * .36]) }
  const draw = (f) => { for (const [px, py, pr] of puffs) { circle(x, px, py, pr); f() } circle(x, 0, 0, R * .85); f() };
  x.lineWidth = 10; x.strokeStyle = C.ink; draw(() => x.stroke());
  x.fillStyle = '#fffaf0'; draw(() => x.fill());
  x.restore();
}
function exclaim(x, X, Y, s, p) {
  if (p <= 0) return; x.save(); x.translate(X, Y); x.scale(s * easeBack(p), s * easeBack(p)); x.rotate(.15);
  x.beginPath(); x.moveTo(-14, -70); x.lineTo(14, -70); x.lineTo(7, 10); x.lineTo(-7, 10); x.closePath(); x.fillStyle = '#ffd23a'; x.fill(); outline(x, 6);
  circle(x, 0, 40, 13); x.fill(); outline(x, 6); x.restore();
}
function sourLines(x, X, Y, R, t, a = 1) {   // wobbly squiggles around a head
  x.save(); x.globalAlpha = a; x.strokeStyle = '#6fbf3a'; x.lineWidth = 6; x.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const ang = -2.6 + i * .55, r0 = R + 20 + sw(t, 3, 6, i); x.beginPath(); for (let k = 0; k <= 10; k++) { const rr = r0 + k * 5, aa = ang + sw(k / 10 + t, 2, .05); const px = X + Math.cos(aa) * rr + Math.cos(aa + 1.57) * Math.sin(k * 1.4) * 7, py = Y + Math.sin(aa) * rr + Math.sin(aa + 1.57) * Math.sin(k * 1.4) * 7; k ? x.lineTo(px, py) : x.moveTo(px, py) } x.stroke() }
  x.restore();
}
function leaves(x, t, t0, cx, cy, n = 10, seed = 2) {   // swept leaves/dust puffing away from the broom
  const r = RNG(seed);
  for (let i = 0; i < n; i++) {
    const st = t0 + r() * 1.6, p = (t - st) / 1.1; if (p < 0 || p > 1) { r(); r(); r(); continue }
    const dir = r() < .5 ? -1 : 1, X = cx + dir * (40 + p * 260 * (r() + .4)), Y = cy - Math.sin(p * Math.PI) * 120 * (r() + .3), a = p * 9 * dir;
    x.save(); x.translate(X, Y); x.rotate(a); x.globalAlpha = 1 - p * p;
    x.beginPath(); x.ellipse(0, 0, 16, 7, 0, 0, TAU); x.fillStyle = i % 3 ? '#c79a3a' : '#8bb34a'; x.fill(); outline(x, 2.5); x.restore();
    circle(x, cx + dir * p * 160, cy + 10 - p * 30, 30 + p * 40); x.fillStyle = `rgba(225,195,140,${.25 * (1 - p)})`; x.fill();
  }
}
function vignette(x, k = 1, col = '30,12,4') {
  const g = x.createRadialGradient(W / 2, H * .45, H * .28, W / 2, H * .5, H * .8);
  g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},${.62 * k})`); x.fillStyle = g; x.fillRect(0, 0, W, H);
}
function warmGrade(x, k = 1) { x.save(); x.globalCompositeOperation = 'soft-light'; x.fillStyle = `rgba(255,170,80,${.22 * k})`; x.fillRect(0, 0, W, H); x.restore() }
function bloom(x, src, k = .35) {
  SX.clearRect(0, 0, W / 4, H / 4); SX.filter = 'blur(9px) brightness(1.05)'; SX.drawImage(src, 0, 0, W / 4, H / 4); SX.filter = 'none';
  x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'screen'; x.globalAlpha = k; x.drawImage(SMALL, 0, 0, W, H); x.restore();
}
const GRAIN = (() => { const c = mk(256, 256), x = c.getContext('2d'), d = x.createImageData(256, 256), r = RNG(9); for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 14 } x.putImageData(d, 0, 0); return c })();
function grain(x, t) { x.save(); x.globalCompositeOperation = 'overlay'; const o = (t * 997 | 0) % 256; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.translate(-o, -(o * 3 % 256)); x.fillRect(0, 0, W + 256, H + 256); x.restore() }
function shilaStone(x, X, Y, s = 1, glow = 0) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  if (glow > 0.05) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 68); g.addColorStop(0, `rgba(255,215,120,${glow * .8})`); g.addColorStop(1, 'rgba(255,215,120,0)'); x.fillStyle = g; circle(x, 0, 0, 68); x.fill() }
  x.beginPath(); x.moveTo(-42, 18); x.lineTo(-34, -18); x.lineTo(12, -26); x.lineTo(44, 10); x.lineTo(24, 24); x.closePath();
  x.fillStyle = glow > 0.5 ? '#ffd39a' : '#8a72a8'; x.fill(); outline(x, 5, C.ink);
  x.restore();
}
function sandDust(x, t, cx, cy, n = 10, seed = 6) {
  const r = RNG(seed);
  for (let i = 0; i < n; i++) {
    const ph = ((t * 1.1 + r()) % 1), X = cx + (r() - .5) * 90 * (0.4 + ph), Y = cy - Math.sin(ph * Math.PI) * 58 * (0.5 + r() * .5);
    circle(x, X, Y, (3 + r() * 4) * (1 - ph * .5));
    x.fillStyle = `rgba(255,211,154,${(1 - ph) * .85})`; x.fill();
  }
}
function flash(x, p, col = '255,245,215') { if (p <= 0) return; x.fillStyle = `rgba(${col},${p})`; x.fillRect(0, 0, W, H) }
function stormRain(x, t, intensity = 1, dryBox = null) {
  if (intensity <= .02) return;
  const r = RNG(97);
  x.save(); x.lineCap = 'round';
  for (let i = 0; i < Math.round(55 * intensity); i++) {
    const sx = r() * 1400 - 160, sy0 = r() * 2100, sp = 1100 + r() * 600, len = 42 + r() * 34;
    const Y = ((sy0 + t * sp) % 2100) - 90, X = sx - Y * .16;
    if (dryBox && X > dryBox[0] && X < dryBox[2] && Y > dryBox[1] && Y < dryBox[3]) continue;
    x.beginPath(); x.moveTo(X, Y); x.lineTo(X - len * .16, Y + len);
    x.lineWidth = 3; x.strokeStyle = `rgba(150,210,255,${.48 * intensity})`; x.stroke();
  }
  x.restore();
}
function cosmosPortal(x, t, X, Y, R = 175, p = 1) {
  const r = R * clamp(p); if (r < 4) return;
  x.save(); x.translate(X, Y);
  const g = x.createRadialGradient(0, 0, r * .2, 0, 0, r * 1.4);
  g.addColorStop(0, 'rgba(255,210,58,.48)'); g.addColorStop(1, 'rgba(91,75,156,0)');
  x.fillStyle = g; circle(x, 0, 0, r * 1.4); x.fill();
  circle(x, 0, 0, r); x.fillStyle = '#0e0f33'; x.fill();
  x.save(); x.clip();
  const ng = x.createRadialGradient(0, -r * .15, 0, 0, 0, r);
  ng.addColorStop(0, '#5b4b9c'); ng.addColorStop(.6, '#1d1c55'); ng.addColorStop(1, '#0e0f33');
  x.fillStyle = ng; x.fillRect(-r, -r, r * 2, r * 2);
  // spinning galaxies & stars
  const rng = RNG(77);
  for (let i = 0; i < 28; i++) {
    const a = rng() * TAU + t * (.2 + rng() * .4), d = (0.15 + rng() * .75) * r;
    circle(x, Math.cos(a) * d, Math.sin(a) * d, 2 + rng() * 3.5);
    x.fillStyle = i % 3 ? '#fff4dc' : '#ffd23a'; x.fill();
  }
  // radiant sun + crescent moon + tiny mountain & Gokul silhouette inside cosmos
  circle(x, -r * .42, -r * .3, r * .17); x.fillStyle = '#ffd23a'; x.fill();
  x.beginPath(); x.arc(r * .38, -r * .32, r * .14, Math.PI * .65, Math.PI * 1.9); x.fillStyle = '#fff4dc'; x.fill();
  x.beginPath(); x.moveTo(-r, r * .45); x.lineTo(-r * .3, r * .08); x.lineTo(r * .15, r * .35); x.lineTo(r * .58, r * .1); x.lineTo(r, r * .45);
  x.lineTo(r, r); x.lineTo(-r, r); x.closePath(); x.fillStyle = '#7d5a96'; x.fill();
  x.beginPath(); x.rect(-r * .16, r * .38, r * .32, r * .24); x.fillStyle = '#ef8f2c'; x.fill();
  x.restore();
  circle(x, 0, 0, r); outline(x, 7, C.gold);
  circle(x, 0, 0, r + 4); outline(x, 4, C.ink);
  x.restore();
}
function halahal(x, t, cx, cy, intensity = 1, spread = 240) {
  if (intensity <= .02) return;
  const r = RNG(108);
  x.save();
  // ominous emerald-purple rising Halahal poison smoke + fiery toxic sparks
  for (let i = 0; i < 18; i++) {
    const ph = ((t * (.35 + r() * .35) + r()) % 1);
    const X = cx + (r() - .5) * spread * (0.4 + ph * 1.1) + sw(t, .6, 22, i);
    const Y = cy - ph * spread * 1.45;
    const rad = (26 + r() * 38) * (.55 + ph * .75);
    const al = Math.sin(ph * Math.PI) * .48 * clamp(intensity);
    const g = x.createRadialGradient(X, Y, 0, X, Y, rad);
    if (i % 2) { g.addColorStop(0, `rgba(60,210,145,${al})`); g.addColorStop(1, 'rgba(30,90,70,0)') }
    else { g.addColorStop(0, `rgba(90,30,130,${al * 1.1})`); g.addColorStop(1, 'rgba(30,10,50,0)') }
    x.fillStyle = g; circle(x, X, Y, rad); x.fill();
  }
  for (let i = 0; i < 10; i++) {
    const ph = ((t * (.8 + r() * .5) + r()) % 1);
    const X = cx + (r() - .5) * spread * .9, Y = cy - ph * spread * 1.6;
    circle(x, X, Y, (3 + r() * 4) * (1 - ph * .5));
    x.fillStyle = `rgba(110,255,175,${(1 - ph) * .85 * clamp(intensity)})`; x.fill();
  }
  x.restore();
}
