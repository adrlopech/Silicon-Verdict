#!/usr/bin/env python3
"""Refreshes the 'Latest video' card of the portal hero (docs/index.html, between the LATEST markers) with the newest PUBLIC video of the YouTube channel:
its cover (cropped from the thumbnail to 9:16, saved as docs/assets/latest/cover.webp), title, date and links to YouTube and TikTok.
It also refreshes the 'Latest videos' wall (between the RECENT markers): the next six public videos, their covers saved in docs/assets/recent/ (local copies,
so the portal never loads anything from a third party and its "no tracking" promise holds).

  python scripts/update_latest_video.py                 # reads the channel's public feed (no login), the TikTok button opens the profile, whose first video is the newest
  python scripts/update_latest_video.py --tiktok-id N   # pins the TikTok button to one video (the number at the end of its URL)
  python scripts/update_latest_video.py --api           # same, through the YouTube API (needs data/token.json)

GitHub Actions runs it every 15 minutes (.github/workflows/latest-video.yml) and commits only when a new public video appeared.
The feed lists public videos only, so scheduled (private) ones never show up before they are published. TikTok has no feed or API here."""
import argparse
import html
import re
import sys
import subprocess
import xml.etree.ElementTree as ET
from datetime import datetime
from io import BytesIO
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE))

from PIL import Image  # noqa: E402


INDEX = BASE / "docs" / "index.html"
COVER = BASE / "docs" / "assets" / "latest" / "cover.webp"


CHANNEL_ID = "UCm0Xb9KY_Hu12j1CijF2KHQ"


RECENT_DIR = BASE / "docs" / "assets" / "recent"
RECENT_COUNT = 6


def recent_from_feed() -> list:
    """The public videos of the feed, newest first, in the API's shape."""
    xml = subprocess.run(["curl", "-sfL", f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"], capture_output=True, check=True).stdout
    ns = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
    return [{"id": e.find("yt:videoId", ns).text, "snippet": {"title": e.find("a:title", ns).text, "publishedAt": e.find("a:published", ns).text}} for e in ET.fromstring(xml).findall("a:entry", ns)]


def latest_public() -> dict:
    from services import yt_analytics as ya

    yt, _ = ya._services()
    ids = [i["contentDetails"]["videoId"] for i in yt.playlistItems().list(playlistId=ya.channel()["uploads"], part="contentDetails", maxResults=10).execute()["items"]]
    items = yt.videos().list(id=",".join(ids), part="snippet,status").execute()["items"]
    pub = [v for v in items if v["status"]["privacyStatus"] == "public"]
    return max(pub, key=lambda v: v["snippet"]["publishedAt"])


def save_cover(vid: str, out: Path = COVER, height: int = 0) -> None:
    for name in ("maxresdefault", "oar2", "hqdefault"):  # the oldest uploads have no big thumbnail; oar2 is the vertical one
        got = subprocess.run(["curl", "-sfL", f"https://i.ytimg.com/vi/{vid}/{name}.jpg"], capture_output=True)  # curl: the system certificates
        if got.returncode == 0:
            break
    got.check_returncode()
    im = Image.open(BytesIO(got.stdout)).convert("RGB")
    w, h = im.size
    cw = min(w, round(h * 9 / 16))  # Shorts thumbnails are 16:9 with the vertical frame in the middle
    x = (w - cw) // 2
    im = im.crop((x, 0, x + cw, h))
    if height and im.height > height:
        im = im.resize((round(height * 9 / 16), height), Image.LANCZOS)
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, "WEBP", quality=84, method=6)


def _clean_title(t: str) -> str:
    return re.sub(r"\s*#[A-Za-z]\w*", "", t).strip()


SERIES_RE = re.compile(r"^(?P<series>[^:#]{2,28}#\d+):\s*(?P<rest>.+)$")
SERIES_END_RE = re.compile(r"^(?P<rest>.+?)\s*\|\s*(?P<series>[^|#]{2,28}#\d+)$")  # search-first titles carry the series at the end


def split_series(title: str) -> tuple:
    """'Myth or Fact #9: 5 Graphics Card Myths' -> ('Myth or Fact #9', '5 Graphics Card Myths'); '5 Graphics Card Myths | Myth or Fact #9' -> the same;
    a title without a numbered series -> ('', title)."""
    m = SERIES_RE.match(title) or SERIES_END_RE.match(title)
    return (m.group("series").strip(), m.group("rest").strip()) if m else ("", title)


def _day(v: dict) -> str:
    return datetime.fromisoformat(v["snippet"]["publishedAt"].replace("Z", "+00:00")).strftime("%d %b %Y").lstrip("0")


def _mono(n: str) -> str:
    return f'<span class="mono" style="--i:url(assets/icons/{n}.svg)" aria-hidden="true"></span>'


def wall(videos: list) -> str:
    """The cards of the 'Latest Shorts' wall: a 9:16 cover with the series as a badge (top left), a play icon on hover and the date (bottom right),
    then the title clamped to two lines. Each card opens the Short on YouTube."""
    cards = []
    for v in videos:
        vid, full = v["id"], _clean_title(v["snippet"]["title"])
        series, rest = split_series(full)
        day = _day(v)
        badge = f'<span class="vw-badge">{html.escape(series)}</span>' if series else ""
        cards.append(f'''<a class="vw-card" href="https://www.youtube.com/shorts/{vid}" target="_blank" rel="noopener" data-vid="{vid}"><span class="vw-cover"><img src="assets/recent/{vid}.webp" alt="Cover of {html.escape(full)}" width="270" height="480" loading="lazy" decoding="async">{badge}<span class="vw-play">{_mono('ui-play')}</span><span class="vw-tag"><time datetime="{v["snippet"]["publishedAt"][:10]}">{html.escape(day.rsplit(" ", 1)[0])}</time></span></span><span class="vw-meta"><b>{html.escape(rest)}</b></span></a>''')
    return "\n          ".join(cards)


def update_wall(s: str, videos: list) -> str:
    """Rewrites the RECENT block when its videos changed; keeps docs/assets/recent/ to exactly the covers it shows."""
    pat = re.compile(r"(<!-- RECENT:start -->).*?(<!-- RECENT:end -->)", re.S)
    m = pat.search(s)
    if not m:
        return s
    ids = [v["id"] for v in videos]
    if f"{m.group(1)}\n          {wall(videos)}\n          {m.group(2)}" == m.group(0):
        return s
    for v in videos:
        if not (RECENT_DIR / f"{v['id']}.webp").exists():
            save_cover(v["id"], RECENT_DIR / f"{v['id']}.webp", height=720)
    for f in RECENT_DIR.glob("*.webp"):
        if f.stem not in ids:
            f.unlink()
    return pat.sub(lambda mm: f"{mm.group(1)}\n          {wall(videos)}\n          {mm.group(2)}", s)


HERO_LOOP = BASE / "docs" / "assets" / "hero"  # drop loop.webm and/or loop.mp4 here (9:16, muted, a few seconds) and the hero cover plays it in a loop


def loop_video() -> str:
    """The looping clip over the hero cover, when docs/assets/hero/loop.webm or loop.mp4 exists (the cover stays as its poster and fallback)."""
    srcs = [(f, t) for f, t in (("loop.webm", "video/webm"), ("loop.mp4", "video/mp4")) if (HERO_LOOP / f).is_file()]
    if not srcs:
        return ""
    sources = "".join(f'<source src="assets/hero/{f}" type="{t}">' for f, t in srcs)
    return f'<video class="lt-loop" autoplay muted loop playsinline preload="metadata" poster="assets/latest/cover.webp" aria-hidden="true" tabindex="-1">{sources}</video>'


def card(v: dict, tiktok_id: str | None, fan: list = ()) -> str:
    """The hero card: the latest cover, big, with the two previous covers fanned out behind it (from the 'Latest Shorts' wall), the series as a
    badge, the title and two compact links (YouTube, TikTok)."""
    vid = v["id"]
    title = _clean_title(v["snippet"]["title"])
    series, rest = split_series(title)
    day = _day(v)
    yt_url = f"https://www.youtube.com/shorts/{vid}"
    tt_url = f"https://www.tiktok.com/@siliconverdict/video/{tiktok_id}" if tiktok_id else "https://www.tiktok.com/@siliconverdict"
    tiktok = '<span class="mono brand tt" aria-hidden="true"><i class="l1"></i><i class="l2"></i><i class="l3"></i></span>'  # the TikTok logo's three layers, coloured like the other icons (docs/site.css)
    badge = f'<span class="lt-series">{html.escape(series)}</span>' if series else '<span class="lt-series">New Short</span>'
    return f'''<div class="latest" data-vid="{vid}">
            <div class="lt-bar"><span class="lt-dot" aria-hidden="true"></span><b>Latest video</b> <em><time datetime="{v["snippet"]["publishedAt"][:10]}">{html.escape(day)}</time></em></div>
            <div class="lt-body">
              <div class="lt-stack">{''.join(f'<img class="lt-fan f{k}" src="assets/recent/{f}.webp" alt="" width="270" height="480" aria-hidden="true" loading="lazy" decoding="async">' for k, f in enumerate(fan[:2], 1))}<a class="lt-cover" href="{yt_url}" target="_blank" rel="noopener" aria-label="Watch {html.escape(title)} on YouTube"><img src="assets/latest/cover.webp" alt="Cover of {html.escape(title)}" width="404" height="720" loading="lazy" decoding="async">{loop_video()}<span class="lt-play">{_mono('ui-play')}</span></a></div>
              <div class="lt-info">
                {badge}
                <h3>{html.escape(rest)}</h3>
                <small>New on both channels</small>
                <div class="lt-links">
                  <a class="lt-ic" href="{yt_url}" target="_blank" rel="noopener" aria-label="Watch on YouTube">{_mono('m/youtube')}<span>YouTube</span></a>
                  <a class="lt-ic" href="{tt_url}" target="_blank" rel="noopener" aria-label="Watch on TikTok">{tiktok}<span>TikTok</span></a>
                </div>
              </div>
            </div>
          </div>'''


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--tiktok-id", default=None)
    ap.add_argument("--api", action="store_true", help="use the YouTube API instead of the public feed")
    args = ap.parse_args()
    feed = recent_from_feed()
    if not feed:
        sys.exit("the feed has no videos")
    v = latest_public() if args.api else feed[0]
    s = INDEX.read_text(encoding="utf-8")
    walled = update_wall(s, [x for x in feed if x["id"] != v["id"]][:RECENT_COUNT])
    if walled != s:
        INDEX.write_text(walled, encoding="utf-8")
        s = walled
        print("latest videos wall refreshed")
    pat = re.compile(r"(<!-- LATEST:start -->).*?(<!-- LATEST:end -->)", re.S)
    m = pat.search(s)
    if not m:
        sys.exit("LATEST markers not found in docs/index.html")
    same = f'<div class="latest" data-vid="{v["id"]}"' in m.group(0)
    tiktok_id = args.tiktok_id
    if same and not tiktok_id:  # keep a TikTok link pinned earlier with --tiktok-id
        pinned = re.search(r"tiktok\.com/@siliconverdict/video/(\d+)", m.group(0))
        tiktok_id = pinned.group(1) if pinned else None
    fan = [x["id"] for x in feed if x["id"] != v["id"]][:2]
    block = f"{m.group(1)}\n          {card(v, tiktok_id, fan)}\n          {m.group(2)}"
    if block == m.group(0):
        print("already up to date:", v["id"])
        return 0
    if not same:
        save_cover(v["id"])
    INDEX.write_text(s[:m.start()] + block + s[m.end():], encoding="utf-8")
    print(f"latest video: {v['snippet']['title'][:60]} ({v['id']})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
