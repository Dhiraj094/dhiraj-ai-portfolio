"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Github, ExternalLink, Sparkles, ArrowUpRight } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { accentForCategory, cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

type Props = { project: Project; onOpen?: (p: Project) => void };

export function ProjectCard({ project, onOpen }: Props) {
  const tone = accentForCategory(project.category);

  // 3D tilt on pointer move (very subtle — 6deg max)
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 220, damping: 22 });
  const sy = useSpring(ry, { stiffness: 220, damping: 22 });
  const rotateX = useTransform(sy, (v) => `${v}deg`);
  const rotateY = useTransform(sx, (v) => `${v}deg`);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rx.set(px * 6);
    ry.set(-py * 6);
  }
  function onLeave() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="group relative h-full"
    >
      <GlassPanel className="flex h-full flex-col overflow-hidden">
        <button
          onClick={() => onOpen?.(project)}
          aria-label={`Open ${project.title}`}
          className="relative aspect-[16/10] w-full overflow-hidden text-left"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "/images/projects/_fallback.svg";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

          {/* Top-left badges in their own column so they NEVER overlap text below */}
          <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
            <Badge tone={tone}>{project.category}</Badge>
            {project.featured && (
              <Badge tone="amber">
                <Sparkles className="mr-1 h-3 w-3" />
                Featured
              </Badge>
            )}
          </div>

          {/* Hover affordance */}
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] text-white/85 backdrop-blur-sm opacity-0 transition group-hover:opacity-100">
            View details <ArrowUpRight className="h-3 w-3" />
          </span>
        </button>

        <div className="flex flex-1 flex-col p-5">
          {/* Title row — bounded line-clamp + min-height so cards align even
              when titles are short. tagline gets its own line. */}
          <h3 className="line-clamp-2 min-h-[2.6rem] font-display text-base font-semibold leading-snug tracking-tight text-white sm:text-lg">
            {project.title}
          </h3>
          <p className="mt-1 line-clamp-2 min-h-[2.4rem] text-xs text-white/55 sm:text-sm">
            {project.tagline}
          </p>

          {project.metrics && (
            <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/5 bg-black/20 p-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="text-center">
                  <div
                    className={cn(
                      "font-display text-sm font-semibold",
                      tone === "cyan" && "text-accent-cyan",
                      tone === "violet" && "text-violet-300",
                      tone === "fuchsia" && "text-fuchsia-300",
                      tone === "emerald" && "text-emerald-300",
                      tone === "amber" && "text-amber-300",
                    )}
                  >
                    {m.value}
                  </div>
                  <div className="mt-0.5 line-clamp-2 text-[10px] uppercase leading-tight tracking-wider text-white/50">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((s) => (
              <span
                key={s}
                className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-white/70"
              >
                {s}
              </span>
            ))}
            {project.stack.length > 5 && (
              <span className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-white/50">
                +{project.stack.length - 5}
              </span>
            )}
          </div>

          <div className="mt-auto flex items-center gap-3 pt-4">
            {project.github && (
              <Link
                href={project.github}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" /> Code
              </Link>
            )}
            {project.demo && (
              <Link
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Demo
              </Link>
            )}
            <button
              onClick={() => onOpen?.(project)}
              className="ml-auto inline-flex items-center gap-1 text-xs text-accent-cyan hover:text-white"
            >
              Open <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </GlassPanel>
    </motion.div>
  );
}
