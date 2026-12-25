#!/usr/bin/env python3
"""The video library of the portal, built from data/library.json:
  docs/library.html        every Short with a search box and topic filters, and the list of sources behind the figures
  docs/v/<slug>.html       one page per Short: the answer in writing, its sources, the narration and related Shorts
  docs/library-index.json  the titles, for the "Ask for a Short" box of the home page
  docs/fix.html            the "What's wrong with your PC?" panels (between the FIX markers); the counter and the link to the newest Short of the home page
and the covers in docs/assets/covers/ (local copies: the portal loads nothing from a third party).

  python scripts/build_library.py                                  # reads the channel's public feed, marks what is already public and rebuilds the pages (GitHub Actions runs this)
  python scripts/build_library.py --offline                        # rebuilds without the network
  python scripts/build_library.py --add data/batches/latest.json   # adds the Shorts of a genera batch: title, narration and the `source` of every scene; `answer` and `topics` are then written by hand
  python scripts/build_library.py --check                          # entries without an answer, unknown topics, broken references
  python scripts/build_library.py --check-sources                  # opens every source and looks for its quote

A Short gets its page when it is public AND has an answer; scheduled ones wait in the JSON. `skip` lists the videos left out on purpose, with the reason."""
import argparse
import html
import json
import re
import sys
from datetime import date
from pathlib import Path
from urllib.parse import unquote, urlparse

BASE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE))

from scripts.site_assets import finish  # noqa: E402
from scripts.site_nav import LINKS, menu  # noqa: E402
from scripts.update_latest_video import _clean_title, recent_from_feed, save_cover, split_series  # noqa: E402

DATA = BASE / "data" / "library.json"
DOCS = BASE / "docs"
COVERS = DOCS / "assets" / "covers"
SITE = "https://adrlopech.github.io/Silicon-Verdict/"
TOPICS = {"fixes": "Fixes", "gpu": "Graphics cards", "cpu": "Processors", "ram": "Memory", "storage": "Storage", "screens": "Screens", "build": "Buying and building", "decode": "Names decoded", "games": "Games",
          "internet": "Internet and Wi-Fi", "phones": "Phones", "cooling": "Heat and noise", "peripherals": "Peripherals", "history": "Tech history", "prices": "Prices"}
WORDS = [("fixes", r"\bfix|slow|stutter|wrong|mistake|crash"), ("gpu", r"\bgpu|graphics|rtx|radeon|geforce"), ("cpu", r"\bcpu|processor|ryzen|core (i\d|ultra)"), ("ram", r"\bram\b|ddr|memory"),
         ("storage", r"\bssd|hard drive|storage|nvme"), ("screens", r"monitor|screen|\bhz\b|1440p|hdmi"), ("internet", r"wi-?fi|internet|router|ping|\bdns"), ("phones", r"phone|battery|charg"),
         ("decode", r"\bmean\b"), ("history", r"\byears of\b|history|crashed"), ("prices", r"price"), ("games", r"\bfps\b|\bgam|gta|ps5|xbox"), ("cooling", r"heat|hot|fans?\b|clean")]
e = html.escape


def load() -> dict:
    return json.loads(DATA.read_text(encoding="utf-8"))


def save(lib: dict) -> None:
    lib["videos"].sort(key=lambda v: (v["date"], v["id"]), reverse=True)
    DATA.write_text(json.dumps(lib, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


def slugify(title: str) -> str:
    return "-".join(re.sub(r"[^a-z0-9]+", " ", title.lower().replace("'", "").replace("’", "")).split()[:9])


def new_entry(lib: dict, vid: str, title: str, day: str, public: bool) -> dict:
    series, rest = split_series(_clean_title(title))
    slug, taken = slugify(rest), {v["slug"] for v in lib["videos"]}
    while slug in taken:
        slug += "-2"
    entry = {"id": vid, "slug": slug, "title": rest, "series": series, "date": day, "public": public, "topics": [t for t, pat in WORDS if re.search(pat, rest, re.I)][:3], "answer": "", "sources": [], "said": []}
    lib["videos"].append(entry)
    return entry


def scene_sources(scenes: list) -> list:
    """The web pages behind the figures of a hand-written script: what the narrator says and where it comes from ("own:" reasons are not pages)."""
    out = []
    for s in scenes:
        urls = re.findall(r"https?://\S+", s.get("source") or "")
        quotes = [q.strip() for q in (s.get("evidence") or "").split("|") if q.strip()]
        for i, u in enumerate(urls):
            out.append({"claim": s["narration"].strip(), "url": u, "quote": quotes[i] if len(quotes) == len(urls) else ""})  # the pairing is unknown when the counts differ
    return out


def add_batch(lib: dict, manifest: Path) -> list:
    known = {v["id"]: v for v in lib["videos"]}
    added = []
    for item in json.loads(manifest.read_text(encoding="utf-8")):
        vid = item.get("video_id")
        if not vid or vid in lib["skip"]:
            continue
        v = known.get(vid)
        if v is None:
            v = new_entry(lib, vid, item["title"], item["date"], False)
            added.append(v)
        script = BASE / (item.get("script") or "")
        if script.is_file():  # an entry the feed created first gets its narration and sources here too
            scenes = json.loads(script.read_text(encoding="utf-8"))["scenes"]
            v["said"] = v["said"] or [s["narration"] for s in scenes if s.get("narration")]
            v["sources"] = v["sources"] or scene_sources(scenes)
    return added


def follow_feed(lib: dict, feed: list) -> None:
    known = {v["id"]: v for v in lib["videos"]}
    for f in feed:
        if f["id"] in lib["skip"]:
            continue
        day = f["snippet"]["publishedAt"][:10]
        if f["id"] in known:
            known[f["id"]]["public"] = True
        else:
            new_entry(lib, f["id"], f["snippet"]["title"], day, True)


def check(lib: dict) -> list:
    bad, ids = [], {v["id"] for v in lib["videos"]}
    for v in lib["videos"]:
        if not v["answer"].strip():
            bad.append(f"{v['id']} ({v['title']}): write its `answer`")
        if not v["topics"] or set(v["topics"]) - set(TOPICS):
            bad.append(f"{v['id']} ({v['title']}): topics must be some of {', '.join(TOPICS)}")
    slugs = [v["slug"] for v in lib["videos"]]
    bad += [f"slug used twice: {s}" for s in sorted({s for s in slugs if slugs.count(s) > 1})]
    for s in lib["symptoms"]:
        bad += [f"symptom {s['id']}: unknown video {i}" for i in s["videos"] if i not in ids]
        if not (DOCS / "assets" / "objects" / f"{s['object']}.svg").is_file():
            bad.append(f"symptom {s['id']}: missing drawing {s['object']}")
    return bad


def check_sources(lib: dict) -> tuple:
    from concurrent.futures import ThreadPoolExecutor

    from services.motion_generator import _norm
    from services.script_sources import page_text
    urls = sorted({s["url"] for v in lib["videos"] for s in v["sources"]})
    with ThreadPoolExecutor(8) as pool:
        pages = dict(zip(urls, pool.map(page_text, urls)))
    bad, unread = [], []
    for v in lib["videos"]:
        for s in v["sources"]:
            if not pages[s["url"]]:
                unread.append(f"{v['id']}: could not read {s['url']}")
            elif s["quote"] and _norm(s["quote"]) not in _norm(pages[s["url"]]):
                bad.append(f"{v['id']}: \"{s['quote']}\" is not in {s['url']}")
    return bad, unread


# ---- the pages ----

def day(d: str) -> str:
    return date.fromisoformat(d).strftime("%d %b %Y").lstrip("0")


def site_name(url: str) -> str:
    u = urlparse(url)
    host = re.sub(r"^www\.", "", u.netloc)
    known = {"en.wikipedia.org": "Wikipedia", "support.apple.com": "Apple Support", "support.microsoft.com": "Microsoft Support", "learn.microsoft.com": "Microsoft Learn", "pcgamingwiki.com": "PCGamingWiki",
             "crowdstrike.com": "CrowdStrike", "intel.com": "Intel", "amd.com": "AMD", "nvidia.com": "NVIDIA"}
    name = known.get(host, host)
    return f"{name}: {unquote(u.path.rsplit('/', 1)[-1]).replace('_', ' ')}" if name == "Wikipedia" else name


def icon(name: str, root: str) -> str:
    return f'<span class="mono" style="--i:url({root}assets/icons/{name}.svg)" aria-hidden="true"></span>'


def page(title: str, desc: str, path: str, root: str, body: str, scripts: str, extra: str = "", image: str = "og-image.png?v=3") -> str:
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{e(title)}</title>
  <meta name="description" content="{e(desc)}">
  <meta name="theme-color" content="#0A2FB0">
  <meta property="og:title" content="{e(title)}">
  <meta property="og:description" content="{e(desc)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="{SITE}{path}">
  <meta property="og:image" content="{SITE}{image}">
  <link rel="canonical" href="{SITE}{path}">
  <link rel="icon" href="{root}favicon.svg" type="image/svg+xml">
  <link rel="icon" href="{root}favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="{root}apple-touch-icon.png">
  <link rel="preload" href="{root}assets/fonts/anton.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="{root}base.css">
  <link rel="stylesheet" href="{root}library.css?v=2">{extra}
</head>
<body>
  <a class="skip" href="#main">Skip to the content</a>
  <header class="pill-wrap">
    <nav class="navpill" aria-label="Main">
      <a href="{root}index.html" class="brand"><img src="{root}logo.svg" alt="" width="40" height="40"><span>Silicon<b>Verdict</b></span></a>
      {menu(path, root)}
      <a class="cta-pill" href="https://www.youtube.com/@SiliconVerdictHQ/shorts" target="_blank" rel="noopener">Watch</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open the menu"><span></span><span></span></button>
    </nav>
  </header>
  <main id="main">
{body}
  </main>
  <footer>
    <div class="wrap">
      <p>&copy; 2026 Silicon Verdict. All rights reserved.</p>
      <ul>
        <li><a href="{root}library.html">Library</a></li>
        <li><a href="{root}how-it-works.html">Under the hood</a></li>
        <li><a href="{root}terms.html">Terms of Service</a></li>
        <li><a href="{root}privacy.html">Privacy Policy</a></li>
        <li><a href="mailto:imnotchego@gmail.com">Contact</a></li>
      </ul>
    </div>
  </footer>
  <script src="{root}nav.js?v=2" defer></script>{scripts}
</body>
</html>
'''


def card(v: dict, root: str, eager: bool = False) -> str:
    """A cover with its title; a Short without a written answer yet opens on YouTube."""
    href, out = (f"{root}v/{v['slug']}.html", "") if v["answer"] else (f"https://www.youtube.com/shorts/{v['id']}", ' target="_blank" rel="noopener"')
    return (f'<a class="cd" href="{href}"{out}><span class="cd-img"><img src="{root}assets/covers/{v["id"]}.webp" alt="" width="360" height="640"{"" if eager else " loading=lazy"} decoding="async"></span>'
            f'<b>{e(v["title"])}</b><small>{day(v["date"])}</small></a>')


def library_page(vids: list) -> str:
    count = {t: sum(t in v["topics"] for v in vids) for t in TOPICS}
    chips = f'<button type="button" data-t="" aria-pressed="true">Everything <i>{len(vids)}</i></button>' + "".join(f'<button type="button" data-t="{t}" aria-pressed="false">{e(n)} <i>{count[t]}</i></button>' for t, n in TOPICS.items() if count[t])
    items = "\n        ".join(f'<li data-t="{" ".join(v["topics"])}" data-q="{e(" ".join([v["title"], v["series"], v["answer"], *(TOPICS[t] for t in v["topics"])]).lower())}">{card(v, "", i < 6)}</li>' for i, v in enumerate(vids))
    proof = [(v, s) for v in vids if v["answer"] for s in v["sources"]]
    rows = "\n        ".join(f'<li{" hidden data-more" if i >= 10 else ""}><p>{e(s["claim"])}</p><a href="{e(s["url"])}" target="_blank" rel="noopener">{e(site_name(s["url"]))}<span aria-hidden="true"> ↗</span></a><a class="pr-v" href="v/{v["slug"]}.html">{e(v["title"])}</a></li>' for i, (v, s) in enumerate(proof))
    sourced = len({v["id"] for v, _ in proof})
    more = f'<button class="btn btn-y pr-more" type="button">Show all {len(proof)} sources</button>' if len(proof) > 10 else ""
    body = f'''  <section class="lib-top">
    <div class="lib-obs" aria-hidden="true"><img src="assets/objects/gpu.svg" alt="" width="900" height="520"><img src="assets/objects/phone.svg" alt="" width="900" height="520"><img src="assets/objects/router.svg" alt="" width="900" height="520"><img src="assets/objects/ssd.svg" alt="" width="900" height="520"></div>
    <div class="wrap">
      <h1><span>Every Short,</span> <mark>answered</mark></h1>
      <p class="lead">{len(vids)} questions about PCs, phones and games. Each one with its answer in writing.</p>
      <form class="find" role="search" action="library.html"><label for="q">Search the library</label><input id="q" name="q" type="search" placeholder="stutter, SSD, RTX 5070, Wi-Fi" autocomplete="off" spellcheck="false"></form>
    </div>
  </section>
  <section class="lib-list" aria-label="All the Shorts">
    <div class="wrap">
      <div class="chips" role="group" aria-label="Filter by topic">{chips}</div>
      <p class="lib-n" role="status" data-n>{len(vids)} Shorts, newest first</p>
      <ul class="grid">
        {items}
      </ul>
      <div class="none" hidden><p>No Short about that yet.</p><a class="btn btn-ink" href="index.html#ask">Ask for it</a></div>
    </div>
  </section>
  <section class="proof" id="sources" aria-labelledby="proof-h">
    <div class="wrap">
      <h2 id="proof-h">We said it. <mark>Here’s the proof.</mark></h2>
      <p class="lead">{len(proof)} figures from {sourced} Shorts, each with the page it comes from. New scripts cannot be produced without them. An older Short with no list says so on its page.</p>
      <ul class="pr">
        {rows}
      </ul>
      {more}
    </div>
  </section>'''
    return page("Video library: every Short with its answer in writing | Silicon Verdict", f"{len(vids)} short answers about PC hardware, games, phones and Wi-Fi, with their sources. Search by problem or by part.", "library.html", "", body,
                '\n  <script src="scroll.js?v=1" defer></script>\n  <script src="library.js?v=2" defer></script>')


def related(v: dict, vids: list) -> list:
    others = [o for o in vids if o["id"] != v["id"] and o["answer"]]
    return sorted(others, key=lambda o: -len(set(o["topics"]) & set(v["topics"])))[:4]  # stable: the newest first among equals


def video_page(v: dict, vids: list) -> str:
    path, yt = f"v/{v['slug']}.html", f"https://www.youtube.com/shorts/{v['id']}"
    tags = "".join(f'<li><a href="../library.html?t={t}">{e(TOPICS[t])}</a></li>' for t in v["topics"])
    if v["sources"]:
        src = '<h2>Where the figures <mark>come from</mark></h2><ul class="src">' + "".join(f'<li><p>{e(s["claim"])}</p><a href="{e(s["url"])}" target="_blank" rel="noopener">{e(site_name(s["url"]))}<span aria-hidden="true"> ↗</span></a></li>' for s in v["sources"]) + "</ul>"
    else:
        src = '<h2>Where the figures <mark>come from</mark></h2><p class="src-none">This Short is older than our rule of saving a source with every figure, so there is no list here yet. If something looks wrong, <a href="' + yt + '" target="_blank" rel="noopener">tell us in its comments</a>.</p>'
    said = f'<details class="said"><summary>Read the whole narration</summary><p>{e(" ".join(v["said"]))}</p></details>' if v["said"] else ""
    schema = json.dumps({"@context": "https://schema.org", "@type": "VideoObject", "name": v["title"], "description": v["answer"], "thumbnailUrl": f"{SITE}assets/covers/{v['id']}.webp", "uploadDate": v["date"], "url": yt}, ensure_ascii=False).replace("<", "\\u003c")
    body = f'''  <article>
  <section class="ans"><div class="ans-rays" aria-hidden="true"></div>
    <div class="wrap ans-in">
      <a class="ans-cover" href="{yt}" target="_blank" rel="noopener" aria-label="Watch it on YouTube"><img src="../assets/covers/{v["id"]}.webp" alt="Cover of the Short: {e(v["title"])}" width="360" height="640" fetchpriority="high"><span class="play">{icon("ui-play", "../")}</span></a>
      <div class="ans-copy">
        <h1>{e(v["title"])}</h1>
        <p class="answer">{e(v["answer"])}</p>
        <div class="btns"><a class="btn btn-y" href="{yt}" target="_blank" rel="noopener">{icon("m/youtube", "../")}Watch the Short</a><a class="btn btn-line" href="../library.html">All the Shorts</a></div>
        <ul class="tags"><li><time datetime="{v["date"]}">{day(v["date"])}</time></li>{f"<li>{e(v['series'])}</li>" if v["series"] else ""}{tags}</ul>
      </div>
    </div>
  </section>
  <section class="more-of"><div class="wrap">{src}{said}</div></section>
  </article>
  <section class="rel" aria-labelledby="rel-h"><div class="wrap"><h2 id="rel-h">Keep <mark>going</mark></h2><ul class="grid g4">{"".join(f"<li>{card(o, '../')}</li>" for o in related(v, vids))}</ul></div></section>'''
    return page(f"{v['title']} | Silicon Verdict", v["answer"] if len(v["answer"]) < 158 else v["answer"][:155].rsplit(" ", 1)[0] + "…", path, "../", body, '\n  <script src="../scroll.js?v=1" defer></script>\n  <script src="../short.js?v=1" defer></script>', f'\n  <script type="application/ld+json">{schema}</script>', f"assets/covers/{v['id']}.webp")


def fix_block(symptoms: list, vids: list) -> str:
    """The desk of "Where does it hurt?": for each symptom its part, the tag that names it and its repair ticket. A symptom shows up once one of its Shorts is public."""
    by = {v["id"]: v for v in vids if v["answer"]}
    live = [(s, [by[i] for i in s["videos"] if i in by][:3]) for s in symptoms]
    live = [(s, vs) for s, vs in live if vs]
    out = "\n      ".join(
        f'<article class="tk" id="fx-{s["id"]}" data-id="{s["id"]}" data-act="{s["act"]}"><div class="part"><img src="assets/objects/{s["object"]}.svg" alt="" width="900" height="520"></div><button class="tag" type="button">{e(s["label"])}</button>'
        f'<div class="ticket"><h2>{e(s["label"])}</h2><p class="tk-head">{e(s["head"])}</p><ul class="tk-do">{"".join(f"<li><label><input type=checkbox><span>{e(x)}</span></label></li>" for x in s["steps"])}</ul>'
        f'<p class="stamp" aria-live="polite"></p><ul class="tk-v">{"".join(f"<li>{card(v, str())}</li>" for v in vs)}</ul></div></article>' for s, vs in live)
    dock = "".join(f'<button type="button" data-to="{s["id"]}" aria-label="{e(s["label"])}"><img src="assets/objects/{s["object"]}.svg" alt="" width="900" height="520"><span>{e(s["label"])}</span></button>' for s, _ in live)
    return f'{out}\n      <div class="dock" role="group" aria-label="Go to a part"><button type="button" data-to="">Whole desk</button>{dock}</div>'


def write(path: Path, text: str) -> int:
    if path.suffix == ".html":
        text = finish(text)
    if path.is_file() and path.read_text(encoding="utf-8") == text:
        return 0
    path.write_text(text, encoding="utf-8")
    return 1


def between(s: str, name: str, inner: str) -> str:
    a, b = f"<!-- {name}:start -->", f"<!-- {name}:end -->"
    if a not in s or b not in s:
        sys.exit(f"{name} markers not found in the page")
    return s[:s.index(a) + len(a)] + inner + s[s.index(b):]


def build(lib: dict, offline: bool) -> int:
    vids = [v for v in lib["videos"] if v["public"]]
    COVERS.mkdir(parents=True, exist_ok=True)
    missing = [v for v in vids if not (COVERS / f"{v['id']}.webp").is_file()]
    if missing and not offline:
        from concurrent.futures import ThreadPoolExecutor
        with ThreadPoolExecutor(8) as pool:
            list(pool.map(lambda v: save_cover(v["id"], COVERS / f"{v['id']}.webp", height=640), missing))
    vids = [v for v in vids if (COVERS / f"{v['id']}.webp").is_file()]
    (DOCS / "v").mkdir(exist_ok=True)
    paged = [v for v in vids if v["answer"]]
    n = write(DOCS / "library.html", library_page(vids))
    n += sum(write(DOCS / "v" / f"{v['slug']}.html", video_page(v, vids)) for v in paged)
    for f in (DOCS / "v").glob("*.html"):  # this folder holds only what this script writes
        if f.stem not in {v["slug"] for v in paged}:
            f.unlink()
            n += 1
    n += write(DOCS / "library-index.json", json.dumps([{"s": v["slug"], "t": v["title"], "k": " ".join(TOPICS[t] for t in v["topics"])} for v in paged], ensure_ascii=False, separators=(",", ":")) + "\n")
    s = (DOCS / "fix.html").read_text(encoding="utf-8")
    n += write(DOCS / "fix.html", between(s, "FIX", "\n        " + fix_block(lib["symptoms"], vids) + "\n        "))
    s = (DOCS / "index.html").read_text(encoding="utf-8")
    s = re.sub(r"(<[a-z]+ data-lib-count>)[^<]*", lambda m: f"{m.group(1)}{len(vids)}", s)
    s = re.sub(r'(data-ask-open href=")[^"]*', lambda m: f"{m.group(1)}https://www.youtube.com/shorts/{vids[0]['id']}", s)
    n += write(DOCS / "index.html", s)
    head, tail = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n', "</urlset>\n"
    fixed = [("", "daily", "1.0"), *((p, "weekly", "0.9" if p == "library.html" else "0.7") for p, _ in LINKS), ("how-it-works.html", "weekly", "0.7"), ("changelog.html", "weekly", "0.3"), ("terms.html", "yearly", "0.4"), ("privacy.html", "yearly", "0.4")]
    n += write(DOCS / "sitemap.xml", head + "".join(f"  <url><loc>{SITE}{p}</loc><changefreq>{f}</changefreq><priority>{w}</priority></url>\n" for p, f, w in fixed)
               + "".join(f"  <url><loc>{SITE}v/{v['slug']}.html</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>\n" for v in paged) + tail)
    print(f"library: {len(vids)} Shorts, {len(paged)} with their page, {sum(len(v['sources']) for v in paged)} sources; {n} files changed")
    return n


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--add", type=Path, help="manifest of a genera batch")
    ap.add_argument("--offline", action="store_true")
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--check-sources", action="store_true")
    args = ap.parse_args()
    lib = load()
    if args.add:
        added = add_batch(lib, args.add)
        save(lib)
        print("added:", ", ".join(f"{v['id']} {v['title']}" for v in added) or "nothing new")
    if args.check or args.check_sources or args.add:
        bad, unread = check(lib), []
        if args.check_sources:
            wrong, unread = check_sources(lib)
            bad += wrong
        print("\n".join([f"! {b}" for b in bad] + [f"~ {u} (check it by hand)" for u in unread]) or "library OK")
        return 0 if args.add else int(bool(bad))
    if not args.offline:
        follow_feed(lib, recent_from_feed())
        save(lib)
    build(lib, args.offline)
    return 0


if __name__ == "__main__":
    sys.exit(main())
