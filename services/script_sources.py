"""Where the figures of a hand-written script come from.

Nobody else reviews these scripts, so every figure the narrator says must bring its origin in the scene itself:
  "source": "https://..." (several separated by spaces) and "evidence": the sentence copied from that page, with the figure in it; or
  "source": "own: why no page is needed" for arithmetic, a hypothetical example, the thing being ranked or the narrator's own preference.
`problems` checks that offline; `check_online` opens the pages and looks for the quote."""
import html
import re
from concurrent.futures import ThreadPoolExecutor
from typing import Any, Dict, List, Optional, Tuple

_UNITS = {w: n for n, w in enumerate("zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split())}
_TENS = {w: n * 10 for n, w in enumerate("twenty thirty forty fifty sixty seventy eighty ninety".split(), 2)}
_SCALE = {"million": 1e6, "billion": 1e9, "trillion": 1e12}
_SHORT = re.compile(r"(\d[\d,]*(?:\.\d+)?)\s?(m|mn|mm|b|bn|t|tn|k)\b", re.I)  # how a page writes them: 8.5M, $5.4bn
_SHORT_SCALE = {"m": 1e6, "mn": 1e6, "mm": 1e6, "b": 1e9, "bn": 1e9, "t": 1e12, "tn": 1e12, "k": 1e3}
_MEASURE = re.compile(r"^(?:percent|degrees?|times|(?:milli|micro|nano)?(?:seconds?|meters?|metres?)|minutes?|hours?|days?|weeks?|months?|years?|(?:mega|giga|kilo)?hertz|(?:kilo|mega|giga|tera|peta)(?:bytes?|bits?)|gigs?"
                      r"|watts?|volts?|amps?|dollars?|euros?|cents?|bucks|frames|fps|cores|threads|pixels|inch(?:es)?|decibels|celsius|million|billion|trillion|thousand|hundred|%)\b")
# numbers that name a thing instead of measuring it: resolutions, model names, "number five", "Windows 11", "PCIe 5.0"
_NAMES = re.compile(r"\b(?:\d{3,4}[pk]|\dk|[a-z]+-?\d[\w.]*(?:-\d+\w*)?|\d+[a-z][\w-]*)\b(?!\s*%)|\b(?:number|step|check|round|tip|part|gen|generation|version|windows|ryzen|core|ultra|arc|geforce|radeon|rtx|gtx|rx|wi-?fi|pcie|usb|hdmi|displayport|bluetooth|directx"
                    r"|playstation|xbox|switch|iphone|galaxy|pixel|gta|dlss|fsr|class|cat)\s+(?:(?:ultra|series|rtx|rx|arc|ryzen|core)\s+)*(?:\d[\w.]*|[a-z]+(?=[\s.,:;]|$))(?:\s+\d{3,}\w*)?", re.I)
_ATTACHED = re.compile(r"(\d)(gb|tb|mb|kb|hz|khz|mhz|ghz|fps|ms|ns|w|v|mm|cm|nm|gbps|mbps|c|x|m)\b", re.I)  # "16GB" is a figure, not a name
_TOKEN = re.compile(r"\d[\d,]*(?:\.\d+)?|[a-z]+|%", re.I)
MIN_REASON = 12  # characters of the explanation of an "own:" figure
NEAR = 0.1  # "above 5 billion" is backed by a page that says 5.4


def _numbers(text: str) -> List[Tuple[float, bool, str]]:
    """(value, needs an origin, the words) of every number in a text, written with digits or with words ("a hundred and forty" -> 140)."""
    tokens, out, i = _TOKEN.findall(text.lower().replace("-", " ")), [], 0
    while i < len(tokens):
        t = tokens[i]
        if t[0].isdigit():
            value, digits, start = float(t.replace(",", "")), True, i
            i += 1
        elif t in _UNITS or t in _TENS or t == "hundred":
            value, digits, start, last = 0.0, False, i, ""
            while i < len(tokens) and (tokens[i] in _UNITS or tokens[i] in _TENS or tokens[i] in ("hundred", "thousand", "point") or tokens[i] == "and" and last in ("hundred", "thousand") and i + 1 < len(tokens) and (tokens[i + 1] in _UNITS or tokens[i + 1] in _TENS)):
                w = tokens[i]
                if w == "point":
                    if i + 1 < len(tokens) and tokens[i + 1] in _UNITS and value:
                        value += _UNITS[tokens[i + 1]] / 10
                        i += 2
                    break
                if w in _UNITS:
                    if last in _UNITS:  # "one two": two numbers
                        break
                    value += _UNITS[w]
                elif w in _TENS:
                    if last in _TENS or last in _UNITS:
                        break
                    value += _TENS[w]
                elif w == "hundred":  # "two thousand five hundred": only the five is multiplied
                    head = value // 1000 * 1000
                    value = head + ((value - head) or 1) * 100
                elif w == "thousand":
                    value = (value or 1) * 1000
                last = w
                i += 1
        else:
            i += 1
            continue
        if not digits and i < len(tokens) and tokens[i] == "thousand":
            value, i = value * 1000, i + 1
        measured = i < len(tokens) and bool(_MEASURE.match(tokens[i]))
        if i < len(tokens) and tokens[i] in _SCALE:
            value *= _SCALE[tokens[i]]
        words = " ".join(t.rstrip(",") for t in tokens[start:i + (1 if measured else 0)])
        out.append((value, digits or measured and value > 1 or value > 12, words))
    return out


def figures(narration: str) -> List[Tuple[float, str]]:
    """The figures a narration states as facts: everything in digits or with a unit, and spoken numbers above twelve. Names (1080p, RTX 5070, "number five") are not figures."""
    text = _ATTACHED.sub(r"\1 \2", narration)
    return [(v, w) for v, needs, w in _numbers(_NAMES.sub(" ", text)) if needs]


def _backed(value: float, evidence: str) -> bool:
    known = [v for v, _, _ in _numbers(_ATTACHED.sub(r"\1 \2", evidence))] + [float(n.replace(",", "")) * _SHORT_SCALE[k.lower()] for n, k in _SHORT.findall(evidence)]
    return any(abs(k - value) <= NEAR * max(abs(value), 1e-9) if not (1900 <= value <= 2100 and value == int(value)) else k == value for k in known)  # a year is exact


def _urls(source: str) -> List[str]:
    return re.findall(r"https?://\S+", source or "")


def problems(project: Any) -> List[str]:
    """What is missing, scene by scene; [] when every figure has an origin."""
    out = []
    settled = {v for v, _, _ in _numbers(project.title)}  # figures that need no origin of their own: in the title, or given one in another scene
    board = {v for s in project.scenes if s.type == "tier" for item in s.items or [] for v, _, _ in _numbers(_ATTACHED.sub(r"\1 \2", item))}  # the sizes on a tier board are what is being ranked
    for s in project.scenes:
        if (s.source or "").strip():
            settled |= {v for v, _ in figures(s.narration)}
    for i, s in enumerate(project.scenes, 1):
        source = (s.source or "").strip()
        said = [(v, w) for v, w in figures(s.narration) if v not in board and (source or v not in settled)]
        if source.lower().startswith("own:"):
            if len(source[4:].strip()) < MIN_REASON:
                out.append(f'scene {i}: "own:" needs the reason (arithmetic, hypothetical example, the thing being ranked...)')
            continue
        if source and not _urls(source):
            out.append(f'scene {i}: `source` must be a web address or "own: reason"')
            continue
        if not said:
            continue
        if not source:
            out.append(f"scene {i} says {', '.join(repr(w) for _, w in said)} without a `source`: add the page and the sentence that says it in `evidence`, or \"own: reason\"")
            continue
        missing = [w for v, w in said if not _backed(v, s.evidence or "")]
        if missing:
            out.append(f"scene {i}: {', '.join(repr(w) for w in missing)} is not in its `evidence` (copy the sentence of the page that says it)")
    return out


def own_figures(project: Any) -> List[str]:
    """The figures that rest on the writer's word, to be read once more before the voice is paid."""
    return [f"scene {i}: {', '.join(w for _, w in figures(s.narration))} ({s.source.strip()[4:].strip()})" for i, s in enumerate(project.scenes, 1)
            if (s.source or "").strip().lower().startswith("own:") and figures(s.narration)]


def page_text(url: str) -> Optional[str]:
    """The visible text of a page, or None when it cannot be read (blocked, offline, a PDF, drawn by JavaScript)."""
    import requests
    try:
        r = requests.get(url, timeout=12, headers={"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36", "Accept-Language": "en"})
    except requests.RequestException:
        return None
    if r.status_code != 200 or "html" not in r.headers.get("content-type", "") and "text" not in r.headers.get("content-type", ""):
        return None
    r.encoding = r.apparent_encoding if "charset" not in r.headers.get("content-type", "") else r.encoding
    text = html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"(?is)<(script|style|noscript)\b.*?</\1>", " ", r.text)))
    text = re.sub(r"\s+", " ", re.sub(r"\[\s*(?:\d+|[a-z])\s*\]", " ", text)).strip()  # footnote marks would break the quotes
    return text if len(text) > 600 else None


def check_online(project: Any, read=page_text) -> Tuple[List[str], List[str]]:
    """(errors, warnings): an error when the pages open and none has the quote of the scene; a warning when no page could be read, so the figure has to be checked by hand."""
    from services.motion_generator import _norm, quote_supported
    scenes = [(i, s) for i, s in enumerate(project.scenes, 1) if _urls(s.source) and (s.evidence or "").strip()]
    pages = sorted({u for _, s in scenes for u in _urls(s.source)})
    with ThreadPoolExecutor(max_workers=6) as pool:
        texts: Dict[str, Optional[str]] = dict(zip(pages, pool.map(read, pages)))
    errors, warnings = [], []
    for i, s in scenes:
        read_ones = [_norm(texts[u]) for u in _urls(s.source) if texts[u]]
        quotes = [q for q in re.split(r"\s*\|\s*", s.evidence) if q.strip()]  # several quotes are separated by " | "
        lost = [q for q in quotes if not any(quote_supported(q, t) for t in read_ones)]
        if lost and len(read_ones) == len(_urls(s.source)):
            errors.append(f'scene {i}: the page does not say "{lost[0][:80]}" ({_urls(s.source)[0]})')
        elif lost:
            warnings.append(f"scene {i}: a page could not be read, check it by hand ({next(u for u in _urls(s.source) if not texts[u])})")
    return errors, warnings
