# Backend — Dhiraj.ai

FastAPI + FAISS RAG + Groq (LLaMA 3) / OpenAI.

## Setup

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env       # set GROQ_API_KEY (or OPENAI_API_KEY)
uvicorn app.main:app --reload --port 8000
```

OpenAPI docs live at `http://localhost:8000/docs`.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/chat` | Streamed chat. Modes: `default` / `interview`. |
| POST | `/api/analyze-jd` | JD ↔ profile match score, missing skills, project recs. |
| POST | `/api/skill-gap` | Gap analysis + roadmap for a target role. |
| POST | `/api/generate-resume` | Generate a tailored resume markdown. |
| GET | `/health` | Liveness probe. |

## Architecture

```
app/
├─ main.py                 # FastAPI app factory + CORS + lifespan warm-up
├─ core/config.py          # Pydantic settings (env-driven)
├─ services/
│  ├─ embeddings.py        # Sentence-Transformers wrapper
│  ├─ vector_store.py      # FAISS Flat IP + on-disk persistence
│  ├─ rag.py               # chunking + retrieval
│  ├─ prompts.py           # all system / user prompt templates
│  ├─ llm.py               # AsyncOpenAI client (Groq base URL by default)
│  └─ agent.py             # retrieve → prompt → stream
└─ routes/
   ├─ chat.py · analyze_jd.py · skill_gap.py · resume.py · health.py
data/
├─ knowledge/              # source-of-truth markdown indexed at startup
└─ embeddings/             # FAISS index + meta.json (auto-generated)
scripts/reembed.py         # rebuild the index after editing knowledge
tests/test_chunking.py     # smoke tests (no model load required)
```

## Knowledge base

Every `.md` in `data/knowledge/` is chunked and embedded the first time the
server boots. After editing knowledge files:

```bash
python -m scripts.reembed
```

## Why FAISS Flat?

The corpus is small (~thousands of chunks). Flat IP gives **exact** recall and
zero training overhead. When the corpus crosses ~50 000 chunks, swap to IVF or
HNSW — the `VectorStore` interface won't change.

## Switching LLM providers

`app/services/llm.py` uses the OpenAI SDK pointed at Groq's base URL when
`GROQ_API_KEY` is set, falling back to standard OpenAI when `OPENAI_API_KEY`
is set. Adding more providers is a one-function edit.

## Tests

```bash
pip install pytest
pytest -q tests
```
