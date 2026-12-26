# 09 · Cover (thumbnail)

The cover is the reel's poster on your profile grid and in the Reels tab. It is rendered by the engine so it is always on-style.

```bash
./rk render ep02 cover     # out/cover.png (1080x1920) + out/cover-grid.png (the 3:4 crop the profile grid shows)
```

## Config (`episode.json → cover`)
```json
"cover": { "t": 18.6, "badge": "EP 02", "badgeY": 330, "line1": "Sita ka", "hot": "SWAYAMVAR", "line2": "", "sub": "Ramayan ki Kahaniyaan" }
```
| field | meaning |
|---|---|
| `t` | which moment of the reel to use as the picture (pick a frame with the main characters, faces visible, no caption needed) |
| `badge` | episode pill (top) |
| `line1` / `hot` / `line2` | title lines; `hot` = the big highlighted word(s) |
| `sub` | series name line (bottom) |

Exact typography, colours and positions for this style: **docs/style-bible.md → Cover**.

## Rules
- **Readable at 200 px wide.** Max 2–3 words per line, ≤ 5 words total in the title.
- The **profile grid crops to 3:4** (1080 × 1440, y 240–1680). Everything important inside that band — check `cover-grid.png`.
- Characters' faces visible and not covered by text. Prefer a 2–3 character story moment (offer, meeting, reaction) over a single close-up.
- Same layout every episode (series consistency); only picture and words change.
- The cover's title is not the post caption — it's 2–5 punchy words: "Shabari ke JHOOTHE BER", "Gilahri ki TEEN DHAARIYAAN".
- Upload the cover in Instagram's "Edit cover → Add from camera roll" (the auto-picked frame is usually mid-blink).

Custom cover art (not a reel frame): define `function COVER(x)` in shots.js and the runtime uses it instead of the frame at `t` — draw a dedicated composed scene using the same kit calls.
