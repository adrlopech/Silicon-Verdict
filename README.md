<h1 align="center">Silicon Verdict</h1>

<p align="center"><b>Tech, explained in under 90 seconds.</b><br>The studio that picks, writes, checks, narrates, renders and publishes six Shorts a week.</p>

<p align="center">
  <a href="https://adrlopech.github.io/Silicon-Verdict/"><img src="docs/assets/readme/short.webp" alt="One sentence becomes a Short: it is written, checked against its source, read aloud, drawn layer by layer and published as one of the six covers of the week" width="100%"></a>
</p>

<p align="center">
  <a href="https://adrlopech.github.io/Silicon-Verdict/"><b>Take a Short apart on the website →</b></a>
</p>

<p align="center">
  <a href="https://www.youtube.com/@SiliconVerdictHQ"><img src="https://img.shields.io/badge/YouTube-@SiliconVerdictHQ-FF2D3D?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube @SiliconVerdictHQ"></a>
  <a href="https://www.tiktok.com/@siliconverdict"><img src="https://img.shields.io/badge/TikTok-@siliconverdict-05070C?style=for-the-badge&logo=tiktok&logoColor=white" alt="TikTok @siliconverdict"></a>
  <a href="https://github.com/adrlopech/Silicon-Verdict/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/adrlopech/Silicon-Verdict/ci.yml?style=for-the-badge&label=checks&color=0A3FD1" alt="State of the checks"></a>
</p>

<p align="center">
  <a href="#how-a-short-is-made">How it is made</a> · <a href="#twenty-formats">Formats</a> · <a href="#fifteen-looks">Looks</a> · <a href="#quick-start">Quick start</a> · <a href="#documentation">Documentation</a> · <a href="https://adrlopech.github.io/Silicon-Verdict/terms.html">Terms</a> · <a href="https://adrlopech.github.io/Silicon-Verdict/privacy.html">Privacy</a>
</p>

---

## How a Short is made

Seven steps and two gates. A video that fails either gate is never published.

```mermaid
flowchart LR
  A["1 · Topic"] --> B["2 · Script"] --> C{"3 · Facts<br/>GATE 1"}
  C -->|pass| D["4 · Voice"] --> E["5 · Render"] --> F{"6 · Quality<br/>GATE 2"}
  F -->|pass| G["7 · YouTube + TikTok"]
  C -.->|cannot be fixed| X["Thrown away"]
  F -.->|fails| Y["Stays on the machine"]
  classDef step fill:#0A3FD1,stroke:#05070C,color:#FFFFFF
  classDef gate fill:#FFD60A,stroke:#05070C,color:#05070C
  classDef stop fill:#FF2D3D,stroke:#05070C,color:#05070C
  class A,B,D,E,G step
  class C,F gate
  class X,Y stop
```

| Step | What happens | With |
|---|---|---|
| **1 · Topic** | Six different formats a week, chosen from what viewers actually watched | YouTube Analytics |
| **2 · Script** | Structured JSON, scene by scene, checked by the format's validator | Python |
| **3 · Facts** | Every claim and figure is looked up; game claims need a verbatim quote | Sources |
| **4 · Voice** | One continuous take with a timestamp for every word | ElevenLabs, local backup voice |
| **5 · Render** | 1080×1920, 62-90 s, drawn by code: look, objects, captions, cursor, sound | Remotion |
| **6 · Quality** | Length, codec, loudness, dead air and subtitle limits, measured on the final file | ffmpeg |
| **7 · Publish** | Tuesday, Thursday and Saturday, the same minute on both channels, cover attached | YouTube Data API, TikTok Studio |

This is a single-owner automation suite for the official channels: no public accounts, no multi-tenant service, no third-party data processing.

## Twenty formats

<table>
  <tr>
    <td align="center" width="16%"><img src="docs/assets/formats/versus.webp" alt="Cover of a Spec Duel Short" width="100%"><br><b>Spec Duel</b><br><code>versus</code></td>
    <td align="center" width="16%"><img src="docs/assets/formats/whatif.webp" alt="Cover of a What if… Short" width="100%"><br><b>What if…</b><br><code>whatif</code></td>
    <td align="center" width="16%"><img src="docs/assets/formats/decode.webp" alt="Cover of a Decoded Short" width="100%"><br><b>Decoded</b><br><code>decode</code></td>
    <td align="center" width="16%"><img src="docs/assets/formats/tier.webp" alt="Cover of a Tier list Short" width="100%"><br><b>Tier list</b><br><code>tier</code></td>
    <td align="center" width="16%"><img src="docs/assets/formats/myth.webp" alt="Cover of a Myth or fact Short" width="100%"><br><b>Myth or fact</b><br><code>myth</code></td>
    <td align="center" width="16%"><img src="docs/assets/formats/evolution.webp" alt="Cover of a Evolution Short" width="100%"><br><b>Evolution</b><br><code>evolution</code></td>
  </tr>
</table>

<details>
<summary><b>All twenty, by group</b></summary>

| Group | Formats |
|---|---|
| Verdicts and rankings | `myth` · `tier` · `top5` · `versus` · `review` |
| Explainers | `hardware` · `simple` · `eli5` · `decode` · `fix` · `stop` |
| Stories and numbers | `evolution` · `fails` · `numbers` · `priced` · `whatif` · `rumor` · `quiz` |
| News | `news` (Tech Briefing, today's headlines from live RSS feeds) |
| Games | `easter` and the `game` kind: an engineering fact told over real Steam footage |

Each has its own scenes, prompt rules and validator: [guide/formats.md](guide/formats.md).

</details>

## Fifteen looks

Every video happens in one of fifteen living worlds: volcanic glass, a sea by moonlight, a plasma globe, a city at night... Each has its own palette, type and camera, and it is never one of the last three used. On [the site](https://adrlopech.github.io/Silicon-Verdict/formats.html#looks) they follow your pointer.

<p align="center"><a href="https://adrlopech.github.io/Silicon-Verdict/formats.html#looks"><img src="docs/assets/readme/looks.webp" alt="A swatch book of fifteen chips: the same Short in each look, over its own living world, with its colours and its typeface" width="100%"></a></p>

## Quick start

```bash
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
cd remotion_studio && npm install && cd ..
cp .env.example .env        # Gemini, ElevenLabs and YouTube credentials (required); Cloudflare Workers AI is the optional LLM fallback
.venv/bin/python scripts/authenticate_yt.py
.venv/bin/python main.py --motion-format myth --export-only   # a first video, nothing uploaded
```

<details>
<summary><b>Everyday commands</b></summary>

```bash
PYTHONPATH=. .venv/bin/python scripts/genera_batch.py --plan     # plan the week: six videos of six formats (add --date YYYY-MM-DD)
PYTHONPATH=. .venv/bin/python scripts/genera_batch.py            # produce them and schedule them on YouTube; then schedule TikTok (see the guide)
.venv/bin/python main.py --motion-format any                     # one video of a weighted random format
.venv/bin/python scripts/upload_existing.py "<video.mp4>"        # upload a rendered video (sets its cover as thumbnail)
.venv/bin/python scripts/report_retention.py                     # real YouTube retention by video, format and look
.venv/bin/python scripts/cleanup.py                              # wipe generated output ("limpieza")
.venv/bin/python main.py help                                    # command reference
```

</details>

<details>
<summary><b>Tests and checks</b></summary>

```bash
.venv/bin/python -m pytest && .venv/bin/ruff check .
cd remotion_studio && npx tsc --noEmit -p .
python3 docs/check_portal.py
```

GitHub Actions (`.github/workflows/ci.yml`) runs lint, tests, the TypeScript check and the portal link check on every push and pull request.

</details>

## Documentation

All of it lives in [`guide/`](guide/README.md):

| Page | Contents |
|---|---|
| [Quick start](guide/quick-start.md) | Install, keys, first video |
| [Daily workflow](guide/daily-workflow.md) | `genera`: plan, produce, schedule, retry, clean up |
| [Formats](guide/formats.md) | The 20 formats and what their validators demand |
| [Pipeline](guide/pipeline.md) | Script, fact-check, voice, render, sound, QA, cover, files |
| [Motion engine](guide/motion-engine.md) | Scenes, looks, camera, stage visuals, cursor, UI presets, retention rules |
| [Game videos](guide/games.md) | Footage, dossiers, one-use ledger |
| [Voice](guide/voice.md) | Narrator rotation, ElevenLabs, local backup |
| [Publishing](guide/publishing.md) | YouTube OAuth and uploads, TikTok Studio steps, hours, hashtags |
| [Analytics](guide/analytics.md) | Reading the numbers, how `genera` chooses formats and hours |
| [Development](guide/development.md) | Tests, CI, repository map, troubleshooting |

Instructions for the AI assistant that operates the repository: [`CLAUDE.md`](CLAUDE.md) (Claude Code).

## Privacy & platform compliance

Silicon Verdict follows the **TikTok Developer Terms of Service**, **TikTok Partner Policies** and the **Google API Services User Data Policy**.

* **No user data collected**: no personal data, IP addresses or browsing behavior of visitors or viewers is collected, tracked, sold or profiled.
* **No tracking**: the web portal uses no tracking pixels, advertising trackers or fingerprinting.
* **Local credentials**: API keys and OAuth tokens (TikTok, YouTube) stay in local, git-ignored files.
* **API use**: the TikTok Content Posting API and YouTube Data API are used only to publish authorized videos to the official channels; no profiles, comments or audience data are scraped or stored.

Full documents: [Terms of Service](https://adrlopech.github.io/Silicon-Verdict/terms.html) • [Privacy Policy](https://adrlopech.github.io/Silicon-Verdict/privacy.html)

## Trademark & fair use notice

Product names, logos, hardware architectures and game titles mentioned in the content (including AMD, NVIDIA, Intel, Ryzen, GeForce,
Cyberpunk 2077, Starfield, Baldur's Gate 3, Steam) belong to their respective owners. Their appearance implies no affiliation,
sponsorship or endorsement. Analysis and commentary are produced independently for educational and informational purposes under nominative fair use;
game screenshots and trailer clips come from official Steam store pages and are credited in each video description.

## Contact & official links

* **Web Portal**: [https://adrlopech.github.io/Silicon-Verdict/](https://adrlopech.github.io/Silicon-Verdict/)
* **Video library**: [every Short with its answer in writing and its sources](https://adrlopech.github.io/Silicon-Verdict/library.html)
* **Official TikTok**: [@siliconverdict](https://www.tiktok.com/@siliconverdict)
* **Official YouTube**: [@SiliconVerdictHQ](https://www.youtube.com/@SiliconVerdictHQ)
* **Developer & Contact Email**: `imnotchego@gmail.com`

---

<p align="center">
  <sub>&copy; 2026 Silicon Verdict. All rights reserved.</sub>
</p>
