"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Cinematic particle field for the hero — pure Canvas 2D.
 *
 * Why not React Three Fiber?
 *   R3F v8 + React 18.3 + Next 15 occasionally duplicates React's internals
 *   (the dreaded `ReactCurrentOwner of undefined` error). Canvas 2D is
 *   zero-dependency, faster, and renders the same vibe: a slowly rotating
 *   ring of cyan/violet points with subtle parallax.
 *
 * Performance:
 *   - Single canvas, single rAF loop, no reflows.
 *   - Particle count halved under prefers-reduced-motion.
 *   - Pauses when off-screen via IntersectionObserver.
 */
export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const PARTICLE_COUNT = reduced ? 120 : 380;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;
    let mouseX = 0;
    let mouseY = 0;
    let rafId = 0;
    let visible = true;
    let t = 0;

    type P = {
      // polar coordinates around the center, projected via simple 3D rotation
      angle: number;
      radius: number;
      tilt: number; // y-offset within the ring band
      speed: number; // radians/second
      hue: number; // 0..1 mix between cyan and violet
      size: number;
    };

    function resize() {
      const r = canvas!.getBoundingClientRect();
      width = r.width;
      height = r.height;
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = width / 2;
      cy = height / 2;
    }

    function makeParticles(): P[] {
      const out: P[] = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        out.push({
          angle: Math.random() * Math.PI * 2,
          radius: 140 + Math.random() * 220,
          tilt: (Math.random() - 0.5) * 90,
          speed: (Math.random() * 0.0006 + 0.00015) * (Math.random() < 0.5 ? -1 : 1),
          hue: Math.random(),
          size: 0.7 + Math.random() * 1.6,
        });
      }
      return out;
    }

    let particles = makeParticles();

    // Color palette — cyan -> violet
    const A = { r: 0, g: 229, b: 255 };
    const B = { r: 124, g: 58, b: 237 };

    function draw(now: number) {
      if (!visible) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      const dt = now - t;
      t = now;

      ctx!.clearRect(0, 0, width, height);

      // soft parallax follows the cursor (very subtle)
      const px = (mouseX - cx) * 0.04;
      const py = (mouseY - cy) * 0.04;

      ctx!.globalCompositeOperation = "lighter";

      for (const p of particles) {
        p.angle += p.speed * dt;
        // Pseudo-3D: x in [-radius, radius], depth z in [-radius, radius]
        const x = Math.cos(p.angle) * p.radius;
        const z = Math.sin(p.angle) * p.radius;
        // Project z onto perspective scale so back particles shrink
        const persp = 1 / (1 + z * 0.0015);
        const sx = cx + x * persp + px;
        const sy = cy + p.tilt * persp + py * (z > 0 ? 1 : 0.4);

        const r = Math.round(A.r * (1 - p.hue) + B.r * p.hue);
        const g = Math.round(A.g * (1 - p.hue) + B.g * p.hue);
        const b = Math.round(A.b * (1 - p.hue) + B.b * p.hue);

        const alpha = 0.25 + 0.65 * persp;
        const size = p.size * persp;

        ctx!.beginPath();
        ctx!.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx!.arc(sx, sy, size, 0, Math.PI * 2);
        ctx!.fill();
      }

      // Glow ring in the middle
      const grad = ctx!.createRadialGradient(cx, cy, 0, cx, cy, 240);
      grad.addColorStop(0, "rgba(0,229,255,0.10)");
      grad.addColorStop(0.4, "rgba(124,58,237,0.06)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx!.fillStyle = grad;
      ctx!.fillRect(0, 0, width, height);

      rafId = requestAnimationFrame(draw);
    }

    resize();
    t = performance.now();
    rafId = requestAnimationFrame(draw);

    const onResize = () => {
      resize();
      particles = makeParticles();
    };
    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouseX = e.clientX - r.left;
      mouseY = e.clientY - r.top;
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible = e.isIntersecting;
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      io.disconnect();
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="absolute inset-0 h-full w-full"
      style={{ display: "block" }}
    />
  );
}
