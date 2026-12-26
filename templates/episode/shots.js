// epNN — shots. Each draw() paints the whole frame: lt = seconds since t0, t = global seconds, d = shot length. WT(i) = start (s) of token i; word index: story.md.
// Style + kit calls: STYLE.md. Patterns: docs/example-shot.md. Compose kit calls only — new characters, sets and props go into engine/kit/.
const SHOTS = [   // tile 0…EPISODE.duration; every shot after the first: t0 = previous t1 = WT(i). Hard cuts; xf: .3–.5 only for time passing and into the dusk finale
  { // 1 — <what we see; the action and its word; the camera move>      0 "<first word>" … N "<last word>"
    t0: 0, t1: EPISODE.duration, draw(x, lt, t, d) {
      const c = camAt(lt, d, [520, 1260, 1.3], [570, 1290, 1.45]);
      frame(x, t, 'day', 'hut', c, {}, x => {
        put(x, 'shabari', 660, 1510, 1.02, { ...clasp, look: .7, tilt: sw(t, .3, .03), mouth: 'soft' }, t);
      });
    }
  },
];
const CHUNKS = captionChunks([[0, 1]]);   // [firstToken, lastToken] — 1–3 words, break after punctuation, every token once
const KEY = new Set([0]);                 // keyword token indexes, about 1 per 2 chunks
