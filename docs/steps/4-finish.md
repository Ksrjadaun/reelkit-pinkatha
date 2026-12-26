## Step 4 — music, render, cover, post kit
1. **Edit `episode.json`** (one edit):
   - `music.cues`: story sounds on their words, `{ "word": i, "kind": "…", "offset": 0 }`. Kinds: `chime` (first frame, small reveal) · `drop` (sour, wrong, sad) · `sweet` (good thing, approval) · `arrive` (hero or deity enters) · `hit` (shock, surprise) · `smile` (warm moment, blessing) · `moral` (first word of the moral line). 4–8 cues. Nothing is added automatically (no scene-change sounds) — list every cue.
   - `cover`: `word` = the index of the word spoken at the moment you want (add `offset` seconds if needed; it follows the voice, unlike a fixed `t`) — pick a moment of a wide shot with 2–3 characters, faces visible, a prop in hand (usually the offer / meeting — not a close-up); `line1` (white) + `hot` (the big gold words) ≤ 5 words total, optional `line2`; `badge` and `sub` (the series name from `brand.json`; leave empty for a stand-alone story) are already filled.
2. **Write `post.md`** from its template: Title ≤ 60 chars (`<Story> | <Series> EP NN`; no series → the story name alone) · On-cover text · Caption (line 1 = hook ≤ 125 chars, 3–6 short Hinglish lines retelling the story, the moral, one question; 1–3 devotional emoji; folk stories say "lok-katha"; no hashtags here) · Keywords (6–10 search phrases) · Hashtags (**exactly 5**, last = `brand_hashtag` from `brand.json`; if it is empty, ask the user — never invent one) · Pinned comment (question with 2–3 numbered next-episode options). No money / free / giveaway / link-in-bio wording.
3. **Build everything (one call, ~3 min):**
```bash
./rk music epNN && ./rk render epNN && ./rk render epNN cover && ./rk check epNN
```
4. Fix every FAIL / WARN from `check` and re-run only the tool it names. Then read `out/cover-grid.png` once (small): the title block covers y 1200–1480 and the series line y 1640, so every face must be above the title and the badge (top) clear of heads — if not, change `cover.t` (or the camera has to be wider at that moment) and re-run `./rk render epNN cover`. Don't open `sheet.png` or `cover.png`.
5. Add the episode's row to `series/ledger.md` (every episode made with this kit, whatever the series). New characters / sets / props are already in STYLE.md and the bible from step 3.

Then: `./rk next epNN`
