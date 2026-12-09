#!/usr/bin/env python3
"""Writes the "Release schedule" block of the portal (docs/index.html, between the WEEK markers) from a genera batch manifest:
the week strip (Monday to Sunday, the posting days lit) and one compact card per scheduled video (its cover, format, hour, title and state).

  python scripts/update_week_schedule.py                                  # data/batches/latest.json
  python scripts/update_week_schedule.py --manifest data/batches/retry.json --merge   # adds the videos of a retry manifest to the week already shown
  python scripts/update_week_schedule.py --rebuild                         # rewrites the block from the cards already shown (after a markup change)

Covers are copied as 9:16 JPEGs to docs/assets/week/<video_id>.jpg (local copies: the portal loads nothing from a third party); covers of videos no
longer in the week are deleted. docs/schedule.js turns a card into a YouTube link once its hour has passed (scheduled videos are private until then)
and counts down to the next one. Run it after `genera` (see .claude/commands/genera.md), then commit and push docs/."""
import argparse
import html
import json
import re
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

from PIL import Image

BASE = Path(__file__).resolve().parent.parent
INDEX = BASE / "docs" / "index.html"
WEEK_DIR = BASE / "docs" / "assets" / "week"
START, END = "<!-- WEEK:start -->", "<!-- WEEK:end -->"
COVER_W, COVER_H = 270, 480
FORMAT_NAMES = {"myth": "Myth or fact", "tier": "Tier list", "whatif": "What if", "evolution": "Evolution", "versus": "Spec Duel", "hardware": "Hardware",
                "simple": "Everyday tech", "fix": "Fix it now", "decode": "Decoded", "top5": "Top 5", "eli5": "Explained simply", "fails": "Tech fails",
                "numbers": "By the numbers", "quiz": "Tech quiz", "stop": "Stop doing this", "rumor": "Rumor mill", "review": "Worth it?", "priced": "Priced",
                "news": "Tech briefing", "easter": "Easter egg", "classic": "Explainer"}
DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]


def madrid_offset(when: datetime) -> int:
    """Hours Madrid is ahead of UTC: CEST (+2) from the last Sunday of March to the last Sunday of October, else CET (+1)."""
    def last_sunday(month: int) -> datetime:
        d = datetime(when.year, month, 31, 1, tzinfo=timezone.utc)
        return d - timedelta(days=(d.weekday() + 1) % 7)
    return 2 if last_sunday(3) <= when < last_sunday(10) else 1


def clean_title(title: str) -> str:
    return re.sub(r"\s+#[A-Za-z]\w*", "", title).strip()  # hashtags go; a series number like "#9" stays


def save_cover(src: str, video_id: str) -> str:
    WEEK_DIR.mkdir(parents=True, exist_ok=True)
    im = Image.open(src).convert("RGB")
    w, h = im.size
    target = COVER_W / COVER_H
    if w / h > target:  # wider than 9:16: crop the sides
        nw = int(h * target)
        im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    elif w / h < target:
        nh = int(w / target)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    im = im.resize((COVER_W * 2, COVER_H * 2), Image.LANCZOS)  # 2x for sharp covers on retina screens
    out = WEEK_DIR / f"{video_id}.jpg"
    im.save(out, "JPEG", quality=82, optimize=True, progressive=True)
    return f"assets/week/{out.name}"


def card(e: dict) -> str:
    """One scheduled Short as a compact horizontal card: a small 9:16 cover on the left, then the format, the hour, the title and its state.
    The hour is written in Madrid time; docs/schedule.js rewrites it in the visitor's zone (or Madrid / New York, from the selector)."""
    at = datetime.strptime(e["publish_at"], "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
    mad = at + timedelta(hours=madrid_offset(at))
    title = html.escape(clean_title(e["title"]))
    fmt = html.escape(FORMAT_NAMES.get(e["format"], e["format"].title()))
    return (f'<article class="wk-card" data-at="{e["publish_at"]}" data-vid="{e["video_id"]}">'
            f'<span class="wk-thumb"><img src="{e["cover_src"]}" alt="Cover of {title}" width="{COVER_W}" height="{COVER_H}" loading="lazy" decoding="async"></span>'
            f'<span class="wk-meta"><span class="wk-row"><span class="wk-fmt">{fmt}</span> <span class="wk-sep" aria-hidden="true">·</span> '
            f'<time class="wk-time" datetime="{e["publish_at"]}">{mad:%H:%M} Madrid</time></span> '
            f'<b class="wk-title">{title}</b> '
            f'<span class="wk-state">Scheduled</span></span></article>')


def block(entries: list) -> str:
    entries = sorted(entries, key=lambda e: e["publish_at"])
    first = datetime.strptime(entries[0]["publish_at"][:10], "%Y-%m-%d").date()
    monday = first - timedelta(days=first.weekday())
    by_day: dict = {}
    for e in entries:
        by_day.setdefault(e["publish_at"][:10], []).append(e)
    strip = []
    for i in range(7):
        d = monday + timedelta(days=i)
        items = by_day.get(str(d), [])
        n = len(items)
        slots = f' data-slots="{",".join(e["publish_at"] for e in items)}"' if n else ""
        strip.append(f'<li class="wk-d{" on" if n else ""}" data-date="{d}"{slots}><span>{DAYS[i]}</span> <b>{d.day}</b> '
                     f'<em>{f"{n} Shorts" if n > 1 else ("1 Short" if n else "Rest")}</em></li>')
    days = []
    for day, items in by_day.items():
        d = datetime.strptime(day, "%Y-%m-%d").date()
        days.append(f'<div class="wk-day" data-date="{day}"><h3 class="wk-dh"><span>{DAY_NAMES[d.weekday()]}</span> <small>{d.day} {d:%b}</small></h3>'
                    f'<div class="wk-list">{"".join(card(e) for e in items)}</div></div>')
    last = monday + timedelta(days=6)
    return (f'{START}\n          <div class="wk-week" data-week="{monday}"><p class="wk-range">Week of {monday.day} {monday:%b} to {last.day} {last:%b %Y}</p>'
            f'<ol class="wk-strip">{"".join(strip)}</ol></div>\n'
            f'          <div class="wk-days">{"".join(days)}</div>\n          {END}')


def shown_entries(page: str) -> list:
    """The videos the page already shows, read back from their cards (old and new markup)."""
    rev = {v: k for k, v in FORMAT_NAMES.items()}
    out = []
    for at, vid, src, fmt, title in re.findall(r'<article class="wk-card" data-at="([^"]+)" data-vid="([^"]+)">.*?src="([^"]+)".*?<span class="wk-fmt">([^<]+)</span>.*?<b class="wk-title">([^<]+)</b>', page):
        out.append({"publish_at": at, "video_id": vid, "cover_src": src, "format": rev.get(html.unescape(fmt), fmt), "title": html.unescape(title)})
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--manifest", default=str(BASE / "data" / "batches" / "latest.json"))
    ap.add_argument("--merge", action="store_true", help="keep the videos already shown and add (or replace) those of this manifest")
    ap.add_argument("--rebuild", action="store_true", help="no manifest: rewrite the block from the videos already shown (after a markup change)")
    args = ap.parse_args()
    page = INDEX.read_text(encoding="utf-8")
    if START not in page or END not in page:
        print(f"{INDEX} has no WEEK markers.")
        return 1
    entries = [] if args.rebuild else [e for e in json.loads(Path(args.manifest).read_text(encoding="utf-8")) if e.get("video_id") and e.get("publish_at")]
    if args.merge or args.rebuild:
        known = {e["video_id"] for e in entries}
        entries += [e for e in shown_entries(page) if e["video_id"] not in known]
    if not entries:
        print("No scheduled video with a YouTube id: nothing to show.")
        return 1
    for e in entries:
        if "cover_src" not in e:
            cover = e.get("cover") or ""
            if not Path(cover).is_file():
                print(f"  {e['video_id']}: cover not found ({cover}), skipped")
                e["skip"] = True
                continue
            e["cover_src"] = save_cover(cover, e["video_id"])
    entries = [e for e in entries if not e.get("skip")]
    keep = {f"{e['video_id']}.jpg" for e in entries}
    for f in WEEK_DIR.glob("*.jpg"):
        if f.name not in keep:
            f.unlink()
    page = page[:page.index(START)] + block(entries) + page[page.index(END) + len(END):]
    INDEX.write_text(page, encoding="utf-8")
    print(f"Release schedule updated: {len(entries)} videos, {len(keep)} covers in {WEEK_DIR.relative_to(BASE)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
