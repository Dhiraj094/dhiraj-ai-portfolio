"""
FastAPI entrypoint.

Run locally:
    uvicorn app.main:app --reload --port 8000

Then point the frontend at it via NEXT_PUBLIC_API_URL=http://localhost:8000.
"""
from __future__ import annotations

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import get_settings
from app.routes import chat, analyze_jd, skill_gap, summarize_project, health


@asynccontextmanager
async def lifespan(_app: FastAPI):
    """Warm up heavy services once at startup so first request isn't slow."""
    # Lazy imports keep cold-start fast in dev when these aren't needed
    from app.services.vector_store import get_vector_store

    vs = get_vector_store()
    vs.warm_up()
    yield
    # nothing to clean up — FAISS is in-memory


def create_app() -> FastAPI:
    settings = get_settings()
    app = FastAPI(
        title="NeuralDeck backend",
        version="1.0.0",
        description="AI orchestration layer powering the NeuralDeck portfolio (Dhiraj Dabhade).",
        lifespan=lifespan,
    )
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.origins_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    app.include_router(health.router)
    app.include_router(chat.router, prefix="/api", tags=["chat"])
    app.include_router(analyze_jd.router, prefix="/api", tags=["analyze"])
    app.include_router(skill_gap.router, prefix="/api", tags=["skill-gap"])
    app.include_router(summarize_project.router, prefix="/api", tags=["summarize"])
    return app


app = create_app()
