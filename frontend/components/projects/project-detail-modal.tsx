"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Github,
  ExternalLink,
  Sparkles,
  Volume2,
  VolumeX,
  Square,
  Wand2,
  Layers,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { accentForCategory } from "@/lib/utils";
import { ArchitectureDiagram } from "./architecture-diagram";

type Props = {
  project: Project | null;
  onClose: () => void;
};

type StorySection = { id: string; label: string; lines: string[] };

function buildStory(p: Project): StorySection[] {
  const d = p.details;
  if (!d) {
    return [
      { id: "intro", label: "Introduction", lines: [p.description] },
    ];
  }
  return [
    { id: "intro", label: "Introduction", lines: [d.intro] },
    { id: "problem", label: "Problem statement", lines: [d.problem] },
    { id: "architecture", label: "Architecture", lines: d.architecture },
    { id: "challenges", label: "Challenges", lines: d.challenges },
    { id: "optimization", label: "Optimization", lines: d.optimization },
    { id: "scaling", label: "Scaling decisions", lines: d.scaling },
    { id: "results", label: "Results", lines: d.results },
  ];
}

export function ProjectDetailModal({ project, onClose }: Props) {
  // Storytelling state
  const [storyOn, setStoryOn] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [project]);

  // Stop speech on close
  useEffect(() => {
    return () => stopSpeech();
  }, []);

  function stopSpeech() {
    if (typeof window === "undefined") return;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    utterRef.current = null;
  }

  function speak(text: string) {
    if (typeof window === "undefined") return;
    if (!("speechSynthesis" in window)) return;
    stopSpeech();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.02;
    u.pitch = 1;
    u.lang = "en-US";
    utterRef.current = u;
    window.speechSynthesis.speak(u);
  }

  function handleClose() {
    stopSpeech();
    setStoryOn(false);
    setVoiceOn(false);
    setActiveIdx(0);
    onClose();
  }

  function startStory() {
    setStoryOn(true);
    setActiveIdx(0);
  }

  // Auto-advance the story; play voice if enabled
  useEffect(() => {
    if (!project || !storyOn) return;
    const story = buildStory(project);
    const section = story[activeIdx];
    if (!section) return;
    const text = `${section.label}. ${section.lines.join(" ")}`;
    if (voiceOn) speak(text);
    // Pace = ~ a few seconds per section so users can read along
    const dur = Math.max(4500, Math.min(14000, text.length * 45));
    const t = window.setTimeout(() => {
      if (activeIdx < story.length - 1) setActiveIdx((i) => i + 1);
      else {
        setStoryOn(false);
        stopSpeech();
      }
    }, dur);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project, storyOn, activeIdx, voiceOn]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92svh] w-full max-w-5xl grid-rows-[auto_1fr] overflow-hidden rounded-2xl border border-white/10 bg-[#06091a] shadow-[0_30px_120px_-20px_rgba(0,0,0,0.8)]"
          >
            {/* Header bar */}
            <div className="flex items-start gap-3 border-b border-white/10 p-5">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={accentForCategory(project.category)}>{project.category}</Badge>
                  <Badge tone="neutral">{project.year}</Badge>
                  {project.featured && (
                    <Badge tone="amber">
                      <Sparkles className="mr-1 h-3 w-3" />
                      Featured
                    </Badge>
                  )}
                </div>
                <h2
                  id="project-title"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-white"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-white/65">{project.tagline}</p>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close"
                className="rounded-lg p-2 text-white/70 hover:bg-white/5 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body — scrollable, sized by parent grid */}
            <div className="grid grid-cols-1 gap-0 overflow-y-auto md:grid-cols-12">
              {/* Left column — narrative */}
              <div className="space-y-6 p-6 md:col-span-7">
                <ArchitectureDiagram project={project} pulse={storyOn && activeIdx >= 2} />

                {/* Storytelling toolbar */}
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-2">
                  <Button size="sm" onClick={startStory} disabled={storyOn}>
                    <Wand2 className="h-4 w-4" />
                    {storyOn ? "Narrating…" : "Explain this project"}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setVoiceOn((v) => !v)}
                    aria-pressed={voiceOn}
                  >
                    {voiceOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                    {voiceOn ? "Voice on" : "Voice off"}
                  </Button>
                  {storyOn && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setStoryOn(false);
                        stopSpeech();
                      }}
                    >
                      <Square className="h-4 w-4" />
                      Stop
                    </Button>
                  )}
                  <span className="ml-auto text-[11px] text-white/45">
                    Web Speech API · animated SVG · grounded in this project
                  </span>
                </div>

                {/* Story sections */}
                <StoryBody project={project} activeIdx={storyOn ? activeIdx : -1} />
              </div>

              {/* Right column — meta & links */}
              <aside className="space-y-5 border-t border-white/10 p-6 md:col-span-5 md:border-l md:border-t-0">
                <Section title="Tech stack" icon={<Layers className="h-4 w-4" />}>
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-white/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </Section>

                {project.metrics && project.metrics.length > 0 && (
                  <Section title="Metrics">
                    <div className="grid grid-cols-3 gap-2">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-white/10 bg-black/20 p-3 text-center"
                        >
                          <div className="font-display text-base font-semibold gradient-text">
                            {m.value}
                          </div>
                          <div className="mt-0.5 line-clamp-2 text-[10px] uppercase leading-tight tracking-wider text-white/50">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Section>
                )}

                <Section title="Links">
                  <div className="flex flex-wrap gap-2">
                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/85 hover:border-white/20 hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" /> GitHub repo
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-1.5 text-xs text-white/45">
                        <Github className="h-3.5 w-3.5" /> GitHub — coming soon
                      </span>
                    )}
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/85 hover:border-white/20 hover:text-white"
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> Live demo
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/20 bg-amber-300/[0.06] px-3 py-1.5 text-xs text-amber-200">
                        <ExternalLink className="h-3.5 w-3.5" /> Live demo — future scope
                      </span>
                    )}
                  </div>
                </Section>
              </aside>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-white/55">
        {icon}
        {title}
      </p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function StoryBody({ project, activeIdx }: { project: Project; activeIdx: number }) {
  const story = buildStory(project);
  return (
    <div className="space-y-4">
      {story.map((s, i) => {
        const isActive = activeIdx === i;
        return (
          <motion.div
            key={s.id}
            animate={{
              opacity: activeIdx === -1 ? 1 : isActive ? 1 : 0.55,
              scale: isActive ? 1.0 : 0.99,
            }}
            transition={{ duration: 0.35 }}
            className={`rounded-xl border p-4 ${
              isActive
                ? "border-accent-cyan/40 bg-accent-cyan/[0.04]"
                : "border-white/10 bg-white/[0.02]"
            }`}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold tracking-wide text-white">{s.label}</h4>
              <span
                className={`text-[10px] uppercase tracking-[0.18em] ${
                  isActive ? "text-accent-cyan" : "text-white/40"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            {s.lines.length === 1 ? (
              <p className="mt-2 text-sm leading-relaxed text-white/85">{s.lines[0]}</p>
            ) : (
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-white/85">
                {s.lines.map((l, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
