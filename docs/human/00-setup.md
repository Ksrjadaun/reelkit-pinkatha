# 00 · Setup (one time, ~10 minutes)

Works on **macOS (Apple Silicon or Intel)**, **Windows 10/11** and **Linux**. No GPU needed. The only thing that runs a model on your machine is **Whisper**, and it only does word timing. Voices come from cloud APIs.

## What gets installed

The kit ships **only our own files**. Everything public — tools, Python packages, browser, fonts, models — is downloaded on your machine. Every item with its source link, version and size: **[DEPENDENCIES.md](../../DEPENDENCIES.md)**.

| Tool | Version | Why | Install |
|---|---|---|---|
| **uv** | ≥ 0.5 | Python + every Python dependency, isolated per project | mac/Linux: `curl -LsSf https://astral.sh/uv/install.sh \| sh` · Windows: `powershell -c "irm https://astral.sh/uv/install.ps1 \| iex"` |
| **Python** | 3.10–3.13 | runs the tools (uv downloads it for you if missing) | automatic via uv |
| **ffmpeg + ffprobe** | ≥ 6 | audio conversion, video encoding, contact sheets | mac: `brew install ffmpeg` · Windows: `winget install Gyan.FFmpeg` · Ubuntu: `sudo apt install ffmpeg` |
| **Node.js** | ≥ 20 | only for the optional Remotion path ([12-remotion.md](12-remotion.md)) | https://nodejs.org or `brew install node` |
| **Chromium (headless)** | Playwright 1.55 build | draws every frame of the reel | `uv run playwright install chromium` |
| **Fonts** | pinned by sha256 in `engine/fonts/fonts.json` | captions, cover, lettering (Google Fonts, SIL OFL) | `./rk setup` |
| **Whisper large-v3-turbo** | ~1.6 GB, downloads on first use | word timestamps for captions and animation | automatic on first `./rk words` |

Python packages are pinned in `pyproject.toml`: `playwright`, `numpy`, `scipy`, `soundfile`, `pyloudnorm`, plus **one** Whisper backend:
- Apple Silicon Mac → `mlx-whisper` (runs on the Mac GPU, about 3 s for a 30 s reel)
- Windows / Linux / Intel Mac → `faster-whisper` (NVIDIA CUDA if present, otherwise CPU int8, about 20–40 s for a 30 s reel)

## Steps

```bash
cd <this-folder>
uv sync                                  # creates .venv with everything in pyproject.toml
./rk setup                               # public fonts (Google Fonts) + headless Chromium — nothing third-party ships in the kit (DEPENDENCIES.md)
cp .env.example .env                     # then paste the key of the voice provider you use
./rk doctor                              # every line should say ok
```

**Every OS runs the same commands.** macOS / Linux / WSL / Git Bash: `./rk <tool> …` (shell script). Windows cmd / PowerShell: `rk <tool> …` (or `.\rk <tool> …`) — `rk.cmd` next to it does the same thing. Both just call `uv run python tools/<tool>.py …`, which also works anywhere.

## API keys (`.env`)

You only need the key of the provider you pick in `brand.json → voice.provider`. See [03-voice.md](03-voice.md) for which provider to choose.

```
SARVAM_API_KEY=...       # https://dashboard.sarvam.ai  → API keys
ELEVENLABS_API_KEY=...   # https://elevenlabs.io/app/settings/api-keys
OPENAI_API_KEY=...       # https://platform.openai.com/api-keys
```

Keys are read by `tools/_common.py: env_key()`. They are never printed or written anywhere else. Never commit `.env` (it is in `.gitignore`).

## Folder map

```
<kit>/
  README.md            what this kit is, quick start
  AGENTS.md            entry point for any AI agent (Claude Code also reads CLAUDE.md → AGENTS.md)
  docs/style-bible.md             the art bible: characters, palette, line, sets, camera, captions, cover, sound, do/don't
  brand.json           your handle, brand hashtag, series name, default voice, loudness
  rk                   tool runner: ./rk <tool> args
  .claude/skills/      Claude Code skill (auto-loaded when you open the folder in Claude Code)
  docs/                every step in detail (this folder)
  engine/              the style: kit/*.js drawing code, runtime.js, player.html, music.py, fonts/
  tools/               python tools (tts, pick, words, prep, music, render, postkit, listing, new_episode, doctor)
  templates/episode/   files copied into every new episode
  series/              series bible + episode ideas
  episodes/epNN-slug/  one folder per reel (ep01 is a complete worked example)
  refs/                reference stills, character sheet, palette card
  remotion/            optional Remotion renderer for the same engine
  listing/             seller-page media + product description
```

## Verify the install

```bash
./rk render ep01 stills 2,12,22     # -> episodes/ep01-*/out/stills/*.jpg
```
If the three stills look like `refs/stills/`, everything works. Rendering the full reel (`./rk render ep01`) takes 1–3 minutes.
