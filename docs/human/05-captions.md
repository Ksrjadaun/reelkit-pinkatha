# 05 · Captions

Captions are burned into the video by the engine (`engine/kit/text.js → drawCaption`). The **look** (font, size, colours, position, animation) is fixed per style — see **docs/style-bible.md → Captions**. This doc covers the rules that apply to every style.

## Data flow
```
captions.txt (Roman Hinglish tokens) ─┐
                                      ├─► prep ─► build/words.js  WORDS[i] = {w: caption token, s: start, e: end}
audio/words.json (script tokens+time) ┘
shots.js:  CHUNKS = captionChunks([[0,1],[2,3],…])   which tokens show together
           KEY    = new Set([0, 6, 10, …])            keyword token indexes
```

## Chunking rules (CHUNKS)
- **1–3 words per chunk**, ideally 2. A chunk stays on screen from its first word's start (−0.06 s) until the next chunk starts.
- Break after punctuation (`.` `,` `?` `!` `।`). Never put the end of one sentence and the start of the next in one chunk.
- Long words (≥ 9 letters) alone: `[6, 6]` "intezaar".
- Names and the punch word alone when they land a beat: `[29, 29]` "Khatta", `[32, 32]` "meetha", `[53, 53]` "Lakshman".
- The moral is chunked slow and clean: "Kyunki Bhagwan" / "swaad nahi," / "bhaav" / "dekhte hain."
- Every token index must appear exactly once, in order. Check: the flattened ranges cover 0…N-1 with no gaps.

## Caption modes (`episode.json → captions.mode`)
| mode | what it does | when |
|---|---|---|
| `plain` | all words in the caption colour | default; calm devotional reels |
| `keywords` | tokens in `KEY` get the style's highlight colour | when 1 word per beat carries the meaning |
| `karaoke` | the word being spoken right now is highlighted ("whisper highlight") — uses the per-word times from Whisper | high-energy reels, kids content, retention tests |

`KEY` guideline: ≈ 1 token per 2 chunks: names, the sensory word (khatta, meetha), the turn word (Par, Phir), the moral's contrast pair (swaad / bhaav).

## Placement and safe zones (1080 × 1920)
- Instagram/YouTube UI covers: top ≈ 0–220 px (header), bottom ≈ 1600–1920 px (caption, buttons), right edge ≈ 940–1080 px from y 1000 down (like/comment/share).
- Caption line centre: the style's `y` (Pinkatha 1265). Max width 980 px — `drawCaption` auto-shrinks longer chunks.
- Never let a character's face sit behind the caption line in a close-up: frame the head above y ≈ 1150 (see docs/style-bible.md → Camera).

## Writing for the caption
- Roman Hinglish, everyday spelling. Lower-case except names, "Bhagwan" and sentence starts.
- The punctuation is stripped on screen (clean()), but keep it in captions.txt — the chunker and editors use it.
- Same token count as script.txt (prep checks this).

## Checking captions
Render stills at chunk starts: `./rk render ep02 stills 0.2,3.7,…` and look for: text over a face, a chunk that flashes for < 0.25 s (merge it), a chunk that hangs over a long pause (fine — it holds until the next chunk), overflowing width.
