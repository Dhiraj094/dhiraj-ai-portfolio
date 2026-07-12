"use client";

import { useEffect, useState } from "react";

/**
 * Throttled mouse-position hook used by the cursor aura
 * and the hero parallax effects.
 */
export function useMousePosition() {
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: -1, y: -1 });

  useEffect(() => {
    let raf = 0;
    let lastEvt: MouseEvent | null = null;

    const onMove = (e: MouseEvent) => {
      lastEvt = e;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        if (lastEvt) setPos({ x: lastEvt.clientX, y: lastEvt.clientY });
        raf = 0;
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return pos;
}
