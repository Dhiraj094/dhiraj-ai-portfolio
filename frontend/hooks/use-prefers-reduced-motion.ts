"use client";

import { useEffect, useState } from "react";

/**
 * Listens to (prefers-reduced-motion: reduce) so heavy 3D / particle
 * components can short-circuit gracefully.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);
  return reduced;
}
