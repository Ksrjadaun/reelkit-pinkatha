# 04 · Word timing with local Whisper

Every caption and every animation beat is anchored to **when a word is spoken**. `./rk words` gets those times by running OpenAI's open-source Whisper model **on your machine** (offline, free, no API key).

## How it works
1. Whisper `large-v3-turbo` transcribes `audio/vo.wav` with word timestamps.
   - Apple Silicon: `mlx-whisper` (model `mlx-community/whisper-large-v3-turbo`, Metal GPU).
   - Windows / Linux / Intel Mac: `faster-whisper` (model `large-v3-turbo`; CUDA float16 if an NVIDIA GPU is present, else CPU int8).
   - First run downloads the model (~1.6 GB) into the Hugging Face cache (`~/.cache/huggingface`). Set `WHISPER_MODEL` to use another size (`small`, `medium`) on slow machines.
2. Whisper's words are **aligned to your script tokens** (difflib sequence match). So the output always has exactly one entry per script.txt token, spelled like your script — Whisper's own spelling never reaches the screen.
3. Tokens Whisper skipped are **interpolated** between their neighbours and reported as `gaps`.
   If a run of 3+ tokens falls in a stretch Whisper didn't hear at all (common with CPU int8 on long takes), `./rk words` **re-listens to just that window** (±1 s) and aligns the missing tokens to it; it prints `re-listened to skipped stretches: …`. Misheard words (no silent hole) still need `--fix`.

```bash
./rk words ep02
# whisper heard 69 words; matched 69/71 script tokens (97%)
# gaps (interpolated, check by ear): ["40-41 'आगे कर'"]
# index: 0:शबरी@0.00 1:ने@0.44 2:पूरी@0.62 … 70:हैं।@28.58
```

The **index line** is your timeline. In shots.js you write `WT(38)` = "the moment token 38 starts". Paste the index into story.md or keep it open while animating.

## Fixing timings
Whisper is very good with Hindi but sometimes skips a fast phrase. Listen around a gap (or watch the caption in a still) and pin the tokens:
```bash
./rk words ep02 --fix 40-41:17.90-18.40          # spread tokens 40..41 evenly over 17.90–18.40 s
./rk words ep02 --fix 12-15:4.10-5.30 --fix 40-41:17.90-18.40
```
To find exact times, open `audio/vo.wav` in any audio editor (Audacity, free) and read the waveform, or run `ffmpeg -i audio/vo.wav -af silencedetect=n=-35dB:d=0.12 -f null -` to list the pauses.

## "Whisper highlight" (karaoke words)
Because every token has a start and end, captions can highlight the word being spoken right now — see [05-captions.md](05-captions.md) → modes `karaoke` and `keywords`.

## Other uses of local Whisper in this kit
- `./rk tts … --check` scores takes (how many script words were heard).
- Reference analysis (style forge kit): transcribe a reference reel to measure its words-per-second and beat timing.

## Troubleshooting
| Problem | Fix |
|---|---|
| `matched` below 80% | wrong language in episode.json `lang`, or script.txt differs from what was recorded (edited after TTS). Re-run tts or fix the script. |
| All times shifted | you re-picked a take or changed tempo — run `./rk words` again. |
| Very slow on Windows CPU | `set WHISPER_MODEL=small` (less accurate timing, still usable), or use an NVIDIA GPU. |
| Model download blocked | download once on another network; the cache folder can be copied between machines. |
