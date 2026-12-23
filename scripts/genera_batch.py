#!/usr/bin/env python3
"""The `genera` command: 6 Motion videos picked from the channel's own numbers, rendered, and scheduled for the WHOLE WEEK:
2 videos a day on Tuesday, Thursday and Saturday, at the best 2 hours.

  python scripts/genera_batch.py --plan            # only show the plan (days, formats, hours, why) and stop
  python scripts/genera_batch.py                   # plan + render 6 + schedule them on YouTube + prepare the TikTok copies
  python scripts/genera_batch.py --date 2026-12-01 # start looking for posting days from another UTC date (default: tomorrow)

What it does
 1. Formats: scores every format with the YouTube Analytics numbers (stayed-to-watch % = engaged views / views first, then views in the first 3 days;
    a format needs 2+ published videos to count as proven; views-weighted, joined with shorts_history); formats with no data yet count as "unknown" and keep their FORMAT_WEIGHTS prior. The batch is 6 DIFFERENT formats:
    the 2 best proven ones, 1 exploration (the format with the fewest published videos) and weighted draws for the rest. No data at all = weighted draws.
 2. Days and hours (UTC): the next 3 posting days (Tue/Thu/Sat) from --date, 2 slots a day. data/batches/log.json remembers the slot of every scheduled video;
    once slots have 2+ videos with views, they are ranked by average views and the best 2 are used. Until then DAILY_SLOTS_UTC (US morning + EU evening).
    The 3 best formats take the best slot on each day, the other 3 the second slot.
 3. Renders each video with the normal Motion pipeline (export only), uploads it to YouTube as private + publishAt (scripts/upload_existing.py) and writes
    data/batches/latest.json: title, joined hashtags, TikTok caption, a <10 MB copy for the TikTok upload and the slot in UTC and in Madrid time.
 TikTok has no API here: the assistant finishes it in TikTok Studio (see .claude/commands/genera.md): upload the copy, caption + each hashtag picked from the dropdown,
 "Programación" at the slot (TikTok Studio shows GMT+0 Lisbon = UTC).
"""
import argparse
import json
import os
import random
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any, Callable, Dict, List, Optional

BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE_DIR))

DEFAULT_SLOTS_UTC = ["13:00", "16:00", "19:00", "22:00"]  # candidate hours: 8-9 am / noon / 3 pm / 6 pm New York; 2 pm / 5 pm / 8 pm / 11 pm Madrid
POST_WEEKDAYS = (1, 3, 5)  # Tuesday, Thursday, Saturday (Monday = 0)
VIDEOS_PER_DAY = 2
DAILY_SLOTS_UTC = ["13:00", "19:00"]  # used until the log has enough data to rank slots: 8-9 am New York / 2 pm Madrid, and 3 pm New York / 8 pm Madrid
WEEK_COUNT = len(POST_WEEKDAYS) * VIDEOS_PER_DAY
LOG = BASE_DIR / "data" / "batches" / "log.json"
LATEST = BASE_DIR / "data" / "batches" / "latest.json"
SMALL_DIR = BASE_DIR / "output" / "tiktok_small"
FORMAT_ALIASES = {"hardware deep dive": "hardware", "everyday curiosities": "classic"}


def format_stats() -> Dict[str, Dict[str, float]]:
    """format -> {videos, views, score} from YouTube Analytics; {} when analytics are unavailable."""
    try:
        from scripts.report_retention import build, early_groups, groups
        rep = build(90, 10 ** 9)  # no retention curves needed here
    except Exception as exc:  # token missing, offline...
        print(f"  (analytics unavailable: {exc}; using the format weights)")
        return {}
    out: Dict[str, Dict[str, float]] = {}
    for g in groups([r for r in rep["videos"]], "format"):
        name = FORMAT_ALIASES.get(g["name"], g["name"])
        score = 0.6 * min(g["avg"], 100.0) + 0.4 * g["engaged"]  # replayed loops pass 100 %: capped so one loop does not win
        prev = out.setdefault(name, {"videos": 0, "views": 0, "score": 0.0})
        tot = prev["views"] + g["views"]
        prev["score"] = (prev["score"] * prev["views"] + score * g["views"]) / tot if tot else score
        prev["engaged"] = (prev.get("engaged", 0.0) * prev["views"] + g["engaged"] * g["views"]) / tot if tot else g["engaged"]  # % of viewers who stayed instead of swiping away
        prev["videos"] += g["videos"]
        prev["views"] = tot
    for g in early_groups(rep["videos"], "format"):  # the fair comparison: views in each video's first 3 days, whatever its age
        name = FORMAT_ALIASES.get(g["name"], g["name"])
        prev = out.setdefault(name, {"videos": 0, "views": 0, "score": 0.0})
        n0, e0 = prev.get("early_videos", 0), prev.get("early_per_video", 0.0)
        prev["early_videos"] = n0 + g["videos"]
        prev["early_per_video"] = (e0 * n0 + g["early_per_video"] * g["videos"]) / prev["early_videos"]
    return out


PROVEN_MIN_VIDEOS = 2  # one video is not evidence: the same idea can get 300 K views on one channel and 2 K on another


def pick_formats(stats: Dict[str, Dict[str, float]], rng: random.Random, n: int = 4, avoid: Optional[List[str]] = None) -> List[Dict[str, Any]]:
    from services.motion_generator import FORMAT_WEIGHTS, FORMATS
    pool = [f for f in FORMATS if f not in ("easter",) and f in FORMAT_WEIGHTS and f not in (avoid or [])]
    chosen: List[Dict[str, Any]] = []

    def add(fmt: str, why: str) -> None:
        if fmt not in [c["format"] for c in chosen]:
            chosen.append({"format": fmt, "why": why})

    # the one number that decides a Short's reach is how many viewers STAYED instead of swiping away (engaged views / views); raw views of a new channel are noise,
    # so a format needs PROVEN_MIN_VIDEOS videos before it counts as proven, and proven formats are ranked by stayed-to-watch first, early views second
    proven = sorted([f for f in pool if stats.get(f, {}).get("videos", 0) >= PROVEN_MIN_VIDEOS and stats[f]["views"] >= 100],
                    key=lambda f: (-stats[f].get("engaged", 0.0), -stats[f].get("early_per_video", 0.0), -stats[f]["score"]))
    for f in proven[:2]:
        early = f", {stats[f]['early_per_video']:.0f} views per video in 3 days (n={stats[f]['early_videos']})" if stats[f].get("early_videos") else ""
        add(f, f"proven: {stats[f].get('engaged', 0.0):.0f} % stayed to watch over {stats[f]['videos']} video(s), {stats[f]['views']:.0f} views{early}")
    explore = sorted(pool, key=lambda f: (stats.get(f, {}).get("videos", 0), -FORMAT_WEIGHTS.get(f, 1)))
    for f in explore:
        if len(chosen) >= 3:
            break
        add(f, f"exploration: only {stats.get(f, {}).get('videos', 0):.0f} published")
    rest = [f for f in pool if f not in [c["format"] for c in chosen]]
    while len(chosen) < n and rest:
        f = rng.choices(rest, weights=[FORMAT_WEIGHTS.get(x, 1) for x in rest])[0]
        add(f, "weighted draw")
        rest.remove(f)
    return chosen[:n]


EVERY_MAX_AGE_DAYS = 3  # an "Every X at today's price" video needs prices collected within this many days (guide/prices.md)


def every_pick(picks: List[Dict[str, Any]], today: Optional[date] = None) -> tuple:
    """One slot of the batch goes to a product-intent "Every X at today's price" video (what search traffic looks for) when fresh prices exist.
    Builds the script of the family used longest ago from data/products + data/prices and returns (pick, note); (None, reason) when it cannot.
    The pick replaces a `tier` pick if there is one, else the last pick."""
    from scripts.build_every_script import build, validate
    from services.prices import age_days, families, latest_prices_file, load_prices
    path = latest_prices_file()
    if path is None:
        return None, "no price file in data/prices/"
    prices = load_prices(path)
    age = age_days(prices, today)
    if age > EVERY_MAX_AGE_DAYS:
        return None, f"the newest prices are {age} days old (limit {EVERY_MAX_AGE_DAYS}): collect new ones, guide/prices.md"
    last: Dict[str, str] = {}
    for e in (json.loads(LOG.read_text()) if LOG.is_file() else []):
        if e.get("family"):
            last[e["family"]] = max(last.get(e["family"], ""), e.get("date", ""))
    for fam in sorted(families(), key=lambda f: last.get(f, "")):  # the family not shown for longest first
        try:
            data = build(fam, prices)
        except ValueError:
            continue
        if validate(data):
            continue
        out = BASE_DIR / "data" / "scripts" / f"every_{fam}.json"
        out.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
        return {"format": "tier", "script": f"data/scripts/{out.name}", "family": fam, "why": f"Every {data['screen_title'].replace(' Tier List', '')} at today's price (prices of {prices['date']})"}, ""
    return None, "no product family could be built from the newest prices"


def ranked_slots() -> List[str]:
    """Default slots, re-ordered by the average views of past videos in each slot once there are 2+ samples per slot."""
    if not LOG.is_file():
        return DEFAULT_SLOTS_UTC
    try:
        from services import yt_analytics as ya
        views = {v["video_id"]: v["views"] for v in ya.videos()}
    except Exception:
        return DEFAULT_SLOTS_UTC
    per: Dict[str, List[int]] = {}
    for e in json.loads(LOG.read_text()):
        if e.get("video_id") in views:
            per.setdefault(e["slot"], []).append(views[e["video_id"]])
    known = {s: sum(v) / len(v) for s, v in per.items() if len(v) >= 2}
    if len(known) < 2:
        return DEFAULT_SLOTS_UTC
    return sorted(set(DEFAULT_SLOTS_UTC) | set(known), key=lambda s: -known.get(s, 0))[:4]


def posting_days(start: date) -> List[date]:
    """The first 3 posting days (Tue/Thu/Sat) on or after `start`: one week of the schedule."""
    out: List[date] = []
    d = start
    while len(out) < len(POST_WEEKDAYS):
        if d.weekday() in POST_WEEKDAYS:
            out.append(d)
        d += timedelta(days=1)
    return out


def week_slots() -> List[str]:
    """The 2 hours of each posting day: the best-ranked ones once the log can rank them, else DAILY_SLOTS_UTC."""
    ranked = ranked_slots()
    return list(DAILY_SLOTS_UTC) if ranked == DEFAULT_SLOTS_UTC else ranked[:VIDEOS_PER_DAY]


def assign_days(n: int, days: List[date], slots: List[str]) -> List[tuple]:
    """(day, slot) for each of n picks, best pick first: the first len(days) picks take the best slot, one per day, the next ones the second slot."""
    return [(days[i % len(days)], slots[(i // len(days)) % len(slots)]) for i in range(n)]


def small_copy(src: str, dst: Path) -> Path:
    """<10 MB copy for the TikTok upload tool (it caps one call at 10 MB)."""
    from services.voice import get_ffmpeg_bin
    dst.parent.mkdir(parents=True, exist_ok=True)
    ffmpeg = get_ffmpeg_bin()
    p = subprocess.run([ffmpeg, "-hide_banner", "-i", src], capture_output=True, text=True)
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", p.stderr)
    secs = int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3]) if m else 75.0
    kbps = int(8.0 * 8192 / secs) - 96  # 8 MB target
    subprocess.run([ffmpeg, "-loglevel", "error", "-y", "-i", src, "-c:v", "libx264", "-preset", "veryfast", "-b:v", f"{kbps}k", "-maxrate", f"{kbps + 100}k", "-bufsize", f"{2 * kbps}k", "-c:a", "aac", "-b:a", "96k", str(dst)], check=True)
    return dst


def tiktok_caption(title: str, tags_list: Any = None) -> Dict[str, Any]:
    """The TikTok caption (a series number written without '#') and up to four joined-word hashtags: from the title for old titles, else from
    the video's tags (#siliconverdict first, then the topic tags, then the series tag)."""
    tags = re.findall(r"#([A-Za-z0-9]+)", re.sub(r"#\d+", "", title))
    if not tags and tags_list:
        tags = list(dict.fromkeys(["siliconverdict"] + [re.sub(r"[^0-9A-Za-z]", "", str(t)).lower() for t in tags_list if str(t).strip()]))[:4]
    text = re.sub(r"#(\d+)", r"\1", title)  # "#1" would turn into a hashtag in the TikTok box: write "1"
    text = re.sub(r"\s*#\w+", "", text).strip()
    return {"caption": text, "hashtags": ["#" + t for t in tags]}


def load_script(p: Dict[str, Any]) -> tuple:
    """(project, source text, problems) of a plan entry that brings its own hand-written script."""
    from services.motion_generator import MotionProject, make_validator
    script = MotionProject.model_validate_json((BASE_DIR / p["script"]).read_text(encoding="utf-8"))
    facts = (BASE_DIR / p["source"]).read_text(encoding="utf-8") if p.get("source") else None
    return script, facts, make_validator(facts=facts, fmt=None if p["format"] == "classic" else p["format"], retention=True)(script)


def is_own_script(p: Dict[str, Any]) -> bool:
    """A script written by hand. The "Every X" ones are built from data/products and data/prices, which carry their own origin."""
    return bool(p.get("script")) and not Path(p["script"]).name.startswith("every_")


def source_errors(plan: List[Dict[str, Any]]) -> tuple:
    """(errors, notes) about the origin of the figures of the hand-written scripts: a figure without one, a quote its page does not have; notes are what only a person can settle."""
    from services import script_sources
    errors, notes = [], []
    for p in plan:
        if not is_own_script(p):
            continue
        try:
            project = load_script(p)[0]
        except (OSError, ValueError):  # reported by script_errors
            continue
        missing = script_sources.problems(project)
        wrong, unread = ([], []) if missing else script_sources.check_online(project)
        errors += [f"{p['script']}: {x}" for x in missing + wrong]
        notes += [f"{p['script']}: {x}" for x in unread + script_sources.own_figures(project)]
    return errors, notes


def repeated_topics(plan: List[Dict[str, Any]], titles: List[str]) -> List[str]:
    """Videos of the plan about something the channel, or an earlier video of the same plan, already covers. "allow_repeat": true in the plan entry lets one through (a video made again)."""
    from services.series import duplicate_of
    out, seen = [], list(titles)
    for p in plan:
        subject = p.get("topic")
        if p.get("script"):
            try:
                subject = json.loads((BASE_DIR / p["script"]).read_text(encoding="utf-8"))["title"]
            except (OSError, ValueError, KeyError):
                continue
        if not subject:
            continue
        dup = None if p.get("allow_repeat") else duplicate_of(subject, seen)
        if dup:
            out.append(f"{subject}  ==  {dup}")
        seen.append(subject)
    return out


def script_errors(plan: List[Dict[str, Any]]) -> List[str]:
    """What is wrong with the hand-written scripts of a plan, all at once and before any voice credit is spent."""
    out = []
    for p in plan:
        if p.get("script"):
            try:
                out += [f"{p['script']}: {x}" for x in load_script(p)[2]]
            except (OSError, ValueError) as exc:
                out.append(f"{p['script']}: {str(exc)[:200]}")
    return out


def prepare(p: Dict[str, Any]) -> Any:
    """First half of a video of the plan (script, footage, narration): a chosen subject with its own source text, a hand-written script or a data-picked format."""
    from services.motion_pipeline import prepare_motion_video
    if p.get("script"):  # a hand-written MotionProject (JSON), checked by the same validator as generated ones
        script, facts, problems = load_script(p)
        if problems:
            raise ValueError(f"the script {p['script']} does not pass the validator: {problems}")
        from services.script_preview import previewed
        script.look = script.look or (previewed(BASE_DIR / p["script"]) or {}).get("look")  # the look that was seen on the contact sheet
        return prepare_motion_video(topic=script.topic, kind="curiosity", fmt="auto" if p["format"] == "classic" else p["format"], source_text=facts, script=script)
    if p.get("topic"):
        source = (BASE_DIR / p["source"]).read_text(encoding="utf-8") if p.get("source") else None
        return prepare_motion_video(topic=p["topic"], kind="curiosity", fmt="auto" if p["format"] == "classic" else p["format"], source_text=source)
    return prepare_motion_video(fmt=p["format"])


FALLBACK_ORDER = ["versus", "myth", "whatif", "evolution", "decode", "tier", "hardware", "fix", "simple"]  # proven formats first; the ones the channel's numbers like best


def choose_fallback(plan: List[Dict[str, Any]], failed: str, stock: Dict[str, int]) -> List[str]:
    """Formats that can take over a slot whose script could not be made: the banked ones (stock > 0) that are not already in the plan, best first."""
    taken = {p["format"] for p in plan} - {failed}
    return [f for f in FALLBACK_ORDER if stock.get(f, 0) > 0 and f not in taken and f != failed]


def prepare_with_fallback(p: Dict[str, Any], plan: List[Dict[str, Any]]) -> Any:
    """`prepare`, and if the script cannot be made (every LLM saturated, validators rejecting everything) the slot is filled with a banked script of another format
    instead of being lost. The plan item is updated so the manifest and the hour log show the format that was really made."""
    from services.motion_pipeline import prepare_motion_video
    from services.story_bank import ready_by_format
    try:
        return prepare(p)
    except Exception as exc:
        if p.get("script"):  # a hand-written script does not depend on any model: its problem is its own
            raise
        original = p["format"]
        print(f"  {original}: script not possible ({str(exc)[:160]}). Looking for a banked script to fill the slot...")
        for fmt in choose_fallback(plan, original, ready_by_format("motion")):
            try:
                prep = prepare_motion_video(fmt=fmt, bank_only=True)
            except Exception as bank_exc:  # the bank was emptied meanwhile, or the script failed in voice / footage
                print(f"  banked {fmt} failed: {str(bank_exc)[:120]}")
                continue
            p["format"], p["why"] = fmt, f"fallback for {original} (no script available): banked {fmt}"
            print(f"  slot filled with a banked {fmt} script")
            return prep
        raise


def can_prefetch(p: Dict[str, Any]) -> bool:
    """The next video can be prepared while this one renders unless it may pick game footage (the footage ledger is only updated when a video is finished)."""
    from services.motion_generator import FORMATS
    return p["format"] in FORMATS and p["format"] != "easter"


def run_plan(plan: List[Dict[str, Any]], prepare_fn: Callable, finish_fn: Callable, publish_fn: Callable, public_first: bool = False, can_prefetch_fn: Callable = can_prefetch) -> None:
    """Produces the videos of the plan and publishes them in order. The stages overlap: while video N renders and gets its sound (finish_fn; the pipeline lets one video render at a time, so the next
    one starts rendering while this one is being mixed), the next two are prepared (script, footage, voice: prepare_fn) and the finished ones are uploaded (publish_fn).
    A video waits for every earlier one of its own format, because it reads the series number and the topic that one leaves in the history. A video that fails in any stage is reported and
    skipped; the others carry on."""
    with ThreadPoolExecutor(max_workers=2) as preparer, ThreadPoolExecutor(max_workers=2) as finisher, ThreadPoolExecutor(max_workers=1) as uploader:
        prepared: Dict[int, Any] = {}
        finished: Dict[int, Any] = {}

        def failed(p: Dict[str, Any], exc: BaseException) -> None:
            print(f"  FAILED ({p['format']}, nothing uploaded for this slot): {str(exc)[:300]}")

        def blocks(k: int, j: int) -> bool:
            """Video k is not finished and video j must wait for it."""
            over = k in finished and finished[k].done() or k in prepared and prepared[k].done() and prepared[k].exception() is not None
            return not over and (not can_prefetch_fn(plan[j]) or plan[k]["format"] == plan[j]["format"])

        def deliver(p: Dict[str, Any], job: Any, now: bool) -> None:
            try:
                res = job.result()
            except Exception as exc:  # one failed render must not lose the others
                failed(p, exc)
                return
            publish_fn(p, res, now)

        uploads = []
        for i, p in enumerate(plan):
            for k in range(max(0, i - 2) if can_prefetch_fn(p) else 0, i):  # at most two videos between the script and the upload, so nothing piles up
                if k in finished and (k == i - 2 or blocks(k, i)):
                    finished[k].exception()  # waits; the failure itself is reported by deliver
            for j in range(i, min(i + 3, len(plan))):
                if j not in prepared:
                    if any(blocks(k, j) for k in range(j)):
                        break
                    prepared[j] = preparer.submit(prepare_fn, plan[j])
            try:
                prep = prepared[i].result()
            except Exception as exc:
                failed(p, exc)
                continue
            print(f"\n== {p['format']} ==")
            finished[i] = finisher.submit(finish_fn, prep)
            uploads.append(uploader.submit(deliver, p, finished[i], public_first and i == 0))
        for u in uploads:
            u.result()


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--plan", action="store_true", help="show the plan and stop")
    ap.add_argument("--preview", action="store_true", help="also draw a contact sheet (cover and every scene) of each script in output/preview/, without voice; a script is only produced once its sheet exists")
    ap.add_argument("--date", help="UTC date to start from: the schedule uses the first 3 Tue/Thu/Sat on or after it (default: tomorrow)")
    ap.add_argument("--seed", type=int, default=None)
    ap.add_argument("--public-first", action="store_true", help="the first video of the plan (its slot already passed) is uploaded PUBLIC right away instead of scheduled")
    ap.add_argument("--avoid", default="", help="comma-separated formats to leave out (e.g. the ones of the previous day)")
    ap.add_argument("--count", type=int, default=WEEK_COUNT, choices=range(1, WEEK_COUNT + 1), metavar=f"1-{WEEK_COUNT}", help=f"how many videos to make (default {WEEK_COUNT}, the whole week); fewer fill the days in order, best slot first")
    ap.add_argument("--no-every", action="store_true", help="do not give one slot to an 'Every X at today's price' video (they need prices collected in the last 3 days)")
    ap.add_argument("--out", default=None, help="where to write the batch manifest (default data/batches/latest.json)")
    ap.add_argument("--topics", default=None, help="JSON file with the videos to make instead of the data-picked formats: [{format, topic, source (path to a text file), why, date (YYYY-MM-DD), slot (HH:MM)}]; "
                                                  "format 'classic' = the classic explainer. Days and slots are assigned in file order unless an entry pins `date` and/or `slot`")
    args = ap.parse_args()

    day = datetime.strptime(args.date, "%Y-%m-%d").date() if args.date else (datetime.now(timezone.utc) + timedelta(days=1)).date()
    print("Reading the channel's numbers...")
    if args.topics:
        picks = json.loads(Path(args.topics).read_text(encoding="utf-8"))
    else:
        stats = format_stats()
        picks = pick_formats(stats, random.Random(args.seed), n=args.count, avoid=[x for x in args.avoid.split(",") if x])
        if not args.no_every and args.count >= 2:  # a single video is the best format, not a price list
            every, note = every_pick(picks)
            if every:
                at = next((i for i, x in enumerate(picks) if x["format"] == "tier"), len(picks) - 1)
                picks[at] = every
            else:
                print(f"  (no 'Every X' video: {note})")
    days = posting_days(day)
    plan = []
    for pick, (d, slot) in zip(picks, assign_days(len(picks), days, week_slots())):  # the best formats take the best slots (a topics file may pin "date" and "slot": "HH:MM")
        d = datetime.strptime(pick["date"], "%Y-%m-%d").date() if pick.get("date") else d
        slot = pick.get("slot", slot)
        when = datetime.strptime(f"{d} {slot}", "%Y-%m-%d %H:%M").replace(tzinfo=timezone.utc)
        plan.append({**pick, "date": str(d), "slot": slot, "publish_at": when.strftime("%Y-%m-%dT%H:%M:00Z"), "madrid": (when + timedelta(hours=1)).strftime("%H:%M")})
    plan.sort(key=lambda p: p["publish_at"])
    print(f"\nPlan for {plan[0]['date']} to {plan[-1]['date']} (UTC; Madrid = UTC+1):" if plan else "\nEmpty plan")
    for p in plan:
        print(f"  {p['date']} {datetime.strptime(p['date'], '%Y-%m-%d'):%a} {p['slot']} UTC / {p['madrid']} Madrid  {p['format']:<10} {p.get('why', '')}")
    try:
        from services.prices import moves
        big = moves(8.0)
        if big:
            print(f"\nPrice moves of 8% or more since the previous price file: {len(big)} (scripts/price_drops.py) - a good day for an 'Every X' video.")
    except Exception:  # noqa: BLE001 - informative only
        pass
    from services.series import channel_titles
    pinned = any(p.get("topic") or p.get("script") for p in plan)
    titles = channel_titles() if pinned else []
    if pinned and not titles:
        print("  (the titles of the channel could not be read: repeated topics are not checked now)")
    repeated = repeated_topics(plan, titles)
    if repeated:  # caught before anything is narrated
        print("\nTopics already covered, change them first:", *repeated, sep="\n  ! ")
        return 1
    wrong = script_errors(plan)
    if wrong:
        print("\nScripts to fix first:", *wrong, sep="\n  ! ")
        return 1
    unsourced, notes = source_errors(plan)
    if notes:
        print("\nFigures to check by hand (no page, or one that cannot be read):", *notes, sep="\n  - ")
    if unsourced:
        print("\nFigures without a good origin:", *unsourced, sep="\n  ! ")
        return 1
    from services import script_preview
    own = [BASE_DIR / p["script"] for p in plan if p.get("script")]
    if args.preview and own:
        print("\nContact sheets (look at every one: cut words, objects over the text, wrong figures):")
        for sheet in script_preview.make([s for s in own if not script_preview.previewed(s)] or own):
            print(f"  {sheet}")
    if args.plan:
        return 0
    unseen = [s.name for s in own if not script_preview.previewed(s)]
    if unseen:
        print("\nNot produced: no contact sheet of the current text of", ", ".join(unseen), "\nRun it with --plan --preview and look at the sheets first.")
        return 1

    from scripts.health_check import FAIL, run as health
    from services.notify import notify
    blockers = [f"{n}: {d}" for st, n, d in health() if st == FAIL]
    if blockers:  # a batch that cannot finish (dead token, no voice credits) is better stopped now than 15 minutes in
        print("Health check failed:", *blockers, sep="\n  - ")
        notify("Silicon Verdict: batch not started", "; ".join(blockers)[:200])
        return 1
    from services.motion_pipeline import finish_motion_video
    done: List[Dict[str, Any]] = []
    out = Path(args.out) if args.out else LATEST
    out.parent.mkdir(parents=True, exist_ok=True)
    LOG.parent.mkdir(parents=True, exist_ok=True)

    def publish(p: Dict[str, Any], res: Dict[str, Any], now: bool) -> None:
        """Uploads one finished video to YouTube, makes its TikTok copy and saves the manifest. Runs in a worker thread while the next video renders."""
        video = res["youtube_video"]
        from services.series import channel_titles, duplicate_of
        dup = None if p.get("allow_repeat") else duplicate_of(res["title"], channel_titles())
        if dup:  # the same topic is already on the channel: never published twice (the slot is left for a retry)
            print(f"  SKIPPED, same topic as a published video: {res['title']}  ==  {dup}")
            return
        flags = ["--privacy", "public"] if now else ["--publish-at", p["publish_at"]]  # a slot that already passed: public now, no publishAt
        shrink = ThreadPoolExecutor(max_workers=1)  # the light TikTok copy is encoded while YouTube receives the full one
        copying = shrink.submit(small_copy, res["tiktok_video"], SMALL_DIR / f"{Path(video).parent.name[:40].replace(' ', '_')}.mp4")
        up = subprocess.run([sys.executable, str(BASE_DIR / "scripts" / "upload_existing.py"), video, *flags], cwd=BASE_DIR, capture_output=True, text=True, env={**os.environ, "PYTHONPATH": str(BASE_DIR)})
        m = re.search(r"youtu\.be/([\w-]+)", up.stdout)
        if not m:
            print("  YouTube upload failed:", (up.stdout + up.stderr)[-300:])
        small = copying.result()
        shrink.shutdown()
        entry = {**p, **({"public_now": True} if now else {}), "title": res["title"], **tiktok_caption(res["title"], res.get("tags")), "video": video, "tiktok_copy": str(small), "cover": res.get("tiktok_cover") or None, "cover_style": res.get("cover_style"), "video_id": m[1] if m else None}
        done.append(entry)
        print(f"  {res['title']}\n  YouTube: {m[0] if m else 'FAILED'}  | TikTok copy: {small}")
        out.write_text(json.dumps(done, ensure_ascii=False, indent=1))  # saved after every video
        if entry["video_id"]:
            log = json.loads(LOG.read_text()) if LOG.is_file() else []
            LOG.write_text(json.dumps(log + [{"video_id": entry["video_id"], "slot": entry["slot"], "format": entry["format"], "cover_style": entry.get("cover_style"), "date": entry["date"], **({"family": entry["family"]} if entry.get("family") else {})}], indent=1))

    run_plan(plan, lambda item: prepare_with_fallback(item, plan), lambda prep: finish_motion_video(prep, export_only=True), publish, args.public_first)
    failed = len(plan) - len(done)
    notify("Silicon Verdict: batch " + ("finished" if not failed else "finished with gaps"), f"{len(done)} of {len(plan)} videos scheduled on YouTube for the week of {days[0]}" + (" - rerun the failed ones" if failed else " - TikTok is next"))
    print(f"\nYouTube is scheduled ({len(done)} of {len(plan)}{'; rerun the failed ones with --topics and a pinned slot' if failed else ''}). TikTok: finish in TikTok Studio from {out} (caption, hashtags picked from the dropdown, Programación at each slot).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
