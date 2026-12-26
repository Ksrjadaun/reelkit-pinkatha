"""usage: ./rk setup [--whisper] [--flux [--check]]
One-time download of everything public this kit needs (nothing below is shipped inside the kit):
  1. fonts listed in engine/fonts/fonts.json (Google Fonts, SIL Open Font License) + their licence text, checked by sha256
  2. headless Chromium for Playwright (~150 MB)
  3. --whisper: pre-download the Whisper large-v3-turbo model (~1.6 GB) now instead of on the first ./rk words
  4. --flux (image kits only, needs engine/models.json): install/verify the image runtime for this machine and download the
     FLUX.2 klein 4B weights listed in engine/models.json from Hugging Face (Mac ~16 GB, NVIDIA ~10.8 GB). --check = verify only.
Python packages themselves come from `uv sync` (pyproject.toml / uv.lock). Full list with sizes: DEPENDENCIES.md."""
import hashlib, json, os, platform, subprocess, sys, urllib.request
from _common import ROOT

F = ROOT / "engine" / "fonts"; spec = json.loads((F / "fonts.json").read_text(encoding="utf-8"))
for name, d in spec.items():
    for key, dst in (("url", F / name), ("licence", F / d.get("licence_file", f"OFL-{name.split('.')[0]}.txt"))):
        if key not in d: continue
        ok = dst.exists() and (key != "url" or hashlib.sha256(dst.read_bytes()).hexdigest() == d["sha256"])
        if not ok:
            print("download", dst.name, "<-", d[key]); data = urllib.request.urlopen(d[key], timeout=60).read()
            if key == "url" and hashlib.sha256(data).hexdigest() != d["sha256"]: sys.exit(f"sha256 mismatch for {name} — the upstream file changed; see DEPENDENCIES.md")
            dst.write_bytes(data)
        print("ok  ", dst.name)
subprocess.run([sys.executable, "-m", "playwright", "install", "chromium"], check=True); print("ok   chromium")
if "--whisper" in sys.argv:
    if sys.platform == "darwin" and platform.machine() == "arm64":
        from huggingface_hub import snapshot_download; snapshot_download("mlx-community/whisper-large-v3-turbo")
    else:
        from faster_whisper import WhisperModel; WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
    print("ok   whisper large-v3-turbo")
M = ROOT / "engine" / "models.json"
if "--flux" in sys.argv and M.exists():
    import shutil
    spec = json.loads(M.read_text(encoding="utf-8")); check = "--check" in sys.argv
    be = "mflux" if sys.platform == "darwin" else "diffusers"
    if be == "mflux" and platform.machine() != "arm64": sys.exit("FLUX on Mac needs Apple Silicon (M1–M4). Generate stills on an Apple Silicon Mac or an NVIDIA PC — docs/human/15-flux.md")
    B = spec["backends"][be]; print(f"FLUX backend: {be} — {B['when']}")
    if be == "mflux" and not shutil.which("mflux-generate-flux2"):
        if check: sys.exit("FAIL mflux not installed — run ./rk setup --flux")
        subprocess.run(["uv", "tool", "install", "--python", "3.12", "mflux==0.15.5"], check=True)
        if not shutil.which("mflux-generate-flux2"): sys.exit("mflux installed but not on PATH: run `uv tool update-shell`, open a new terminal, re-run ./rk setup --flux")
    if be == "diffusers":
        try:
            import torch, diffusers  # noqa: F401
            print("ok   torch", torch.__version__, "CUDA:", torch.cuda.is_available() and torch.cuda.get_device_name(0))
            if not torch.cuda.is_available(): print("WARN no CUDA GPU — FLUX will be very slow on CPU (docs/human/15-flux.md → No GPU)")
        except ImportError:
            sys.exit("FAIL image stack missing — run: uv sync --extra flux   then: ./rk setup --flux")
    from huggingface_hub import HfApi, snapshot_download, try_to_load_from_cache
    for d in B["downloads"]:
        try:
            live = HfApi().model_info(d["repo"]).sha
            if live != d["tested_revision"]: print(f"note {d['repo']} main = {live[:10]}, tested {d['tested_revision'][:10]} — usually fine; pin with revision= if outputs change")
        except Exception as e: print("note could not reach Hugging Face:", e)
        if not check:
            print(f"download {d['repo']} ({sum(d['big_files'].values()) / 1e9:.1f} GB, resumes if interrupted) <- {d['url']}")
            snapshot_download(d["repo"], allow_patterns=d["include"])
        for f, size in d["big_files"].items():
            p = try_to_load_from_cache(d["repo"], f)
            ok = isinstance(p, str) and os.path.getsize(p) == size
            print("ok  " if ok else "FAIL", f"{d['repo']}/{f}", f"{size / 1e9:.2f} GB", "" if ok else "(missing or incomplete — run ./rk setup --flux)")
    print("FLUX ready — smoke test: ./rk flux \"a cute chibi red berry on a leaf, painterly\" out/flux-test.png")
elif (ROOT / "tools" / "flux.py").exists(): print("info image model: run ./rk setup --flux (downloads FLUX weights, docs/human/15-flux.md)")
print("setup done — run ./rk doctor")
