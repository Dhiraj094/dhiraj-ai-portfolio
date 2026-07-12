"use client";

import { useEffect, useState } from "react";

/**
 * Returns true after first client-side mount. Use to guard browser-only
 * features (e.g. window measurements, Three.js canvases) and avoid
 * hydration mismatches.
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
