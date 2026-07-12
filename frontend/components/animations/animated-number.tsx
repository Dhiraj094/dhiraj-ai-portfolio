"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts a number from 0 → target when the element scrolls into view.
 * Pass any string with a numeric core ("70%", "+35%", "3×", "100K+") and
 * the leading number will animate while suffixes/prefixes stay fixed.
 */
export function AnimatedNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/(-?[\d,.]+)/);
  const numeric = match ? parseFloat(match[1].replace(/,/g, "")) : null;
  const prefix = match ? value.slice(0, match.index!) : "";
  const suffix = match ? value.slice(match.index! + match[1].length) : value;

  const [display, setDisplay] = useState<string>(numeric == null ? value : prefix + "0" + suffix);

  useEffect(() => {
    if (numeric == null || !ref.current) return;
    const el = ref.current;
    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !started) {
            started = true;
            const start = performance.now();
            const dur = 1200;
            const tick = (now: number) => {
              const t = Math.min(1, (now - start) / dur);
              const eased = 1 - Math.pow(1 - t, 3);
              const v = numeric * eased;
              const formatted =
                Number.isInteger(numeric) ? Math.round(v).toString() : v.toFixed(1);
              setDisplay(prefix + formatted + suffix);
              if (t < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            io.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [numeric, prefix, suffix]);

  return <span ref={ref}>{display}</span>;
}
