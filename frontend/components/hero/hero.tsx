"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Cpu, Sparkles, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GlassPanel } from "@/components/ui/glass-panel";
import { TextReveal } from "@/components/animations/text-reveal";
import { profile } from "@/data/profile";
import { HeroTerminal } from "./hero-terminal";
import { HeroFloatingNodes } from "./hero-floating-nodes";

// Heavy canvases are lazy-loaded so they don't block first paint.
const ParticleField = dynamic(
  () => import("@/components/three/particle-field").then((m) => m.ParticleField),
  { loading: () => null },
);
const NeuralNetworkBg = dynamic(
  () => import("@/components/animations/neural-network-bg").then((m) => m.NeuralNetworkBg),
  { loading: () => null },
);

export function Hero() {
  // Mouse-driven parallax — pointer position translates to small offsets
  // for the holographic panel & floating nodes. Springs keep it smooth.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 80, damping: 18, mass: 0.6 });
  const panelTx = useTransform(sx, (v) => v * 8);
  const panelTy = useTransform(sy, (v) => v * 8);

  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onPointerLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <section
      id="hero"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24"
    >
      {/* Decorative layers */}
      <div className="absolute inset-0 -z-10">
        <ParticleField />
        <NeuralNetworkBg layers={[3, 5, 6, 4]} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background/85" />
      </div>

      <div className="container grid items-center gap-12 lg:grid-cols-12">
        {/* Left — copy */}
        <div className="lg:col-span-7">
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            <TextReveal text="I build neural systems" byWord />
            <br />
            <span className="gradient-text">
              <TextReveal text="that ship to production." byWord delay={0.25} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 max-w-xl text-base text-white/65 md:text-lg"
          >
            I&apos;m {profile.name} — AI/ML Engineer at CCTech. I work on
            computer-vision pipelines (YOLO · SAM · Detectron2), multi-agent
            LLM systems, RAG copilots, and 2D→3D BIM reconstruction. Everything
            here is shippable code, not slideware.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg">
              <Link href="#projects">
                <Cpu className="h-4 w-4" />
                Browse projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href="#about">
                <Sparkles className="h-4 w-4" />
                About me
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            <Badge tone="cyan">Computer Vision</Badge>
            <Badge tone="violet">Multi-agent · LangGraph</Badge>
            <Badge tone="fuchsia">2D → 3D BIM</Badge>
            <Badge tone="emerald">FastAPI · Spring Boot</Badge>
          </motion.div>
        </div>

        {/* Right — holographic command panel */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: panelTx, y: panelTy }}
          className="relative lg:col-span-5"
        >
          <GlassPanel glow strong className="overflow-hidden p-1">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-white/60">
              <div className="flex items-center gap-2 font-mono">
                <Terminal className="h-3.5 w-3.5 text-accent-cyan" />
                dhiraj.ai · live session
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-500/70" />
                <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
              </div>
            </div>
            <HeroTerminal />
          </GlassPanel>

          <HeroFloatingNodes />
        </motion.div>
      </div>
    </section>
  );
}
