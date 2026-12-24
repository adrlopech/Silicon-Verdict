#!/usr/bin/env python3
"""Builds docs/changelog.html: every push to main with its full message, newest first, from `git log`, and the timeline of
docs/how-it-works.html#changelog (between the UPDATES markers): one node per change with its type badge (Feature, Pipeline, Fix, Visual, Docs),
the newest eight shown and the rest behind a "Show full history" button. The hourly "latest video card" commits of the GitHub Action are left out.
Run it after a push (python scripts/build_updates_page.py) and commit both pages."""
import html
import re
import subprocess
from collections import OrderedDict
from datetime import datetime
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
REPO = "https://github.com/adrlopech/Silicon-Verdict/commit/"
SEP = "\x1e"


def commits():
    out = subprocess.run(["git", "log", "--no-merges", f"--format=%h{SEP}%ad{SEP}%an{SEP}%s{SEP}%b{SEP}END", "--date=short"], cwd=BASE, capture_output=True, text=True, check=True).stdout
    for chunk in out.split(f"{SEP}END"):
        chunk = chunk.strip("\n")
        if not chunk:
            continue
        h, d, a, subj, body = (chunk.split(SEP) + [""] * 5)[:5]
        body = "\n".join(line for line in body.splitlines() if not line.startswith("Co-Authored-By"))
        yield h, d, subj, body.strip()


def kind(subj):
    m = re.match(r"(\w+)(?:\(([^)]*)\))?:\s*(.*)", subj)
    return (m.group(1), m.group(2) or "", m.group(3)) if m else ("update", "", subj)


BOT_SUBJECT = "latest video card follows the newest public upload"
SHOWN = 8
HOOD = BASE / "docs" / "how-it-works.html"
U_START, U_END = "<!-- UPDATES:start -->", "<!-- UPDATES:end -->"


def badge(k: str, scope: str) -> str:
    """The timeline badge of a commit type."""
    if k == "feat":
        return "Feature"
    if k == "fix":
        return "Fix"
    if k in ("style", "design") or (k == "docs" and scope == "site"):
        return "Visual"
    if k == "docs":
        return "Docs"
    return "Pipeline"


def timeline(rows: list) -> str:
    """The Under the hood timeline: newest first, features as bigger nodes, everything past SHOWN folded behind a button."""
    items = []
    for i, (h, d, subj) in enumerate(rows):
        k, scope, text = kind(subj)
        b = badge(k, scope)
        when = datetime.strptime(d, "%Y-%m-%d")
        items.append(f'<li class="ctl-i{" ctl-major" if b == "Feature" else ""}"{" data-more hidden" if i >= SHOWN else ""}>'
                     f'<time class="ctl-date" datetime="{d}">{when:%d %b}</time> '
                     f'<span class="ctl-b ctl-{b.lower()}">{b}</span> '
                     f'<p>{html.escape(text[:1].upper() + text[1:])}</p></li>')
    more = len(rows) - SHOWN
    btn = (f'<button class="ctl-more" type="button" aria-expanded="false" data-more-label="Show full history ({more} earlier updates)">Show full history ({more} earlier updates)</button>'
           if more > 0 else "")
    return f'{U_START}\n      <ol class="ctl">{"".join(items)}</ol>{btn}\n      {U_END}'


def paras(body):
    return "".join(f"<p>{html.escape(p).replace(chr(10), '<br>')}</p>" for p in re.split(r"\n\s*\n", body) if p.strip())


def main():
    days = OrderedDict()
    updates = []
    for h, d, subj, body in commits():
        days.setdefault(d, []).append((h, subj, body))
        if BOT_SUBJECT not in subj:
            updates.append((h, d, subj))
    n = sum(len(v) for v in days.values())
    sections = ""
    for d, items in days.items():
        label = datetime.strptime(d, "%Y-%m-%d").strftime("%d %b %Y")
        rows = ""
        for h, subj, body in items:
            k, scope, text = kind(subj)
            rows += (f'<article class="up rv"><div class="up-top"><span class="up-k">{html.escape(k)}</span>'
                     f'{f"<span class=up-s>{html.escape(scope)}</span>" if scope else ""}'
                     f'<a class="up-h" href="{REPO}{h}" target="_blank" rel="noopener">{h}</a></div>'
                     f'<h3>{html.escape(text)}</h3>{paras(body)}</article>')
        sections += f'<section class="updays"><h2 class="up-day">{label}<small>{len(items)} update{"s" if len(items) != 1 else ""}</small></h2>{rows}</section>'
    page = f'''<!DOCTYPE html>
<html lang="en" data-look="paper">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Every update — Silicon Verdict</title>
  <meta name="description" content="Every push to the Silicon Verdict project, in detail, newest first.">
  <meta name="theme-color" content="#0A3FD1">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">
  <link rel="stylesheet" href="site.css">
  <link rel="stylesheet" href="base.css">
  <link rel="stylesheet" href="inner.css">
</head>
<body>
  <div id="progress"></div>
  <header class="pill-wrap">
    <nav class="navpill" aria-label="Main">
      <a href="index.html" class="brand"><img src="logo.svg" alt="" width="40" height="40"><span>Silicon<b>Verdict</b></span></a>
      <ul class="pill-links" id="menu"><li><a href="index.html#videos">Videos</a></li><li><a href="library.html">Library</a></li><li><a href="index.html#fix">Fix my PC</a></li><li><a href="index.html#schedule">Schedule</a></li><li><a href="index.html#looks">Looks</a></li><li><a href="how-it-works.html" aria-current="page" class="active">Under the hood</a></li></ul>
      <a class="cta-pill" href="https://www.youtube.com/@SiliconVerdictHQ/shorts" target="_blank" rel="noopener">Watch</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open the menu"><span></span><span></span></button>
    </nav>
  </header>
  <main class="container">
    <section class="hero"><div class="pobs" aria-hidden="true"><span class="po po1"><img src="assets/objects/ram.svg" alt="" width="900" height="520"></span><span class="po po2"><img src="assets/objects/fan.svg" alt="" width="900" height="520"></span></div>
      
      <h1>Every <mark>update</mark></h1>
      <p class="lead">{n} changes pushed to the project, newest first, each with the full note written when it was made.</p>
      <div class="btns"><a class="btn btn-s" href="how-it-works.html#changelog">&larr; Back to Under the hood</a></div>
    </section>
    {sections}
  </main>
  <footer>
    <div class="container foot">
      <div>&copy; 2026 Silicon Verdict. All rights reserved.<br><small>Automated vertical videos on PC hardware, gaming tech and computing.</small></div>
      <ul>
        <li><a href="index.html">Portal</a></li>
        <li><a href="terms.html">Terms of Service</a></li>
        <li><a href="privacy.html">Privacy Policy</a></li>
        <li><a href="mailto:imnotchego@gmail.com">Contact</a></li>
      </ul>
    </div>
  </footer>
  <script src="site.js"></script>
  <script src="nav.js"></script>
  <script src="inner.js"></script>
  <script src="scroll.js?v=1"></script>
  <script>SVScroll.add(".up", SVScroll.move.zig, {{ at: .3 }}); SVScroll.add(".up-day", SVScroll.move.left, {{ at: .4 }}); SVScroll.measure();</script>
</body>
</html>
'''
    (BASE / "docs" / "changelog.html").write_text(page, encoding="utf-8")
    print(f"docs/changelog.html: {n} updates in {len(days)} days")
    hood = HOOD.read_text(encoding="utf-8")
    if U_START in hood and U_END in hood:
        hood = hood[:hood.index(U_START)] + timeline(updates) + hood[hood.index(U_END) + len(U_END):]
        if updates:  # the "Updated" date in the page header
            hood = re.sub(r"(<b data-updated>)[^<]*(</b>)", lambda m: m.group(1) + datetime.strptime(updates[0][1], "%Y-%m-%d").strftime("%d %b %Y").lstrip("0") + m.group(2), hood)
        HOOD.write_text(hood, encoding="utf-8")
        print(f"docs/how-it-works.html: timeline of {len(updates)} updates")


if __name__ == "__main__":
    main()
