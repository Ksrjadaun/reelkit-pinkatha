"""usage: ./rk listing <ep> [times]     e.g. ./rk listing ep01 2,9,13,18.6,22,27
Builds seller-page media from a finished episode into listing/:
  preview.mp4          the full reel (with sound)          preview-silent.mp4  muted loop for marketplaces that autoplay
  screens/sNN.png      1080x1920 screenshots at the given seconds (default: 6 evenly spaced)
  screens-grid.png     the screenshots side by side (2400x1420) — hero image for the listing
  cover.png            the episode cover
LISTING.md (product description) is written by hand / by the agent — see docs/human/13-selling.md."""
import shutil, sys
from _common import ROOT, ep_dir, ffmpeg, duration

ep = ep_dir(sys.argv[1]); out = ROOT / "listing"; (out / "screens").mkdir(parents=True, exist_ok=True)
reel = ep / "out" / "reel.mp4"; d = duration(reel)
ts = [float(t) for t in sys.argv[2].split(",")] if len(sys.argv) > 2 else [round(d * (i + .5) / 6, 2) for i in range(6)]
shutil.copy(reel, out / "preview.mp4"); ffmpeg("-i", reel, "-an", "-c:v", "copy", out / "preview-silent.mp4")
if (ep / "out" / "cover.png").exists(): shutil.copy(ep / "out" / "cover.png", out / "cover.png")
for f in (out / "screens").glob("s*.png"): f.unlink()
for i, t in enumerate(ts): ffmpeg("-ss", t, "-i", reel, "-frames:v", "1", out / "screens" / f"s{i + 1:02d}.png")
n = len(ts); ffmpeg("-i", out / "screens" / "s%02d.png", "-vf", f"scale=-1:1380,tile={n}x1:padding=20:margin=20:color=0x15101c,scale=2400:-1", "-frames:v", "1", out / "screens-grid.png")
print(f"listing/ <- {ep.name}: preview.mp4, {n} screenshots, screens-grid.png, cover.png")
