## Step 3 — animate (`shots.js`)
Read now, once: `STYLE.md`, then `docs/example-shot.md`. The word index is in `story.md`.

1. **Plan** (in your head, no file): 10–16 shots for 30 s, about one per sentence, 1.2–3.5 s each. For each: first word index, set + ground, framing (alternate wide / medium / close), the one action or expression change and the word it starts on, the camera move. Moral shot last: dusk, pull-back, widest, diyas, ≥ 3 s.
2. **Write `episodes/epNN-*/shots.js`** from the template: one `SHOTS` entry per shot with the fixed pattern (STYLE.md §4), a one-line comment on each (`{ // 7 — close: she tastes a ber on "khud" (27)`), `t0: WT(i)` = the previous `t1`, hard cuts (add `xf: .3–.5` only for time passing and into the dusk finale), then `CHUNKS` (1–3 words), `KEY`. Leave `episode.json` alone (music and cover are step 4).
   Anything marked NEW or variant in `story.md` → make it first (STYLE.md §7), then stage. Never draw it inline in `shots.js`.
3. **Check, then look:**
```bash
./rk check epNN && ./rk render epNN review
```
   `check` draws every shot at several times and reports JS errors, timeline gaps, shot count and lengths, caption-chunk and determinism problems, faces under the caption, heads cut off by the top edge, characters too small. Fix every FAIL and every framing WARN first.
   Then read **only** `episodes/epNN-*/out/review.jpg` (one frame per shot, labelled). Add key-action moments if needed: `./rk render epNN review 9.0,21.2`.
4. **Judge the montage against these, fix, re-run step 3 (aim for ≤ 3 rounds):**
   - no face under the caption: every head ends above the white text (the caption may cross the body); no head or crown cut by the top edge
   - framing differs between neighbouring shots (wide / medium / close); close-ups have a blurred background and no fronds over the face
   - every figure stands on the path or the ground beside it, not on the hut, the tree or the sky; sizes make sense next to each other and with depth
   - hands reach what they hold or point at (basket, ber, mouth, broom); eyes look at the action
   - the expression fits the words; one figure acts, the others watch; Ram is calm and smiling
   - golden hour everywhere, night only in the last shot (diyas, namaste); the action in each frame matches the words in its caption

**STOP — show the user:** `out/review.jpg` and the full-size frames in `out/stills/`, one line per shot saying what happens. Say what you could not judge (motion, timing by ear). If you built anything NEW, show `refs/characters-small.jpg` too. End your turn.
After the user's OK: `./rk approve epNN stills && ./rk next epNN`
