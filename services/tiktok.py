"""TikTok Content Posting API (Direct Post) for the official @siliconverdict account: publishes a video AT ONCE.

The normal route stays TikTok Studio in the browser (it schedules and takes a custom cover, see guide/publishing.md); this is the reserve
for a video that has to go out now. The API cannot schedule and cannot take a cover image, only a frame of the video (cover_ms).

  token      data/tiktok_token.json from scripts/authenticate_tt.py; the access token (24 h) is refreshed here with the refresh token (365 days)
  checks     the signed-in account must be @siliconverdict, the privacy level one the account allows, the video no longer than it allows
  upload     FILE_UPLOAD in chunks (one chunk up to 64 MB, else 10 MB chunks with the remainder in the last one), then the status is polled
             until PUBLISH_COMPLETE or FAILED
"""
from __future__ import annotations

import json
import logging
import os
import re
import time
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Callable, Optional

import requests
from dotenv import dotenv_values

logger = logging.getLogger(__name__)

BASE = Path(__file__).resolve().parent.parent
API = "https://open.tiktokapis.com"
OFFICIAL = "siliconverdict"
SINGLE_CHUNK_MAX = 64 * 1024 * 1024
CHUNK = 10 * 1024 * 1024
CAPTION_MAX = 2200  # UTF-16 code units
REFRESH_MARGIN = 600  # refresh the access token when less than 10 minutes are left


class TikTokError(RuntimeError):
    pass


def _env() -> dict:
    env = dotenv_values(BASE / ".env")
    return {k: os.environ.get(k) or env.get(k) or "" for k in ("TIKTOK_CLIENT_KEY", "TIKTOK_CLIENT_SECRET", "TIKTOK_TOKEN_PATH", "TIKTOK_PRIVACY_LEVEL")}


def token_path() -> Path:
    return BASE / (_env()["TIKTOK_TOKEN_PATH"] or "data/tiktok_token.json")


def load_token() -> dict:
    p = token_path()
    if not p.is_file():
        raise TikTokError(f"{p.relative_to(BASE)} not found: sign in first with scripts/authenticate_tt.py")
    return json.loads(p.read_text(encoding="utf-8"))


def _save_token(tok: dict) -> None:
    p = token_path()
    p.write_text(json.dumps(tok, indent=2), encoding="utf-8")
    p.chmod(0o600)


def refresh(tok: dict) -> dict:
    """A new access token (and, as TikTok rotates it, a new refresh token) from the refresh token."""
    env = _env()
    if time.time() > tok.get("obtained_at", 0) + tok.get("refresh_expires_in", 0):
        raise TikTokError("the TikTok refresh token has expired: sign in again with scripts/authenticate_tt.py")
    r = requests.post(f"{API}/v2/oauth/token/", headers={"Content-Type": "application/x-www-form-urlencoded"}, timeout=30, data={
        "client_key": env["TIKTOK_CLIENT_KEY"], "client_secret": env["TIKTOK_CLIENT_SECRET"], "grant_type": "refresh_token", "refresh_token": tok["refresh_token"]})
    new = r.json()
    if "access_token" not in new:
        raise TikTokError(f"token refresh failed: {json.dumps(new)[:300]}")
    new["obtained_at"] = int(time.time())
    _save_token(new)
    logger.info("TikTok access token refreshed")
    return new


def access_token() -> str:
    tok = load_token()
    if time.time() > tok.get("obtained_at", 0) + tok.get("expires_in", 0) - REFRESH_MARGIN:
        tok = refresh(tok)
    return tok["access_token"]


def _call(path: str, body: Optional[dict] = None, token: Optional[str] = None) -> dict:
    r = requests.post(f"{API}{path}", json=body or {}, timeout=60,
                      headers={"Authorization": f"Bearer {token or access_token()}", "Content-Type": "application/json; charset=UTF-8"})
    try:
        out = r.json()
    except ValueError:
        raise TikTokError(f"{path}: HTTP {r.status_code} {r.text[:200]}") from None
    err = out.get("error") or {}
    if err.get("code") not in (None, "", "ok"):
        raise TikTokError(f"{path}: {err.get('code')}: {err.get('message')} (log id {err.get('log_id')})")
    return out.get("data") or {}


def creator_info(token: Optional[str] = None) -> dict:
    """The account the token belongs to and what it may post (privacy levels, max length, comments / duet / stitch switched off)."""
    return _call("/v2/post/publish/creator_info/query/", token=token)


def chunk_plan(size: int) -> tuple[int, int]:
    """(chunk_size, total_chunk_count) as TikTok wants them: one chunk up to 64 MB; else 10 MB chunks, the remainder joining the last one."""
    if size <= 0:
        raise TikTokError("the video file is empty")
    if size <= SINGLE_CHUNK_MAX:
        return size, 1
    return CHUNK, max(1, size // CHUNK)


def caption_text(caption: str, hashtags: list[str] | tuple = ()) -> str:
    """The post text: the caption, a series number written without '#' (it would become a hashtag), then the hashtags as joined words."""
    text = re.sub(r"#(\d+)", r"\1", caption).strip()
    tags = []
    for t in hashtags:
        t = "#" + re.sub(r"[^0-9A-Za-z_]", "", str(t).lstrip("#"))
        if len(t) > 1 and t.lower() not in (x.lower() for x in tags) and t.lower() not in text.lower():
            tags.append(t)
    out = (text + (" " + " ".join(tags) if tags else "")).strip()
    if len(out.encode("utf-16-le")) // 2 > CAPTION_MAX:
        raise TikTokError(f"the caption is longer than {CAPTION_MAX} characters")
    return out


@dataclass
class PostResult:
    publish_id: str = ""
    status: str = ""
    post_ids: list = field(default_factory=list)
    fail_reason: str = ""
    dry_run: bool = False
    info: dict = field(default_factory=dict)

    @property
    def url(self) -> str:
        return f"https://www.tiktok.com/@{OFFICIAL}/video/{self.post_ids[0]}" if self.post_ids else f"https://www.tiktok.com/@{OFFICIAL}"


def post_video(path: str | Path, caption: str, hashtags: list[str] | tuple = (), privacy: Optional[str] = None, cover_ms: Optional[int] = None,
               disable_comment: bool = False, dry_run: bool = False, wait: int = 300, log: Callable[[str], None] = logger.info) -> PostResult:
    """Publishes the video on TikTok now (Direct Post). With dry_run every check runs (account, privacy, length, size) but nothing is sent."""
    from services.voice import ffmpeg_duration

    video = Path(path)
    if not video.is_file():
        raise TikTokError(f"video not found: {video}")
    token = access_token()
    info = creator_info(token)
    user = info.get("creator_username", "")
    if user.lower() != OFFICIAL:
        raise TikTokError(f"the token belongs to @{user}, not @{OFFICIAL}: nothing posted")
    privacy = privacy or _env()["TIKTOK_PRIVACY_LEVEL"] or "PUBLIC_TO_EVERYONE"
    allowed = info.get("privacy_level_options") or []
    if privacy not in allowed:
        raise TikTokError(f"privacy level {privacy} not allowed for this account (allowed: {', '.join(allowed)})")
    secs = ffmpeg_duration(video) or 0
    limit = info.get("max_video_post_duration_sec") or 0
    if limit and secs > limit:
        raise TikTokError(f"the video lasts {secs:.0f} s; the account may post at most {limit} s")
    text = caption_text(caption, hashtags)
    size = video.stat().st_size
    chunk, count = chunk_plan(size)
    post_info: dict[str, Any] = {"title": text, "privacy_level": privacy, "disable_comment": bool(disable_comment or info.get("comment_disabled")),
                                 "disable_duet": bool(info.get("duet_disabled")), "disable_stitch": bool(info.get("stitch_disabled"))}
    if cover_ms is not None:
        post_info["video_cover_timestamp_ms"] = int(cover_ms)
    body = {"post_info": post_info, "source_info": {"source": "FILE_UPLOAD", "video_size": size, "chunk_size": chunk, "total_chunk_count": count}}
    log(f"@{user} · {privacy} · {secs:.1f} s · {size / 1e6:.1f} MB in {count} chunk(s)")
    log(f"caption: {text}")
    if dry_run:
        return PostResult(status="DRY_RUN", dry_run=True, info=info)

    init = _call("/v2/post/publish/video/init/", body, token)
    pid, upload_url = init.get("publish_id", ""), init.get("upload_url", "")
    if not pid or not upload_url:
        raise TikTokError(f"init returned no publish_id / upload_url: {init}")
    with video.open("rb") as f:
        for i in range(count):
            start = i * chunk
            end = size - 1 if i == count - 1 else start + chunk - 1
            f.seek(start)
            data = f.read(end - start + 1)
            r = requests.put(upload_url, data=data, timeout=300, headers={"Content-Type": "video/mp4", "Content-Length": str(len(data)), "Content-Range": f"bytes {start}-{end}/{size}"})
            if r.status_code not in (200, 201, 206):
                raise TikTokError(f"chunk {i + 1}/{count} upload failed: HTTP {r.status_code} {r.text[:200]}")
            log(f"uploaded chunk {i + 1}/{count}")

    res = PostResult(publish_id=pid, status="PROCESSING_UPLOAD", info=info)
    t0 = time.time()
    while wait and time.time() - t0 < wait:
        st = _call("/v2/post/publish/status/fetch/", {"publish_id": pid}, token)
        res.status = st.get("status", res.status)
        res.fail_reason = st.get("fail_reason", "") or ""
        res.post_ids = [str(x) for x in (st.get("publicaly_available_post_id") or st.get("publicly_available_post_id") or [])]
        if res.status in ("PUBLISH_COMPLETE", "FAILED"):
            break
        time.sleep(5)
    log(f"status: {res.status}{' · ' + res.fail_reason if res.fail_reason else ''}")
    return res

