"""usage: ./rk approve <ep> script|audio|stills ["note"]   record that the USER said OK to that gate (only after they said so in chat)
       ./rk approve <ep> note "decision to remember"    add a note (shown by ./rk next, so a fresh session can resume)
Writes episodes/<ep>/state.json. tts needs gate 'script', pick needs 'audio', the full render needs 'stills'."""
import datetime, sys
from _common import ep_dir, state, save_json, GATES, die

if len(sys.argv) < 3: die(__doc__)
ep = ep_dir(sys.argv[1]); what = sys.argv[2]; note = " ".join(sys.argv[3:]).strip()
st = state(ep); today = datetime.date.today().isoformat()
if what == "note":
    if not note: die("empty note")
    st.setdefault("notes", []).append(f"{today} {note}")
elif what in GATES:
    st.setdefault("gates", {})[what] = today + (f" — {note}" if note else "")
else:
    die(f"unknown gate '{what}' — use one of: {', '.join(GATES)}, note")
save_json(ep / "state.json", st)
print(f"{ep.name}: {what} recorded. Next: ./rk next {ep.name.split('-')[0]}")
