"use client";

import { motion } from "framer-motion";
import { Brain, Database, Network } from "lucide-react";

/**
 * Decorative floating "system nodes" anchored relative to the hero panel.
 * Positions are tuned so they hug the corners of the panel without
 * overlapping its content. Hidden below `lg` to avoid crowding.
 */
const NODES = [
  { icon: Brain, label: "Multi-Agent", x: "-14%", y: "-6%", delay: 0 },
  { icon: Database, label: "Vector DB", x: "94%", y: "12%", delay: 0.4 },
  { icon: Network, label: "RAG Graph", x: "94%", y: "92%", delay: 0.8 },
];

export function HeroFloatingNodes() {
  return (
    <>
      {NODES.map(({ icon: Icon, label, x, y, delay }) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1 + delay, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute hidden lg:block"
          style={{ left: x, top: y, transform: "translate(-50%, -50%)" }}
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay, ease: "easeInOut" }}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/45 px-3 py-2 backdrop-blur-xl shadow-glow"
          >
            <Icon className="h-4 w-4 text-accent-cyan" />
            <span className="text-xs font-medium text-white/85">{label}</span>
          </motion.div>
        </motion.div>
      ))}
    </>
  );
}
