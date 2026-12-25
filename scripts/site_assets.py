#!/usr/bin/env python3
"""What every page of the portal shares in its head, in one place: `python scripts/site_assets.py` writes it into all of docs/ and `--check` only says what is out of date (CI runs it).

- Every local stylesheet and script carries `?v=` with a hash of its content, so a browser keeps it until it really changes and never mixes an old one with a new page.
- Both fonts are fetched first, so the text does not change shape while the page loads.
- The pages behind the links are prepared when the pointer rests on them (speculation rules): they open at once. The two heavy ones are only downloaded, not run.
"""
import hashlib
import re
import sys
from pathlib import Path

DOCS = Path(__file__).resolve().parent.parent / "docs"
NAME = r"[\w-]+\.(?:css|js)"
HEAVY = ["/*fix.html*", "/*formats.html*"]
RULES = ('<script type="speculationrules">{"prerender":[{"where":{"and":[{"href_matches":"/*"},' + ",".join(f'{{"not":{{"href_matches":"{h}"}}}}' for h in HEAVY)
         + ']},"eagerness":"moderate"}],"prefetch":[{"where":{"href_matches":[' + ",".join(f'"{h}"' for h in HEAVY) + ']},"eagerness":"moderate"}]}</script>')


def _hash(text: str) -> str:
    return hashlib.sha256(text.encode()).hexdigest()[:8]


def stamp(text: str, docs: Path = DOCS) -> str:
    """Puts the hash of each local file after its name: in the pages (src, href) and in the scripts that load another one."""
    def one(m: re.Match) -> str:
        f = docs / m[2]
        return f"{m[1]}{m[2]}?v={_hash(f.read_text(encoding='utf-8'))}{m[3]}" if f.exists() else m[0]
    return re.sub(rf"""((?:src|href)\s*=\s*["'](?:\.\./)?)({NAME})(?:\?v=\w+)?(["'])""", one, text)


def finish(page: str, docs: Path = DOCS) -> str:
    """A whole page, ready to publish."""
    if "base.css" not in page:
        return page
    root = "../" if '"../base.css' in page else ""
    if "speculationrules" in page:
        page = re.sub(r'<script type="speculationrules">.*?</script>', lambda _: RULES, page, flags=re.S)
    else:
        page = page.replace("</head>", f"  {RULES}\n</head>", 1)
    for font in ("archivo", "anton"):
        if f"{font}.woff2" not in page:
            page = page.replace("  <link rel=\"stylesheet\"", f'  <link rel="preload" href="{root}assets/fonts/{font}.woff2" as="font" type="font/woff2" crossorigin>\n  <link rel="stylesheet"', 1)
    return stamp(page, docs)


def main(check: bool = False) -> int:
    old = 0
    scripts = [f for f in sorted(DOCS.glob("*.js")) if f.name != "setup3d.js"]  # first the scripts: their own hash changes with what they load
    for f in [*scripts, *sorted(DOCS.glob("*.html")), *sorted(DOCS.glob("v/*.html"))]:
        s = f.read_text(encoding="utf-8")
        n = stamp(s) if f.suffix == ".js" else finish(s)
        if n != s:
            old += 1
            print("out of date:" if check else "updated:", f.relative_to(DOCS))
            if not check:
                f.write_text(n, encoding="utf-8")
    if not old:
        print("assets OK")
    return int(check and old > 0)


if __name__ == "__main__":
    sys.exit(main("--check" in sys.argv))
