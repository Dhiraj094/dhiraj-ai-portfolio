"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/data/experience";
import { formatYearMonth } from "@/lib/utils";

export function ExperienceTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 20%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="section-pad">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="From research prototypes to production AI"
          description="Apple-style scroll story — the spine fills as you read."
        />

        <div ref={ref} className="relative mt-14">
          {/* spine */}
          <div className="absolute bottom-0 left-4 top-0 w-px bg-white/10 md:left-1/2" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-4 top-0 w-px bg-gradient-to-b from-accent-cyan via-accent-violet to-accent-fuchsia md:left-1/2"
          />

          <div className="space-y-12">
            {experience.map((e, i) => {
              const right = i % 2 === 0;
              return (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid gap-6 md:grid-cols-2"
                >
                  <div
                    className={right ? "md:col-start-2" : "md:col-start-1 md:row-start-1"}
                  >
                    <GlassPanel className="p-6">
                      <div className="mb-2 flex items-center gap-2">
                        <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-accent-cyan to-accent-violet text-black">
                          <Briefcase className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-white">
                            {e.role}
                          </h3>
                          <p className="text-sm text-white/60">
                            {e.company} · {e.location}
                          </p>
                        </div>
                        <Badge tone="cyan" className="ml-auto">
                          {formatYearMonth(e.start)} —{" "}
                          {e.end ? formatYearMonth(e.end) : "Present"}
                        </Badge>
                      </div>

                      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-white/80">
                        {e.highlights.map((h, j) => (
                          <li key={j} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {e.stack.map((s) => (
                          <span
                            key={s}
                            className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-white/70"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </GlassPanel>
                  </div>

                  {/* node on the spine */}
                  <span
                    className="absolute left-3 top-6 h-3 w-3 rounded-full bg-accent-cyan ring-4 ring-accent-cyan/20 md:left-1/2 md:-translate-x-1/2"
                    aria-hidden
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
