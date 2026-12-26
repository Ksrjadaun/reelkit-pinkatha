# 14 · Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `Executable doesn't exist … playwright install` | Chromium not downloaded for this Playwright version | `uv run playwright install chromium` |
| `JS ERRORS: … is not defined` on render | typo / missing helper in shots.js | the message names the function and line; fix shots.js |
| Render is all black | `REEL.init()` failed or duration 0 | run `./rk prep <ep>` and read its output; check words.json exists |
| Font looks like Times / `font … missing — run ./rk setup` | fonts are downloaded, not shipped | `./rk setup` (re-downloads + sha256-checks every font in `engine/fonts/fonts.json`) |
| `captions.txt has N tokens, script.txt has M` | token counts differ | add/merge words so both have the same whitespace-separated count |
| `words.json has N entries, captions M` | script edited after `./rk words` | re-run `./rk words <ep>` |
| `HTTP 401` from tts | wrong or missing key | check `.env`; key belongs to the provider in brand.json/episode.json |
| `HTTP 429` from tts | rate limit | the tool retries with back-off; if it still fails, wait a minute |
| Sarvam `HTTP 400 … text too long` | script over the model's per-request limit | shorten the script (reels should be < 140 words anyway) |
| Whisper `matched` < 80 % | wrong `lang`, or audio ≠ script | fix `episode.json lang`; regenerate takes after script edits |
| Captions early/late on one phrase | Whisper skipped words (interpolated gap) | `./rk words <ep> --fix a-b:start-end` |
| Mix too quiet / loud | music level | `episode.json → music.level` (0.12–0.3), re-run `./rk music` |
| Reel has no sound | mix.wav missing at render time | `./rk music <ep>` then `./rk render <ep>` |
| Remotion hangs at "Getting composition" (macOS) | bundled headless shell | add `--browser-executable` pointing to Chrome (12-remotion.md) |
| Different frame each render | `Math.random()` or Date used in drawing | use `RNG(seed)` and `t` only |
| Windows: `./rk` not recognised | `./rk` is the macOS/Linux runner | type `rk <tool>` (uses `rk.cmd`), or `uv run python tools/<tool>.py …` |
| Windows: `UnicodeEncodeError` / `UnicodeDecodeError … charmap` | Python using cp1252 instead of UTF-8 | run tools via `rk` / `./rk` (sets `PYTHONUTF8=1`), or `set PYTHONUTF8=1` (cmd) / `$env:PYTHONUTF8=1` (PowerShell) before `uv run python tools/…` |
| `note: PyAV unavailable …` on `./rk words` | PyAV (`av`) wheel missing / DLL broken (Windows) | nothing to do: words.py decodes audio with soundfile and continues |
| `note: CUDA failed … using CPU int8` | NVIDIA GPU present but CUDA 12 / cuBLAS / cuDNN 9 not installed | works on CPU (slower). For GPU speed install CUDA 12 + cuDNN 9 (https://developer.nvidia.com/cuda-downloads) |
