"""usage: ./rk next [ep]     prints where the episode stands and the ONE step to do now (the step card from docs/steps/).
The agent loop is: ./rk next <ep>  ->  do exactly that card  ->  stop at its STOP line  ->  ./rk next <ep> again.
No ep: lists episodes and their step. State = files that exist + gates in state.json (./rk approve)."""
import sys
from _common import ROOT, EPISODES, ep_dir, state, brand, episode, env_key

STEPS = ["", "1-script", "2-voice", "3-animate", "4-finish", "5-handoff"]
TPL = ROOT / "templates" / "episode"


def filled(ep, name):
    f = ep / name
    return f.exists() and f.read_text(encoding="utf-8").strip() not in ("", (TPL / name).read_text(encoding="utf-8").strip())


def step_of(ep):
    g = state(ep).get("gates", {}); a = ep / "audio"; o = ep / "out"
    if not (filled(ep, "script.txt") and filled(ep, "captions.txt") and "script" in g): return 1
    if not ("audio" in g and (a / "vo.wav").exists() and (a / "words.json").exists()): return 2
    if not (filled(ep, "shots.js") and "stills" in g): return 3
    if not ((a / "mix.wav").exists() and (o / "reel.mp4").exists() and (o / "cover.png").exists() and filled(ep, "post.md")): return 4
    return 5


def have(ep):
    a = ep / "audio"; o = ep / "out"; takes = sorted(p.stem for p in (a / "takes").glob("t*.wav")) if (a / "takes").exists() else []
    items = [("script", filled(ep, "script.txt")), ("captions", filled(ep, "captions.txt")), (f"takes {' '.join(takes)}", bool(takes)), ("vo.wav", (a / "vo.wav").exists()),
             ("words.json", (a / "words.json").exists()), ("shots.js", filled(ep, "shots.js")), ("review.jpg", (o / "review.jpg").exists()), ("mix.wav", (a / "mix.wav").exists()),
             ("reel.mp4", (o / "reel.mp4").exists()), ("cover.png", (o / "cover.png").exists()), ("post.md", filled(ep, "post.md"))]
    return ", ".join(n for n, ok in items if ok) or "nothing yet"


if len(sys.argv) < 2:
    eps = sorted(d for d in EPISODES.iterdir() if (d / "episode.json").exists())
    for d in eps: print(f"{d.name}: step {step_of(d)}/5 ({STEPS[step_of(d)][2:]})")
    print('New episode: ./rk new_episode <num> <slug> "<Title>"  then  ./rk next ep<NN>')
    sys.exit(0)
ep = ep_dir(sys.argv[1]); eid = ep.name.split("-")[0]; n = step_of(ep); st = state(ep)
print(f"{ep.name} · step {n}/5 · {STEPS[n][2:].upper()}")
print("gates OK'd by user:", ", ".join(f"{k} ({v})" for k, v in st.get("gates", {}).items()) or "none")
print("exists:", have(ep))
for note in st.get("notes", []): print("note:", note)
if n <= 4 and not episode(ep).get("example"):
    B = brand(); need = [k for k in ("handle", "brand_hashtag", "series") if not str(B.get(k, "")).strip()]
    if need:
        print(f'SETUP NEEDED: brand.json has no {" / ".join(need)}. Ask the user once: "What is your account handle and brand hashtag, and is this part of a series — which name? (say none for stand-alone stories)". '
              'Write the answers into brand.json ("handle": "@…", "brand_hashtag": "#…", "series": "<name>" or "none"). Never invent them, and never assume the example episode\'s series. The post kit (step 4) cannot pass without the hashtag.')
if n <= 2:   # the voice step needs an API key: say so early, so the user can add it while the script is being written
    prov = {**brand().get("voice", {}), **episode(ep).get("voice", {})}.get("provider", "sarvam"); key = {"sarvam": "SARVAM_API_KEY", "elevenlabs": "ELEVENLABS_API_KEY", "openai": "OPENAI_API_KEY"}.get(prov)
    if key and not env_key(key):
        print(f"SETUP NEEDED: {key} is not set, so step 2 (voice) cannot run. Tell the user now: open the file .env in the kit folder and put the key after {key}=  (they edit the file themselves — never ask them to paste a key in chat, never write a key yourself). Step 1 can go on meanwhile.")
print()
print((ROOT / "docs" / "steps" / f"{STEPS[n]}.md").read_text(encoding="utf-8").replace("epNN", eid).strip())
