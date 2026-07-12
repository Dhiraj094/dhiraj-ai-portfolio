# Deployment

## Frontend → Vercel

1. Push this repo to GitHub.
2. In Vercel: **New Project → Import** the repo, set the root to `frontend/`.
3. Add env var: `NEXT_PUBLIC_API_URL=https://<your-backend-domain>`
4. Deploy. Vercel handles builds and edge routing automatically.

The frontend works **without** a backend — every AI feature degrades to a
clear hint message. Useful for quickly previewing the UI.

## Backend → Render (Docker)

Render is used because its free tier for Docker web services is genuinely
free indefinitely (it spins down when idle and cold-starts on the next
request, ~30-60s). Railway is a documented fallback below but no longer has
an indefinite free tier (trial credit only, then paid).

1. **New → Web Service** → connect the repo.
2. Service root: `backend/`.
3. Runtime: Docker. Health check path: `/health`.
4. Add env vars from `backend/.env.example`. At minimum: `GROQ_API_KEY`.
5. Set `ALLOWED_ORIGINS` to your Vercel URL (comma-separated if more than one,
   no trailing slash, no `*` in production).
6. Deploy.

### Alternative: Railway

1. **New Project → Deploy from Repo** → select this repo.
2. Service root: `backend/`.
3. Railway picks up the `Dockerfile` automatically.
4. Same env vars as Render above.
5. Deploy. The container exposes port 8000.

## After deploy

- Visit `<frontend>/` — should render the hero, 3D field, etc.
- Visit `<backend>/health` — should return `{"status":"ok"}`.
- Visit `<backend>/docs` — FastAPI's interactive API explorer.

## First-run checks

When the backend boots for the first time:

1. The lifespan hook calls `vector_store.warm_up()`.
2. Finding no FAISS index, it bootstraps from `data/knowledge/*.md`.
3. The index is written to `data/embeddings/` (mount a volume on
   Railway/Render so it persists across restarts).

If you change knowledge files, run:

```bash
python -m scripts.reembed
```

Or trigger it from the (production-gated) admin dashboard.

## Custom domain

- Frontend: in Vercel project settings, add `dhiraj.ai` (or similar). Update
  DNS to Vercel's CNAME.
- Backend: set a subdomain like `api.dhiraj.ai` pointing to Railway/Render.
- Update `NEXT_PUBLIC_API_URL` and `ALLOWED_ORIGINS` accordingly.

## Observability

- Vercel ships logs + Web Vitals out of the box.
- Add Sentry to either tier later via env-driven configuration.

## Cost notes

- Vercel hobby plan handles this site with room to spare.
- Railway / Render: a 512 MB / 0.5 vCPU plan is plenty for the FAISS Flat
  index up to ~10 000 chunks. Bump RAM if you load larger embedding models.
- Groq's free tier handles many requests per second of LLaMA 3 inference.
