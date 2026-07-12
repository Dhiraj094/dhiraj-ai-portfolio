# Deprecated. Resume Generator was removed by request. Safe to delete this file.
from fastapi import APIRouter

router = APIRouter()


@router.post("/generate-resume", deprecated=True)
async def generate_resume_removed():
    return {"error": "removed"}
