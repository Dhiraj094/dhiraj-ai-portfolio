"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SCRIPT: { who: "user" | "ai"; text: string }[] = [
  { who: "user", text: "What does Dhiraj actually build?" },
  {
    who: "ai",
    text: "Neural networks, RAG pipelines, multi-agent LLM systems, and computer-vision platforms — shipped to production, not parked in notebooks.",
  },
  { who: "user", text: "Most impressive ML system?" },
  {
    who: "ai",
    text: "Production RAG over 100K+ docs · hybrid BM25+dense retrieval · transformer reranker · 320 ms p50 · recall@5 = 0.91. Want the architecture?",
  },
  { who: "user", text: "Computer vision work?" },
  {
    who: "ai",
    text: "2D→3D reconstruction: SfM + monocular depth + a learned mesh-cleanup CNN. 12× faster than manual modeling, 94% reconstruction accuracy.",
  },
];

export function HeroTerminal() {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const current = SCRIPT[step];
    if (!current) return;
    let i = 0;
    setTyped("");
    const id = window.setInterval(() => {
      i++;
      setTyped(current.text.slice(0, i));
      if (i >= current.text.length) {
        clearInterval(id);
        const next = window.setTimeout(
          () => setStep((s) => (s + 1) % SCRIPT.length),
          1400,
        );
        return () => clearTimeout(next);
      }
    }, current.who === "ai" ? 18 : 38);
    return () => clearInterval(id);
  }, [step]);

  return (
    <div className="relative h-[360px] overflow-hidden p-4 font-mono text-sm">
      <div className="space-y-3">
        {SCRIPT.slice(0, step).map((line, i) => (
          <Line key={i} who={line.who} text={line.text} />
        ))}
        {SCRIPT[step] && (
          <Line who={SCRIPT[step].who} text={typed} cursor />
        )}
      </div>

      {/* scanline effect */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 h-12 bg-gradient-to-b from-transparent via-accent-cyan/[0.06] to-transparent"
        animate={{ y: [-100, 400] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}

function Line({
  who,
  text,
  cursor,
}: {
  who: "user" | "ai";
  text: string;
  cursor?: boolean;
}) {
  return (
    <div className="flex gap-3">
      <span
        className={
          who === "user"
            ? "shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-white/70"
            : "shrink-0 rounded bg-accent-cyan/15 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-accent-cyan"
        }
      >
        {who === "user" ? "you" : "ai"}
      </span>
      <p className={`leading-relaxed ${cursor ? "terminal-cursor" : ""}`}>
        <span className={who === "ai" ? "text-white" : "text-white/70"}>{text}</span>
      </p>
    </div>
  );
}
