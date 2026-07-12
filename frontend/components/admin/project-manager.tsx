"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Plus, Trash2, Loader2, Check, Github, ExternalLink } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useProjectStore } from "@/hooks/use-project-store";
import { summarizeProject } from "@/lib/api";
import type { Project } from "@/data/projects";

const CATEGORIES: Project["category"][] = [
  "AI",
  "ML",
  "GenAI",
  "Computer Vision",
  "Backend",
  "Full Stack",
];

type FormState = {
  title: string;
  tagline: string;
  description: string;
  category: Project["category"];
  stack: string;
  github: string;
  demo: string;
  image: string;
  year: number;
};

const EMPTY: FormState = {
  title: "",
  tagline: "",
  description: "",
  category: "AI",
  stack: "",
  github: "",
  demo: "",
  image: "",
  year: new Date().getFullYear(),
};

function slug(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function ProjectManager() {
  const { projects, add, remove } = useProjectStore();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<"idle" | "summarizing" | "saved">("idle");
  const [err, setErr] = useState<string | null>(null);

  const stackArr = useMemo(
    () => form.stack.split(",").map((s) => s.trim()).filter(Boolean),
    [form.stack],
  );

  function update<K extends keyof FormState>(k: K, v: FormState[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function aiSummarize() {
    if (!form.title.trim() && !form.description.trim()) {
      setErr("Add a title or rough description first.");
      return;
    }
    setErr(null);
    setStatus("summarizing");
    try {
      const r = await summarizeProject({
        title: form.title || "Untitled",
        raw: form.description || form.title,
        stack: stackArr,
      });
      setForm((f) => ({
        ...f,
        tagline: r.tagline || f.tagline,
        description: r.description || f.description,
      }));
    } catch {
      // Backend offline — fall back to a deterministic local summary so the
      // admin flow still works during local development.
      setForm((f) => ({
        ...f,
        tagline:
          f.tagline ||
          (f.title
            ? `${f.title} — ${stackArr.slice(0, 3).join(" · ") || "AI system"}`
            : "AI project summary"),
        description:
          f.description.length > 0
            ? f.description
            : `Production-grade ${form.category} system. Built with ${stackArr.join(", ") || "Python, FastAPI"}. ` +
              `Designed for measurable impact and end-to-end ownership.`,
      }));
      setErr("Backend offline — used a local fallback summary.");
    } finally {
      setStatus("idle");
    }
  }

  function save() {
    if (!form.title.trim()) {
      setErr("Title is required.");
      return;
    }
    setErr(null);
    const id = slug(form.title);
    const project: Project = {
      id,
      title: form.title.trim(),
      tagline: form.tagline.trim() || form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      stack: stackArr,
      github: form.github.trim() || undefined,
      demo: form.demo.trim() || undefined,
      image: form.image.trim() || `/images/projects/${id}.jpg`,
      year: Number(form.year) || new Date().getFullYear(),
    };
    add(project);
    setForm(EMPTY);
    setStatus("saved");
    setTimeout(() => setStatus("idle"), 1500);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* ============== Form ============== */}
      <GlassPanel strong className="p-6 lg:col-span-7">
        <h2 className="font-display text-lg font-semibold text-white">Add a project</h2>
        <p className="text-sm text-white/55">
          LinkedIn-style. Drop in raw notes; AI cleans up the tagline & description.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Title" required>
            <input
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="Production RAG Knowledge Platform"
              className={inputCls}
            />
          </Field>

          <Field label="Category">
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value as Project["category"])}
              className={inputCls}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c} className="bg-[#0b0f24]">
                  {c}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Tagline" full>
            <input
              value={form.tagline}
              onChange={(e) => update("tagline", e.target.value)}
              placeholder="One-liner — let AI write it for you"
              className={inputCls}
            />
          </Field>

          <Field label="Description / raw notes" full>
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              rows={4}
              placeholder="Architecture, metrics, what made it interesting…"
              className={`${inputCls} resize-y`}
            />
          </Field>

          <Field label="Tech stack (comma-separated)" full>
            <input
              value={form.stack}
              onChange={(e) => update("stack", e.target.value)}
              placeholder="FastAPI, FAISS, LangChain, Groq, Postgres"
              className={inputCls}
            />
            {stackArr.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {stackArr.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-white/75"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </Field>

          <Field label="GitHub URL">
            <input
              value={form.github}
              onChange={(e) => update("github", e.target.value)}
              placeholder="https://github.com/…"
              className={inputCls}
            />
          </Field>

          <Field label="Demo URL">
            <input
              value={form.demo}
              onChange={(e) => update("demo", e.target.value)}
              placeholder="https://…"
              className={inputCls}
            />
          </Field>

          <Field label="Image path">
            <input
              value={form.image}
              onChange={(e) => update("image", e.target.value)}
              placeholder="/images/projects/<id>.jpg"
              className={inputCls}
            />
          </Field>

          <Field label="Year">
            <input
              type="number"
              value={form.year}
              onChange={(e) => update("year", Number(e.target.value))}
              className={inputCls}
            />
          </Field>
        </div>

        {err && <p className="mt-3 text-xs text-amber-300">{err}</p>}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button onClick={aiSummarize} variant="ghost" disabled={status === "summarizing"}>
            {status === "summarizing" ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4 text-accent-cyan" />
            )}
            AI summarize
          </Button>
          <Button onClick={save}>
            {status === "saved" ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {status === "saved" ? "Saved" : "Save project"}
          </Button>
        </div>
      </GlassPanel>

      {/* ============== List ============== */}
      <GlassPanel className="lg:col-span-5">
        <div className="border-b border-white/10 px-5 py-3 text-xs uppercase tracking-wider text-white/50">
          Saved projects ({projects.length})
        </div>
        <div className="max-h-[520px] space-y-3 overflow-y-auto p-5">
          {projects.length === 0 && (
            <p className="text-sm text-white/55">
              Nothing yet. Add your first project on the left.
            </p>
          )}
          <AnimatePresence initial={false}>
            {projects.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.3 }}
              >
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-sm font-semibold text-white">
                        {p.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-2 text-xs text-white/60">
                        {p.tagline}
                      </p>
                    </div>
                    <button
                      onClick={() => remove(p.id)}
                      className="rounded-lg p-1.5 text-white/50 hover:bg-rose-500/10 hover:text-rose-300"
                      aria-label="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <Badge tone="cyan">{p.category}</Badge>
                    <span className="text-[11px] text-white/40">{p.year}</span>
                  </div>

                  {p.stack.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {p.stack.slice(0, 6).map((s) => (
                        <span
                          key={s}
                          className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 text-[10px] text-white/65"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}

                  {(p.github || p.demo) && (
                    <div className="mt-2 flex items-center gap-3 text-[11px] text-white/55">
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 hover:text-white"
                        >
                          <Github className="h-3 w-3" />
                          GitHub
                        </a>
                      )}
                      {p.demo && (
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 hover:text-white"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </GlassPanel>
    </div>
  );
}

const inputCls =
  "h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 text-sm text-white placeholder:text-white/40 focus:border-accent-cyan/50 focus:outline-none";

function Field({
  label,
  required,
  full,
  children,
}: {
  label: string;
  required?: boolean;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="text-xs uppercase tracking-wider text-white/50">
        {label}
        {required && <span className="ml-1 text-rose-300">*</span>}
      </label>
      <div className="mt-1">{children}</div>
    </div>
  );
}
