"""usage: ./rk lineup      renders engine/test.html (every character + key poses) -> refs/characters.png (full size, for people)
+ refs/characters-small.jpg (the one an agent looks at). Run after adding or changing a character; add new ones to engine/test.html first."""
from playwright.sync_api import sync_playwright
from _common import ROOT, die, ffmpeg

with sync_playwright() as p:
    b = p.chromium.launch(args=["--allow-file-access-from-files"]); pg = b.new_page(viewport={"width": 1080, "height": 1920})
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e))); pg.goto((ROOT / "engine" / "test.html").as_uri()); pg.wait_for_timeout(400)
    if errs: die("JS errors: " + "; ".join(errs))
    (ROOT / "refs").mkdir(exist_ok=True); pg.locator("canvas").screenshot(path=str(ROOT / "refs" / "characters.png")); b.close()
ffmpeg("-i", ROOT / "refs" / "characters.png", "-vf", "scale='min(900,iw)':-2", "-q:v", "4", ROOT / "refs" / "characters-small.jpg")
print("refs/characters.png + refs/characters-small.jpg (look at the small one: the new character must match its neighbours in line weight, proportions, palette and detail)")
