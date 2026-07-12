"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

/**
 * Auto-generated architecture diagram — chooses a topology that makes
 * sense for the project category.
 *
 *  - Computer Vision  → linear: Input → Detect → Segment → Reconstruct → Output
 *  - GenAI           → fan-in: User → Retrieve / Tools → LLM → Answer
 *  - AI (agents)     → coordinator-worker hub
 *  - Backend         → service grid
 *  - default         → 3-stage pipeline
 *
 * Pulses animate when `pulse` is true (driven by the storytelling step).
 */
export function ArchitectureDiagram({
  project,
  pulse,
}: {
  project: Project;
  pulse?: boolean;
}) {
  const nodes = pickTopology(project);

  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-4">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs uppercase tracking-wider text-white/55">
          Architecture
        </p>
        <p className="text-[11px] text-white/40">{nodes.kind}</p>
      </div>
      <svg viewBox="0 0 700 220" className="h-[180px] w-full md:h-[220px]">
        <defs>
          <linearGradient id="adg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>

        {/* edges */}
        {nodes.edges.map((e, i) => {
          const a = nodes.nodes[e.from];
          const b = nodes.nodes[e.to];
          return (
            <g key={i}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="rgba(255,255,255,0.18)"
                strokeWidth={1.5}
              />
              {pulse && (
                <motion.circle
                  r={3.5}
                  fill="url(#adg)"
                  initial={{ cx: a.x, cy: a.y, opacity: 0 }}
                  animate={{
                    cx: [a.x, b.x],
                    cy: [a.y, b.y],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    delay: i * 0.18,
                    ease: "easeInOut",
                  }}
                />
              )}
            </g>
          );
        })}

        {/* nodes */}
        {nodes.nodes.map((n, i) => (
          <g key={i}>
            <rect
              x={n.x - n.w / 2}
              y={n.y - n.h / 2}
              width={n.w}
              height={n.h}
              rx={10}
              fill="rgba(0,229,255,0.08)"
              stroke="rgba(0,229,255,0.35)"
            />
            <text
              x={n.x}
              y={n.y - 2}
              textAnchor="middle"
              fontFamily="system-ui"
              fontSize="13"
              fontWeight={600}
              fill="rgba(255,255,255,0.95)"
            >
              {n.label}
            </text>
            {n.sub && (
              <text
                x={n.x}
                y={n.y + 14}
                textAnchor="middle"
                fontFamily="system-ui"
                fontSize="10"
                fill="rgba(255,255,255,0.6)"
              >
                {n.sub}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

type Node = { x: number; y: number; w: number; h: number; label: string; sub?: string };
type Topology = { kind: string; nodes: Node[]; edges: { from: number; to: number }[] };

function pickTopology(p: Project): Topology {
  const cat = p.category;
  const stack = p.stack;
  const has = (s: string) => stack.some((x) => x.toLowerCase().includes(s.toLowerCase()));

  if (cat === "Computer Vision") {
    return {
      kind: "Vision pipeline",
      nodes: [
        { x: 80, y: 110, w: 130, h: 56, label: "Input", sub: "DWG · PDF · Image" },
        { x: 240, y: 110, w: 130, h: 56, label: "Detect", sub: has("yolo") ? "YOLO" : "CNN" },
        { x: 400, y: 110, w: 130, h: 56, label: "Segment", sub: has("sam") ? "SAM + Detectron2" : "Segmentation" },
        { x: 560, y: 110, w: 130, h: 56, label: "Reconstruct", sub: "Geometry engine" },
      ],
      edges: [
        { from: 0, to: 1 },
        { from: 1, to: 2 },
        { from: 2, to: 3 },
      ],
    };
  }

  if (cat === "GenAI") {
    return {
      kind: "RAG / agentic flow",
      nodes: [
        { x: 80, y: 60, w: 130, h: 50, label: "User", sub: "query" },
        { x: 80, y: 160, w: 130, h: 50, label: "Tools", sub: has("earth") ? "GEE" : "APIs" },
        { x: 280, y: 110, w: 150, h: 56, label: "Retrieve", sub: has("faiss") ? "FAISS" : "Vector DB" },
        { x: 480, y: 110, w: 130, h: 56, label: "LLM", sub: has("groq") ? "Groq" : "OpenAI" },
        { x: 640, y: 110, w: 50, h: 50, label: "↦", sub: "answer" },
      ],
      edges: [
        { from: 0, to: 2 },
        { from: 1, to: 2 },
        { from: 2, to: 3 },
        { from: 3, to: 4 },
      ],
    };
  }

  if (cat === "AI") {
    // Coordinator-worker hub
    return {
      kind: "Coordinator-worker agents",
      nodes: [
        { x: 350, y: 110, w: 140, h: 60, label: "Coordinator", sub: "graph state" },
        { x: 120, y: 50, w: 110, h: 46, label: "PM", sub: "PRD" },
        { x: 120, y: 170, w: 110, h: 46, label: "Engineer", sub: "code" },
        { x: 580, y: 50, w: 110, h: 46, label: "Architect", sub: "design" },
        { x: 580, y: 170, w: 110, h: 46, label: "Verifier", sub: "checks" },
      ],
      edges: [
        { from: 0, to: 1 },
        { from: 0, to: 2 },
        { from: 0, to: 3 },
        { from: 0, to: 4 },
      ],
    };
  }

  if (cat === "Backend") {
    return {
      kind: "Service mesh",
      nodes: [
        { x: 100, y: 60, w: 130, h: 46, label: "Gateway", sub: "REST" },
        { x: 100, y: 160, w: 130, h: 46, label: "Auth", sub: "OAuth" },
        { x: 320, y: 60, w: 130, h: 46, label: "Order Svc", sub: "Spring" },
        { x: 320, y: 160, w: 130, h: 46, label: "Billing Svc", sub: "Spring" },
        { x: 540, y: 110, w: 130, h: 56, label: "Postgres", sub: "RDS" },
      ],
      edges: [
        { from: 0, to: 2 },
        { from: 0, to: 3 },
        { from: 1, to: 0 },
        { from: 2, to: 4 },
        { from: 3, to: 4 },
      ],
    };
  }

  // Default — three-stage pipeline
  return {
    kind: "Pipeline",
    nodes: [
      { x: 120, y: 110, w: 140, h: 56, label: "Input" },
      { x: 350, y: 110, w: 140, h: 56, label: "Process" },
      { x: 580, y: 110, w: 140, h: 56, label: "Output" },
    ],
    edges: [
      { from: 0, to: 1 },
      { from: 1, to: 2 },
    ],
  };
}
