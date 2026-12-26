# 02 · Story, narration style and script

## The format
A **25–45 second mythology story reel** told by a single warm narrator: one story, one emotional turn, one moral. Viewers should feel it in 3 seconds and be able to retell it in one sentence.

## story.md (write this first)

```markdown
# ep02 · Sita Haran
Logline: <one sentence: who wants what, what goes wrong, what it means>
Moral (last line): <≤ 8 words, Hinglish>
Characters: <name: look notes from docs/style-bible.md character list>
Sources:
- Valmiki Ramayan, Aranya Kanda, sarga 46–49 — <what it says>
- Ramcharitmanas, Aranya Kand, doha 28 — <what it says>
- Folk/popular additions used: <name them, or "none">
Beats (one line each, with the visual):
1. HOOK (0–3 s): ...
2. SETUP: ...
3. TURN: ...
4. CLIMAX: ...
5. MORAL: ...
```

### Sources and fact rules
- Primary sources, in order: **Valmiki Ramayan** (critical edition / valmikiramayan.net), **Tulsidas's Ramcharitmanas** (Gita Press), regional Ramayanas (Kamba, Krittivasi, Ezhuthachan), Puranas.
- A detail that only exists in folk tradition (for example Shabari tasting each ber, the squirrel's three stripes) is fine — it is why these stories are loved — but the script must not present it as scripture. Use framing like "kehte hain…", "maana jaata hai…", or keep it as a story without claiming a source.
- No invented numbers. "14 saal" is Ram's exile, not Shabari's wait. If a number is not in a source, leave it out.
- Names spelled the same way every episode (series/series-bible.md has the canonical list).
- Respectful tone always. Deities are never the joke. Humour comes from side characters, animals and situations.

## Narration style (the "voice" of the series)

**Storyteller, not lecturer.** Like a grandparent telling a bedtime story who still gets goosebumps at the good part.

| Do | Don't |
|---|---|
| Short sentences, 3–9 words | Long compound sentences |
| Present-feeling past tense: "wo roz raasta buhaarti" | Dry summary: "Shabari ek bhakt thi jo…" |
| Concrete images: ber, jhaadu, raasta, aansu | Abstract words: "bhakti ki shakti" (save for the moral) |
| One surprise per reel ("Lakshman chaunk gaye") | Three twists |
| A moral that flips the story: "Bhagwan swaad nahi, bhaav dekhte hain" | Preaching at the viewer ("aapko bhi…") |
| 60–90 words for 30 s, 100–130 words for 45 s | More than 140 words |

### The 5-beat shape (use it every time)
1. **Hook (≤ 3 s):** the character + the longing / problem. "Shabari ne poori umr bas ek intezaar kiya."
2. **Setup:** the routine or the world, 2–3 short lines with visual verbs.
3. **Turn:** the arrival / the mistake / the test. Often starts with "Phir ek din…" or "Par…".
4. **Climax:** the reaction moment; one side character reacts (shock, laugh, doubt).
5. **Moral:** one line, starting with "Kyunki…" or a contrast pair "X nahi, Y". This line is the shareable one.

### Example (ep01, 71 tokens, 29.6 s)
> शबरी ने पूरी उम्र बस एक इंतज़ार किया। एक दिन राम आएँगे। हर सुबह वो रास्ता बुहारती, और जंगल से बेर तोड़ लाती। पर हर बेर पहले खुद चखती। खट्टा फेंक देती, मीठा राम के लिए रख लेती। फिर एक दिन, सच में राम आ गए। शबरी ने जूठे बेर आगे कर दिए। लक्ष्मण चौंक गए। पर राम ने मुस्कुराकर, हर बेर खा लिया। क्योंकि भगवान स्वाद नहीं, भाव देखते हैं।

## script.txt (what the voice reads)
- **Devanagari** for Hindi words, so the voice uses native pronunciation.
- Everyday English loanwords also in Devanagari (रील, फ़ोन) — Latin letters make most Hindi voices switch to an English accent.
- Numbers as words (चौदह, not 14). Acronyms spelled out.
- Punctuation drives the pauses: `।` = full stop pause, `,` = short breath. Use commas to slow emotional lines ("फिर एक दिन, सच में राम आ गए।").
- Nukta and chandrabindu matter (ज़, आएँगे). They change pronunciation.

## captions.txt (what viewers read)
- **Roman Hinglish**, one token per script token, in the same order. `wc -w script.txt captions.txt` → same number.
- Spell for readability, not linguistics: "intezaar", "jhoothe", "muskuraakar", "Bhagwan".
- Keep the punctuation on the same tokens as the script (the caption chunker breaks lines after `. , ? !`).
- Captions in Devanagari instead? Some styles (see docs/style-bible.md → Captions) render Devanagari; then captions.txt is a copy of script.txt.

## Other languages
Set `"lang"` in episode.json (`hi`, `en`, `ta`, `te`, `bn`, `mr`, `gu`, `kn`, `ml`, `pa`…) and pick a voice that speaks it (03-voice.md). Whisper supports all of them. English scripts: same 5-beat shape, 70–90 words for 30 s.

## Hand-off to the user
Show: logline, sources, the script in Devanagari **and** captions in Roman, word count, estimated length (words ÷ 2.4 ≈ seconds at devotional pace). Wait for OK before `./rk tts`.
