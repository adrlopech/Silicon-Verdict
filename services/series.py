"""Named, numbered series for the Motion formats ("Fix It Now #7", "Decoded #12").

The content study (notes/content_style_study_2026-11.md) found that the biggest niche accounts run numbered series ("PC tip that can save you - Pt 73"): the title, the first frame and
the hashtag repeat, so a viewer who liked one video recognises the next. Each format has a series name and a one-word hashtag; the number is how many different topics of that format
the history already holds, plus one.
"""
import re
from typing import Any, Dict, Optional, Tuple

from services.history import get_db_connection, init_db

# format -> (series name shown in the title and on the first frame, one-word hashtag without the #)
SERIES: Dict[str, Tuple[str, str]] = {
    "fix": ("Fix It Now", "fixitnow"),
    "decode": ("Decoded", "decoded"),
    "whatif": ("What If", "whatif"),
    "versus": ("Spec Duel", "specduel"),
    "evolution": ("Evolution", "techevolution"),
    "myth": ("Myth or Fact", "mythorfact"),
    "tier": ("Tier List", "pctierlist"),
    "hardware": ("Silicon Files", "siliconfiles"),
    "simple": ("Everyday Tech", "everydaytech"),
    "top5": ("Top 5", "techtop5"),
    "eli5": ("Explained Simply", "explainedsimply"),
    "fails": ("Tech Fails", "techfails"),
    "numbers": ("By the Numbers", "bythenumbers"),
    "quiz": ("Tech Quiz", "techquiz"),
    "stop": ("Stop Doing This", "stopdoingthis"),
    "rumor": ("Rumor Mill", "rumormill"),
    "review": ("Worth It", "worthit"),
    "news": ("Tech Briefing", "techbriefing"),
    "priced": ("Priced In", "pricedin"),
}
MAX_TITLE = 100  # MotionProject.title limit
_HASHTAGS = re.compile(r"\s*#\w+")


def _numbers_in(titles, name: str) -> list:
    pat = re.compile(re.escape(name) + r" #(\d+)", re.I)
    return [int(m.group(1)) for t in titles for m in [pat.search(t or "")] if m]


def channel_titles() -> list:
    """Titles of every upload of the channel (public, scheduled or private), from the YouTube API; [] when it cannot be reached."""
    try:
        from services import yt_analytics as ya
        yt, _ = ya._services()
        ids, tok = [], None
        while True:
            r = yt.playlistItems().list(playlistId=ya.channel()["uploads"], part="snippet", maxResults=50, pageToken=tok).execute()
            ids += [i["snippet"]["title"] for i in r["items"]]
            tok = r.get("nextPageToken")
            if not tok:
                return ids
    except Exception:  # noqa: BLE001 - offline, no token: the history decides
        return []


_TITLES_CACHE: Optional[list] = None


def next_number(fmt: str, titles: Optional[list] = None) -> int:
    """The next number of the format's series: one more than the highest number already on the channel (so a render that was never published
    leaves no gap and a hand-written number is never repeated). Without the channel, the highest number in shorts_history, or the count of
    its different topics for histories older than the numbering."""
    global _TITLES_CACHE
    name = SERIES.get(fmt, ("", ""))[0]
    if titles is None:
        if _TITLES_CACHE is None:
            _TITLES_CACHE = channel_titles()
        titles = _TITLES_CACHE
    init_db()
    with get_db_connection() as conn:
        rows = conn.execute("SELECT title, topic FROM shorts_history WHERE category = ?", (f"MOTION GRAPHICS {fmt.upper()}",)).fetchall()
    nums = _numbers_in(list(titles) + [r[0] for r in rows], name) if name else []
    if nums:
        return max(nums) + 1
    return len({r[1] for r in rows}) + 1


def joined_hashtag(text: str) -> str:
    """'#' plus the text with every space and symbol removed: hashtags are always one joined word."""
    return "#" + re.sub(r"[^0-9A-Za-z]", "", text)


_OLD_LABEL = re.compile(r"^\s*(?P<name>[A-Za-z0-9 ?']+?) #\d+\s*:\s*")


def apply_series(project: Any, number: Optional[int] = None) -> Optional[str]:
    """Numbers the video in its format's series. The title leads with what people search and ends with the label
    ("What Does DDR5-6000 CL30 Mean? | Decoded #10"); hashtags never stay in the title, they go to the tags and the end of the description.
    The label also goes on the first scene's kicker (the cover frame), the series hashtag to the tags and a line to the description.
    A hand-written "Decoded #6: ..." title is renumbered. Returns the label, or None when the format has no series or it is already applied."""
    entry = SERIES.get(project.format or "")
    if not entry:
        return None
    name, tag = entry
    hashtags = [h.strip().lstrip("#") for h in _HASHTAGS.findall(project.title)]
    text = _HASHTAGS.sub("", project.title).strip()
    if f"Part of the {name} series." in (project.description or ""):
        return None  # already applied
    m = _OLD_LABEL.match(text)
    if m and m.group("name").strip().lower() == name.lower():
        text = text[m.end():].strip()
    elif text.lower().startswith(name.lower() + ":"):
        text = text[len(name) + 1:].strip()
    n = number if number is not None else next_number(project.format)
    label = f"{name} #{n}"
    room = MAX_TITLE - len(label) - 3
    if len(text) > room:
        text = text[: max(10, room - 1)].rstrip(" ,:;-") + "…"
    # a title that already starts with the series name ("Top 5 Free Ways ...") keeps it once: the number goes on the first frame only
    project.title = text if text.lower().startswith(name.lower()) else f"{text} | {label}"
    if project.scenes:
        project.scenes[0].kicker = label.lower()
    known = [t.lstrip("#").lower() for t in project.tags]
    for t in hashtags + [tag]:
        if t.lower() not in known:
            project.tags = list(project.tags) + [t]
            known.append(t.lower())
    topical = [h for h in hashtags if h.lower() != "siliconverdict"][:2]
    tags_line = " ".join(joined_hashtag(t) for t in dict.fromkeys(["siliconverdict", *topical, tag]))
    project.description = project.description.rstrip() + f" Part of the {name} series.\n\n{tags_line}"
    return label


def move_title_hashtags(project: Any) -> None:
    """For a video without a series: the hashtags leave the title for the tags and the end of the description."""
    hashtags = [h.strip().lstrip("#") for h in _HASHTAGS.findall(project.title)]
    if not hashtags:
        return
    project.title = _HASHTAGS.sub("", project.title).strip()
    known = [t.lstrip("#").lower() for t in project.tags]
    project.tags = list(project.tags) + [t for t in hashtags if t.lower() not in known]
    project.description = project.description.rstrip() + "\n\n" + " ".join(joined_hashtag(t) for t in dict.fromkeys(["siliconverdict", *[h for h in hashtags if h.lower() != "siliconverdict"][:3]]))


_STOP = set("""a an the of in on at to for and or vs versus is are was be your you my it its this that these those what why how when which who if
does do did actually really mean means meaning explained explain every ever all one two three four five rounds round ranked best worst
today today's price prices seconds second years year minute minutes than more less most can could would should will has have had no not
part series siliconverdict shorts still believe know need things ways""".split())


def _words(text: str) -> set:
    text = _HASHTAGS.sub("", text or "").lower().replace("wi-fi", "wifi")
    for name, _ in SERIES.values():  # the series label is not the topic
        text = re.sub(re.escape(name.lower()) + r"( #\d+)?:?", " ", text)
    return {w for w in re.findall(r"[a-z0-9][a-z0-9\-]*", text) if w not in _STOP and not w.isdigit() and len(w) > 1}


def duplicate_of(title_or_topic: str, titles: Optional[list] = None, threshold: float = 0.6) -> Optional[str]:
    """The channel title that covers the same topic, if any (word overlap of the meaningful words; model names like 7800x3d count fully)."""
    mine = _words(title_or_topic)
    if not mine:
        return None
    for t in titles if titles is not None else channel_titles():
        other = _words(t)
        if not other:
            continue
        overlap = len(mine & other) / len(mine | other)
        models = {w for w in mine & other if re.search(r"\d", w)}
        if overlap >= threshold or (models and overlap >= 0.4):
            return t
    return None
