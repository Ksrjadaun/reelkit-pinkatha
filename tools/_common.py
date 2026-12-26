"""Shared helpers for every tool: project paths, episode lookup, .env keys, brand + episode config."""
import json, os, re, sys, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EPISODES = ROOT / "episodes"


def die(msg):
    print("ERROR:", msg, file=sys.stderr)
    sys.exit(1)


def ep_dir(arg):
    """'ep01', 'ep01-shabari-ke-ber' or a path -> episode folder."""
    p = Path(arg)
    if p.is_dir() and (p / "episode.json").exists():
        return p.resolve()
    hits = sorted(d for d in EPISODES.iterdir() if d.is_dir() and (d.name == arg or d.name.startswith(arg + "-")))
    if not hits:
        have = ", ".join(d.name for d in sorted(EPISODES.iterdir()) if (d / "episode.json").exists()) or "none"
        die(f"no episode '{arg}' yet (existing: {have}). Create it first: ./rk new_episode <num> <short-slug> \"<Title>\"  — slug = 2–4 lower-case words of the title joined by '-'")
    return hits[0]


def load_json(p):
    return json.loads(Path(p).read_text(encoding="utf-8"))


def save_json(p, d):
    Path(p).write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def brand():
    return load_json(ROOT / "brand.json")


def episode(ep):
    return load_json(ep / "episode.json")


def env_key(name):
    """Key from the environment or ROOT/.env. Never printed."""
    if os.environ.get(name):
        return os.environ[name].strip()
    f = ROOT / ".env"
    if f.exists():
        m = re.search(rf"^{name}=(.*)$", f.read_text(encoding="utf-8"), re.M)
        if m and m.group(1).strip():
            return m.group(1).strip().strip("'\"")
    return None


def tokens(path):
    return Path(path).read_text(encoding="utf-8").split()


def ffmpeg(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *map(str, args)], check=True)


def duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)], capture_output=True, text=True).stdout
    return float(out.strip())


# ---- episode state: approval gates + notes (episodes/<ep>/state.json), used by next / approve / tts / pick / render
GATES = ("script", "audio", "stills")


def state(ep):
    f = ep / "state.json"
    return load_json(f) if f.exists() else {"gates": {}, "notes": []}


def need_gate(ep, gate, why):
    """Stop a tool until the user has approved the step before it."""
    if gate not in state(ep).get("gates", {}):
        die(f"gate '{gate}' is not approved yet — {why}\n  Show it to the user, WAIT for their OK in chat, then run: ./rk approve {ep.name.split('-')[0]} {gate}")


def shot_starts(ep, W):
    """[(t0 seconds, crossfade?)] read from the SHOTS lines of shots.js (`t0: WT(17) - .16, ... xf: .45`). Unparseable lines are skipped."""
    out = []; tk = load_json(ROOT / "engine" / "style.json").get("transition_key", "xf")   # the shot option that marks a scene change with a transition
    for ln in (ep / "shots.js").read_text(encoding="utf-8").splitlines():
        m = re.search(r"\bt0:\s*([^,}]+)", ln)
        if not m or ln.lstrip().startswith("//"): continue
        expr = re.sub(r"WT\((\d+)\)", lambda k: str(W[int(k.group(1))]["s"]), m.group(1))
        try: out.append((float(eval(expr, {"__builtins__": {}})), bool(re.search(rf"\b{tk}:\s*(?:[.\d]*[1-9]|['\"]\w)", ln))))
        except Exception: pass
    return out
