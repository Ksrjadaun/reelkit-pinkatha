# 07 · Music and sound effects

**Everything is synthesised in code** (`engine/music.py`, numpy + scipy). No samples, no stock music, no licences, no copyright claims, and every episode gets a bed cut exactly to its length.

```bash
./rk music ep02                       # synthesised bed + story cues -> audio/music.wav, audio/mix.wav
./rk music ep02 --bed my-track.mp3    # use your own licensed track as the bed; story cues still added
```

## What `./rk music` does
1. Reads `build/episode.js` (duration) and `audio/words.json` (word times).
2. Calls `engine/music.py: score(duration, cues, sr, rng)` → the style's bed (see docs/style-bible.md → Sound).
3. Adds **story cues** from `episode.json → music.cues` at word times.
4. **Ducks** the music ≈ 45 % under the voice (envelope follower), fades in 0.6 s, fades out 1.2 s.
5. Mixes voice (0.9) + music (`LEVEL`, default 0.2; per episode `music.level`).
6. Normalises to **−14 LUFS integrated, −2 dBFS peak (≤ −1.5 after AAC encode)** (Instagram/YouTube target) → `audio/mix.wav`.

## Story cues
```json
"music": { "seed": 3, "level": 0.2, "cues": [
  { "word": 0,  "kind": "chime", "offset": 0.05 },
  { "word": 29, "kind": "drop" },
  { "word": 32, "kind": "sweet" },
  { "word": 38, "kind": "arrive" },
  { "word": 54, "kind": "hit" },
  { "word": 59, "kind": "smile" },
  { "word": 64, "kind": "moral" } ] }
```
Cue kinds available in this style are listed at the top of `engine/music.py`. Typical mapping:

| story moment | cue |
|---|---|
| first frame | `chime` |
| something sour / wrong / sad | `drop` |
| something good / approval | `sweet` |
| hero / deity enters | `arrive` |
| shock, surprise, laugh beat | `hit` |
| warm smile, blessing | `smile` |
| moral line | `moral` |

Use 4–8 cues per 30 s. More becomes noise.

## Checking the mix
```bash
ffmpeg -i episodes/ep02-*/audio/mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:"
# I: -14.0 LUFS   Peak: -2.0 dBFS
```
Then **listen once on a phone speaker**: voice clearly on top, bells not harsh, no clipping. Say so honestly if no one has listened yet.

## Adding a new cue or instrument
Edit `engine/music.py`: add to `CUES` (list of `(delay, midi_note, volume, decay)`) or add a voice to `score()`. Keep the key (chords) per series so episodes sound like one show.
