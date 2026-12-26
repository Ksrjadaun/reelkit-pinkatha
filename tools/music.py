"""usage: ./rk music <ep> [--bed path/to/track.mp3]
--bed uses YOUR licensed track (looped/trimmed to length) instead of the synthesised bed; story cues are still added on top.
Synthesises the style's music bed (engine/music.py: score()) for the episode's length + story cues, ducks it under the VO and writes:
  audio/music.wav  bed alone      audio/mix.wav  final mix, loudness-normalised to brand.json loudness_lufs (default -14 LUFS, -1.5 dBTP)
Cues live in episode.json  "music": {"cues": [{"word": 29, "kind": "splash"}, ...]}  — kinds are listed in engine/music.py.
If engine/style.json has "auto_cue", that scene-change sound is added automatically on every shot that has a transition in shots.js ("auto_bells": false in episode.json music turns that off).
Everything is generated in numpy: no samples, no licences to worry about."""
import importlib.util, json, sys
import numpy as np, soundfile as sf
from _common import ROOT, ep_dir, episode, brand, load_json, ffmpeg, shot_starts

SR = 48000
ep = ep_dir(sys.argv[1]); cfg = episode(ep)
spec = importlib.util.spec_from_file_location("style_music", ROOT / "engine" / "music.py"); M = importlib.util.module_from_spec(spec); spec.loader.exec_module(M)
if not (ep / "build" / "episode.js").exists(): __import__("subprocess").run([sys.executable, str(ROOT / "tools" / "prep.py"), str(ep)], check=True)
dur = json.loads((ep / "build" / "episode.js").read_text(encoding="utf-8").split("=", 1)[1].rstrip(";\n"))["duration"]
W = load_json(ep / "audio" / "words.json")
cues = [(W[c["word"]]["s"] + c.get("offset", 0), c["kind"]) for c in cfg.get("music", {}).get("cues", [])]
auto = 0
AC = load_json(ROOT / "engine" / "style.json").get("auto_cue")   # e.g. {"kind": "bell", "lead": 0.05}: this style's scene-change sound
if AC and cfg.get("music", {}).get("auto_bells", True):   # one on every crossfade (shots.js `xf`), unless that cue is already there
    for t0, xf in shot_starts(ep, W):
        if xf and t0 > .2 and not any(k == AC["kind"] and abs(t - t0) < .35 for t, k in cues): cues.append((t0 - AC.get("lead", .05), AC["kind"])); auto += 1
    cues.sort()
N = int(SR * dur); x = np.arange(N) / SR
rng = np.random.default_rng(cfg.get("music", {}).get("seed", 3))
if "--bed" in sys.argv:
    tmp = ep / "audio" / "bed.wav"; ffmpeg("-stream_loop", "-1", "-i", sys.argv[sys.argv.index("--bed") + 1], "-t", dur, "-ar", SR, "-ac", 1, tmp)
    bed, _ = sf.read(tmp); bed = np.pad(bed, (0, max(0, N - len(bed))))[:N]; tmp.unlink()
    cue_only = M.score(dur, cues, SR, rng, bed=False) if "bed" in M.score.__code__.co_varnames else np.zeros(N)
    music = bed / max(1e-9, np.abs(bed).max()) * .6 + cue_only[:N]
else:
    music = M.score(dur, cues, SR, rng)[:N]
vo, sr = sf.read(ep / "audio" / "vo.wav")
if vo.ndim > 1: vo = vo.mean(1)
vo = np.interp(np.arange(int(len(vo) * SR / sr)) / SR, np.arange(len(vo)) / sr, vo)
v = np.zeros(N); v[:min(N, len(vo))] = vo[:N]
from scipy.signal import lfilter
env = np.convolve(np.abs(v), np.ones(int(SR * .08)) / int(SR * .08), "same")
duck = lfilter([.0004], [1, -.9996], (env > .01).astype(float))
level = cfg.get("music", {}).get("level", getattr(M, "LEVEL", .2))
music *= (1 - .45 * np.clip(duck, 0, 1)) * np.minimum(x / .6, 1) * np.clip((dur - x) / 1.2, 0, 1)
music /= max(1e-9, np.abs(music).max())
sf.write(ep / "audio" / "music.wav", music * .9, SR)
mix = .9 * v / max(1e-9, np.abs(v).max()) + level * music
import pyloudnorm as pyln
target = brand().get("loudness_lufs", -14)
mix *= 10 ** ((target - pyln.Meter(SR).integrated_loudness(mix)) / 20)
peak = 10 ** (-2.0 / 20); mix = np.where(np.abs(mix) > peak * .8, np.sign(mix) * (peak * .8 + (peak * .2) * np.tanh((np.abs(mix) - peak * .8) / (peak * .2))), mix)   # soft limiter at -2 dBFS (AAC encode adds ~0.1–0.3 dB)
sf.write(ep / "audio" / "mix.wav", mix, SR)
lufs = pyln.Meter(SR).integrated_loudness(mix); pk = 20 * np.log10(max(1e-9, np.abs(mix).max()))
print(f"music {dur}s, {len(cues)} cues ({auto} auto scene-change cues) -> audio/mix.wav   loudness {lufs:.1f} LUFS, peak {pk:.1f} dBFS (target {target} LUFS)")
