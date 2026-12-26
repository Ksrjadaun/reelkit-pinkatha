"""usage: ./rk parity <ep> [t1,t2,…]     PSNR (dB) between out/reel.mp4 and out/poc-original.mp4 at those seconds (default 6 evenly spaced).
Use after converting a POC into a kit: ≥ 30 dB = same picture (encoder differences only); a low value on one shot = something changed there."""
import re, subprocess, sys, tempfile
from _common import ep_dir, duration, ffmpeg, die

ep = ep_dir(sys.argv[1]); a, b = ep / "out" / "reel.mp4", ep / "out" / "poc-original.mp4"
if not (a.exists() and b.exists()): die("need out/reel.mp4 and out/poc-original.mp4")
d = min(duration(a), duration(b))
ts = [float(t) for t in sys.argv[2].split(",")] if len(sys.argv) > 2 else [round(d * (i + .5) / 6, 2) for i in range(6)]
low = 0
with tempfile.TemporaryDirectory() as tmp:
    for t in ts:
        ffmpeg("-ss", t, "-i", a, "-frames:v", 1, f"{tmp}/a.png"); ffmpeg("-ss", t, "-i", b, "-frames:v", 1, f"{tmp}/b.png")
        r = subprocess.run(["ffmpeg", "-i", f"{tmp}/a.png", "-i", f"{tmp}/b.png", "-lavfi", "psnr", "-f", "null", "-"], capture_output=True, text=True).stderr
        v = re.search(r"average:([\d.inf]+)", r).group(1); ok = v == "inf" or float(v) >= 30; low += not ok
        print(f"{t:7.2f}s  {v:>6} dB  {'ok' if ok else 'DIFFERENT'}")
print("all frames match" if not low else f"{low} frame(s) differ — expected only where you changed a shot on purpose")
