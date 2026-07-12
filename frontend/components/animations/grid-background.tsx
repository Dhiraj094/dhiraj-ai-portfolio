"use client";

import { NeuralNetworkBg } from "./neural-network-bg";

/**
 * Pure-CSS animated grid + radial glow that sits behind everything, plus a
 * persistent animated neural-network canvas so the whole site — not just
 * the hero — reads as an AI product, not just a dark theme with accents.
 */
export function GridBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="grid-bg absolute inset-0 opacity-70" />
      <div className="absolute inset-0 bg-radial-glow" />
      {/* large drifting blobs */}
      <div className="absolute -top-40 left-1/3 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-accent-violet/15 blur-3xl animate-float" />
      <div
        className="absolute -bottom-40 right-1/4 h-[36rem] w-[36rem] rounded-full bg-accent-cyan/15 blur-3xl animate-float"
        style={{ animationDelay: "-3s" }}
      />
      <NeuralNetworkBg
        layers={[4, 6, 8, 6, 4]}
        className="absolute inset-0 h-full w-full opacity-25"
      />
    </div>
  );
}
