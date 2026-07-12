"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "./project-card";
import { ProjectDetailModal } from "./project-detail-modal";

const CATEGORIES = ["All", "AI", "GenAI", "Computer Vision", "Backend", "ML", "Full Stack"] as const;

export function ProjectsSection() {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");
  const [openProject, setOpenProject] = useState<Project | null>(null);

  const filtered = useMemo<Project[]>(() => {
    return projects.filter((p) => {
      const matchesCat = active === "All" || p.category === active;
      const q = query.toLowerCase().trim();
      const matchesQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesQ;
    });
  }, [active, query]);

  return (
    <section id="projects" className="section-pad">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-3xl font-semibold tracking-tight md:text-5xl"
          >
            <span className="gradient-text">Projects</span>
          </motion.h2>
          <div className="flex w-full max-w-sm items-center gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects…"
              className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white placeholder:text-white/40 focus:border-accent-cyan/50 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                active === c
                  ? "bg-accent-cyan/15 text-accent-cyan ring-1 ring-accent-cyan/40"
                  : "bg-white/5 text-white/70 ring-1 ring-white/10 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
          <Badge tone="neutral" className="ml-auto">
            {filtered.length} of {projects.length}
          </Badge>
        </div>

        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={p} onOpen={setOpenProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectDetailModal project={openProject} onClose={() => setOpenProject(null)} />
    </section>
  );
}
