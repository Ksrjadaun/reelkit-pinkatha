# 08 · Render and quality check

```bash
./rk render ep02                          # out/reel.mp4 (1080x1920, 30 fps, H.264 CRF 20, ≤ 12 Mb/s, AAC 192k) + out/sheet.png
./rk render ep02 video --silent           # picture only (before audio is final)
./rk render ep02 stills 2,9.5,20          # out/stills/t002.00.jpg …
./rk render ep02 cover                    # out/cover.png + out/cover-grid.png
```
How it works: `prep` builds `build/index.html`; headless Chromium (Playwright) loads it, `REEL.draw(ctx, frame/30)` paints each frame to a canvas, frames go as JPEG (q 0.94) through a pipe into ffmpeg, which muxes `audio/mix.wav`. Any JavaScript error stops the render and is printed.

Render time on an Apple M3 Pro: 2–3 min for 30 s. Expect 2–5 min on a mid-range Windows laptop.

## QA checklist (do all of it before calling an episode done)

**Picture** — read `out/sheet.png`, then 4–6 full-size stills
- [ ] Characters on-model (docs/style-bible.md → Characters): colours, line width, proportions, accessories
- [ ] No caption over a face; no important art under the IG UI zones (05-captions → safe zones)
- [ ] Every shot has motion; no frozen frame longer than 1 s
- [ ] No two consecutive shots with the same framing
- [ ] No pop/jump at a crossfade; no limb through a prop
- [ ] Last frame is a clean ending (moral visible), first frame is readable as a cover-like hook

**Sound**
- [ ] `ebur128`: I ≈ −14 LUFS, peak ≤ −1.5 dBFS
- [ ] Voice intelligible over music on a phone speaker
- [ ] Cues land on their words (± 0.1 s)

**Story / text**
- [ ] Facts match story.md sources; folk details framed as folk
- [ ] Caption spelling consistent with series-bible.md names
- [ ] Length 25–45 s

**Files**
- [ ] `out/reel.mp4`, `out/cover.png`, `post.md` exist; `./rk postkit` passes

## Reporting
State exactly what was checked: "Checked sheet + 6 stills + loudness. Nobody has listened to the full mix yet." Never claim something was watched or heard if it wasn't.
