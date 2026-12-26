# DEPENDENCIES — everything this kit downloads (nothing below ships inside the kit)

This folder contains only our code, docs, engine and one sample episode. Every third-party tool, library, browser, model and font is **public** and is downloaded on your machine by the steps below. Total first-time download: **≈ 3.5 GB**.

## 0. Order
```bash
# 1. system tools (section 1)        2. in this folder:
uv sync                              # Python packages (section 2)  → .venv/
./rk setup                           # fonts + Chromium (sections 3–4); add --whisper to pre-fetch the model (section 5)
cp .env.example .env                 # one voice API key (section 7)
./rk doctor                          # every line "ok"
```

## 1. System tools (install once per computer)
| tool | version | why | macOS | Windows | Linux | size |
|---|---|---|---|---|---|---|
| **uv** (Astral) | ≥ 0.5 | installs Python + all Python packages, isolated per folder | `curl -LsSf https://astral.sh/uv/install.sh \| sh` | `powershell -c "irm https://astral.sh/uv/install.ps1 \| iex"` | same as macOS | ~40 MB · [docs.astral.sh/uv](https://docs.astral.sh/uv/getting-started/installation/) |
| **Python** | 3.10–3.13 | runs the tools | auto-downloaded by uv | auto | auto | ~60 MB · [python.org](https://www.python.org/downloads/) (optional) |
| **ffmpeg + ffprobe** | ≥ 6 | audio conversion, H.264 encode, contact sheets | `brew install ffmpeg` ([brew.sh](https://brew.sh)) | `winget install Gyan.FFmpeg` ([gyan.dev](https://www.gyan.dev/ffmpeg/builds/)) | `sudo apt install ffmpeg` | ~80–150 MB · [ffmpeg.org/download](https://ffmpeg.org/download.html) |
| **Node.js** (optional) | ≥ 20 LTS | only for the Remotion path (section 8) | `brew install node` | `winget install OpenJS.NodeJS.LTS` | [nodesource](https://github.com/nodesource/distributions) | ~100 MB · [nodejs.org](https://nodejs.org) |
| **Git** (optional) | any | version control (Windows has `rk.cmd`, so Git Bash is not required) | Xcode CLT | `winget install Git.Git` | `sudo apt install git` | [git-scm.com](https://git-scm.com/downloads) |
| **Google Chrome** (optional) | any | only for Remotion renders on macOS | [google.com/chrome](https://www.google.com/chrome/) | — | — | — |

## 2. Python packages — `uv sync`
Pinned in `pyproject.toml`, exact versions in `uv.lock`. Downloaded from [PyPI](https://pypi.org) into `.venv/` (≈ 1.2 GB on Apple Silicon, ≈ 1 GB elsewhere).
| package | locked version | why | link |
|---|---|---|---|
| playwright | 1.55.0 | drives headless Chromium to draw frames | [pypi.org/project/playwright](https://pypi.org/project/playwright/) |
| numpy, scipy | 2.x / 1.1x | music synthesis, mixing, ducking | [numpy.org](https://numpy.org) · [scipy.org](https://scipy.org) |
| soundfile | 0.14 | WAV read/write (bundles libsndfile) | [pypi.org/project/soundfile](https://pypi.org/project/soundfile/) |
| pyloudnorm | 0.2 | −14 LUFS loudness normalisation | [github.com/csteinmetz1/pyloudnorm](https://github.com/csteinmetz1/pyloudnorm) |
| **mlx-whisper** (Apple Silicon only) | 0.4.3 (+ mlx 0.32, torch 2.x) | local Whisper on the Mac GPU | [pypi.org/project/mlx-whisper](https://pypi.org/project/mlx-whisper/) |
| **faster-whisper** (Windows / Linux / Intel Mac) | 1.2.1 (+ ctranslate2 4.x) | local Whisper on CPU or NVIDIA CUDA | [github.com/SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) |
| huggingface-hub | 2.x | downloads the Whisper model | [pypi.org/project/huggingface-hub](https://pypi.org/project/huggingface-hub/) |
NVIDIA GPU for faster-whisper (optional): CUDA 12 + cuDNN 9 runtime — [faster-whisper GPU notes](https://github.com/SYSTRAN/faster-whisper#gpu). Without it Whisper runs on the CPU.

## 3. Fonts — `./rk setup`
Listed in `engine/fonts/fonts.json`, downloaded from the [Google Fonts GitHub repo](https://github.com/google/fonts) and checked by sha256 (setup stops if the upstream file ever changes). Licence: SIL Open Font License 1.1 — free to use in videos and commercial work.
| file | role | source | check |
|---|---|---|---|
| Poppins-ExtraBold.ttf | Poppins 800 (captions, cover) | [poppins/Poppins-ExtraBold.ttf](https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/Poppins-ExtraBold.ttf) | sha256 `f2ab17c1a63a0ecc…` · licence [OFL.txt](https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/OFL.txt) |

## 4. Chromium (headless) — `./rk setup`
`playwright install chromium` → Chromium Headless Shell for Playwright 1.55 (~150 MB) into the Playwright cache (`~/Library/Caches/ms-playwright`, `%USERPROFILE%\AppData\Local\ms-playwright`, `~/.cache/ms-playwright`). Docs: [playwright.dev/python/docs/browsers](https://playwright.dev/python/docs/browsers). Linux may also need `uv run playwright install-deps chromium`.

## 5. Whisper model — first `./rk words` (or `./rk setup --whisper`)
| platform | model repo | size | link |
|---|---|---|---|
| Apple Silicon | `mlx-community/whisper-large-v3-turbo` | ≈ 1.6 GB | [huggingface.co/mlx-community/whisper-large-v3-turbo](https://huggingface.co/mlx-community/whisper-large-v3-turbo) |
| Windows / Linux / Intel Mac | `large-v3-turbo` (faster-whisper → `mobiuslabsgmbh/faster-whisper-large-v3-turbo`) | ≈ 1.6 GB | [huggingface.co/mobiuslabsgmbh/faster-whisper-large-v3-turbo](https://huggingface.co/mobiuslabsgmbh/faster-whisper-large-v3-turbo) |
Original model: OpenAI Whisper, MIT licence — [github.com/openai/whisper](https://github.com/openai/whisper). Cache: `~/.cache/huggingface/hub` (Windows `%USERPROFILE%\.cache\huggingface\hub`). No login needed. Smaller/faster: `WHISPER_MODEL=small` (≈ 0.5 GB, less precise timing).

## 6. Voice — cloud APIs (no download, pay-per-use)
| provider | sign up / key | docs | pricing |
|---|---|---|---|
| Sarvam AI (default, Hindi + Indian languages) | [dashboard.sarvam.ai](https://dashboard.sarvam.ai) | [docs.sarvam.ai](https://docs.sarvam.ai) | [sarvam.ai/pricing](https://www.sarvam.ai/pricing) |
| ElevenLabs | [elevenlabs.io/app/settings/api-keys](https://elevenlabs.io/app/settings/api-keys) | [elevenlabs.io/docs](https://elevenlabs.io/docs/api-reference/text-to-speech/convert) | [elevenlabs.io/pricing](https://elevenlabs.io/pricing) |
| OpenAI (gpt-4o-mini-tts) | [platform.openai.com/api-keys](https://platform.openai.com/api-keys) | [platform.openai.com/docs/guides/text-to-speech](https://platform.openai.com/docs/guides/text-to-speech) | [openai.com/api/pricing](https://openai.com/api/pricing/) |
Only one key is needed. Keys live in `.env` (never shipped, never committed).

## 7. Remotion (optional) — `cd remotion && npm install`
`remotion` + `@remotion/cli` 4.0.290, `react` / `react-dom` 19.1 from [npm](https://www.npmjs.com) into `remotion/node_modules` (~150–300 MB). Docs: [remotion.dev/docs](https://www.remotion.dev/docs). Licence: free for individuals and companies ≤ 3 people, otherwise [company licence](https://www.remotion.dev/license).

## 8. AI agent (bring your own)
Any coding agent that can read files and run shell commands. Tested with **Claude Code** — [claude.com/claude-code](https://claude.com/claude-code) (paid Claude plan). Opening this folder in Claude Code auto-loads `CLAUDE.md` → `AGENTS.md` and the skill in `.claude/skills/`.

## What IS in the kit (ours)
Engine code (`engine/`), tools (`tools/`), docs, skill, templates, series files, one sample episode (script, our generated audio, our rendered reel/cover/stills), reference stills of our own renders, and `engine/fonts/fonts.json` (the font manifest — not the fonts).
