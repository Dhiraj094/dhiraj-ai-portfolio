"""
FAISS-backed vector store with on-disk persistence.

Design:
- Index: IndexFlatIP (cosine since vectors are L2-normalized).
- Metadata: parallel list of dicts persisted alongside the index.
- Persistence: <embeddings_dir>/index.faiss + meta.json.

Why FAISS Flat?
- The corpus is tiny (resume + projects + blogs ~ a few thousand chunks).
- Flat gives exact recall and zero training overhead — perfect for a portfolio.
- Trivially upgradable to IVF/HNSW or pgvector when the corpus grows.
"""
from __future__ import annotations

import json
import logging
import os
import threading
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path
from typing import Iterable

import numpy as np

from app.core.config import get_settings
from app.services.embeddings import get_embedding_service

log = logging.getLogger(__name__)


@dataclass
class Hit:
    text: str
    score: float
    metadata: dict = field(default_factory=dict)


class VectorStore:
    def __init__(self) -> None:
        self.settings = get_settings()
        self.embed = get_embedding_service()
        self._lock = threading.Lock()
        self._index = None  # faiss.Index
        self._meta: list[dict] = []
        self._texts: list[str] = []

    # -------- lifecycle --------
    def warm_up(self) -> None:
        """Load index and embedding model. Build a tiny one if missing.

        Also auto-rebuilds when the on-disk cache is empty or out of sync
        with /data/knowledge — e.g. after a knowledge file edit.
        """
        try:
            self._load()
            if not self._texts or self._index.ntotal != len(self._texts):
                log.info("FAISS index missing or out of sync with meta — rebuilding from /data/knowledge.")
                self._index = None
                self._texts = []
                self._meta = []
                self._bootstrap_from_knowledge_dir()
        except FileNotFoundError:
            log.warning("No FAISS index on disk. Building from /data/knowledge.")
            self._bootstrap_from_knowledge_dir()
        except Exception as e:
            log.exception("Vector store warm-up failed: %s", e)

    def _index_path(self) -> Path:
        return self.settings.embeddings_dir / "index.faiss"

    def _meta_path(self) -> Path:
        return self.settings.embeddings_dir / "meta.json"

    # -------- read --------
    def search(self, query: str, k: int = 5) -> list[Hit]:
        if self._index is None or self._index.ntotal == 0:
            return []
        q = self.embed.embed_one(query).reshape(1, -1)
        scores, idxs = self._index.search(q, k)
        out: list[Hit] = []
        for s, i in zip(scores[0].tolist(), idxs[0].tolist()):
            if i == -1 or i >= len(self._texts):
                continue
            out.append(Hit(text=self._texts[i], score=float(s), metadata=self._meta[i]))
        return out

    # -------- write --------
    def add(self, chunks: Iterable[tuple[str, dict]]) -> int:
        """Append chunks. Each chunk is (text, metadata)."""
        texts: list[str] = []
        metas: list[dict] = []
        for text, meta in chunks:
            texts.append(text)
            metas.append(meta)
        if not texts:
            return 0
        vecs = self.embed.embed(texts)
        with self._lock:
            self._ensure_index(vecs.shape[1])
            self._index.add(vecs)
            self._texts.extend(texts)
            self._meta.extend(metas)
        return len(texts)

    def persist(self) -> None:
        import faiss

        self.settings.embeddings_dir.mkdir(parents=True, exist_ok=True)
        with self._lock:
            if self._index is None:
                return
            faiss.write_index(self._index, str(self._index_path()))
            self._meta_path().write_text(
                json.dumps({"texts": self._texts, "meta": self._meta})
            )

    # -------- internals --------
    def _ensure_index(self, dim: int) -> None:
        import faiss

        if self._index is None:
            self._index = faiss.IndexFlatIP(dim)

    def _load(self) -> None:
        import faiss

        if not self._index_path().exists() or not self._meta_path().exists():
            raise FileNotFoundError("FAISS index not found")
        with self._lock:
            self._index = faiss.read_index(str(self._index_path()))
            data = json.loads(self._meta_path().read_text())
            self._texts = data["texts"]
            self._meta = data["meta"]
        log.info("Loaded FAISS index with %d vectors", self._index.ntotal)

    def _bootstrap_from_knowledge_dir(self) -> None:
        """First-run convenience: chunk every .md file in knowledge_dir and index."""
        from app.services.rag import chunk_text

        kdir: Path = self.settings.knowledge_dir
        if not kdir.exists():
            log.warning("Knowledge dir %s missing — vector store empty.", kdir)
            return

        chunks: list[tuple[str, dict]] = []
        for path in sorted(kdir.rglob("*.md")):
            text = path.read_text(encoding="utf-8")
            for i, ch in enumerate(chunk_text(text)):
                chunks.append((ch, {"source": str(path.relative_to(kdir)), "chunk": i}))
        added = self.add(chunks)
        log.info("Bootstrapped FAISS with %d chunks from %s", added, kdir)
        self.persist()


@lru_cache(maxsize=1)
def get_vector_store() -> VectorStore:
    return VectorStore()
