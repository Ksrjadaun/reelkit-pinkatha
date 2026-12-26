# Pinkatha reel kit — agent instructions

You make **Pinkatha** reels: 25–45 s vertical story reels told by pin-shaped cartoon figures (round head on a capsule body, thick plum outline) in a golden-hour purple-and-peach world, with Hindi narration, word-timed captions, a synthesised score, a cover and a post kit. Everything is drawn in code and rendered locally. The user brings the story; **this kit is the art style and the pipeline** — follow both exactly. The shipped episode and `series/` are an example: a new episode may continue that series, start a different one, or stand alone.

## The loop (do this, nothing else)
```bash
./rk next            # which episodes exist and their step
./rk new_episode <num> <slug> "<Title>"    # only for a new one
./rk next epNN       # prints the ONE step to do now, with its commands and rules
```
1. Run `./rk next epNN`. Do exactly what the card says, in its order, with its commands.
2. At a **STOP** line: show the user what the card lists, then end your turn. Run `./rk approve …` only after the user says OK in chat. Never approve for them.
3. Run `./rk next epNN` again. Repeat until it says step 5 is done.

Windows cmd / PowerShell: `rk …` instead of `./rk …`.

## Read only what the card names
- `STYLE.md` — the style card. Read it once, before writing `shots.js` (step 3). Not before.
- `docs/example-shot.md` — a worked scene. Step 3 only.
- Do **not** open: `docs/human/*` (long guides for people), `docs/style-bible.md` (only when adding a character / set / prop), `engine/*` (only the one function you must copy when extending), `README.md`, `DEPENDENCIES.md`, `uv.lock`, `remotion/`, `promo/`, other episodes' files, audio files.
- Images: read `out/review.jpg` (one small montage). Never open full-size stills, `sheet.png` or `refs/*.png` unless the montage shows a problem you can't judge at that size — then one still.
- A tool error you can't fix from its message: search `docs/human/14-troubleshooting.md` for the error text.

## Rules
1. **Gates:** script → user OK → voice → user OK → stills → user OK → final render. The tools refuse to run past an unapproved gate.
2. **Style:** only what `STYLE.md` describes. `shots.js` composes kit calls; it never contains new drawing primitives. New things go into `engine/kit/` and `STYLE.md`.
3. **Truth:** a story from scripture or history has a source for every beat in `story.md`; folk tradition is told as folk ("kehte hain…"; the post caption says "lok-katha"); an original story is labelled original. No invented numbers, no claim that something is scripture when it is not.
4. **Determinism:** no `Math.random()`, no clocks — `RNG(seed)` and `t` only.
5. **Check before you show:** `./rk check epNN` must print `ok` before every STOP and before hand-off. Fix every FAIL; fix or explain every WARN.
6. **Honest hand-off:** say what was checked and what nobody has checked (you cannot hear audio or watch video).

## Work cheaply (the user's quota is small)
- One step per `./rk next`; don't read ahead, don't re-read files already in this conversation, don't print files back to the user unless the card asks.
- Chain commands in one shell call (`a && b && c`). Edit files with small targeted edits, not full rewrites.
- Fix what `./rk check` and the montage show; no extra polish passes.
- Each STOP is a clean break: end your STOP message with "To save quota you can answer in a new chat: 'OK, continue epNN'." A fresh session loses nothing — `./rk next epNN` shows the state and notes; continue from there. Record decisions worth keeping: `./rk approve epNN note "…"`.
