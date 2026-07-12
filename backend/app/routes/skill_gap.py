from __future__ import annotations

import json

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.agent import one_shot
from app.services.prompts import SKILL_GAP_PROMPT
from app.services.rag import retrieve

router = APIRouter()


class SkillGapRequest(BaseModel):
    target_role: str


@router.post("/skill-gap")
async def skill_gap(req: SkillGapRequest):
    rr = retrieve(f"skills relevant to {req.target_role}", k=8)
    prompt = SKILL_GAP_PROMPT.format(target_role=req.target_role, context=rr.context)

    raw = await one_shot(prompt)
    try:
        start = raw.index("{")
        end = raw.rindex("}") + 1
        return json.loads(raw[start:end])
    except (ValueError, json.JSONDecodeError) as e:
        raise HTTPException(status_code=502, detail=f"Bad LLM JSON: {e}") from e
