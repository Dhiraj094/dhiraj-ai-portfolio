# Dhiraj.ai — AI-native portfolio platform

An ultra-premium AI-native portfolio for **Dhiraj Dabhade** — AI/ML engineer.
Not a static site: a full AI command center with a RAG-grounded digital twin,
job-description analyzer, skill-gap planner, multi-variant resume generator,
and a cinematic 3D hero.

```
.
├── frontend/   # Next.js 15 · React · TypeScript · Tailwind · Framer Motion · R3F
├── backend/    # FastAPI · FAISS · Sentence-Transformers · Groq / OpenAI
└── docs/       # ARCHITECTURE.md · DEPLOYMENT.md
```

## Quick start

```bash
# 1) Backend
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # fill GROQ_API_KEY (or OPENAI_API_KEY)
uvicorn app.main:app --reload --port 8000

# 2) Frontend (in a second terminal)
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000.

## What's inside

- **Hero** — Three.js particle field, holographic terminal, floating system nodes.
- **AI Assistant** — streaming chat with three modes (default / recruiter / interview).
- **Projects** — filterable grid with 3D-tilt cards.
- **Skills constellation** — interactive SVG graph (no progress bars).
- **Experience timeline** — Apple-style scroll story with a filling spine.
- **Achievements** — unlockable cards with impact metrics.
- **Research** — long-form posts with covers and tags.
- **Resume generator** — six tailored variants generated from the same source.
- **Live demos** — JD analyzer is wired; the rest are stubs ready for your code.
- **GitHub intelligence** — stats + contribution heatmap.
- **Admin dashboard** — UI shell, gate it with Supabase Auth before deploying.

## Image management

All images live under `frontend/public/images/`. See
`frontend/public/images/README.md` for the folder map and naming rules. Drop
a file with the matching `id` from the data files and it shows up — no rebuild.

## Deployment

See `docs/DEPLOYMENT.md`. Short version:

- Frontend → Vercel (one-click, set `NEXT_PUBLIC_API_URL`).
- Backend → Railway or Render (Docker, set `GROQ_API_KEY`).

## Coding standards

- TypeScript strict mode everywhere on the frontend.
- Pydantic v2 + typed settings on the backend.
- ESLint + Prettier + Tailwind class-sorting plugin.
- Functional components with hooks; no class components.
- Server Components by default; `"use client"` only where strictly needed.
- Path aliases (`@/components`, `@/lib`, …) — no relative `../../..`.

## License

MIT — fork, copy, learn from it.
