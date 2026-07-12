"""
Embedding service.

Wraps Sentence-Transformers behind a tiny interface so we can swap the
underlying model (or move to OpenAI/Cohere) without touching call sites.
"""
from __future__ import annotations

import logging
from functools import lru_cache
from typing import Iterable

import numpy as np

from app.core.config import get_settings

log = logging.getLogger(__name__)


class EmbeddingService:
    """Thin wrapper around Sentence-Transformers."""

    def __init__(self, model_name: str | None = None) -> None:
        settings = get_settings()
        self.model_name = model_name or settings.embedding_model
        self._model = None  # lazy

    def _load(self):
        if self._model is None:
            from sentence_transformers import SentenceTransformer

            log.info("Loading embedding model: %s", self.model_name)
            self._model = SentenceTransformer(self.model_name)
        return self._model

    @property
    def dim(self) -> int:
        return self._load().get_sentence_embedding_dimension()

    def embed(self, texts: Iterable[str]) -> np.ndarray:
        """Returns float32 [N, D] L2-normalized vectors."""
        model = self._load()
        vecs = model.encode(
            list(texts),
            batch_size=32,
            convert_to_numpy=True,
            normalize_embeddings=True,
            show_progress_bar=False,
        )
        return vecs.astype("float32")

    def embed_one(self, text: str) -> np.ndarray:
        return self.embed([text])[0]


@lru_cache(maxsize=1)
def get_embedding_service() -> EmbeddingService:
    return EmbeddingService()
