#!/usr/bin/env python3
"""Publishes one video on TikTok @siliconverdict RIGHT NOW through the Content Posting API (Direct Post).

The normal route is still TikTok Studio in the browser, which schedules and takes the cover (guide/publishing.md). Use this only when a
video has to go out at once, for example a slot whose hour has already passed.

  PYTHONPATH=. .venv/bin/python scripts/tiktok_post.py --check                                   # token and account only
  PYTHONPATH=. .venv/bin/python scripts/tiktok_post.py "video.mp4" --caption "Title" --tags pcbuild,gpu --dry-run
  PYTHONPATH=. .venv/bin/python scripts/tiktok_post.py --video-id rldNTM4Qof0                     # a video of data/batches/latest.json
  PYTHONPATH=. .venv/bin/python scripts/tiktok_post.py --video-id rldNTM4Qof0 --manifest data/batches/retry.json --cover-ms 2500

From a manifest it takes the caption and hashtags of the entry and the full-quality video (else the TikTok copy). --dry-run runs every
check and prints what would be sent, without posting. Sign in first with scripts/authenticate_tt.py."""
import argparse
import json
import logging
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE))

from services import tiktok  # noqa: E402


def from_manifest(manifest: Path, video_id: str) -> tuple[Path, str, list]:
    entries = json.loads(manifest.read_text(encoding="utf-8"))
    e = next((x for x in entries if x.get("video_id") == video_id or x.get("tiktok_copy", "").endswith(video_id)), None)
    if not e:
        sys.exit(f"{video_id} is not in {manifest}")
    files = [Path(p) for p in (e.get("video"), e.get("tiktok_copy")) if p]
    video = next((p for p in files if p.is_file()), None)
    if not video:
        sys.exit(f"no video file left for {video_id} ({', '.join(map(str, files))}): it may have been removed by 'limpieza'")
    tags = e.get("hashtags") or []
    if isinstance(tags, str):
        tags = [t.strip(" '\"") for t in tags.strip("[]").split(",")]
    return video, e.get("caption") or e.get("title", ""), tags


def main() -> int:
    logging.basicConfig(level=logging.INFO, format="%(message)s")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video", nargs="?", help="path of the .mp4")
    ap.add_argument("--caption", help="post text (the title); a series number like #7 is written as 7")
    ap.add_argument("--tags", default="", help="hashtags as joined words, comma-separated (pcbuild,gpu)")
    ap.add_argument("--video-id", help="take video, caption and hashtags from a manifest entry (its YouTube id)")
    ap.add_argument("--manifest", default=str(BASE / "data" / "batches" / "latest.json"))
    ap.add_argument("--privacy", help="PUBLIC_TO_EVERYONE (default, from .env), MUTUAL_FOLLOW_FRIENDS or SELF_ONLY")
    ap.add_argument("--cover-ms", type=int, help="the frame used as cover, in milliseconds (the API takes no cover image)")
    ap.add_argument("--no-comments", action="store_true")
    ap.add_argument("--dry-run", action="store_true", help="every check, nothing posted")
    ap.add_argument("--check", action="store_true", help="only the token and the account")
    args = ap.parse_args()

    try:
        if args.check:
            info = tiktok.creator_info()
            print(f"@{info.get('creator_username')} ({info.get('creator_nickname')}) · privacy: {', '.join(info.get('privacy_level_options') or [])} · "
                  f"max {info.get('max_video_post_duration_sec')} s")
            return 0
        if args.video_id:
            video, caption, tags = from_manifest(Path(args.manifest), args.video_id)
            if args.caption:
                caption = args.caption
            if args.tags:
                tags = args.tags.split(",")
        else:
            if not args.video or not args.caption:
                ap.error("give a video and --caption, or --video-id")
            video, caption, tags = Path(args.video), args.caption, [t for t in args.tags.split(",") if t]
        res = tiktok.post_video(video, caption, tags, privacy=args.privacy, cover_ms=args.cover_ms, disable_comment=args.no_comments, dry_run=args.dry_run, log=print)
    except tiktok.TikTokError as e:
        sys.exit(f"TikTok: {e}")
    if res.dry_run:
        print("dry run: nothing posted")
        return 0
    print(f"{res.status} · publish_id {res.publish_id} · {res.url}")
    return 0 if res.status == "PUBLISH_COMPLETE" else 1


if __name__ == "__main__":
    sys.exit(main())
