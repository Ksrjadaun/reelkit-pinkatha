// Core helpers: canvas size, seeded RNG, easing, keyframes, palette, camera.
const W = 1080, H = 1920, TAU = Math.PI * 2, FPS = 30, DEG = Math.PI / 180;
function RNG(s) { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c };
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = p => { p = clamp(p); return p * p * (3 - 2 * p) };
const easeOut = p => { p = clamp(p); return 1 - (1 - p) * (1 - p) * (1 - p) };
const easeBack = p => { p = clamp(p); const c = 1.9; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2) };
const ramp = (t, a, b) => ease((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const sw = (t, f, a = 1, ph = 0) => Math.sin(t * f * TAU + ph) * a;
function keys(t, ks) {   // [[t,v],...] eased
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) { const [a, va] = ks[i - 1], [b, vb] = ks[i]; return lerp(va, vb, ease((t - a) / (b - a))) }
  return ks[ks.length - 1][1];
}
const WT = i => WORDS[i].s;   // word start time

const C = {
  ink: '#1c1228', skin: '#f9dcc0', skinSh: '#e8c0a0', blush: 'rgba(255,120,120,.0)',
  ram: '#4f8fe6', ramSh: '#3a6cc2', saffron: '#ef8f2c', saffronDk: '#d36a1e', saffronLt: '#ffc15a',
  yellow: '#f6c429', yellowDk: '#d99a12', red: '#e2463a', maroon: '#9c2338', maroonDk: '#6a1428',
  gold: '#f7c63a', goldDk: '#d39219', gem: '#e0283a', hairW: '#f2eef4', hairWsh: '#cfc6d6', hairB: '#1c1228',
  berry: '#d7202e', berryHi: '#ff8a8a', wood: '#8a4f2c', woodDk: '#5e3320', basket: '#d08f45', basketDk: '#8d552a',
};

// camera: centre world point (c.x,c.y) on screen at zoom c.z; f = parallax factor of the layer
function cam(x, c, f = 1) {
  const z = 1 + (c.z - 1) * f, cx = W / 2 + (c.x - W / 2) * f, cy = H / 2 + (c.y - H / 2) * f;
  x.translate(W / 2, H / 2); x.scale(z, z); x.translate(-cx, -cy);
}
function camAt(lt, d, a, b, fn = ease) { const p = fn(lt / d); return { x: lerp(a[0], b[0], p), y: lerp(a[1], b[1], p), z: lerp(a[2], b[2], p) } }
function blob(x, pts) {   // smooth closed curve through points
  const n = pts.length; x.beginPath();
  for (let i = 0; i < n; i++) {
    const p0 = pts[i], p1 = pts[(i + 1) % n], mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2;
    if (i === 0) { const pl = pts[n - 1]; x.moveTo((pl[0] + p0[0]) / 2, (pl[1] + p0[1]) / 2) }
    x.quadraticCurveTo(p0[0], p0[1], mx, my);
  }
  x.closePath();
}
function outline(x, w = 5, col = C.ink) { x.lineWidth = w; x.strokeStyle = col; x.lineJoin = 'round'; x.lineCap = 'round'; x.stroke() }
function circle(x, X, Y, r) { x.beginPath(); x.arc(X, Y, r, 0, TAU) }
