"""
Composes the chat agent: retrieve → build prompt → stream completion.

Kept agent-shaped so we can later add tools (web search, GitHub fetch, etc.)
without changing call sites.
"""
from __future__ import annotations

import logging
from typing import AsyncIterator

from app.services.llm import stream_completion, complete
from app.services.rag import retrieve
from app.services.prompts import system_for_mode, build_user_prompt

log = logging.getLogger(__name__)


def _last_user(messages: list[dict]) -> str:
    for m in reversed(messages):
        if m.get("role") == "user":
            return m.get("content", "")
    return ""


async def stream_chat(messages: list[dict], *, mode: str = "default") -> AsyncIterator[str]:
    """
    Non-trivial design choice: we retrieve once on the latest user turn,
    not on every prior turn. This matches user expectations and keeps cost low.
    """
    question = _last_user(messages)
    rr = retrieve(question, k=5) if question else None
    context = rr.context if rr else ""

    sys = system_for_mode(mode)
    prompt = build_user_prompt(question, context)

    # Replay earlier conversation, but swap the latest user message
    # with the context-augmented one.
    augmented = []
    augmented.append({"role": "system", "content": sys})
    for m in messages[:-1]:
        augmented.append({"role": m["role"], "content": m["content"]})
    augmented.append({"role": "user", "content": prompt})

    async for delta in stream_completion(augmented, temperature=0.4):
        yield delta


async def one_shot(prompt: str, *, temperature: float = 0.2) -> str:
    return await complete(
        [{"role": "user", "content": prompt}], temperature=temperature
    )
