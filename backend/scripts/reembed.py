"""
Rebuild the FAISS index from /data/knowledge.

Usage:
    python -m scripts.reembed
"""
from __future__ import annotations

from app.services.vector_store import get_vector_store


def main() -> None:
    vs = get_vector_store()
    # Drop the existing index files first if you want a clean rebuild.
    vs._bootstrap_from_knowledge_dir()  # noqa: SLF001 — intentional CLI usage
    vs.persist()
    print("Re-embed complete.")


if __name__ == "__main__":
    main()
