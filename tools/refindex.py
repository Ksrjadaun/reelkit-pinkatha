"""usage: ./rk refindex [ep01]   -> refs/stills/INDEX.md: for every reference still, the moment in the reel it comes from —
shot, caption on screen, the narration being spoken (script + Roman), nearby music cues — read from the episode's
shots.js, captions.txt, audio/words.json and episode.json. Agents can't listen to audio; this file is how they 'hear' the stills."""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
arg = sys.argv[1] if len(sys.argv) > 1 else "ep01"
ep = next(d for d in sorted((ROOT / "episodes").iterdir()) if d.name == arg or d.name.startswith(arg + "-"))
W = json.loads((ep / "audio" / "words.json").read_text(encoding="utf-8"))
cap = (ep / "captions.txt").read_text(encoding="utf-8").split()
cfg = json.loads((ep / "episode.json").read_text(encoding="utf-8"))
src = (ep / "shots.js").read_text(encoding="utf-8")
WT = lambda i: W[int(i)]["s"]
def num(expr):   # shot times are numbers or WT(i) (+/- offset)
    expr = re.sub(r"WT\((\d+)\)", lambda m: str(WT(m.group(1))), expr)
    try: return float(eval(expr, {"__builtins__": {}}))
    except Exception: return None
shots = []   # any shots.js layout: each `t0:` starts a shot (t1 = its own t1 or the next shot's t0); label = comment on that line or just above
lines = src.splitlines()
for n, ln in enumerate(lines):
    m = re.search(r"\bt0:\s*([^,}]+)", ln)
    if not m or ln.lstrip().startswith("//"): continue
    t1 = re.search(r"\bt1:\s*([^,}]+)", ln)
    lab = ln.split("//", 1)[1].strip() if "//" in ln else next((lines[k].strip().lstrip("{/ ").strip() for k in (n - 1, n - 2) if k >= 0 and "//" in lines[k]), "")
    lab = re.sub(r"^\d+\s*[—–-]\s*", "", lab)
    shots.append([len(shots) + 1, lab, num(m.group(1)), num(t1.group(1)) if t1 else None])
for i, s_ in enumerate(shots):
    if s_[3] is None: s_[3] = shots[i + 1][2] if i + 1 < len(shots) else 1e9
cues = [(WT(c["word"]) + c.get("offset", 0), c["kind"]) for c in cfg.get("music", {}).get("cues", [])]
out = [f"# Reference stills — what is heard at each frame ({ep.name})", "",
       "Agents can't listen to `audio/vo.wav` or `audio/mix.wav`. Use this table to know what is being said and played under each still.",
       f"Voice: {cfg.get('voice') or 'brand.json default'} · full timings: `episodes/{ep.name}/audio/words.json` · regenerate: `./rk refindex {arg}`", "",
       "| still | time | shot | caption on screen (Roman) | narration spoken (script) | music cue ±0.6 s |", "|---|---|---|---|---|---|"]
for f in sorted((ROOT / "refs" / "stills").glob("t*.jpg")):
    t = float(f.stem[1:])
    sh = next((f"{n} — {d}" for n, d, a, b in shots if a is not None and b is not None and a <= t < b), "")
    near = [i for i, w in enumerate(W) if w["s"] <= t + .6 and w["e"] >= t - 1.2]
    spoken = " ".join(W[i]["w"] for i in near); roman = " ".join(cap[i] for i in near if i < len(cap))
    cue = ", ".join(k for ct, k in cues if abs(ct - t) <= .6)
    out.append(f"| ![]({f.name}) `{f.name}` | {t:.2f} s | {sh} | {roman} | {spoken} | {cue} |")
(ROOT / "refs" / "stills" / "INDEX.md").write_text("\n".join(out) + "\n", encoding="utf-8")
print(f"refs/stills/INDEX.md  ({len(out) - 7} stills, {len(shots)} shots parsed)")
