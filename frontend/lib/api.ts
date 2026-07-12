/**
 * Thin wrapper around the FastAPI backend.
 * In dev: hits localhost:8000.
 * In prod: NEXT_PUBLIC_API_URL points to Railway/Render.
 *
 * All endpoints are typed at the boundary so callers get autocomplete.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export type ChatRequest = {
  messages: ChatMessage[];
  mode?: "default" | "interview";
};

/**
 * Stream a chat completion from the backend.
 * Returns an async iterable of text deltas.
 */
export async function* streamChat(req: ChatRequest, signal?: AbortSignal) {
  const res = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
    signal,
  });

  if (!res.ok || !res.body) {
    throw new Error(`Chat request failed: ${res.status}`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    yield decoder.decode(value, { stream: true });
  }
}

export type JDAnalysisResult = {
  match_score: number; // 0-100
  matching_skills: string[];
  missing_skills: string[];
  recommended_projects: { id: string; reason: string }[];
  summary: string;
};

export async function analyzeJobDescription(jd: string): Promise<JDAnalysisResult> {
  const res = await fetch(`${API_URL}/api/analyze-jd`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description: jd }),
  });
  if (!res.ok) throw new Error(`JD analysis failed: ${res.status}`);
  return res.json();
}

export type SkillGapResult = {
  current_strengths: string[];
  gaps: { skill: string; priority: "high" | "medium" | "low"; resources: string[] }[];
  roadmap: { phase: string; weeks: number; goals: string[] }[];
};

export async function analyzeSkillGap(target_role: string): Promise<SkillGapResult> {
  const res = await fetch(`${API_URL}/api/skill-gap`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ target_role }),
  });
  if (!res.ok) throw new Error(`Skill gap failed: ${res.status}`);
  return res.json();
}

/**
 * Ask the AI to summarize a project being added in the admin dashboard.
 * Returns a one-paragraph polished description plus a one-line tagline.
 */
export type ProjectSummary = {
  tagline: string;
  description: string;
};

export async function summarizeProject(input: {
  title: string;
  raw: string;
  stack?: string[];
}): Promise<ProjectSummary> {
  const res = await fetch(`${API_URL}/api/summarize-project`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error(`Summarize failed: ${res.status}`);
  return res.json();
}
