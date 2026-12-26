# Pinkatha — style card (the rules an agent needs to stage a reel)

**Pinkatha** = a story told by **pin-shaped cartoon figures** (round head on a tall capsule body, rubber-hose arms, dot eyes, thick plum outline) in a **golden-hour purple-and-peach world**. Calm, sweet, devotional; funny only through small reactions. Canvas 1080×1920, 30 fps, all drawn in code.
Look once at `refs/look.jpg` (one frame per shot of ep01). Full bible (colours, rig, cover / type spec): `docs/style-bible.md` — open it **only** when you add a character, set, prop or colour.

## 1. The look — 8 rules (never break)
1. **Pin silhouette.** Head circle directly on a capsule body: no neck, shoulders, fingers or nose. Women = one saree capsule to the ground; men = torso + dhoti + stick shins.
2. **Thick plum outline** (`C.ink`) on everything. Never black, never thin.
3. **Tiny face in a big head.** Dot eyes, brow dashes, small mouth. Emotion = `eyes` + `brows` + `mouth` + arms.
4. **Rubber-hose arms** with a ball hand; smooth bends, never sharp.
5. **Low sun behind-left.** Warm rim left, purple shade right — built into every figure; add no shading.
6. **Golden-hour world.** Lilac → pink → peach sky, outlined clouds, teal palms, purple ground, stone path in one-point perspective, bamboo fences, petal confetti. Night (`'dusk'`) only for the ending.
7. **Soft photo finish.** Blurred background in close-ups, bokeh, motes, bloom, grain.
8. **Plain white captions.** Poppins ExtraBold, dark edge, 1–3 words, low at y 1265. Only accent: gold `#ffd23a` (keywords, cover).

Deities never look silly: Ram stays calm (`eyes: 'soft'`, `mouth: 'smile'`); humour comes from Lakshman, side characters or animals.

## 2. Staging numbers
- World = screen at zoom 1. With camera `c = {x, y, z}`: **screen y = 960 + (worldY − c.y) · z**, screen x = 540 + (worldX − c.x) · z.
- Horizon y 1080, path vanishes at x 600. Default path (`'hut'`, `'path'`): centred x ≈ 575, 280 px wide at y 1400, 420 at y 1700. `'hut'`: hut on the left (door ≈ x 180, y 1250) — figures at x ≥ 360. `'ber'`: tree at x 720 (fruit y 620–1080), path shifted left (x ≈ 340).
- **Feet Y 1400–1650** (singles ≈ 1510–1560, groups 1430–1530). Bigger Y = nearer.
- **The caption sits at screen y 1265, over the body. Every face (head circle) must end above screen y ≈ 1150**; in a close-up it lands just under the chin. Head centre = feet Y − 385 · s, radius 80 · s.
- No head or crown cut by the top edge.
- Scale `s` .8–1.2 (far walkers .6–.75). **Close-ups are made with the camera, never with `s`.**

## 3. Shots and camera
- **10–16 shots per 30 s, about one per sentence, 1.2–3.5 s each** (a quick reaction ≥ .9 s; the moral ≥ 3 s).
- **Hard cuts are the default** (automatic small punch-in). Crossfade `xf: .3–.5` only for time passing ("Phir ek din…"), a dream, and into the dusk finale.
- Every shot: **one camera move** (5–15 % zoom change or a small pan; close-ups push slowly) **plus one action or expression change that starts on a word**. Bob and blink are built in; add `tilt: sw(t, .3, .03)`.
- Never the same framing twice in a row: wide → medium → close → wide.
- Moral shot = last, `'dusk'`, pull-back, widest and calmest, diyas along the path, everyone in `namaste`.

| framing | zoom z | camera centre y (feet ≈ 1510–1545) | `o` |
|---|---|---|---|
| wide | 1.1–1.45 | 1180–1330 | `{}` |
| medium (waist-up / two figures) | 1.7–2.1 | 1140–1275 | one figure: `{ dof: 2–5, noFg: 1 }` |
| close-up (face) | 2.8–3.4 | feet − 300 (1225–1255) | `{ dof: 7–8, noFg: 1 }` |
| finale pull-back | 1.7 → 1.1 | 1250 → 1160 | `{ bokeh: 1.3, motes: 1 }` |
Camera x ≈ the main figure's X (close-ups exactly).

## 4. A shot — the fixed pattern
```js
const SHOTS = [
  { // 1 — <what we see; the action and its word>
    t0: 0, t1: WT(6), draw(x, lt, t, d) {            // lt = seconds since t0, t = global seconds, d = shot length
      const c = camAt(lt, d, [520, 1260, 1.3], [570, 1290, 1.45]);   // 1 camera: [x, y, zoom] start → end
      const hi = ramp(t, WT(4) - .2, WT(4) + .2);                    // 2 the action, 0→1 on a word
      frame(x, t, 'day', 'hut', c, {}, x => {                        // 3 world, figures (back to front), then effects
        put(x, 'shabari', 660, 1510, 1.02, { ...clasp, look: .7, mouth: hi > .5 ? 'smile' : 'soft' }, t);
        sparkles(x, t, 660, 1100, 220, 10, 9);
      });
    }
  },
  { t0: WT(6), t1: EPISODE.duration, xf: .5, draw(x, lt, t, d) { /* … */ } },   // xf = crossfade into this shot; none = hard cut
];   // tile 0…EPISODE.duration: each t0 = previous t1 = a word start
const CHUNKS = captionChunks([[0, 1], [2, 3], [4, 5] /* … */]);   // [firstToken, lastToken]
const KEY = new Set([0, 4]);                                      // keyword token indexes
```
- **Captions:** chunks of **1–3 words** (ideally 2), break after punctuation, every token once and in order; names, punch words and long words (≥ 9 letters) alone (`[29, 29]`). Position, size and look are fixed — chunks take no options. `KEY` ≈ 1 token per 2 chunks (names, the sensory word, the turn word, the moral's contrast pair); shown in gold only with `captions.mode: "keywords"` in `episode.json` (default `"plain"`; `"karaoke"` = spoken word gold).

## 5. Kit calls (all global; `x` = canvas context)
**Time / maths** — `WT(i)` start of token i · `ramp(t, a, b)` eased 0→1 between two times · `keys(t, [[t0, v0], [t1, v1]…])` · `ease easeOut easeBack(p)` · `lerp(a, b, p)` · `clamp(v)` · `sw(t, freq, amp, phase)` sine wobble · `RNG(seed)` · `TAU` `W` `H` · `C` palette.
**Camera** — `camAt(lt, d, [x, y, z], [x, y, z], easing = ease)` → `c`; shake: `c.x += sw(t, 13, px)`.
**World** — `frame(x, t, set, ground, c, o, x => {…})` draws world, your callback, bokeh, foreground fronds, motes. `set` `'day'` | `'dusk'` · `ground` for day: `'hut'` (hut left + path) · `'path'` (path only) · `'ber'` (ber tree, path left) · `'river'` (riverbank path left + Ganga water right) · `'setu'` (ocean shore + stone bridge); for dusk: `'hut'` · `'river'` · `'setu'` · `o` (at least `{}`): `dof` 0–8 background blur · `noFg: 1` no fronds · `bokeh` 0–1.4 (default 1) · `motes` 0–1 (default .8).
`pathAt(Y)` → `[centreX, width]`, `pathEdges()` → `[leftPts, rightPts]` of the default path · `riverBank(x, P)` Ganga shoreline helper · `setuStones(x, P)` baked stone causeway stones · `palaceCourtyard(x, P)` baked Ayodhya palace terrace (`'palace'` ground in `day` and `dusk`) · `swarnaMahal(x, X, Y, s, P, glow)` golden village palace replacing the mud hut (`'swarna'` ground in `day` and `dusk`) · `mountainPeak(x, P)` Himalayan mountain range & glowing herbs (`'mountain'` ground in `day` and `dusk`; `'path'` also baked at `dusk`) · `kailashPeak(x, P)` snow-capped Kailash meditation terrace (`'kailash'` ground in `day` and `dusk`) · `oceanShore(x, P)` shimmering Ksheer Sagar ocean horizon & sandy shore (`'ocean'` ground in `day` and `dusk`) · `mandaraPeak(x, t, X, Y, s, swirl, ropeY)` churning Mandarachal mountain + coiled Vasuki serpent · `divineAsan(x, X, Y, s)` two-seater gold-and-maroon royal seat · `throne(x, X, Y, s = 1, o = {})` royal Ayodhya singhaasan (`o.padukas`) · `diya(x, t, X, Y, s = 1, phase = 0)` glowing oil lamp (dusk) · `boat(x, t, X, Y, s = 1, o = {})` wooden ferry on river.

**Characters** — `put(x, who, X, Y, s, pose, t)`: feet at (X, Y); `pose` is required (`{}` minimum), **always pass `t`**. Returns `{ L, R, head }`: world points of the hands and head centre.
| `who` | height at s 1 | look |
|---|---|---|
| `'shabari'` | 500 | old woman, saffron saree + hood, white hair |
| `'ram'` | 600 with mukut | sky-blue, gold dome crown, yellow dhoti, bow |
| `'lakshman'` | 520 | pointed crown, moustache, red dhoti, bow + quiver |
| `'daadi'` | 500 (395 seated) | grandmother storyteller, rose saree, glasses |
| `'bacchi'` | 490 (385 seated) | little girl, frock, pigtails; use `eyes: 'big'` |
| `'sita'` | 520 | coral-gold saree, dark hair bun, small gold tiara |
| `'kevat'` | 490 | humble boatman, earthy dhoti, red headband & shoulder gamchha |
| `'vanar'` | 490 | monkey helper, peach-brown fur, curled tail, red dhoti (`boulder`) |
| `'bharat'` | 540 | younger brother Bharat, earthy dhoti, saffron shoulder drape, `jata` topknot (`paduka`) |
| `'krishna'` | 600 | blue complexion, yellow dhoti, gold mukut with peacock feather (`morpankh`), serene smile |
| `'sudama'` | 510 | humble sage-friend, earthy dhoti, worn shoulder cloth, `shikha` tuft (`potli`) |
| `'hanuman'` | 560 | heroic golden-furred vanar, red dhoti, beads, pointed gold crown, tilak (`parvat`) |
| `'shiva'` | 540 | Lord Shiva, crescent moon & `jata` (`trishulBack`), 3-line ash tripundra, ochre dhoti |
| `'parvati'` | 520 | Mata Parvati, crimson-gold saree, dark hair bun, gold tiara |
| `'kartikeya'` | 540 | elder son Kartikeya, teal dhoti, pointed crown, beads |
| `'ganesh'` | 520 | plump child Ganesha, elephant ears & curved trunk, ivory tusks, yellow dhoti, gold crown |
| `'indra'` | 600 | king of devas Devraj Indra, dome crown, moustache, royal indigo dhoti (`vajra`) |
| `'yashoda'` | 520 | Mother Yashoda, warm saffron-coral saree, dark hair bun, earrings, maternal smile |
| `'balram'` | 540 | elder brother Balram, sky-blue dhoti, red headband, beads, tilak |
| `'asura'` | 540 | churning danav/asura, sage-teal skin, maroon dhoti, pointed crown, horns, fangs, moustache |
`gilahri(x, X, Y, s, p, t)` draws cute upright squirrel (`stripes: 0..1`, `armsUp`, `eyes`, `tilt`, `jump`, `flip`) · `mayoor(x, X, Y, s, p, t)` draws peacock mount (`fly: 1`, `jump`, `flip`) · `gau(x, X, Y, s, p, t)` draws gentle Braj cow (`tilt`, `flip`).

Pose keys (all optional; figure-local units: origin = feet, up = negative, 1 unit = 1 px at s 1; shoulders [±50, −292], hand-to-mouth [±35, −318], chest y −235):
- `L`, `R` — screen-left / right arm: `{ to: [x, y], up: 0|1 }` hand target (reach ≤ 123 from the shoulder; `up: 1` = elbow up: wave, salute, shading eyes) **or** `[shoulderDeg, elbowDeg]` (`[10, -6]` hanging = default; `[138, 22]` raised in joy; `[120, 50]` thrown up in shock). Presets to spread: `...namaste` (palms together at the chest), `...clasp` (hands clasped low).
- `eyes`: `'dot'` (default) · `'happy'` ^ ^ · `'soft'` closed, serene · `'squint'` > < · `'wide'` shock · `'lid'` half-closed · `'big'` child
- `brows`: `'calm'` (default) · `'up'` · `'worry'` — `mouth`: `'smile'` (default) · `'soft'` · `'grin'` · `'O'` · `'o'` · `'pucker'` · `'chew'` (animated)
- `look`, `lookY` −1…1 eye direction · `tilt` head, radians (±.12) · `bob` px (overrides the idle bob) · `walk: t * 7` walking legs · `jump` px (negative = up) · `flip: 1` mirror · `tear: 1` · `sit: 1` cross-legged · `lie: 1` lying horizontally unconscious · `armsBack: { L: 1, R: 1 }` arm behind the body
- Held props: `basket: { at: 'L' | 'R' | 'both' | [x, y], s: .85 }` · `broom: ['L', 'R']` (held by both hands) · `oar: ['L', 'R']` · `bowl: { at: 'both'|'L'|'R', s, glow }` · `boulder: { s }` · `paduka: { at: 'both'|'L'|'R', s, glow }` · `potli: { at: 'both'|'L'|'R', s, glow }` · `parvat: { s, glow }` · `govardhan: { at: 'L'|'R', s, glow }` · `vajra: 'L'|'R'` · `vish: { at: 'both'|'L'|'R', s, glow }` · `kalash: { at: 'both'|'L'|'R', s, glow }` · `berryL` / `berryR`: `1` or `'sour'`. Loose prop: `berry(x, X, Y, r = 11, sour)` · `waterBowl(x, X, Y, s, glow)` · `setuBoulder(x, X, Y, s)` · `padukaPair(x, X, Y, s, glow)` · `potli(x, X, Y, s, glow)` · `sanjeevaniPeak(x, X, Y, s, glow)` · `govardhanPeak(x, X, Y, s, glow)` · `vajra(x, X, Y, s, glow)` · `vishOrb(x, X, Y, s, glow, t)` · `amritKalash(x, X, Y, s, glow)` (plus Shiva pose `beforeNeelkanth: 1`, `neelkanthGlow: 0..1`).

**Effects** (inside the `frame` callback, world coords) — `sparkles(x, t, cx, cy, spread, n = 14, seed = 1, k = 1)` divine / happy glints · `burst(x, p, cx, cy, n = 12, R = 300, seed = 3)` arrival, p 0→1 · `heart(x, X, Y, s, alpha)` · `thoughtBubble(x, X, Y, R, p)` p = pop-in 0→1 · `exclaim(x, X, Y, s, p)` gold "!" · `sourLines(x, X, Y, R, t, alpha)` green squiggles round a head · `leaves(x, t, t0, cx, cy, n, seed)` swept leaves from time t0 · `sparkle(x, X, Y, R, alpha)` one glint · `shilaStone(x, X, Y, s, glow)` glowing stone · `sandDust(x, t, cx, cy, n, seed)` rolling sand particles · `stormRain(x, t, intensity, dryBox)` falling rain lines · `cosmosPortal(x, t, X, Y, R, p)` shining universe orb with sun, moon, stars, mountains & Gokul · `halahal(x, t, cx, cy, intensity, spread)` emerald-purple toxic Halahal fumes. After `frame` (screen space): `flash(x, p)`.
Bloom, vignette, grain, fades, captions: added by the runtime — never call them.

## 6. Mistakes that cost a re-render
- Face at screen y 1150–1330 → the caption covers it (formula in §2).
- A close-up without `dof` + `noFg: 1`; a figure scaled up instead of a camera zoom.
- A crossfade on every cut → mushy; this style cuts hard.
- `'dusk'` with `'path'` / `'ber'` → crash. Missing `{}` for `o` or the pose → crash; missing `t` in `put` → frozen figure.
- Arm target out of reach or on the wrong side; mirroring with `x.scale(-1, 1)` instead of `flip: 1`.
- Several figures acting at once → one acts, the others hold a pose and `look` at it.
- `Math.random()` / `Date` → frames differ between renders (`./rk check` fails).
- Shot `t0` not on a word start → actions feel late: `t0: WT(i)`, action `ramp(t, WT(i) - .2, WT(i) + .2)`.

## 7. Need something the kit doesn't have?
**Best fit, not more, not less.** Use what the kit has when it truly is the role. Make a variant (options, colours, an accessory) when that makes an existing one right. Build new only when nothing fits — and then build it properly: something seen close gets the same rig, proportions, line weight and detail as its neighbours; a small prop or a far background figure stays simple. Never fake a distinct or named character with a different one.
Don't build characters, sets or props inside `shots.js`. Follow `docs/style-bible.md` §11 and the nearest existing function: **character** = a new `SPEC` entry in `engine/kit/chars.js` (recolour `sareeCol` / `dhoti`, add an accessory function like `crown()`); **set** = a new bake line in `buildWorlds()` in `engine/kit/world.js` (`groundBase` + pieces in `PAL` colours); **prop / effect** = a function in `chars.js` / `fx.js`, outlined with `ink(x, 5)`, coloured from `C`, deterministic in `t`. Then add one line in §5 above and the spec in the bible; for a character also add it to `engine/test.html` and run `./rk lineup`.
After building: add a new character to `engine/test.html`, run `./rk lineup`, look once at `refs/characters-small.jpg` — it must match its neighbours before you stage it. `./rk check` warns about colours outside the palette and kit functions missing from this card.
