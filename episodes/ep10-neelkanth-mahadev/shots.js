// ep10 · समुद्र मंथन और नीलकंठ महादेव
const SHOTS = [
  { // 1 — Wide ocean establishing: Indra & Asura churning Mandarachal & Vasuki
    t0: 0, t1: WT(13), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1270, 1.15], [540, 1255, 1.28]);
      frame(x, t, 'day', 'ocean', c, {}, x => {
        mandaraPeak(x, t, 540, 1445, 1.05, 1, -125, 290);
        put(x, 'indra', 245, 1525, .94, { L: [16, -6], R: { to: [56, -245] }, look: 1, mouth: 'soft', tilt: sw(t, .8, .05) }, t);
        put(x, 'asura', 835, 1525, .94, { flip: 1, L: [16, -6], R: { to: [56, -245] }, look: 1, mouth: 'grin', tilt: sw(t, .8, -.05) }, t);
        sparkles(x, t, 540, 1180, 180, 8, 2);
      });
    }
  },
  { // 2 — Medium Indra thinking of Amrit pot, unaware of poison ahead
    t0: WT(13), t1: WT(23), draw(x, lt, t, d) {
      const c = camAt(lt, d, [360, 1210, 1.72], [385, 1220, 1.86]);
      const p = easeBack(ramp(t, WT(14), WT(14) + .35));
      frame(x, t, 'day', 'ocean', c, { dof: 4, noFg: 1 }, x => {
        mandaraPeak(x, t, 640, 1440, .85, .7);
        put(x, 'indra', 360, 1525, 1.02, { ...clasp, eyes: t > WT(19) ? 'wide' : 'happy', brows: t > WT(19) ? 'worry' : 'up', mouth: t > WT(19) ? 'o' : 'smile', look: .4 }, t);
        thoughtBubble(x, 510, 1010, 105, p);
        if (p > .4) amritKalash(x, 510, 1010, .82 * p, p);
      });
    }
  },
  { // 3 — Ocean warning close/medium: first toxic Halahal sparks bubble up
    t0: WT(23), t1: WT(31), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1275, 1.65], [540, 1245, 1.92]);
      const p = ramp(t, WT(25), WT(29));
      frame(x, t, 'day', 'ocean', c, { dof: 3, noFg: 1 }, x => {
        mandaraPeak(x, t, 540, 1440, 1.1, 1.2);
        vishOrb(x, 540, 1345 - p * 40, .9 + p * .4, .6 + p * .4, t);
        halahal(x, t, 540, 1340, .4 + p * .7, 190);
      });
    }
  },
  { // 4 — Wide dynamic churning: Mandarachal mountain + Vasuki rope pulling left & right
    t0: WT(31), t1: WT(41), draw(x, lt, t, d) {
      const pull = Math.sin(t * 3.2) * 14;
      const c = camAt(lt, d, [540, 1270, 1.22], [540, 1255, 1.35]);
      frame(x, t, 'day', 'ocean', c, {}, x => {
        mandaraPeak(x, t, 540, 1445, 1.08, 1.35, -125, 290);
        put(x, 'indra', 240 + pull, 1525, .96, { L: [24, -8], R: { to: [56, -245] }, look: 1, mouth: 'o', tilt: -.07 }, t);
        put(x, 'asura', 840 + pull, 1525, .96, { flip: 1, L: [24, -8], R: { to: [56, -245] }, look: 1, mouth: 'grin', tilt: -.07 }, t);
      });
    }
  },
  { // 5 — Medium golden ratnas & Amrit kalash shimmer over the ocean before poison
    t0: WT(41), t1: WT(52), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1255, 1.55], [540, 1225, 1.78]);
      const pop = easeBack(ramp(t, WT(47), WT(49)));
      frame(x, t, 'day', 'ocean', c, { dof: 3, noFg: 1 }, x => {
        mandaraPeak(x, t, 540, 1445, .95, .9);
        amritKalash(x, 540, 1265 - pop * 35, 1.15 * Math.max(.2, pop), pop);
        sparkles(x, t, 540, 1220, 220, 14, 7, pop);
        put(x, 'indra', 260, 1530, .98, { L: [110, 20], R: [110, 20], eyes: 'happy', mouth: 'smile', look: .8 }, t);
        put(x, 'asura', 820, 1530, .98, { flip: 1, L: [110, 20], R: [110, 20], eyes: 'dot', mouth: 'grin', look: .8 }, t);
      });
    }
  },
  { // 6 — Close-up Indra shock exclamation as ocean turns ominous
    t0: WT(52), t1: WT(58), draw(x, lt, t, d) {
      const c = camAt(lt, d, [330, 1225, 2.85], [330, 1220, 3.05]);
      const sh = easeBack(ramp(t, WT(53), WT(55)));
      frame(x, t, 'day', 'ocean', c, { dof: 7, noFg: 1 }, x => {
        put(x, 'indra', 330, 1525, 1, { L: [115, 36], R: [115, 36], eyes: 'wide', brows: 'worry', mouth: 'O', look: .6 }, t);
        exclaim(x, 455, 1045, .9, sh);
        halahal(x, t, 560, 1340, .5, 160);
      });
    }
  },
  { // 7 — Wide dramatic eruption of black-emerald Halahal vish!
    t0: WT(58), t1: WT(64), draw(x, lt, t, d) {
      const burstP = ramp(t, WT(58), WT(63));
      const c = camAt(lt, d, [540, 1255, 1.32], [540, 1225, 1.52]);
      c.x += sw(t, 12, 8 * burstP);
      frame(x, t, 'day', 'ocean', c, {}, x => {
        mandaraPeak(x, t, 540, 1445, 1.05, 1.4);
        halahal(x, t, 540, 1310, 1.15, 280);
        vishOrb(x, 540, 1265 - burstP * 55, 1.35, 1, t);
        put(x, 'indra', 220, 1530, .92, { L: [120, 44], R: [120, 44], eyes: 'wide', brows: 'worry', mouth: 'O', look: .8 }, t);
        put(x, 'asura', 860, 1530, .92, { flip: 1, L: [120, 44], R: [120, 44], eyes: 'wide', brows: 'worry', mouth: 'O', look: .8 }, t);
      });
    }
  },
  { // 8 — Medium Asura shielding face from burning sky heat
    t0: WT(64), t1: WT(73), draw(x, lt, t, d) {
      const c = camAt(lt, d, [760, 1225, 1.85], [750, 1215, 2.02]);
      frame(x, t, 'day', 'ocean', c, { dof: 5, noFg: 1 }, x => {
        halahal(x, t, 520, 1260, 1.1, 270);
        put(x, 'asura', 760, 1525, 1.02, { flip: 1, L: { to: [-30, -345], up: 1 }, R: [110, 35], eyes: 'squint', brows: 'worry', mouth: 'O', look: .5 }, t);
      });
    }
  },
  { // 9 — Wide quake & panic across sky and earth
    t0: WT(73), t1: WT(83), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1265, 1.24], [540, 1280, 1.14]);
      c.x += sw(t, 14, 11); c.y += sw(t, 11, 7);
      frame(x, t, 'day', 'ocean', c, {}, x => {
        mandaraPeak(x, t, 540, 1445, 1, 1.5);
        halahal(x, t, 540, 1280, 1.25, 310);
        put(x, 'indra', 250, 1530, .95, { L: [122, 48], R: [122, 48], eyes: 'wide', brows: 'worry', mouth: 'O', jump: -Math.abs(sw(t, 3, 14)) }, t);
        put(x, 'asura', 830, 1530, .95, { flip: 1, L: [122, 48], R: [122, 48], eyes: 'wide', brows: 'worry', mouth: 'O', jump: -Math.abs(sw(t, 3.2, 14)) }, t);
      });
    }
  },
  { // 10 — Medium Indra & Asura backing away together in fear
    t0: WT(83), t1: WT(91), draw(x, lt, t, d) {
      const p = ramp(t, WT(86), WT(91));
      const c = camAt(lt, d, [540, 1235, 1.62], [540, 1245, 1.52]);
      frame(x, t, 'day', 'ocean', c, { dof: 3, noFg: 1 }, x => {
        halahal(x, t, 540, 1220, .9, 250);
        put(x, 'indra', 350 - p * 45, 1530, .98, { L: [45, 22], R: [95, 28], eyes: 'wide', brows: 'worry', mouth: 'o', look: .6 }, t);
        put(x, 'asura', 730 + p * 45, 1530, .98, { flip: 1, L: [45, 22], R: [95, 28], eyes: 'wide', brows: 'worry', mouth: 'o', look: .6 }, t);
      });
    }
  },
  { // 11 — Wide fleeing left & right away from Halahal
    t0: WT(91), t1: WT(97), draw(x, lt, t, d) {
      const run = ramp(t, WT(91), WT(97));
      const c = camAt(lt, d, [540, 1265, 1.28], [540, 1265, 1.18]);
      frame(x, t, 'day', 'ocean', c, {}, x => {
        halahal(x, t, 540, 1290, 1.1, 260);
        put(x, 'indra', 310 - run * 145, 1530, .96, { flip: 1, walk: t * 10, L: [115, 36], R: [115, 36], eyes: 'wide', brows: 'worry', mouth: 'O' }, t);
        put(x, 'asura', 770 + run * 145, 1530, .96, { walk: t * 10, L: [115, 36], R: [115, 36], eyes: 'wide', brows: 'worry', mouth: 'O' }, t);
      });
    }
  },
  { // 12 — Close-up fearful Indra helplessly trembling
    t0: WT(97), t1: WT(107), draw(x, lt, t, d) {
      const c = camAt(lt, d, [360, 1225, 2.85], [360, 1225, 3.0]);
      frame(x, t, 'day', 'ocean', c, { dof: 7, noFg: 1 }, x => {
        put(x, 'indra', 360, 1525, 1, { ...clasp, eyes: 'wide', brows: 'worry', mouth: 'o', tear: 1, look: .4, tilt: sw(t, 2, .03) }, t);
        halahal(x, t, 560, 1280, .6, 170);
      });
    }
  },
  { // 13 — Wide prayer to Kailash: Indra & Asura fold hands looking skyward
    t0: WT(107), t1: WT(117), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1275, 1.32], [540, 1235, 1.44]);
      const p = ramp(t, WT(109), WT(115));
      frame(x, t, 'day', 'ocean', c, {}, x => {
        put(x, 'indra', 340, 1530, .98, { ...namaste, eyes: 'soft', brows: 'up', lookY: -.6, mouth: 'o' }, t);
        put(x, 'asura', 740, 1530, .98, { flip: 1, ...namaste, eyes: 'soft', brows: 'up', lookY: -.6, mouth: 'o' }, t);
        sparkles(x, t, 540, 1060, 220, 14, 5, p);
      });
    }
  },
  { // 14 — Crossfade to Kailash: serene Lord Shiva arrives with Parvati
    t0: WT(117), t1: WT(124), xf: .35, draw(x, lt, t, d) {
      const arrive = ramp(lt, 0, .9);
      const c = camAt(lt, d, [540, 1260, 1.25], [540, 1230, 1.45]);
      frame(x, t, 'day', 'kailash', c, {}, x => {
        put(x, 'shiva', 460, 1530, 1.02, { beforeNeelkanth: 1, walk: lt < 1.8 ? t * 5 : null, L: [12, -6], R: [36, 16], eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'parvati', 660, 1530, 1, { flip: 1, ...clasp, eyes: 'soft', mouth: 'smile', look: -.4 }, t);
        burst(x, arrive, 460, 1240, 14, 280, 9);
        sparkles(x, t, 460, 1180, 210, 14, 3);
      });
    }
  },
  { // 15 — Close-up calm resolute Shiva (no fear, gentle smile)
    t0: WT(124), t1: WT(133), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1230, 2.95], [540, 1225, 3.18]);
      frame(x, t, 'day', 'kailash', c, { dof: 7, noFg: 1 }, x => {
        put(x, 'shiva', 540, 1525, 1, { beforeNeelkanth: 1, ...clasp, eyes: 'soft', brows: 'calm', mouth: 'smile' }, t);
        sparkles(x, t, 540, 1130, 160, 10, 11);
      });
    }
  },
  { // 16 — Medium Indra & Asura step aside bowing in awe on shore
    t0: WT(133), t1: WT(138), xf: .3, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1255, 1.32], [540, 1245, 1.44]);
      frame(x, t, 'day', 'ocean', c, { dof: 2, noFg: 1 }, x => {
        halahal(x, t, 540, 1290, .85, 220);
        put(x, 'indra', 295, 1530, .96, { ...namaste, eyes: 'soft', mouth: 'soft', look: .8 }, t);
        put(x, 'asura', 785, 1530, .96, { flip: 1, ...namaste, eyes: 'soft', mouth: 'soft', look: .8 }, t);
        put(x, 'shiva', 540, 1530, 1.02, { beforeNeelkanth: 1, L: [14, -6], R: [14, -6], eyes: 'soft', mouth: 'soft' }, t);
      });
    }
  },
  { // 17 — Medium Shiva gathering the entire Halahal vish into his cupped anjali palms
    t0: WT(138), t1: WT(146), draw(x, lt, t, d) {
      const gather = ramp(t, WT(139), WT(145));
      const c = camAt(lt, d, [540, 1235, 1.72], [540, 1225, 1.92]);
      frame(x, t, 'day', 'ocean', c, { dof: 4, noFg: 1 }, x => {
        halahal(x, t, 540, 1255, 1 - gather * .55, 220 - gather * 110);
        put(x, 'shiva', 540, 1525, 1.02, {
          beforeNeelkanth: 1,
          L: { to: [-18, -265] }, R: { to: [18, -265] },
          vish: { at: 'both', s: .7 + gather * .55, glow: 1 },
          eyes: 'soft', mouth: 'soft'
        }, t);
        sparkles(x, t, 540, 1265, 160, 10, 4);
      });
    }
  },
  { // 18 — Close-up Shiva calmly raising Halahal to mouth and drinking it in one sip!
    t0: WT(146), t1: WT(153), draw(x, lt, t, d) {
      const sip = ramp(t, WT(148), WT(152));
      const hy = lerp(-270, -328, sip);
      const c = camAt(lt, d, [540, 1230, 2.85], [540, 1220, 3.08]);
      frame(x, t, 'day', 'ocean', c, { dof: 7, noFg: 1 }, x => {
        put(x, 'shiva', 540, 1525, 1, {
          beforeNeelkanth: 1,
          L: { to: [-18, hy] }, R: { to: [18, hy] },
          vish: sip < .9 ? { at: 'both', s: 1.08 * (1 - sip * .55), glow: 1 } : null,
          eyes: 'soft', mouth: sip > .45 ? 'o' : 'soft'
        }, t);
        sparkles(x, t, 540, 1200, 140, 10, 8);
      });
      if (sip > .82) flash(x, (1 - (sip - .82) / .18) * .28);
    }
  },
  { // 19 — Medium two-shot Parvati rushing in and holding Shiva's throat
    t0: WT(153), t1: WT(162), draw(x, lt, t, d) {
      const hold = ramp(t, WT(156), WT(161));
      const c = camAt(lt, d, [540, 1235, 1.72], [535, 1225, 1.92]);
      frame(x, t, 'day', 'ocean', c, { dof: 4, noFg: 1 }, x => {
        put(x, 'shiva', 455, 1530, 1.02, {
          beforeNeelkanth: 1,
          L: [14, -6], R: [14, -6],
          eyes: 'soft', mouth: 'soft', neelkanthGlow: hold * .25
        }, t);
        put(x, 'parvati', 605 - hold * 32, 1530, 1, {
          flip: 1,
          L: { to: [-20, -255] },
          R: { to: [lerp(35, 118, hold), lerp(-260, -326, hold)], up: 0 },
          eyes: 'wide', brows: 'worry', mouth: 'o', look: .8
        }, t);
      });
    }
  },
  { // 20 — Close-up Parvati holding throat as poison locks and turns glowing blue
    t0: WT(162), t1: WT(168), draw(x, lt, t, d) {
      const glow = ramp(t, WT(163), WT(168));
      const c = camAt(lt, d, [515, 1240, 2.55], [505, 1235, 2.75]);
      frame(x, t, 'day', 'ocean', c, { dof: 6, noFg: 1 }, x => {
        put(x, 'shiva', 450, 1530, 1.02, {
          beforeNeelkanth: glow < .25,
          neelkanthGlow: glow,
          L: [12, -6], R: [12, -6],
          eyes: 'soft', mouth: 'smile'
        }, t);
        put(x, 'parvati', 572, 1530, 1, {
          flip: 1,
          L: { to: [-20, -255] }, R: { to: [120, -324], up: 0 },
          eyes: 'dot', brows: 'worry', mouth: 'soft', look: .8
        }, t);
        sparkles(x, t, 450, 1210, 110, 12, 12, glow);
      });
    }
  },
  { // 21 — Close/medium radiant Neelkanth Mahadev throat glowing sky-blue!
    t0: WT(168), t1: WT(176), draw(x, lt, t, d) {
      const c = camAt(lt, d, [485, 1230, 2.1], [495, 1225, 2.28]);
      const br = ramp(t, WT(169), WT(172));
      frame(x, t, 'day', 'ocean', c, { dof: 5, noFg: 1 }, x => {
        put(x, 'shiva', 455, 1530, 1.02, { neelkanthGlow: 1, ...namaste, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'parvati', 645, 1530, 1, { flip: 1, ...namaste, eyes: 'happy', mouth: 'smile', look: .7 }, t);
        burst(x, br, 455, 1225, 16, 260, 14);
        sparkles(x, t, 455, 1220, 190, 16, 15);
      });
    }
  },
  { // 22 — Medium Indra joyfully sharing Amrit kalash with Asura/devas
    t0: WT(176), t1: WT(180), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1235, 1.65], [540, 1225, 1.78]);
      frame(x, t, 'day', 'ocean', c, { dof: 3, noFg: 1 }, x => {
        put(x, 'indra', 410, 1530, 1, { L: { to: [-18, -255] }, R: { to: [18, -255] }, kalash: { at: 'both', s: .95, glow: 1 }, eyes: 'happy', mouth: 'smile', look: .5 }, t);
        put(x, 'asura', 690, 1530, .98, { flip: 1, L: [110, 22], R: [18, -6], eyes: 'happy', mouth: 'smile', look: .7 }, t);
        sparkles(x, t, 410, 1260, 160, 12, 16);
      });
    }
  },
  { // 23 — Hero close-medium on Neelkanth Shiva standing serene ("vish akele Shiv ne piya")
    t0: WT(180), t1: WT(185), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1225, 2.35], [540, 1218, 2.52]);
      frame(x, t, 'day', 'ocean', c, { dof: 6, noFg: 1 }, x => {
        put(x, 'shiva', 540, 1525, 1, { neelkanthGlow: 1, L: [14, -6], R: [118, 26], eyes: 'soft', mouth: 'smile' }, t);
        sparkles(x, t, 540, 1180, 180, 14, 17);
      });
    }
  },
  { // 24 — Medium Parvati & Indra honoring Neelkanth Mahadev
    t0: WT(185), t1: WT(189), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1245, 1.48], [540, 1230, 1.62]);
      frame(x, t, 'day', 'ocean', c, { dof: 2, noFg: 1 }, x => {
        put(x, 'shiva', 540, 1530, 1.04, { neelkanthGlow: 1, ...namaste, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'parvati', 325, 1530, .98, { ...namaste, eyes: 'happy', mouth: 'smile', look: .8 }, t);
        put(x, 'indra', 765, 1530, .98, { flip: 1, ...namaste, eyes: 'soft', mouth: 'smile', look: .8 }, t);
        sparkles(x, t, 540, 1200, 240, 16, 18);
      });
    }
  },
  { // 25 — Crossfade to peaceful dusk Kailash terrace ("Kyunki sachcha bada...")
    t0: WT(189), t1: WT(195), xf: .45, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1225, 1.72], [540, 1215, 1.86]);
      frame(x, t, 'dusk', 'kailash', c, { bokeh: 1.3, motes: 1 }, x => {
        divineAsan(x, 540, 1545, .94);
        put(x, 'shiva', 465, 1515, .96, { sit: 1, neelkanthGlow: 1, L: { to: [-6, -195] }, R: { to: [6, -195] }, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'parvati', 620, 1515, .94, { sit: 1, flip: 1, L: { to: [-6, -195] }, R: { to: [6, -195] }, eyes: 'soft', mouth: 'smile' }, t);
        for (const [dx, dy, ph] of [[240, 1545, 0], [840, 1545, 1.5], [320, 1645, 3], [760, 1645, 4.5]]) diya(x, t, dx, dy, .9, ph);
        sparkles(x, t, 540, 1180, 200, 12, 19);
      });
    }
  },
  { // 26 — Medium-wide dusk Kailash with Indra bowing to seated Shiva & Parvati
    t0: WT(195), t1: WT(201), draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1235, 1.38], [540, 1215, 1.24]);
      frame(x, t, 'dusk', 'kailash', c, { bokeh: 1.3, motes: 1 }, x => {
        divineAsan(x, 540, 1545, .94);
        put(x, 'shiva', 465, 1515, .96, { sit: 1, neelkanthGlow: 1, L: { to: [-6, -195] }, R: { to: [6, -195] }, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'parvati', 620, 1515, .94, { sit: 1, flip: 1, L: { to: [-6, -195] }, R: { to: [6, -195] }, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'indra', 225, 1535, .92, { ...namaste, eyes: 'soft', mouth: 'smile', look: 1 }, t);
        put(x, 'asura', 855, 1535, .92, { flip: 1, ...namaste, eyes: 'soft', mouth: 'smile', look: 1 }, t);
        for (const [dx, dy, ph] of [[275, 1595, 0], [805, 1595, 1.5], [400, 1665, 2.7], [680, 1665, 4.2]]) diya(x, t, dx, dy, .92, ph);
      });
    }
  },
  { // 27 — Finale pull-back on serene moonlit Kailash
    t0: WT(201), t1: EPISODE.duration, draw(x, lt, t, d) {
      const c = camAt(lt, d, [540, 1230, 1.32], [540, 1175, 1.1]);
      frame(x, t, 'dusk', 'kailash', c, { bokeh: 1.3, motes: 1 }, x => {
        divineAsan(x, 540, 1545, .94);
        put(x, 'shiva', 465, 1515, .96, { sit: 1, neelkanthGlow: 1, L: { to: [-6, -195] }, R: { to: [6, -195] }, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'parvati', 620, 1515, .94, { sit: 1, flip: 1, L: { to: [-6, -195] }, R: { to: [6, -195] }, eyes: 'soft', mouth: 'smile' }, t);
        put(x, 'indra', 225, 1535, .92, { ...namaste, eyes: 'soft', mouth: 'smile', look: 1 }, t);
        put(x, 'asura', 855, 1535, .92, { flip: 1, ...namaste, eyes: 'soft', mouth: 'smile', look: 1 }, t);
        for (const [dx, dy, ph] of [[275, 1595, 0], [805, 1595, 1.5], [400, 1665, 2.7], [680, 1665, 4.2]]) diya(x, t, dx, dy, .92, ph);
        sparkles(x, t, 540, 1150, 260, 18, 22);
      });
    }
  }
];

const CHUNKS = captionChunks([
  [0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 12],
  [13, 14], [15, 16], [17, 19], [20, 22], [23, 25], [26, 28], [29, 30],
  [31, 31], [32, 33], [34, 35], [36, 36], [37, 38], [39, 40], [41, 43], [44, 45], [46, 48], [49, 51],
  [52, 54], [55, 57], [58, 59], [60, 60], [61, 61], [62, 63],
  [64, 66], [67, 67], [68, 69], [70, 72], [73, 75], [76, 78], [79, 79], [80, 80], [81, 82],
  [83, 85], [86, 87], [88, 90], [91, 92], [93, 94], [95, 96], [97, 99], [100, 101], [102, 103], [104, 106],
  [107, 108], [109, 111], [112, 113], [114, 114], [115, 116],
  [117, 118], [119, 121], [122, 123], [124, 126], [127, 128], [129, 130], [131, 132], [133, 135], [136, 138], [139, 139], [140, 141], [142, 143], [144, 145], [146, 148], [149, 150], [151, 152],
  [153, 154], [155, 156], [157, 159], [160, 161], [162, 163], [164, 166], [167, 169], [170, 172], [173, 175],
  [176, 178], [179, 181], [182, 184], [185, 186], [187, 187], [188, 188],
  [189, 191], [192, 194], [195, 197], [198, 200], [201, 201], [202, 203], [204, 206]
]);

const KEY = new Set([
  1, 3, 4, 8, 9, 24, 29,
  31, 36, 51,
  58, 62, 63,
  67, 70, 73, 80,
  83, 88, 90, 92, 100, 104,
  109, 115,
  117, 118, 119, 135, 140, 141, 143, 149,
  154, 158, 160, 170, 173,
  176, 180, 182, 188,
  190, 191, 196, 198, 201, 203
]);
