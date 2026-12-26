# Pinkatha — Story Reel Kit

![Pinkatha](refs/hero.jpg)

Make 30-second mythology story reels in the **Pinkatha** style — pin-shaped cartoon characters, golden-hour purple world, warm Hindi narration, burned-in captions, original music — with an AI agent doing the work. Everything is drawn in code; nothing to illustrate, no image generators, no stock assets.

**One episode** = story → script → voice → word timing → animation → music → video → cover → post kit (title, caption, keywords, hashtags). `episodes/ep01-shabari-ke-ber/` is a finished example ([watch](episodes/ep01-shabari-ke-ber/out/reel.mp4)).

## Quick start
```bash
uv sync && ./rk setup
cp .env.example .env          # add SARVAM_API_KEY (or ElevenLabs / OpenAI)
./rk doctor
./rk render ep01              # re-render the example → episodes/ep01-*/out/reel.mp4
```
Then open the folder in your coding agent — **Antigravity / Gemini, Claude Code, Codex, Cursor** or any agent that reads `AGENTS.md` — and say:
> Make the next Pinkatha episode: <your story>.

The agent runs `./rk next <ep>`, which prints one step at a time (script → voice → animation → finish → hand-off) and stops at three approval gates: it shows you the **script**, then the **voice takes**, then the **stills**, and only renders after your OK. The tools refuse to skip a gate. Stop any time; a fresh session picks up with `./rk next <ep>`.

Built to be cheap for the agent: it reads about 6,000 tokens of instructions in total (one style card, five short step cards, one example), checks its own work with `./rk check`, and looks at one small montage instead of full-size frames — so a small weekly quota goes a long way.

**One art style, any story.** The shipped episode and the `series/` folder are an example and a reference. Use the same style for any story or series of your own: the agent asks for your series name once (or none, for stand-alone reels) and keeps a ledger of what you make in `series/ledger.md`.

## What's inside
| | |
|---|---|
| `AGENTS.md` | what every agent reads first: the loop, the rules, what not to open (`CLAUDE.md`, `GEMINI.md` and the skills in `.agents/`, `.claude/` point to it) |
| `STYLE.md` | the style card: the 8 look rules, staging numbers, shot pattern, every kit call and character pose |
| `docs/steps/`, `docs/example-shot.md` | the five step cards and worked shots |
| `docs/style-bible.md` | the complete art bible: palette, character rig and specs, sets, camera, effects, captions, cover, sound, how to extend |
| `docs/human/` | 15 long guides for people: setup, voice providers, Whisper timing, captions, music, cover, publishing, Remotion, hardware, troubleshooting |
| `engine/` | the style in code: characters, baked sets, effects, captions, cover, music synth, test lineup page |
| `tools/` | `./rk` commands: next, approve, check, tts, pick, words, music, render (review / stills / cover / video), postkit, new_episode, lineup, palette, package, doctor |
| `templates/episode/` | episode skeleton |
| `series/` | series bible + 12 episode ideas |
| `refs/` | `look.jpg` (one-image style reference), stills, character lineup, palette card, contact sheet |
| `remotion/` | optional Remotion renderer (Studio scrubbing, Lambda) |

## Requirements
All third-party downloads (tools, packages, browser, fonts, models) with links and sizes: [DEPENDENCIES.md](DEPENDENCIES.md). Nothing public ships inside this folder.

macOS / Windows / Linux · 4+ CPU cores · 8 GB RAM (16 recommended) · 6 GB disk · no GPU needed · a voice API key (Sarvam, ElevenLabs or OpenAI). Details: [docs/human/13-hardware-and-specs.md](docs/human/13-hardware-and-specs.md).

## Your brand
Edit `brand.json`: handle, brand hashtag, series name, default voice, loudness. Handle and hashtag ship empty — the agent asks you for them on the first episode.
