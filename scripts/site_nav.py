#!/usr/bin/env python3
"""The menu of the portal, in one place: `python scripts/site_nav.py` writes it into every page written by hand; build_library.py and build_updates_page.py take it from here."""
import re
from pathlib import Path

DOCS = Path(__file__).resolve().parent.parent / "docs"
LINKS = [("library.html", "Library"), ("fix.html", "Fix my PC"), ("decoder.html", "Decoder"), ("formats.html", "Formats"), ("looks.html", "Looks"), ("pipeline.html", "How it’s made"), ("questions.html", "Questions")]
PARENT = {"how-it-works.html": "pipeline.html", "changelog.html": "pipeline.html"}  # pages without a link of their own light up the one they hang from


def menu(page: str = "", root: str = "") -> str:
    here = PARENT.get(page, page)
    items = "".join(f'<li><a href="{root}{h}"{" aria-current=" + chr(34) + "page" + chr(34) if h == here else ""}>{t}</a></li>' for h, t in LINKS)
    return f'<ul class="pill-links" id="menu">{items}</ul>'


def main() -> None:
    for f in sorted(DOCS.glob("*.html")):
        s = f.read_text(encoding="utf-8")
        n = re.sub(r'<ul class="pill-links" id="menu">.*?</ul>', lambda _: menu(f.name), s, flags=re.S)
        if n != s:
            f.write_text(n, encoding="utf-8")
            print("menu:", f.name)


if __name__ == "__main__":
    main()
