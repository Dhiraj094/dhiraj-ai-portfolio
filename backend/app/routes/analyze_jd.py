from __future__ import annotations

import json

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.agent import one_shot
from app.services.prompts import JD_ANALYSIS_PROMPT
from app.services.rag import retrieve

router = APIRouter()


class JDRequest(BaseModel):
    description: str


@router.post("/analyze-jd")
async def analyze_jd(req: JDRequest):
    rr = retrieve(req.description, k=8)
    prompt = JD_ANALYSIS_PROMPT.format(jd=req.description, context=rr.context)

    raw = await one_shot(prompt)
    try:
        # The model is instructed to return strict JSON; clip to the first {…}.
        start = raw.index("{")
        end = raw.rindex("}") + 1
        return json.loads(raw[start:end])
    except (ValueError, json.JSONDecodeError) as e:
        raise HTTPException(status_code=502, detail=f"Bad LLM JSON: {e}") from e
