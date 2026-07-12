# Architecture

A two-tier system: a Next.js 15 frontend that handles the entire user
experience (3D, animations, chat UI) and a FastAPI backend that owns the AI
orchestration layer (retrieval, prompting, model calls).

```
[Browser]
    │  fetch / streaming
    ▼
[Next.js 15 — Vercel]
    │  • App Router (server components by default)
    │  • Edge route handlers (optional proxy /api/*)
    │  • Tailwind · Framer Motion · React Three Fiber
    │
    │  HTTPS, JSON / text-stream
    ▼
[FastAPI — Railway / Render / Docker]
    │  • Routes (chat / analyze-jd / skill-gap / generate-resume / health)
    │  • Agent (retrieve → prompt → stream)
    │  • RAG (chunking + retrieval)
    │  • Vector store (FAISS Flat IP, on-disk index + meta.json)
    │  • Embeddings (Sentence-Transformers)
    │  • LLM client (Groq / OpenAI compatible)
    │
    ├── (optional) Supabase / Postgres + pgvector for multi-tenant scale
    └── Knowledge base: /data/knowledge/*.md
```

## Request flow — chat

1. Frontend posts `{ messages, mode }` to `POST /api/chat`.
2. `agent.stream_chat` extracts the latest user turn.
3. RAG retrieves the top-k chunks from FAISS (cosine via inner product on
   normalized vectors).
4. The system prompt is selected based on `mode`. The user prompt is built
   with the retrieved context.
5. The LLM streams text deltas, which FastAPI streams back as `text/plain`.
6. The frontend appends each delta into the assistant's message bubble.

## Why streaming as plain text instead of SSE?

SSE adds framing (`data: …\n\n`) for no upside in this architecture: there is
exactly one stream, no event types, no reconnection logic, and CDNs handle
chunked text fine. `fetch().body.getReader()` is the simplest possible
consumer.

## Why retrieve only on the latest user turn?

Re-embedding the entire conversation per turn doubles cost without measurable
quality gain on small corpora. If we ever need turn-level retrieval (e.g. for
long technical interviews), it's a one-line change in `agent.stream_chat`.

## Data sources

- `frontend/data/*.ts` — typed sample data shown in UI cards.
- `backend/data/knowledge/*.md` — RAG source-of-truth.
- They are intentionally separate so the UI doesn't depend on a running
  backend, and the model can't "see" UI prose unless we put it into knowledge.

## Performance

- 3D canvases are lazy-loaded with `next/dynamic` (`ssr: false`) so they
  don't block first paint.
- Particle counts halve under `prefers-reduced-motion`.
- Tailwind compiles to a tiny prod CSS; we use `optimizePackageImports` for
  `framer-motion`, `lucide-react`, `@react-three/drei`, `three`.
- Backend keeps embeddings warm via the FastAPI `lifespan`.

## Security

- `next.config.mjs` sets `X-Frame-Options`, `X-Content-Type-Options`,
  `Referrer-Policy`.
- The admin route is a **UI shell only**. Gate the actual route in production
  with Supabase Auth + a server-side check before handing back HTML.
- Backend reads secrets only from env. CORS allowlist is explicit.
