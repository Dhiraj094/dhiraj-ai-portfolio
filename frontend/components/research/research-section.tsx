"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { research } from "@/data/research";

export function ResearchSection() {
  return (
    <section id="research" className="section-pad">
      <div className="container">
        <SectionHeading
          eyebrow="Research & Blogs"
          title="Notes from the lab"
          description="Long-form deep dives on RAG, agents, and computer vision."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {research.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Link href={r.url ?? "#"} className="group block h-full">
                <GlassPanel className="flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={r.cover}
                      alt={r.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = "/images/blog/_fallback.svg";
                      }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-white/50">
                        {new Date(r.date).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs text-white/50">
                        <Clock className="h-3 w-3" />
                        {r.readingMinutes} min
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-white group-hover:text-accent-cyan">
                      {r.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 flex-1 text-sm text-white/70">
                      {r.summary}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex flex-wrap gap-1.5">
                        {r.tags.map((t) => (
                          <Badge key={t} tone="violet">
                            {t}
                          </Badge>
                        ))}
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-white/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-cyan" />
                    </div>
                  </div>
                </GlassPanel>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
