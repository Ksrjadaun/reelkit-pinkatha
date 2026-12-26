// ep09 — Bal Krishna ke Mukh mein Brahmaand. Each draw() paints the whole frame: lt = seconds since t0, t = global seconds, d = shot length. WT(i) = start (s) of token i.
const SHOTS = [
  { // 1 — wide: Gokul courtyard — Balram & friends watch playful Krishna on "Ek din" (0)     0 "Ek" … 9 "ne"
    t0: 0, t1: WT(10), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1205, 1.0], [540, 1215, 1.08]);
      frame(x, t, 'day', 'hut', c, { bokeh: 1, motes: 1 }, x => {
        put(x, 'balram', 360, 1525, .86, { R: [54, 24], L: [16, -6], look: .6, mouth: 'smile' }, t);
        put(x, 'krishna', 735, 1525, .78, { flip: 1, R: { to: [22, -318] }, L: [14, -6], eyes: 'happy', mouth: 'chew', look: -.6 }, t);
        gau(x, 890, 1545, .8, { flip: 1 }, t);
      });
    }
  },
  { // 2 — medium: Balram tattles to Yashoda Maiya about Krishna on "Yashoda" (10)     10 "Yashoda" … 18 "di."
    t0: WT(10), t1: WT(19), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1225, 1.25], [540, 1215, 1.35]);
      frame(x, t, 'day', 'hut', c, {}, x => {
        put(x, 'balram', 385, 1525, .86, { R: [68, 22], L: [16, -6], look: .7, brows: 'up', mouth: 'o' }, t);
        put(x, 'yashoda', 685, 1525, .94, { flip: 1, ...clasp, look: -.7, brows: 'worry', mouth: 'o' }, t);
        exclaim(x, 515, 1085, .8, ramp(lt, .4, .9));
      });
    }
  },
  { // 3 — close: Balram insists Krishna ate courtyard mud on "Unhone bataaya" (19)     19 "Unhone" … 25 "phir"
    t0: WT(19), t1: WT(26), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.2], [540, 1170, 2.35]);
      frame(x, t, 'day', 'hut', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'balram', 540, 1525, .96, { L: [48, 22], R: [16, -6], brows: 'up', eyes: 'wide', mouth: 'o', look: .4 }, t);
      });
    }
  },
  { // 4 — medium-close: little Krishna sneaks playfully in the yard on "chupke se" (26)     26 "chupke" … 33 "hai."
    t0: WT(26), t1: WT(34), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1200, 1.65], [540, 1190, 1.78]);
      frame(x, t, 'day', 'hut', c, {}, x => {
        put(x, 'krishna', 540, 1525, .84, { R: { to: [22, -318] }, L: [16, -6], mouth: 'chew', eyes: 'happy', look: -.6 }, t);
      });
    }
  },
  { // 5 — close: Mother Yashoda looks worried hearing the complaint on "Yah sunkar" (34)     34 "Yah" … 41 "daudkar"
    t0: WT(34), t1: WT(42), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.2], [540, 1170, 2.35]);
      frame(x, t, 'day', 'hut', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'yashoda', 540, 1525, .98, { ...clasp, brows: 'worry', eyes: 'wide', mouth: 'o', look: -.3 }, t);
      });
    }
  },
  { // 6 — wide-medium: Yashoda runs and catches Krishna's hand on "Kaanha" (42)     42 "Kaanha" … 48 "aayeen."
    t0: WT(42), t1: WT(49), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1225, 1.18], [520, 1220, 1.28]);
      frame(x, t, 'day', 'hut', c, {}, x => {
        put(x, 'krishna', 425, 1525, .82, { L: [16, -6], R: [42, 20], eyes: 'wide', look: .6, tilt: -.05 }, t);
        put(x, 'yashoda', lerp(720, 610, easeOut(ramp(lt, 0, d))), 1525, .94, { flip: 1, walk: t * 7.2, R: [64, 22], L: [16, -6], look: -.7, brows: 'worry', mouth: 'o' }, t);
      });
    }
  },
  { // 7 — medium: Yashoda lovingly scolds naughty Krishna on "Maan ne pyaar" (49)     49 "Maan" … 57 "kya"
    t0: WT(49), t1: WT(58), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1230, 1.35], [540, 1220, 1.45]);
      frame(x, t, 'day', 'hut', c, {}, x => {
        put(x, 'krishna', 415, 1525, .82, { ...clasp, eyes: 'big', mouth: 'soft', look: .6 }, t);
        put(x, 'yashoda', 675, 1525, .94, { flip: 1, R: [54, 28], L: [16, -6], brows: 'worry', mouth: 'soft', look: -.6 }, t);
      });
    }
  },
  { // 8 — close: Yashoda demands "Open your mouth now!" on "tumne sachmuch" (58)     58 "tumne" … 67 "kholo."
    t0: WT(58), t1: WT(68), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.25], [540, 1170, 2.4]);
      frame(x, t, 'day', 'hut', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'yashoda', 540, 1525, .98, { L: [52, 34], R: [16, -6], brows: 'worry', eyes: 'dot', mouth: 'o', tilt: .04 }, t);
        exclaim(x, 650, 1085, .8, ramp(lt, .45, 1.0));
      });
    }
  },
  { // 9 — close: playful little Krishna shakes his head innocently on "Natkhat Kanhaiya" (68)     68 "Natkhat" … 76 "kaha"
    t0: WT(68), t1: WT(77), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.2], [540, 1170, 2.35]);
      frame(x, t, 'day', 'hut', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'krishna', 540, 1525, .94, { ...clasp, eyes: 'happy', mouth: 'smile', tilt: sw(t, 3.2, .1) }, t);
      });
    }
  },
  { // 10 — medium: innocent Krishna says "Look inside if you want!" on "ki Maiya" (77)     77 "ki" … 86 "lo."
    t0: WT(77), t1: WT(87), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1230, 1.38], [540, 1220, 1.48]);
      frame(x, t, 'day', 'hut', c, {}, x => {
        put(x, 'krishna', 415, 1525, .82, { R: [68, 22], L: [16, -6], eyes: 'happy', mouth: 'smile', look: .6 }, t);
        put(x, 'yashoda', 675, 1525, .94, { flip: 1, ...clasp, brows: 'up', mouth: 'soft', look: -.6, tilt: -.06 }, t);
      });
    }
  },
  { // 11 — close: tiny Krishna opens his mouth wide with divine light on "Par jaise" (87)     87 "Par" … 96 "khola,"
    t0: WT(87), t1: WT(97), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.35], [540, 1170, 2.58]);
      frame(x, t, 'day', 'hut', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'krishna', 540, 1525, .96, { L: [24, 10], R: [24, 10], eyes: 'happy', mouth: 'O' }, t);
        sparkles(x, t, 540, 1180, 110, 10, 1, clamp(ramp(lt, .8, 2.4)));
      });
    }
  },
  { // 12 — close: Mother Yashoda gasps completely stunned & awestruck on "Mata Yashoda" (97)     97 "Mata" … 103 "gayeen."
    t0: WT(97), t1: WT(104), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.25], [540, 1175, 2.42]);
      frame(x, t, 'day', 'hut', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'yashoda', 540, 1525, 1.0, { L: [110, 38], R: [110, 38], eyes: 'wide', brows: 'up', mouth: 'O' }, t);
        exclaim(x, 650, 1065, .88, ramp(lt, .2, .75));
      });
    }
  },
  { // 13 — wide-medium: divine cosmos vision emerges from Krishna's mouth on "Us chhote" (104)     104 "Us" … 111 "balki"
    t0: WT(104), t1: WT(112), xf: .3, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1215, 1.25], [540, 1190, 1.35]);
      frame(x, t, 'dusk', 'path', c, {}, x => {
        cosmosPortal(x, t, 545, 975, 130, easeOut(ramp(lt, .15, 1.5)));
        put(x, 'krishna', 345, 1525, .82, { ...clasp, eyes: 'soft', mouth: 'O', look: .4 }, t);
        put(x, 'yashoda', 745, 1525, .94, { flip: 1, L: [108, 35], R: [18, -6], eyes: 'wide', brows: 'up', mouth: 'O', look: -.5 }, t);
        sparkles(x, t, 545, 975, 210, 14, 2, 1);
      });
    }
  },
  { // 14 — close-prop: spinning sun, moon, stars, mountains & cosmos inside on "sooraj" (112)     112 "sooraj," … 115 "parvat"
    t0: WT(112), t1: WT(116), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1160, 1.25], [540, 1160, 1.42]);
      frame(x, t, 'dusk', 'path', c, { dof: 4, noFg: 1 }, x => {
        cosmosPortal(x, t, 540, 1160, 255, 1);
        sparkles(x, t, 540, 1160, 280, 16, 3, 1);
      });
    }
  },
  { // 15 — wide-medium: entire universe shining radiantly around young Krishna on "aur saara" (116)     116 "aur" … 121 "tha."
    t0: WT(116), t1: WT(122), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1175, 1.12], [540, 1155, 1.04]);
      frame(x, t, 'dusk', 'path', c, {}, x => {
        cosmosPortal(x, t, 540, 865, 165, 1);
        put(x, 'krishna', 540, 1525, .86, { ...clasp, eyes: 'soft', mouth: 'O' }, t);
        burst(x, ramp(lt, .1, 1.8), 540, 1020, 14, 340, 4);
        sparkles(x, t, 540, 960, 260, 16, 4, 1);
      });
    }
  },
  { // 16 — medium: Yashoda sees all Gokul & herself inside the universe on "Yahaan tak" (122)     122 "Yahaan" … 133 "ko"
    t0: WT(122), t1: WT(134), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1210, 1.22], [540, 1200, 1.32]);
      frame(x, t, 'dusk', 'hut', c, {}, x => {
        cosmosPortal(x, t, 545, 970, 140, 1);
        put(x, 'krishna', 345, 1525, .82, { ...clasp, eyes: 'soft', mouth: 'O' }, t);
        put(x, 'yashoda', 745, 1525, .94, { flip: 1, ...namaste, eyes: 'wide', brows: 'up', mouth: 'o', look: -.6 }, t);
        sparkles(x, t, 545, 970, 200, 12, 5, 1);
      });
    }
  },
  { // 17 — close: Yashoda realizes divine truth with reverent tears on "bhi Prabhu" (134)     134 "bhi" … 140 "dekha."
    t0: WT(134), t1: WT(141), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.25], [540, 1170, 2.4]);
      frame(x, t, 'dusk', 'hut', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'yashoda', 540, 1525, .98, { ...namaste, eyes: 'soft', mouth: 'o', tear: 1 }, t);
        sparkles(x, t, 540, 1100, 160, 10, 6, 1);
      });
    }
  },
  { // 18 — medium: sunlit return — Yashoda bows kneeling with folded hands on "Sachchaai" (141)     141 "Sachchaai" … 148 "jode,"
    t0: WT(141), t1: WT(149), xf: .35, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1230, 1.3], [540, 1220, 1.4]);
      frame(x, t, 'day', 'hut', c, {}, x => {
        put(x, 'krishna', 415, 1525, .84, { ...clasp, eyes: 'soft', mouth: 'smile', look: .5 }, t);
        put(x, 'yashoda', 685, 1540, .94, { flip: 1, sit: 1, L: { to: [-6, -145] }, R: { to: [6, -145] }, eyes: 'soft', mouth: 'smile', tilt: .08, look: -.6 }, t);
        sparkles(x, t, 540, 1200, 160, 10, 7, 1);
      });
    }
  },
  { // 19 — close: Krishna closes his mouth and flashes an adorable grin on "tabhi Kaanha" (149)     149 "tabhi" … 159 "di."
    t0: WT(149), t1: WT(160), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.25], [540, 1170, 2.4]);
      frame(x, t, 'day', 'hut', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'krishna', 540, 1525, .95, { R: [110, 32], L: [18, -6], eyes: 'happy', mouth: t > WT(153) ? 'grin' : 'O', tilt: -.04 }, t);
        heart(x, 645, 1075, .9, clamp(ramp(t, WT(155), WT(158))));
      });
    }
  },
  { // 20 — medium-close: warm mother-child embrace on "Jise hum" (160)     160 "Jise" … 164 "saadhaaran"
    t0: WT(160), t1: WT(165), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1230, 1.38], [540, 1220, 1.48]);
      frame(x, t, 'day', 'hut', c, {}, x => {
        put(x, 'krishna', 475, 1525, .84, { R: { to: [96, -265] }, L: [18, 12], eyes: 'happy', mouth: 'smile', tilt: .05, look: .6 }, t);
        put(x, 'yashoda', 605, 1525, .94, { flip: 1, R: { to: [96, -265] }, L: [18, 12], eyes: 'happy', mouth: 'smile', tilt: -.05, look: -.6 }, t);
        heart(x, 540, 1060, .95, 1);
      });
    }
  },
  { // 21 — wide: Gokul family together in warm golden sunlight on "samajhte" (165)     165 "samajhte" … 169 "mein"
    t0: WT(165), t1: WT(170), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1210, 1.05], [540, 1200, 1.12]);
      frame(x, t, 'day', 'hut', c, { motes: 1 }, x => {
        gau(x, 225, 1585, .84, {}, t);
        put(x, 'balram', 395, 1525, .88, { ...clasp, eyes: 'happy', mouth: 'smile', look: .4 }, t);
        put(x, 'krishna', 575, 1525, .84, { ...namaste, eyes: 'happy', mouth: 'smile' }, t);
        put(x, 'yashoda', 765, 1525, .92, { flip: 1, ...clasp, eyes: 'soft', mouth: 'smile', look: -.4 }, t);
      });
    }
  },
  { // 22 — dusk finale pull-back: glowing Gokul courtyard with diyas — universe inside the smallest on "Ishwar" (170)     170 "Ishwar" … 175 "hai."
    t0: WT(170), t1: EPISODE.duration, xf: .45, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1210, 1.1], [540, 1180, .88]);
      frame(x, t, 'dusk', 'hut', c, { bokeh: 1.2, motes: 1 }, x => {
        for (let k = 0; k < 4; k++) {
          const y = 1380 + k * 140, [px, pw] = pathAt(y);
          diya(x, t, px - pw / 2 - 42, y, .75 + k * .08, k);
          diya(x, t, px + pw / 2 + 42, y, .75 + k * .08, k + .7);
        }
        gau(x, 225, 1585, .84, {}, t);
        put(x, 'balram', 395, 1525, .88, { ...clasp, eyes: 'soft', mouth: 'smile', look: .4 }, t);
        put(x, 'krishna', 575, 1525, .84, { ...namaste, eyes: 'soft', mouth: 'smile', tilt: sw(t, .3, .03) }, t);
        put(x, 'yashoda', 765, 1525, .92, { flip: 1, ...clasp, eyes: 'soft', mouth: 'smile', look: -.4 }, t);
        sparkles(x, t, 540, 1200, 220, 16, 8, 1);
      });
    }
  }
];

const CHUNKS = captionChunks([
  [0, 1], [2, 4], [5, 7], [8, 10], [11, 13], [14, 16], [17, 18],
  [19, 21], [22, 24], [25, 27], [28, 30], [31, 33],
  [34, 36], [37, 39], [40, 42], [43, 45], [46, 48],
  [49, 51], [52, 54], [55, 57], [58, 60], [61, 62], [63, 65], [66, 67],
  [68, 70], [71, 73], [74, 76], [77, 79], [80, 82], [83, 84], [85, 86],
  [87, 89], [90, 92], [93, 95], [96, 96], [97, 99], [100, 101], [102, 103],
  [104, 106], [107, 108], [109, 110], [111, 112], [113, 113], [114, 116], [117, 119], [120, 121],
  [122, 124], [125, 127], [128, 130], [131, 133], [134, 136], [137, 138], [139, 140],
  [141, 143], [144, 146], [147, 148], [149, 151], [152, 154], [155, 157], [158, 159],
  [160, 162], [163, 165], [166, 166], [167, 169], [170, 172], [173, 175]
]);
const KEY = new Set([2, 6, 11, 14, 28, 30, 37, 45, 51, 67, 71, 78, 91, 96, 99, 112, 113, 115, 118, 132, 141, 144, 156, 162, 168, 170, 173]);
