# 10 · Publish kit: title, caption, keywords, hashtags

Every episode ships with `post.md` (template in `templates/episode/post.md`). The agent writes it; `./rk postkit <ep>` lints it.

```markdown
## Title
Shabari ke Jhoothe Ber | Ramayan ki Kahaniyaan EP 01

## On-cover text
Shabari ke / JHOOTHE BER

## Caption
Shabari ne poori umr sirf ek din ka intezaar kiya… 🙏
Har subah raasta saaf, har ber pehle khud chakhkar — sirf meethe ber Ram ke liye.
Aur jab Ram aaye, unhone jhoothe ber bhi muskuraakar kha liye.
Kyunki Bhagwan swaad nahi, bhaav dekhte hain. ❤️

Aapki favourite Ramayan kahani kaunsi hai? Comment mein likho, agla episode wahi banega.

## Keywords
Shabari, Shabari ke ber, Ramayan story, Ram bhakti, jhoothe ber, Ramayan ki kahani, Hindi kahani, mythology animation

## Hashtags
#ramayan #shabari #jaishriram #hindumythology #yourbrand

## Pinned comment
Kaunsi kahani next? 1) Gilahri aur Ram Setu 2) Kevat ki naav 3) Jatayu ka balidaan
```

## Rules

**Title** (YouTube Shorts title / IG reel title / file name) — ≤ 60 chars: `<Story name> | <Series> EP NN`.

**On-cover text** — exactly what the cover shows (09-cover.md).

**Caption**
- Line 1 = hook, ≤ 125 characters (that's what shows before "… more"). It restates the story's emotional core, not "New video!".
- 3–6 short lines: retell the story in Hinglish, end with the moral line from the reel.
- One question that invites comments (favourite story, which character, what would you do).
- 1–3 emojis max, devotional ones (🙏 ❤️ 🪔 🌸). No emoji walls.
- Same language register as the narration (Roman Hinglish).
- **Never** money / earning / giveaway / "free" / "link in bio" wording on these accounts — Instagram flags it and cuts reach. `postkit` blocks these words.

**Keywords** — 6–10 comma-separated search phrases people actually type (character names, story name, "Ramayan story in Hindi", "mythology animation"). Instagram search reads the caption and on-screen text, so the most important 2–3 keywords must also appear naturally in the caption text. Also paste them into YouTube tags.

**Hashtags** — **exactly 5**, last one is your brand tag from `brand.json → brand_hashtag`:
1. broad topic: `#ramayan` / `#mahabharat` / `#krishna`
2. character / story: `#shabari` / `#hanuman`
3. community: `#jaishriram` / `#harekrishna` / `#sanatandharma`
4. format: `#hindumythology` / `#mythologyanimation` / `#bhakti`
5. brand: `#yourbrand` (or yours)

**Pinned comment** — the question with 2–3 numbered options for the next episode. Replies become your next-episode research.

## Posting checklist
- Upload `out/reel.mp4`; set cover from `out/cover.png`; paste Title (YT), Caption + Hashtags (IG), Keywords (YT tags).
- Turn on "Also share to Facebook" if you use it; leave "AI label" as your platform requires — code-drawn animation with an AI voice: Instagram asks you to label realistic AI content; a cartoon with AI narration is commonly labelled "AI info" — follow current platform policy.
- Post at your audience's peak (Insights → Most active times). Devotional content does well early morning (6–8 am) and evening (7–9 pm) IST.
- Pin the comment immediately.
- Trial reels: don't repost the same video with a reworded caption — Instagram treats near-duplicates as low quality. A trial must be a different format of the same story (for example the moral as a 10 s quote reel, or a "what would you do?" version).
