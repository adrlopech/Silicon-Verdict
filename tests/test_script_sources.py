"""Every figure of a hand-written script carries its origin (services/script_sources.py)."""
from types import SimpleNamespace as NS

from services.script_sources import check_online, figures, own_figures, problems


def scene(narration, source=None, evidence=None, type="card", items=None):
    return NS(narration=narration, source=source, evidence=evidence, type=type, items=items)


def project(*scenes, title="A title"):
    return NS(title=title, scenes=list(scenes))


def values(text):
    return [v for v, _ in figures(text)]


def test_figures_are_told_from_names():
    assert values("Number five: at 1080p a Ryzen 7 9800X3D with DDR5-6000 on Windows 11 needs two sticks.") == []
    assert values("The Core Ultra 7 has 20 cores, and Wi-Fi 7 promises 46 gigabits.") == [20, 46]
    assert values("Steady at ninety beats a hundred and forty.") == [90, 140]
    assert values("two thousand five hundred watts, eight point five million PCs, 16GB") == [2500, 8.5e6, 16]
    assert values("One frame, one winner, two sticks.") == []


def test_a_figure_needs_a_page_and_a_quote_or_a_reason():
    line = "The bad file was withdrawn after 78 minutes."
    assert "without a `source`" in problems(project(scene(line)))[0]
    assert "is not in its `evidence`" in problems(project(scene(line, "https://a.example", "It was fixed within 87 minutes of the release")))[0]
    assert problems(project(scene(line, "https://a.example", "The file was reverted 78 minutes later"))) == []
    assert problems(project(scene(line, "own: x"))) and problems(project(scene(line, "trust me")))
    p = project(scene("If 1080p gives you 100 frames, expect 75.", "own: hypothetical example, said as rough"))
    assert problems(p) == [] and own_figures(p) == ["scene 1: 100 frames, 75 (hypothetical example, said as rough)"]


def test_scale_years_and_hedges():
    ok = lambda said, page: problems(project(scene(said, "https://a.example", page))) == []  # noqa: E731
    assert ok("One update crashed 8.5 million PCs.", "affected 8.5M Windows devices") and not ok("One update crashed 8.5 million PCs.", "affected 8.5 billion devices")
    assert ok("The loss was above 5 billion dollars.", "$5.4 billion in direct losses") and not ok("It happened in 2010.", "in 2012 the company")


def test_repeated_figures_and_ranked_sizes_need_no_second_source():
    assert problems(project(scene("It has 96 megabytes.", "https://a.example", "96 MB of L3 cache"), scene("Those 96 megabytes win games."))) == []
    assert problems(project(scene("500 gigabytes holds a few games.", type="tier", items=["D|500 GB"]))) == []
    assert len(problems(project(scene("500 gigabytes, leave ten percent empty.", type="tier", items=["D|500 GB"])))) == 1


def test_online_check_tells_a_wrong_quote_from_a_closed_page():
    s = scene("After 78 minutes.", "https://a.example", "the file was reverted 78 minutes later")
    assert check_online(project(s), lambda u: "On Friday the file was reverted 78 minutes later, they said.") == ([], [])
    errors, warnings = check_online(project(s), lambda u: "Something else entirely about the outage and the airports.")
    assert len(errors) == 1 and not warnings
    errors, warnings = check_online(project(s), lambda u: None)
    assert not errors and "check it by hand" in warnings[0]
