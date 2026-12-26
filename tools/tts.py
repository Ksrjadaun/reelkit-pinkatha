"""usage: ./rk tts <ep> [--takes 2] [--provider sarvam|elevenlabs|openai] [--voice V] [--pace 1.0] [--check]

Reads <ep>/script.txt (what the voice says) and writes <ep>/audio/takes/t1.wav, t2.wav ... (48 kHz mono).
Voice settings come from episode.json "voice", falling back to brand.json "voice"; CLI flags override both.
--check transcribes every take with the local whisper model and prints how many script words it heard,
so you can pick a take without listening to all of them first (still listen before you approve).

Providers (key in .env):
  sarvam      SARVAM_API_KEY      bulbul:v4-flash / bulbul:v3. Best for Hindi/Indian languages. voice = speaker id (e.g. nachiket_hi_devotional)
  elevenlabs  ELEVENLABS_API_KEY  eleven_multilingual_v2 / eleven_v3. voice = voice_id from your Voice Library
  openai      OPENAI_API_KEY      gpt-4o-mini-tts. voice = ash|ballad|coral|echo|sage|verse|marin|cedar..., "instructions" steer accent/emotion
Takes differ by temperature (sarvam), stability (elevenlabs) or just re-sampling (openai)."""
import argparse, base64, json, sys, time, urllib.request, urllib.error
from _common import ROOT, ep_dir, episode, brand, env_key, ffmpeg, die, need_gate, duration

TEMPS = [0.6, 0.5, 0.75, 0.4, 0.7]


def post(url, headers, body, tries=6):
    data = json.dumps(body).encode()
    for a in range(tries):
        req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json", **headers}, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors="replace")[:400]
            if e.code in (429, 500, 502, 503) and a < tries - 1:
                time.sleep(2 * 2 ** a); continue
            die(f"{url} -> HTTP {e.code}: {msg}")


def sarvam(text, v, k, out):
    key = env_key("SARVAM_API_KEY") or die("SARVAM_API_KEY is not set — ask the user to open .env in the kit folder and put the key after SARVAM_API_KEY= (they edit the file themselves; never ask for the key in chat). Then re-run this command.")
    body = {"text": text, "target_language_code": v.get("lang_code", "hi-IN"), "speaker": v["voice"], "model": v.get("model", "bulbul:v4-flash"),
            "pace": v.get("pace", 1.0), "speech_sample_rate": 24000, "enable_preprocessing": True,
            "temperature": v.get("temperature") if v.get("fixed_temperature") else TEMPS[k % len(TEMPS)]}
    r = json.loads(post("https://api.sarvam.ai/text-to-speech", {"api-subscription-key": key}, body))
    raw = out.with_suffix(".src.wav"); raw.write_bytes(b"".join(base64.b64decode(a) for a in r["audios"][:1]))
    return raw


def elevenlabs(text, v, k, out):
    key = env_key("ELEVENLABS_API_KEY") or die("ELEVENLABS_API_KEY is not set — ask the user to open .env in the kit folder and put the key after ELEVENLABS_API_KEY= (they edit the file themselves; never ask for the key in chat). Then re-run this command.")
    st = v.get("stability", 0.5) + [0, -.1, .1, -.15, .15][k % 5]
    body = {"text": text, "model_id": v.get("model", "eleven_multilingual_v2"),
            "voice_settings": {"stability": max(0, min(1, st)), "similarity_boost": v.get("similarity", 0.8), "style": v.get("style", 0.3), "use_speaker_boost": True, "speed": v.get("pace", 1.0)}}
    if v.get("language_code"): body["language_code"] = v["language_code"]
    raw = out.with_suffix(".src.mp3")
    raw.write_bytes(post(f"https://api.elevenlabs.io/v1/text-to-speech/{v['voice']}?output_format=mp3_44100_128", {"xi-api-key": key}, body))
    return raw


def openai(text, v, k, out):
    key = env_key("OPENAI_API_KEY") or die("OPENAI_API_KEY is not set — ask the user to open .env in the kit folder and put the key after OPENAI_API_KEY= (they edit the file themselves; never ask for the key in chat). Then re-run this command.")
    body = {"model": v.get("model", "gpt-4o-mini-tts"), "voice": v.get("voice", "ash"), "input": text, "response_format": "wav",
            "instructions": v.get("instructions", "Warm Indian storyteller, Hindi, calm and reverent."), "speed": v.get("pace", 1.0)}
    raw = out.with_suffix(".src.wav")
    raw.write_bytes(post("https://api.openai.com/v1/audio/speech", {"Authorization": f"Bearer {key}"}, body))
    return raw


PROVIDERS = {"sarvam": sarvam, "elevenlabs": elevenlabs, "openai": openai}

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("ep"); ap.add_argument("--takes", type=int, default=2); ap.add_argument("--provider"); ap.add_argument("--voice")
    ap.add_argument("--pace", type=float); ap.add_argument("--check", action="store_true"); ap.add_argument("--start", type=int, default=1)
    a = ap.parse_args()
    if a.takes > 2: print("note: at most 2 takes per run (each take costs money) — making 2. Need another? run again with --start 3"); a.takes = 2
    ep = ep_dir(a.ep); cfg = {**brand()["voice"], **episode(ep).get("voice", {})}
    need_gate(ep, "script", "voice takes cost money; the user must OK the script first")
    if a.provider and a.provider != cfg.get("provider"):
        cfg = {**brand().get("voice_alternatives", {}).get(a.provider, {}), "provider": a.provider}
    if a.voice: cfg["voice"] = a.voice
    if a.pace: cfg["pace"] = a.pace
    text = (ep / "script.txt").read_text(encoding="utf-8").strip()
    d = ep / "audio" / "takes"; d.mkdir(parents=True, exist_ok=True)
    print(f"{cfg['provider']} / {cfg.get('voice')} / {len(text)} chars")
    for k in range(a.start - 1, a.start - 1 + a.takes):
        out = d / f"t{k + 1}.wav"
        raw = PROVIDERS[cfg["provider"]](text, cfg, k, out)
        ffmpeg("-i", raw, "-ar", "48000", "-ac", "1", out); raw.unlink()
        print("take", out.relative_to(ROOT), f"{duration(out):.1f}s")
    if a.check:
        from words import heard
        for k in range(a.start - 1, a.start - 1 + a.takes):
            print(f"t{k + 1}:", heard(d / f"t{k + 1}.wav", ep))
