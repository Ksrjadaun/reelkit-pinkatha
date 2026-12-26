// Runtime: picks the active shot, crossfades / punch cuts, grade, captions, fades. Exposes window.REEL for render.py and Remotion.
// Needs (from the episode build): WORDS, EPISODE  ·  (from the episode's shots.js): SHOTS, CHUNKS, KEY
const DURATION = EPISODE.duration;
const BUF_A = mk(W, H), BA = BUF_A.getContext('2d'), BUF_B = mk(W, H), BB = BUF_B.getContext('2d');
function renderShot(i, b, t) {
  b.setTransform(1, 0, 0, 1, 0, 0); b.globalAlpha = 1; b.globalCompositeOperation = 'source-over'; b.filter = 'none'; b.clearRect(0, 0, W, H);
  const s = SHOTS[i]; s.draw(b, t - s.t0, t, s.t1 - s.t0);
}
function frameAt(x, t) {   // picture only (no captions / fades): used by draw() and cover()
  let i = 0; while (i + 1 < SHOTS.length && t >= SHOTS[i + 1].t0 - (SHOTS[i + 1].xf || 0) / 2) i++;
  const s = SHOTS[i], xf = s.xf || 0, inX = i > 0 && xf ? clamp((t - (s.t0 - xf / 2)) / xf) : 1;
  renderShot(i, BA, t);
  x.setTransform(1, 0, 0, 1, 0, 0);
  if (inX < 1) { renderShot(i - 1, BB, t); x.drawImage(BUF_B, 0, 0); x.globalAlpha = ease(inX); x.drawImage(BUF_A, 0, 0); x.globalAlpha = 1 }
  else {
    const lt = t - s.t0, pz = i > 0 && !xf ? .045 * (1 - easeOut(lt / .3)) : 0;   // punch-in on hard cuts
    if (pz > 0) { x.save(); x.translate(W / 2, H / 2); x.scale(1 + pz, 1 + pz); x.translate(-W / 2, -H / 2); x.drawImage(BUF_A, 0, 0); x.restore() }
    else x.drawImage(BUF_A, 0, 0);
  }
  bloom(x, x.canvas, .34);
  vignette(x, .8, '25,10,50');
}
const REEL = {
  duration: DURATION,
  init() { buildWorlds() },
  draw(x, t) {
    frameAt(x, t);
    drawCaption(x, t, CHUNKS, KEY);
    grain(x, t);
    const fade = Math.max(1 - ramp(t, 0, .35), (EPISODE.fadeOut ?? 1) * ramp(t, DURATION - .45, DURATION));
    if (fade > 0) { x.fillStyle = `rgba(0,0,0,${fade})`; x.fillRect(0, 0, W, H) }
  },
  cover(x) {   // 1080x1920 cover: a story frame + title block (see docs/human/09-cover.md)
    if (typeof COVER === 'function') { COVER(x); bloom(x, x.canvas, .34); vignette(x, .8, '25,10,50') } else frameAt(x, EPISODE.cover.t);   // shots.js may define COVER(x) for custom cover art
    drawCover(x, EPISODE.cover);
    grain(x, 0);
  }
};
