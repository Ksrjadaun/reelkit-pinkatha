"""usage: ./rk pick <ep> t2 [--tempo 1.0] [--keep-silence]
Approve a take: <ep>/audio/takes/t2.wav -> <ep>/audio/vo.wav (48 kHz mono, head/tail silence trimmed to 0.15 s, optional tempo).
Tempo: 0.95–1.06 only; past that the voice sounds processed. Re-run ./rk words afterwards (timings change)."""
import argparse
from _common import ep_dir, ffmpeg, duration, die, need_gate

ap = argparse.ArgumentParser(); ap.add_argument("ep"); ap.add_argument("take"); ap.add_argument("--tempo", type=float, default=1.0); ap.add_argument("--keep-silence", action="store_true")
a = ap.parse_args(); ep = ep_dir(a.ep); src = ep / "audio" / "takes" / f"{a.take}.wav"
if not src.exists(): die(f"{src} missing")
need_gate(ep, "audio", "the user must OK a voice take before it is picked")
if not .9 <= a.tempo <= 1.1: die("tempo must be 0.9–1.1")
f = [] if a.keep_silence else ["silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15", "areverse",
                               "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15", "areverse"]
if a.tempo != 1.0: f.append(f"atempo={a.tempo}")
ffmpeg("-i", src, *(["-af", ",".join(f)] if f else []), "-ar", "48000", "-ac", "1", ep / "audio" / "vo.wav")
(ep / "audio" / "TAKE").write_text(f"{a.take} tempo={a.tempo}\n", encoding="utf-8")
print(f"vo.wav <- {a.take} ({duration(ep / 'audio' / 'vo.wav'):.2f}s). Next: ./rk words {ep.name}")
