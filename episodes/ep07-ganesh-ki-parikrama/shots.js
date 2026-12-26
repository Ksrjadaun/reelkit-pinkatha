// ep07 — Ganesh ji ki Maata-Pita Parikrama. Each draw() paints the whole frame: lt = seconds since t0, t = global seconds, d = shot length. WT(i) = start (s) of token i.
const SHOTS = [
  { // 1 — wide: snow-capped Kailash — Lord Shiva & Mata Parvati open the test on "Ek din" (0)     0 "Ek" … 10 "ne"
    t0: 0, t1: WT(11), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1205, 1.0], [540, 1215, 1.08]);
      frame(x, t, 'day', 'kailash', c, { bokeh: 1, motes: 1 }, x => {
        put(x, 'shiva', 435, 1525, .94, { L: [16, -6], R: [54, 24], eyes: 'soft', mouth: 'smile', look: .4 }, t);
        put(x, 'parvati', 645, 1525, .92, { flip: 1, ...clasp, eyes: 'soft', mouth: 'smile', look: -.4 }, t);
      });
    }
  },
  { // 2 — medium: sons Kartikeya and little Ganesh listen eagerly on "apne dono" (11)     11 "apne" … 18 "rakhi."
    t0: WT(11), t1: WT(19), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1235, 1.32], [540, 1225, 1.42]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        put(x, 'kartikeya', 395, 1525, .92, { L: [22, -4], R: [45, 22], look: .6, eyes: 'dot', mouth: 'smile' }, t);
        put(x, 'ganesh', 675, 1525, .78, { flip: 1, ...namaste, look: -.6, eyes: 'happy', mouth: 'smile' }, t);
      });
    }
  },
  { // 3 — close: Lord Shiva announces the world-circling race condition on "Shart" (19)     19 "Shart" … 26 "poori"
    t0: WT(19), t1: WT(27), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.25], [540, 1170, 2.4]);
      frame(x, t, 'day', 'kailash', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'shiva', 540, 1525, 1.0, { L: [50, 38], R: [16, -6], eyes: 'soft', mouth: 'smile' }, t);
        sparkles(x, t, 540, 1080, 150, 8, 1, .85);
      });
    }
  },
  { // 4 — wide-medium: whoever circles the whole earth first wins on "prithvi" (27)     27 "prithvi" … 31 "lautega,"
    t0: WT(27), t1: WT(32), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1225, 1.25], [540, 1215, 1.35]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        put(x, 'shiva', 395, 1525, .94, { L: [16, -6], R: [54, 24], eyes: 'soft', mouth: 'smile', look: .4 }, t);
        put(x, 'parvati', 685, 1525, .92, { flip: 1, ...clasp, eyes: 'soft', mouth: 'smile', look: -.4 }, t);
        sparkles(x, t, 540, 1220, 180, 10, 2, .8);
      });
    }
  },
  { // 5 — close-medium: both sons react as "greatest of all" prize is named on "vahi sabse" (32)     32 "vahi" … 35 "kahlaayega."
    t0: WT(32), t1: WT(36), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1235, 1.35], [540, 1225, 1.45]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        put(x, 'kartikeya', 390, 1525, .92, { R: [68, 24], L: [16, -6], eyes: 'wide', brows: 'up', mouth: 'o', look: .5 }, t);
        put(x, 'ganesh', 680, 1525, .8, { flip: 1, ...clasp, eyes: 'happy', mouth: 'smile', look: -.5 }, t);
        sparkles(x, t, 540, 1140, 150, 8, 2, .9);
      });
    }
  },
  { // 6 — close: bold Kartikeya prepares to race on "Yah sunte" (36)     36 "Yah" … 44 "mayoor"
    t0: WT(36), t1: WT(45), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.2], [540, 1170, 2.35]);
      frame(x, t, 'day', 'kailash', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'kartikeya', 540, 1525, 1.0, { R: [112, 32], L: [18, -6], eyes: 'dot', brows: 'up', mouth: 'grin' }, t);
        exclaim(x, 650, 1045, .82, ramp(lt, .2, .75));
      });
    }
  },
  { // 7 — wide: Kartikeya rides swift Mayoor up into the sky on "par baithkar" (45)     45 "par" … 53 "chale."
    t0: WT(45), t1: WT(54), draw(x, lt, t, d) {
      const c = camAt(lt, d, [470, 1235, 1.18], [580, 1110, 1.12]);
      frame(x, t, 'day', 'kailash', c, { motes: 1 }, x => {
        const p = ramp(lt, 0, d), mx = lerp(340, 740, p), my = lerp(1490, 1140, easeOut(p));
        mayoor(x, mx, my, 1.08, { fly: 1 }, t);
        put(x, 'kartikeya', mx - 12, my - 44, .88, { sit: 1, L: [118, 22], R: [52, 20], eyes: 'happy', mouth: 'grin', look: .5 }, t);
        burst(x, ramp(lt, 0, .9), 340, 1460, 12, 280, 2);
      });
    }
  },
  { // 7 — medium: wise little Ganesha stays smiling peacefully on "Par natkhat" (54)     54 "Par" … 63 "bajaay"
    t0: WT(54), t1: WT(64), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1245, 1.38], [540, 1240, 1.5]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        put(x, 'ganesh', 540, 1525, .82, { L: [18, -4], R: [34, 18], eyes: 'happy', mouth: 'smile', tilt: sw(t, .4, .05) }, t);
      });
    }
  },
  { // 8 — close: playful Ganesha thinks thoughtfully on "shaanti" (64)     64 "shaanti" … 70 "lage."
    t0: WT(64), t1: WT(71), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1230, 2.2], [540, 1215, 2.35]);
      frame(x, t, 'day', 'kailash', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'ganesh', 540, 1555, .95, { ...namaste, eyes: 'soft', mouth: 'smile', tilt: .06 }, t);
      });
    }
  },
  { // 9 — close: loving bhakti idea sparks in Ganesha's mind on "Tabhi unke" (71)     71 "Tabhi" … 80 "aur"
    t0: WT(71), t1: WT(81), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1230, 2.25], [540, 1215, 2.4]);
      frame(x, t, 'day', 'kailash', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'ganesh', 540, 1555, .95, { R: [115, 32], L: [18, -6], eyes: 'happy', brows: 'up', mouth: 'grin' }, t);
        exclaim(x, 645, 1085, .85, ramp(lt, .2, .75));
        sparkles(x, t, 540, 1140, 140, 8, 3, 1);
      });
    }
  },
  { // 10 — wide-medium: Ganesha respectfully seats Shiva & Parvati on the golden seat on "unhone" (81)     81 "unhone" … 89 "baithaaya."
    t0: WT(81), t1: WT(90), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1225, 1.1], [540, 1220, 1.18]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        divineAsan(x, 540, 1515, 1.0);
        put(x, 'shiva', 450, 1500, .9, { sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, eyes: 'soft', mouth: 'smile', look: .4 }, t);
        put(x, 'parvati', 630, 1500, .88, { flip: 1, sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, eyes: 'soft', mouth: 'smile', look: -.2 }, t);
        put(x, 'ganesh', 825, 1525, .78, { flip: 1, ...namaste, eyes: 'happy', mouth: 'smile', look: -.7 }, t);
      });
    }
  },
  { // 11 — medium: Ganesha orbits his seated parents with folded hands on "Phir prem" (90)     90 "Phir" … 98 "va"
    t0: WT(90), t1: WT(99), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1235, 1.18], [540, 1225, 1.24]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        const a = ramp(lt, 0, d) * Math.PI * 1.4, gx = 540 + Math.cos(a) * 260, gy = 1530 + Math.sin(a) * 70, front = Math.sin(a) >= 0;
        const gDraw = () => put(x, 'ganesh', gx, gy, .78, { walk: t * 7.2, flip: Math.sin(a) >= 0 ? 1 : 0, ...namaste, eyes: 'happy', mouth: 'smile' }, t);
        if (!front) gDraw();
        divineAsan(x, 540, 1515, 1.0);
        put(x, 'shiva', 450, 1500, .9, { sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'parvati', 630, 1500, .88, { flip: 1, sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, eyes: 'soft', mouth: 'smile' }, t);
        if (front) gDraw();
        sparkles(x, t, gx, gy - 200, 90, 6, 4, .9);
      });
    }
  },
  { // 12 — wide-medium: seven loving rounds of parikrama around Shiva & Parvati on "Mata Parvati" (99)     99 "Mata" … 106 "lagaayeen."
    t0: WT(99), t1: WT(107), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1235, 1.15], [540, 1220, 1.05]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        const a = Math.PI * .7 + ramp(lt, 0, d) * Math.PI * 2.1, gx = 540 + Math.cos(a) * 270, gy = 1530 + Math.sin(a) * 70, front = Math.sin(a) >= 0;
        const gDraw = () => put(x, 'ganesh', gx, gy, .78, { walk: t * 7.8, flip: Math.sin(a) >= 0 ? 1 : 0, ...namaste, eyes: 'happy', mouth: 'smile' }, t);
        if (!front) gDraw();
        divineAsan(x, 540, 1515, 1.0);
        put(x, 'shiva', 450, 1500, .9, { sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, eyes: 'happy', mouth: 'smile' }, t);
        put(x, 'parvati', 630, 1500, .88, { flip: 1, sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, eyes: 'happy', mouth: 'smile' }, t);
        if (front) gDraw();
        sparkles(x, t, 540, 1460, 260, 14, 5, 1);
      });
    }
  },
  { // 14 — medium: Ganesha kneels touching his parents' feet on "Ant mein" (107)     107 "Ant" … 114 "mere"
    t0: WT(107), t1: WT(115), draw(x, lt, t, d) {
      const c = camAt(lt, d, [575, 1290, 1.25], [595, 1280, 1.38]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        divineAsan(x, 500, 1515, 1.0);
        put(x, 'shiva', 410, 1500, .9, { sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, eyes: 'soft', mouth: 'smile', look: .6 }, t);
        put(x, 'parvati', 590, 1500, .88, { flip: 1, sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, eyes: 'soft', mouth: 'smile', look: -.4 }, t);
        put(x, 'ganesh', 775, 1525, .8, { flip: 1, sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, tilt: .1, eyes: 'soft', mouth: 'smile', look: -.7 }, t);
      });
    }
  },
  { // 14 — close: for me, the whole earth is at your feet on "liye to" (115)     115 "liye" … 121 "sampoorn"
    t0: WT(115), t1: WT(122), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1230, 2.25], [540, 1215, 2.4]);
      frame(x, t, 'day', 'kailash', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'ganesh', 540, 1555, .95, { ...namaste, eyes: 'happy', mouth: 'smile', lookY: -.4 }, t);
        heart(x, 650, 1085, .92, clamp(ramp(lt, .2, 1.0)));
      });
    }
  },
  { // 15 — wide-medium: universe & divine grace shine around Shiva & Parvati on "prithvi" (122)     122 "prithvi" … 126 "hai."
    t0: WT(122), t1: WT(127), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1230, 1.18], [540, 1215, 1.1]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        divineAsan(x, 540, 1515, 1.0);
        put(x, 'shiva', 450, 1500, .9, { sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'parvati', 630, 1500, .88, { flip: 1, sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, eyes: 'soft', mouth: 'smile' }, t);
        burst(x, ramp(lt, .2, 1.6), 540, 1270, 14, 340, 6);
        sparkles(x, t, 540, 1270, 220, 14, 6, 1);
      });
    }
  },
  { // 16 — wide: Kartikeya swoops back on Mayoor in surprise on "Jab Kartikeya" (127)     127 "Jab" … 134 "suni,"
    t0: WT(127), t1: WT(135), xf: .3, draw(x, lt, t, d) {
      const c = camAt(lt, d, [550, 1225, 1.12], [540, 1220, 1.2]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        mayoor(x, 825, 1525, .9, { flip: 1 }, t);
        put(x, 'kartikeya', 680, 1525, .9, { flip: 1, L: [18, -6], R: [45, 22], eyes: 'wide', brows: 'up', mouth: 'o', look: -.7 }, t);
        put(x, 'ganesh', 370, 1525, .8, { ...namaste, eyes: 'happy', mouth: 'smile', look: .6 }, t);
      });
    }
  },
  { // 18 — close: Kartikeya smiles in awe realizing his brother's wisdom on "to ve bhi" (135)     135 "to" … 139 "ki"
    t0: WT(135), t1: WT(140), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.2], [540, 1170, 2.35]);
      frame(x, t, 'day', 'kailash', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'kartikeya', 540, 1525, 1.0, { ...clasp, eyes: 'soft', mouth: 'smile', look: -.4, tilt: .05 }, t);
      });
    }
  },
  { // 19 — medium-close: humbled Kartikeya bows in respect to wise Ganesha on "buddhi" (140)     140 "buddhi" … 144 "gaye."
    t0: WT(140), t1: WT(145), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1235, 1.38], [540, 1225, 1.48]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        put(x, 'ganesh', 395, 1525, .8, { ...clasp, eyes: 'happy', mouth: 'smile', look: .6 }, t);
        put(x, 'kartikeya', 680, 1525, .92, { flip: 1, ...namaste, tilt: .08, eyes: 'soft', mouth: 'smile', look: -.7 }, t);
        sparkles(x, t, 540, 1200, 150, 8, 7, .85);
      });
    }
  },
  { // 18 — close: overjoyed Bholenath blesses Ganesha on "Prasan hokar" (145)     145 "Prasan" … 152 "mein"
    t0: WT(145), t1: WT(153), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.2], [540, 1170, 2.35]);
      frame(x, t, 'day', 'kailash', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'shiva', 540, 1525, 1.0, { L: [50, 40], R: [16, -6], eyes: 'happy', mouth: 'smile' }, t);
        sparkles(x, t, 540, 1100, 160, 10, 8, 1);
      });
    }
  },
  { // 19 — medium: Shiva & Parvati grant Ganesha the blessing of Pratham Poojya on "pratham" (153)     153 "pratham" … 160 "diya."
    t0: WT(153), t1: WT(161), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1225, 1.25], [540, 1215, 1.35]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        put(x, 'shiva', 310, 1525, .92, { R: [54, 24], L: [16, -6], eyes: 'happy', mouth: 'smile', look: .6 }, t);
        put(x, 'ganesh', 540, 1525, .82, { ...namaste, eyes: 'happy', mouth: 'grin' }, t);
        put(x, 'parvati', 770, 1525, .9, { flip: 1, R: [54, 24], L: [16, -6], eyes: 'happy', mouth: 'smile', look: -.6 }, t);
        burst(x, ramp(lt, .2, 1.6), 540, 1220, 14, 320, 9);
        sparkles(x, t, 540, 1190, 180, 12, 9, 1);
      });
    }
  },
  { // 20 — close-medium: loving family bond between Ganesha and parents on "Sachchi buddhi" (161)     161 "Sachchi" … 167 "apne"
    t0: WT(161), t1: WT(168), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1235, 1.35], [540, 1225, 1.45]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        put(x, 'shiva', 330, 1525, .92, { ...clasp, eyes: 'soft', mouth: 'smile', look: .5 }, t);
        put(x, 'ganesh', 540, 1525, .82, { ...namaste, eyes: 'happy', mouth: 'smile' }, t);
        put(x, 'parvati', 750, 1525, .9, { flip: 1, ...clasp, eyes: 'soft', mouth: 'smile', look: -.5 }, t);
        heart(x, 540, 1080, .95, clamp(ramp(lt, .2, .9)));
      });
    }
  },
  { // 21 — dusk finale pull-back: glowing Kailash night with diyas — parents are the whole world on "apne" (168)     168 "apne" … 175 "le."
    t0: WT(168), t1: EPISODE.duration, xf: .45, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1215, 1.1], [540, 1180, .88]);
      frame(x, t, 'dusk', 'kailash', c, { bokeh: 1.2, motes: 1 }, x => {
        for (const [dx, dy, s, ph] of [[240, 1560, .9, 0], [840, 1560, .9, 1], [330, 1420, .75, 2], [750, 1420, .75, 3], [290, 1660, 1.0, 4], [790, 1660, 1.0, 5]]) diya(x, t, dx, dy, s, ph);
        put(x, 'shiva', 290, 1525, .92, { ...clasp, eyes: 'soft', mouth: 'smile', look: .4 }, t);
        put(x, 'parvati', 455, 1525, .9, { flip: 1, ...clasp, eyes: 'soft', mouth: 'smile', look: .2 }, t);
        put(x, 'ganesh', 625, 1525, .8, { ...namaste, eyes: 'happy', mouth: 'smile', tilt: sw(t, .3, .03) }, t);
        put(x, 'kartikeya', 790, 1525, .9, { flip: 1, ...namaste, eyes: 'soft', mouth: 'smile', look: -.4 }, t);
        sparkles(x, t, 540, 1200, 220, 16, 10, 1);
      });
    }
  }
];

const CHUNKS = captionChunks([
  [0, 1], [2, 4], [5, 7], [8, 10], [11, 13], [14, 16], [17, 18],
  [19, 21], [22, 24], [25, 27], [28, 30], [31, 31], [32, 34], [35, 35],
  [36, 38], [39, 41], [42, 44], [45, 47], [48, 50], [51, 53],
  [54, 56], [57, 59], [60, 62], [63, 65], [66, 68], [69, 70],
  [71, 73], [74, 76], [77, 79], [80, 82], [83, 85], [86, 87], [88, 89],
  [90, 92], [93, 95], [96, 98], [99, 101], [102, 104], [105, 106],
  [107, 109], [110, 112], [113, 115], [116, 118], [119, 121], [122, 124], [125, 126],
  [127, 129], [130, 132], [133, 134], [135, 137], [138, 140], [141, 142], [143, 144],
  [145, 147], [148, 150], [151, 153], [154, 156], [157, 158], [159, 160],
  [161, 163], [164, 166], [167, 169], [170, 172], [173, 175]
]);
const KEY = new Set([2, 6, 9, 19, 27, 29, 34, 40, 44, 57, 58, 75, 83, 96, 100, 104, 105, 122, 124, 128, 138, 140, 147, 154, 155, 161, 164, 169, 173]);
