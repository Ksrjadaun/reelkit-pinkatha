// ep02 — केवट की नाव (Kevat ki Naav). Compose kit calls only; timeline tied to WT(i) in story.md.
const SHOTS = [
  { // 1 — wide: Ram, Sita and Lakshman stand by the Ganga as boat rests on shore   0 "Ganga" … 8 "the."
    t0: 0, t1: WT(9), draw(x, lt, t, d) {
      const c = camAt(lt, d, [535, 1265, 1.14], [555, 1275, 1.24]);
      frame(x, t, 'day', 'river', c, {}, x => {
        boat(x, t, 815, 1555, .92);
        put(x, 'sita', 250, 1500, .94, { ...clasp, eyes: 'soft', mouth: 'smile', look: .65, tilt: sw(t, .3, .02) }, t);
        put(x, 'ram', 375, 1525, 1.0, { ...clasp, eyes: 'soft', mouth: 'smile', look: .55, tilt: -.03 + sw(t, .3, .02) }, t);
        put(x, 'lakshman', 495, 1490, .94, { mouth: 'soft', look: .6, L: [12, -8], R: [12, -8] }, t);
        sparkles(x, t, 760, 1180, 220, 10, 7);
      });
    }
  },
  { // 2 — medium: Ram gestures gently toward boat on "naav" (15) to ask Kevat     9 "Ram" … 16 "maangi."
    t0: WT(9), t1: WT(17), draw(x, lt, t, d) {
      const c = camAt(lt, d, [575, 1245, 1.46], [595, 1240, 1.54]);
      const ask = ramp(t, WT(15) - .2, WT(15) + .2);
      frame(x, t, 'day', 'river', c, { noFg: 1 }, x => {
        boat(x, t, 815, 1560, .92);
        put(x, 'ram', 375, 1525, 1.0, { L: [10, -6], R: { to: [lerp(56, 108, ask), lerp(-235, -265, ask)] }, eyes: 'soft', mouth: 'smile', look: .7 }, t);
        put(x, 'kevat', 605, 1530, .96, { flip: 1, oar: ['L', 'R'], L: { to: [-24, -225] }, R: { to: [28, -170] }, look: .65, mouth: 'soft' }, t);
      });
    }
  },
  { // 3 — close: Kevat shakes head and politely refuses on "mana" (21)               17 "Par" … 23 "diya."
    t0: WT(17), t1: WT(24), draw(x, lt, t, d) {
      const c = camAt(lt, d, [625, 1230, 2.78], [625, 1222, 2.92]);
      const no = ramp(t, WT(21) - .15, WT(21) + .18);
      frame(x, t, 'day', 'river', c, { dof: 7, noFg: 1 }, x => {
        put(x, 'kevat', 625, 1540, 1.0, {
          flip: 1, brows: no > .3 ? 'worry' : 'calm', mouth: no > .3 ? 'soft' : 'smile',
          eyes: 'dot',
          L: no > .3 ? { to: [-68, -250], up: 1 } : [14, -8],
          R: no > .3 ? { to: [68, -250], up: 1 } : [14, -8],
          look: .45, tilt: no > .3 ? sw(t, 2.4, .06) : 0,
        }, t);
      });
    }
  },
  { // 4 — close: Lakshman reacts in surprise on "hairaan" (25) with exclaim "!"     24 "Lakshman" … 27 "par"
    t0: WT(24), t1: WT(28), draw(x, lt, t, d) {
      const pz = 1 - easeOut(lt / .35);
      const c = camAt(lt, d, [500, 1245, 2.85], [500, 1235, 3.0]);
      c.z += pz * .25; c.x += sw(t, 12, 4 * (1 - ramp(lt, 0, .5)));
      frame(x, t, 'day', 'river', c, { dof: 7, noFg: 1 }, x => {
        put(x, 'lakshman', 500, 1545, 1.0, { eyes: 'wide', mouth: 'O', brows: 'up', L: [115, 44], R: [115, 44], tilt: -.04, bob: 0 }, t);
        exclaim(x, 610, 1080, .62, ramp(t, WT(25) - .2, WT(25) + .1));
      });
    }
  },
  { // 5 — medium: Kevat folds hands and speaks respectfully on "haath" (29)         28 "Kevat" … 31 "bola."
    t0: WT(28), t1: WT(32), draw(x, lt, t, d) {
      const c = camAt(lt, d, [555, 1240, 1.7], [575, 1235, 1.82]);
      const fold = ramp(t, WT(29) - .15, WT(29) + .2);
      frame(x, t, 'day', 'river', c, { dof: 4, noFg: 1 }, x => {
        put(x, 'ram', 375, 1525, 1.0, { mouth: 'smile', eyes: 'soft', look: .7 }, t);
        put(x, 'kevat', 645, 1530, .98, {
          flip: 1, L: fold > .4 ? namaste.L : [14, -8], R: fold > .4 ? namaste.R : [14, -8],
          brows: 'up', mouth: 'soft', look: .7, tilt: .06,
        }, t);
      });
    }
  },
  { // 6 — wide: Kevat recalls stone turning to beauty — Ahalya shila thought bubble  32 "Prabhu" … 40 "gayi."
    t0: WT(32), t1: WT(41), xf: .3, draw(x, lt, t, d) {
      const c = camAt(lt, d, [535, 1225, 1.4], [550, 1215, 1.5]);
      const pop = ramp(lt, .2, .6), glow = ramp(t, WT(37), WT(39));
      frame(x, t, 'day', 'river', c, { dof: 2 }, x => {
        put(x, 'ram', 335, 1525, 1.0, { ...clasp, eyes: 'soft', mouth: 'smile', look: .65 }, t);
        put(x, 'kevat', 665, 1530, .98, { flip: 1, R: { to: [88, -280], up: 1 }, brows: 'up', mouth: 'o', look: .5, lookY: -.6 }, t);
        thoughtBubble(x, 515, 895, 126, pop);
        if (pop > .8) {
          shilaStone(x, 515, 902, .92, glow);
          if (glow > .4) sparkles(x, t, 515, 895, 90, 8, 19, glow);
        }
      });
    }
  },
  { // 7 — medium: Kevat points anxiously toward his boat on "naav" (44)             41 "Kahin" … 49 "jaaye."
    t0: WT(41), t1: WT(50), draw(x, lt, t, d) {
      const c = camAt(lt, d, [675, 1250, 1.46], [695, 1242, 1.54]);
      const pt = ramp(t, WT(44) - .15, WT(44) + .2);
      frame(x, t, 'day', 'river', c, { noFg: 1 }, x => {
        boat(x, t, 795, 1560, .95);
        put(x, 'kevat', 540, 1530, .98, {
          R: { to: [lerp(45, 108, pt), lerp(-225, -245, pt)] },
          brows: 'worry', mouth: 'o', look: .8, lookY: .2, tilt: .06,
        }, t);
      });
    }
  },
  { // 8 — medium: Kevat lifts brass water bowl on "charan" (51)                     50 "Pehle" … 56 "bithaaunga."
    t0: WT(50), t1: WT(57), draw(x, lt, t, d) {
      const c = camAt(lt, d, [555, 1245, 1.7], [540, 1235, 1.82]);
      const lift = ramp(t, WT(51) - .15, WT(51) + .25);
      frame(x, t, 'day', 'river', c, { dof: 4, noFg: 1 }, x => {
        put(x, 'ram', 370, 1525, 1.0, { ...clasp, eyes: 'soft', mouth: 'smile', look: .7 }, t);
        put(x, 'kevat', 635, 1530, .98, {
          flip: 1, L: { to: [-20, lerp(-185, -225, lift)] }, R: { to: [38, lerp(-190, -230, lift)] },
          bowl: { at: 'both', s: .88, glow: lift }, mouth: 'smile', eyes: 'happy', look: .7,
        }, t);
      });
    }
  },
  { // 9 — close-up: Ram hears Kevat and smiles serenely on "muskura" (62)           57 "Bholi" … 63 "uthe."
    t0: WT(57), t1: WT(64), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1262, 2.82], [540, 1252, 2.96]);
      const smile = t > WT(62) - .1;
      frame(x, t, 'day', 'river', c, { dof: 7, noFg: 1 }, x => {
        put(x, 'ram', 540, 1540, 1.0, {
          ...clasp, eyes: smile ? 'happy' : 'soft', mouth: 'smile', tilt: smile ? -.05 : .02,
        }, t);
        if (smile) {
          sparkles(x, t, 540, 1120, 210, 12, 23);
          for (let i = 0; i < 3; i++) { const p = ((lt + i * .45) % 1.8) / 1.8; heart(x, 440 + i * 100, 1080 - p * 120, .85, Math.sin(p * Math.PI)) }
        }
      });
    }
  },
  { // 10 — medium: Kevat kneels beside water bowl, washes Ram's feet in love        64 "Kevat" … 70 "dhoye."
    t0: WT(64), t1: WT(71), draw(x, lt, t, d) {
      const c = camAt(lt, d, [510, 1275, 1.54], [510, 1282, 1.62]);
      frame(x, t, 'day', 'river', c, { dof: 3, noFg: 1 }, x => {
        put(x, 'ram', 350, 1520, 1.0, { R: { to: [90, -280], up: 1 }, L: [10, -6], eyes: 'soft', mouth: 'smile', look: .65, lookY: .5 }, t);
        waterBowl(x, 495, 1520, .92, 1);
        put(x, 'kevat', 655, 1535, .92, { sit: 1, flip: 1, L: { to: [88, -32] }, R: { to: [112, -20] }, eyes: 'happy', mouth: 'smile', look: .7 }, t);
        sparkles(x, t, 495, 1455, 120, 10, 31);
        heart(x, 515, 1135 - Math.sin(lt * 2) * 30, .95, .9);
      });
    }
  },
  { // 11 — wide: Kevat rows Ram, Sita & Lakshman across the shimmering Ganga        71 "Phir" … 77 "di."
    t0: WT(71), t1: WT(78), xf: .3, draw(x, lt, t, d) {
      const c = camAt(lt, d, [745, 1255, 1.24], [790, 1265, 1.32]);
      const rowP = lt / d, bx = lerp(740, 865, rowP), rowSw = sw(t, 1.1, 1);
      frame(x, t, 'day', 'river', c, {}, x => {
        boat(x, t, bx, 1560, 1.22, {
          passengers: x => {
            put(x, 'sita', -120, -6, .68, { ...clasp, eyes: 'soft', mouth: 'smile', look: .3 }, t);
            put(x, 'ram', -36, -4, .72, { ...clasp, eyes: 'soft', mouth: 'smile', look: .3 }, t);
            put(x, 'lakshman', 46, -6, .68, { mouth: 'smile', look: .3, L: [12, -8], R: [12, -8] }, t);
            put(x, 'kevat', 132, -4, .70, {
              oar: ['L', 'R'], L: { to: [-24 + rowSw * 22, -230] }, R: { to: [32 + rowSw * 28, -165] },
              eyes: 'happy', mouth: 'smile', tilt: rowSw * .04,
            }, t);
          },
        });
        sparkles(x, t, bx, 1220, 240, 14, 37);
      });
    }
  },
  { // 12 — dusk finale pull-back: glowing diyas along river bank, blessing & namaste 78 "Sachchi" … 85 "hain."
    t0: WT(78), t1: EPISODE.duration, xf: .5, draw(x, lt, t, d) {
      const c = camAt(lt, d, [525, 1245, 1.38], [520, 1170, 1.12]);
      frame(x, t, 'dusk', 'river', c, { bokeh: 1.3, motes: 1 }, x => {
        for (let i = 0; i < 6; i++) diya(x, t, 545 - i * 16, 1580 - i * 72, .5 + i * .06, i);
        boat(x, t, 865, 1540, .92);
        put(x, 'sita', 210, 1475, .82, { ...namaste, eyes: 'soft', mouth: 'smile', look: .5 }, t);
        put(x, 'lakshman', 335, 1465, .82, { ...namaste, eyes: 'soft', mouth: 'smile', look: .4 }, t);
        put(x, 'ram', 465, 1495, .86, { R: { to: [120, -300], up: 1 }, L: [10, -6], eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'kevat', 610, 1495, .82, { flip: 1, ...namaste, eyes: 'happy', mouth: 'smile', look: .5 }, t);
        sparkles(x, t, 500, 980, 380, 18, 43);
      });
    }
  },
];

const CHUNKS = captionChunks([
  [0, 1], [2, 2], [3, 4], [5, 6], [7, 8],
  [9, 10], [11, 13], [14, 16],
  [17, 18], [19, 20], [21, 23],
  [24, 26], [27, 28], [29, 31],
  [32, 32], [33, 35], [36, 37], [38, 40],
  [41, 42], [43, 45], [46, 47], [48, 49],
  [50, 52], [53, 55], [56, 56],
  [57, 59], [60, 61], [62, 63],
  [64, 65], [66, 67], [68, 70],
  [71, 72], [73, 74], [75, 77],
  [78, 79], [80, 81], [82, 83], [84, 85],
]);
const KEY = new Set([0, 3, 4, 6, 15, 18, 21, 25, 32, 37, 38, 44, 51, 61, 62, 66, 72, 78, 81, 83]);
