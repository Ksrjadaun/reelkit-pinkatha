## Step 2 — voice + word timing
```bash
./rk tts epNN --takes 2 --check
```
Two takes, never more in one run (each costs money). Prints, per take, its length and how many script words Whisper heard. Good take = ≥ 95 % heard and 25–45 s. A take under 90 % has a skipped or garbled phrase.
Too long by > 2 s → shorten the script (back to step 1), don't speed the voice up.

**STOP — tell the user:** the take files (`episodes/epNN-*/audio/takes/t1.wav`, `t2.wav`), the % heard for each, which one you recommend. You cannot hear them: ask the user to listen for names, the pause before the moral, robotic line endings. End your turn.

After the user picks a take (say t2):
```bash
./rk approve epNN audio "t2" && ./rk pick epNN t2 && ./rk words epNN && ./rk next epNN
```
`words` prints the word index `i:word@seconds` and saves it in `story.md` → "Word index". That index is your timeline for step 3.
If it reports gaps on a phrase: `./rk words epNN --fix 40-41:17.90-18.40` (tokens a–b spread over start–end seconds).
