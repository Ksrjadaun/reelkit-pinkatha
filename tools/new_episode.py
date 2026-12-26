"""usage: ./rk new_episode 2 sita-ki-agni-pariksha "Sita ki Agni Pariksha"
Creates episodes/ep02-<slug>/ from templates/episode/ with episode.json filled in. Then: ./rk next ep02 (prints the step to do)."""
import shutil, sys
from _common import ROOT, EPISODES, load_json, save_json, die

if len(sys.argv) < 4: die(__doc__)
num, slug, title = int(sys.argv[1]), sys.argv[2], sys.argv[3]
ep = EPISODES / f"ep{num:02d}-{slug}"
if ep.exists(): die(f"{ep.name} already exists")
shutil.copytree(ROOT / "templates" / "episode", ep)
cfg = load_json(ep / "episode.json"); cfg.update(id=f"ep{num:02d}", slug=slug, title=title)
cfg["cover"]["badge"] = f"EP {num:02d}"
ser = str(load_json(ROOT / "brand.json").get("series", "")).strip()   # the user's own series (never the example's); "none" / empty = stand-alone
if "sub" in cfg["cover"] and ser and ser.lower() != "none": cfg["cover"]["sub"] = ser
save_json(ep / "episode.json", cfg)
for d in ("audio/takes", "out"): (ep / d).mkdir(parents=True, exist_ok=True)
save_json(ep / "state.json", {"gates": {}, "notes": []})
print(f"created episodes/{ep.name}/  ->  next: ./rk next ep{num:02d}")
