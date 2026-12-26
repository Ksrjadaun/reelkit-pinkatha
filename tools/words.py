"""usage: ./rk words <ep>                      local whisper -> <ep>/audio/words.json (one entry per script.txt token: {w, s, e})
       ./rk words <ep> --fix 12-15:4.10-5.30  force tokens 12..15 to spread evenly over 4.10s..5.30s (repeatable)
       ./rk words <ep> --audio audio/takes/t2.wav  align a different file

Runs OFFLINE on your machine: Apple Silicon -> mlx-whisper (Metal GPU), everything else -> faster-whisper (CUDA if present, else CPU int8).
Model: whisper large-v3-turbo (first run downloads ~1.6 GB). WHISPER_MODEL env overrides.
Whisper's words are aligned to YOUR script tokens (so spelling always matches the script); tokens whisper skipped are interpolated
and listed as 'gaps' — check those spots by ear and fix with --fix if a caption lands early/late."""
import argparse, difflib, json, os, platform, re, sys
from _common import ROOT, ep_dir, episode, tokens, save_json, load_json

MLX = sys.platform == "darwin" and platform.machine() == "arm64"
_fw = None


def transcribe(path, lang="hi"):
    """path (wav) or 16 kHz mono float32 array -> list of {word, start, end}"""
    arr = hasattr(path, "shape")
    if MLX:
        import mlx_whisper
        r = mlx_whisper.transcribe(path if arr else str(path), path_or_hf_repo=os.environ.get("WHISPER_MODEL", "mlx-community/whisper-large-v3-turbo"),
                                   language=lang, word_timestamps=True, temperature=0)
        return [w for s in r["segments"] for w in s.get("words", [])]
    global _fw
    audio = path if arr else load_16k(path)   # decode with soundfile: faster-whisper 1.2.1 + PyAV 19 crash in av.open(metadata_errors=…)
    try:
        from faster_whisper import WhisperModel
    except (ImportError, OSError) as e:   # PyAV wheel missing / DLL broken (seen on Windows): stub it, we pass raw audio
        import types
        print(f"note: PyAV unavailable ({e.__class__.__name__}); decoding audio with soundfile instead")
        sys.modules["av"] = types.ModuleType("av")
        for m in [m for m in sys.modules if m.startswith("faster_whisper")]: del sys.modules[m]
        from faster_whisper import WhisperModel
    name = os.environ.get("WHISPER_MODEL", "large-v3-turbo")
    if _fw is None:
        try:
            import ctranslate2; cuda = ctranslate2.get_cuda_device_count() > 0
        except Exception:
            cuda = False
        _fw = WhisperModel(name, device="cuda", compute_type="float16") if cuda else None
    run = lambda m: [{"word": w.word, "start": w.start, "end": w.end}
                     for s in m.transcribe(audio, language=lang, word_timestamps=True, temperature=0)[0] for w in (s.words or [])]
    if _fw is not None:
        try:
            return run(_fw)
        except (RuntimeError, OSError) as e:   # GPU found but CUDA 12 / cuBLAS / cuDNN 9 libraries missing -> CPU
            print(f"note: CUDA failed ({str(e).splitlines()[0][:120]}); using CPU int8 (slower, same result)")
    _fw = WhisperModel(name, device="cpu", compute_type="int8")
    return run(_fw)


def load_16k(path):
    """-> mono float32 numpy at 16 kHz (what whisper expects)"""
    import math, numpy as np, soundfile as sf
    from scipy.signal import resample_poly
    a, sr = sf.read(str(path), dtype="float32", always_2d=True); a = a.mean(axis=1)
    if sr != 16000: g = math.gcd(sr, 16000); a = resample_poly(a, 16000 // g, sr // g)
    return np.ascontiguousarray(a, dtype=np.float32)


norm = lambda s: re.sub(r"[^\w]", "", s.lower())


def align(toks, hw, hit=None):
    """hit: optional list, filled with True/False per token (heard vs interpolated)"""
    a = [norm(t) for t in toks]; b = [norm(w["word"]) for w in hw]
    out = [None] * len(toks); approx = align.approx = []
    for tag, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if tag == "equal" or (tag == "replace" and j2 - j1 == i2 - i1):   # same number of words: one heard word per token
            for k in range(i2 - i1): out[i1 + k] = [hw[j1 + k]["start"], hw[j1 + k]["end"]]
        elif tag == "replace" and j2 > j1:   # heard differently (more or fewer words): spread the tokens evenly over that stretch, never pile them on one word
            a, b, n = hw[j1]["start"], hw[j2 - 1]["end"], i2 - i1
            for k in range(n): out[i1 + k] = [a + (b - a) * k / n, a + (b - a) * (k + 1) / n]
            approx.append((i1, i2 - 1))
    matched = sum(o is not None for o in out)
    if hit is not None: hit[:] = [o is not None for o in out]
    gaps = []; i = 0
    while i < len(out):   # interpolate runs of missing tokens between known neighbours
        if out[i] is not None: i += 1; continue
        j = i
        while j < len(out) and out[j] is None: j += 1
        prev = out[i - 1][1] if i else 0.0
        nxt = out[j][0] if j < len(out) else prev + 0.4 * (j - i)
        span = (nxt - prev) / (j - i)
        for k in range(i, j): out[k] = [prev + span * (k - i), prev + span * (k - i + 1)]
        gaps.append((i, j - 1)); i = j
    for k in range(1, len(out)):   # keep monotonic
        if out[k][0] < out[k - 1][0]: out[k] = [out[k - 1][1], max(out[k - 1][1] + .05, out[k][1])]
    return out, matched, gaps


def regap(wav, toks, out, gaps, lang, min_tokens=3):
    """Whisper (esp. CPU int8) sometimes drops a whole stretch. Re-listen to just that window and align the missing tokens to it."""
    audio = load_16k(wav); n = len(audio) / 16000; fixed = []
    for i, j in gaps:
        if j - i + 1 < min_tokens: continue
        a0 = out[i - 1][1] if i else 0.0; b0 = out[j + 1][0] if j + 1 < len(out) else n
        s = max(0.0, a0 - 1.0); e = min(n, b0 + 1.0)   # 1 s lead-in/out so edge words are heard whole
        if b0 - a0 < 0.3: continue
        hw = [dict(w, start=w["start"] + s, end=w["end"] + s) for w in transcribe(audio[int(s * 16000):int(e * 16000)], lang)]
        hw = [w for w in hw if w["end"] > a0 - 0.05 and w["start"] < b0 + 0.05]   # only words inside the hole
        hit = []; sub, m, _ = align(toks[i:j + 1], hw, hit)
        if m == 0: continue
        known = [(i - 1, [a0, a0])] + [(i + k, sub[k]) for k in range(len(sub)) if hit[k]] + [(j + 1, [b0, b0])]
        for (p, po), (q, qo) in zip(known, known[1:]):   # heard tokens keep whisper times; the rest spread between real neighbours
            if p >= i: out[p] = [min(max(po[0], a0), b0), min(max(po[1], a0), b0)]
            span = (qo[0] - po[1]) / max(1, q - p)
            for k in range(p + 1, q): out[k] = [po[1] + span * (k - p - 1), po[1] + span * (k - p)]
        fixed.append(f"{i}-{j} ({m}/{j - i + 1} heard on 2nd pass, {s:.2f}-{e:.2f}s)")
    return fixed


def heard(wav, ep):
    toks = tokens(ep / "script.txt"); hw = transcribe(wav, episode(ep).get("lang", "hi"))
    _, m, gaps = align(toks, hw)
    return f"{m}/{len(toks)} script words heard ({100 * m // len(toks)}%), gaps at tokens {gaps or 'none'}"


if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("ep"); ap.add_argument("--fix", action="append", default=[]); ap.add_argument("--audio")
    a = ap.parse_args(); ep = ep_dir(a.ep); dst = ep / "audio" / "words.json"
    toks = tokens(ep / "script.txt")
    if a.fix and dst.exists():
        W = load_json(dst)
    else:
        hw = transcribe(ep / (a.audio or "audio/vo.wav"), episode(ep).get("lang", "hi"))
        out, m, gaps = align(toks, hw); approx = list(align.approx)   # keep: the re-listen pass below calls align again
        if gaps:
            fixed = regap(ep / (a.audio or "audio/vo.wav"), toks, out, gaps, episode(ep).get("lang", "hi"))
            if fixed: print("re-listened to skipped stretches:", fixed)
        W = [{"w": t, "s": round(o[0], 3), "e": round(o[1], 3)} for t, o in zip(toks, out)]
        print(f"whisper heard {len(hw)} words; matched {m}/{len(toks)} script tokens ({100 * m // len(toks)}%)")
        print("gaps on 1st pass (interpolated unless re-listened above; check by ear):", [f"{i}-{j} '{' '.join(toks[i:j + 1])}'" for i, j in gaps] or "none")
        if approx: print("heard differently, spread evenly (timing approximate — put no action on these exact words, or pin them with --fix):", [f"{i}-{j}" for i, j in approx if j - i >= 2] or "short stretches only")
    for f in a.fix:
        rng, tm = f.split(":"); i, j = map(int, rng.split("-")); s, e = map(float, tm.split("-")); n = j - i + 1
        for k in range(n): W[i + k]["s"] = round(s + (e - s) * k / n, 3); W[i + k]["e"] = round(s + (e - s) * (k + 1) / n, 3)
        print(f"fixed {i}-{j} -> {s}-{e}")
    save_json(dst, W)
    cap = tokens(ep / "captions.txt") if (ep / "captions.txt").exists() else []
    lab = cap if len(cap) == len(W) else [w["w"] for w in W]   # Roman caption words when the counts match (cheaper for an agent to read than Devanagari)
    index = " ".join(f"{i}:{lab[i]}@{w['s']:.2f}" for i, w in enumerate(W))
    sm = ep / "story.md"
    if sm.exists():   # keep story.md's "## Word index" section current, so nobody has to paste it
        md = re.sub(r"\n## Word index\n.*?(?=\n## |\Z)", "", sm.read_text(encoding="utf-8"), flags=re.S).rstrip()
        sm.write_text(md + f"\n\n## Word index\n{index}\n", encoding="utf-8")
    print(f"index (token:word@seconds, {len(W)} tokens, voice ends {W[-1]['e']:.2f}s; also saved in story.md):")
    print(index)
    print("->", dst.relative_to(ROOT))
