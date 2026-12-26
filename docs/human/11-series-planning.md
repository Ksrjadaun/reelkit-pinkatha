# 11 · Series planning (episode-wise, extendable)

A series = one style + one narrator voice + one music key + a canon of characters + a numbered list of episodes. Files:

```
series/series-bible.md     canon: names, spellings, character looks, recurring lines, tone, banned things
series/episode-ideas.md    backlog: 1 line per future episode with logline + source + moral
episodes/epNN-slug/        made episodes (never renumber)
```

## Series bible (keep it updated after every episode)
- **Canon names** with caption spelling (Ram, Lakshman, Sita, Hanuman, Shabari, Ravan…). One spelling forever.
- **Character list** pointing to docs/style-bible.md specs; new characters get added to the engine + docs/style-bible.md, then listed here with the episode they first appeared in.
- **Recurring opening** (optional): a 1-second branded sting is NOT used — hooks start on the story. Recurring element = the moral line format and the end shimmer.
- **Voice**: provider, voice id, pace. Never change mid-series.
- **Episode ledger**: `| EP | slug | story | moral | length | posted | views 24h / 7d |`.

## Choosing the next episode
1. Comments on the pinned question (10-publish-kit).
2. Calendar: festivals (Ram Navami, Diwali, Dussehra, Hanuman Jayanti, Janmashtami) — publish the matching story 3–5 days before.
3. Variety: alternate tender stories (Shabari, Kevat) with action (Jatayu, Setu) and wit (Hanuman in Lanka).
4. Each story must fit **one emotional turn in ≤ 45 s**. Big arcs (Sita Haran) become a mini-series of 2–4 episodes, each with its own moral.

## Extending the kit for a new episode
- New character → add a spec to the engine (docs/style-bible.md → Extending), test on `engine/test.html` or a still, add to series bible.
- New set → add to the world builder; reuse palette tokens only.
- New prop / effect → add to kit with a short comment; document it in docs/style-bible.md (§3–6) and add one line to STYLE.md §5.
- Never copy-paste engine code into an episode's shots.js; episodes only compose.

## Making a different series in the same style
Copy `series/` to `series-<name>/` (for example Mahabharat, Krishna Leela, Panchatantra), change `brand.json → series`, and pick the music key. The engine, voice and caption look stay.
