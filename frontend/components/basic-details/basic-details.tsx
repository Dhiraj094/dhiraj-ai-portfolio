"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  GraduationCap,
  Languages,
  Sparkles,
  Mail,
  Brain,
  Network,
  Layers,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassPanel } from "@/components/ui/glass-panel";
import { profile } from "@/data/profile";
import { ProfileModal } from "./profile-modal";
import { AnimatedNumber } from "@/components/animations/animated-number";

/**
 * "Basic Details" — LinkedIn-style profile card placed near the top of
 * the portfolio. Click the avatar OR the "View full profile" link to
 * open the full-bio modal.
 */
export function BasicDetails() {
  const [open, setOpen] = useState(false);
  const b = profile.basics;

  return (
    <section id="about" className="section-pad">
      <div className="container">
        <SectionHeading
          eyebrow="Profile"
          title="At a glance"
          description="The 30-second version: who I am, what I focus on, and the metrics I&rsquo;ve shipped."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Left — identity card */}
          <GlassPanel strong glow className="p-6 lg:col-span-5">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setOpen(true)}
                aria-label="Open full profile"
                className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-accent-cyan/30 to-accent-violet/30 ring-1 ring-white/10 transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/60"
              >
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "/images/profile/avatar-placeholder.svg";
                  }}
                />
                <span className="pointer-events-none absolute inset-0 grid place-items-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5 text-white" />
                </span>
              </button>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-[0.2em] text-accent-cyan">
                  AI/ML Engineer
                </p>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                  {profile.name}
                </h3>
                <p className="text-sm text-white/65">{profile.tagline}</p>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-sm">
              <Row icon={<Briefcase className="h-4 w-4" />}>
                <span className="text-white/85">{b.role}</span>
                <span className="text-white/40"> · {b.company}</span>
                <span className="text-white/40"> · {b.yearsExperience}+ yrs</span>
              </Row>
              <Row icon={<MapPin className="h-4 w-4" />}>
                <span className="text-white/85">{profile.location}</span>
              </Row>
              <Row icon={<Mail className="h-4 w-4" />}>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-white/85 hover:text-accent-cyan"
                >
                  {profile.email}
                </a>
              </Row>
              {profile.phone && (
                <Row icon={<Phone className="h-4 w-4" />}>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="text-white/85 hover:text-accent-cyan"
                  >
                    {profile.phone}
                  </a>
                </Row>
              )}
              <Row icon={<GraduationCap className="h-4 w-4" />}>
                {b.education.map((e, i) => (
                  <span key={i} className="text-white/85">
                    {e.degree}
                    <span className="text-white/40">
                      {" · "}
                      {e.school}, {e.year}
                    </span>
                  </span>
                ))}
              </Row>
              <Row icon={<Languages className="h-4 w-4" />}>
                <span className="text-white/85">{b.languages.join(" · ")}</span>
              </Row>
            </div>

            <button
              onClick={() => setOpen(true)}
              className="mt-6 inline-flex items-center gap-1.5 text-sm text-accent-cyan transition-colors hover:text-white"
            >
              View full profile <ArrowUpRight className="h-4 w-4" />
            </button>
          </GlassPanel>

          {/* Right — focus areas + quick stats */}
          <div className="space-y-6 lg:col-span-7">
            <GlassPanel className="p-6">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-cyan/15 text-accent-cyan">
                  <Brain className="h-4 w-4" />
                </span>
                <h4 className="font-display text-lg font-semibold text-white">
                  Focus areas
                </h4>
              </div>
              <p className="mt-1 text-sm text-white/60">
                Where I spend my deep-work hours.
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {b.focusAreas.map((f, i) => (
                  <motion.div
                    key={f}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-white/85"
                  >
                    <FocusIcon name={f} />
                    {f}
                  </motion.div>
                ))}
              </div>
            </GlassPanel>

            <GlassPanel className="p-6">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-violet/15 text-violet-300">
                  <Sparkles className="h-4 w-4" />
                </span>
                <h4 className="font-display text-lg font-semibold text-white">
                  Quick stats
                </h4>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                {b.quickStats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className="rounded-xl border border-white/10 bg-black/20 p-3 text-center"
                  >
                    <div className="font-display text-xl font-semibold gradient-text">
                      <AnimatedNumber value={s.value} />
                    </div>
                    <div className="mt-1 text-[11px] uppercase tracking-wider text-white/50">
                      {s.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>

      <ProfileModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}

function Row({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 text-white/80">
      <span className="mt-0.5 text-accent-cyan/80">{icon}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function FocusIcon({ name }: { name: string }) {
  const lower = name.toLowerCase();
  let Icon: React.ComponentType<{ className?: string }> = Sparkles;
  if (lower.includes("language")) Icon = Brain;
  else if (lower.includes("retrieval")) Icon = Layers;
  else if (lower.includes("agent")) Icon = Network;
  else if (lower.includes("vision")) Icon = Layers;
  else if (lower.includes("neural")) Icon = Network;
  else if (lower.includes("mlops")) Icon = Layers;
  return <Icon className="h-3.5 w-3.5 text-accent-cyan" />;
}
