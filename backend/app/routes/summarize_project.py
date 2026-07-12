from __future__ import annotations

import json

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.services.agent import one_shot

router = APIRouter()


class SummarizeProjectRequest(BaseModel):
    title: str
    raw: str = Field(..., description="Rough notes / unstructured description")
    stack: list[str] = []


class ProjectSummary(BaseModel):
    tagline: str
    description: str


PROMPT = """\
You polish project descriptions for an AI/ML engineer's portfolio.

Given the raw input below, return STRICT JSON of the form:
{{ "tagline": string, "description": string }}

Rules:
- "tagline": at most 10 words. Punchy, technical, no marketing fluff.
- "description": 2-4 sentences. Specific. Mention architecture, scale, or
  measurable outcomes if hinted at. No emojis. No first-person hype.
- Do NOT invent metrics that aren't supported by the raw input.

Title: {title}
Tech stack: {stack}

Raw notes:
---
{raw}
---
"""


@router.post("/summarize-project", response_model=ProjectSummary)
async def summarize_project(req: SummarizeProjectRequest):
    prompt = PROMPT.format(
        title=req.title or "Untitled project",
        stack=", ".join(req.stack) if req.stack else "—",
        raw=req.raw or "(no notes)",
    )
    raw = await one_shot(prompt, temperature=0.3)
    try:
        start = raw.index("{")
        end = raw.rindex("}") + 1
        data = json.loads(raw[start:end])
        return ProjectSummary(**data)
    except (ValueError, json.JSONDecodeError, TypeError) as e:
        raise HTTPException(status_code=502, detail=f"Bad LLM JSON: {e}") from e
