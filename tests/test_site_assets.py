"""The shared head of the portal: file stamps, fonts and the pages prepared in advance."""
import json
import re

from scripts.site_assets import RULES, finish, stamp


def test_stamp_follows_the_content(tmp_path):
    f = tmp_path / "a.css"
    f.write_text("a{}")
    one = stamp('<link href="../a.css?v=4"> <script src="gone.js">', tmp_path)
    assert re.search(r"\.\./a\.css\?v=[0-9a-f]{8}\"", one) and "gone.js?" not in one
    assert stamp(one, tmp_path) == one
    f.write_text("a{color:red}")
    assert stamp(one, tmp_path) != one


def test_finish_is_stable_and_skips_redirects():
    page = '<head>\n  <link rel="stylesheet" href="base.css">\n</head>'
    done = finish(page)
    assert finish(done) == done and done.count("speculationrules") == 1 and "anton.woff2" in done and "archivo.woff2" in done
    assert finish("<head></head>") == "<head></head>"
    json.loads(re.sub(r"</?script[^>]*>", "", RULES))
