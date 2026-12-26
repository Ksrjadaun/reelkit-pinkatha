# Worked example — from ep01 (`episodes/ep01-shabari-ke-ber/shots.js`)
Copy these patterns. Each block is one `SHOTS` entry or the body of its `draw`. ep01 typed `t0`/`t1` as seconds; they are word starts — in a new episode write `WT(i)`.

## A simple shot: wide, one figure, slow push (2.3 s)
```js
{ // 1 — Shabari at her hut, waiting, gazing down the path
  t0: 0, t1: 2.32, draw(x, lt, t, d) {
    const c = camAt(lt, d, [520, 1260, 1.3], [570, 1290, 1.45]);
    frame(x, t, 'day', 'hut', c, {}, x => put(x, 'shabari', 660, 1510, 1.02, { ...clasp, look: .7, lookY: -.2, tilt: -.06 + sw(t, .3, .03), mouth: 'soft' }, t));
  }
},
```

## Camera per framing (feet at Y 1510–1545)
```js
camAt(lt, d, [660, 1230, 1.75], [660, 1215, 1.85])     // medium on one figure          + { dof: 5, noFg: 1 }
camAt(lt, d, [540, 1235, 3.1], [540, 1228, 3.25])      // close-up, slow push (feet 1540) + { dof: 7, noFg: 1 }
camAt(lt, d, [690, 1250, 1.38], [690, 1240, 1.3], easeOut)   // quick pull-out on a joyful beat
// shock: punch-in + shake that dies out in .6 s
const pz = 1 - easeOut(lt / .35);
const c = camAt(lt, d, [540, 1255, 2.85], [540, 1248, 3.0]); c.z += pz * .3; c.x += sw(t, 12, 5 * (1 - ramp(lt, 0, .6)));
```

## Acting on a word (close-up): hand to mouth on "khud" (27), chewing from "chakhti" (28)
```js
const toMouth = ramp(t, WT(27) - .25, WT(27) + .1), chew = t > WT(28) - .1;
frame(x, t, 'day', 'path', c, { dof: 7, noFg: 1 }, x => put(x, 'shabari', 540, 1540, 1, {
  L: { to: [-50, -185] }, basket: { at: 'L', s: .78 },
  R: { to: [lerp(70, 34, toMouth), lerp(-245, -318, toMouth)] }, berryR: toMouth < .97 || !chew ? 1 : 0,   // berry goes to the mouth, then is gone
  look: lerp(.45, 0, toMouth), lookY: lerp(.3, 0, toMouth), tilt: lerp(.12, 0, toMouth),
  mouth: chew ? 'chew' : toMouth > .6 ? 'o' : 'soft', brows: 'up', eyes: chew ? 'soft' : 'dot' }, t));
```
Expression flip on a word — "muskuraakar" (59): `const smile = t > WT(59) - .05;` then `eyes: smile ? 'happy' : 'dot', mouth: smile ? 'grin' : 'soft', tilt: smile ? -.08 : .04` and `if (smile) sparkles(x, t, 540, 1150, 230, 12, 21);`

## Reactions
```js
// sour: squint + pucker + head shake + squiggles round the head
put(x, 'shabari', 540, 1540, 1, { /* arms… */ berryR: 'sour', eyes: 'squint', mouth: 'pucker', brows: 'worry', tilt: sw(t, 4, .07) }, t);
sourLines(x, 540, 1540 - 385, 85, t, ramp(lt, 0, .2));
// shock: the "!" pops just before the word "chaunk" (54)
put(x, 'lakshman', 540, 1545, 1, { eyes: 'wide', mouth: 'O', brows: 'up', L: [120, 50], R: [120, 50], tilt: -.05, bob: 0 }, t);
exclaim(x, 650, 1060, .65, ramp(t, WT(54) - .25, WT(54)));
// joy: hops, arms up, happy tears, a burst in the first .8 s
const j = -Math.abs(Math.sin(lt * 7)) * 34;
put(x, 'shabari', 480, 1530, 1.1, { L: [138 + sw(t, 3, 8), 22], R: [138 - sw(t, 3, 8), 22], eyes: 'happy', mouth: 'grin', jump: j, tilt: sw(t, 2, .06), tear: 1 }, t);
burst(x, lt / .8, 480, 1530 - 420 * 1.1, 12, 330, 5);
// love: hearts rising in a loop
for (let i = 0; i < 4; i++) { const p = ((lt + i * .5) % 2) / 2; heart(x, 420 + i * 80, 1100 - p * 200, .9 + i * .1, Math.sin(p * Math.PI)) }
```

## Repeating action: sweeping (a looped reach works the same with `(lt % 1.05) / 1.05`)
```js
const s = sw(t, .9, 1);                                              // −1…1 swing
put(x, 'shabari', 500, 1540, 1.1, { L: { to: [30 + s * 30, -235] }, R: { to: [75 + s * 45, -155] }, broom: ['L', 'R'], look: .5, lookY: .8, tilt: .1 + s * .04, walk: t * 3 }, t);
leaves(x, t, 5.2, 500 + 230 + s * 60, 1540, 12, 2);                  // 5.2 = a moment inside this shot
```

## Arrival: two figures walk up the path towards us (crossfade in, glow, sparkles)
```js
{ t0: 15.22, t1: 16.3, xf: .3, draw(x, lt, t, d) {                    // 38 "Phir" — time has passed
    const c = camAt(lt, d, [640, 1230, 1.32], [630, 1270, 1.45]), p = lt / d;
    frame(x, t, 'day', 'path', c, { bokeh: 1.4 }, x => {              // far figure first (smaller s, smaller Y)
      put(x, 'lakshman', lerp(735, 700, p), lerp(1330, 1390, p), lerp(.6, .68, p), { walk: t * 7, mouth: 'smile', look: -.2, L: [14 + sw(t, 1.1, 10), -10], R: [14 - sw(t, 1.1, 10), -10] }, t);
      put(x, 'ram', lerp(585, 560, p), lerp(1350, 1430, p), lerp(.64, .74, p), { walk: t * 7 + 1, mouth: 'smile', eyes: 'soft', L: [14 - sw(t, 1.1, 10), -10], R: [14 + sw(t, 1.1, 10), -10] }, t);
      sparkles(x, t, 620, 1100, 260, 12, 12);
    });
} },
```

## Three figures, one acts on a word — "aage" (50). This is ep01's cover frame (t 18.6)
```js
const fw = ramp(t, WT(50) - .2, WT(50) + .3);                         // camera: [620, 1270, 1.32] → [640, 1262, 1.42]
frame(x, t, 'day', 'hut', c, {}, x => {
  put(x, 'lakshman', 905, 1480, .98, { mouth: 'soft', look: -.6, L: [10, -6], R: [10, -6] }, t);
  put(x, 'ram', 740, 1525, 1.04, { mouth: 'smile', eyes: lt > 1.5 ? 'soft' : 'dot', look: -.75, tilt: -.06 }, t);
  put(x, 'shabari', 420, 1530, 1.04, { L: { to: [lerp(20, 45, fw), lerp(-200, -222, fw)] }, R: { to: [lerp(110, 140, fw), lerp(-205, -228, fw)] }, basket: { at: 'both', s: .82 }, eyes: 'happy', mouth: 'smile', look: .6, tilt: .08 + fw * .08 }, t);
});
```

## The moral: dusk, diyas along the path, namaste
```js
{ t0: 25.7, t1: 29.6, xf: .5, draw(x, lt, t, d) {                     // 64 "Kyunki" … 70 "hain."
    const c = camAt(lt, d, [605, 1250, 1.72], [560, 1160, 1.12]);
    frame(x, t, 'dusk', 'hut', c, { bokeh: 1.3, motes: 1 }, x => {
      const [Lp, Rp] = pathEdges();                                   // 10 diyas down each edge of the path, bigger when nearer
      for (let i = 0; i < 10; i++) { const u = .12 + i * .085, idx = u * (Lp.length - 1), k = idx | 0, f = idx - k; const P0 = Lp[k], P1 = Lp[Math.min(k + 1, Lp.length - 1)], Q0 = Rp[k], Q1 = Rp[Math.min(k + 1, Rp.length - 1)];
        const sY = lerp(P0[1], P1[1], f), sc = .45 + (sY - 1080) / 1400;
        diya(x, t, lerp(P0[0], P1[0], f) - 20, sY, sc, i); diya(x, t, lerp(Q0[0], Q1[0], f) + 20, lerp(Q0[1], Q1[1], f), sc, i + 5) }
      diya(x, t, 160, 1265, .7, 2); diya(x, t, 440, 1265, .7, 3);     // two at the hut door
      put(x, 'shabari', 390, 1455, .82, { ...namaste, eyes: 'happy', mouth: 'smile', look: .4 }, t);
      put(x, 'lakshman', 820, 1435, .8, { ...namaste, eyes: 'soft', mouth: 'smile', look: -.3 }, t);
      put(x, 'ram', 615, 1460, .84, { R: { to: [128, -300], up: 1 }, L: [10, -6], eyes: 'soft', mouth: 'smile' }, t);   // blessing hand
      sparkles(x, t, 600, 950, 420, 18, 41);
    });
} },
```

## Timeline, captions, keywords (71 tokens, 29.6 s, 16 shots; `xf` only on shots 3, 10, 16)
```js
// shot starts (token): 0 · 6 "intezaar" · 10 "Ram" · 12 "Har" · 17 "aur" · 20 "ber" · 23 "Par" · 29 "Khatta" · 32 "meetha" · 38 "Phir" · 43 "Ram" · 46 "Shabari" · 53 "Lakshman" · 56 "Par" · 60 "har" · 64 "Kyunki"
const CHUNKS = captionChunks([
  [0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12, 13], [14, 15], [16, 16], [17, 18], [19, 20], [21, 22],   // "Shabari ne" · "poori umr" …
  [23, 24], [25, 26], [27, 28], [29, 29], [30, 31], [32, 32], [33, 35], [36, 37], [38, 40], [41, 42], [43, 45],   // [29, 29] "Khatta" · [32, 32] "meetha"
  [46, 47], [48, 49], [50, 52], [53, 53], [54, 55], [56, 58], [59, 59], [60, 61], [62, 63], [64, 65], [66, 67], [68, 68], [69, 70],   // moral: "Kyunki Bhagwan" · "swaad nahi," · "bhaav" · "dekhte hain."
]);
const KEY = new Set([0, 6, 10, 20, 25, 29, 32, 33, 43, 46, 48, 53, 54, 57, 59, 65, 68]);
```
