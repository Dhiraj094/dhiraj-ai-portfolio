"use client";

import { motion } from "framer-motion";
import { Trophy, Lock, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { achievements } from "@/data/achievements";
import { accentFor, cn } from "@/lib/utils";

export function AchievementsSection() {
  return (
    <section id="achievements" className="section-pad">
      <div className="container">
        <SectionHeading
          eyebrow="Achievements"
          title="Milestones unlocked"
          description="Production wins, research results, and the impact metrics that backed them up."
          align="center"
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => {
            const tone = accentFor(a.id);
            return (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <GlassPanel className="group h-full p-5">
                  <div className="flex items-start gap-3">
                    <span
                      className={cn(
                        "grid h-10 w-10 shrink-0 place-items-center rounded-xl",
                        tone === "cyan" && "bg-accent-cyan/15 text-accent-cyan",
                        tone === "violet" && "bg-accent-violet/15 text-violet-300",
                        tone === "fuchsia" && "bg-accent-fuchsia/15 text-fuchsia-300",
                        tone === "emerald" && "bg-accent-emerald/15 text-emerald-300",
                        tone === "amber" && "bg-accent-amber/15 text-amber-300",
                      )}
                    >
                      <Trophy className="h-5 w-5" />
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display text-base font-semibold text-white">
                        {a.title}
                      </h3>
                      <p className="text-xs uppercase tracking-wider text-white/50">
                        {a.year} · {a.category}
                      </p>
                    </div>
                    <Lock className="h-4 w-4 text-white/30 transition-all group-hover:rotate-12 group-hover:text-emerald-400" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {a.description}
                  </p>
                  {a.metric && (
                    <div className="mt-4 flex items-center justify-between rounded-xl border border-white/5 bg-black/20 px-3 py-2">
                      <span className="text-[11px] uppercase tracking-wider text-white/50">
                        {a.metric.label}
                      </span>
                      <span className="font-display text-sm font-semibold text-white">
                        {a.metric.value}
                      </span>
                    </div>
                  )}
                  <div className="mt-3 flex items-center text-[11px] text-white/40">
                    <Sparkles className="mr-1 h-3 w-3 text-accent-cyan" />
                    AI-generated impact summary
                  </div>
                </GlassPanel>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
