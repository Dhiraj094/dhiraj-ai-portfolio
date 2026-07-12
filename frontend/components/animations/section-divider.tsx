"use client";

import { motion } from "framer-motion";

/**
 * Cinematic horizontal divider that draws itself in on scroll.
 * Used between every major section to keep visual rhythm.
 */
export function SectionDivider() {
  return (
    <div className="relative mx-auto h-px w-full max-w-7xl overflow-hidden">
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="block h-px origin-center bg-gradient-to-r from-transparent via-accent-cyan/40 to-transparent"
      />
    </div>
  );
}
