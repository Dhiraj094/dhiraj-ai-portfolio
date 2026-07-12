"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

/**
 * Animated multi-layer perceptron rendered as Canvas 2D.
 *
 * - N layers, fully connected
 * - Pulses traveling along the edges (signal propagation vibe)
 * - Nodes brighten when a pulse reaches them
 *
 * Used as a decorative background that ties the visual language directly
 * to neural networks / ML / DL.
 */

type Node = { x: number; y: number; activation: number };
type Edge = { a: Node; b: Node; weight: number; pulse: number };

const DEFAULT_LAYERS = [3, 5, 5, 3];

export function NeuralNetworkBg({
  layers = DEFAULT_LAYERS,
  className,
}: {
  layers?: number[];
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();
  // Avoid re-running the whole setup effect when the caller passes a new
  // array literal on every render (e.g. `layers={[4,6,8]}` inline in JSX) —
  // only the layer *shape* should matter, not the array's identity.
  const layersKey = layers.join(",");

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = 0;
    let H = 0;
    let raf = 0;
    let last = performance.now();

    let nodes: Node[][] = [];
    let edges: Edge[] = [];

    function resize() {
      const r = canvas!.getBoundingClientRect();
      W = r.width;
      H = r.height;
      if (W <= 0 || H <= 0) return;
      canvas!.width = Math.floor(W * dpr);
      canvas!.height = Math.floor(H * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function build() {
      nodes = [];
      const layerShape = layersKey.split(",").map(Number);
      const padX = W * 0.08;
      const usableW = W - padX * 2;
      for (let l = 0; l < layerShape.length; l++) {
        const layer: Node[] = [];
        const count = layerShape[l];
        const x = padX + (usableW * l) / (layerShape.length - 1);
        const padY = H * 0.18;
        const usableH = H - padY * 2;
        for (let n = 0; n < count; n++) {
          const y = padY + (usableH * n) / Math.max(1, count - 1);
          layer.push({ x, y, activation: 0 });
        }
        nodes.push(layer);
      }
      edges = [];
      for (let l = 0; l < nodes.length - 1; l++) {
        for (const a of nodes[l]) {
          for (const b of nodes[l + 1]) {
            edges.push({
              a,
              b,
              weight: Math.random() * 0.7 + 0.15,
              // Stagger pulses along (0..1) so the network always looks alive
              pulse: Math.random(),
            });
          }
        }
      }
    }

    function draw(now: number) {
      const dt = (now - last) / 1000;
      last = now;

      // Retry until the element actually has a real size — fixes the case
      // where layout wasn't settled yet on the very first effect run.
      if (W <= 0 || H <= 0 || nodes.length === 0) {
        resize();
        raf = requestAnimationFrame(draw);
        return;
      }

      ctx!.clearRect(0, 0, W, H);

      // edges
      for (const e of edges) {
        e.pulse += dt * (reduced ? 0.05 : 0.18) * e.weight;
        if (e.pulse > 1) {
          e.pulse = 0;
          e.b.activation = 1; // light up the receiving neuron
        }

        // base line
        ctx!.strokeStyle = `rgba(0,229,255,${0.08 + 0.1 * e.weight})`;
        ctx!.lineWidth = 1;
        ctx!.beginPath();
        ctx!.moveTo(e.a.x, e.a.y);
        ctx!.lineTo(e.b.x, e.b.y);
        ctx!.stroke();

        // travelling pulse
        const px = e.a.x + (e.b.x - e.a.x) * e.pulse;
        const py = e.a.y + (e.b.y - e.a.y) * e.pulse;
        ctx!.fillStyle = `rgba(217,70,239,${0.35 + 0.35 * e.weight})`;
        ctx!.beginPath();
        ctx!.arc(px, py, 2, 0, Math.PI * 2);
        ctx!.fill();
      }

      // nodes
      for (const layer of nodes) {
        for (const n of layer) {
          // decay
          n.activation = Math.max(0, n.activation - dt * 1.4);
          const r = 4 + 5 * n.activation;
          const grd = ctx!.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 4);
          grd.addColorStop(0, `rgba(0,229,255,${0.35 + 0.45 * n.activation})`);
          grd.addColorStop(1, "rgba(0,229,255,0)");
          ctx!.fillStyle = grd;
          ctx!.beginPath();
          ctx!.arc(n.x, n.y, r * 4, 0, Math.PI * 2);
          ctx!.fill();

          ctx!.fillStyle = `rgba(255,255,255,${0.45 + 0.4 * n.activation})`;
          ctx!.beginPath();
          ctx!.arc(n.x, n.y, r * 0.5 + 1.2, 0, Math.PI * 2);
          ctx!.fill();
        }
      }

      raf = requestAnimationFrame(draw);
    }

    resize();
    raf = requestAnimationFrame(draw);

    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    // More reliable than `resize` alone — catches layout settling that
    // doesn't fire a window resize event (e.g. fonts loading in, initial
    // paint of a `position: fixed` ancestor).
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [layersKey, reduced]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={className ?? "absolute inset-0 h-full w-full"}
      style={{ display: "block" }}
    />
  );
}
