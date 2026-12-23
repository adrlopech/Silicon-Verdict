from services.motion_generator import _norm, looks_english, quote_supported

FACTS = _norm("The game's engine streams the open world from the SSD in small chunks, so the player never sees a loading screen while driving.")


def test_english_passes():
    assert looks_english("Your SSD is much faster than a hard drive because it has no moving parts.")


def test_spanish_is_rejected():
    assert not looks_english("Tu disco duro es mucho más lento que el SSD porque tiene partes móviles.")


def test_accents_rejected_even_when_short():
    assert not looks_english("¿Qué es esto?")


def test_exact_quote_supported():
    assert quote_supported("streams the open world from the SSD in small chunks", FACTS)


def test_small_difference_tolerated():
    assert quote_supported("streams the open world from the SSD in small chunk", FACTS)


def test_invented_quote_rejected():
    assert not quote_supported("the engine renders every frame on a quantum computer", FACTS)


def test_too_short_quote_rejected():
    assert not quote_supported("open world", FACTS)


# ---- fix / decode formats (niche research, Nov 2026) ----
from services.motion_generator import FORMAT_RULES, FORMATS, MotionProject, MotionSceneModel, make_validator  # noqa: E402

_NARR = "So your computer behaves differently once this one setting is changed, and you will notice it quickly."
_TYPES = ["bigText", "textWithAccent", "codeBlock", "textWithAccent", "list", "bigText", "textWithAccent", "codeBlock", "bigText", "textWithAccent", "list", "bigText", "outro"]


def _project(fmt, cursors, types=_TYPES):
    scenes = []
    for i, t in enumerate(types):
        extra = {}
        if t == "codeBlock":
            extra["code"] = ["Settings > System", "Display"]
        if t == "list":
            extra["items"] = ["First step", "Second step"]
        scenes.append(MotionSceneModel(type=t, text="Short line", accentText="Key word" if t in ("textWithAccent", "outro") else None,
                                       narration=_NARR, durationInFrames=90, cursor=cursors.get(i), **extra))
    return MotionProject(topic="t", screen_title="Test", title="A test title #siliconverdict #tech", description="One. Two.", tags=["a"] * 6,
                         pinned_comment="Why?", scenes=scenes, format=fmt)


def test_new_formats_are_registered():
    for name in ("fix", "decode"):
        assert name in FORMATS and name in FORMAT_RULES


def test_fix_format_passes_with_steps_and_cursor():
    assert make_validator(None, None, "fix")(_project("fix", {2: "click", 4: "click", 7: "click"})) == []


def test_fix_format_needs_a_codeblock():
    types = [t if t != "codeBlock" else "textWithAccent" for t in _TYPES]
    types = ["bigText", "textWithAccent", "list", "textWithAccent", "list", "bigText", "textWithAccent", "list", "bigText", "textWithAccent", "list", "bigText", "outro"]
    problems = make_validator(None, None, "fix")(_project("fix", {2: "drag", 4: "drag"}, types))
    assert any("codeBlock" in p for p in problems)


def test_fix_format_needs_the_cursor_twice():
    problems = make_validator(None, None, "fix")(_project("fix", {2: "click"}))
    assert any("pointer" in p for p in problems)


def test_decode_format_needs_a_select_cursor():
    assert any("select" in p for p in make_validator(None, None, "decode")(_project("decode", {4: "drag"})))
    assert make_validator(None, None, "decode")(_project("decode", {0: "select", 4: "drag"})) == []


# ---- retention rules (content style study, Nov 2026) ----
from services.motion_generator import FORMAT_WEIGHTS, retention_problems  # noqa: E402

_COLD = "Your three nanometer chip has no three nanometer part inside."
_LOOP = "And the last step is the one most people skip."


def _retention_project(narrations, types=None, pinned="Team A or team B? Reply with one word."):
    types = types or ["bigText", "counter", "textWithAccent", "list", "bigText", "codeBlock", "outro"]
    scenes = []
    for t, narr in zip(types, narrations):
        extra = {"value": 5} if t == "counter" else {"items": ["A one", "B two"]} if t == "list" else {"code": ["a = 1", "b = 2"]} if t == "codeBlock" else {}
        scenes.append(MotionSceneModel(type=t, text="Short line", narration=narr, durationInFrames=90, **extra))
    return MotionProject(topic="t", screen_title="Test", title="A test title #siliconverdict #tech", description="One. Two.", tags=["a"] * 6, pinned_comment=pinned, scenes=scenes)


def _narrs(**override):
    base = [_COLD, "Five of them stack up, and that changes the picture quite a lot.", _LOOP, "Each step adds a little more to the pile of evidence here.",
            "Together they explain why the number on the box is misleading.", "Here is the label broken down into its parts for you.", "Is it team A or team B?"]
    for k, v in override.items():
        base[int(k[1:])] = v
    return base


def test_retention_passes_a_cold_open_with_a_loop_and_breaks():
    assert retention_problems(_retention_project(_narrs())) == []


def test_retention_rejects_a_greeting_hook():
    assert any("cold open" in p for p in retention_problems(_retention_project(_narrs(n0="So today we look at why your chip name is misleading."))))


def test_retention_rejects_a_hook_that_announces_the_list():
    assert any("cold open" in p for p in retention_problems(_retention_project(_narrs(n0="Here are five reasons your gaming PC is so loud."))))


def test_retention_rejects_a_long_hook():
    long_hook = "Your chip is called three nanometer but nothing inside it measures three nanometers and that surprises almost every single person."
    assert any("words" in p for p in retention_problems(_retention_project(_narrs(n0=long_hook))))


def test_retention_needs_an_open_loop():
    assert any("open loop" in p for p in retention_problems(_retention_project(_narrs(n2="Each step adds a little more to the pile of evidence here."))))


def test_retention_rejects_three_headlines_in_a_row():
    types = ["bigText", "textWithAccent", "bigText", "list", "counter", "codeBlock", "outro"]
    assert any("headline" in p for p in retention_problems(_retention_project(_narrs(), types)))


def test_retention_is_off_by_default_and_on_when_asked():
    greeting = _retention_project(_narrs(n0="So today we look at why your chip name is misleading."))
    assert not any("cold open" in p for p in make_validator(None, None, None)(greeting))
    assert any("cold open" in p for p in make_validator(None, None, None, retention=True)(greeting))


def test_number_formats_are_weighted_above_the_stalled_ones():
    assert min(FORMAT_WEIGHTS[f] for f in ("whatif", "versus", "evolution", "fix", "decode")) > max(FORMAT_WEIGHTS[f] for f in ("myth", "tier"))


def test_retention_needs_a_two_option_vote():
    open_question = _narrs(n6="What do you think about it? Tell me below.")
    assert any("two-option vote" in p for p in retention_problems(_retention_project(open_question)))
    assert any("pinned_comment" in p for p in retention_problems(_retention_project(_narrs(), pinned="What do you think?")))


# ---- numbered series, sound design, voice rotation ----
from types import SimpleNamespace  # noqa: E402

from services.motion_pipeline import RISER_TYPES, narrator_voice, sound_cues  # noqa: E402
from services.series import SERIES, apply_series, joined_hashtag, next_number  # noqa: E402


def _series_project(fmt="fix", title="Monitor Stuck at 60 Hz in Windows #siliconverdict #monitor #windows"):
    p = _retention_project(_narrs())
    p.format, p.title, p.tags = fmt, title, ["siliconverdict", "monitor"]
    return p


def test_series_title_leads_with_the_search_phrase_and_hashtags_leave_it():
    p = _series_project()
    assert apply_series(p, number=7) == "Fix It Now #7"
    assert p.title == "Monitor Stuck at 60 Hz in Windows | Fix It Now #7"
    assert p.scenes[0].kicker == "fix it now #7" and "fixitnow" in p.tags and "windows" in p.tags
    assert "Part of the Fix It Now series." in p.description and p.description.rstrip().endswith("#siliconverdict #monitor #windows #fixitnow")


def test_series_is_idempotent_and_skips_formats_without_one():
    p = _series_project()
    apply_series(p, number=1)
    assert apply_series(p, number=2) is None and p.title.count("#1") == 1
    assert apply_series(_series_project(fmt="hardware2")) is None


def test_series_renumbers_a_hand_written_label():
    p = _series_project(fmt="simple", title="Everyday Tech #6: Why Your Phone Dies Faster in the Cold #siliconverdict #battery")
    apply_series(p, number=8)
    assert p.title == "Why Your Phone Dies Faster in the Cold | Everyday Tech #8"


def test_series_name_already_leading_is_not_repeated():
    p = _series_project(fmt="top5", title="Top 5 Free Ways to Speed Up a Slow PC #siliconverdict #pctips")
    apply_series(p, number=4)
    assert p.title == "Top 5 Free Ways to Speed Up a Slow PC" and p.scenes[0].kicker == "top 5 #4"


def test_series_title_stays_within_the_limit():
    p = _series_project(title="A very long title that keeps going and going about a monitor and its refresh rate in Windows and beyond #siliconverdict #monitor #windows")
    apply_series(p, number=123)
    assert len(p.title) <= 100 and p.title.endswith("| Fix It Now #123") and "#monitor" not in p.title


def test_series_number_follows_the_highest_published_number(tmp_db):
    from services.history import record_short_history
    assert next_number("fix", titles=[]) == 1
    for topic in ("a", "a", "b"):  # older histories without numbers: different topics
        record_short_history(0, "motion_graphics", "t", "none", topic=topic, title=topic, video_id="x", category="MOTION GRAPHICS FIX")
    assert next_number("fix", titles=[]) == 3
    # the channel's titles decide: a gap or a repeated number never comes back
    assert next_number("decode", titles=["Decoded #9: What Does Ryzen 7 7800X3D Mean?", "DDR5 Explained | Decoded #4"]) == 10
    assert next_number("simple", titles=["Everyday Tech #6: A", "Everyday Tech #6: B"]) == 7


def test_every_series_has_a_one_word_hashtag():
    for name, tag in SERIES.values():
        assert tag.isalnum() and tag == tag.lower() and name


def test_hashtags_are_joined_words():
    assert joined_hashtag("tech explained") == "#techexplained" and joined_hashtag("#3D V-Cache") == "#3DVCache"


def test_sound_cues_hit_first_riser_before_reveals_hit_on_flash():
    kinds = ["bigText", "textWithAccent", "counter", "list", "flash", "versus", "outro"]
    starts = [0, 100, 200, 300, 400, 500, 600]
    cues = sound_cues(starts, kinds)
    assert ("sfx_hit.wav", 0.05, "first") in cues
    assert ("sfx_riser.wav", 200 / 30 - 0.95, "riser") in cues and ("sfx_hit.wav", 400 / 30, "flash") in cues
    assert sound_cues(starts, None) == []


def test_sound_cues_cap_the_risers():
    kinds = ["bigText"] + ["verdict"] * 9 + ["outro"]
    cues = sound_cues([i * 100 for i in range(len(kinds))], kinds)
    assert sum(1 for c in cues if c[2] == "riser") == 4 and "verdict" in RISER_TYPES


def test_narrator_rotates_by_format_and_can_be_turned_off(monkeypatch):
    from config.settings import settings
    daniel, adam, liam = settings.ELEVENLABS_VOICE_1, settings.ELEVENLABS_VOICE_2, settings.ELEVENLABS_VOICE_3
    voice = lambda fmt, kind="curiosity": narrator_voice(SimpleNamespace(format=fmt, kind=kind))  # noqa: E731
    monkeypatch.setattr(settings, "MOTION_VOICE_ROTATION", True)
    assert (voice("decode"), voice(None), voice("versus"), voice("myth"), voice("fix"), voice("whatif")) == (liam, liam, adam, adam, liam, liam)
    assert daniel not in {voice(f) for f in (None, 'hardware', 'evolution', 'decode', 'versus', 'myth', 'tier', 'whatif', 'fix', 'simple', 'easter')}  # Daniel is retired
    assert voice("decode", "game") == liam
    monkeypatch.setattr(settings, "MOTION_VOICE_ROTATION", False)
    assert voice("decode") == liam


# ---- the pointer only does things that mean something ----
from services.motion_generator import CURSOR_ACTIONS, assign_cursors, sanitize_cursors  # noqa: E402
from services.motion_pipeline import cursor_cues  # noqa: E402


def _scenes(types, cursors):
    out = []
    for i, t in enumerate(types):
        out.append(MotionSceneModel(type=t, text="Short line", accentText="Key word", narration=_NARR, durationInFrames=90, cursor=cursors.get(i),
                                    **({"items": ["A one", "B two"]} if t == "list" else {"code": ["a = 1", "b = 2"]} if t == "codeBlock" else {"value": 5} if t == "counter" else {})))
    return out


def test_old_actions_are_gone():
    assert set(CURSOR_ACTIONS) == {"click", "select", "drag", "toggle"}


def test_tab_hover_busy_and_idle_are_dropped():
    sc = _scenes(["bigText", "textWithAccent", "counter", "list", "bigText", "textWithAccent"], {0: "tab", 1: "hover", 2: "busy", 3: "idle"})
    sanitize_cursors(sc, None)
    assert [x.cursor for x in sc] == [None] * 6


def test_actions_only_stay_where_they_mean_something():
    sc = _scenes(["bigText", "list", "counter", "progressBar", "textWithAccent", "codeBlock", "tier"], {0: "select", 1: "drag", 2: "click", 3: "drag", 4: "click", 5: "click"})
    sanitize_cursors(sc, None)
    assert sc[0].cursor == "select"  # a headline's phrase can be selected
    assert sc[1].cursor is None  # nothing to pull in a list
    assert sc[2].cursor is None  # clicking a number means nothing
    assert sc[3].cursor == "drag"  # the bar's knob
    assert sc[4].cursor is None or sc[4].cursor == "select"  # a click on a headline becomes a selection (when the spacing allows it)
    assert sc[5].cursor == "click"  # the setting in a code panel


def test_pointer_scenes_keep_their_distance_and_budget():
    sc = _scenes(["bigText"] * 1 + ["progressBar", "textWithAccent", "progressBar", "textWithAccent", "progressBar", "textWithAccent", "progressBar"], {i: "drag" if i % 2 else "select" for i in range(8)})
    sanitize_cursors(sc, None)
    idx = [i for i, x in enumerate(sc) if x.cursor]
    assert len(idx) <= 3 and all(b - a >= 2 for a, b in zip(idx, idx[1:]))


def test_a_toggle_is_only_for_the_first_scene():
    sc = _scenes(["bigText", "textWithAccent"], {0: "toggle", 1: "toggle"})
    sanitize_cursors(sc, None)
    assert sc[0].cursor == "toggle" and sc[0].toggle == "airplane" and sc[1].cursor is None


def test_assign_gives_decode_its_select_and_fix_its_clicks():
    types = ["bigText", "textWithAccent", "codeBlock", "textWithAccent", "list", "bigText", "outro"]
    sc = _scenes(types, {})
    assign_cursors(sc, "decode")
    assert sc[0].cursor == "select" and "click" in [x.cursor for x in sc]
    sc = _scenes(types, {})
    assign_cursors(sc, "fix")
    assert [x.cursor for x in sc].count("click") == 2


def test_assign_carries_tier_chips_and_pulls_bars():
    sc = _scenes(["bigText", "tier", "tier", "tier", "tier", "textWithAccent", "outro"], {})
    assign_cursors(sc, "tier")
    assert {x.cursor for x in sc if x.cursor} == {"drag"}
    sc = _scenes(["bigText", "textWithAccent", "progressBar", "list", "outro"], {})
    assign_cursors(sc, None)
    assert sc[2].cursor == "drag"


def test_select_cue_is_the_moment_the_key_word_is_spoken():
    sc = _scenes(["bigText", "textWithAccent"], {1: "select"})
    sc[1].accentText = "Key word"
    project = SimpleNamespace(scenes=sc)
    words = [{"word": w, "start": 1.0 + i * 0.4, "end": 1.3 + i * 0.4} for i, w in enumerate("Your first line".split())] \
        + [{"word": w, "start": 3.0 + i * 0.4, "end": 3.3 + i * 0.4} for i, w in enumerate("This is the key word here".split())]
    cursor_cues(project, words, [3, 6], [0.0, 2.8])
    assert sc[1].cursorCue == round(3.0 + 3 * 0.4 - 2.8, 2)  # "key" is the 4th word of the second scene
    assert sc[0].cursorCue is None


# ---- ui presets: 20 drawn interfaces the pointer uses ----
import json  # noqa: E402
from pathlib import Path  # noqa: E402

from services.motion_generator import MAX_UI_SCENES, UI_FORMATS_OFF, UI_PRESETS, _ui_problems, ui_rules  # noqa: E402

SAMPLE_UI = Path(__file__).resolve().parent.parent / "remotion_studio" / "src" / "motion" / "sample_ui.json"


def _ui(preset, **kw):
    base = dict(type="ui", preset=preset, text="Short headline", narration=_NARR, durationInFrames=150)
    base.update(kw)
    return MotionSceneModel(**base)


def _bare(*scenes):
    return SimpleNamespace(scenes=list(scenes))


def test_there_are_twenty_presets_and_the_prompt_lists_them_all():
    assert len(UI_PRESETS) == 20
    rules = ui_rules()
    assert all(name in rules for name in UI_PRESETS) and all(spec["action"] in ("select", "drag", "click") for spec in UI_PRESETS.values())


def test_the_sample_has_one_valid_scene_per_preset():
    scenes = [MotionSceneModel(**x) for x in json.loads(SAMPLE_UI.read_text(encoding="utf-8"))["scenes"]]
    assert {s.preset for s in scenes} == set(UI_PRESETS)
    for s in scenes:
        problems = [p for p in _ui_problems(_bare(s), None) if "mentioned in that scene" not in p]  # the sample's narration is a placeholder
        assert problems == [], (s.preset, problems)


def test_ui_scene_checks():
    ok = _ui("display", items=["60 Hz", "144 Hz"], value=2)
    assert _ui_problems(_bare(ok), None) == []
    assert any("preset" in p for p in _ui_problems(_bare(_ui("nope")), None))
    assert any("value" in p for p in _ui_problems(_bare(_ui("display", items=["60 Hz", "144 Hz"], value=5)), None))
    assert any("accentText" in p for p in _ui_problems(_bare(_ui("bios", items=["A|1", "B|2", "C|3"], value=1)), None))
    assert any("two different slots" in p for p in _ui_problems(_bare(_ui("dimm", items=["A1", "A2", "B1", "B2"], leftValue=2, rightValue=2)), None))
    assert any("add up to 100" in p for p in _ui_problems(_bare(_ui("diskbar", items=["Games|50", "Apps|20", "Free|10"], value=30, leftValue=1, rightValue=2)), None))
    assert any("unit" in p for p in _ui_problems(_bare(_ui("partpicker", items=["Board|B650", "CPU|empty"], value=2, accentText="Chip", leftValue=0)), None))


def test_ui_scenes_are_limited_and_spaced():
    d = _ui("display", items=["60 Hz", "144 Hz"], value=2)
    assert any("at most" in p for p in _ui_problems(_bare(d, d, d), None))
    assert any("between them" in p for p in _ui_problems(_bare(d, d), None))
    assert any("no ui scenes" in p for p in _ui_problems(_bare(d), "tier")) and "tier" in UI_FORMATS_OFF and MAX_UI_SCENES == 2


def test_the_preset_decides_the_pointer_action():
    sc = [_ui("display", items=["60 Hz", "144 Hz"], value=2, cursor="hover"), _ui("nope", cursor="click")]
    sanitize_cursors(sc, None)
    assert sc[0].cursor == "click" and sc[1].cursor is None
    sc = [_ui("gamemenu", items=["Shadows|90>40", "Textures|80>80"], value=1, leftValue=60, rightValue=90, cursor="click")]
    sanitize_cursors(sc, None)
    assert sc[0].cursor == "drag"


# ---- more music and effects ----
from services.motion_pipeline import MUSIC_BY_FORMAT, WHOOSHES, music_bed, pointer_moment, scene_audio_info  # noqa: E402

AUDIO = Path(__file__).resolve().parent.parent / "assets" / "audio"


def test_every_music_bed_and_effect_exists():
    beds = {f for opts in MUSIC_BY_FORMAT.values() for f in opts}
    assert len(beds) >= 7 and all((AUDIO / f).is_file() for f in beds)
    assert all((AUDIO / f).is_file() for f in WHOOSHES)
    for cue in ("sfx_click", "sfx_pop", "sfx_tick", "sfx_swish", "sfx_chime", "sfx_error", "sfx_ding", "sfx_boom", "sfx_glitch", "sfx_type", "sfx_sparkle"):
        assert (AUDIO / f"{cue}.wav").is_file(), cue


def test_music_depends_on_the_format_and_is_stable_per_topic():
    assert music_bed("fix", "A topic") == music_bed("fix", "A topic")
    assert music_bed("fix", "x") in MUSIC_BY_FORMAT["fix"] and music_bed("whatif", "x") in MUSIC_BY_FORMAT["whatif"]
    assert {music_bed("fix", f"topic {i}") for i in range(12)} == set(MUSIC_BY_FORMAT["fix"])  # both beds get used
    assert music_bed("unknown", "x") in MUSIC_BY_FORMAT[None]


def test_the_pointer_sounds_follow_what_it_does():
    kinds = ["bigText", "textWithAccent", "ui", "verdict", "counter", "outro"]
    starts = [0, 100, 200, 400, 500, 700]
    info = [{"cursor": None, "dur": 100}, {"cursor": "select", "dur": 100, "cue": None}, {"cursor": "click", "dur": 200, "cue": 2.0}, {"cursor": None, "dur": 100, "verdict": "myth"},
            {"cursor": None, "dur": 200}, {"cursor": None, "dur": 100}]
    cues = sound_cues(starts, kinds, info)
    names = [c[0] for c in cues]
    assert "sfx_swish.wav" in names and "sfx_click.wav" in names and "sfx_error.wav" in names and names.count("sfx_tick.wav") == 5 and "sfx_chime.wav" in names
    click = next(c for c in cues if c[0] == "sfx_click.wav")
    assert click[1] == 200 / 30 + pointer_moment("ui", "click", 200, 2.0) and pointer_moment("ui", "click", 200, 2.0) == (60 - 2) / 30
    assert sound_cues(starts, kinds)[0] == ("sfx_hit.wav", 0.05, "first") and len(sound_cues(starts, kinds)) < len(cues)


def test_the_mix_has_music_effects_and_voice_without_clipping(tmp_path):
    import subprocess

    from services.motion_pipeline import add_sound
    from services.voice import get_ffmpeg_bin

    ff = get_ffmpeg_bin()
    raw = tmp_path / "raw.mp4"
    subprocess.run([ff, "-y", "-f", "lavfi", "-i", "color=c=black:s=320x568:d=6:r=30", "-pix_fmt", "yuv420p", str(raw)], check=True, capture_output=True)
    voice = tmp_path / "v.mp3"
    subprocess.run([ff, "-y", "-f", "lavfi", "-i", "sine=frequency=220:duration=2", str(voice)], check=True, capture_output=True)
    sc = [SimpleNamespace(cursor=c, durationInFrames=90, cursorCue=None, verdict=v) for c, v in ((None, None), ("select", None))]
    out = add_sound(raw, tmp_path / "out.mp4", [0, 90], [(0, voice, 2.0)], lead=0.0, kinds=["bigText", "textWithAccent"], music_file="bed_chill.mp3", info=scene_audio_info(sc))
    log = subprocess.run([ff, "-hide_banner", "-i", str(out), "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    assert "Audio:" in log and float(log.split("max_volume:")[1].split("dB")[0]) < -0.5


# ---- looks, captions and cues (video audit, Nov 2026) ----
import re  # noqa: E402

from services.looks import AFFINITY, AVOID_LAST, LOOKS, choose_look  # noqa: E402
from services.motion_pipeline import build_captions, synthetic_captions  # noqa: E402

LOOKS_TS = Path(__file__).resolve().parent.parent / "remotion_studio" / "src" / "motion" / "looks.ts"


def test_python_and_remotion_agree_on_the_looks():
    ts_names = re.findall(r"^  (\w+): \{ name: '(\w+)'", LOOKS_TS.read_text(encoding="utf-8"), re.M)
    assert {k for k, _ in ts_names} == set(LOOKS) and all(k == n for k, n in ts_names)


def test_every_format_has_valid_affinities():
    assert all(set(v) <= set(LOOKS) for v in AFFINITY.values()) and len(LOOKS) == 15


def test_a_look_is_not_reused_within_the_last_videos():
    seen = []
    for i in range(24):
        look = choose_look("fix", f"topic {i}", recent=seen)
        assert look not in seen[:AVOID_LAST]
        seen.insert(0, look)
    assert len(set(seen)) >= 4  # real variety across many videos of the same format


def test_the_same_topic_gets_the_same_look_and_formats_follow_their_affinity():
    assert choose_look("decode", "RTX", recent=[]) == choose_look("decode", "RTX", recent=[])
    assert all(choose_look("decode", f"t{i}", recent=[]) in AFFINITY["decode"] for i in range(10))


def _voiced(texts):
    sc = [MotionSceneModel(type="textWithAccent", text="Short line", accentText="key phrase", narration=t, durationInFrames=90) for t in texts]
    return sc


def test_captions_follow_the_voice_timing_and_the_accent_cue_is_set():
    sc = _voiced(["The key phrase matters here.", "Then it ends."])
    project = SimpleNamespace(scenes=sc, captions=None)
    words, t = [], 0.0
    for s_ in sc:
        for _ in s_.narration.split():
            words.append({"word": "x", "start": t, "end": t + 0.3})
            t += 0.35
    counts = [len(s_.narration.split()) for s_ in sc]
    cuts = [0.0, counts[0] * 0.35 + 0.2, t + 0.2]
    build_captions(project, words, [s_.narration for s_ in sc], counts, cuts)
    caps = project.captions
    assert [c.w for c in caps[:3]] == ["The", "key", "phrase"] and all(b.s >= a.s for a, b in zip(caps, caps[1:]))
    assert caps[len(caps) - 1].s >= 90  # the second scene starts at frame 90
    assert sc[0].accentCue == round(0.35 - 0.0, 2)  # "key" is the second word, said 0.35 s in


def test_synthetic_captions_for_previews_cover_every_word():
    sc = _voiced(["One two three four five.", "Six seven."])
    project = SimpleNamespace(scenes=sc, captions=None)
    synthetic_captions(project)
    assert len(project.captions) == 7 and sc[0].accentCue is None  # "key" is not in the line, so no cue


def test_to_props_carries_the_look_and_captions():
    p = _retention_project(_narrs())
    p.look = "cobalt"
    synthetic_captions(p)
    props = p.to_props()
    assert props["look"] == "cobalt" and props["captions"] and {"w", "s", "e"} <= set(props["captions"][0])
    p.look, p.captions = None, None
    assert "look" not in p.to_props() and "captions" not in p.to_props()


def test_scenes_must_stay_short_enough_to_keep_the_screen_moving():
    long_line = "This is a very long line that keeps going and going so the screen would sit still for far too long indeed."
    assert any("split it across two scenes" in x for x in retention_problems(_retention_project(_narrs(n1=long_line))))


def test_every_look_is_blue():
    import colorsys

    ts = LOOKS_TS.read_text(encoding="utf-8")
    for name in LOOKS:
        row = re.search(rf"^  {name}: \{{ name: '{name}', accent: '(#\w+)', accent2: '(#\w+)', background: '(#\w+)'", ts, re.M)
        assert row, name
        for hex_ in row.groups():
            r, g, b = (int(hex_[i:i + 2], 16) / 255 for i in (1, 3, 5))
            h, sat, val = colorsys.rgb_to_hsv(r, g, b)
            # the blue family: hue between cyan (170 deg) and indigo (255 deg), or a near-neutral blue-tinted white / black
            assert (170 / 360 <= h <= 255 / 360) or sat < 0.2 or val < 0.1, (name, hex_, round(h * 360), round(sat, 2), round(val, 2))


# ---- callouts, the re-hook and the 60-second floor (audit follow-up) ----
from services.motion_pipeline import MIN_VIDEO_SECONDS, pick_callout, rehook_index  # noqa: E402


def test_callouts_pick_figures_acronyms_and_skip_plain_words():
    assert pick_callout("And the first two digits name the generation, so fifty is newer than forty on 144 Hz panels".split())[0] == "144 Hz"
    assert pick_callout("Inside it a small circuit talks to the RTX card over the bus every single time".split())[0] == "RTX"
    assert pick_callout("it simply keeps going and going without ever stopping for anyone at all today".split()) is None


def test_the_rehook_scene_is_near_the_middle_and_short_videos_have_none():
    starts = [i * 100 for i in range(12)]
    assert rehook_index(starts, [100] * 12) == 6
    assert rehook_index([0, 100, 200, 300], [100] * 4) == -1
    assert 2 <= rehook_index(starts, [100] * 12) <= 9


def test_sound_gets_a_boom_at_the_rehook_scene():
    kinds = ["bigText"] * 12
    starts = [i * 100 for i in range(12)]
    info = [{"cursor": None, "dur": 100} for _ in range(12)]
    cues = sound_cues(starts, kinds, info)
    assert ("sfx_boom.wav", 600 / 30, "rehook") in cues


def test_scenes_of_17_words_still_reach_the_monetisation_floor():
    # 13 scenes x 12-17 words keeps the narration between 150 and 190 words: more than 60 seconds at the natural pace
    words = 13 * 14
    assert 150 <= words <= 190 and words / 2.5 + 13 * 0.3 > MIN_VIDEO_SECONDS - 1


def test_the_functional_colours_are_blue_too():
    ts = (Path(__file__).resolve().parent.parent / "remotion_studio" / "src" / "motion")
    tier = re.search(r"TIER_COLORS[^=]*= (\{[^}]*\})", (ts / "formats.tsx").read_text(encoding="utf-8")).group(1)
    for hex_ in re.findall(r"#[0-9A-Fa-f]{6}", tier) + re.findall(r"(?:myth|fact|partly): \{ label: '[A-Z ]+', color: '(#\w+)'", (ts / "formats.tsx").read_text(encoding="utf-8")):
        r, g, b = (int(hex_[i:i + 2], 16) for i in (1, 3, 5))
        assert b >= max(r, g) - 8 or (g >= r and b >= r), hex_  # blue-dominant: no red, yellow, orange or green


def test_a_busy_mix_is_brought_under_the_peak_limit(tmp_path):
    import subprocess

    from services.motion_pipeline import PEAK_CEILING_DB, _peak_db, add_sound
    from services.voice import get_ffmpeg_bin

    ff = get_ffmpeg_bin()
    raw = tmp_path / "raw.mp4"
    subprocess.run([ff, "-y", "-f", "lavfi", "-i", "color=c=black:s=320x568:d=14:r=30", "-pix_fmt", "yuv420p", str(raw)], check=True, capture_output=True)
    n = 12
    starts = [i * 35 for i in range(n)]  # a cue on almost every beat: the loudest case
    kinds = ["verdict", "counter", "flash", "versus", "counter", "verdict", "ui", "counter", "flash", "versus", "verdict", "outro"]
    info = [{"cursor": "click" if k == "ui" else None, "dur": 35, "cue": None, "verdict": "myth", "callout_at": 0.2} for k in kinds]
    out = add_sound(raw, tmp_path / "out.mp4", starts, None, kinds=kinds, music_file="bed_drive.mp3", info=info)  # unvoiced: effects at their loudest
    assert _peak_db(out) <= PEAK_CEILING_DB + 0.3


# ---- YouTube Analytics client ----
def test_analytics_refuses_a_token_without_the_scopes_and_says_how_to_get_them(tmp_path, monkeypatch):
    import json

    from config.settings import settings
    from services import yt_analytics as ya

    token = tmp_path / "token.json"
    token.write_text(json.dumps({"token": "x", "refresh_token": "y", "client_id": "c", "client_secret": "s", "token_uri": "https://oauth2.googleapis.com/token", "scopes": ["https://www.googleapis.com/auth/youtube.upload"]}))
    monkeypatch.setattr(settings, "YOUTUBE_TOKEN_PATH", str(token))
    try:
        ya._creds()
        raise AssertionError("a token with only the upload scope must be refused")
    except ya.AnalyticsUnavailable as exc:
        assert "yt-analytics.readonly" in str(exc) and "authenticate_yt.py" in str(exc)


def test_retention_reads_the_curve_at_a_point_of_the_video():
    from services.yt_analytics import retention_at

    curve = [1.0 - i / 100 for i in range(101)]
    assert retention_at(curve, 0.2) == curve[20] and retention_at(curve, 0.8) == curve[80] and retention_at([], 0.5) is None


# ---- the banked scripts follow the current style rules ----
def _scene(kind, narration, **kw):
    return {"type": kind, "text": "t", "kicker": "k", "narration": narration, "durationInFrames": 150, **kw}


def test_modernize_adds_an_open_loop_a_vote_and_breaks_a_headline_run():
    from scripts.update_bank_scripts import modernize

    data = {"topic": "x", "format": "classic", "pinned_comment": "Thoughts?", "scenes": [
        _scene("bigText", "Chargers get warm, and that is physics."), _scene("bigText", "The outlet sends alternating current."), _scene("textWithAccent", "A circuit converts it to direct current."),
        _scene("counter", "Roughly ten percent is wasted."), _scene("list", "That waste becomes heat."), _scene("outro", "Is your charger warm? Tell me below.")]}
    changed = modernize(data, {})
    assert {"open loop", "vote", "card"} <= set(changed)
    assert [s["type"] for s in data["scenes"][:3]] == ["bigText", "card", "textWithAccent"]
    assert " or " in data["scenes"][-1]["narration"] and " or " in data["pinned_comment"]
    assert modernize(data, {}) == []  # a second run changes nothing


def test_modernize_keeps_versus_contenders_in_the_vote_and_the_loop_inside_the_pace_limit():
    from scripts.update_bank_scripts import modernize

    long_round = "Round one, graphics power. The PS5 delivers about 10.3 teraflops, while the Series X reaches about 12.2, so Microsoft wins this round."
    data = {"topic": "y", "format": "versus", "pinned_comment": "Who wins?", "scenes": [
        _scene("bigText", "Two consoles, four rounds."), _scene("versus", long_round, left="PS5", right="Series X", leftValue=1, rightValue=2), _scene("versus", "Round two, speed.", left="PS5", right="Series X", leftValue=1, rightValue=2),
        _scene("verdict", "Series X wins."), _scene("verdict", "Close."), _scene("outro", "Who wins?")]}
    modernize(data, {})
    assert "Team PS5 or team Series X?" in data["scenes"][-1]["narration"]
    assert all(len(s["narration"].split()) <= 24 for s in data["scenes"])


def test_every_banked_script_passes_the_retention_rules():
    import glob

    from scripts.update_bank_scripts import BANK, failing

    files = sorted(glob.glob(str(BANK / "*" / "*.json")))
    if not files:
        return  # the bank is git-ignored: nothing to check on a fresh clone
    bad = [(Path(f).stem, failing(json.loads(Path(f).read_text(encoding="utf-8")))[0][:60]) for f in files if failing(json.loads(Path(f).read_text(encoding="utf-8")))]
    assert not bad, bad[:5]


# ---- nine newer formats (Nov 2026): top5, eli5, fails, numbers, quiz, stop, rumor, review and the news bulletin ----
NEW_FORMATS = ("top5", "eli5", "fails", "numbers", "quiz", "stop", "rumor", "review", "news")


def test_new_formats_are_fully_registered():
    from services.looks import AFFINITY
    from services.motion_generator import FORMAT_WEIGHTS
    from services.motion_pipeline import MUSIC_BY_FORMAT, VOICE_BY_FORMAT
    from services.series import SERIES
    for f in NEW_FORMATS:
        assert f in FORMATS and f in FORMAT_RULES and f in SERIES and f in AFFINITY and f in MUSIC_BY_FORMAT and f in VOICE_BY_FORMAT
    assert "news" not in FORMAT_WEIGHTS  # the bulletin is a section of its own: never picked at random


def _fmt_project(fmt, specs):
    scenes = [MotionSceneModel(type=t, text="Short line", narration=_NARR, durationInFrames=90, **extra) for t, extra in specs]
    return MotionProject(topic="t", screen_title="Test", title="A test title #siliconverdict #tech", description="One. Two.", tags=["a"] * 6, pinned_comment="Why?", scenes=scenes, format=fmt)


def test_top5_needs_ranks_in_countdown_order():
    ok = _fmt_project("top5", [("bigText", {})] + [("rank", {"value": v}) for v in (5, 4, 3, 2, 1)] + [("outro", {})])
    bad = _fmt_project("top5", [("bigText", {})] + [("rank", {"value": v}) for v in (1, 2, 3, 4, 5)] + [("outro", {})])
    assert not any("rank" in p for p in __import__("services.motion_generator", fromlist=["_format_problems"])._format_problems(ok, "top5"))
    assert any("5, 4, 3, 2, 1" in p for p in __import__("services.motion_generator", fromlist=["_format_problems"])._format_problems(bad, "top5"))


def test_quiz_scenes_need_three_options_and_a_correct_one():
    from services.motion_generator import _format_problems
    good = _fmt_project("quiz", [("bigText", {}), ("quiz", {"items": ["a", "b", "c"], "value": 2}), ("card", {}), ("quiz", {"items": ["a", "b", "c"], "value": 3}), ("outro", {})])
    bad = _fmt_project("quiz", [("bigText", {}), ("quiz", {"items": ["a", "b"], "value": 5}), ("quiz", {"items": ["a", "b", "c"], "value": 1}), ("outro", {})])
    assert not _format_problems(good, "quiz")
    assert any("exactly 3 options" in p for p in _format_problems(bad, "quiz")) and any("correct option" in p for p in _format_problems(bad, "quiz"))


def test_news_needs_headlines_with_an_outlet_and_only_in_news():
    from services.motion_generator import _format_problems
    heads = [("headline", {"kicker": "THE VERGE"}), ("card", {})] * 3
    assert not _format_problems(_fmt_project("news", [("bigText", {})] + heads + [("outro", {})]), "news")
    assert any("outlet" in p for p in _format_problems(_fmt_project("news", [("bigText", {})] + [("headline", {})] * 3 + [("outro", {})]), "news"))
    assert any("only to the news" in p for p in _format_problems(_fmt_project("myth", [("bigText", {}), ("headline", {"kicker": "X"}), ("outro", {})]), "myth"))


def test_review_ends_in_a_buy_wait_skip_verdict():
    from services.motion_generator import _format_problems
    ok = _fmt_project("review", [("bigText", {}), ("list", {"items": ["a", "b"]}), ("counter", {"value": 3}), ("list", {"items": ["a", "b"]}), ("verdict", {"verdict": "wait", "accentText": "Next gen is close"}), ("outro", {})])
    assert not _format_problems(ok, "review")
    wrong = _fmt_project("review", [("bigText", {}), ("list", {"items": ["a", "b"]}), ("list", {"items": ["a", "b"]}), ("verdict", {"verdict": "myth", "accentText": "x"}), ("outro", {})])
    assert any("buy, wait or skip" in p for p in _format_problems(wrong, "review"))


def test_tech_news_ranks_widely_covered_stories_first_and_reads_text():
    from datetime import datetime, timezone
    from services.tech_news import build_source_text, cluster
    now = datetime(2026, 11, 15, 12, tzinfo=timezone.utc)
    mk = lambda o, t, s="Summary here.": {"outlet": o, "title": t, "summary": s, "when": now}  # noqa: E731
    items = [mk("A", "Nvidia faces new chip export probe in Asia"), mk("B", "New probe into Nvidia chip exports opens in Asia"), mk("C", "Tiny gadget gets a firmware update"),
             mk("A", "SpaceX catches Starship booster with chopsticks again"), mk("D", "Starship booster caught by SpaceX chopsticks"), mk("A", "Pentagon tests robot packs"), mk("B", "Linux kernel adds a rust driver")]
    groups = cluster(items)
    assert len(groups[0]["outlets"]) == 2 and len(groups[1]["outlets"]) == 2
    text = build_source_text(items=items, now=now)
    assert "Story 1 (reported by" in text and "chip" in text.lower()


def test_priced_format_and_new_scene_types():
    import json
    from pathlib import Path
    from services.motion_generator import FORMATS, MotionProject, make_validator
    assert "priced" in FORMATS
    d = json.loads((Path(__file__).resolve().parent.parent / "data" / "scripts" / "sample_priced.json").read_text(encoding="utf-8"))
    p = MotionProject.model_validate(d)
    assert make_validator(fmt="priced", retention=True)(p) == []
    assert p.series_label == "Priced In"
    p.scenes[2].unit = "other cards"  # the unit must be the same in every units scene
    assert any("SAME name" in x for x in make_validator(fmt="priced", retention=True)(p))
    d2 = json.loads((Path(__file__).resolve().parent.parent / "data" / "scripts" / "sample_split.json").read_text(encoding="utf-8"))
    assert make_validator(fmt="versus", retention=True)(MotionProject.model_validate(d2)) == []
    d2["format"] = "myth"
    assert any("split scenes belong" in x for x in make_validator(fmt="myth", retention=True)(MotionProject.model_validate(d2)))


def test_every_visual_option_a_look_asks_for_is_implemented():
    """A look has a world (its living background) and names a caption style, decor and transitions; each must have code behind it, or the video would silently fall back to the default."""
    src = LOOKS_TS.read_text(encoding="utf-8")
    motion = LOOKS_TS.parent
    read = lambda name: (motion / name).read_text(encoding="utf-8")  # noqa: E731
    worlds = read("worlds.ts")
    for look in LOOKS:
        assert f"\nconst {look}: World = " in worlds and f"\n  {look}: ['#" in worlds, look
    for cap in set(re.findall(r"captions: '(\w+)'", src)) - {"plain", "oneword", "twotone"}:
        assert f"style === '{cap}'" in read("captions.tsx"), cap
    for decor in set(re.findall(r"decor: '(\w+)'", src)) - {"none", "dimension"}:
        assert f"look.decor === '{decor}'" in read("decor.tsx"), decor
    trans = read("transitions.ts")
    for name in {t for group in re.findall(r"transitions: \[([^\]]*)\]", src, re.S) for t in re.findall(r"'(\w+)'", group)}:
        assert f"  {name}: (p" in trans, name
    for fx in re.findall(r"'(\w+)'", re.search(r"BIG_FX: BigFxName\[\] = \[([^\]]*)\]", read("anim.ts")).group(1)):
        assert f"name === '{fx}'" in read("bigfx.tsx") or fx == "frameDraw", fx
    for rv in re.findall(r"'(\w+)'", re.search(r"REVEALS: Reveal\[\] = \[([^\]]*)\]", read("anim.ts")).group(1)):
        assert f"mode === '{rv}'" in read("reveal.tsx") or rv == "pop", rv
    for mv in re.findall(r"'(\w+)'", re.search(r"CAMERA_MOVES: CameraMove\[\] = \[([^\]]*)\]", read("anim.ts")).group(1)):
        assert f"{mv}: `" in read("MotionGraphic.tsx"), mv


def test_tier_scene_with_a_price_ticks_while_the_price_counts_up():
    from services.motion_pipeline import sound_cues
    plain = [c for c in sound_cues([0], ["tier"], [{"cursor": None, "dur": 170, "price": False}]) if c[2] == "tick"]
    priced = [c for c in sound_cues([0], ["tier"], [{"cursor": None, "dur": 170, "price": True}]) if c[2] == "tick"]
    assert not plain and len(priced) == 4


def test_vote_options_come_from_the_pinned_comment():
    from services.motion_generator import vote_options
    assert vote_options("5060 Ti or 5080? Reply with one word.") == ["5060 Ti", "5080"]
    assert vote_options("Did that surprise you? Reply SURPRISED or KNEW IT.") == ["Surprised", "Knew it"]
    assert vote_options("Would you prefer seamless worlds or short loads?") is None
    assert vote_options("Do you use wireless headphones for gaming calls, or do you switch to a wired mic?") is None
    assert vote_options("") is None
    assert vote_options("USB 3.2 or USB4? Reply with one word.") == ["USB 3.2", "USB4"]  # a model name with digits keeps its capitals


def test_vote_outro_asks_for_the_pick_and_ends_on_the_question():
    from types import SimpleNamespace as NS
    from services.motion_generator import VOTE_ACCENT, VOTE_TITLE, add_vote_items
    outro = NS(type="outro", text="STAY CURIOUS", accentText="Follow for more", items=None, narration="Follow for more tech. USB 3.2 or USB4?")
    add_vote_items(NS(scenes=[outro], pinned_comment="USB 3.2 or USB4? Reply with one word."))
    assert outro.items == ["USB 3.2", "USB4"] and (outro.text, outro.accentText) == (VOTE_TITLE, VOTE_ACCENT)
    assert outro.narration == "USB 3.2 or USB4?"
    plain = NS(type="outro", text="Stay curious", accentText="Follow for more", items=None, narration="Follow for more tech.")
    add_vote_items(NS(scenes=[plain], pinned_comment="What do you think?"))
    assert plain.text == "Stay curious" and plain.narration == "Follow for more tech."  # no vote: nothing changes


def test_tier_scenes_need_the_figure_they_are_ranked_by():
    from types import SimpleNamespace as NS
    from services.motion_generator import _needs_tier
    def tier(items, value, unit, narration):
        return NS(type="tier", items=items, value=value, unit=unit, narration=narration)
    letters = ["F", "D", "C", "B", "A", "S"]
    boards = [[f"{letters[k]}|item {k}" for k in range(n + 1)] for n in range(6)]
    good = [(i, tier(b, 480, "Mbps", "It tops out at four hundred eighty megabits.")) for i, b in enumerate(boards, 2)]
    assert _needs_tier(None, None, good) == []
    bare = [(i, tier(b, None, None, "It is slow.")) for i, b in enumerate(boards, 2)]
    assert any("needs `value`" in p for p in _needs_tier(None, None, bare))


def test_accent_that_repeats_the_headline_is_taken_out_of_the_headline():
    from types import SimpleNamespace as NS
    from services.motion_generator import fix_duplicate_accents
    scenes = [NS(type="textWithAccent", text="Check before you believe", accentText="believe"), NS(type="textWithAccent", text="Always state units", accentText="always"),
              NS(type="textWithAccent", text="Cache beats cores", accentText="for gaming"), NS(type="bigText", text="Servers", accentText="servers")]
    fix_duplicate_accents(scenes)
    assert [s.text for s in scenes] == ["Check before you", "state units", "Cache beats cores", "Servers"]


def test_generic_closing_vote_is_rejected_by_the_style_check():
    from services.motion_generator import GENERIC_CLOSER, BAD_OPENER
    assert GENERIC_CLOSER.search("Did that surprise you, or did you know it? Tell me below, and follow for more.")
    assert not GENERIC_CLOSER.search("Follow for more tech. Team DDR4 or team DDR5?")
    assert BAD_OPENER.search("Let us test five beliefs.") and not BAD_OPENER.search("Five beliefs, one is wrong.")


def test_tier_s_item_must_be_revealed_last_and_teased_until_then():
    from types import SimpleNamespace as NS
    from services.motion_generator import _needs_tier, mark_tier_teasers
    def tier(items):
        return NS(type="tier", items=items, value=480, unit="Mbps", narration="About four hundred eighty megabits.", tease=None)
    order = ["F|a", "D|b", "C|c", "B|d", "A|e", "S|f"]
    good = [tier(order[:n + 1]) for n in range(6)]
    assert _needs_tier(None, None, list(enumerate(good, 2))) == []
    swapped = ["F|a", "D|b", "C|c", "B|d", "S|f", "A|e"]
    bad = [tier(swapped[:n + 1]) for n in range(6)]
    assert any("LAST tier scene" in p for p in _needs_tier(None, None, list(enumerate(bad, 2))))
    mark_tier_teasers(good)
    assert [s.tease for s in good] == [True] * 5 + [None]


def test_every_x_hook_names_the_conflict_from_the_data():
    from scripts.build_every_script import hook_line
    fam = {"cat": "RTX 50", "hook": "{count} cards."}
    priced = [(600, {"tier": "C", "kind": "gpu"}), (1850, {"tier": "S", "kind": "gpu"}), (8717, {"tier": "F", "kind": "gpu"})]
    assert hook_line(fam, priced) == "Three RTX 50 cards ranked by value, and the most expensive one gets an F."
    assert hook_line(fam, priced[:2]) == "Two cards."


def test_duplicate_topics_are_caught():
    from services.series import duplicate_of
    chan = ["Spec Duel #4: PS5 vs Xbox Series X: Four Rounds #siliconverdict #ps5", "Decoded #5: What Does Ryzen 7 7800X3D Actually Mean? #siliconverdict",
            "Evolution #7: 25 Years of Wi-Fi in 60 Seconds #siliconverdict #wifi", "What If Your CPU Had No Cache? #siliconverdict"]
    assert duplicate_of("Spec Duel #12: PS5 vs Xbox Series X: Four Rounds", chan)
    assert duplicate_of("What Does the Ryzen 7 7800X3D Mean?", chan)
    assert duplicate_of("30 Years of Wi-Fi in 60 Seconds", chan)
    assert duplicate_of("What If Your PC Had No Fans?", chan) is None
    assert duplicate_of("How Much RAM Do You Need in 2026?", chan) is None
    assert duplicate_of("4 Graphics Card Myths That Cost You Money", ["Myth or Fact #9: 5 Graphics Card Myths You Still Believe #siliconverdict #gpu"])


# ---- ideas from long-form explainers (Dec 2026): source card, balance demo, studio look ----
def test_source_scene_needs_who_and_what_and_appears_once():
    from services.motion_generator import _format_problems

    good = MotionSceneModel(type="source", text="Windows uses spare RAM as cache", kicker="Microsoft · Windows docs", narration="Microsoft documents it.", durationInFrames=90)
    vague = MotionSceneModel(type="source", text="Windows uses spare RAM as cache", kicker="Experts", narration="Experts say so.", durationInFrames=90)
    proj = lambda sc: MotionProject(topic="t", screen_title="Test", title="A test title #siliconverdict", description="One.", tags=["a"] * 6, pinned_comment="Why?", scenes=sc, format="fix")  # noqa: E731
    assert not any("source" in p for p in _format_problems(proj([good]), "fix"))
    assert any("Who · what" in p for p in _format_problems(proj([vague]), "fix"))
    assert any("at most one source" in p for p in _format_problems(proj([good, good]), "fix"))


def test_balance_is_a_split_demo():
    from services.motion_generator import SPLIT_DEMOS, _format_problems

    tip = MotionSceneModel(type="split", demo="balance", text="What matters more?", left="RAM", right="GPU", leftValue=5, rightValue=60, unit="%", narration="RAM adds five percent, the GPU sixty percent.", durationInFrames=120)
    assert "balance" in SPLIT_DEMOS
    proj = MotionProject(topic="t", screen_title="Test", title="A test title #siliconverdict", description="One.", tags=["a"] * 6, pinned_comment="Why?", scenes=[tip], format="versus")
    assert not any("demo" in p for p in _format_problems(proj, "versus"))


def test_studio_look_is_registered_on_both_sides():
    ts = (Path(__file__).resolve().parents[1] / "remotion_studio" / "src" / "motion" / "looks.ts").read_text(encoding="utf-8")
    assert "studio: { name: 'studio'" in ts and "marker:" in ts
    assert "studio" in LOOKS and "studio" in AFFINITY["myth"]


# ---- human voice, shown hook and spoken search words (Dec 2026, from mr miro's channel lessons) ----
def _voice_project(take="Honestly, I'd buy the cheaper one.", outro="Silicon verdict: sixteen is plenty. Team sixteen or team thirty-two?", first="How much RAM do you need for gaming?", first_type="bigText"):
    lines = [first, "Most people overbuy.", "Windows uses spare memory as a cache.", "Games use about ten gigabytes today.", "Browsers eat the rest.", take, "Thirty-two helps creators.", outro]
    types = [first_type, "card", "counter", "list", "textWithAccent", "card", "list", "outro"]
    scenes = [MotionSceneModel(type=t, text="Short line", narration=n, durationInFrames=90, value=10 if t == "counter" else None) for t, n in zip(types, lines)]
    return MotionProject(topic="t", screen_title="Test", title="How Much RAM Do You Need in 2026? #siliconverdict", description="One.", tags=["a"] * 6, pinned_comment="16 or 32? Reply with one word.", scenes=scenes)


def test_voice_needs_a_take_the_signature_and_the_search_words():
    from services.motion_generator import search_phrase, voice_problems

    assert voice_problems(_voice_project()) == []
    assert any("first-person take" in p for p in voice_problems(_voice_project(take="Creators need more.")))
    assert any("Silicon verdict" in p for p in voice_problems(_voice_project(outro="Team sixteen or team thirty-two?")))
    assert any("searched words" in p for p in voice_problems(_voice_project(first="Your PC wastes memory.")))
    assert search_phrase("Intel or AMD for Gaming? | Spec Duel #13") == "Intel or AMD for Gaming?"


def test_the_hook_may_show_the_figure():
    from services.motion_generator import HOOK_TYPES

    assert {"counter", "split", "versus", "ui"} <= set(HOOK_TYPES)
    probs = make_validator(retention=True)(_voice_project(first_type="counter"))
    assert not any("first scene must be" in p for p in probs)
    assert any("first scene must be" in p for p in make_validator(retention=True)(_voice_project(first_type="list")))


# ---- hook and ending rebuilt from the retention curves (21 Dec 2026) ----
def test_scene_two_must_pay_instead_of_announcing_the_list():
    from services.motion_generator import AGENDA

    for bad in ("Five checks before you pay, and the last one is the one most people skip.", "Four rounds of real specs, and the last round decides most builds.", "Here they are, ranked, and the number one fix is free.",
                "Seven sizes ranked for 2026, and the sweet spot is the last one placed.", "There are five checks, and the last one catches even experienced builders.", "Stay to the end, the catch comes last."):
        assert AGENDA.search(bad), bad
        assert any("scene 2 announces" in x for x in retention_problems(_retention_project(_narrs(n1=bad))))
    for good in ("4 gigabytes cannot even run Windows comfortably anymore. F tier.", "Two sticks run in dual channel, so one stick halves your bandwidth.", "Ask for the receipt, because some warranties move to the new owner."):
        assert not AGENDA.search(good), good


def test_the_outro_shows_this_videos_verdict():
    from services.motion_generator import VOTE_TITLE, add_vote_items

    def outro(text, narration):
        o = SimpleNamespace(type="outro", text=text, accentText="Vote below", items=None, narration=narration)
        add_vote_items(SimpleNamespace(scenes=[o], pinned_comment="32 GB or 64 GB? Reply with one word."))
        return o
    assert outro("32 GB is plenty", "Silicon verdict: buy thirty-two. 32 or 64?").text == "32 GB is plenty"  # the script's own verdict
    said = outro("STAY CURIOUS", "Silicon verdict: buy the bigger kit. 32 or 64?")
    assert (said.text, said.accentText) == ("Buy the bigger kit", None) and said.items == ["32 GB", "64 GB"]
    assert outro("Your pick?", "Silicon verdict: buy the bigger kit only if you edit video every single day. 32 or 64?").text == VOTE_TITLE  # too long to read in a glance


def test_the_hook_turns_at_its_pause_or_turning_word():
    from services.motion_pipeline import hook_beat

    line = "A cheap used graphics card can be a steal, or a dead card in disguise.".split()
    assert line[hook_beat(line)] == "or"
    assert hook_beat("One two three four five six".split()) == 3
    cues = sound_cues([0, 90], ["bigText", "outro"], [{"dur": 90, "beat": 1.5}, {"dur": 80}])
    assert ("sfx_boom.wav", 1.5, "beat") in cues and any(f == "sfx_swish.wav" and at > 5 for f, at, _ in cues)


def test_the_video_ends_with_its_last_word(tmp_path, monkeypatch):
    import subprocess

    from services import voice_synthesizer
    from services.motion_pipeline import FPS, MIN_VIDEO_SECONDS, OUTRO_TAIL_FRAMES, narrate_scenes
    from services.voice import get_ffmpeg_bin
    p = _voice_project()
    p.scenes[-1].durationInFrames = 150  # the script's own minimum would leave two seconds of silence

    def fake(text, path, **_kw):
        n = len(text.split())
        subprocess.run([get_ffmpeg_bin(), "-y", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", str(n), str(path)], check=True, capture_output=True)
        return path, float(n), [{"word": w, "start": float(i), "end": i + 0.8} for i, w in enumerate(text.split())]
    monkeypatch.setattr(voice_synthesizer, "synthesize_voice_with_timestamps", fake)
    monkeypatch.setattr("services.audio.normalize_phonetics_us_english", lambda t: t)
    clips, continuous = narrate_scenes(p, tmp_path)
    assert continuous and p.scenes[0].beatCue
    assert abs(p.scenes[-1].durationInFrames - clips[-1][2] * FPS - OUTRO_TAIL_FRAMES) <= 1
    assert p.total_frames >= MIN_VIDEO_SECONDS * FPS  # still over a minute: the missing time is held on earlier sentences


# ---- objects, second beats and light / dark rotation (22 Dec 2026) ----
def test_every_third_video_is_light_and_never_two_in_a_row():
    from services.looks import LIGHT_LOOKS

    seen = []
    for i, fmt in enumerate(["top5", "versus", "whatif", "tier", "fix", "evolution"] * 4):
        seen.insert(0, choose_look(fmt, f"topic {i}", recent=list(seen)))
    light = [x in LIGHT_LOOKS for x in seen]
    assert not any(a and b for a, b in zip(light, light[1:]))
    assert all(any(light[i:i + 3]) for i in range(len(light) - 2))


def test_a_batch_remembers_the_looks_it_has_just_given(monkeypatch):
    from services import looks

    monkeypatch.setattr(looks, "_picked", [])
    monkeypatch.setattr(looks, "recent_looks", lambda *a: [])  # nothing recorded yet: the videos are still rendering
    got = [looks.choose_look("versus", "same topic") for _ in range(4)]
    assert len(set(got[:3])) == 3 and any(g in looks.LIGHT_LOOKS for g in got[:3])


def test_long_scenes_get_a_second_beat_that_lands_with_the_callout():
    from services.motion_pipeline import synthetic_captions

    sc = _voiced(["A cheap card can be a steal, or a dead one.", "Two words.", "Your drive is almost full, so the whole system slows down a lot.", "The new standard needs a good cable and it runs at 80 Gbps today."])
    synthetic_captions(SimpleNamespace(scenes=sc, captions=None))
    assert sc[0].beatCue and sc[1].beatCue is None and sc[2].beatCue
    assert sc[3].callout and sc[3].beatCue == sc[3].calloutCue


def test_abstract_filler_is_never_picked():
    ts = (LOOKS_TS.parent / "visuals.tsx").read_text(encoding="utf-8")
    assert "new Set<VisualName>(['orbit', 'layers', 'radar'])" in ts and "FALLBACK" not in ts


def test_a_badly_filled_optional_scene_becomes_a_text_scene():
    from services.motion_generator import soften_broken_scenes

    p = _voice_project()
    p.scenes[2] = MotionSceneModel(type="ui", preset="taskmgr", text="Check the list", accentText="startup apps", narration="Open the task manager and look.", durationInFrames=90)
    p.scenes[4] = MotionSceneModel(type="split", text="Two speeds", accentText="same price", narration="One of them is twice as fast.", durationInFrames=90)
    assert soften_broken_scenes(p, None) == 2
    assert all(p.scenes[i].type in ("card", "textWithAccent") for i in (2, 4)) and p.scenes[2].narration == "Open the task manager and look."
    assert soften_broken_scenes(p, None) == 0


def test_the_drawn_figure_follows_the_reviewers_correction():
    from services.motion_generator import _apply_fixes, _Issue

    def fixed(line, value=5.0):
        p = _voice_project()
        p.scenes[2] = MotionSceneModel(type="progressBar", text="Speed left", accentText="of normal", value=value, unit="%", narration="Speed drops to 5 percent.", durationInFrames=90)
        _apply_fixes(p, [_Issue(scene=3, problem="exaggerated", definitely_wrong=True, fixed_narration=line)])
        return p.scenes[2]
    assert fixed("Speed drops to roughly 40 percent of normal.").value == 40
    several = fixed("Speed drops to between 30 and 40 percent of normal.")
    assert several.type != "progressBar" and several.value is None
    assert fixed("Speed really does drop to 5 percent of normal.").value == 5


def test_small_slips_are_settled_without_the_model():
    from services.motion_generator import soften_broken_scenes

    p = _voice_project()
    p.scenes[2] = MotionSceneModel(type="ui", preset="taskmgr", text="No accent here", narration="Open the task manager and look.", durationInFrames=90)
    p.scenes[6] = MotionSceneModel(type="card", text="Thirty-two helps creators", accentText="only them", narration="Thirty-two helps creators.", durationInFrames=90)
    soften_broken_scenes(p, None)
    assert p.scenes[2].type in ("card", "textWithAccent") and [p.scenes[5].type, p.scenes[6].type] == ["card", "textWithAccent"]


def test_a_disputed_scene_is_dropped_but_never_the_hook_or_the_outro():
    from services.motion_generator import _Issue, without_disputed

    def issue(n):
        return _Issue(scene=n, problem="false", definitely_wrong=True)
    p = _voice_project()
    kept = without_disputed(p, [issue(4)], lambda q: [])
    assert len(kept.scenes) == len(p.scenes) - 1 and p.scenes[3].narration not in [s.narration for s in kept.scenes]
    assert without_disputed(p, [issue(1)], lambda q: []) is None and without_disputed(p, [issue(len(p.scenes))], lambda q: []) is None
    assert without_disputed(p, [issue(2), issue(3), issue(4)], lambda q: []) is None  # too much is in doubt: another script
    assert without_disputed(p, [issue(4)], lambda q: ["too short"]) is None


def test_a_tie_has_no_winner():
    from services.motion_generator import soften_broken_scenes

    p = _voice_project()
    p.scenes[3] = MotionSceneModel(type="versus", text="Refresh rate", left="HDMI", right="DP", leftValue=120, rightValue=120, winner="left", unit="Hz", narration="Both reach 120 hertz.", durationInFrames=90)
    soften_broken_scenes(p, "versus")
    assert p.scenes[3].winner == "none"


def test_spoken_resolutions_are_written_as_figures():
    from services.motion_generator import CaptionWord
    from services.motion_pipeline import written_resolutions

    words = [CaptionWord(w=w, s=i * 10, e=i * 10 + 9) for i, w in enumerate(["At", "fourteen-forty", "p,", "ten-eighty", "p", "loses"])]
    got = written_resolutions(words)
    assert [w.w for w in got] == ["At", "1440p,", "1080p", "loses"] and (got[1].s, got[1].e) == (10, 29)


# ---- designed covers (22 Dec 2026) ----
def test_cover_spec_is_short_drawable_and_reaches_the_props():
    import re

    from services.motion_generator import COVER_OBJECTS, CoverSpec, cover_problems
    from services.motion_pipeline import cover_style

    p = _voice_project()
    assert "cover" not in p.to_props() and cover_problems(None) == []
    p.cover = CoverSpec(text="High FPS", mark="Still stutters?", object="taskmgr", badge="100 FPS")
    assert cover_problems(p.cover) == [] and p.to_props()["cover"]["mark"] == "Still stutters?"
    bad = cover_problems(CoverSpec(text="A headline that is far too long", object="spaceship", pair=["one"]))
    assert len(bad) == 3
    hero = (LOOKS_TS.parent / "hero.tsx").read_text(encoding="utf-8")
    assert all(re.search(rf"^  {o}: ", hero, re.M) for o in COVER_OBJECTS)  # every object a cover may name is drawn
    assert cover_style("bigText") == "c" and cover_style("footage") == "a"
