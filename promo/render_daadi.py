"""usage: uv run python promo/render_daadi.py [stills 0.5,2.2,...] [--out DIR]
Renders promo/daadi.html (drawn at 1800x1440, downscaled to 900x720) -> daadi-pinkatha.mp4 (5 s, 30 fps, H.264, no audio) + daadi-pinkatha.png (t=STILL)."""
import base64, subprocess, sys
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(sys.argv[sys.argv.index("--out") + 1]) if "--out" in sys.argv else ROOT / "promo" / "out"
OUT.mkdir(parents=True, exist_ok=True)
FPS, STILL = 30, 2.9
GRAB = """([a,n,fps])=>{const c=document.getElementById('c'),x=c.getContext('2d'),o=[];for(let f=a;f<a+n;f++){SCENE.draw(x,f/fps);o.push(c.toDataURL('image/png').split(',')[1])}return o}"""
SCALE = ["-vf", "scale=900:720:flags=lanczos"]

with sync_playwright() as p:
    b = p.chromium.launch(args=["--allow-file-access-from-files"])
    pg = b.new_page(viewport={"width": 1800, "height": 1440})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
    pg.goto((ROOT / "promo" / "daadi.html").as_uri()); pg.wait_for_timeout(300)
    if errs: print("JS ERRORS:", *errs, sep="\n  "); sys.exit(1)
    def still(t, path):
        raw = OUT / "_raw.png"; raw.write_bytes(base64.b64decode(pg.evaluate(GRAB, [round(t * FPS), 1, FPS])[0]))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, *SCALE, path], check=True); raw.unlink()
    if len(sys.argv) > 2 and sys.argv[1] == "stills":
        for t in sys.argv[2].split(","): still(float(t), OUT / f"daadi-t{float(t):04.2f}.png")
        print("stills ->", OUT)
    else:
        n = int(5 * FPS)
        ff = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-", *SCALE, "-an", "-c:v", "libx264", "-pix_fmt", "yuv420p",
                               "-crf", "17", "-preset", "slow", "-r", str(FPS), "-movflags", "+faststart", str(OUT / "daadi-pinkatha.mp4")], stdin=subprocess.PIPE)
        for i in range(0, n, 10):
            for f in pg.evaluate(GRAB, [i, min(10, n - i), FPS]): ff.stdin.write(base64.b64decode(f))
        ff.stdin.close(); ff.wait()
        still(STILL, OUT / "daadi-pinkatha.png")
        print("->", OUT / "daadi-pinkatha.mp4", OUT / "daadi-pinkatha.png")
    if errs: print("JS ERRORS:", *errs, sep="\n  "); sys.exit(1)
    b.close()
