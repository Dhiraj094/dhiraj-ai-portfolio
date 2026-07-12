"""
Tiny LLM client wrapper.

Uses the OpenAI SDK pointed at Groq's OpenAI-compatible endpoint, with
a clean fallback to OpenAI when only OPENAI_API_KEY is set.

Streaming yields text deltas (no tokens, no SSE wrapping) — the route
handler is responsible for any wire format.
"""
from __future__ import annotations

import logging
from typing import AsyncIterator, Iterable

from openai import AsyncOpenAI

from app.core.config import get_settings

log = logging.getLogger(__name__)

_GROQ_BASE = "https://api.groq.com/openai/v1"


def _client() -> tuple[AsyncOpenAI, str]:
    s = get_settings()
    if s.groq_api_key:
        return AsyncOpenAI(api_key=s.groq_api_key, base_url=_GROQ_BASE), s.groq_model
    if s.openai_api_key:
        return AsyncOpenAI(api_key=s.openai_api_key), s.openai_model
    raise RuntimeError(
        "No LLM credentials configured. Set GROQ_API_KEY or OPENAI_API_KEY."
    )


async def stream_completion(
    messages: Iterable[dict], *, temperature: float = 0.4, max_tokens: int = 1024
) -> AsyncIterator[str]:
    client, model = _client()
    stream = await client.chat.completions.create(
        model=model,
        messages=list(messages),
        temperature=temperature,
        max_tokens=max_tokens,
        stream=True,
    )
    async for event in stream:
        delta = event.choices[0].delta.content if event.choices else None
        if delta:
            yield delta


async def complete(
    messages: Iterable[dict], *, temperature: float = 0.2, max_tokens: int = 1024
) -> str:
    client, model = _client()
    res = await client.chat.completions.create(
        model=model,
        messages=list(messages),
        temperature=temperature,
        max_tokens=max_tokens,
    )
    return res.choices[0].message.content or ""
