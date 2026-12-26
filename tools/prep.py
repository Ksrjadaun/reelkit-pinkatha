"""usage: ./rk prep <ep>
Builds <ep>/build/ for the renderer:
  words.js    WORDS = [{w, s, e}]  -> captions.txt tokens (what viewers read) with audio/words.json timings (what the voice said)
  episode.js  EPISODE = episode.json + computed duration
  index.html  engine/player.html with paths filled in
Checks: captions.txt and script.txt must have the SAME number of whitespace tokens (1:1 mapping)."""
import json
from _common import ROOT, ep_dir, episode, load_json, tokens, duration, die

import json as _j
for _f in _j.loads((ROOT / "engine" / "fonts" / "fonts.json").read_text(encoding="utf-8")):
    if not (ROOT / "engine" / "fonts" / _f).exists(): die(f"font {_f} missing — run ./rk setup (downloads public fonts + Chromium)")
ep = ep_dir(__import__("sys").argv[1]); cfg = episode(ep)
W = load_json(ep / "audio" / "words.json"); cap = tokens(ep / "captions.txt"); scr = tokens(ep / "script.txt")
if len(cap) != len(scr): die(f"captions.txt has {len(cap)} tokens, script.txt has {len(scr)} — they must match 1:1 (add/merge caption words; ./rk check shows both counts)")
if len(W) != len(cap): die(f"words.json has {len(W)} entries, captions {len(cap)} — re-run ./rk words {ep.name}")
dur = cfg.get("duration") or round(max(W[-1]["e"], duration(ep / "audio" / "vo.wav")) + cfg.get("tail", 0.75), 2)
# moments tied to a word instead of a fixed second, so they follow the voice if the take changes:
#   cover: {"word": 44, "offset": 0.3}  ->  cover.t            grade: [["w65-0.2", "dusk"]]  ->  [[<seconds>, "dusk"]]
def _wt(v):
    m = __import__("re").fullmatch(r"w(\d+)([+-][\d.]+)?", v.strip()) if isinstance(v, str) else None
    return round(W[int(m.group(1))]["s"] + float(m.group(2) or 0), 3) if m and int(m.group(1)) < len(W) else v
cv = cfg.get("cover")
if isinstance(cv, dict) and isinstance(cv.get("word"), int) and 0 <= cv["word"] < len(W): cfg["cover"] = {**cv, "t": round(W[cv["word"]]["s"] + cv.get("offset", 0.3), 3)}
if isinstance(cfg.get("grade"), list): cfg["grade"] = [[_wt(g[0]), *g[1:]] if isinstance(g, list) and g else g for g in cfg["grade"]]
b = ep / "build"; b.mkdir(exist_ok=True)
(b / "words.js").write_text("const WORDS = " + json.dumps([{"w": c, "s": x["s"], "e": x["e"]} for c, x in zip(cap, W)], ensure_ascii=False) + ";\n", encoding="utf-8")
(b / "episode.js").write_text("const EPISODE = " + json.dumps({**cfg, "duration": dur}, ensure_ascii=False) + ";\n", encoding="utf-8")
eng = "../../../engine/"
(b / "index.html").write_text((ROOT / "engine" / "player.html").read_text(encoding="utf-8").replace("{{ENGINE}}", eng).replace("{{EP}}", "../"), encoding="utf-8")
print(f"{ep.name}: {len(cap)} words, duration {dur}s -> build/")
