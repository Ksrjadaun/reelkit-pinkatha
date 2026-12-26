"""usage: ./rk package [version]      -> dist/<kit>-<version>.zip, the clean folder you sell / share.
Leaves out: .env, .venv, node_modules, build caches, raw voice takes, __pycache__, dist/ itself, and listing/ (seller-only media).
Prints the zip size and file count. Check the zip once on a clean machine before listing it."""
import os, sys, zipfile
from pathlib import Path
from _common import ROOT

ver = sys.argv[1] if len(sys.argv) > 1 else "v1"
SKIP_DIRS = {".venv", "node_modules", "build", "__pycache__", "dist", "takes", "listing", ".git", "frames"}
SKIP_FILES = {".env", ".DS_Store", "poc-original.mp4", "review.jpg"}
out = ROOT / "dist" / f"{ROOT.name}-{ver}.zip"; out.parent.mkdir(exist_ok=True)
for sk in (ROOT / ".agents" / "skills").glob("*/SKILL.md"):   # one skill, two homes: Antigravity / Gemini (.agents) and Claude Code (.claude)
    dst = ROOT / ".claude" / "skills" / sk.parent.name; dst.mkdir(parents=True, exist_ok=True); (dst / "SKILL.md").write_bytes(sk.read_bytes())
n = 0
with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for d, dirs, files in os.walk(ROOT):
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for f in files:
            if f in SKIP_FILES or (d.endswith(os.path.join('engine', 'fonts')) and f != 'fonts.json'): continue   # public fonts: ./rk setup downloads them
            p = os.path.join(d, f); arc = Path(ROOT.name, os.path.relpath(p, ROOT)).as_posix()   # forward slashes: opens on every OS
            zi = zipfile.ZipInfo.from_file(p, arc); zi.compress_type = zipfile.ZIP_DEFLATED
            if f == "rk": zi.external_attr = 0o100755 << 16   # keep ./rk executable when unzipped on macOS/Linux
            with open(p, "rb") as fh: z.writestr(zi, fh.read())
            n += 1
print(f"{out.relative_to(ROOT)}  {out.stat().st_size / 1e6:.1f} MB, {n} files")
