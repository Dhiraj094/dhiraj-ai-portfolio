from __future__ import annotations

from typing import Literal

from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from app.services.agent import stream_chat

router = APIRouter()


class Message(BaseModel):
    role: Literal["user", "assistant", "system"]
    content: str


class ChatRequest(BaseModel):
    messages: list[Message]
    mode: Literal["default", "interview"] = "default"


@router.post("/chat")
async def chat(req: ChatRequest):
    """
    Streams plain-text deltas (no SSE framing). The frontend reads chunks
    via fetch() + reader.read().
    """

    async def gen():
        async for delta in stream_chat(
            [m.model_dump() for m in req.messages], mode=req.mode
        ):
            yield delta

    return StreamingResponse(gen(), media_type="text/plain")
