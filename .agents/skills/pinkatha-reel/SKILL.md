---
name: pinkatha-reel
description: Make a Pinkatha story reel — a 25–45 s vertical mythology reel (Ramayan, Mahabharat, Krishna, folk tales) with pin-shaped cartoon characters in a golden-hour purple world, Hindi narration (Sarvam / ElevenLabs / OpenAI), local-Whisper captions, synthesised devotional music, cover and Instagram post kit. Use for "new episode", "make a reel about <story>", "next Pinkatha episode", script/voice/render/cover/caption/hashtag work in this folder, or extending the Pinkatha engine with new characters or sets. Works for any story or series in this art style; the shipped episode is only an example.
---

# Pinkatha reel

The kit drives itself. From the kit root:

```bash
./rk next                 # episodes and their current step
./rk new_episode <num> <slug> "<Title>"     # new episode only
./rk next epNN            # prints the ONE step to do now: commands, rules, and where to STOP
```

Do exactly what the printed card says. At its **STOP** line show the user what it lists and end your turn; run `./rk approve epNN <gate>` only after the user says OK. Then `./rk next epNN` again, until step 5.

Rules, what to read and what never to open: `AGENTS.md` (read it first if it is not already in context). Style: `STYLE.md`, read once at step 3.
