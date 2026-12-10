import pytest

from services import tiktok


def test_chunk_plan_single_and_split():
    assert tiktok.chunk_plan(8 * 1024 * 1024) == (8 * 1024 * 1024, 1)
    assert tiktok.chunk_plan(64 * 1024 * 1024) == (64 * 1024 * 1024, 1)
    size = 95 * 1024 * 1024
    chunk, n = tiktok.chunk_plan(size)
    assert chunk == 10 * 1024 * 1024 and n == 9  # the 5 MB remainder rides in the last chunk
    assert size - chunk * (n - 1) < 2 * chunk
    with pytest.raises(tiktok.TikTokError):
        tiktok.chunk_plan(0)


def test_caption_text_series_number_and_tags():
    out = tiktok.caption_text("Decoded #9: What Does Ryzen 7 Mean?", ["#siliconverdict", "pc build", "#siliconverdict"])
    assert out == "Decoded 9: What Does Ryzen 7 Mean? #siliconverdict #pcbuild"


def test_caption_text_too_long():
    with pytest.raises(tiktok.TikTokError):
        tiktok.caption_text("x" * 2201)
