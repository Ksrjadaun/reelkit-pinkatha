# 13 · Hardware, specs and costs

## System requirements

| | Minimum | Recommended |
|---|---|---|
| OS | macOS 12+, Windows 10/11 (64-bit), Ubuntu 20.04+ | macOS 14+ on Apple Silicon, Windows 11 |
| CPU | 4 cores (Intel i5 8th gen / Ryzen 5 2000 / Apple M1) | 8+ cores (Apple M2/M3/M4, Ryzen 7, Intel i7 12th gen+) |
| RAM | 8 GB | 16 GB |
| GPU | not required | Apple Silicon (Whisper runs on Metal) or NVIDIA with CUDA (faster Whisper) |
| Disk | 6 GB free | 10 GB free |
| Internet | needed for voice generation (API) and first-time downloads | — |

### Disk breakdown
| item | size |
|---|---|
| Python env (`.venv`, uv) | ~1.2 GB on Apple Silicon (mlx-whisper pulls in torch) / ~1 GB with faster-whisper |
| Chromium headless shell (Playwright) | ~150 MB |
| Whisper large-v3-turbo model (Hugging Face cache) | ~1.6 GB |
| Remotion (optional, `remotion/node_modules`) | ~300 MB |
| one finished episode (takes + mix + mp4 + cover + stills) | 60–120 MB |

## Measured performance (Apple M3 Pro, 11-core CPU, 18 GB RAM, macOS)
| step | time |
|---|---|
| 3 voice takes (Sarvam, 30 s script) | ~10–20 s (network) |
| Whisper word timing, 30 s audio (mlx-whisper, warm) | ~3–5 s (first run adds the 1.6 GB download) |
| music bed + mix + loudness | ~3 s |
| full render, 29.6 s reel (888 frames) | 2–3 min (measured 2:07 and 2:52 with other renders running in parallel) |
| one still | ~2 s (includes browser start) |
| cover | ~3 s |

Estimates for other machines (not measured): Windows laptop, 4-core i5, CPU-only Whisper (int8) → timing 30–60 s, render 3–5 min. NVIDIA GPU → Whisper ~5 s.

## Output spec
| | |
|---|---|
| video | 1080 × 1920 (9:16), 30 fps, H.264 High, yuv420p, CRF 20 capped at 12 Mb/s, `+faststart` |
| audio | AAC 192 kb/s, 48 kHz; mix normalised to −14 LUFS integrated, −2 dBFS peak (≤ −1.5 after AAC encode) |
| length | 25–45 s typical (hard cap 59 s) |
| file size | ~45 MB per 30 s (film grain keeps the bitrate near the 12 Mb/s cap; Instagram re-encodes on upload) |
| cover | PNG 1080 × 1920 + 3:4 grid preview |
| captions | burned in (no separate SRT); `audio/words.json` holds per-word timings if you need an SRT |

## Running costs per episode
| item | cost |
|---|---|
| voice — Sarvam bulbul (3 takes of ~400 characters) | ≈ ₹2–5 |
| voice — ElevenLabs | ≈ 1,200–1,500 credits for 3 takes (plan-dependent) |
| voice — OpenAI gpt-4o-mini-tts | ≈ $0.02–0.05 |
| Whisper, rendering, music | ₹0 (all local) |
| AI agent (Claude Code / any agent) writing shots.js | your agent subscription |

Prices change — check each provider's pricing page.
