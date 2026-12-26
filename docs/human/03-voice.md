# 03 · Voice (Sarvam AI · ElevenLabs · OpenAI)

All voices are **cloud APIs** — nothing to download. Pick one provider per series and keep the same voice for every episode (the voice is part of the brand).

| | **Sarvam AI** (default) | **ElevenLabs** | **OpenAI** |
|---|---|---|---|
| Best for | Hindi + 10 Indian languages, devotional / storyteller tone | Most expressive, voice cloning, English + Hindi | Quick, cheap, steerable with plain-English instructions |
| Model | `bulbul:v4-flash` (or `bulbul:v3`) | `eleven_multilingual_v2` (Hindi OK), `eleven_v3` (most expressive) | `gpt-4o-mini-tts` |
| Voice id | speaker name, e.g. `nachiket_hi_devotional` | voice_id from Voice Library | `ash`, `ballad`, `coral`, `echo`, `sage`, `verse`, `marin`, `cedar`… |
| Key | `SARVAM_API_KEY` | `ELEVENLABS_API_KEY` | `OPENAI_API_KEY` |
| Steering | `pace`, `temperature` | `stability`, `similarity`, `style`, `speed` | `instructions` (accent, emotion, pace) |
| Rough cost / 30 s reel | ≈ ₹1–2 | ≈ 400–500 credits | ≈ $0.01 |

Prices change; check the provider's pricing page.

## Configure
`brand.json → voice` is the series default. `episode.json → voice` overrides it for one episode (rarely needed). Ready-made blocks for the other providers are in `brand.json → voice_alternatives`.

```json
"voice": { "provider": "sarvam", "voice": "nachiket_hi_devotional", "model": "bulbul:v4-flash", "pace": 1.0, "temperature": 0.6 }
"voice": { "provider": "elevenlabs", "voice": "<voice_id>", "model": "eleven_multilingual_v2", "stability": 0.5, "similarity": 0.8, "style": 0.3, "pace": 1.0 }
"voice": { "provider": "openai", "voice": "ash", "model": "gpt-4o-mini-tts", "instructions": "Warm, calm Indian storyteller …", "pace": 1.0 }
```

## Generate takes
```bash
./rk tts ep02 --takes 2 --check              # default provider from brand.json
./rk tts ep02 --provider openai --takes 2 --start 4 --check    # add takes t4, t5 from another provider to compare
./rk tts ep02 --voice <another speaker from the list Sarvam prints> --takes 2          # try another voice
```
`--check` runs local Whisper on each take and prints `68/71 script words heard (95%)`. Below ~90% usually means a skipped or garbled phrase. **Still listen** — Whisper can't judge emotion.

Different takes are deliberately different: Sarvam varies `temperature` (0.6, 0.5, 0.75, 0.4, 0.7), ElevenLabs varies `stability` (±0.1–0.15), OpenAI simply re-samples.

## Choosing a take (listen for these)
1. Every word present and in order (`--check` ≥ 95%).
2. Names pronounced right (Shabari = शबरी with short "a"s, Lakshman not "Laksh-man").
3. The emotional line breathes (the pause before the moral).
4. No robotic end-of-line pitch drops on every sentence.
5. Length 25–45 s.

Send the best one or two takes to the user. On OK:
```bash
./rk pick ep02 t2                   # trims head/tail silence, 48 kHz mono -> audio/vo.wav
./rk pick ep02 t2 --tempo 1.04      # tiny speed-up if 1–2 s too long (allowed 0.95–1.06)
```
Too long by more than 2 s? **Shorten the script**, don't speed up the voice.

## Voice recipes that worked

**Sarvam (Hindi devotional storyteller)** — series default
- `nachiket_hi_devotional`, `bulbul:v4-flash`, pace 1.0 → calm male katha-vachak. Used in every ep01 example.
- Alternatives auditioned: `aditya_hi_conversational` (younger, YouTuber feel), `mukul_hi_suspense` (thriller, good for Ravan/battle episodes).
- Sarvam speaker list: https://docs.sarvam.ai (Text to Speech → speakers). The kit sends `enable_preprocessing: true` (normalises numbers / abbreviations).

**ElevenLabs**
- Hindi: use a native Hindi voice from the Voice Library (filter Language = Hindi, use case = Narrative / Storytelling). English voices reading Devanagari get an accent.
- `stability` 0.4–0.55 = more emotion, 0.7+ = flatter. `style` 0.2–0.4.
- `eleven_v3` accepts audio tags in the text such as `[whispers]`, `[softly]`, `[excited]` — put them in script.txt only if you use v3, and remove them from captions.txt token count (each tag is one token: add a matching placeholder like `·` in captions.txt or avoid tags).

**OpenAI**
- `instructions` example (Hindi): "Warm, calm Indian storyteller narrating a devotional Ramayan tale in Hindi with a natural North-Indian accent. Gentle, reverent, slightly slow. Pause briefly at commas and longer at full stops. Smile on happy lines, soften on the moral."
- `ash` and `ballad` suit storytelling; `cedar`/`marin` sound youngest.

## Multiple characters (optional)
The kit's default is one narrator. For a dialogue line, generate it separately with another voice, put it in `audio/takes/line_<n>.wav`, and splice with ffmpeg before `./rk pick`. Keep it to one or two lines; the format works because one trusted narrator tells it.
