## Step 1 — story + script  (no STYLE.md needed yet)
The story comes from the user: any story this art style can tell — mythology, folk tale, children's story, an original, a brand's own. `episodes/ep01-*` and `series/` are a worked example and reference, not a storyline to continue; continue that series only if the user asks. No story given → ask what they want (offer 3 from `series/episode-ideas.md` only if they want that series) and stop.

Write three files in `episodes/epNN-*/`:
1. `story.md` — fill the template: logline, moral (≤ 8 words), where each beat comes from (text + chapter · "folk" · "original story"), 5 beats (HOOK ≤ 3 s · SETUP · TURN · CLIMAX · MORAL), each with what we SEE. Cast that exists: shabari (old woman in a saffron saree), ram, lakshman, daadi + bacchi (grandmother and little girl, can sit). Sets: golden-hour forest path with a hut, the path alone, the path with a ber tree; the hut at night for the ending. Props: basket of ber, broom, single ber, diyas.
   **Casting — best fit for what the scene shows, not more, not less.** For every character, set and prop the beats need, take the first that truly fits: (a) the kit has one that *is* that role → use it; (b) an existing one becomes right with other options (colours, accessory, prop) → a variant; (c) nothing fits → NEW, built in this style. Not over: no new character where an existing one already reads as that role, or for a figure seen for a moment far away. Not under: never pass off a distinct or named character (a deity, a hero, an animal) as a different existing one. Write each choice in `story.md` → "Cast and sets": `role → existing | variant of X | NEW`, with a few words why.
2. `script.txt` — what the voice reads. Devanagari Hindi, **60–90 words for 30 s**. Sentences of 3–9 words. `।` and `,` make the pauses. Numbers as words, loanwords in Devanagari. Storyteller tone (a grandparent at bedtime), concrete images, one surprise, last line = the moral ("X nahi, Y" or "Kyunki…"). Folk details framed "कहते हैं…". Revered figures are never the joke.
3. `captions.txt` — the same words in Roman Hinglish: **one token per script token, same order, punctuation on the same tokens** (write `.` where the script has `।`; no Devanagari). Everyday spelling, lower-case except names, "Bhagwan" and sentence starts; one spelling per name everywhere; names as in `series/series-bible.md` (open it only if the story uses its characters).

Format example — script.txt: `शबरी ने पूरी उम्र बस एक इंतज़ार किया। एक दिन राम आएँगे।` → captions.txt: `Shabari ne poori umr bas ek intezaar kiya. Ek din Ram aayenge.` (12 tokens each)

Then: `./rk check epNN` → must print `ok`.

**STOP — show the user:** logline · sources · cast and sets (existing / variant / NEW) · script (Devanagari) · captions (Roman) · word count and estimated seconds (from check). Ask for OK or changes. End your turn.
After the user's OK: `./rk approve epNN script && ./rk next epNN`
