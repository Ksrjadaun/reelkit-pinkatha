// ep06 — Hanumanji aur Sanjeevani Parvat. Each draw() paints the whole frame: lt = seconds since t0, t = global seconds, d = shot length. WT(i) = start (s) of token i.
const SHOTS = [
  { // 1 — wide: night battle burst, Lakshman struck unconscious in Lanka on "Lanka" (0)     0 "Lanka" … 6 "ke"
    t0: 0, t1: WT(7), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1210, .98], [540, 1215, 1.06]);
      frame(x, t, 'dusk', 'path', c, { bokeh: .9, motes: 1 }, x => {
        put(x, 'ram', lerp(250, 355, ramp(lt, 0, d)), 1495, .9, { walk: t * 6.5, L: [42, 24], R: [42, 24], brows: 'worry', mouth: 'o', look: .6 }, t);
        put(x, 'vanar', 810, 1500, .86, { flip: 1, L: [110, 40], R: [110, 40], eyes: 'wide', mouth: 'O', look: -.6 }, t);
        put(x, 'lakshman', 540, 1685, .86, { lie: 1, eyes: 'soft', mouth: 'o' }, t);
        burst(x, ramp(lt, .1, .9), 520, 1560, 12, 260, 1);
      });
    }
  },
  { // 2 — medium: Ram kneels beside unconscious Lakshman on "baan" (7)     7 "baan" … 12 "gaye."
    t0: WT(7), t1: WT(13), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1255, 1.24], [540, 1265, 1.35]);
      frame(x, t, 'dusk', 'path', c, {}, x => {
        put(x, 'ram', 690, 1495, .92, { flip: 1, sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, brows: 'worry', eyes: 'lid', mouth: 'soft', look: -.7, tilt: .05 }, t);
        put(x, 'lakshman', 515, 1645, .9, { lie: 1, eyes: 'soft', mouth: 'o' }, t);
      });
    }
  },
  { // 3 — close: Shri Ram deeply anguished on "Yah dekhkar" (13)     13 "Yah" … 19 "aur"
    t0: WT(13), t1: WT(20), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.25], [540, 1170, 2.4]);
      frame(x, t, 'dusk', 'path', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'ram', 540, 1525, 1.0, { ...clasp, brows: 'worry', eyes: 'lid', mouth: 'soft', lookY: .4, tilt: -.04 }, t);
      });
    }
  },
  { // 4 — wide: sorrow spreads through the vanar army on "poori vaanar" (20)     20 "poori" … 26 "gaya."
    t0: WT(20), t1: WT(27), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1245, 1.15], [540, 1255, 1.22]);
      frame(x, t, 'dusk', 'path', c, {}, x => {
        put(x, 'vanar', 310, 1540, .9, { sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, tear: 1, brows: 'worry', mouth: 'o', tilt: .08 }, t);
        put(x, 'vanar', 770, 1540, .9, { flip: 1, sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, tear: 1, brows: 'worry', mouth: 'o', tilt: .06 }, t);
      });
    }
  },
  { // 5 — medium: soldiers despair while brave Hanuman stands firm on "Sabhi veer" (27)     27 "Sabhi" … 33 "the,"
    t0: WT(27), t1: WT(34), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1245, 1.38], [560, 1235, 1.48]);
      frame(x, t, 'dusk', 'path', c, {}, x => {
        put(x, 'vanar', 370, 1540, .92, { sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, tear: 1, brows: 'worry', mouth: 'o', look: .5 }, t);
        put(x, 'hanuman', 705, 1530, .95, { flip: 1, L: [18, -6], R: [34, 16], eyes: 'dot', brows: 'calm', mouth: 'soft', look: -.5 }, t);
      });
    }
  },
  { // 6 — close: resolute Hanuman never loses hope on "par Pawanputra" (34)     34 "par" … 39 "chhodi."
    t0: WT(34), t1: WT(40), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.25], [540, 1170, 2.4]);
      frame(x, t, 'dusk', 'path', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'hanuman', 540, 1525, 1.0, { R: [108, 32], L: [18, -6], eyes: 'happy', brows: 'up', mouth: 'smile' }, t);
        sparkles(x, t, 540, 1110, 140, 8, 1, .8);
      });
    }
  },
  { // 7 — medium: Ram & Hanuman look urgently toward sunrise horizon on "Tab Sushen" (40)     40 "Tab" … 47 "se"
    t0: WT(40), t1: WT(48), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1235, 1.32], [555, 1225, 1.42]);
      frame(x, t, 'dusk', 'path', c, {}, x => {
        put(x, 'hanuman', 390, 1525, .94, { ...namaste, look: .7, lookY: -.4, eyes: 'wide', brows: 'up', mouth: 'o' }, t);
        put(x, 'ram', 705, 1530, .94, { flip: 1, R: [68, 22], L: [14, -6], look: .6, lookY: -.3, brows: 'worry', mouth: 'soft' }, t);
        exclaim(x, 515, 1085, .82, ramp(lt, .4, 1.0));
      });
    }
  },
  { // 8 — close: Sanjeevani mission before sunrise on "pahle" (48)     48 "pahle" … 52 "hogi."
    t0: WT(48), t1: WT(53), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.3], [540, 1175, 2.45]);
      frame(x, t, 'dusk', 'path', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'hanuman', 540, 1525, 1.0, { ...namaste, eyes: 'soft', brows: 'calm', mouth: 'smile', tilt: .05 }, t);
        sparkles(x, t, 540, 1120, 150, 10, 2, .9);
      });
    }
  },
  { // 9 — wide-medium: Hanuman blasts upward into the night sky on "Bina der" (53)     53 "Bina" … 59 "maarg"
    t0: WT(53), t1: WT(60), draw(x, lt, t, d) {
      const c = camAt(lt, d, [520, 1180, 1.12], [520, 980, 1.02]);
      frame(x, t, 'dusk', 'path', c, { motes: 1 }, x => {
        const hy = lerp(1475, 1120, easeOut(ramp(lt, .1, d)));
        put(x, 'hanuman', 495, hy, .92, { L: [148, 12], R: [18, -10], eyes: 'happy', mouth: 'grin', tilt: .08 }, t);
        burst(x, ramp(lt, 0, .85), 495, 1465, 14, 300, 2);
      });
    }
  },
  { // 10 — medium: Hanuman flies swiftly across starry Himalayan skies on "se Himalaya" (60)     60 "se" … 65 "chale."
    t0: WT(60), t1: WT(66), xf: .35, draw(x, lt, t, d) {
      const c = camAt(lt, d, [500, 1010, 1.18], [560, 985, 1.25]);
      frame(x, t, 'dusk', 'mountain', c, { motes: 1 }, x => {
        const hx = lerp(240, 620, ramp(lt, 0, d)), hy = 1255 - sw(lt, 1.5, 18);
        put(x, 'hanuman', hx, hy, .88, { L: [135, 16], R: [32, 12], eyes: 'happy', mouth: 'grin', tilt: .12 }, t);
        sparkles(x, t, hx - 90, hy - 210, 120, 8, 3, .85);
      });
    }
  },
  { // 11 — wide: landing on Dronagiri peak ablaze with glowing herbs on "Dronagiri" (66)     66 "Dronagiri" … 72 "ki"
    t0: WT(66), t1: WT(73), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1210, 1.0], [540, 1190, 1.08]);
      frame(x, t, 'dusk', 'mountain', c, {}, x => {
        put(x, 'hanuman', 485, 1515, .9, { L: [45, 22], R: [45, 22], look: .6, eyes: 'wide', brows: 'up', mouth: 'o' }, t);
        sparkles(x, t, 540, 1320, 250, 14, 4, 1);
      });
    }
  },
  { // 12 — close: Hanuman sees many glowing herbs glittering in the dark on "vahaan" (73)     73 "vahaan" … 78 "theen."
    t0: WT(73), t1: WT(79), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.25], [540, 1170, 2.4]);
      frame(x, t, 'dusk', 'mountain', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'hanuman', 540, 1525, 1.0, { L: [24, 10], R: [24, 10], eyes: 'wide', brows: 'up', mouth: 'o', look: sw(t, 2, .7) }, t);
        sparkles(x, t, 540, 1140, 180, 12, 5, 1);
      });
    }
  },
  { // 13 — medium: darkness hides which plant is real Sanjeevani on "Par andhkaar" (79)     79 "Par" … 85 "Sanjeevani"
    t0: WT(79), t1: WT(86), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1245, 1.45], [540, 1235, 1.55]);
      frame(x, t, 'dusk', 'mountain', c, {}, x => {
        put(x, 'hanuman', 540, 1525, .95, { L: { to: [-70, -295], up: 1 }, R: [18, -6], look: sw(t, 1.5, .8), brows: 'worry', mouth: 'o' }, t);
      });
    }
  },
  { // 14 — close: worried brow as Hanuman cannot recognize the single herb on "booti" (86)     86 "booti" … 91 "sake."
    t0: WT(86), t1: WT(92), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.3], [540, 1175, 2.45]);
      frame(x, t, 'dusk', 'mountain', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'hanuman', 540, 1525, 1.0, { ...clasp, brows: 'worry', eyes: 'squint', mouth: 'o', tilt: -.06 }, t);
      });
    }
  },
  { // 15 — medium: night racing past against the moon on "Ek or raat" (92)     92 "Ek" … 100 "or"
    t0: WT(92), t1: WT(101), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1200, 1.35], [540, 1140, 1.25]);
      frame(x, t, 'dusk', 'mountain', c, {}, x => {
        put(x, 'hanuman', 540, 1525, .94, { L: [110, 35], R: [18, -8], lookY: -.6, brows: 'worry', eyes: 'wide', mouth: 'o' }, t);
      });
    }
  },
  { // 16 — wide-medium: urgent glimpse of Lakshman in mortal danger on "Lakshmanji" (101)     101 "Lakshmanji" … 106 "tha."
    t0: WT(101), t1: WT(107), xf: .3, draw(x, lt, t, d) {
      const c = camAt(lt, d, [550, 1260, 1.24], [540, 1255, 1.34]);
      frame(x, t, 'dusk', 'path', c, {}, x => {
        put(x, 'ram', 705, 1495, .92, { flip: 1, sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, brows: 'worry', mouth: 'soft', look: -.7 }, t);
        put(x, 'lakshman', 515, 1645, .88, { lie: 1, eyes: 'soft', mouth: 'o' }, t);
      });
    }
  },
  { // 17 — close: Hanuman prays to Prabhu Shri Ram and gets an idea on "Tab Prabhu" (107)     107 "Tab" … 113 "Hanumanji"
    t0: WT(107), t1: WT(114), xf: .3, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.25], [540, 1170, 2.42]);
      frame(x, t, 'dusk', 'mountain', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'hanuman', 540, 1525, 1.0, { ...namaste, eyes: t > WT(112) ? 'happy' : 'soft', mouth: t > WT(112) ? 'smile' : 'soft' }, t);
        sparkles(x, t, 540, 1100, 160, 10, 6, clamp(ramp(t, WT(111), WT(113))));
        if (t > WT(112)) exclaim(x, 650, 1045, .82, ramp(t, WT(112), WT(113) + .3));
      });
    }
  },
  { // 18 — medium: wasting not a moment, Hanuman braces to lift on "ne ek" (114)     114 "ne" … 119 "ganwaaya."
    t0: WT(114), t1: WT(120), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1245, 1.48], [540, 1230, 1.6]);
      frame(x, t, 'dusk', 'mountain', c, {}, x => {
        put(x, 'hanuman', 540, 1525, .96, { L: [52, 24], R: [52, 24], eyes: 'dot', brows: 'calm', mouth: 'grin', tilt: .04 }, t);
      });
    }
  },
  { // 19 — wide-medium: Hanuman lifts the ENTIRE Dronagiri mountain overhead on "Unhone jadi" (120)     120 "Unhone" … 126 "Dronagiri"
    t0: WT(120), t1: WT(127), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1175, 1.25], [540, 1150, 1.15]);
      frame(x, t, 'dusk', 'mountain', c, {}, x => {
        const g = clamp(ramp(lt, .2, 1.5));
        put(x, 'hanuman', 540, 1525, .94, { L: [145, 16], R: [145, 16], parvat: { s: 1.2, glow: g }, eyes: 'happy', mouth: 'grin' }, t);
        burst(x, ramp(lt, .4, 1.5), 540, 1080, 14, 320, 6);
        sparkles(x, t, 540, 1020, 180, 12, 7, g);
      });
    }
  },
  { // 20 — close-medium: holding the glowing peak effortlessly on "parvat hi" (127)     127 "parvat" … 133 "liya."
    t0: WT(127), t1: WT(134), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 1.45], [540, 1170, 1.55]);
      frame(x, t, 'dusk', 'mountain', c, { dof: 4, noFg: 1 }, x => {
        put(x, 'hanuman', 540, 1525, .96, { L: [145, 16], R: [145, 16], parvat: { s: 1.18, glow: 1 }, eyes: 'happy', mouth: 'smile' }, t);
        sparkles(x, t, 540, 1020, 170, 12, 8, 1);
      });
    }
  },
  { // 21 — wide: dawn golden light breaks as Hanuman flies back at full speed on "Ve tez" (134)     134 "Ve" … 141 "hue"
    t0: WT(134), t1: WT(142), xf: .35, draw(x, lt, t, d) {
      const c = camAt(lt, d, [500, 1040, 1.08], [560, 1020, 1.15]);
      frame(x, t, 'day', 'mountain', c, { motes: 1 }, x => {
        const hx = lerp(230, 770, ramp(lt, 0, d)), hy = 1285 - sw(lt, 1.8, 14);
        put(x, 'hanuman', hx, hy, .88, { L: [148, 10], R: [45, 22], parvat: { at: 'L', s: .8, glow: 1 }, eyes: 'happy', mouth: 'grin', tilt: .1 }, t);
        sparkles(x, t, hx, hy - 340, 140, 10, 9, 1);
      });
    }
  },
  { // 22 — medium: Hanuman lands back in Lanka before sunrise on "bhor" (142)     142 "bhor" … 148 "aaye."
    t0: WT(142), t1: WT(149), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1215, 1.2], [550, 1205, 1.28]);
      frame(x, t, 'day', 'path', c, { motes: 1 }, x => {
        put(x, 'hanuman', 420, 1525, .92, { L: [145, 16], R: [145, 16], parvat: { s: .85, glow: 1 }, eyes: 'happy', mouth: 'smile' }, t);
        put(x, 'ram', 720, 1530, .94, { flip: 1, L: [45, 25], R: [18, -6], eyes: 'happy', mouth: 'smile', look: -.6 }, t);
      });
    }
  },
  { // 23 — close-medium: Sanjeevani heals Lakshman whose eyes open in relief on "Aushadhi" (149)     149 "Aushadhi" … 156 "gayeen"
    t0: WT(149), t1: WT(157), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1265, 1.48], [540, 1250, 1.6]);
      frame(x, t, 'day', 'path', c, {}, x => {
        put(x, 'lakshman', 415, 1545, .94, { sit: 1, L: [40, 24], R: [40, 24], eyes: t > WT(154) ? 'happy' : 'wide', brows: 'up', mouth: 'smile', look: .6 }, t);
        put(x, 'ram', 685, 1530, .94, { flip: 1, L: [42, 24], R: [16, -6], eyes: 'happy', mouth: 'smile', look: -.6 }, t);
        sparkles(x, t, 480, 1290, 140, 12, 10, 1);
      });
    }
  },
  { // 24 — medium-close: Shri Ram warmly embraces loyal Hanuman on "aur Shriram" (157)     157 "aur" … 164 "liya."
    t0: WT(157), t1: WT(165), draw(x, lt, t, d) {
      const c = camAt(lt, d, [548, 1235, 1.48], [548, 1225, 1.6]);
      frame(x, t, 'day', 'path', c, {}, x => {
        put(x, 'ram', 480, 1530, .95, { R: { to: [96, -265] }, L: [18, 12], eyes: 'soft', mouth: 'smile', look: .7, tilt: .05 }, t);
        put(x, 'hanuman', 615, 1525, .94, { flip: 1, R: { to: [96, -265] }, L: [18, 12], eyes: 'happy', mouth: 'smile', look: -.7, tilt: -.05 }, t);
        heart(x, 548, 1070, .95, clamp(ramp(lt, .3, 1.1)));
        sparkles(x, t, 548, 1220, 140, 10, 11, .9);
      });
    }
  },
  { // 25 — wide: selfless devotion shines beside Ram & Lakshman on "Jab seva" (165)     165 "Jab" … 172 "to"
    t0: WT(165), t1: WT(173), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1210, 1.05], [540, 1200, 1.12]);
      frame(x, t, 'day', 'path', c, { motes: 1 }, x => {
        put(x, 'lakshman', 325, 1525, .88, { ...clasp, look: .4, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'ram', 540, 1535, .92, { ...clasp, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'hanuman', 755, 1525, .9, { flip: 1, ...namaste, look: -.4, eyes: 'soft', mouth: 'smile' }, t);
      });
    }
  },
  { // 26 — dusk finale pull-back: glowing diyas along the path — selfless seva conquers mountains on "pahaad" (173)     173 "pahaad" … 180 "hai."
    t0: WT(173), t1: EPISODE.duration, xf: .45, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1205, 1.1], [540, 1175, .88]);
      frame(x, t, 'dusk', 'path', c, { bokeh: 1.2, motes: 1 }, x => {
        for (let k = 0; k < 4; k++) {
          const y = 1380 + k * 140, [px, pw] = pathAt(y);
          diya(x, t, px - pw / 2 - 42, y, .75 + k * .08, k);
          diya(x, t, px + pw / 2 + 42, y, .75 + k * .08, k + .7);
        }
        put(x, 'lakshman', 330, 1525, .88, { ...clasp, look: .4, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'ram', 540, 1535, .92, { ...clasp, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'hanuman', 750, 1525, .9, { flip: 1, ...namaste, look: -.4, eyes: 'soft', mouth: 'smile', tilt: sw(t, .3, .03) }, t);
        sparkles(x, t, 540, 1200, 220, 16, 12, 1);
      });
    }
  }
];

const CHUNKS = captionChunks([
  [0, 2], [3, 4], [5, 7], [8, 10], [11, 12],
  [13, 15], [16, 18], [19, 21], [22, 24], [25, 26],
  [27, 29], [30, 31], [32, 33], [34, 36], [37, 39],
  [40, 42], [43, 45], [46, 48], [49, 50], [51, 52],
  [53, 55], [56, 57], [58, 60], [61, 63], [64, 65],
  [66, 68], [69, 71], [72, 74], [75, 76], [77, 78],
  [79, 81], [82, 84], [85, 87], [88, 89], [90, 91],
  [92, 94], [95, 97], [98, 100], [101, 103], [104, 106],
  [107, 109], [110, 112], [113, 115], [116, 117], [118, 119],
  [120, 122], [123, 125], [126, 128], [129, 131], [132, 133],
  [134, 136], [137, 139], [140, 142], [143, 145], [146, 148],
  [149, 151], [152, 154], [155, 157], [158, 160], [161, 162], [163, 164],
  [165, 167], [168, 169], [170, 171], [172, 174], [175, 177], [178, 180]
]);
const KEY = new Set([0, 7, 10, 15, 24, 35, 46, 49, 57, 61, 66, 75, 80, 85, 94, 104, 109, 113, 126, 132, 142, 146, 149, 158, 162, 166, 169, 173, 175]);
