#!/usr/bin/env python3
"""Writes the "Release schedule" block of the portal (docs/index.html, between the WEEK markers) from a genera batch manifest:
the week strip (Monday to Sunday, the posting days lit) and one card per scheduled video (its cover, format, day, Madrid and New York hour, title).

  python scripts/update_week_schedule.py                                  # data/batches/latest.json
  python scripts/update_week_schedule.py --manifest data/batches/retry.json --merge   # adds the videos of a retry manifest to the week already shown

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


def new_york_offset(when: datetime) -> int:
    """Hours New York is behind UTC: EDT (4) from the second Sunday of March to the first Sunday of November, else EST (5)."""
    def nth_sunday(month: int, n: int, hour: int) -> datetime:
        d = datetime(when.year, month, 1, hour, tzinfo=timezone.utc)
        d += timedelta(days=(6 - d.weekday()) % 7)
        return d + timedelta(weeks=n - 1)
    return 4 if nth_sunday(3, 2, 7) <= when < nth_sunday(11, 1, 6) else 5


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
    at = datetime.strptime(e["publish_at"], "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
    mad = at + timedelta(hours=madrid_offset(at))
    ny = at - timedelta(hours=new_york_offset(at))
    ny_txt = (ny.strftime("%-I %p") if ny.minute == 0 else ny.strftime("%-I:%M %p")).lower()
    title = html.escape(clean_title(e["title"]))
    fmt = html.escape(FORMAT_NAMES.get(e["format"], e["format"].title()))
    return (f'<article class="wk-card" data-at="{e["publish_at"]}" data-vid="{e["video_id"]}">'
            f'<span class="wk-cover"><img src="{e["cover_src"]}" alt="Cover of {title}" width="{COVER_W}" height="{COVER_H}" loading="lazy" decoding="async">'
            f'<span class="wk-state">Scheduled</span></span>'
            f'<span class="wk-meta"><span class="wk-fmt">{fmt}</span>'
            f'<span class="wk-time"><b>{mad:%H:%M}</b> Madrid · <abbr title="New York">{ny_txt} NY</abbr></span>'
            f'<b class="wk-title">{title}</b></span></article>')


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
        n = len(by_day.get(str(d), []))
        strip.append(f'<li class="wk-d{" on" if n else ""}" data-date="{d}"><span>{DAYS[i]}</span><b>{d.day}</b>'
                     f'<em>{f"{n} Shorts" if n > 1 else ("1 Short" if n else "Rest")}</em></li>')
    days = []
    for day, items in by_day.items():
        d = datetime.strptime(day, "%Y-%m-%d").date()
        days.append(f'<div class="wk-day" data-date="{day}"><h3 class="wk-dh"><span>{DAY_NAMES[d.weekday()]}</span><small>{d.day} {d:%b}</small></h3>'
                    f'<div class="wk-pair">{"".join(card(e) for e in items)}</div></div>')
    last = monday + timedelta(days=6)
    return (f'{START}\n          <div class="wk-week" data-week="{monday}"><p class="wk-range">Week of {monday.day} {monday:%b} to {last.day} {last:%b %Y}</p>'
            f'<ol class="wk-strip">{"".join(strip)}</ol></div>\n'
            f'          <div class="wk-days">{"".join(days)}</div>\n          {END}')


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--manifest", default=str(BASE / "data" / "batches" / "latest.json"))
    ap.add_argument("--merge", action="store_true", help="keep the videos already shown and add (or replace) those of this manifest")
    args = ap.parse_args()
    entries = [e for e in json.loads(Path(args.manifest).read_text(encoding="utf-8")) if e.get("video_id") and e.get("publish_at")]
    if not entries:
        print("No scheduled video with a YouTube id in the manifest: nothing to show.")
        return 1
    page = INDEX.read_text(encoding="utf-8")
    if START not in page or END not in page:
        print(f"{INDEX} has no WEEK markers.")
        return 1
    if args.merge:
        shown = {m[1]: m[0] for m in re.findall(r'data-at="([^"]+)" data-vid="([^"]+)"', page)}
        known = {e["video_id"] for e in entries}
        old = re.findall(r'<article class="wk-card" data-at="([^"]+)" data-vid="([^"]+)">.*?src="([^"]+)".*?<span class="wk-fmt">([^<]+)</span>.*?<b class="wk-title">([^<]+)</b>', page)
        rev = {v: k for k, v in FORMAT_NAMES.items()}
        for at, vid, src, fmt, title in old:
            if vid not in known and vid in shown:
                entries.append({"publish_at": at, "video_id": vid, "cover_src": src, "format": rev.get(html.unescape(fmt), fmt), "title": html.unescape(title)})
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
