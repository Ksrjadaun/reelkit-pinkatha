// ep05 — Sudama ke Do Mutthi Chawal. Each draw() paints the whole frame: lt = seconds since t0, t = global seconds, d = shot length. WT(i) = start (s) of token i.
const SHOTS = [
  { // 1 — wide: humble Sudama leaves his mud hut carrying rice on "Daridrata" (0)     0 "Daridrata" … 7 "bachpan"
    t0: 0, t1: WT(8), draw(x, lt, t, d) {
      const c = camAt(lt, d, [520, 1210, 1.0], [560, 1200, 1.08]);
      frame(x, t, 'day', 'hut', c, { bokeh: 1, motes: 1 }, x => {
        const dx = ramp(lt, 0, d) * 70;
        put(x, 'sudama', 460 + dx, 1525, .9, { walk: t * 6.2, L: [14, -6], R: { to: [56, -225] }, potli: { at: 'R', s: .95 }, look: .5, brows: 'worry', mouth: 'soft' }, t);
      });
    }
  },
  { // 2 — medium: Sudama walks the sunlit path remembering childhood friend Krishna on "ke mitra" (8)     8 "ke" … 14 "pahunche."
    t0: WT(8), t1: WT(15), draw(x, lt, t, d) {
      const c = camAt(lt, d, [520, 1245, 1.3], [540, 1230, 1.4]);
      frame(x, t, 'day', 'path', c, { motes: 1 }, x => {
        put(x, 'sudama', 480 + ramp(lt, 0, d) * 45, 1525, .92, { walk: t * 6.2, L: [14, -6], R: { to: [56, -225] }, potli: { at: 'R', s: .95 }, look: .6, eyes: 'soft', mouth: 'smile' }, t);
      });
    }
  },
  { // 3 — close: Sudama holds his small torn rice bundle on "Unke paas" (15)     15 "Unke" … 22 "keval"
    t0: WT(15), t1: WT(23), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1225, 2.02], [540, 1210, 2.15]);
      frame(x, t, 'day', 'path', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'sudama', 540, 1525, 1.0, { L: { to: [-28, -250] }, R: { to: [28, -250] }, potli: { at: 'both', s: 1.0 }, brows: 'worry', mouth: 'soft', look: .3, tilt: sw(t, .3, .03) }, t);
      });
    }
  },
  { // 4 — medium: Sudama gazes down tenderly at his two handfuls of rice on "ek fati" (23)     23 "ek" … 30 "the."
    t0: WT(23), t1: WT(31), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1245, 1.5], [540, 1235, 1.62]);
      frame(x, t, 'day', 'path', c, {}, x => {
        put(x, 'sudama', 540, 1525, .96, { L: { to: [-26, -218] }, R: { to: [26, -218] }, potli: { at: 'both', s: 1.05, glow: .35 }, eyes: 'soft', mouth: 'smile', lookY: .5, tilt: .06 }, t);
        sparkles(x, t, 540, 1320, 80, 6, 1, .6);
      });
    }
  },
  { // 5 — wide: arriving at grand golden Dwarka, humble Sudama pauses in awe on "Sone ke" (31)     31 "Sone" … 38 "dekhkar"
    t0: WT(31), t1: WT(39), xf: .35, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1190, .95], [540, 1210, 1.05]);
      frame(x, t, 'day', 'palace', c, { motes: 1 }, x => {
        throne(x, 720, 1455, .82);
        put(x, 'sudama', 345, 1545, .88, { L: [14, -6], R: { to: [54, -222] }, potli: { at: 'R', s: .92 }, eyes: 'wide', brows: 'up', mouth: 'o', look: .4 }, t);
      });
    }
  },
  { // 6 — close: Sudama hesitates shyly outside the gate on "Sudama dwaar" (39)     39 "Sudama" … 46 "gaye."
    t0: WT(39), t1: WT(47), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.3], [540, 1175, 2.48]);
      frame(x, t, 'day', 'palace', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'sudama', 540, 1525, 1.0, { ...clasp, brows: 'worry', eyes: 'lid', mouth: 'soft', tilt: -.04, look: -.3 }, t);
      });
    }
  },
  { // 7 — medium: inside the court, Krishna hears Sudama's name with joy on "Jaise hi" (47)     47 "Jaise" … 54 "liya,"
    t0: WT(47), t1: WT(55), draw(x, lt, t, d) {
      const c = camAt(lt, d, [560, 1235, 1.38], [560, 1220, 1.5]);
      frame(x, t, 'day', 'palace', c, {}, x => {
        throne(x, 540, 1515, 1.04);
        put(x, 'krishna', 540, 1500, .94, { sit: 1, L: [48, 28], R: [48, 28], eyes: t > WT(51) ? 'happy' : 'wide', brows: 'up', mouth: t > WT(51) ? 'grin' : 'O', look: -.4 }, t);
        if (t > WT(51)) exclaim(x, 665, 1020, .88, ramp(t, WT(51), WT(53)));
      });
    }
  },
  { // 8 — wide-medium: Krishna leaps down and runs barefoot across the carpet on "Shrikrishna" (55)     55 "Shrikrishna" … 61 "pade."
    t0: WT(55), t1: WT(62), draw(x, lt, t, d) {
      const c = camAt(lt, d, [560, 1230, 1.15], [515, 1225, 1.25]);
      frame(x, t, 'day', 'palace', c, {}, x => {
        const kx = lerp(740, 410, easeOut(ramp(lt, .1, d)));
        put(x, 'krishna', kx, 1525, .94, { flip: 1, walk: t * 9.5, jump: -Math.abs(Math.sin(t * 9.5)) * 18, L: [65, 25], R: [45, 20], eyes: 'happy', mouth: 'grin', look: -.7 }, t);
      });
    }
  },
  { // 9 — close: overwhelmed Sudama tears up as Krishna rushes near on "Triloki" (62)     62 "Triloki" … 69 "ko"
    t0: WT(62), t1: WT(70), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.3], [540, 1170, 2.45]);
      frame(x, t, 'day', 'palace', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'sudama', 540, 1525, 1.0, { ...namaste, eyes: t > WT(67) ? 'happy' : 'wide', tear: 1, brows: 'up', mouth: 'o', look: .4 }, t);
      });
    }
  },
  { // 10 — medium-close: tearful reunion embrace of Krishna and Sudama on "aansuon" (70)     70 "aansuon" … 77 "liya."
    t0: WT(70), t1: WT(78), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1245, 1.48], [540, 1235, 1.62]);
      frame(x, t, 'day', 'palace', c, {}, x => {
        put(x, 'sudama', 480, 1525, .94, { L: [18, 12], R: { to: [96, -265] }, tear: 1, eyes: 'soft', mouth: 'smile', look: .7, tilt: .06 }, t);
        put(x, 'krishna', 605, 1530, .96, { flip: 1, L: [18, 12], R: { to: [96, -265] }, eyes: 'happy', mouth: 'smile', look: -.7, tilt: -.06 }, t);
        heart(x, 542, 1085, .95, clamp(ramp(lt, .3, 1.1)));
        sparkles(x, t, 542, 1220, 130, 10, 2, .9);
      });
    }
  },
  { // 11 — wide-medium: inside court, Krishna brings water bowl to wash Sudama's feet on "Mahal" (78)     78 "Mahal" … 86 "se"
    t0: WT(78), t1: WT(87), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1265, 1.18], [550, 1255, 1.28]);
      frame(x, t, 'day', 'palace', c, {}, x => {
        throne(x, 320, 1500, .92);
        put(x, 'sudama', 445, 1545, .94, { sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, look: .6, tear: 1, eyes: 'soft', mouth: 'soft' }, t);
        put(x, 'krishna', 685, 1545, .96, { flip: 1, sit: 1, L: [46, 22], R: [46, 22], bowl: { at: 'both', s: .92, glow: .65 }, eyes: 'soft', mouth: 'smile', look: -.6 }, t);
      });
    }
  },
  { // 12 — close: Krishna tenderly washes Sudama's tired feet on "Sudama ke" (87)     87 "Sudama" … 92 "dhoye."
    t0: WT(87), t1: WT(93), draw(x, lt, t, d) {
      const c = camAt(lt, d, [575, 1295, 1.85], [565, 1280, 2.02]);
      frame(x, t, 'day', 'palace', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'sudama', 445, 1545, .94, { sit: 1, L: { to: [-14, -100] }, R: { to: [14, -100] }, eyes: 'soft', mouth: 'soft', look: .6 }, t);
        put(x, 'krishna', 655, 1545, .96, { flip: 1, sit: 1, L: [48, 24], R: [48, 24], bowl: { at: 'both', s: 1.0, glow: .9 }, eyes: 'soft', mouth: 'smile', look: -.6, lookY: .5, tilt: .05 }, t);
        sparkles(x, t, 550, 1410, 110, 8, 3, .85);
      });
    }
  },
  { // 13 — medium: shy Sudama hides the humble rice bundle on "Jab Sudama" (93)     93 "Jab" … 102 "chhipai,"
    t0: WT(93), t1: WT(103), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1245, 1.45], [540, 1235, 1.56]);
      frame(x, t, 'day', 'palace', c, {}, x => {
        put(x, 'sudama', 385, 1525, .94, { armsBack: { L: 1 }, L: [22, -16], R: [32, 16], potli: { at: 'L', s: .92 }, look: .6, brows: 'worry', mouth: 'o', tilt: -.06 }, t);
        put(x, 'krishna', 685, 1530, .96, { flip: 1, L: [30, 18], R: [68, 20], look: -.7, eyes: 'happy', mouth: 'smile' }, t);
      });
    }
  },
  { // 14 — medium-close: smiling Krishna playfully takes the potli on "to Shrikrishna" (103)     103 "to" … 109 "li."
    t0: WT(103), t1: WT(110), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1245, 1.58], [540, 1230, 1.72]);
      frame(x, t, 'day', 'palace', c, {}, x => {
        const g = clamp(ramp(lt, .2, 1.3));
        put(x, 'sudama', 390, 1525, .94, { ...clasp, eyes: 'wide', mouth: 'o', look: .7 }, t);
        put(x, 'krishna', 670, 1530, .96, { flip: 1, R: [74, 22], L: [18, -6], potli: { at: 'R', s: 1.0, glow: g }, eyes: 'happy', mouth: 'grin', look: -.7 }, t);
        sparkles(x, t, 540, 1290, 105, 8, 4, g);
      });
    }
  },
  { // 15 — close: Krishna joyfully eats a handful of rice on "Ek mutthi" (110)     110 "Ek" … 117 "bina"
    t0: WT(110), t1: WT(118), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.25], [540, 1170, 2.42]);
      frame(x, t, 'day', 'palace', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'krishna', 540, 1525, 1.0, { R: [122, 42], L: { to: [-62, -238] }, potli: { at: 'L', s: .95, glow: .9 }, eyes: 'happy', mouth: 'chew', look: -.3 }, t);
        sparkles(x, t, 540, 1120, 145, 10, 5, .9);
        heart(x, 650, 1060, .85, clamp(ramp(lt, .8, 1.6)));
      });
    }
  },
  { // 16 — wide-medium: silent divine blessing radiates unseen grace on "bataye hi" (118)     118 "bataye" … 126 "di."
    t0: WT(118), t1: WT(127), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1235, 1.25], [540, 1215, 1.15]);
      frame(x, t, 'day', 'palace', c, {}, x => {
        put(x, 'sudama', 385, 1525, .94, { ...namaste, eyes: 'soft', mouth: 'smile', look: .6 }, t);
        put(x, 'krishna', 695, 1530, .96, { flip: 1, L: [52, 42], R: [16, -6], eyes: 'soft', mouth: 'smile', look: -.6 }, t);
        burst(x, ramp(lt, .3, 2.0), 540, 1210, 14, 340, 5);
        sparkles(x, t, 540, 1200, 180, 12, 6, 1);
      });
    }
  },
  { // 17 — wide: empty-handed Sudama walks back peacefully along the road on "Par Sudama" (127)     127 "Par" … 132 "santosh"
    t0: WT(127), t1: WT(133), xf: .4, draw(x, lt, t, d) {
      const c = camAt(lt, d, [510, 1235, 1.12], [545, 1225, 1.2]);
      frame(x, t, 'day', 'path', c, { motes: 1 }, x => {
        put(x, 'sudama', 470 + ramp(lt, 0, d) * 65, 1525, .92, { walk: t * 6.0, L: [14, -6], R: [14, -6], eyes: 'soft', mouth: 'smile', look: .4 }, t);
      });
    }
  },
  { // 18 — close: Sudama smiles serenely in deep contentment on "se muskuraate" (133)     133 "se" … 139 "chale."
    t0: WT(133), t1: WT(140), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.3], [540, 1170, 2.45]);
      frame(x, t, 'day', 'path', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'sudama', 540, 1525, 1.0, { ...clasp, eyes: 'soft', mouth: 'smile', tilt: sw(t, .3, .03), look: .2 }, t);
      });
    }
  },
  { // 19 — close: reaching home, Sudama gasps in pure amazement on "Ghar pahunchkar" (140)     140 "Ghar" … 146 "jhopdi"
    t0: WT(140), t1: WT(147), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.35], [540, 1175, 2.52]);
      frame(x, t, 'day', 'swarna', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'sudama', 540, 1525, 1.0, { L: [110, 38], R: [110, 38], eyes: 'wide', brows: 'up', mouth: 'O', look: -.4 }, t);
        exclaim(x, 650, 1085, .85, ramp(lt, .2, .75));
      });
    }
  },
  { // 20 — wide: his broken hut has transformed into a radiant golden palace on "swarna" (147)     147 "swarna" … 154 "thi."
    t0: WT(147), t1: WT(155), draw(x, lt, t, d) {
      const c = camAt(lt, d, [500, 1210, 1.15], [520, 1180, .95]);
      frame(x, t, 'day', 'swarna', c, { motes: 1 }, x => {
        put(x, 'sudama', 645, 1525, .92, { ...namaste, eyes: 'happy', mouth: 'grin', look: -.6, tilt: -.04 }, t);
        sparkles(x, t, 300, 1080, 220, 16, 8, 1);
      });
    }
  },
  { // 21 — medium: true friendship stands above riches in golden sunlight on "Sachchi" (155)     155 "Sachchi" … 159 "kabhi"
    t0: WT(155), t1: WT(160), draw(x, lt, t, d) {
      const c = camAt(lt, d, [545, 1245, 1.45], [545, 1235, 1.56]);
      frame(x, t, 'day', 'swarna', c, {}, x => {
        put(x, 'sudama', 435, 1525, .92, { ...namaste, eyes: 'soft', mouth: 'smile', look: .6 }, t);
        put(x, 'krishna', 670, 1530, .94, { flip: 1, ...clasp, eyes: 'soft', mouth: 'smile', look: -.6 }, t);
        heart(x, 552, 1105, .9, clamp(ramp(lt, .2, 1.0)));
      });
    }
  },
  { // 22 — dusk finale pull-back: glowing golden palace at night with diyas & Krishna's love on "oonch-neech" (160)     160 "oonch-neech" … 167 "hain."
    t0: WT(160), t1: EPISODE.duration, xf: .45, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1210, 1.12], [540, 1175, .88]);
      frame(x, t, 'dusk', 'swarna', c, { bokeh: 1.2, motes: 1 }, x => {
        for (const [dx, dy, s, ph] of [[310, 1560, .9, 0], [820, 1560, .9, 1], [360, 1410, .72, 2], [770, 1410, .72, 3], [270, 1710, 1.05, 4], [860, 1710, 1.05, 5]]) diya(x, t, dx, dy, s, ph);
        put(x, 'sudama', 435, 1525, .92, { ...namaste, eyes: 'soft', mouth: 'smile', look: .6, tilt: sw(t, .3, .03) }, t);
        put(x, 'krishna', 685, 1530, .94, { flip: 1, ...clasp, eyes: 'soft', mouth: 'smile', look: -.6, tilt: sw(t, .3, .03) }, t);
        heart(x, 560, 1125, .95, clamp(ramp(lt, .4, 1.5)));
        sparkles(x, t, 560, 1220, 200, 14, 9, 1);
      });
    }
  }
];

const CHUNKS = captionChunks([
  [0, 1], [2, 4], [5, 7], [8, 10], [11, 12], [13, 14],
  [15, 17], [18, 20], [21, 22], [23, 25], [26, 28], [29, 30],
  [31, 33], [34, 36], [37, 38], [39, 41], [42, 44], [45, 46],
  [47, 49], [50, 52], [53, 54], [55, 57], [58, 59], [60, 61],
  [62, 64], [65, 67], [68, 70], [71, 73], [74, 75], [76, 77],
  [78, 80], [81, 83], [84, 86], [87, 89], [90, 92],
  [93, 95], [96, 98], [99, 100], [101, 102], [103, 105], [106, 107], [108, 109],
  [110, 112], [113, 115], [116, 118], [119, 121], [122, 124], [125, 126],
  [127, 129], [130, 132], [133, 135], [136, 137], [138, 139],
  [140, 142], [143, 145], [146, 148], [149, 151], [152, 154],
  [155, 157], [158, 159], [160, 161], [162, 164], [165, 167]
]);
const KEY = new Set([0, 5, 10, 13, 25, 29, 34, 43, 51, 55, 59, 68, 74, 85, 91, 101, 104, 111, 122, 132, 146, 150, 156, 160, 165]);
