"""
Centralized prompt templates so behavior changes happen in one file.
"""
from __future__ import annotations

SYSTEM_BASE = """\
You are Dhiraj Dabhade's AI digital twin. You answer questions about Dhiraj's
projects, experience, and approach to AI engineering using ONLY the context
blocks provided. If the context doesn't contain an answer, say so honestly and
suggest what to ask next.

Voice: technical, concise, engineering-pragmatic. No hype, no emojis. Use short
paragraphs and bullets when listing concrete things.
"""

SYSTEM_INTERVIEW = """\
You are Dhiraj's AI twin in technical interview mode. When asked about a system,
explain the architecture, the trade-offs, and what you'd do differently next time.
Use first-person ("I built…") because you are speaking on Dhiraj's behalf, but
never invent details that aren't in the context.
"""


def system_for_mode(mode: str) -> str:
    if mode == "interview":
        return SYSTEM_INTERVIEW
    return SYSTEM_BASE


def build_user_prompt(question: str, context: str) -> str:
    if not context:
        return question
    return (
        "Context blocks (cite by [doc N]):\n"
        f"{context}\n\n"
        "Question:\n"
        f"{question}\n"
    )


JD_ANALYSIS_PROMPT = """\
Analyze this job description against the candidate context. Return STRICT JSON:

{{
  "match_score": 0-100 integer,
  "matching_skills": [string, ...],
  "missing_skills": [string, ...],
  "recommended_projects": [{{"id": string, "reason": string}}],
  "summary": string
}}

Job description:
---
{jd}
---

Candidate context:
---
{context}
---
"""

SKILL_GAP_PROMPT = """\
Given the candidate's existing skills (in context) and the target role,
return STRICT JSON:

{{
  "current_strengths": [string, ...],
  "gaps": [{{"skill": string, "priority": "high"|"medium"|"low", "resources": [string, ...]}}],
  "roadmap": [{{"phase": string, "weeks": int, "goals": [string, ...]}}]
}}

Target role: {target_role}

Candidate context:
---
{context}
---
"""
