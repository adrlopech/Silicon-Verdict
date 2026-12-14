#!/usr/bin/env python3
"""Channel metadata for visibility (notes/visibility_review_2026-12-14.md): one playlist per series with its videos, the channel's keywords,
description and language, and the language of every video (English; Spanish for the two Spanish leftovers).

  PYTHONPATH=. .venv/bin/python scripts/channel_metadata.py --dry-run   # what would change, no API writes
  PYTHONPATH=. .venv/bin/python scripts/channel_metadata.py             # apply; stops cleanly at the daily API quota, rerun the next day to finish

Order (most useful first): channel settings (50 units), playlists (50 each), playlist items (50 each), video languages (50 each).
Every step skips what is already done, so a rerun only does the rest. Titles and descriptions of the videos are not touched."""
import argparse
import re
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE))

from googleapiclient.errors import HttpError  # noqa: E402

from services import yt_analytics as ya  # noqa: E402
from services.series import SERIES  # noqa: E402

KEYWORDS = ('"PC hardware" "tech explained" "gaming PC" "PC building" "GPU" "CPU" "RAM" "SSD" "PC tips" "tech shorts" "what if" "tier list" '
            '"spec comparison" "Silicon Verdict"')
DESCRIPTION = """PC hardware, gaming tech and everyday computing, explained in under 90 seconds.

New Shorts every Tuesday, Thursday and Saturday: tier lists at today's prices, Top 5s, What If thought experiments, fixes for the settings
that cost you FPS, spec duels and product names decoded. Every script is fact-checked before it is published.

Vote in the comments: every video ends with an A-or-B question.
TikTok: @siliconverdict · More: https://adrlopech.github.io/Silicon-Verdict/"""
# playlist title -> (description, how a video title is matched)
PLAYLISTS = {f"{name} | Silicon Verdict": (f"Every {name} Short from Silicon Verdict, newest first.", re.compile(re.escape(name) + r" #\d+", re.I))
             for name, _ in SERIES.values()}
PLAYLISTS["Evolution | Silicon Verdict"] = ("Decades of one technology in one Short, from Silicon Verdict.", re.compile(r"evolution #\d+|\d+ years of .+ in 60 seconds", re.I))
PLAYLISTS["What If | Silicon Verdict"] = ("Every What If Short from Silicon Verdict: one impossible upgrade, followed to its consequences.", re.compile(r"^what if\b|\| what if #", re.I))
PLAYLISTS["Top 5 | Silicon Verdict"] = ("Every Top 5 countdown from Silicon Verdict.", re.compile(r"\btop 5\b", re.I))
PLAYLISTS["Tier List | Silicon Verdict"] = ("Every tier list from Silicon Verdict, many at that day's shop prices.", re.compile(r"\btier list\b|every .+ at today's price", re.I))
SPANISH = re.compile(r"[áéíóúñ¿¡]|\b(el|los|las|que|tu)\b", re.I)


class QuotaDone(Exception):
    pass


def call(req, dry: bool, what: str):
    print(("  would " if dry else "  ") + what)
    if dry:
        return {}
    try:
        return req.execute()
    except HttpError as e:
        if "quota" in str(e).lower():
            raise QuotaDone() from e
        print(f"    failed: {str(e)[:160]}")
        return {}


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--skip-languages", action="store_true")
    args = ap.parse_args()
    dry = args.dry_run
    yt, _ = ya._services()
    ch = yt.channels().list(mine=True, part="brandingSettings,snippet").execute()["items"][0]

    # every upload, oldest first
    vids, tok, uploads = [], None, ya.channel()["uploads"]
    while True:
        r = yt.playlistItems().list(playlistId=uploads, part="contentDetails", maxResults=50, pageToken=tok).execute()
        vids += [i["contentDetails"]["videoId"] for i in r["items"]]
        tok = r.get("nextPageToken")
        if not tok:
            break
    meta = []
    for i in range(0, len(vids), 50):
        meta += yt.videos().list(id=",".join(vids[i:i + 50]), part="snippet,status").execute()["items"]
    meta.sort(key=lambda v: v["snippet"]["publishedAt"])
    public = [v for v in meta if v["status"]["privacyStatus"] == "public" or v["status"].get("publishAt")]

    try:
        print("Channel")
        bs = ch["brandingSettings"]
        c = bs.setdefault("channel", {})
        if c.get("keywords") != KEYWORDS or (c.get("description") or "").strip() != DESCRIPTION.strip() or c.get("defaultLanguage") != "en":
            c.update({"keywords": KEYWORDS, "description": DESCRIPTION, "defaultLanguage": "en"})
            call(yt.channels().update(part="brandingSettings", body={"id": ch["id"], "brandingSettings": {"channel": c}}), dry, "set keywords, description and language (en)")

        print("Playlists")
        have, tok = {}, None
        while True:
            r = yt.playlists().list(mine=True, part="snippet", maxResults=50, pageToken=tok).execute()
            have.update({p["snippet"]["title"]: p["id"] for p in r["items"]})
            tok = r.get("nextPageToken")
            if not tok:
                break
        for title, (desc, pat) in PLAYLISTS.items():
            members = [v for v in public if pat.search(v["snippet"]["title"])]
            if len(members) < 2:  # a playlist of one video helps nobody
                continue
            pid, created = have.get(title), False
            if not pid:
                res = call(yt.playlists().insert(part="snippet,status", body={"snippet": {"title": title, "description": desc, "defaultLanguage": "en"}, "status": {"privacyStatus": "public"}}),
                           dry, f"create playlist {title} ({len(members)} videos)")
                pid = res.get("id")
                if not pid:
                    continue
                have[title], created = pid, True
            inside, tok = set(), None
            while not dry and not created:  # a playlist created a moment ago is empty, and the API may not list it yet
                try:
                    r = yt.playlistItems().list(playlistId=pid, part="contentDetails", maxResults=50, pageToken=tok).execute()
                except HttpError as e:
                    if "quota" in str(e).lower():
                        raise QuotaDone() from e
                    print(f"    cannot read {title} yet ({e.resp.status}): skipped this run")
                    inside = None
                    break
                inside |= {i["contentDetails"]["videoId"] for i in r["items"]}
                tok = r.get("nextPageToken")
                if not tok:
                    break
            if inside is None:
                continue
            for v in reversed(members):  # newest first
                if v["id"] not in inside:
                    call(yt.playlistItems().insert(part="snippet", body={"snippet": {"playlistId": pid, "resourceId": {"kind": "youtube#video", "videoId": v["id"]}}}),
                         dry, f"add to {title}: {v['snippet']['title'][:60]}")

        if not args.skip_languages:
            print("Video languages")
            for v in meta:
                s = v["snippet"]
                lang = "es" if SPANISH.search(s["title"]) else "en"
                if s.get("defaultLanguage") == lang and s.get("defaultAudioLanguage") == lang:
                    continue
                body = {"id": v["id"], "snippet": {"title": s["title"], "description": s.get("description", ""), "tags": s.get("tags", []), "categoryId": s["categoryId"],
                                                  "defaultLanguage": lang, "defaultAudioLanguage": lang}}
                call(yt.videos().update(part="snippet", body=body), dry, f"language {lang}: {s['title'][:60]}")
    except QuotaDone:
        print("\nDaily YouTube API quota reached: run it again tomorrow (after 09:00 Madrid) to finish; what is done stays done.")
        return 2
    print("\nDone." if not dry else "\nDry run: nothing changed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
