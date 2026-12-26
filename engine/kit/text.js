// 1–3 word captions: Poppins ExtraBold, white with dark edge + soft shadow, pop-in on each chunk. Modes via episode.json captions.mode.
// chunk = [firstToken, lastToken]
function captionChunks(chunks) {
  return chunks.map(([a, b], i) => {
    const next = chunks[i + 1];
    return { a, b, t0: WORDS[a].s - .06, t1: next ? WORDS[next[0]].s - .06 : 99 };
  });
}
const clean = s => s.replace(/[.,!?"“”‘…;:]/g, '');   // quote marks + “…” never show in captions
function drawCaption(x, t, ch, KEY, y = EPISODE.captions?.y ?? 1265, size = 104) {   // plain white Poppins ExtraBold, dark edge + soft drop
  const mode = EPISODE.captions?.mode || 'plain';   // plain | keywords (KEY tokens gold) | karaoke (spoken word gold)
  for (const c of ch) {
    if (t < c.t0 || t >= c.t1) continue;
    const p = (t - c.t0) / .14, sc = p < 1 ? .86 + .14 * easeBack(p) : 1;
    x.save(); x.font = `800 ${size}px Poppins`; x.textBaseline = 'middle'; x.textAlign = 'left'; x.lineJoin = 'round';
    const ids = []; for (let i = c.a; i <= c.b; i++) ids.push(i);
    const words = ids.map(i => clean(WORDS[i].w)), sp = x.measureText(' ').width, wl = words.map(w => x.measureText(w).width);
    const tw = wl.reduce((a, b) => a + b, 0) + sp * (words.length - 1), fit = Math.min(1, 980 / tw);
    x.translate(W / 2, y); x.scale(sc * fit, sc * fit);
    let px = -tw / 2;
    ids.forEach((i, k) => {
      const hot = mode === 'keywords' ? KEY.has(i) : mode === 'karaoke' ? t >= WORDS[i].s - .03 && (k === ids.length - 1 || t < WORDS[ids[k + 1]].s - .03) : false;
      x.shadowColor = 'rgba(15,5,30,.6)'; x.shadowBlur = 18; x.shadowOffsetY = 6; x.lineWidth = 9; x.strokeStyle = 'rgba(20,10,35,.9)'; x.strokeText(words[k], px, 0);
      x.shadowColor = 'transparent'; x.fillStyle = hot ? '#ffd23a' : '#ffffff'; x.fillText(words[k], px, 0);
      px += wl[k] + sp;
    });
    x.restore();
  }
}

// Cover title block. cover = {t, badge, line1, hot, line2, sub}  ->  badge pill top, 2–3 big lines in the 3:4-safe band, hot word in gold.
function drawCover(x, cv) {
  const g = x.createLinearGradient(0, 980, 0, 1700); g.addColorStop(0, 'rgba(20,8,40,0)'); g.addColorStop(.55, 'rgba(20,8,40,.55)'); g.addColorStop(1, 'rgba(20,8,40,.75)');
  x.fillStyle = g; x.fillRect(0, 980, W, 940);
  x.save(); x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  if (cv.badge) {   // episode badge
    x.font = '800 46px Poppins'; const bw = x.measureText(cv.badge).width + 64;
    x.fillStyle = '#ffd23a'; x.beginPath(); x.roundRect(W / 2 - bw / 2, (cv.badgeY ?? 330) - 39, bw, 78, 39); x.fill(); outline(x, 6);
    x.fillStyle = C.ink; x.fillText(cv.badge, W / 2, (cv.badgeY ?? 330) + 2);
  }
  const lines = [[cv.line1, '#ffffff', 118], [cv.hot, '#ffd23a', 150], [cv.line2, '#ffffff', 118]].filter(l => l[0]);
  let y = 1340 - (lines.length - 1) * 70;
  for (const [s, col, size] of lines) {
    x.font = `800 ${size}px Poppins`; const k = Math.min(1, 960 / x.measureText(s).width);
    x.save(); x.translate(W / 2, y); x.scale(k, k);
    x.shadowColor = 'rgba(15,5,30,.7)'; x.shadowBlur = 24; x.shadowOffsetY = 8; x.lineWidth = 14; x.strokeStyle = C.ink; x.strokeText(s, 0, 0);
    x.shadowColor = 'transparent'; x.fillStyle = col; x.fillText(s, 0, 0); x.restore();
    y += size * 1.05;
  }
  if (cv.sub) { x.font = '800 44px Poppins'; x.fillStyle = 'rgba(255,255,255,.92)'; x.lineWidth = 8; x.strokeStyle = 'rgba(20,10,35,.9)'; x.strokeText(cv.sub, W / 2, 1640); x.fillText(cv.sub, W / 2, 1640) }
  x.restore();
}
