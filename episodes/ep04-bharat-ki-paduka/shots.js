// ep04 — Bharat ki Paaduka. Each draw() paints the whole frame: lt = seconds since t0, t = global seconds, d = shot length. WT(i) = start (s) of token i.
const SHOTS = [
  { // 1 — wide: Ram, Sita, Lakshman walk into the golden forest path on "Ram" (0)     0 "Ram" … 7 "gaye."
    t0: 0, t1: WT(8), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1200, 1.0], [555, 1185, 1.07]);
      frame(x, t, 'day', 'path', c, { bokeh: 1, motes: 1 }, x => {
        const dx = ramp(lt, 0, d) * 62;
        put(x, 'sita', 300 + dx, 1525, .85, { ...clasp, walk: t * 6.5, look: .4, eyes: 'soft', mouth: 'soft' }, t);
        put(x, 'ram', 525 + dx, 1535, .9, { L: [16, -6], R: [16, -6], walk: t * 6.5, look: .4, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'lakshman', 745 + dx, 1525, .87, { L: [16, -6], R: [16, -6], walk: t * 6.5, look: .4, mouth: 'soft' }, t);
      });
    }
  },
  { // 2 — medium: young Bharat hurries through the forest to reach Ram on "Chhote" (8)     8 "Chhote" … 14 "pahunche."
    t0: WT(8), t1: WT(15), xf: .35, draw(x, lt, t, d) {
      const c = camAt(lt, d, [490, 1250, 1.24], [520, 1235, 1.32]);
      frame(x, t, 'day', 'path', c, { motes: 1 }, x => {
        const p = easeOut(ramp(lt, 0, d * .85));
        put(x, 'bharat', lerp(230, 425, p), 1515, .92, { walk: p < .98 ? t * 7.8 : null, R: { to: [90, -245] }, L: [14, -10], look: .7, brows: 'worry', mouth: 'o', tilt: .05 }, t);
        put(x, 'ram', 725, 1500, .86, { ...clasp, flip: 1, look: -.7, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'lakshman', 880, 1495, .82, { flip: 1, look: -.7, mouth: 'soft' }, t);
      });
    }
  },
  { // 3 — close: Bharat pleads in tears on "Bharat rokar" (15)     15 "Bharat" … 18 "bhaiya"
    t0: WT(15), t1: WT(19), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.35], [540, 1170, 2.52]);
      frame(x, t, 'day', 'path', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'bharat', 540, 1525, 1.0, { ...namaste, eyes: 'lid', brows: 'worry', mouth: 'o', tear: 1, look: .4, tilt: sw(t, .4, .03) - .04 }, t);
      });
    }
  },
  { // 4 — medium-wide: Bharat pleads toward Ram while Ram listens calmly on "Ayodhya" (19)     19 "Ayodhya" … 23 "hai."
    t0: WT(19), t1: WT(24), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1260, 1.32], [555, 1250, 1.4]);
      frame(x, t, 'day', 'path', c, {}, x => {
        put(x, 'bharat', 390, 1525, .95, { L: [48, 22], R: [74, 18], brows: 'worry', tear: 1, look: .7, mouth: 'o', tilt: .04 }, t);
        put(x, 'ram', 710, 1530, .95, { ...clasp, flip: 1, eyes: 'soft', mouth: 'soft', look: -.7 }, t);
      });
    }
  },
  { // 5 — close: calm Ram upholds father's promise with gentle hand on "Par Ram" (24)     24 "Par" … 32 "rakha."
    t0: WT(24), t1: WT(33), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.2], [540, 1170, 2.38]);
      frame(x, t, 'day', 'path', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'ram', 540, 1525, 1.0, { L: [50, 42], R: [14, -6], eyes: 'soft', mouth: 'smile', look: -.4, tilt: -.03 }, t);
        sparkles(x, t, 540, 1080, 160, 8, 2, .8);
      });
    }
  },
  { // 6 — medium: Ram affectionately consoles Bharat on "Unhone pyaar" (33)     33 "Unhone" … 36 "samjhaya,"
    t0: WT(33), t1: WT(37), draw(x, lt, t, d) {
      const c = camAt(lt, d, [550, 1250, 1.38], [525, 1240, 1.46]);
      frame(x, t, 'day', 'path', c, {}, x => {
        put(x, 'bharat', 390, 1525, .95, { ...clasp, look: .7, brows: t > WT(34) ? 'calm' : 'worry', mouth: 'soft' }, t);
        put(x, 'ram', 685, 1530, .95, { flip: 1, R: [74, 18], L: [16, -6], eyes: 'soft', mouth: 'smile', look: -.7 }, t);
      });
    }
  },
  { // 7 — close: Bharat accepts Ram's command with devotion on "tumhein" (37)     37 "tumhein" … 41 "hoga."
    t0: WT(37), t1: WT(42), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.38], [540, 1170, 2.55]);
      frame(x, t, 'day', 'path', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'bharat', 540, 1525, 1.0, { ...clasp, look: .6, eyes: 'soft', brows: 'up', mouth: 'o', tilt: easeOut(ramp(lt, .15, .9)) * .05 }, t);
        exclaim(x, 650, 1085, .8, ramp(lt, .25, .75));
      });
    }
  },
  { // 8 — wide-medium: Bharat kneels humbly in namaste asking for Ram's padukas on "Tab" (42)     42 "Tab" … 49 "maangi."
    t0: WT(42), t1: WT(50), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1280, 1.18], [550, 1270, 1.28]);
      frame(x, t, 'day', 'path', c, {}, x => {
        put(x, 'bharat', 395, 1535, .95, { sit: 1, L: { to: [-6, -145] }, R: { to: [6, -145] }, tilt: .08, eyes: 'soft', mouth: 'soft', look: .6, lookY: -.4 }, t);
        put(x, 'ram', 720, 1530, .95, { flip: 1, ...clasp, look: -.7, lookY: .4, eyes: 'soft', mouth: 'smile' }, t);
        sparkles(x, t, 640, 1460, 70, 6, 3, clamp(ramp(t, WT(47), WT(49))));
      });
    }
  },
  { // 9 — medium-close: Ram lovingly hands his glowing padukas to Bharat on "Ram ne sneh" (50)     50 "Ram" … 57 "deen."
    t0: WT(50), t1: WT(58), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1270, 1.5], [540, 1255, 1.65]);
      frame(x, t, 'day', 'path', c, {}, x => {
        const g = clamp(ramp(lt, .2, 1.5));
        put(x, 'bharat', 385, 1530, .94, { L: { to: [72, -238] }, R: { to: [96, -240] }, eyes: 'happy', mouth: 'smile', look: .7, tilt: .05 }, t);
        put(x, 'ram', 685, 1530, .96, { flip: 1, L: { to: [88, -242] }, R: { to: [110, -238] }, paduka: { at: 'both', s: .96, glow: g }, eyes: 'soft', mouth: 'smile', look: -.7 }, t);
        sparkles(x, t, 540, 1300, 110, 10, 4, g);
        heart(x, 540, 1140, .85, clamp(ramp(lt, 1.4, 2.2)));
      });
    }
  },
  { // 10 — medium: returning to Ayodhya, Bharat places the padukas on the throne on "paadukaayein" (64)     58 "Ayodhya" … 65 "rakheen."
    t0: WT(58), t1: WT(66), xf: .35, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1250, 1.18], [555, 1235, 1.28]);
      frame(x, t, 'day', 'palace', c, { motes: 1 }, x => {
        const placed = t >= WT(63), g = clamp(ramp(t, WT(63), WT(65)));
        throne(x, 680, 1510, 1.05, { padukas: placed ? { glow: g } : 0 });
        const bx = lerp(300, 445, easeOut(ramp(t, WT(58), WT(63))));
        put(x, 'bharat', bx, 1525, .94, placed
          ? { ...namaste, eyes: 'soft', mouth: 'smile', look: .6, tilt: .06 }
          : { walk: t * 6.5, L: { to: [68, -235] }, R: { to: [90, -235] }, paduka: { at: 'both', s: .92, glow: .7 }, look: .6, mouth: 'soft' }, t);
        if (placed) sparkles(x, t, 680, 1370, 110, 10, 5, g);
      });
    }
  },
  { // 11 — close/medium: Bharat rules 14 years humbly seated as a servant before the padukas on "sevak" (69)     66 "Khud" … 72 "chalaya."
    t0: WT(66), t1: WT(73), draw(x, lt, t, d) {
      const c = camAt(lt, d, [520, 1290, 1.55], [535, 1275, 1.72]);
      frame(x, t, 'day', 'palace', c, { dof: 4, noFg: 1 }, x => {
        throne(x, 695, 1515, 1.05, { padukas: { glow: .92 } });
        put(x, 'bharat', 365, 1545, .95, { sit: 1, L: { to: [-6, -145] }, R: { to: [6, -145] }, eyes: 'soft', mouth: 'soft', look: .5, tilt: sw(t, .3, .03) + .04 }, t);
        sparkles(x, t, 695, 1375, 95, 8, 6, .8);
      });
    }
  },
  { // 12 — dusk finale pull-back: glowing palace courtyard at night — brotherly love above the throne on "Bhai ka prem" (73)     73 "Bhai" … 80 "hai."
    t0: WT(73), t1: EPISODE.duration, xf: .45, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1245, 1.15], [540, 1190, .88]);
      frame(x, t, 'dusk', 'palace', c, { bokeh: 1.2, motes: 1 }, x => {
        for (const [dx, dy, s, ph] of [[290, 1560, .9, 0], [790, 1560, .9, 1], [340, 1410, .72, 2], [740, 1410, .72, 3], [240, 1710, 1.05, 4], [840, 1710, 1.05, 5]]) diya(x, t, dx, dy, s, ph);
        throne(x, 580, 1500, 1.02, { padukas: { glow: 1 } });
        put(x, 'bharat', 345, 1525, .94, { ...namaste, eyes: 'soft', mouth: 'smile', look: .6, tilt: sw(t, .3, .03) + .04 }, t);
        sparkles(x, t, 580, 1365, 140, 14, 7, 1);
      });
    }
  }
];

const CHUNKS = captionChunks([
  [0, 1], [2, 4], [5, 7],
  [8, 10], [11, 12], [13, 14],
  [15, 17], [18, 20], [21, 23],
  [24, 26], [27, 29], [30, 32],
  [33, 34], [35, 36], [37, 39], [40, 41],
  [42, 44], [45, 47], [48, 49],
  [50, 52], [53, 55], [56, 57],
  [58, 60], [61, 63], [64, 65],
  [66, 68], [69, 70], [71, 72],
  [73, 75], [76, 78], [79, 80]
]);
const KEY = new Set([0, 4, 10, 16, 21, 29, 34, 40, 48, 52, 55, 62, 69, 75, 78]);
