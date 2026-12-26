# 12 · Remotion (optional)

The Python renderer (`./rk render`) is the default and needs no Node.js. Use the **Remotion** path when you want:
- **Remotion Studio**: scrub the timeline in a browser, frame-by-frame, while editing shots.js
- to embed this reel inside a bigger Remotion project (intros, split-screen, ads)
- cloud rendering with Remotion Lambda

The Remotion project in `remotion/` loads the **same** `episodes/<ep>/build/index.html` (so output matches the Python render) and calls `REEL.draw(ctx, frame / 30)` on a canvas for each Remotion frame, with `audio/mix.wav` as the soundtrack.

## Setup (once)
```bash
cd remotion
npm install                 # remotion 4.0.290, react 19
```

## Use
```bash
cd ..; ./rk prep ep01; ./rk music ep01; cd remotion      # build/ + mix.wav must exist
npm run studio -- --props='{"ep":"ep01-shabari-ke-ber"}'
npm run render -- out.mp4 --props='{"ep":"ep01-shabari-ke-ber"}'
```
On **macOS**, Remotion's bundled headless browser can hang; point it at Chrome:
```bash
npm run render -- out.mp4 --props='{"ep":"ep01-shabari-ke-ber"}' --browser-executable="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
```
shots.js is loaded directly, so Studio picks up edits on reload. Run `./rk prep <ep>` again only after changing captions, words or episode.json.

## Files
- `remotion/src/Root.tsx` — composition `Reel`, 1080×1920, 30 fps, duration read from `build/episode.js`.
- `remotion/src/Reel.tsx` — injects the episode's styles + scripts once, then draws per frame; engine globals are reached with `new Function('return REEL')()` because the engine declares top-level `const`s.

Licence note: Remotion is free for individuals and companies with ≤ 3 people; larger companies need a Remotion company licence (remotion.dev/license).
