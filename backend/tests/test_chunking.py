"""Smoke test for the chunker — fast, no network, no model load."""
from app.services.rag import chunk_text


def test_chunk_text_handles_empty():
    assert chunk_text("") == []


def test_chunk_text_emits_overlapping_windows():
    text = " ".join(f"w{i}" for i in range(2000))
    chunks = chunk_text(text, target=480, overlap=80)
    assert len(chunks) > 1
    for c in chunks:
        assert len(c.split(" ")) <= 480


def test_chunk_text_collapses_whitespace():
    out = chunk_text("a   b\t\tc\nd")
    assert out == ["a b c d"]
