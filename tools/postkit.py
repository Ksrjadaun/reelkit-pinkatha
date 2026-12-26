"""usage: ./rk postkit <ep>
Lints <ep>/post.md before you publish (the agent writes post.md from templates/episode/post.md; this checks it):
  - every section present: Title, On-cover text, Caption, Keywords, Hashtags, Pinned comment
  - exactly 5 hashtags, one of them brand.json brand_hashtag, no duplicates, no spaces
  - no money / get-rich / giveaway wording anywhere (Instagram flags it on story accounts)
  - caption <= 2200 chars, hook line <= 125 chars (what shows before '... more'), title <= 60 chars
Exit 1 on any failure."""
import re, sys
from _common import ep_dir, brand, episode

BANNED = ["money", "paisa", "paise", "kamai", "kamao", "earn", "earning", "income", "rich", "ameer", "dhan", "crore", "lakh", "rupee", "₹", "$",
          "free", "giveaway", "dm for", "link in bio", "guaranteed", "100%", "lottery", "jackpot", "profit", "business", "salary", "invest"]
ep = ep_dir(sys.argv[1]); md = (ep / "post.md").read_text(encoding="utf-8")
sec = {m.group(1).strip().lower(): m.group(2).strip() for m in re.finditer(r"^## (.+?)\n(.*?)(?=^## |\Z)", md, re.M | re.S)}
bad = []
for need in ("title", "on-cover text", "caption", "keywords", "hashtags", "pinned comment"):
    if not sec.get(need): bad.append(f"missing section '## {need.title()}'")
tags = re.findall(r"#\w+", sec.get("hashtags", ""))
if len(tags) != 5: bad.append(f"hashtags: {len(tags)} found, need exactly 5")
if len({t.lower() for t in tags}) != len(tags): bad.append("hashtags: duplicates")
bt = brand().get("brand_hashtag", "").strip().lower()
if not episode(ep).get("example"):   # the shipped example episode keeps its placeholder tag
    if not bt: bad.append("brand.json brand_hashtag is empty — ask the user for their handle and brand hashtag, write both into brand.json, then use that hashtag as the 5th tag")
    elif bt not in [t.lower() for t in tags]: bad.append(f"hashtags: brand tag {bt} missing")
if re.findall(r"#\w+", sec.get("caption", "")): bad.append("caption: move hashtags to the Hashtags section")
cap = sec.get("caption", "")
if len(cap) > 2200: bad.append(f"caption {len(cap)} chars > 2200")
if cap and len(cap.splitlines()[0]) > 125: bad.append("caption hook line > 125 chars (cut before '... more')")
if len(sec.get("title", "")) > 60: bad.append("title > 60 chars")
low = md.lower()
for w in BANNED:
    if re.search(rf"(?<!\w){re.escape(w)}(?!\w)" if w[0].isalnum() else re.escape(w), low): bad.append(f"banned wording: '{w}'")
print("\n".join("FAIL " + b for b in bad) or f"ok  {ep.name}/post.md  hashtags: {' '.join(tags)}")
sys.exit(1 if bad else 0)
