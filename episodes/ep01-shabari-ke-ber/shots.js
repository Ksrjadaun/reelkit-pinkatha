// ep01 shot list. Each shot draws the full frame for global time t (lt = t - t0, d = shot length). WT(i) = start of token i in build/words.js.
const SHOTS = [
  { // 1 — Shabari at her hut, waiting, gazing down the path
    t0: 0, t1: 2.32, draw(x, lt, t, d) {
      const c = camAt(lt, d, [520, 1260, 1.3], [570, 1290, 1.45]);
      frame(x, t, 'day', 'hut', c, {}, x => put(x, 'shabari', 660, 1510, 1.02, { ...clasp, look: .7, lookY: -.2, tilt: -.06 + sw(t, .3, .03), mouth: 'soft' }, t));
    }
  },
  { // 2 — close: shading eyes, longing
    t0: 2.32, t1: 4.0, draw(x, lt, t, d) {
      const c = camAt(lt, d, [660, 1230, 1.75], [660, 1215, 1.85]);
      frame(x, t, 'day', 'hut', c, { dof: 5, noFg: 1 }, x => put(x, 'shabari', 660, 1510, 1.02, { L: { to: [-10, -240] }, R: { to: [40, -395], up: 1 }, look: .85, lookY: -.3, tilt: -.1 + sw(t, .25, .03), mouth: 'soft', brows: 'up' }, t));
    }
  },
  { // 3 — "Ek din Ram aayenge": she dreams of Ram
    t0: 4.0, t1: 5.42, xf: .3, draw(x, lt, t, d) {
      const c = camAt(lt, d, [560, 1240, 1.15], [575, 1215, 1.24]);
      const pop = clamp((t - WT(10) + .15) / .35);
      frame(x, t, 'day', 'path', c, {}, x => {
        put(x, 'shabari', 330, 1640, 1.18, { ...clasp, look: .75, lookY: -.7, tilt: .08, eyes: pop > .5 ? 'dot' : 'dot', mouth: pop > .5 ? 'smile' : 'soft', brows: 'up' }, t);
        // dotted trail + bubble
        for (let i = 0; i < 3; i++) { const pp = clamp(pop * 3 - i * .5); if (pp > 0) { circle(x, 470 + i * 50, 1110 - i * 70, (12 + i * 7) * easeBack(pp)); x.fillStyle = '#fffaf0'; x.fill(); outline(x, 7) } }
        const BX = 735, BY = 860, BR = 190;
        thoughtBubble(x, BX, BY, BR, pop);
        if (pop > .2) {
          x.save(); x.beginPath(); x.ellipse(BX, BY, BR * .98 * easeBack(pop), BR * .8 * easeBack(pop), 0, 0, TAU); x.clip();
          const g = x.createRadialGradient(BX, BY, 0, BX, BY, BR); g.addColorStop(0, '#fff3c4'); g.addColorStop(1, '#ffe1a0'); x.fillStyle = g; x.fillRect(BX - BR, BY - BR, BR * 2, BR * 2);
          put(x, 'ram', BX, BY + 365 * .8 + 30, .8, { mouth: 'smile', eyes: 'soft', L: [10, 0], R: [140, 30] }, t);
          x.restore();
          sparkles(x, t, BX, BY - 40, 200, 8, 4, pop);
        }
      });
    }
  },
  { // 4 — every morning she sweeps the path
    t0: 5.42, t1: 7.2, draw(x, lt, t, d) {
      const c = camAt(lt, d, [600, 1320, 1.45], [540, 1330, 1.52]);
      const s = sw(t, .9, 1);
      frame(x, t, 'day', 'path', c, {}, x => {
        put(x, 'shabari', 500, 1540, 1.1, { L: { to: [30 + s * 30, -235] }, R: { to: [75 + s * 45, -155] }, broom: ['L', 'R'], look: .5, lookY: .8, tilt: .1 + s * .04, mouth: 'smile', eyes: 'dot', walk: t * 3 }, t);
        leaves(x, t, 5.2, 500 + 230 + s * 60, 1540, 12, 2); leaves(x, t, 6.0, 500 + 230 + s * 60, 1540, 10, 6);
      });
    }
  },
  { // 5 — wide: the thorny ber tree, she reaches up
    t0: 7.2, t1: 8.3, draw(x, lt, t, d) {
      const c = camAt(lt, d, [600, 1200, 1.15], [590, 1180, 1.25]);
      const rp = .5 + .5 * Math.sin(t * 5);
      frame(x, t, 'day', 'ber', c, {}, x => put(x, 'shabari', 560, 1560, 1.08, { R: { to: [40, -190] }, basket: { at: 'R', s: .8 }, L: { to: [-125 - rp * 10, -385 - rp * 12], up: 1 }, look: -.6, lookY: -.9, tilt: -.12, mouth: 'smile' }, t));
    }
  },
  { // 6 — close: pluck, drop into basket
    t0: 8.3, t1: 9.42, draw(x, lt, t, d) {
      const c = camAt(lt, d, [530, 1150, 2.0], [530, 1140, 2.1]);
      const cyc = (lt % 1.05) / 1.05, up = cyc < .35 ? 1 : cyc < .75 ? 1 - ease((cyc - .35) / .4) : ease((cyc - .75) / .25);
      const hold = cyc > .3 && cyc < .76;
      frame(x, t, 'day', 'ber', c, { dof: 2, noFg: 1 }, x => put(x, 'shabari', 560, 1560, 1.08, { R: { to: [40, -190] }, basket: { at: 'R', s: .8 }, L: { to: [lerp(25, -125, up), lerp(-235, -390, up)], up: 1 }, berryL: hold, look: lerp(.3, -.6, up), lookY: lerp(.7, -.9, up), tilt: lerp(.05, -.12, up), mouth: 'smile' }, t));
    }
  },
  { // 7 — but first she tastes each one
    t0: 9.42, t1: 11.54, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1235, 3.1], [540, 1228, 3.25]);
      const toMouth = ramp(t, WT(27) - .25, WT(27) + .1), chew = t > WT(28) - .1;
      frame(x, t, 'day', 'path', c, { dof: 7, noFg: 1 }, x => put(x, 'shabari', 540, 1540, 1, { L: { to: [-50, -185] }, basket: { at: 'L', s: .78 }, R: { to: [lerp(70, 34, toMouth), lerp(-245, -318, toMouth)] }, berryR: toMouth < .97 || !chew ? 1 : 0, look: lerp(.45, 0, toMouth), lookY: lerp(.3, 0, toMouth), tilt: lerp(.12, 0, toMouth), mouth: chew ? 'chew' : toMouth > .6 ? 'o' : 'soft', brows: 'up', eyes: chew ? 'soft' : 'dot' }, t));
    }
  },
  { // 8 — sour! pucker, toss it away
    t0: 11.54, t1: 12.82, draw(x, lt, t, d) {
      const shake = (1 - ramp(lt, 0, .5)) * 8;
      const c = camAt(lt, d, [540, 1228, 3.3], [540, 1224, 3.4]); c.x += sw(t, 13, shake); c.y += sw(t, 11, shake * .6);
      const tt = WT(30) - .1, throwP = ramp(t, tt, tt + .2);
      frame(x, t, 'day', 'path', c, { dof: 7, noFg: 1 }, x => {
        const h = put(x, 'shabari', 540, 1540, 1, { L: { to: [-50, -185] }, basket: { at: 'L', s: .78 }, R: { to: [lerp(40, 125, throwP), lerp(-285, -400, throwP)], up: 1 }, berryR: t < tt + .12 ? 'sour' : 0, eyes: 'squint', mouth: 'pucker', brows: 'worry', tilt: sw(t, 4, .07) }, t);
        sourLines(x, 540, 1540 - 385, 85, t, ramp(lt, 0, .2));
        if (t > tt + .12 && t < tt + .9) { const ft = t - tt - .12, bx = h.R[0] + ft * 70, by = h.R[1] - 14 - ft * 330 + ft * ft * 120, rr = 13 * Math.max(.25, 1 - ft * 1.1); for (let k = 4; k > 0; k--) { circle(x, bx - k * 5, by + k * 14, rr * (1 - k * .15)); x.fillStyle = `rgba(255,255,255,${.35 - k * .07})`; x.fill() } x.save(); x.translate(bx, by); x.rotate(ft * 12); berry(x, 0, 0, rr, true); x.restore() }
      });
    }
  },
  { // 9 — sweet! keeps it for Ram
    t0: 12.82, t1: 15.22, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1232, 3.25], [540, 1240, 3.05]);
      const place = ramp(t, WT(36) - .3, WT(36) + .2);
      frame(x, t, 'day', 'path', c, { dof: 7, noFg: 1 }, x => {
        put(x, 'shabari', 540, 1540, 1, { L: { to: [-50, -185] }, basket: { at: 'L', s: .78 }, R: { to: [lerp(60, -20, place), lerp(-330, -235, place)], up: place < .5 ? 1 : 0 }, berryR: place < .95, eyes: 'happy', mouth: lt < .9 ? 'grin' : 'smile', tilt: sw(t, .7, .07), look: lerp(.5, -.2, place), bob: sw(t, 1.6, 6) }, t);
        for (let i = 0; i < 4; i++) { const p = ((lt + i * .5) % 2) / 2; heart(x, 420 + i * 80, 1100 - p * 200, .9 + i * .1, Math.sin(p * Math.PI)) }
        sparkles(x, t, 540, 1150, 220, 10, 9);
      });
    }
  },
  { // 10 — one day, Ram and Lakshman truly come
    t0: 15.22, t1: 16.3, xf: .3, draw(x, lt, t, d) {
      const c = camAt(lt, d, [640, 1230, 1.32], [630, 1270, 1.45]);
      const p = lt / d;
      frame(x, t, 'day', 'path', c, { bokeh: 1.4 }, x => {
        const g = x.createRadialGradient(640, 1180, 0, 640, 1180, 420); g.addColorStop(0, 'rgba(255,240,170,.75)'); g.addColorStop(1, 'rgba(255,220,120,0)'); x.fillStyle = g; x.fillRect(200, 700, 900, 900);
        put(x, 'lakshman', lerp(735, 700, p), lerp(1330, 1390, p), lerp(.6, .68, p), { walk: t * 7, mouth: 'smile', look: -.2, L: [14 + sw(t, 1.1, 10), -10], R: [14 - sw(t, 1.1, 10), -10] }, t);
        put(x, 'ram', lerp(585, 560, p), lerp(1350, 1430, p), lerp(.64, .74, p), { walk: t * 7 + 1, mouth: 'smile', eyes: 'soft', L: [14 - sw(t, 1.1, 10), -10], R: [14 + sw(t, 1.1, 10), -10] }, t);
        sparkles(x, t, 620, 1100, 260, 12, 12);
      });
    }
  },
  { // 11 — Shabari overjoyed, arms up
    t0: 16.3, t1: 17.18, draw(x, lt, t, d) {
      const c = camAt(lt, d, [690, 1250, 1.38], [690, 1240, 1.3], easeOut);
      const j = -Math.abs(Math.sin(lt * 7)) * 34;
      frame(x, t, 'day', 'hut', c, {}, x => {
        put(x, 'lakshman', 985, 1490, 1, { mouth: 'smile', look: -.6 }, t);
        put(x, 'ram', 815, 1515, 1, { mouth: 'smile', eyes: 'soft', look: -.6, R: { to: [80, -330], up: 1 } }, t);
        put(x, 'shabari', 480, 1530, 1.1, { L: [138 + sw(t, 3, 8), 22], R: [138 - sw(t, 3, 8), 22], eyes: 'happy', mouth: 'grin', jump: j, tilt: sw(t, 2, .06), tear: 1 }, t);
        burst(x, lt / .8, 480, 1530 - 420 * 1.1, 12, 330, 5);
        sparkles(x, t, 480, 1050, 260, 10, 15);
      });
    }
  },
  { // 12 — she offers the tasted ber
    t0: 17.18, t1: 20.16, draw(x, lt, t, d) {
      const c = camAt(lt, d, [620, 1270, 1.32], [640, 1262, 1.42]);
      const fw = ramp(t, WT(50) - .2, WT(50) + .3);
      frame(x, t, 'day', 'hut', c, {}, x => {
        put(x, 'lakshman', 905, 1480, .98, { mouth: 'soft', look: -.6, L: [10, -6], R: [10, -6] }, t);
        put(x, 'ram', 740, 1525, 1.04, { mouth: 'smile', eyes: lt > 1.5 ? 'soft' : 'dot', look: -.75, tilt: -.06 }, t);
        put(x, 'shabari', 420, 1530, 1.04, { L: { to: [lerp(20, 45, fw), lerp(-200, -222, fw)] }, R: { to: [lerp(110, 140, fw), lerp(-205, -228, fw)] }, basket: { at: 'both', s: .82 }, eyes: 'happy', mouth: 'smile', look: .6, tilt: .08 + fw * .08 }, t);
      });
    }
  },
  { // 13 — Lakshman is shocked
    t0: 20.16, t1: 21.92, draw(x, lt, t, d) {
      const pz = 1 - easeOut(lt / .35);
      const c = camAt(lt, d, [540, 1255, 2.85], [540, 1248, 3.0]); c.z += pz * .3; c.x += sw(t, 12, 5 * (1 - ramp(lt, 0, .6)));
      frame(x, t, 'day', 'hut', c, { dof: 8, noFg: 1 }, x => {
        put(x, 'lakshman', 540, 1545, 1, { eyes: 'wide', mouth: 'O', brows: 'up', L: [120, 50], R: [120, 50], tilt: -.05, bob: 0 }, t);
        exclaim(x, 650, 1060, .65, ramp(t, WT(54) - .25, WT(54)));
      });
    }
  },
  { // 14 — but Ram smiles
    t0: 21.92, t1: 23.9, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1250, 2.8], [540, 1243, 2.95]);
      const smile = t > WT(59) - .05;
      frame(x, t, 'day', 'hut', c, { dof: 8, noFg: 1 }, x => {
        if (smile) { const g = x.createRadialGradient(540, 1175, 0, 540, 1175, 300); g.addColorStop(0, `rgba(255,236,160,${.6 * ramp(t, WT(59) - .05, WT(59) + .4)})`); g.addColorStop(1, 'rgba(255,220,120,0)'); x.fillStyle = g; x.fillRect(200, 850, 680, 650) }
        put(x, 'ram', 540, 1545, 1, { R: { to: [70, -230] }, berryR: 1, L: [10, -6], look: smile ? 0 : .35, lookY: smile ? 0 : .5, eyes: smile ? 'happy' : 'dot', mouth: smile ? 'grin' : 'soft', tilt: smile ? -.08 : .04 }, t);
        if (smile) sparkles(x, t, 540, 1150, 230, 12, 21);
      });
    }
  },
  { // 15 — and eats every one
    t0: 23.9, t1: 25.7, draw(x, lt, t, d) {
      const c = camAt(lt, d, [545, 1275, 1.72], [545, 1270, 1.84]);
      const cyc = (lt % .9) / .9, toM = cyc < .25 ? ease(cyc / .25) : cyc < .7 ? 1 : 1 - ease((cyc - .7) / .3);
      frame(x, t, 'day', 'hut', c, {}, x => {
        put(x, 'shabari', 365, 1535, 1.02, { L: { to: [40, -195] }, R: { to: [110, -200] }, basket: { at: 'both', s: .8 }, eyes: 'happy', mouth: 'smile', tear: 1, look: .5 }, t);
        put(x, 'ram', 700, 1530, 1.04, { R: { to: [lerp(-30, 36, toM), lerp(-215, -318, toM)] }, berryR: toM < .9, L: [10, -6], eyes: 'happy', mouth: toM > .9 ? 'chew' : 'smile', tilt: -.05 }, t);
        for (let i = 0; i < 3; i++) { const p = ((lt + i * .6) % 1.8) / 1.8; heart(x, 520 + i * 90, 1080 - p * 160, .8, Math.sin(p * Math.PI)) }
        sparkles(x, t, 560, 1100, 300, 10, 31);
      });
    }
  },
  { // 16 — moral at dusk: God sees the feeling, not the taste
    t0: 25.7, t1: 29.6, xf: .5, draw(x, lt, t, d) {
      const c = camAt(lt, d, [605, 1250, 1.72], [560, 1160, 1.12]);
      frame(x, t, 'dusk', 'hut', c, { bokeh: 1.3, motes: 1 }, x => {
        const [Lp, Rp] = pathEdges();
        for (let i = 0; i < 10; i++) { const u = .12 + i * .085, idx = u * (Lp.length - 1), k = idx | 0, f = idx - k; const P0 = Lp[k], P1 = Lp[Math.min(k + 1, Lp.length - 1)], Q0 = Rp[k], Q1 = Rp[Math.min(k + 1, Rp.length - 1)];
          const sY = lerp(P0[1], P1[1], f), sc = .45 + (sY - 1080) / 1400;
          diya(x, t, lerp(P0[0], P1[0], f) - 20, sY, sc, i); diya(x, t, lerp(Q0[0], Q1[0], f) + 20, lerp(Q0[1], Q1[1], f), sc, i + 5) }
        diya(x, t, 160, 1265, .7, 2); diya(x, t, 440, 1265, .7, 3);
        put(x, 'shabari', 390, 1455, .82, { ...namaste, eyes: 'happy', mouth: 'smile', look: .4 }, t);
        put(x, 'lakshman', 820, 1435, .8, { ...namaste, eyes: 'soft', mouth: 'smile', look: -.3 }, t);
        put(x, 'ram', 615, 1460, .84, { R: { to: [128, -300], up: 1 }, L: [10, -6], eyes: 'soft', mouth: 'smile' }, t);
        sparkles(x, t, 600, 950, 420, 18, 41);
      });
    }
  },
];
const CHUNKS = captionChunks([
  [0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12, 13], [14, 15], [16, 16], [17, 18], [19, 20], [21, 22],
  [23, 24], [25, 26], [27, 28], [29, 29], [30, 31], [32, 32], [33, 35], [36, 37], [38, 40], [41, 42], [43, 45],
  [46, 47], [48, 49], [50, 52], [53, 53], [54, 55], [56, 58], [59, 59], [60, 61], [62, 63], [64, 65], [66, 67], [68, 68], [69, 70],
]);
const KEY = new Set([0, 6, 10, 20, 25, 29, 32, 33, 43, 46, 48, 53, 54, 57, 59, 65, 68]);
