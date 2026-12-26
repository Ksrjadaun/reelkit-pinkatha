"""usage: ./rk doctor      checks this machine can run the whole kit. Keys are only checked for presence, never printed."""
import importlib, platform, shutil, subprocess, sys
from _common import ROOT, env_key, brand

bad = 0
def row(ok, name, note=""):
    global bad; bad += 0 if ok else 1; print("ok  " if ok else "FAIL", name, note)
for t in ("ffmpeg", "ffprobe", "uv", "node"): row(bool(shutil.which(t)), t, shutil.which(t) or "not on PATH — see docs/human/00-setup.md")
row(sys.version_info >= (3, 10), "python", sys.version.split()[0])
for m in ("numpy", "scipy", "soundfile", "pyloudnorm", "playwright"):
    try: importlib.import_module(m); row(True, m)
    except Exception as e: row(False, m, str(e))
asr = "mlx_whisper" if sys.platform == "darwin" and platform.machine() == "arm64" else "faster_whisper"
try: importlib.import_module(asr); row(True, f"whisper ({asr})", "model downloads on first ./rk words")
except Exception as e: row(False, asr, str(e))
try:
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p: p.chromium.launch().close()
    row(True, "chromium (playwright)")
except Exception as e: row(False, "chromium", "run: ./rk setup")
v = brand()["voice"]["provider"]; keys = {"sarvam": "SARVAM_API_KEY", "elevenlabs": "ELEVENLABS_API_KEY", "openai": "OPENAI_API_KEY"}
for p, k in keys.items(): print("ok  " if env_key(k) else ("FAIL" if p == v else "--  "), k, "(default voice provider)" if p == v else "(optional)") if True else None
if not env_key(keys[v]): bad += 1
import json
for f in json.loads((ROOT / "engine" / "fonts" / "fonts.json").read_text(encoding="utf-8")): row((ROOT / "engine" / "fonts" / f).exists(), "font", f + ("" if (ROOT / "engine" / "fonts" / f).exists() else " missing — ./rk setup"))
print("\nall good" if not bad else f"\n{bad} problem(s) — fix them, then re-run ./rk doctor"); sys.exit(1 if bad else 0)
