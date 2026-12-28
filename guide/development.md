# Development

## Checks

```bash
.venv/bin/pip install -r requirements-dev.txt
.venv/bin/python -m pytest                      # unit tests in tests/
.venv/bin/ruff check .                          # lint (pyproject.toml)
cd remotion_studio && npx tsc --noEmit -p .     # type-check the Remotion project
python3 docs/check_portal.py                    # every local link, script and #anchor of the web portal exists
```

`tests/` covers the Motion validators (including every format and every banked script), the story bank, the game registry, output layout and the database connection.
`tests/test_motion_validators.py` also runs two ffmpeg tests of the audio mix, so ffmpeg must be installed.

**CI** (`.github/workflows/ci.yml`) runs on every push to `main` and every pull request, in three jobs: *python* (installs ffmpeg and all of `requirements.txt` plus `requirements-dev.txt`, then `ruff check .` and `pytest`),
*remotion* (`npm ci` and `tsc --noEmit`) and *portal* (`docs/check_portal.py`). A failing job sends an email: fix it rather than muting it.
A second workflow, `latest-video.yml`, runs every 15 minutes, reads the channel's public feed and updates the "Latest video" card of the portal (`scripts/update_latest_video.py`) and the video library (`scripts/build_library.py`); it commits only when a new public video appeared.
To play a short loop in the hero card instead of the still cover, add `docs/assets/hero/loop.webm` and/or `docs/assets/hero/loop.mp4` (9:16, muted,
a few seconds) and run `scripts/update_latest_video.py`: the cover stays as the poster and the fallback. The Under the hood timeline
(`docs/how-it-works.html#changelog`) and `docs/changelog.html` are rebuilt from `git log` by `scripts/build_updates_page.py`.

## Repository map

| Path | Purpose |
|---|---|
| `main.py` | Command-line entry point for one video (calls `run_motion_pipeline`) |
| `config/settings.py` | All settings (read from `.env`): keys, models, voices, token path, video sizes |
| `services/motion_generator.py` | Schema (`MotionProject`, `MotionSceneModel`), prompts, `FORMATS`, validators, fact-check, cursor and UI rules |
| `services/motion_pipeline.py` | `prepare_motion_video` (script, footage, voice) and `finish_motion_video` (render, cover, sound, QA, files, upload); `run_motion_pipeline` runs both |
| `services/gemini_client.py` | The single LLM entry point: Gemini, Cloudflare, cooldowns, batching, images |
| `services/looks.py`, `services/series.py` | Look choice; series names and numbers |
| `services/tech_news.py` | RSS headlines for the news format |
| `services/game_*.py` | Game footage, one-use ledger, 14-day blacklist, source dossiers |
| `services/story_bank.py`, `services/history.py` | The script bank and `data/history.db` (history, registry, bank) |
| `services/youtube.py`, `services/yt_analytics.py` | Upload and thumbnails; Analytics reader |
| `services/notify.py`, `scripts/health_check.py` | macOS/webhook notifications (`NOTIFY_WEBHOOK`); pre-batch health check |
| `services/voice.py`, `voice_synthesizer.py`, `local_tts.py` | ElevenLabs and the local backup |
| `services/output_layout.py`, `services/cleaner.py` | Folders per video; the `limpieza` cleaner |
| `remotion_studio/src/motion/` | The video (see [Motion engine](motion-engine.md)) |
| `scripts/genera_batch.py` | The weekly batch command (6 videos: 2 a day on Tue/Thu/Sat) |
| `services/prices.py`, `scripts/build_every_script.py`, `scripts/save_prices.py`, `scripts/pccomponentes_prices.js`, `data/products/`, `data/prices/` | Product datasets, price files and the "Every X at today's price" builder ([Prices](prices.md)) |
| `scripts/` (others) | Upload, bank, footage, analytics, auth, previews, brand assets, portal tools (see `main.py help`) |
| `data/` | `history.db`, manifests (`batches/`, git-ignored), `scripts/` (hand-written MotionProjects), `topic_facts/` (source texts), `game_facts/`, `games_catalog.json`, token (git-ignored) |
| `assets/` | Fonts, audio beds and effects, voice references, game footage, brand art |
| `docs/` | The public portal (GitHub Pages from `/docs`), terms and privacy pages, the banked scripts in `docs/generated_scripts/` |
| `guide/` | This documentation |
| `notes/` | Private research notes (git-ignored) |
| `tests/` | pytest suite |

## Conventions

- The project commits and pushes straight to `main`; there are no feature branches.
- Python modules start with a docstring that says what they do and how to run them. Keep it true when you change behaviour.
- A new script rule goes in the prompt **and** in a validator, and gets a test.
- Never apply camera transforms to the text layer of a scene (see [Motion engine](motion-engine.md#layers-camera-and-legibility)).
- Avoid decimals in counter scenes: the counter rounds them.
- Use `requests` for HTTP (plain `urllib` fails with SSL certificates on this Mac).
- Use Python (or the editor) to edit files in scripts: macOS `sed -i` needs a backup argument.
- ffmpeg is `.venv/bin/ffmpeg` (found by `get_ffmpeg_bin()`), not on `PATH`; `scripts/genera_batch.py` uses the same one for the TikTok copy.

## The portal

`docs/` is a static site (GitHub Pages, `.nojekyll`) in the poster language of the covers (Anton capitals, yellow marker, cobalt and ink; both fonts are local files). `base.css` holds the colours, navigation, buttons and footer of every page.
The site is split into pages so that none is heavy: `index.html` (the opening, the newest Shorts, the schedule, the doors to the rest and Ask for a Short), `library.html`, `fix.html` (a desk with an open tower, drawn in the SVG of the page: `bench.css`, `bench.js`), `formats.html` (formats and looks), `pipeline.html` and `questions.html` (questions, compliance and the name decoder). They share `home.css` and `extras.js`, which skip what a page does not have (`home.js` moves the home page and the ring of looks), and old links such as `index.html#looks` are sent on to the new page. The menu lives in `scripts/site_nav.py`: change it there and run it.

The home page (`index.html`, `home.css`, `home.js`) is driven by the scroll: a PC comes apart and a real Short plays frame by frame in a phone (120 stills in `assets/scrub/`: six packs of twenty frames made by `scripts/pack_scrub.py`, each fetched when the scroll gets near it), then the rail of Shorts. The same file turns the ring of looks of `formats.html`. Behind the ring the whole screen is the living world of the look at the front, painted by `docs/worlds.js`: it follows the pointer, answers clicks, has a pause button and runs only while the section is on screen.
The class `fx` on `<html>` switches that on; without JavaScript or with reduced motion the same markup is a plain page, so keep both working. Under the hood (`how-it-works.html`, `hood.css`, `hood.js`, with the tabs and copy buttons of `v3.js`) works the same way: a bonnet opens on the engine, the scroll is the playhead of the clock, the rules pile up, a request travels down the model chain and the stack comes apart. Terms and Privacy (`legal.css`, `legal.js`) open with a contract that gets sealed and an eye that shuts, then one band per clause; their text is a commitment read by the TikTok and Google reviews, so a change of design never touches a word of it. The other inner pages use `site.css` (layouts) with `inner.css` and `inner.js`. The drawn PC parts in `assets/objects/` are exports of `remotion_studio/src/motion/hero.tsx`.
The six example covers of the home page and the README (`docs/assets/formats/`) are drawn by `scripts/make_format_covers.py`: run it after a change of the cover design.
After a visible change of the home page, refresh the README art and the share image with `scripts/make_readme_art.mjs` and `scripts/make_readme_art.py`. The two loops of the README are pieces of their own, `scripts/readme_art/hero.html` and `looks.html` (open them in a browser to watch them; `LOOP=1` renders only the loops, `LOOP=looks` only that one). When a look is added or its world changes (`worlds.ts`), `scripts/make_look_frames.py` renders its opening frame for the site and the README, the same frame without background (`<look>-fg.webp`) and `docs/worlds.js`, the worlds compiled for the browser. Other pages: `changelog.html` (built from `git log` by `scripts/build_updates_page.py`), `terms.html`, `privacy.html`,
`callback.html` and the TikTok developer verification files. Pages rebuild on every push. After editing, run `python3 docs/check_portal.py`.
Assets of the portal come from `scripts/make_portal_assets.py` and `scripts/make_brand_assets.py`.

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| `invalid_grant: Token has been expired or revoked` | The OAuth token was revoked or expired (the app is in Production since 2026-11-23, so this should be rare). Renew it: [Publishing](publishing.md#youtube-oauth) |
| A `genera` slot says `FAILED (nothing uploaded for this slot)` | Gemini 503/504 and validator rejections. Retry with a topics file, a proven format or a hand-written script: [Daily workflow](daily-workflow.md#when-a-slot-fails) |
| `FileNotFoundError: .../bin/ffmpeg` | ffmpeg is not installed where `get_ffmpeg_bin()` looks. Install it (CI installs it with apt) |
| YouTube `uploadLimitExceeded` | Daily upload limit. Wait about 24 hours, then `scripts/retry_youtube_uploads.py <manifest>` |
| Text in a video vibrates | A camera transform reached the text layer. It belongs on the backdrop only |
| Sound effects louder than the voice | Adjust `CUE_TARGET_DB` / `WHOOSH_TARGET_DB` in `services/motion_pipeline.py` |
| TikTok hashtag is plain text | It was typed but not picked from the dropdown. Retype it and click the first row |
| TikTok says "¿Seguir con la publicación?" | Review still running; "Publicar ahora" continues the scheduled post |
| ElevenLabs out of credits | The local clone takes over on Apple Silicon ([Voice](voice.md)); otherwise top up credits |
| A video has no cover | The cover is best effort (`render_cover`); render it by hand with `scripts/render_cover.mjs` and upload it |
| CI email "Run failed" | Open the run with `gh run view <id> --log-failed` and fix the cause |

## Render speed (measured 2026-12-22, M2)

Chrome paints on the GPU (`gl: 'angle'` in `scripts/render_motion.mjs`, 5 tabs): 37-60 frames per second depending on the look, against about 9 in software. The picture is the same
(SSIM 0.993). If the GPU render fails, the script renders again in software; `MOTION_GL=software` forces that and `MOTION_CONCURRENCY=n` sets the tabs. An empty page reaches 75: that is the ceiling.

What costs time is blur repeated many times: 46 particles with a blurred `box-shadow` each took almost half of the render until they became one SVG with a shared gradient (`fx.tsx`). For a soft edge
use a radial gradient, not `box-shadow`, `filter: blur` or `backdrop-filter`. To find an expensive layer, render the same 150 frames with it switched off.

What did not help: more than 5 tabs, two renders side by side (each gets half the GPU), `ultrafast` or the hardware encoder (same time, files 3-4 times bigger). Bundling takes 0.9 s.
Around the render: the cover and the frozen-stretch check run while the sound is mixed, the TikTok copy is encoded during the YouTube upload, `run_plan` prepares two videos ahead when their formats differ, and the next render starts while the sound of the previous video is mixed.
Scripts: a rejected draft is repaired, first by the model that wrote it, instead of being written again (`_repair_turns` in `gemini_client.py`); a model that hangs rests 10 minutes.
Small slips (an interface without its data, a figure nobody says, two cards in a row) are settled in code (`soften_broken_scenes`), and a figure follows the reviewer's correction (`_match_figure`).

### The video library of the portal

`data/library.json` is the source of `docs/library.html`, of one page per Short in `docs/v/`, of `docs/library-index.json` and of the "What's wrong with your PC?" panels of `docs/fix.html`; `scripts/build_library.py` writes them all, so never edit those files by hand. In the library each Short stands on one shelf, the one of its first topic (`SHELVES` in the script; the six newest share the first shelf); a search or a topic opens the shelves into one wall of results, and a click opens the answer on the spot.

- `videos`: title, topics, the written `answer`, the `sources` of its figures (`claim`, `url` and a short `quote` that `--check-sources` looks for in the page) and the narration. A Short gets its page once it is public (the workflow reads that from the feed) and has an answer. `--add <manifest>` adds a `genera` batch and takes the sources from its scripts.
- `symptoms`: the label, the drawing (`docs/assets/objects/`), how it moves (`act`), what to check first (its place on the desk or inside the tower is in `SPOT`, `docs/bench.js`; without one it takes a free spot) and the Shorts that explain it. A symptom appears when one of its Shorts is public.
- `skip`: videos left out on purpose, with the reason (repeated, in Spanish, or with measurements nobody can check).

Everything on these pages moves with the scroll through `docs/scroll.js` (`SVScroll.add` for things that arrive or leave, `SVScroll.pin` for a section held on screen): the camera of the desk flies from part to part, the decoder types names and pulls them apart, covers fan out. It moves only `translate`, `rotate` and `scale`, registers nothing with reduced motion, and small screens get a shorter version. `docs/library.js` and `docs/short.js` say what moves on the library and on the page of a Short.

The desk of `docs/fix.html` is a real 3D scene: `scripts/setup3d` (three.js, MIT) models every part in code (`parts.js`), the room and the tower (`room.js`) and the camera with its blurred background (`main.js`); `cd scripts/setup3d && npm install && npm run build` writes `docs/setup3d.js`. `docs/bench.js` drives it with the scroll and falls back to the flat drawing of the page (`fix.html?flat` shows it) without WebGL or with data saving on; with reduced motion the page is a plain list. `docs/assets/setup/` holds the stills shown while it loads: take them again (1600 x 1000 and 430 x 900, camera on the whole desk) after changing the scene. The build takes three.js from its sources and leaves out what the scene never uses (`build.mjs`). The scene is put together in small pieces so that the page keeps answering, rests at 30 frames a second on a phone when nothing moves, and gives way to the flat drawing if the browser takes the graphics memory back. Arrow keys, Escape and a sideways swipe move between the parts, and the address follows the one on the bench (`fix.html#fx-wifi`).

The home page has its own stylesheet, `front.css`, on top of the shared `home.css`. The parts that fly in its opening, stand on its shelf and sit on its doors are pictures of the same 3D models (`docs/assets/parts/`): `cd scripts/setup3d && node stills.mjs /tmp/parts && ../../.venv/bin/python stills.py /tmp/parts` draws them again. `formats.html` adds `formats.css` and `formats.js`: a remote with twenty keys and, for each format, a small scene drawn in the page (`.s-duel`, `.s-tier`...) next to a real Short of it; a new format needs its `<li class="fm">`, its key in the remote and its scene.

`pipeline.html` (`pipeline.css`, `pipeline.js`) is an assembly line: the card of one real Short stays on the same spot of the screen, seven machines come to it and the light of each one uncovers the next version of the card (the `.card` of each `.stp`). `questions.html` (`questions.css`, `questions.js`) is a desk: nine notes, a monitor that answers them, the compliance texts in the drawers of a cabinet (TikTok and Google reviews read them: keep the wording) and the decoder, whose pieces stand on a shelf next to the 3D picture of the part.

After changing any `.css` or `.js` of `docs/`, or a page written by hand, run `.venv/bin/python scripts/site_assets.py`: it puts a hash of each file after its name (`?v=`), so that no browser mixes an old file with a new page, and keeps the shared head (fonts, pages prepared in advance) the same everywhere. CI fails if it was forgotten (`--check`).

The name decoder is `docs/decoder.js`, a pure function tested with Node in `tests/test_library.py`: add new series and their years there. `docs/questions.js` drives it; `docs/extras.js` holds "Ask for a Short", whose examples of changes are real comments; nothing a visitor types leaves the page.
