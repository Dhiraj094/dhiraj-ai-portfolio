"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * NeuralDeck logo.
 *
 * Default: an animated inline SVG neural-net mark + wordmark.
 * Override: drop your own logo at one of:
 *   - /public/images/icons/logo.svg   (preferred)
 *   - /public/images/icons/logo.png
 *
 * On mount we HEAD-probe each candidate; if found, that file replaces
 * the inline SVG WITHOUT changing its drawing — we only wrap it with
 * an animated halo and a tiny hover scale so it still feels alive.
 */
const CANDIDATES = ["/images/icons/logo.svg", "/images/icons/logo.png"];

export function Logo({ size = 36 }: { size?: number }) {
  const [customSrc, setCustomSrc] = useState<string | null>(null);
  const [probed, setProbed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const src of CANDIDATES) {
        try {
          const res = await fetch(src, { method: "HEAD", cache: "no-store" });
          if (res.ok && !cancelled) {
            setCustomSrc(src);
            break;
          }
        } catch {
          // ignore — try next candidate
        }
      }
      if (!cancelled) setProbed(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <span className="inline-flex items-center gap-2.5">
      <motion.span
        whileHover={{ scale: 1.06 }}
        transition={{ type: "spring", stiffness: 320, damping: 18 }}
        className="relative grid place-items-center"
        style={{ width: size, height: size }}
      >
        {/* Halo — animates regardless of which logo is rendered */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-xl bg-[radial-gradient(closest-side,rgba(0,229,255,0.35),transparent_70%)] blur-md"
          animate={{ opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />

        {customSrc ? (
          // The user's uploaded logo — design preserved, motion added by halo + hover
          <Image
            src={customSrc}
            alt="NeuralDeck"
            width={size}
            height={size}
            className="relative z-10"
            priority
          />
        ) : (
          // Default inline SVG (only rendered until probe finishes; if no
          // custom file, this stays — preserving the design we built).
          <InlineMark size={size} dim={!probed} />
        )}
      </motion.span>

      <span className="font-display text-sm font-semibold tracking-wide text-white">
        Neural<span className="gradient-text">Deck</span>
      </span>
    </span>
  );
}

function InlineMark({ size, dim }: { size: number; dim?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="NeuralDeck"
      className="relative z-10"
      style={{ opacity: dim ? 0.85 : 1, transition: "opacity 200ms ease" }}
    >
      <defs>
        <linearGradient id="ndlg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00E5FF" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <g stroke="url(#ndlg)" strokeWidth="2" fill="none" opacity="0.9">
        <line x1="14" y1="20" x2="32" y2="14" />
        <line x1="14" y1="20" x2="32" y2="32" />
        <line x1="14" y1="44" x2="32" y2="32" />
        <line x1="14" y1="44" x2="32" y2="50" />
        <line x1="32" y1="14" x2="50" y2="20" />
        <line x1="32" y1="32" x2="50" y2="20" />
        <line x1="32" y1="32" x2="50" y2="44" />
        <line x1="32" y1="50" x2="50" y2="44" />
      </g>
      <g>
        <circle cx="14" cy="20" r="3.6" fill="#00E5FF" />
        <circle cx="14" cy="44" r="3.6" fill="#00E5FF" />
        <circle cx="32" cy="14" r="3.6" fill="#7C3AED" />
        <motion.circle
          cx="32"
          cy="32"
          r="4.4"
          fill="#D946EF"
          animate={{ scale: [0.85, 1.15, 0.85] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "32px 32px" }}
        />
        <circle cx="32" cy="50" r="3.6" fill="#7C3AED" />
        <circle cx="50" cy="20" r="3.6" fill="#00E5FF" />
        <circle cx="50" cy="44" r="3.6" fill="#00E5FF" />
      </g>
    </svg>
  );
}
