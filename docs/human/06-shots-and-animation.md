# 06 · Shots and animation (shots.js)

The engine draws every frame from code. An episode only provides `shots.js`: a list of shots, each a function that draws the whole frame for time `t`.

## Engine contract
```
build/words.js     WORDS[i] = {w, s, e}          WT(i) = WORDS[i].s
build/episode.js   EPISODE = {...episode.json, duration}
engine/kit/*.js    drawing library of this style (characters, sets, props, effects, captions)
<ep>/shots.js      SHOTS = [{t0, t1, xf?, draw(x, lt, t, d)}], CHUNKS, KEY
engine/runtime.js  REEL.draw(x, t): active shot → crossfade/punch → grade → captions → grain → fades
                   REEL.cover(x): frame at EPISODE.cover.t + cover title block
```
- `t0`/`t1` — shot start/end in seconds. Put them on word starts: `t0: WT(12)`. Shots must tile the timeline: each `t0` = previous `t1`; first `t0` = 0; last `t1` = EPISODE.duration.
- `xf` — crossfade length in seconds into this shot (0.3–0.5 for time passing / mood change). Without `xf` the cut is a **hard cut with a small punch-in** (default; use on beats and reactions).
- `draw(x, lt, t, d)` — `lt` = local time since t0, `t` = global time, `d` = shot length. Draw everything (background, characters, effects). Captions, grade and grain are added by the runtime.

## Core helpers (engine/kit/core.js — same names in every style)
| helper | use |
|---|---|
| `W, H` | 1080, 1920 |
| `WT(i)` | start time of token i |
| `ease, easeOut, easeBack` | easing curves 0..1 |
| `ramp(t, a, b)` | eased 0→1 between times a and b — the main way to trigger an action on a word: `ramp(t, WT(32), WT(32) + .4)` |
| `keys(t, [[t0,v0],[t1,v1],…])` | eased keyframes |
| `lerp, clamp, sw(t, freq, amp, phase)` | maths; `sw` = sine wobble for idle motion |
| `camAt(lt, d, [x,y,zoom], [x,y,zoom])` | camera move across the shot (world point centred on screen) |
| `cam(x, c, f)` | apply camera with parallax factor f (sets use 0.2–1.3) |
| `RNG(seed)` | seeded random — **never use Math.random()** (frames must be identical on every render) |

Style-specific drawing calls (characters, sets, props, effects) are listed with their parameters in **STYLE.md §5**; the full spec is in **docs/style-bible.md §3–6**.

## Shot planning
1. Split the script into beats; usually **one shot per sentence**, 1.2–3.5 s each, 10–16 shots for 30 s.
2. Alternate scale: wide (establish) → medium (action) → close (emotion) → wide. Never two identical framings in a row.
3. Each shot has **one action** timed to a word: a reach, a turn, a pop of a prop, a reaction.
4. Something moves at all times: camera drift (zoom change 5–15 % per shot), idle sway/blink, particles.
5. The moral shot is the widest and calmest, with the warmest light, and lasts ≥ 3 s.

Write the shot list into story.md first:
```
| # | t0 (word) | framing | action on word | camera |
| 1 | 0 (शबरी) | wide, hut | Shabari waits, looks down path | slow push 1.3→1.45 |
```

## Determinism and performance
- Same `t` ⇒ same frame. Use `RNG(seed)` and functions of `t` only; no state carried between frames.
- Heavy backgrounds are pre-rendered once in `init()` (`buildWorlds()`), then drawn with the camera. Don't rebuild them per frame.
- A frame should draw in < 60 ms; a 30 s reel then renders in ~1–2 min.

## Test loop
```bash
./rk check ep02                     # timeline, shot count, captions, JS errors in every shot, determinism
./rk render ep02 review             # out/review.jpg: one frame per shot + full-size out/stills/
./rk render ep02 stills 9.0,21.2    # extra full-size frames at chosen seconds
```
Look at each still at phone size. Fix, re-render only the shots you changed. Then the full render and `out/sheet.png` (1 frame per second) for pacing.
