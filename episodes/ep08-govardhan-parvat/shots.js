// ep08 — Shrikrishna aur Govardhan Parvat. Each draw() paints the whole frame: lt = seconds since t0, t = global seconds, d = shot length. WT(i) = start (s) of token i.
const SHOTS = [
  { // 1 — wide: Gokul villagers pray skyward to Indra on "Gokulwaasi" (0)     0 "Gokulwaasi" … 8 "the,"
    t0: 0, t1: WT(9), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1205, 1.0], [540, 1215, 1.06]);
      frame(x, t, 'day', 'hut', c, { bokeh: 1, motes: 1 }, x => {
        put(x, 'daadi', 370, 1525, .9, { ...namaste, lookY: -.4, mouth: 'soft' }, t);
        put(x, 'kevat', 655, 1525, .92, { flip: 1, ...namaste, lookY: -.4, mouth: 'soft' }, t);
        gau(x, 865, 1545, .82, { flip: 1 }, t);
      });
    }
  },
  { // 2 — medium: young Krishna speaks wisely to villagers on "par ek din" (9)     9 "par" … 18 "kahi."
    t0: WT(9), t1: WT(19), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1225, 1.25], [540, 1215, 1.35]);
      frame(x, t, 'day', 'hut', c, {}, x => {
        put(x, 'daadi', 295, 1525, .9, { ...clasp, look: .6, mouth: 'soft' }, t);
        put(x, 'krishna', 540, 1525, .82, { R: [54, 24], L: [18, -6], eyes: 'happy', mouth: 'smile', look: -.4 }, t);
        put(x, 'kevat', 785, 1525, .92, { flip: 1, ...clasp, look: -.6, mouth: 'soft' }, t);
      });
    }
  },
  { // 3 — close: Krishna urges honoring Govardhan instead of prideful ritual on "Unhone" (19)     19 "Unhone" … 23 "to"
    t0: WT(19), t1: WT(24), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.2], [540, 1170, 2.35]);
      frame(x, t, 'day', 'mountain', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'krishna', 540, 1525, .95, { L: [50, 36], R: [16, -6], eyes: 'soft', mouth: 'smile' }, t);
        sparkles(x, t, 540, 1100, 140, 8, 1, .85);
      });
    }
  },
  { // 4 — wide-medium: lush Govardhan hills standing behind young Krishna on "Govardhan" (24)     24 "Govardhan" … 29 "chahiye,"
    t0: WT(24), t1: WT(30), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1205, 1.05], [540, 1195, 1.12]);
      frame(x, t, 'day', 'mountain', c, {}, x => {
        put(x, 'krishna', 450, 1525, .84, { L: [18, -6], R: [68, 22], eyes: 'soft', mouth: 'smile', look: .4 }, t);
        put(x, 'bacchi', 715, 1525, .82, { flip: 1, ...namaste, eyes: 'big', look: -.5 }, t);
      });
    }
  },
  { // 5 — medium-close: gentle Braj cows flourish beside Govardhan on "jo hamaari" (30)     30 "jo" … 40 "hai."
    t0: WT(30), t1: WT(41), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1230, 1.32], [540, 1220, 1.42]);
      frame(x, t, 'day', 'mountain', c, {}, x => {
        gau(x, 385, 1545, 1.02, {}, t);
        put(x, 'krishna', 555, 1525, .82, { ...clasp, eyes: 'happy', mouth: 'smile' }, t);
        gau(x, 735, 1545, .96, { flip: 1 }, t);
        sparkles(x, t, 555, 1220, 180, 10, 2, .85);
      });
    }
  },
  { // 6 — wide: all Braj gathers happily to worship Govardhan on "Jab poore" (41)     41 "Jab" … 47 "ki,"
    t0: WT(41), t1: WT(48), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1210, 1.05], [540, 1200, 1.12]);
      frame(x, t, 'day', 'mountain', c, { motes: 1 }, x => {
        for (const [dx, dy, ph] of [[340, 1540, 0], [540, 1550, 1], [740, 1540, 2]]) diya(x, t, dx, dy, .82, ph);
        put(x, 'daadi', 310, 1525, .9, { ...namaste, eyes: 'happy', mouth: 'smile', look: .4 }, t);
        put(x, 'bacchi', 540, 1525, .82, { ...namaste, eyes: 'happy', mouth: 'smile' }, t);
        put(x, 'kevat', 770, 1525, .92, { flip: 1, ...namaste, eyes: 'happy', mouth: 'smile', look: -.4 }, t);
        sparkles(x, t, 540, 1180, 200, 12, 3, 1);
      });
    }
  },
  { // 7 — close: furious Indra bristles in pride on "to Devraj" (48)     48 "to" … 56 "uthe."
    t0: WT(48), t1: WT(57), xf: .3, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.2], [540, 1170, 2.35]);
      frame(x, t, 'dusk', 'mountain', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'indra', 540, 1525, 1.0, { R: [112, 28], L: [18, -6], vajra: 'R', brows: 'worry', eyes: 'wide', mouth: 'O' }, t);
        exclaim(x, 665, 1020, .85, ramp(lt, .2, .75));
      });
    }
  },
  { // 8 — medium: Indra hurls black storm clouds with glowing vajra on "Gokul ko" (57)     57 "Gokul" … 65 "se"
    t0: WT(57), t1: WT(66), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1200, 1.25], [540, 1185, 1.15]);
      frame(x, t, 'dusk', 'mountain', c, {}, x => {
        put(x, 'indra', 540, 1525, .95, { R: [135, 22], L: [22, -6], vajra: 'R', brows: 'worry', mouth: 'grin' }, t);
        stormRain(x, t, clamp(ramp(lt, .3, 1.5)));
      });
    }
  },
  { // 9 — wide: seven days of torrential deluge hit Gokul on "saat dinon" (66)     66 "saat" … 73 "di."
    t0: WT(66), t1: WT(74), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1210, 1.0], [540, 1220, 1.08]);
      frame(x, t, 'dusk', 'path', c, {}, x => {
        put(x, 'daadi', 390, 1525, .9, { L: { to: [-28, -330], up: 1 }, R: [18, -6], brows: 'worry', eyes: 'squint', mouth: 'o' }, t);
        put(x, 'kevat', 690, 1525, .92, { flip: 1, L: { to: [-28, -330], up: 1 }, R: [18, -6], brows: 'worry', eyes: 'squint', mouth: 'o' }, t);
        stormRain(x, t, 1.05);
      });
    }
  },
  { // 10 — close: villagers shield eyes from lightning & gale on "Chaaron or" (74)     74 "Chaaron" … 81 "dekhkar"
    t0: WT(74), t1: WT(82), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.1], [540, 1175, 2.25]);
      frame(x, t, 'dusk', 'mountain', c, { dof: 4, noFg: 1 }, x => {
        put(x, 'kevat', 540, 1525, 1.0, { L: { to: [-28, -340], up: 1 }, R: [18, -6], eyes: 'wide', brows: 'worry', mouth: 'O' }, t);
        stormRain(x, t, 1.1);
      });
    }
  },
  { // 11 — medium: terrified Braj villagers & cow run to Krishna on "sabhi Brajwaasi" (82)     82 "sabhi" … 90 "aaye."
    t0: WT(82), t1: WT(91), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1220, 1.15], [555, 1215, 1.24]);
      frame(x, t, 'dusk', 'path', c, {}, x => {
        const dx = ramp(lt, 0, d) * 60;
        put(x, 'daadi', 255 + dx, 1525, .88, { walk: t * 8, brows: 'worry', mouth: 'o', look: .6 }, t);
        put(x, 'bacchi', 425 + dx, 1525, .82, { walk: t * 8, brows: 'worry', eyes: 'big', mouth: 'o', look: .6 }, t);
        gau(x, 600 + dx * .5, 1545, .82, {}, t);
        put(x, 'krishna', 815, 1525, .84, { flip: 1, ...clasp, eyes: 'soft', mouth: 'smile', look: -.7 }, t);
        stormRain(x, t, 1.0);
      });
    }
  },
  { // 12 — close: calm little Krishna glows serenely on "Tab sabki" (91)     91 "Tab" … 97 "Shrikrishna"
    t0: WT(91), t1: WT(98), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.25], [540, 1170, 2.4]);
      frame(x, t, 'dusk', 'mountain', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'krishna', 540, 1525, .95, { ...clasp, eyes: 'soft', mouth: 'smile' }, t);
        sparkles(x, t, 540, 1100, 160, 10, 4, .95);
      });
    }
  },
  { // 13 — medium: Krishna steps forward smiling calmly amid the rain on "shaant bhaav" (98)     98 "shaant" … 104 "badhe."
    t0: WT(98), t1: WT(105), draw(x, lt, t, d) {
      const c = camAt(lt, d, [500, 1225, 1.28], [540, 1215, 1.38]);
      frame(x, t, 'dusk', 'mountain', c, {}, x => {
        put(x, 'krishna', lerp(380, 520, easeOut(ramp(lt, 0, d))), 1525, .84, { walk: t * 5.8, ...clasp, eyes: 'soft', mouth: 'smile', look: .4 }, t);
        sparkles(x, t, 520, 1220, 140, 8, 5, .9);
        stormRain(x, t, .8);
      });
    }
  },
  { // 14 — close-medium: Krishna lifts his little hand effortlessly toward the peak on "Unhone poora" (105)     105 "Unhone" … 111 "nanhi"
    t0: WT(105), t1: WT(112), draw(x, lt, t, d) {
      const c = camAt(lt, d, [520, 1190, 1.48], [500, 1175, 1.6]);
      frame(x, t, 'dusk', 'mountain', c, {}, x => {
        put(x, 'krishna', 540, 1525, .9, { L: [130, 20], R: [18, -6], eyes: 'happy', mouth: 'smile' }, t);
        burst(x, ramp(lt, .2, 1.5), 415, 1120, 12, 260, 3);
        sparkles(x, t, 415, 1120, 140, 10, 6, 1);
      });
    }
  },
  { // 15 — wide-medium: HERO — little Krishna holds huge Govardhan like an umbrella on "ungli par" (112)     112 "ungli" … 119 "liya."
    t0: WT(112), t1: WT(120), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1215, 1.18], [540, 1195, 1.1]);
      frame(x, t, 'dusk', 'mountain', c, {}, x => {
        put(x, 'daadi', 295, 1545, .74, { ...namaste, eyes: 'happy', mouth: 'smile', look: .6 }, t);
        put(x, 'bacchi', 460, 1545, .68, { ...namaste, eyes: 'big', mouth: 'smile', look: .5 }, t);
        put(x, 'krishna', 695, 1525, .84, { L: [148, 8], R: [18, -6], govardhan: { at: 'L', dx: -155, dy: -36, s: 1.32, glow: 1 }, eyes: 'happy', mouth: 'smile', look: -.4 }, t);
        stormRain(x, t, 1.0, [210, 1080, 740, 1650]);
        sparkles(x, t, 465, 1120, 190, 12, 7, 1);
      });
    }
  },
  { // 16 — close-medium: holding Govardhan serenely for 7 days on "Lagaataar" (120)     120 "Lagaataar" … 126 "tak"
    t0: WT(120), t1: WT(127), draw(x, lt, t, d) {
      const c = camAt(lt, d, [560, 1175, 1.38], [560, 1165, 1.48]);
      frame(x, t, 'dusk', 'mountain', c, { dof: 4, noFg: 1 }, x => {
        put(x, 'krishna', 655, 1525, .86, { L: [148, 8], R: [18, -6], govardhan: { at: 'L', dx: -140, dy: -36, s: 1.25, glow: 1 }, eyes: 'soft', mouth: 'smile' }, t);
        stormRain(x, t, .9, [260, 1080, 720, 1650]);
        sparkles(x, t, 540, 1120, 160, 10, 8, 1);
      });
    }
  },
  { // 17 — wide: entire village stays safe and dry beneath Govardhan on "poora gaanv" (127)     127 "poora" … 131 "gaayein"
    t0: WT(127), t1: WT(132), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 1.05], [540, 1170, .98]);
      frame(x, t, 'dusk', 'mountain', c, {}, x => {
        put(x, 'daadi', 285, 1545, .74, { ...clasp, eyes: 'soft', mouth: 'smile', look: .6 }, t);
        put(x, 'kevat', 440, 1545, .76, { ...namaste, eyes: 'soft', mouth: 'smile', look: .4 }, t);
        put(x, 'krishna', 690, 1525, .84, { L: [148, 8], R: [18, -6], govardhan: { at: 'L', dx: -160, dy: -36, s: 1.35, glow: 1 }, eyes: 'soft', mouth: 'smile', look: -.5 }, t);
        stormRain(x, t, .9, [200, 1080, 760, 1650]);
      });
    }
  },
  { // 18 — medium: gentle Braj cows shelter peacefully under the hill on "us parvat" (132)     132 "us" … 137 "rahe."
    t0: WT(132), t1: WT(138), draw(x, lt, t, d) {
      const c = camAt(lt, d, [500, 1215, 1.25], [510, 1205, 1.32]);
      frame(x, t, 'dusk', 'mountain', c, {}, x => {
        gau(x, 345, 1575, .94, {}, t);
        gau(x, 515, 1575, .9, { flip: 1 }, t);
        put(x, 'krishna', 705, 1525, .84, { L: [148, 8], R: [18, -6], govardhan: { at: 'L', dx: -160, dy: -36, s: 1.32, glow: 1 }, eyes: 'happy', mouth: 'smile', look: -.6 }, t);
        stormRain(x, t, .85, [210, 1080, 750, 1650]);
      });
    }
  },
  { // 19 — close: storm vanishes into sunlight as Indra's pride breaks on "Ant mein" (138)     138 "Ant" … 147 "aur"
    t0: WT(138), t1: WT(148), xf: .35, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.2], [540, 1170, 2.35]);
      frame(x, t, 'day', 'mountain', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'indra', 540, 1525, 1.0, { L: [14, -6], R: [14, -6], eyes: 'wide', brows: 'worry', mouth: 'o' }, t);
      });
    }
  },
  { // 20 — medium: humbled Indra bows kneeling at little Krishna's feet on "unhone Prabhu" (148)     148 "unhone" … 155 "maangi."
    t0: WT(148), t1: WT(156), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1235, 1.28], [540, 1225, 1.38]);
      frame(x, t, 'day', 'mountain', c, {}, x => {
        put(x, 'indra', 390, 1545, .94, { sit: 1, L: { to: [-6, -145] }, R: { to: [6, -145] }, tilt: .1, eyes: 'soft', mouth: 'soft', look: .6 }, t);
        put(x, 'krishna', 690, 1525, .84, { flip: 1, ...clasp, eyes: 'soft', mouth: 'smile', look: -.6 }, t);
        sparkles(x, t, 540, 1210, 160, 10, 9, 1);
      });
    }
  },
  { // 21 — close: loving Krishna smiles blessing humility & nature on "Sachchi bhakti" (156)     156 "Sachchi" … 161 "sammaan"
    t0: WT(156), t1: WT(162), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1185, 2.25], [540, 1170, 2.4]);
      frame(x, t, 'day', 'mountain', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'krishna', 540, 1525, .95, { ...clasp, eyes: 'soft', mouth: 'smile' }, t);
        heart(x, 645, 1085, .9, clamp(ramp(lt, .2, 1.0)));
        sparkles(x, t, 540, 1120, 150, 10, 10, 1);
      });
    }
  },
  { // 22 — wide-medium: villagers, Indra & cows rejoice in golden sunlight on "ke aage" (162)     162 "ke" … 166 "bada"
    t0: WT(162), t1: WT(167), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1215, 1.08], [540, 1205, 1.15]);
      frame(x, t, 'day', 'mountain', c, { motes: 1 }, x => {
        gau(x, 225, 1545, .84, {}, t);
        put(x, 'indra', 390, 1525, .92, { ...namaste, eyes: 'soft', mouth: 'smile', look: .4 }, t);
        put(x, 'krishna', 575, 1525, .84, { ...clasp, eyes: 'happy', mouth: 'smile' }, t);
        put(x, 'daadi', 765, 1525, .9, { flip: 1, ...namaste, eyes: 'happy', mouth: 'smile', look: -.4 }, t);
      });
    }
  },
  { // 23 — dusk finale pull-back: glowing Govardhan night with diyas — pride yields to devotion on "ahankaar" (167)     167 "ahankaar" … 172 "hai."
    t0: WT(167), t1: EPISODE.duration, xf: .45, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1210, 1.1], [540, 1180, .88]);
      frame(x, t, 'dusk', 'mountain', c, { bokeh: 1.2, motes: 1 }, x => {
        for (const [dx, dy, s, ph] of [[250, 1580, .9, 0], [830, 1580, .9, 1], [340, 1450, .75, 2], [740, 1450, .75, 3], [290, 1690, 1.0, 4], [790, 1690, 1.0, 5]]) diya(x, t, dx, dy, s, ph);
        gau(x, 225, 1545, .84, {}, t);
        put(x, 'indra', 390, 1525, .92, { ...namaste, eyes: 'soft', mouth: 'smile', look: .4 }, t);
        put(x, 'krishna', 575, 1525, .84, { ...clasp, eyes: 'soft', mouth: 'smile', tilt: sw(t, .3, .03) }, t);
        put(x, 'daadi', 765, 1525, .9, { flip: 1, ...namaste, eyes: 'soft', mouth: 'smile', look: -.4 }, t);
        sparkles(x, t, 540, 1200, 220, 16, 11, 1);
      });
    }
  }
];

const CHUNKS = captionChunks([
  [0, 2], [3, 5], [6, 8], [9, 11], [12, 14], [15, 16], [17, 18],
  [19, 21], [22, 24], [25, 27], [28, 29], [30, 32], [33, 35], [36, 38], [39, 40],
  [41, 43], [44, 46], [47, 47], [48, 50], [51, 53], [54, 56],
  [57, 59], [60, 62], [63, 65], [66, 68], [69, 71], [72, 73],
  [74, 76], [77, 79], [80, 82], [83, 85], [86, 88], [89, 90],
  [91, 93], [94, 96], [97, 99], [100, 102], [103, 104],
  [105, 107], [108, 110], [111, 113], [114, 116], [117, 119],
  [120, 122], [123, 125], [126, 128], [129, 131], [132, 134], [135, 137],
  [138, 140], [141, 143], [144, 146], [147, 149], [150, 152], [153, 155],
  [156, 158], [159, 161], [162, 164], [165, 167], [168, 170], [171, 172]
]);
const KEY = new Set([0, 3, 13, 24, 32, 45, 50, 51, 66, 70, 77, 83, 97, 108, 112, 115, 121, 131, 141, 144, 154, 157, 159, 167]);
