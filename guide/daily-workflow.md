# Daily workflow: `genera`

`genera` makes **six videos of six different formats** and schedules the **whole week** on YouTube and TikTok: **2 videos a day on Tuesday, Thursday and Saturday**. It is the normal way to publish.
In a chat with Claude Code the word `genera` (or `/genera`) runs the whole flow without questions: the operator has authorized publishing.
The steps the assistant follows are in `.claude/commands/genera.md`; this page explains what each step does and how to do it by hand.

## 1. Plan

```bash
PYTHONPATH=. .venv/bin/python scripts/genera_batch.py --plan                   # the next 3 posting days from tomorrow
PYTHONPATH=. .venv/bin/python scripts/genera_batch.py --plan --date 2026-12-01 # start from a given UTC date (the first 3 Tue/Thu/Sat on or after it)
```

The plan shows six rows: day, hour in UTC and Madrid, format and why it was chosen. The week is the first three posting days (Tue, Thu, Sat) on or after the start date, so run on Monday for Tue-Sat of that week; on a Wednesday it gives Thu, Sat and next Tue.

**How formats are chosen** (see [Analytics](analytics.md)): the two best proven formats (score = 60 % average percentage viewed + 40 % engaged views, with at least 100 views),
one exploration (the format with the fewest published videos) and weighted draws (`FORMAT_WEIGHTS`) for the rest. `easter` is never picked (it needs game footage) and `news` is never drawn.
With no analytics available all six are weighted draws. Pass `--avoid fix,top5` to leave out the formats of the previous day.

**How hours are chosen:** each day has 2 slots. Until there is data they are 13:00 and 19:00 UTC (8-9 am and 3 pm in New York; 14:00 and 20:00 in Madrid, which is UTC+1).
`data/batches/log.json` remembers the slot of every scheduled video; once two or more slots have at least two videos with views, slots are ranked by average views and the best 2 are used.
The 3 best formats take the best slot, one on each day; the other 3 take the second slot.


## Checks before the voice is paid

`genera_batch.py --plan --preview --topics <file>` stops at the first kind of problem it finds and spends nothing:

1. **Repeated topic**: the title of each script against the channel and against the rest of the plan (`"allow_repeat": true` in the entry lets one through).
2. **Script rules**: the validators of the format, retention and voice.
3. **Figures**: every figure the narrator says needs `source` (a page, with the sentence copied in `evidence`; or `own: reason`). The pages are opened and the quote is looked for. What cannot be read is listed to be checked by hand. "Every X" scripts are exempt: their data files carry the origin.
4. **Contact sheet**: the cover and one still of every scene in `output/preview/` (about 20 s for six videos). The batch refuses a script whose current text has no sheet, and the video keeps the look that was seen.

## 2. Write the scripts, then produce and schedule on YouTube

Since 2026-12-22 the assistant writes the six scripts by hand (`data/scripts/*.json`) and passes them with `--topics FILE`: no LLM call, no banked script. With `--plan --topics FILE` all of them are validated
at once before any voice credit is spent. A hand-written script has no automatic fact-check: its figures are verified while writing.

```bash
PYTHONPATH=. .venv/bin/python scripts/genera_batch.py --date 2026-12-01 > /tmp/genera.log 2>&1
```

Six hand-written scripts took 4.5 minutes on 2026-12-22 (M2) and nothing needs watching. For every slot it renders the video with the normal pipeline (export only), uploads it to YouTube as **private with `publishAt`**
(YouTube publishes it at that time), sets the cover as the thumbnail, makes a copy under 10 MB for TikTok, and appends the entry to `data/batches/latest.json`:
title, TikTok caption, hashtags, TikTok copy, cover, slot and YouTube id. The manifest is saved after every video, so a crash loses nothing.

Options: `--count 1-6` (fewer videos fill the days in order), `--seed`, `--avoid`, `--out FILE` (manifest path), `--topics FILE` (see below), `--public-first` (the first video of the plan, whose slot has already passed, is uploaded public right away instead of scheduled; its TikTok copy is published with "Ahora").

### When a slot fails

The LLM layer sometimes cannot give a script that passes the validators (Gemini 503 or 504, validator rejections), especially for the newer formats
(`fails`, `eli5`, `rumor`). **The batch fills such a slot by itself**: it takes a banked script of a proven format that is not already in the plan (order: versus, myth, whatif, evolution, decode, tier,
hardware, fix, simple) and prints `slot filled with a banked <format> script`; the manifest and `data/batches/log.json` record the format that was really made. Keep the bank stocked
(`scripts/refill_story_bank.py`, `count_ready` in `services/story_bank.py`): a slot is only lost when no banked script is left. A hand-written script is never replaced.
If a slot is still lost (`FAILED (nothing uploaded for this slot)`), fill the gap with a topics file:

```json
[
  {"format": "evolution", "why": "retry", "date": "2026-12-03", "slot": "13:00"},
  {"format": "top5", "why": "hand-written script", "slot": "16:00", "script": "data/scripts/sample_top5.json"},
  {"format": "decode", "topic": "What does RTX 5070 Ti mean", "source": "data/topic_facts/rtx.txt", "slot": "22:00"}
]
```

```bash
PYTHONPATH=. .venv/bin/python scripts/genera_batch.py --date 2026-11-17 --topics /tmp/retry.json --out data/batches/retry.json
```

Each entry takes `format` (use `classic` for the explainer), optionally `date` (`YYYY-MM-DD`) and `slot` (UTC `HH:MM`), which pin the entry's day and hour (days and slots are otherwise assigned in file order), `topic` and `source` (a text file the script must be grounded on), or `script`
(a hand-written `MotionProject` JSON, checked by the same validator). Formats that rarely fail: evolution, versus, myth, whatif, hardware, decode, fix.
YouTube can also refuse uploads for a daily limit of about 6 per rolling 24 h (`uploadLimitExceeded`): a full week of 6 uses all of it, so do not upload anything else the same day; `scripts/retry_youtube_uploads.py <manifest>` sends the missing ones again a day later.

## 3. Verify YouTube

Every video must be `private` with the right `publishAt`:

```bash
PYTHONPATH=. .venv/bin/python - <<'EOF'
from services.youtube import youtube_service
y = youtube_service.get_authenticated_client()
for v in y.videos().list(part="status,snippet", id="ID1,ID2,ID3,ID4,ID5,ID6").execute()["items"]:
    print(v["id"], v["status"]["privacyStatus"], v["status"].get("publishAt"), v["snippet"]["title"][:50])
EOF
```

## 4. Schedule on TikTok

TikTok has no API access here, so the assistant drives TikTok Studio in the browser with Claude in Chrome, one entry of `data/batches/latest.json` at a time:
upload `tiktok_copy`, write `caption`, pick every hashtag from the dropdown, upload `cover`, choose "Programación" and the hour, press "Programar".
The exact clicks and the traps are in [Publishing](publishing.md#tiktok-studio-step-by-step). Finally check `tiktokstudio/content`: all six must appear with their day and hour.

## 5. Update the portal

```bash
.venv/bin/python scripts/update_week_schedule.py            # docs/index.html, the Release schedule block, from data/batches/latest.json
.venv/bin/python scripts/update_week_schedule.py --manifest data/batches/retry.json --merge   # after a retry
.venv/bin/python scripts/update_week_schedule.py --rebuild  # same videos, new markup (after a change to the cards)
```

It copies the six covers to `docs/assets/week/`, rewrites the week strip and the cards, and `docs/schedule.js` makes the block live: hours in the visitor's
zone (or Madrid / New York), "Published · Watch ↗" on every slot whose hour has passed, today and the finished days marked in the strip, and the countdown to
the next Short. Commit and push `docs/`.

## 6. Report

A table with video, format, day, Madrid hour and YouTube link, and a note of anything that could not be checked. If another video is already scheduled for the same hour, move the new one.

## Fixed rules

- Hashtags are a single joined word (`#pcbuild`, never `#pc build`).
- Videos last more than 60 seconds (monetisation).
- Official channels: YouTube `@SiliconVerdictHQ` (a brand account of the Google login NotChego) and TikTok `@siliconverdict`. Never publish to the unrelated YouTube channel `@siliconverdict` ("Frame Floor").
- Code changes go straight to `main` (commit and push, no feature branches).

## Other daily tasks

| Task | Command |
|---|---|
| One video by hand | `.venv/bin/python main.py --motion-format <format> --export-only` (omit `--export-only` to upload as well) |
| Upload a rendered video | `.venv/bin/python scripts/upload_existing.py "<video.mp4>" [--privacy private --publish-at 2026-11-17T13:00:00Z]` |
| Today's headlines video | `.venv/bin/python main.py --motion-format news` |
| Top up the story bank | `.venv/bin/python scripts/refill_story_bank.py --series motion --format <format>` |
| Clean generated output (`limpieza`) | `.venv/bin/python scripts/cleanup.py` (`--dry-run` to preview) |
| Retention report | `.venv/bin/python scripts/report_retention.py` |
| Renew the YouTube token (only after `invalid_grant`) | see [Publishing](publishing.md#youtube-oauth) |

`limpieza` empties `output/tiktok/`, `output/tiktok_small/`, `output/youtube/` and `temp/`; it keeps `data/`, `assets/`, `.env`, credentials and logs. Nothing deletes `output/tiktok/` automatically, because
the TikTok copies wait there for manual upload until you ask.
