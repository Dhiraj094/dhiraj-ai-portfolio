"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Slim cyan→violet scroll progress bar pinned to the top of the viewport.
 * Subtle, premium, and a great visual cue that the page is alive.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const w = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
    restDelta: 0.0005,
  });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: w }}
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-accent-cyan via-accent-violet to-accent-fuchsia"
    />
  );
}
