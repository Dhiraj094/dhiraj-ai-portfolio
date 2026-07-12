import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes safely, deduping conflicts.
 * Used by every UI primitive in the app.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Tiny formatter for displaying dates in the timeline.
 */
export function formatYearMonth(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: "short", year: "numeric" });
}

/**
 * Pick a deterministic but well-distributed accent for an item by id.
 * Avoids using Math.random in render paths (would break SSR hydration).
 */
export const ACCENTS = ["cyan", "violet", "fuchsia", "emerald", "amber"] as const;
export type Accent = (typeof ACCENTS)[number];

export function accentFor(id: string): Accent {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0;
  return ACCENTS[Math.abs(hash) % ACCENTS.length];
}

/**
 * Fixed category → accent mapping so the same category always reads as the
 * same color across cards, the detail modal, and filters — a random per-id
 * hash made two "Computer Vision" projects show up in different colors.
 */
const CATEGORY_ACCENTS: Record<string, Accent> = {
  AI: "cyan",
  ML: "cyan",
  GenAI: "violet",
  "Computer Vision": "fuchsia",
  Backend: "emerald",
  "Full Stack": "amber",
};

export function accentForCategory(category: string): Accent {
  return CATEGORY_ACCENTS[category] ?? "cyan";
}
