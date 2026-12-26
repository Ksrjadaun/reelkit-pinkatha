# Pinkatha — style bible

**Pinkatha** ("pin" + *katha*, story) = mythology stories told by **pin-shaped cartoon figures** in a **golden-hour, purple-and-peach world**. One tall pin silhouette per character (round head on a capsule body), rubber-hose arms, dot eyes, a thick plum ink line, warm rim light, purple shadows, petal confetti, and plain white bold captions. Calm, sweet, devotional; funny only through small reactions.

![hero](../refs/hero.jpg)

This is the complete reference. **Agents staging an episode read the short `STYLE.md` card instead** and open this file only when adding a character, set, prop or colour — then match the nearest existing element and **add the new rule here** (plus one line in `STYLE.md`).


Reference stills with what is spoken / shown / played at each one: [refs/stills/INDEX.md](../refs/stills/INDEX.md).

---

## 1. Look DNA (the 8 things that make it Pinkatha)
1. **Pin silhouette.** Head circle (r 80) sits directly on a tall capsule body; no neck, no visible shoulders. Height ≈ 5 head radii. Men: torso capsule + dhoti ending in two rounded legs and **stick shins**. Women: one saree capsule to the ground.
2. **Thick plum ink outline** on everything — `#1c1228`, 7 px on characters at scale 1 (4–6 px on props, 6–10 px on bubbles). Never pure black.
3. **Dot eyes + dash brows.** Faces are tiny in a big head: two filled dots, two short thick brow dashes, a small mouth. No noses (except Lakshman's moustache area), no pupils, no eyelashes.
4. **Rubber-hose arms.** Thin (≈ 14 px) smooth tubes with a round hand ball; elbows bend smoothly via IK, never sharp.
5. **Cel shade + rim light.** Warm peach rim on the left edge, cool purple shade band on the right third (`celShade`). Light always comes from the low sun behind-left.
6. **Golden-hour world.** Lilac → pink → peach sky, outlined flat clouds, teal palms, purple-violet ground, a stone-slab path in strong one-point perspective (vanishing point x 600, horizon y 1080), bamboo fences, petal confetti.
7. **Soft photographic finish.** Depth of field on backgrounds (far layers pre-blurred, `dof` option), bloom 0.34, purple vignette, film grain, drifting bokeh and motes.
8. **Plain white captions.** Poppins ExtraBold, white, thin dark stroke, soft drop shadow, 1–3 words, centred at y 1265.

## 2. Palette
![palette](../refs/palette.png)

Source of truth: `engine/kit/core.js → C` (characters) and `engine/kit/world.js → PAL.day / PAL.dusk` (sets). `engine/palette.json` mirrors them for the card (`./rk palette`).

| token | hex | use |
|---|---|---|
| `C.ink` | `#1c1228` | every outline, hair, eyes, mouths |
| `C.skin` / `skinSh` | `#f9dcc0` / `#e8c0a0` | Shabari, Lakshman skin (cream, not brown) |
| `C.ram` / `ramSh` | `#4f8fe6` / `#3a6cc2` | Ram's skin (sky blue) |
| `C.saffron` / `saffronDk` / `saffronLt` | `#ef8f2c` / `#d36a1e` / `#ffc15a` | Shabari's saree + pallu |
| `C.yellow` / `yellowDk` | `#f6c429` / `#d99a12` | Ram's dhoti, sashes |
| `C.red` / `maroon` / `maroonDk` | `#e2463a` / `#9c2338` / `#6a1428` | Lakshman's dhoti, saree border |
| `C.gold` / `goldDk` / `gem` | `#f7c63a` / `#d39219` / `#e0283a` | crowns, jewellery |
| `C.hairW` / `hairWsh` | `#f2eef4` / `#cfc6d6` | white hair (elders) |
| `C.berry` / `berryHi` | `#d7202e` / `#ff8a8a` | ber fruit |
| `C.wood` / `woodDk`, `C.basket` / `basketDk` | browns | props |
| day sky | `#5b4b9c → #9a6fb4 → #df93ae → #f6b68a → #ffd39a` | golden hour |
| dusk sky | `#0e0f33 → #1d1c55 → #3a2a6e → #6a3f84` | night ending |
| caption hot / badge | `#ffd23a` | keyword + karaoke highlight, cover badge, cover hot word |

Rules: no pure black, no pure white fills (except caption text and eye glints), no neon greens/cyans. New colours must sit between existing ones in hue and value.

## 3. Characters
![characters](../refs/characters.png)

### Rig (engine/kit/chars.js)
Local units, **feet at (0,0), up is negative**, drawn at scale `s` by `put()`.

| constant | value | meaning |
|---|---|---|
| `HEAD_Y` | −385 | head centre |
| `HR` | 80 | head radius |
| `SH_Y`, `SH_X` | −292, ±50 | shoulder joint |
| `LA`, `LB` | 64, 60 | upper / lower arm length |
| `LINE` | 7 | outline width at scale 1 |

Body: torso/saree from y −330 to 0 (women) or torso −330…−190 + dhoti −200…−56 + shins to 0 (men). Hands = circles r 10 in the arm colour.

### Specs (`SPEC` in chars.js)
| id | look | accessories |
|---|---|---|
| `shabari` | cream skin, saffron saree capsule with maroon border + sash, **saffron pallu hood over the head**, white hair parting at the front, red bindi | basket, broom, ber |
| `ram` | **sky-blue skin**, yellow dhoti, yellow sash + bead mala, long black hair behind the shoulders | **gold dome mukut** (tall, banded, red jewel, gold finial), tilak, gold earrings, bow on back |
| `lakshman` | cream skin, red dhoti with maroon shade | pointed gold crown, curled moustache, tilak, earrings, bow + quiver on back |
| `daadi` / `bacchi` | elder: rose saree + pallu hood (`sareeCol/sareeDk/borderCol`), round gold `glasses`; child: A-line `frock`, `kidHair` pigtails, `head: 1.18`, eyes `big` | pose `sit: 1` = cross-legged lap on the ground (promo/daadi.html) |
| `sita` | cream skin, coral-gold saree (`#e98052`/`#c25144`, gold border), dark hair + back bun, small gold tiara, earrings (no hood) | clasp, namaste |
| `kevat` | cream skin, earthy brown dhoti (`#c77c45`), red shoulder gamchha + headband | `oar`, `bowl`, `waterBowl`, `sit: 1` |
| `vanar` | peach-brown face/ears (`#f6b68a`/`#c77c45`), red dhoti, curled monkey tail | `boulder` |
| `bharat` | cream skin, earthy dhoti, saffron shoulder drape, `jata` topknot, tilak | `paduka` (`padukaPair`) |
| `krishna` | blue skin, yellow dhoti, gold mukut with peacock feather (`morpankh`), beads | — |
| `sudama` | cream skin, earthy dhoti, pale cotton cloth, `shikha` tuft, tilak | `potli` (tied rice bundle) |
| `hanuman` | golden-peach fur, red dhoti, pointed crown, beads, curled tail, tilak | `parvat` (`sanjeevaniPeak` glowing herb mountain), `lie: 1` |
| `shiva` | cream skin, ochre tiger dhoti, `jata` + crescent moon, 3-line tripundra, neelkanth throat | `trishulBack` on back |
| `parvati` | cream skin, crimson-gold saree (`#e2463a`/`#9c2338`, gold border), hair bun, gold tiara | `clasp`, `namaste` |
| `kartikeya` | cream skin, peacock-teal dhoti (`#1f5c66`/`#3b4f82`), pointed crown, beads | `mayoor(x, X, Y, s, p, t)` peacock mount |
| `ganesh` | warm peach skin, yellow dhoti, elephant ears & trunk, tiny tusks, pointed crown | child proportion `s ~ .74–.85` |
| `indra` | cream skin, royal indigo dhoti (`#5b4b9c`/`#3a2a6e`), dome crown, moustache, beads | `vajra` lightning mace |
| `yashoda` | cream skin, saffron-coral saree (`#ef8f2c`/`#c25144`, gold border), hair bun, earrings | `clasp`, `namaste` |
| `balram` | cream skin, sky-blue dhoti (`#5c96c9`/`#3b4f82`), red headband, hair, beads, tilak | — |
| `asura` | sage-teal skin (`#7ba690`), maroon dhoti (`#9c2338`/`#6a1428`), horns, fangs, moustache, pointed crown | Samudra Manthan |
| `gau(x, X, Y, s, p, t)` | gentle Braj cow (`#fff4dc` with warm brown patch, gold horns & bell) | `tilt`, `flip` |
| `gilahri(x, X, Y, s, p, t)` | cute upright squirrel (~180 px tall at s=1, plum outline `#1c1228`, fluffy tail, cream belly) | `stripes: 0..1`, `armsUp`, `eyes`, `flip` |

### Pose options — `put(x, who, X, Y, s, p, t)`
`p` keys (all optional):
| key | values | effect |
|---|---|---|
| `L`, `R` | `[a1, a2]` degrees (shoulder, elbow) **or** `{to: [x, y], up: 0/1}` IK target in local units | arm pose; `up:1` makes the elbow point up (salute, shading eyes) |
| `eyes` | `dot` (default) · `happy` (^ ^) · `soft` (closed arcs, serene) · `squint` (> <) · `wide` (shock rings) · `lid` (half-closed) | |
| `brows` | `calm` (default) · `up` (hopeful/surprised) · `worry` | |
| `mouth` | `soft` · `smile` · `grin` · `O` (shock) · `o` (small) · `pucker` (sour) · `chew` | |
| `look`, `lookY` | −1…1 | eye direction |
| `tilt` | radians (±0.1) | head tilt |
| `bob` | px | override idle bob |
| `walk` | phase (radians, e.g. `t * 7`) | walking legs |
| `jump` | px (negative = up) | hop |
| `flip` | 1 | mirror (face left) |
| `tear` | 1 | falling tears |
| `armsBack` | `{L:1, R:1}` | draw arm behind body |
| `basket` | `{at: 'L' \| 'R' \| 'both' \| [x,y]}` | basket of ber |
| `broom` | `['L','R']` | broom held by both hands |
| `berryL`, `berryR` | `1` or `'sour'` | ber in hand |
`put` returns `{L, R, head}` in screen coordinates — use them to attach effects (sparkles at a hand, sour lines at the head).

Presets (engine/kit/world.js): `namaste` (palms together at chest), `clasp` (hands clasped low). Spread them: `{...namaste, eyes: 'soft'}`.

Scale guide: wide shot `s` 0.8–1.0, medium 1.0–1.2, close-ups by **camera zoom** (2.8–3.4), not by character scale.

### Acting rules
- Idle: built-in bob + blink every ~2.7–4 s (seeded per character). Add a slow `tilt: sw(t, .3, .03)` sway.
- One expression change per shot, on a word: `eyes: t > WT(32) ? 'happy' : 'dot'`.
- Reactions are small and cute: squint + pucker for sour, wide + O + `brows: 'up'` for shock, soft eyes + smile for love.
- Deities never look silly. Ram: calm, soft eyes, gentle smile; humour comes from Lakshman or animals.

## 4. Sets (engine/kit/world.js)
Sets are baked once (`buildWorlds()`) into big offscreen layers (1560 × 2600, origin −240, −340) and drawn with parallax.

| call | what |
|---|---|
| `frame(x, t, set, ground, c, o, chars)` | **use this in every shot**: world + characters (callback) + bokeh + foreground + motes |
| `drawWorld(x, t, set, ground, c, o)` | sky → (stars + moon at dusk) → far layer (parallax 0.3) → mid (0.6) → ground (1.0) |
| `set` | `'day'` (golden hour) · `'dusk'` (night) |
| `ground` | `'hut'` (hut on the left, path) · `'path'` (path only) · `'ber'` (ber tree, path shifted left) — dusk has `'hut'` |
| `o` | `{dof: 0–6 (background blur), noFg: 1 (hide foreground fronds), bokeh: 0–1.3, motes: 0–1}` |
| `drawFore(x, c, set, o)` | foreground fronds (parallax 1.3) |
| `pathEdges()` → `[Lp, Rp]`, `pathAt(Y)` → `[x, width]` | place props along the perspective path (diyas in the finale) |
| `hut(x, X, Y, s, P, glow)`, `berTree`, `palm`, `roundTree`, `cloud` | set pieces (used inside bake functions) |
| `diya(x, t, X, Y, s, ph)` | animated oil lamp with glow |
| `riverBank(x, P)` | baked Ganga shoreline (`'river'` ground in `day` and `dusk`) |
| `palaceCourtyard(x, P)` | baked Ayodhya palace flagstones + crimson carpet + sandstone arch (`'palace'` ground in `day` and `dusk`) |
| `swarnaMahal(x, X, Y, s, P, glow)` | golden village palace on the `'hut'` horizon path (`'swarna'` ground in `day` and `dusk`) |
| `mountainPeak(x, P)` | Himalayan Dronagiri jagged mountain horizon + glowing herbs (`'mountain'` ground in `day` and `dusk`; `'path'` at `dusk`) |
| `kailashPeak(x, P)` | snow-capped Kailash meditation terrace (`'kailash'` ground in `day` and `dusk`) |
| `oceanShore(x, P)` / `mandaraPeak(x, t, X, Y, s, swirl, ropeY)` | shimmering Ksheer Sagar ocean horizon & shoreline (`'ocean'` ground in `day` and `dusk`) + churning Mandarachal & Vasuki |
| `vishOrb(x, X, Y, s, glow, t)` / `amritKalash(x, X, Y, s, glow)` | Halahal poison flame sphere (`vish`) & golden nectar pot (`kalash`) |
| `divineAsan(x, X, Y, s)` | two-seater carved gold & crimson royal seat |
| `throne(x, X, Y, s, o)` | royal Ayodhya singhaasan prop (`o.padukas`) |
| `boat(x, t, X, Y, s, o)` | wooden ferry (`C.wood`, width ~440 at s=1) floating on Ganga (`o.passengers(x)` draws passengers on deck) |
| `oar(x, a, b)` / `waterBowl(x, X, Y, s, glow)` | held wooden oar (`oar: ['L','R']`) & brass foot-washing vessel (`bowl: {at:'both', s, glow}` or loose `waterBowl`) |
| `setuStones(x, P)` / `setuBoulder(x, X, Y, s)` | baked stone bridge causeway (`'setu'` ground in `day`/`dusk`) and carried rounded boulder prop (`boulder: {s}`) |
| `stars(x, t)`, `moon(x, c)` | night sky |

Composition rules: horizon at y 1080, path vanishes at x 600. Characters stand on the path or beside it with their feet between y 1400 and 1650 on wide shots. Keep the sky busy (clouds) but the area behind faces simple.

## 5. Camera
`const c = camAt(lt, d, [x, y, zoom], [x, y, zoom])` — world point (x, y) at the screen centre, eased over the shot.

| framing | zoom | centre y (feet at ~1510) | notes |
|---|---|---|---|
| wide / establishing | 1.1–1.3 | 1240–1290 | whole hut or group, slow push-in |
| medium | 1.6–1.9 | 1215–1235 | one character waist-up |
| close-up (face) | 2.8–3.4 | 1228–1255 | head fills upper third, caption under the chin |
| finale pull-back | 1.7 → 1.1 | 1250 → 1160 | the moral |
- Every shot moves: 5–15 % zoom change or a small pan. Close-ups push slowly (3.1 → 3.25).
- Hard cuts get an automatic 4.5 % punch-in. Use `xf: .3–.5` crossfades for time passing ("Phir ek din") and into the night finale.
- Keep faces above y ≈ 1150 on screen so the caption (y 1265) never covers them.

## 6. Effects (engine/kit/fx.js)
| call | use |
|---|---|
| `bokeh(x, t, c, col, k)` | drifting warm discs (on by default in `frame`) |
| `motes(x, t, k)` | tiny floating light specks |
| `sparkle(x, X, Y, R, a)`, `sparkles(x, t, cx, cy, spread, n, seed, k)` | 4-point star glints — divine moments |
| `shilaStone(x, X, Y, s, glow)` | Ahalya stone slab prop turning warm gold when `glow` 0→1 |
| `sandDust(x, t, cx, cy, n, seed)` | golden beach sand grains flying softly around rolling squirrel (`gilahri`) |
| `govardhanPeak(x, X, Y, s, glow)` | wide green-stone umbrella mountain peak carried on Krishna's finger (`govardhan`) |
| `stormRain(x, t, intensity, dryBox)` | deterministic storm rain streaks (`dryBox` skips covered shelter area) |
| `cosmosPortal(x, t, X, Y, R, p)` | glowing cosmic orb inside Krishna's mouth vision (sun, moon, stars, mountains & Gokul) |
| `halahal(x, t, cx, cy, intensity, spread)` | rising emerald-purple Halahal poison smoke and embers |
| `burst(x, p, cx, cy, n, R, seed)` | radial sparkle burst, p 0..1 — arrivals |
| `heart(x, X, Y, s, a)` | love beats |
| `thoughtBubble(x, X, Y, R, p)` | dream / memory (clip a mini scene inside) |
| `exclaim(x, X, Y, s, p)` | yellow "!" for shock |
| `sourLines(x, X, Y, R, t, a)` | green squiggles around a head — sour |
| `leaves(x, t, t0, cx, cy, n, seed)` | dust + leaves from the broom |
| `flash(x, p, col)` | white flash, p 0..1 |
| finishing (runtime): `bloom(.34)`, `vignette(.8, purple)`, `grain`, 0.35 s fade-in, 0.45 s fade-out (`episode.json fadeOut: 0` to end on a held frame) | don't call these in shots |

## 7. Captions
- Font **Poppins ExtraBold 800**, 104 px, white `#ffffff`, 9 px stroke `rgba(20,10,35,.9)`, shadow `rgba(15,5,30,.6)` blur 18 offset y 6.
- Centre x 540, **y 1265**, max width 980 (auto-shrinks).
- Pop-in 0.14 s with `easeBack` (scale .86 → 1). No fade-out; replaced by the next chunk.
- 1–3 words per chunk (docs/human/05). Lower-case Roman Hinglish except names.
- Modes: `plain` (default), `keywords` (KEY tokens `#ffd23a`), `karaoke` (spoken word `#ffd23a`).

## 8. Cover
`drawCover` in engine/kit/text.js, over the frame at `cover.t` (or `COVER(x)` if defined):
- bottom gradient plum 0 → .75 from y 980;
- badge pill `#ffd23a` with ink outline, Poppins 46 px, at `badgeY` (default 330);
- `line1` white 118 px, `hot` **gold `#ffd23a` 150 px**, `line2` white 118 px, 14 px ink stroke, centred from y ≈ 1270;
- `sub` (series name) white 44 px at y 1640.
- Best cover frames: 2–3 characters, warm light, a prop in hand (ep01 uses t 18.6 — Shabari offering the basket).

## 9. Sound
`engine/music.py`: D-major devotional pad (D–Bm–G–A, 2.4 s bars), soft synth bansuri melody, temple bells, reverb. Cue kinds: `chime`, `drop`, `sweet`, `arrive`, `hit`, `smile`, `moral` (docs/human/07). Voice: Sarvam `nachiket_hi_devotional`.

## 10. Do / Don't
| Do | Don't |
|---|---|
| Keep every character a single clean pin silhouette | add necks, shoulders, fingers, noses, realistic anatomy |
| Thick plum outline everywhere | thin lines or black outlines |
| Golden hour by day, purple night for endings | flat midday light, grey skies |
| One action + one expression change per shot | several characters acting at once |
| Close-ups via camera zoom | scaling characters up past 1.3 |
| Seeded randomness (`RNG(seed)`) | `Math.random()` |
| Ram blue, calm and dignified | Ram as comic relief, Ram in another blue |
| Plain white captions | coloured caption boxes, emojis in captions |

## 11. Extending the kit
**New character** — add a `SPEC` entry; reuse body paths; add accessories as small functions like `crown()`.
```js
// engine/kit/chars.js
SPEC.sita = { skin: C.skin, arm: C.skin, saree: 1, sareeCol: '#e2463a', hairBun: 1, earring: 1 };
// then in pinman(): if (S.sareeCol) use it instead of C.saffron; if (S.hairBun) draw a bun circle behind the head before the head fill.
```
Render `./rk lineup` (add the character to engine/test.html first) and compare against the existing three: same head size, same line width, same shading.

**New set** — add a bake in `buildWorlds()` with the shared `groundBase()` and new pieces drawn from `PAL` colours only:
```js
WORLD.day.river = bake(x => { groundBase(x, PAL.day, RNG(7)); river(x, PAL.day) });   // then frame(x, t, 'day', 'river', c, {}, …)
```
**New prop / effect** — a function `prop(x, X, Y, s, …)` in chars.js (held props) or fx.js (effects), outlined with `ink(x, 5)`, coloured from `C`.

Add every addition to this file (tables above) and to `series/series-bible.md`.

## 12. Common mistakes
- Forgetting `frame()` and drawing characters without the world → no bokeh/foreground; looks flat.
- Putting a character's head at screen y 1200–1330 in a close-up → caption covers the face.
- Same camera framing in two consecutive shots → feels like a jump cut.
- Using the `dusk` set before the story's ending → wastes the finale.
- Shot `t0`s not on word starts → actions feel late. Always `t0: WT(i)`.
