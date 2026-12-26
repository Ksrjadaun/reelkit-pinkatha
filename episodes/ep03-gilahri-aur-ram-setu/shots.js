// ep03 — गिलहरी और राम सेतु (Gilahri aur Ram Setu). Compose kit calls only; timeline tied to WT(i) in story.md.
const SHOTS = [
  { // 1 — wide: ocean shore with Ram Setu causeway rising & vanar carrying boulder   0 "Kehte" … 8 "tha."
    t0: 0, t1: WT(9), draw(x, lt, t, d) {
      const c = camAt(lt, d, [520, 1265, 1.15], [550, 1275, 1.25]);
      frame(x, t, 'day', 'setu', c, {}, x => {
        put(x, 'ram', 295, 1515, .98, { ...clasp, eyes: 'soft', mouth: 'smile', look: .65 }, t);
        put(x, 'vanar', 500, 1500, .94, { walk: t * 4, L: [152, 12], R: [152, 12], boulder: { s: .92 }, look: .5 }, t);
        sparkles(x, t, 760, 1220, 220, 10, 8);
      });
    }
  },
  { // 2 — medium: big vanar lifts heavy stone toward the ocean waves on "daalte" (16)  9 "Bade" … 17 "the."
    t0: WT(9), t1: WT(18), draw(x, lt, t, d) {
      const c = camAt(lt, d, [510, 1245, 1.54], [555, 1255, 1.64]);
      const toss = ramp(t, WT(15) - .15, WT(17));
      frame(x, t, 'day', 'setu', c, { noFg: 1 }, x => {
        put(x, 'vanar', 465, 1525, .98, {
          walk: t * 5, L: [lerp(152, 115, toss), 14], R: [lerp(152, 115, toss), 14],
          boulder: toss < .8 ? { s: .96 } : null, look: .65,
        }, t);
        if (toss >= .5) setuBoulder(x, lerp(520, 690, toss), lerp(1180, 1530, toss), .96);
        if (toss >= .8) sparkles(x, t, 690, 1500, 80, 8, 15);
      });
    }
  },
  { // 3 — medium-close: tiny squirrel rolls joyfully in beach sand (`gilahri`)          18 "Wahin" … 26 "thi."
    t0: WT(18), t1: WT(27), draw(x, lt, t, d) {
      const c = camAt(lt, d, [395, 1435, 2.05], [395, 1425, 2.18]);
      frame(x, t, 'day', 'setu', c, { dof: 4, noFg: 1 }, x => {
        gilahri(x, 395, 1520, 1.08, { eyes: 'happy', tilt: sw(t, 2.2, .18), jump: -Math.abs(Math.sin(t * 6)) * 12 }, t);
        sandDust(x, t, 395, 1505, 12, 11);
      });
    }
  },
  { // 4 — wide: squirrel runs onto stones shaking sand between big boulders            27 "Phir" … 35 "thi."
    t0: WT(27), t1: WT(36), draw(x, lt, t, d) {
      const c = camAt(lt, d, [475, 1265, 1.36], [515, 1272, 1.46]);
      const p = lt / d, gx = lerp(375, 545, p);
      frame(x, t, 'day', 'setu', c, {}, x => {
        put(x, 'ram', 250, 1505, .94, { ...clasp, eyes: 'soft', mouth: 'smile', look: .75 }, t);
        setuBoulder(x, 650, 1520, 1.18);
        gilahri(x, gx, 1525, 1.05, { armsUp: 1, eyes: 'happy', jump: -Math.abs(Math.sin(t * 8)) * 14 }, t);
        sandDust(x, t, gx + 20, 1515, 10, 17);
      });
    }
  },
  { // 5 — medium-close: big vanar laughs playfully looking down on "hanskar" (38)      36 "Ek" … 44 "ho."
    t0: WT(36), t1: WT(45), draw(x, lt, t, d) {
      const c = camAt(lt, d, [520, 1235, 1.9], [520, 1228, 2.04]);
      const laugh = t > WT(38) - .1;
      frame(x, t, 'day', 'setu', c, { dof: 6, noFg: 1 }, x => {
        put(x, 'vanar', 520, 1535, 1.0, {
          eyes: laugh ? 'happy' : 'dot', mouth: laugh ? 'grin' : 'smile',
          brows: 'up', lookY: .6, tilt: laugh ? sw(t, 2.6, .06) : 0, L: [14, -8], R: [45, 25],
        }, t);
      });
    }
  },
  { // 6 — wide-medium: vanar points to huge boulder beside tiny squirrel              45 "Is" … 53 "banega."
    t0: WT(45), t1: WT(54), draw(x, lt, t, d) {
      const c = camAt(lt, d, [520, 1255, 1.4], [540, 1250, 1.5]);
      frame(x, t, 'day', 'setu', c, { noFg: 1 }, x => {
        setuBoulder(x, 765, 1525, 1.32);
        put(x, 'vanar', 575, 1520, .98, { flip: 1, R: { to: [-95, -245] }, brows: 'up', mouth: 'o', look: -.5, lookY: .4 }, t);
        gilahri(x, 385, 1525, 1.02, { look: .6, tilt: -.04 }, t);
      });
    }
  },
  { // 7 — close: tiny squirrel answers earnestly on "bharegi" (62)                     54 "Gilahri" … 62 "bharegi."
    t0: WT(54), t1: WT(63), draw(x, lt, t, d) {
      const c = camAt(lt, d, [430, 1435, 2.15], [430, 1425, 2.28]);
      frame(x, t, 'day', 'setu', c, { dof: 6, noFg: 1 }, x => {
        gilahri(x, 430, 1525, 1.15, { armsUp: 1, eyes: 'dot', look: .4, tilt: sw(t, .8, .04) }, t);
        sparkles(x, t, 430, 1380, 120, 8, 29);
      });
    }
  },
  { // 8 — medium: Ram hears & gently lifts squirrel onto His palm on "hatheli" (69)    63 "Yah" … 71 "uthaya."
    t0: WT(63), t1: WT(72), xf: .3, draw(x, lt, t, d) {
      const c = camAt(lt, d, [500, 1245, 1.62], [515, 1238, 1.72]);
      const lift = ramp(t, WT(69) - .2, WT(71) + .1);
      frame(x, t, 'day', 'setu', c, { dof: 4, noFg: 1 }, x => {
        put(x, 'ram', 445, 1525, 1.0, {
          L: [10, -6], R: { to: [lerp(60, 112, lift), lerp(-215, -265, lift)] },
          eyes: 'soft', mouth: 'smile', look: .65, lookY: -.1,
        }, t);
        gilahri(x, lerp(610, 565, lift), lerp(1525, 1295, lift), .85, { flip: 1, eyes: 'happy' }, t);
        if (lift > .5) sparkles(x, t, 565, 1250, 110, 10, 33, lift);
      });
    }
  },
  { // 9 — close-up: Ram lovingly strokes 3 fingers -> 3 golden stripes appear!         72 "Pyaar" … 80 "pherin."
    t0: WT(72), t1: WT(81), draw(x, lt, t, d) {
      const c = camAt(lt, d, [510, 1272, 2.38], [510, 1262, 2.50]);
      const stroke = ramp(t, WT(77), WT(80));
      frame(x, t, 'day', 'setu', c, { dof: 7, noFg: 1 }, x => {
        put(x, 'ram', 460, 1535, 1.0, {
          eyes: 'happy', mouth: 'smile',
          R: { to: [102, -265] },
          L: { to: [lerp(-20, 80, stroke), lerp(-240, -292, stroke)], up: 1 },
          tilt: -.04,
        }, t);
        gilahri(x, 568, 1298, .88, { flip: 1, eyes: 'happy', stripes: stroke }, t);
        sparkles(x, t, 568, 1240, 140, 12, 41);
        for (let i = 0; i < 3; i++) { const p = ((lt + i * .45) % 1.8) / 1.8; heart(x, 450 + i * 95, 1090 - p * 110, .85, Math.sin(p * Math.PI)) }
      });
    }
  },
  { // 10 — dusk finale pull-back: diyas along shore, Ram holds blessed squirrel        81 "Kaam" … 88 "hai."
    t0: WT(81), t1: EPISODE.duration, xf: .5, draw(x, lt, t, d) {
      const c = camAt(lt, d, [525, 1255, 1.54], [520, 1170, 1.12]);
      frame(x, t, 'dusk', 'setu', c, { bokeh: 1.3, motes: 1 }, x => {
        for (let i = 0; i < 6; i++) diya(x, t, 545 - i * 16, 1580 - i * 72, .5 + i * .06, i);
        put(x, 'vanar', 295, 1480, .84, { ...namaste, eyes: 'soft', mouth: 'smile', look: .5 }, t);
        put(x, 'ram', 460, 1495, .88, { R: { to: [115, -280] }, L: { to: [-12, -235] }, eyes: 'soft', mouth: 'smile' }, t);
        gilahri(x, 565, 1280, .74, { flip: 1, eyes: 'happy', stripes: 1 }, t);
        put(x, 'vanar', 680, 1485, .82, { flip: 1, ...namaste, eyes: 'soft', mouth: 'smile', look: .5 }, t);
        sparkles(x, t, 500, 980, 380, 18, 47);
      });
    }
  },
];

const CHUNKS = captionChunks([
  [0, 1], [2, 3], [4, 5], [6, 8],
  [9, 10], [11, 13], [14, 15], [16, 17],
  [18, 20], [21, 22], [23, 24], [25, 26],
  [27, 29], [30, 32], [33, 35],
  [36, 37], [38, 39], [40, 41], [42, 44],
  [45, 47], [48, 50], [51, 53],
  [54, 55], [56, 58], [59, 60], [61, 62],
  [63, 64], [65, 66], [67, 68], [69, 71],
  [72, 74], [75, 76], [77, 78], [79, 80],
  [81, 83], [84, 85], [86, 88],
]);
const KEY = new Set([0, 4, 5, 10, 12, 21, 22, 33, 38, 46, 51, 54, 62, 66, 69, 72, 78, 81, 85, 86]);
