# /public/images — image management

Drop your real images here. Filenames map directly to data records and
some special slots are picked up automatically.

## Where to put what

| Slot | Path | Recommended | Notes |
|---|---|---|---|
| **Profile photo** | `profile/avatar.jpg` | 800×800 JPG | Auto-shown in Basic Details, Profile modal, Footer. Falls back to `profile/avatar-placeholder.svg`. |
| **Custom logo** | `icons/logo.svg` (preferred) or `icons/logo.png` | 64×64+ | Detected automatically. Wraps your design in an animated halo without modifying the artwork. If absent, the built-in animated NeuralDeck mark is used. |
| **Project covers** | `projects/<project.id>.svg` or `.jpg` | 1600×1000 | `<project.id>` matches `id` in `frontend/data/projects.ts`. |
| **Blog covers** | `blog/<post.id>.svg` or `.jpg` | 1600×900 | `<post.id>` matches `id` in `frontend/data/research.ts`. |
| **Achievements** (optional) | `achievements/<id>.jpg` | 1200×800 | Future use. |
| **Certifications** (optional) | `certifications/<id>.jpg` | 1200×800 | Future use. |

## How replacement works

1. Drop the file at the path above.
2. Filename **must match** the `id` in the corresponding data file.
3. Next.js picks it up on the next request — no rebuild needed in dev.

## Fallbacks

- `projects/_fallback.svg` and `blog/_fallback.svg` exist so the UI looks
  intentional even before you add real images.
- `profile/avatar-placeholder.svg` shows initials until you drop a real
  headshot.

## Recommendations

- **JPG** for photos, **SVG/PNG** for icons and diagrams.
- Compress photos to ~150 KB. Next.js Image will serve AVIF/WebP automatically.
- For the dark UI, slightly underexpose photos (-0.3 EV) so they merge with
  the background gradient.

## Logo override — design preserved

The Logo component HEAD-probes `/images/icons/logo.svg` then `.png`. If
either is found, **your file is rendered as-is** — the component only adds
a soft animated halo around it and a hover scale. We do NOT touch your
artwork. If neither file exists, the built-in animated NeuralDeck mark
is used.
