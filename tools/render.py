"""usage: ./rk render <ep>                      full reel  -> out/reel.mp4 (+ out/sheet.png contact sheet)
       ./rk render <ep> review [9.0,21.2]      ONE small montage, a frame from the middle of every scene (+ the extra seconds you list)
                                               -> out/review.jpg (the agent reads this one image) + full-size out/stills/ (for the user)
       ./rk render <ep> stills 1.5,8,20        frames at those seconds -> out/stills/t001.50.jpg ...
       ./rk render <ep> cover                  cover -> out/cover.png + out/cover-grid.png (3:4 profile-grid crop check)
       ./rk render <ep> video --silent         reel without audio (before music exists)
Runs prep first. Headless Chromium (Playwright) draws engine frames on a 1080x1920 canvas, frames are piped to ffmpeg (H.264, CRF 19, 30 fps)
and muxed with audio/mix.wav. Any JS error aborts the render and is printed."""
import base64, subprocess, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from _common import ROOT, ep_dir, brand, ffmpeg, need_gate

ep = ep_dir(sys.argv[1]); mode = sys.argv[2] if len(sys.argv) > 2 and not sys.argv[2].startswith("--") else "video"
if mode == "video": need_gate(ep, "stills", "the full render comes after the user has OK'd the stills")
subprocess.run([sys.executable, str(ROOT / "tools" / "prep.py"), str(ep)], check=True)
FPS = brand().get("fps", 30); out = ep / "out"; out.mkdir(exist_ok=True)
GRAB = """([a,n,fps,q,cover])=>{const c=document.getElementById('c'),x=c.getContext('2d'),o=[];for(let f=a;f<a+n;f++){x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,1080,1920);
cover?REEL.cover(x):REEL.draw(x,f/fps);o.push(c.toDataURL(q?'image/jpeg':'image/png',q||undefined).split(',')[1])}return o}"""
MONTAGE = """([ts,fps])=>{const c=document.getElementById('c'),x=c.getContext('2d'),n=ts.length,cols=n<=6?Math.min(n,3):n<=8?4:6,cw=n<=6?360:n<=8?320:214,ch=Math.round(cw*16/9),rows=Math.ceil(n/cols),
m=document.createElement('canvas');m.width=cols*cw;m.height=rows*ch;const k=m.getContext('2d'),full=[];k.fillStyle='#000';k.fillRect(0,0,m.width,m.height);
ts.forEach(([t,lab],i)=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,1080,1920);REEL.draw(x,Math.round(t*fps)/fps);full.push(c.toDataURL('image/jpeg',.92).split(',')[1]);
const X=(i%cols)*cw,Y=Math.floor(i/cols)*ch;k.drawImage(c,X,Y,cw,ch);k.fillStyle='rgba(0,0,0,.72)';k.fillRect(X,Y,cw,26);k.fillStyle='#fff';k.font=(cw<300?'600 14px':'600 17px')+' sans-serif';k.fillText(lab,X+6,Y+18)});
return [m.toDataURL('image/jpeg',.86).split(',')[1],full]}"""
with sync_playwright() as p:
    b = p.chromium.launch(args=["--allow-file-access-from-files"])
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
    pg.goto((ep / "build" / "index.html").as_uri())
    pg.evaluate("async()=>{await document.fonts.ready;for(const f of document.fonts)await f.load();await REEL.init()}")
    if errs: print("JS ERRORS:", *errs, sep="\n  "); sys.exit(1)
    if mode == "review":
        sh = pg.evaluate("SHOTS.map((s,i)=>[s.t0,s.t1??(SHOTS[i+1]?SHOTS[i+1].t0:REEL.duration)])"); SWD = __import__("json").loads((ROOT / "engine" / "style.json").read_text(encoding="utf-8")).get("scene_word", "scene"); dur = pg.evaluate("REEL.duration")
        ch = pg.evaluate("CHUNKS.map(k=>[k.t0,k.t1])")
        def lit(t, a, b):   # nearest moment (inside the scene) where a caption chunk is fully faded in
            ok = [min(max(t, c0 + .3), c1 - .25) for c0, c1 in ch if c1 - c0 > .6 and c0 + .3 < b - .3 and c1 - .25 > a + .3]
            return min(ok, key=lambda v: abs(v - t)) if ok else t
        ts = [[round(lit(a + (b - a) * .55, a, b), 2), i + 1] for i, (a, b) in enumerate(sh)]; ts = [[t, f"{SWD} {i}  t={t:.1f}s"] for t, i in ts]
        if len(sys.argv) > 3: ts += [[float(t), f"extra  t={float(t):.1f}s"] for t in sys.argv[3].split(",")]
        ts = sorted(([min(t, dur - .05), lab] for t, lab in ts), key=lambda v: v[0])
        d = out / "stills"; d.mkdir(exist_ok=True)
        m, full = pg.evaluate(MONTAGE, [ts, FPS]); (out / "review.jpg").write_bytes(base64.b64decode(m))
        for (t, _), img in zip(ts, full): (d / f"t{t:06.2f}.jpg").write_bytes(base64.b64decode(img))
        print(f"review -> {(out / 'review.jpg').relative_to(ROOT)}  ({len(ts)} frames: {', '.join(lab.replace('  ', ' ') for _, lab in ts)})")
        print(f"full-size copies for the user -> {d.relative_to(ROOT)}/")
    elif mode == "stills":
        d = out / "stills"; d.mkdir(exist_ok=True)
        for t in sys.argv[3].split(","):
            img = pg.evaluate(GRAB, [round(float(t) * FPS), 1, FPS, .92, False])[0]
            (d / f"t{float(t):06.2f}.jpg").write_bytes(base64.b64decode(img))
        print("stills ->", d.relative_to(ROOT))
    elif mode == "cover":
        (out / "cover.png").write_bytes(base64.b64decode(pg.evaluate(GRAB, [0, 1, FPS, 0, True])[0]))
        ffmpeg("-i", out / "cover.png", "-vf", "crop=1080:1440:0:240,scale=540:-1", out / "cover-grid.png")
        print("cover -> out/cover.png, out/cover-grid.png (what the 3:4 profile grid shows)")
    else:
        n = int(pg.evaluate("REEL.duration") * FPS); silent = "--silent" in sys.argv or not (ep / "audio" / "mix.wav").exists()
        cmd = ["ffmpeg", "-loglevel", "error", "-y", "-f", "image2pipe", "-framerate", str(FPS), "-i", "-"]
        if not silent: cmd += ["-i", str(ep / "audio" / "mix.wav"), "-map", "0:v", "-map", "1:a", "-c:a", "aac", "-b:a", "192k", "-shortest"]
        cmd += ["-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-maxrate", "12M", "-bufsize", "24M", "-preset", "medium", "-movflags", "+faststart", str(out / "reel.mp4")]
        ff = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        for i in range(0, n, 10):
            for f in pg.evaluate(GRAB, [i, min(10, n - i), FPS, .94, False]): ff.stdin.write(base64.b64decode(f))
            if i % 150 == 0: print(f"{i}/{n} frames", flush=True)
        ff.stdin.close(); ff.wait()
        cols = 6; rows = -(-int(n / FPS) // cols)
        ffmpeg("-i", out / "reel.mp4", "-vf", f"fps=1,scale=216:-1,tile={cols}x{rows}:padding=4", "-frames:v", "1", out / "sheet.png")
        print("reel ->", (out / "reel.mp4").relative_to(ROOT), "(silent)" if silent else "", "+ out/sheet.png (1 frame per second)")
    if errs: print("JS ERRORS:", *errs, sep="\n  "); sys.exit(1)
    b.close()
