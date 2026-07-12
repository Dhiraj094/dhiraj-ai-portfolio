"""
RAG retrieval pipeline:

  query -> embed -> FAISS top-k -> rerank (optional) -> assemble context

Kept intentionally simple: a portfolio-sized knowledge base does not
need a heavy LangChain stack. The interface here mirrors what a
LangChain Retriever would expose, so we can swap it later.
"""
from __future__ import annotations

import logging
import re
from dataclasses import dataclass

from app.services.vector_store import Hit, get_vector_store

log = logging.getLogger(__name__)


# ---------- chunking ----------


def chunk_text(text: str, *, target: int = 480, overlap: int = 80) -> list[str]:
    """
    Sliding-window chunking on word boundaries.

    Why this and not a sentence splitter? It's deterministic, fast, and
    "good enough" for resumes / blog posts where paragraph structure is light.
    """
    text = re.sub(r"\s+", " ", text).strip()
    if not text:
        return []

    words = text.split(" ")
    out: list[str] = []
    i = 0
    while i < len(words):
        window = words[i : i + target]
        out.append(" ".join(window))
        if i + target >= len(words):
            break
        i += max(1, target - overlap)
    return out


# ---------- retrieval ----------


@dataclass
class RetrievalResult:
    context: str
    hits: list[Hit]


def retrieve(query: str, *, k: int = 5) -> RetrievalResult:
    vs = get_vector_store()
    hits = vs.search(query, k=k)
    if not hits:
        return RetrievalResult(context="", hits=[])

    blocks: list[str] = []
    for i, h in enumerate(hits):
        src = h.metadata.get("source", "?")
        blocks.append(f"[doc {i + 1} | {src} | score={h.score:.2f}]\n{h.text}")
    return RetrievalResult(context="\n\n".join(blocks), hits=hits)
