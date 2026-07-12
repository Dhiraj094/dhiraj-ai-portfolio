"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  /** When true, words rise from below; otherwise letters fade in. */
  byWord?: boolean;
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

/**
 * Animated text that staggers in by word. Hero-worthy reveals.
 */
export function TextReveal({ text, className, delay = 0, byWord = true }: Props) {
  if (!byWord) {
    return (
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {text}
      </motion.span>
    );
  }
  const words = text.split(" ");
  return (
    <span className={cn("inline-flex flex-wrap gap-x-[0.35ch]", className)}>
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          custom={i}
          initial="hidden"
          animate="visible"
          variants={wordVariants}
          style={{ transitionDelay: `${delay}s` }}
          className="inline-block"
        >
          {w}
        </motion.span>
      ))}
    </span>
  );
}
