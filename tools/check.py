"""usage: ./rk check <ep>     lints everything that exists so far in the episode and prints ONLY problems (FAIL / WARN) + one summary line.
Run it before every gate and before hand-off. Exit 1 on any FAIL.
  text    script/captions token parity, word count, estimated length, script in Devanagari, captions in Roman
  shots   scenes tile 0..duration, 5-8 scenes per 30 s, 2-7.5 s each, crossfades, scene starts on word starts, every scene draws without a JS error
          at 3 times, same t -> same frame (determinism), no Math.random / Date, CHUNKS cover every token once, KEY in range
  music   cue kinds exist, a bell on every crossfade, a moral cue, mix loudness / peak
  cover   title fields, time, badge position        post  ./rk postkit        out  reel length, stale files, series ledger"""
import json, re, subprocess, sys
from _common import ROOT, ep_dir, episode, brand, load_json, tokens, state

ep = ep_dir(sys.argv[1]); cfg = episode(ep); eid = ep.name.split("-")[0]
TPL = ROOT / "templates" / "episode"
ST = load_json(ROOT / "engine" / "style.json")   # what this style expects (scene counts, cuts, required calls, where figures are drawn)
FIG = ST.get("figure_word", "character"); SW = ST.get("scene_word", "scene"); TK = ST.get("transition_key", "xf")
fails, warns, later = [], [], []
n_ok = 0
def chk(ok, msg, warn=False):
    global n_ok
    if ok: n_ok += 1
    else: (warns if warn else fails).append(msg)
def filled(name):
    f = ep / name
    return f.exists() and f.read_text(encoding="utf-8").strip() not in ("", (TPL / name).read_text(encoding="utf-8").strip())
SENT_END = (".", "?", "!", "।")

# ---------------------------------------------------------------- text
scr = tokens(ep / "script.txt") if filled("script.txt") else []
cap = tokens(ep / "captions.txt") if filled("captions.txt") else []
if not scr: later.append("script")
else:
    n = len(scr); print(f"script: {n} tokens ≈ {n / 2.4:.0f} s at storyteller pace")
    chk(len(cap) == n, f"captions.txt has {len(cap)} tokens, script.txt has {n} — must be equal (1 caption word per script word, same order)")
    chk(55 <= n <= 140, f"script is {n} words — aim 60–90 for 30 s, 100–130 for 45 s", warn=True)
    if cfg.get("lang", "hi") == "hi":
        lat = [t for t in scr if re.search(r"[A-Za-z0-9]", t)]
        chk(not lat, f"script.txt has Latin letters / digits ({' '.join(lat[:6])}) — write Devanagari, numbers as words", warn=True)
        dev = [t for t in cap if re.search(r"[ऀ-ॿ]", t)]
        if ST.get("captions_script", "roman") == "roman": chk(not dev, f"captions.txt has Devanagari ({' '.join(dev[:6])}) — captions are Roman Hinglish")
    if cap and len(cap) == n:
        bad = [i for i in range(n) if (scr[i][-1] in ",.?!।") != (cap[i][-1] in ",.?!।")]
        chk(not bad, f"punctuation differs between script and captions at tokens {bad[:8]} — keep it on the same tokens (caption chunks break there)", warn=True)
    sm = (ep / "story.md").read_text(encoding="utf-8") if (ep / "story.md").exists() else ""
    chk("## Sources" in sm and "<" not in sm.split("## Sources")[1].split("\n## ")[0], "story.md → Sources still has <placeholders> — name the source of every beat, or say 'folk'", warn=True)

# ---------------------------------------------------------------- words
wj = ep / "audio" / "words.json"; W = load_json(wj) if wj.exists() else None
if W is None: later.append("voice + words")
elif scr:
    chk(len(W) == len(scr), f"words.json has {len(W)} entries, script {len(scr)} — re-run ./rk words {eid}")
    run = []; piles = []
    for i in range(1, len(W) + 1):   # 3+ tokens starting within 60 ms of each other = timings piled on one moment
        if i < len(W) and W[i]["s"] - W[i - 1]["s"] < .06: run.append(i)
        else:
            if len(run) >= 2: piles.append(f"{run[0] - 1}–{run[-1]}")
            run = []
    chk(not piles, f"word timings are piled up at tokens {', '.join(piles)} — captions and actions there will fire together: ./rk words {eid} --fix a-b:start-end (seconds)")

# ---------------------------------------------------------------- shots
dur = None; shots = []
if not filled("shots.js") or W is None: later.append("shots.js")
else:
    src = (ep / "shots.js").read_text(encoding="utf-8"); code = re.sub(r"//.*", "", src)
    for bad in ("Math.random", "Date.now", "new Date", "performance.now"):
        chk(bad not in code, f"shots.js uses {bad} — frames must be identical on every render: use RNG(seed) and t only")
    if ST.get("flip_param", True): chk(not re.search(r"\.scale\(\s*-1\s*,", code), f"shots.js mirrors with x.scale(-1, …) — use the {FIG}'s {ST.get('flip_hint', 'flip option')} instead", warn=True)
    for call, msg in ST.get("must_call", {}).items(): chk(call in code, msg)
    for call, msg in ST.get("should_call", {}).items(): chk(call in code, f"shots.js: {msg}", warn=True)
    subprocess.run([sys.executable, str(ROOT / "tools" / "prep.py"), str(ep)], check=True, stdout=subprocess.DEVNULL)
    from playwright.sync_api import sync_playwright
    PROBE = """(TK)=>{SHOTS.forEach((s,i)=>{if(s.t1==null)s.t1=SHOTS[i+1]?SHOTS[i+1].t0:REEL.duration});const c=document.getElementById('c'),x=c.getContext('2d'),o={dur:REEL.duration,shots:SHOTS.map(s=>[s.t0,s.t1,s[TK]?1:0]),chunks:CHUNKS.map(k=>[k.a,k.b]),key:[...KEY],errs:[],nondet:[],ms:0};
let n=0;const T=performance.now(),R=t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,1080,1920);REEL.draw(x,t)};
SHOTS.forEach((s,i)=>{for(const f of [.08,.5,.92]){const t=s.t0+(s.t1-s.t0)*f;try{R(t);n++}catch(e){o.errs.push('#'+(i+1)+' at t='+t.toFixed(2)+'s: '+e.message)}}});o.ms=(performance.now()-T)/Math.max(1,n);
SHOTS.forEach((s,i)=>{const t=Math.round((s.t0+s.t1)/2*30)/30;try{R(t);const a=c.toDataURL('image/jpeg',.7);R(t);if(a!==c.toDataURL('image/jpeg',.7))o.nondet.push(i+1)}catch(e){}});return o}"""
    FRAMING = """(cfg)=>{const m=document.createElement('canvas');m.width=108;m.height=192;const k=m.getContext('2d',{willReadFrequently:true}),c=document.getElementById('c'),x=c.getContext('2d'),out=[],undo=[];
if(cfg.wrap){const n=cfg.wrap,orig=window[n],layer=new Function('return '+cfg.canvas)();window[n]=function(...a){const r=orig(...a);k.drawImage(layer,0,0,108,192);return r};undo.push(()=>window[n]=orig)}
let busy=false,heads=[];for(const n of cfg.figures||[]){const orig=window[n];if(typeof orig!=='function')continue;window[n]=function(ctx,...a){const r=orig(ctx,...a);
if(!busy&&ctx&&ctx.getTransform){busy=true;const t=ctx.getTransform();if(cfg.head_r&&r&&r.head){const [hx,hy]=r.head;heads.push([t.a*hx+t.c*hy+t.e,t.b*hx+t.d*hy+t.f,cfg.head_r*Math.hypot(t.a,t.b)*(typeof a[3]==='number'?a[3]:1)])}k.save();k.setTransform(.1,0,0,.1,0,0);k.transform(t.a,t.b,t.c,t.d,t.e,t.f);try{orig(k,...a)}catch(e){}k.restore();busy=false}return r};undo.push(()=>window[n]=orig)}
SHOTS.forEach((s,i)=>{for(const f of [.3,.55,.8]){const t=s.t0+(s.t1-s.t0)*f;k.clearRect(0,0,108,192);heads=[];x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;try{s.draw(x,t-s.t0,t,s.t1-s.t0)}catch(e){continue}
const d=k.getImageData(0,0,108,192).data,on=(X,Y)=>d[(Y*108+X)*4+3]>60;let all=0,top=0,cap=0,capN=0;
for(let Y=0;Y<192;Y++)for(let X=0;X<108;X++)if(on(X,Y)){all++;if(Y<2)top++}
const ch=CHUNKS.find(q=>t>=q.t0&&t<=q.t1);if(ch){const y=ch.o?.y??EPISODE.captions?.y??cfg.caption_y??560,sz=ch.o?.size||EPISODE.captions?.size||cfg.caption_size||62,y0=Math.floor((y-sz*1.05)/10),y1=Math.ceil((y+sz*.3)/10);
if(cfg.head_r){capN=1;cap=heads.some(([hx,hy,hr])=>hx>100&&hx<980&&hy+hr>y-sz*1.05&&hy-hr<y+sz*.3)?1:0}
else for(let Y=Math.max(0,y0);Y<=Math.min(191,y1);Y++)for(let X=27;X<81;X++){capN++;if(on(X,Y))cap++}}
out.push([i+1,+t.toFixed(1),all/(108*192),top,capN?cap/capN:0])}});undo.forEach(f=>f());return out}"""
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--allow-file-access-from-files"]); pg = b.new_page(viewport={"width": 1080, "height": 1920})
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        pg.goto((ep / "build" / "index.html").as_uri())
        r = None
        try:
            pg.evaluate("async()=>{await document.fonts.ready;for(const f of document.fonts)await f.load();await REEL.init()}")
            r = pg.evaluate(PROBE, TK)
            if not r["errs"] and ST.get("figure_layer"): r["framing"] = pg.evaluate(FRAMING, ST["figure_layer"])
        except Exception as e:
            errs.append(str(e).splitlines()[0][:300])
        b.close()
    for e in dict.fromkeys(errs): fails.append(f"shots.js JS error: {e}")
    if r:
        dur = r["dur"]; shots = r["shots"]; N = len(W)
        for e in r["errs"]: fails.append(f"JS error while drawing {e}")
        chk(not r["nondet"], f"{SW}s {r['nondet']} draw a different picture for the same t — something is random or stateful")
        chk(abs(shots[0][0]) < .02, f"first scene must start at t0: 0 (it starts at {shots[0][0]:.2f})")
        chk(abs(shots[-1][1] - dur) < .05, f"last scene must end at EPISODE.duration ({dur}); it ends at {shots[-1][1]:.2f}")
        gaps = [i + 2 for i in range(len(shots) - 1) if abs(shots[i][1] - shots[i + 1][0]) > .02]
        chk(not gaps, f"{SW}s {gaps}: t0 must equal the previous one's t1 ({SW}s tile the timeline)")
        n0, n1 = ST["scenes_per_30s"]; s0, s1 = ST["scene_seconds"]
        lo, hi = max(3, round(dur / 30 * n0) - 1), round(dur / 30 * n1) + 1
        chk(lo <= len(shots) <= hi, f"{len(shots)} {SW}s for {dur:.0f} s — {ST['scene_rule']}", warn=True)
        odd = [f"{i + 1} ({b - a:.1f}s)" for i, (a, b, _) in enumerate(shots) if not s0 <= b - a <= s1]
        chk(not odd, f"{SW} length outside {s0}–{s1} s: {', '.join(odd)}", warn=True)
        hard = [i + 1 for i, s in enumerate(shots) if i and not s[2]]
        if ST.get("hard_cuts") == "rare": chk(not hard, f"{SW}s {hard} start with a hard cut — {ST['cut_hint']}", warn=True)
        starts = [w["s"] for w in W]
        off = [f"{i + 1} (t0 {a:.2f})" for i, (a, _, _) in enumerate(shots) if i and min(abs(a - s) for s in starts) > .25]
        chk(not off, f"{SW} starts not on a word start (±0.25 s): {', '.join(off)} — put t0 on a word: WT(i) (minus up to .1)", warn=True)
        flat = [i for a, b in r["chunks"] for i in range(a, b + 1)]
        chk(flat == list(range(N)), f"CHUNKS must cover tokens 0…{N - 1} once each, in order" + (f" — first problem near token {next((i for i, (x, y) in enumerate(zip(flat, range(N))) if x != y), min(len(flat), N))}" if flat != list(range(N)) else ""))
        cw = ST.get("chunk_words", [2, 4, 5])   # [usual min, usual max, warn above]
        big = [f"[{a},{b}]" for a, b in r["chunks"] if b - a + 1 > cw[2]]
        chk(not big, f"caption chunks longer than {cw[2]} words: {' '.join(big)} — use {cw[0]}–{cw[1]}", warn=True)
        if cap and len(cap) == N:
            mid = [f"[{a},{b}]" for a, b in r["chunks"] if any(cap[i][-1] in SENT_END for i in range(a, min(b, N - 1)))]
            chk(not mid, f"chunks that run across a sentence end: {' '.join(mid)} — break after . ? !", warn=True)
        chk(all(0 <= k < N for k in r["key"]), f"KEY has token indexes outside 0…{N - 1}")
        chk(N / 8 <= len(r["key"]) <= N / 2, f"KEY has {len(r['key'])} keywords for {N} tokens — aim for about 1 per caption chunk", warn=True)
        fr = r.get("framing", [])   # where the figures sit in the frame, sampled at 3 moments per scene
        def g(rows):   # a problem counts when it shows at 2+ of a scene's 3 samples (a figure walking past for a moment is fine)
            by = {}
            for i, t, *_ in rows: by.setdefault(i, []).append(t)
            return ", ".join(f"{SW} {i} (t={ts[0]}–{ts[-1]}s)" for i, ts in sorted(by.items()) if len(ts) >= 2)
        bad = [f for f in fr if f[4] > .07]
        chk(not g(bad), f"a {FIG}{' face' if ST['figure_layer'].get('head_r') else ''} is under the caption line in {g(bad)} — {ST.get('caption_fix', 'move the camera or the caption')}", warn=True)
        bad = [f for f in fr if f[3] > 3]
        if ST.get("warn_top_crop"): chk(not g(bad), f"a {FIG} is cut off by the top edge in {g(bad)} — heads and crowns must be inside the frame: {ST.get('top_crop_fix', 'zoom out or move the camera centre up')}", warn=True)
        bad = [i for i in sorted({f[0] for f in fr}) if 0 < max(f[2] for f in fr if f[0] == i) < .006]   # 0 = a prop-only scene (a diya close-up), which is fine
        chk(not bad, f"{FIG}s are tiny in {SW}s {bad} (under 0.6 % of the frame) — scale them up or push the camera in", warn=True)
        pk = sorted(v for v in (max((f[2] for f in fr if f[0] == i), default=0) for i in sorted({f[0] for f in fr})) if v > 0); med = pk[len(pk) // 2] if pk else 0   # how big the figures usually are
        if __import__("os").environ.get("CHECK_STATS"): print(f"stats: typical {FIG} size {med * 100:.2f} % of the frame")
        ty = (ST.get("figure_layer") or {}).get("typical_frac")
        if ty and pk: chk(med >= ty, f"the {FIG}s are small in most {SW}s (typically {med * 100:.1f} % of the frame; this style's stories sit around {ty * 200:.0f} %) — a story's hero should be about as big on screen as the example's: scale up and use closer framing for the emotional {SW}s", warn=True)
        chk(r["ms"] < 250, f"frames take {r['ms']:.0f} ms each — {ST.get('slow_hint', 'draw less per frame')}", warn=True)

# ---------------------------------------------------------------- kit additions (new characters, sets, props): documented and on-palette?
bl = ROOT / "engine" / "kit-baseline.json"
if bl.exists():
    base = load_json(bl); ksrc = "\n".join(f.read_text(encoding="utf-8") for f in sorted((ROOT / "engine" / "kit").glob("*.js")))
    card = (ROOT / "STYLE.md").read_text(encoding="utf-8"); pal = (ROOT / "engine" / "palette.json").read_text(encoding="utf-8").lower() if (ROOT / "engine" / "palette.json").exists() else ""
    newf = [f for f in sorted(set(re.findall(r"^function (\w+)", ksrc, re.M)) - set(base["functions"])) if not f.startswith("_")]
    bible = (ROOT / "docs" / "style-bible.md").read_text(encoding="utf-8") if (ROOT / "docs" / "style-bible.md").exists() else ""
    nob = [f for f in newf if f in card and f not in bible]
    chk(not nob, f"new kit function(s) {', '.join(nob)} have no spec in docs/style-bible.md yet — add what it is, its parameters and sizes", warn=True)
    undoc = [f for f in newf if f not in card]
    chk(not undoc, f"new kit function(s) {', '.join(undoc)} are not in STYLE.md — add one line each to §5 (and the spec to docs/style-bible.md), so later episodes can use them", warn=True)
    newc = sorted(c for c in set(x.lower() for x in re.findall(r"#[0-9a-fA-F]{6}\b", ksrc)) - set(base["colours"]) if c not in pal)
    chk(not newc, f"new colour(s) in engine/kit not in engine/palette.json: {' '.join(newc[:8])} — use a palette colour, or add it to palette.json (./rk palette) and the bible", warn=True)
    if newf: print(f"kit additions: {', '.join(newf)}")

# ---------------------------------------------------------------- music
mus = cfg.get("music", {})
try: kinds = set(ST.get("cue_kinds") or re.findall(r'"(\w+)":\s*\[', (ROOT / "engine" / "music.py").read_text(encoding="utf-8").split("CUES = {", 1)[1].split("\n}", 1)[0]))
except Exception: kinds = set()
cues = mus.get("cues", [])
if W is not None and shots and "stills" in state(ep).get("gates", {}):   # cues are step 4 work: don't nag while the scenes are still being staged
    unk = sorted({c["kind"] for c in cues} - kinds) if kinds else []; chk(not unk, f"episode.json music cue kinds that don't exist: {unk} — available: {' '.join(sorted(kinds))}")
    chk(all(0 <= c["word"] < len(W) for c in cues), "episode.json music cue 'word' index out of range")
    story = [c for c in cues if c["kind"] != (ST.get("auto_cue") or {}).get("kind") and 0 <= c["word"] < len(W)]
    chk(len(story) >= 2, f"only {len(story)} story cues in episode.json music.cues — add the story sounds on their words (kinds: {' '.join(sorted(kinds))})", warn=True)
    if ST.get("moral_cue"): chk(any(c["kind"] == ST["moral_cue"] for c in cues), f"no '{ST['moral_cue']}' cue on the first word of the moral line", warn=True)
    mc = ST.get("max_cues", 12); chk(len(cues) <= mc, f"{len(cues)} cues — more than ~{mc - 1} per 30 s becomes noise in this style", warn=True)
    ac = ST.get("auto_cue")
    if ac and not mus.get("auto_bells", True):
        ct = [W[c["word"]]["s"] + c.get("offset", 0) for c in cues if c["kind"] == ac["kind"] and 0 <= c["word"] < len(W)]
        nob = [i + 1 for i, (a, _, xf) in enumerate(shots) if i and xf and not any(abs(t - a) < .35 for t in ct)]
        chk(not nob, f"no {ac['kind']} cue at the crossfade into scenes {nob} (or set music.auto_bells: true)", warn=True)
mix = ep / "audio" / "mix.wav"
if not mix.exists(): later.append("music")
else:
    import numpy as np, soundfile as sf, pyloudnorm as pyln
    a, sr = sf.read(mix); lufs = pyln.Meter(sr).integrated_loudness(a); pk = 20 * np.log10(max(1e-9, np.abs(a).max())); tgt = brand().get("loudness_lufs", -14)
    print(f"mix: {lufs:.1f} LUFS, peak {pk:.1f} dBFS")
    chk(abs(lufs - tgt) <= .8, f"mix loudness {lufs:.1f} LUFS, target {tgt} — re-run ./rk music {eid}")
    chk(pk <= -1.0, f"mix peak {pk:.1f} dBFS is above -1.0")
    if (ep / "shots.js").stat().st_mtime > mix.stat().st_mtime or (ep / "episode.json").stat().st_mtime > mix.stat().st_mtime:
        warns.append(f"mix.wav is older than shots.js / episode.json — re-run ./rk music {eid} (the sound cues follow them)")

# ---------------------------------------------------------------- cover, post, outputs
cv = cfg.get("cover", {}); out = ep / "out"
if not (out / "cover.png").exists(): later.append("cover")
else:
    chk(bool(cv.get("hot")) and bool(cv.get("line1") or cv.get("line2")), "episode.json cover needs line1 and hot (the big highlighted word)")
    words = len(" ".join(cv.get(k, "") for k in ("line1", "hot", "line2")).split()); chk(words <= 5, f"cover title is {words} words — max 5, readable at 200 px", warn=True)
    chk(cv.get("badgeY", 330) >= 300, "cover badgeY < 300 — the badge leaves the 3:4 grid band")
    if "word" in cv and W is not None: chk(isinstance(cv["word"], int) and 0 <= cv["word"] < len(W), f"cover.word {cv['word']} is not a token index (0…{len(W) - 1})")
    elif dur: chk(0 <= cv.get("t", 0) <= dur, f"cover.t {cv.get('t')} is outside the reel (0…{dur})")
    if (ep / "episode.json").stat().st_mtime > (out / "cover.png").stat().st_mtime: warns.append(f"cover.png is older than episode.json — re-run ./rk render {eid} cover")
if not filled("post.md"): later.append("post.md")
else:
    pk_ = subprocess.run([sys.executable, str(ROOT / "tools" / "postkit.py"), str(ep)], capture_output=True, text=True)
    if pk_.returncode: fails += [f"post.md: {l[5:]}" for l in pk_.stdout.splitlines() if l.startswith("FAIL")]
    else: n_ok += 1
reel = out / "reel.mp4"
if not reel.exists(): later.append("reel")
else:
    from _common import duration
    rd = duration(reel)
    if dur: chk(abs(rd - dur) < .4, f"reel.mp4 is {rd:.2f} s but the episode is {dur} s — re-render")
    chk(25 <= rd <= 59, f"reel is {rd:.1f} s — keep 25–45 s (hard cap 59)", warn=True)
    stale = [f for f in ("shots.js", "episode.json", "captions.txt", "audio/mix.wav") if (ep / f).exists() and (ep / f).stat().st_mtime > reel.stat().st_mtime]
    if stale: warns.append(f"reel.mp4 is older than {', '.join(stale)} — re-run ./rk render {eid}")
    led = "\n".join(f.read_text(encoding="utf-8") for f in (ROOT / "series").glob("*.md"))
    chk(cfg.get("slug", "~") in led, "series/ledger.md has no row for this episode yet", warn=True)

for m in fails: print("FAIL", m)
for m in warns: print("WARN", m)
print(f"{'FAILED' if fails else 'ok'}  {ep.name}: {n_ok} checks passed, {len(fails)} fail, {len(warns)} warn" + (f" · not made yet: {', '.join(later)}" if later else ""))
sys.exit(1 if fails else 0)
