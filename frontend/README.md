# Frontend — `dhiraj-ai-portfolio`

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind · Framer Motion · R3F.

## Setup

```bash
cp .env.example .env.local   # set NEXT_PUBLIC_API_URL
npm install
npm run dev                  # http://localhost:3000
```

## Scripts

| Command | What |
|---|---|
| `npm run dev` | Local dev server with HMR |
| `npm run build` | Production build |
| `npm run start` | Run the prod build |
| `npm run lint` | ESLint |
| `npm run type-check` | `tsc --noEmit` |
| `npm run format` | Prettier write |

## Folder layout

```
app/                        # Routes (Next.js App Router)
  api/                      #   thin proxies to FastAPI
  admin/                    #   admin UI shell
  layout.tsx · page.tsx · globals.css
components/
  hero/                     # 3D hero + holographic terminal
  ai-assistant/             # streaming chat
  projects/ · skills/ · experience/ · achievements/ · research/
  resume/ · demos/ · github/ · contact/
  three/                    # R3F canvases (lazy-loaded)
  animations/               # Framer Motion primitives
  ui/                       # Reusable UI atoms (Button, GlassPanel, …)
  layout/                   # SiteHeader, SiteFooter
data/                       # Typed sample data (profile/projects/skills/…)
hooks/                      # use-mounted, use-mouse-position, …
lib/                        # utils + API client
public/images/              # IMAGES (drop your real ones here)
styles/                     # (reserved)
```

## Conventions

- **Path aliases:** `@/components/...`, `@/lib/...`, etc.
- **Styling:** Tailwind. Reusable patterns are `@layer components` in `globals.css`
  (`.glass`, `.gradient-text`, `.glow-ring`, `.grid-bg`, `.section-pad`).
- **Animations:** Framer Motion for layout/scroll, GSAP only when truly needed.
  Anything 3D goes through R3F under `components/three/` and is lazy-loaded.
- **Server vs client:** components are server-first. Add `"use client"` only when
  using hooks, browser APIs, or Framer Motion's animated primitives.
- **Accessibility:** every interactive surface has focus styles; reduced-motion
  respected globally in `globals.css` and via `usePrefersReducedMotion`.

## Adding a new project

1. Drop a 1600×1000 image at `public/images/projects/<id>.jpg`.
2. Add an entry to `data/projects.ts` (use the same `<id>`).
3. Done — the projects grid picks it up.

## Adding a new skill

Edit `data/skills.ts`. Set `cluster`, `weight` (0-1, drives node size), and
`related` (ids of nodes you want connected via edges).

## Connecting the AI

`lib/api.ts` calls the FastAPI backend at `NEXT_PUBLIC_API_URL`. If the backend
isn't reachable, every demo gracefully degrades (chat shows a hint, JD analyzer
shows a sample result, resume generator shows an explanation message).
