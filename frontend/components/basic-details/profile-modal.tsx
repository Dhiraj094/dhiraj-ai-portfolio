"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  MapPin,
  Mail,
  Phone,
  GraduationCap,
  Languages,
  Briefcase,
  Github,
  Linkedin,
  Twitter,
} from "lucide-react";
import { profile } from "@/data/profile";
import { Badge } from "@/components/ui/badge";

type Props = {
  open: boolean;
  onClose: () => void;
};

/**
 * Full profile modal. Opens when the user clicks the avatar or the
 * "View full profile" affordance on the Basic Details card.
 */
export function ProfileModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const b = profile.basics;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-title"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[92svh] w-full max-w-3xl grid-rows-[auto_1fr] overflow-hidden rounded-2xl border border-white/10 bg-[#06091a] shadow-[0_30px_120px_-20px_rgba(0,0,0,0.8)]"
          >
            {/* Header */}
            <div className="relative flex items-start gap-4 border-b border-white/10 p-6">
              {/* glow ribbon */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-accent-cyan/10 via-accent-violet/5 to-transparent"
              />

              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-accent-cyan/30 to-accent-violet/30 ring-1 ring-white/10">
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
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-[0.2em] text-accent-cyan">
                  AI/ML Engineer
                </p>
                <h2
                  id="profile-title"
                  className="font-display text-2xl font-semibold tracking-tight text-white"
                >
                  {profile.name}
                </h2>
                <p className="mt-1 text-sm text-white/65">{profile.tagline}</p>
              </div>

              <button
                onClick={onClose}
                aria-label="Close"
                className="rounded-lg p-2 text-white/70 hover:bg-white/5 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 overflow-y-auto p-6">
              <Section title="About">
                <p className="text-sm leading-relaxed text-white/85">{profile.bio}</p>
              </Section>

              <div className="grid gap-4 md:grid-cols-2">
                <InfoCard icon={<Briefcase className="h-4 w-4" />} title="Current role">
                  <span className="text-white/85">{b.role}</span>
                  <span className="text-white/45"> · {b.company}</span>
                  <span className="text-white/45"> · {b.yearsExperience}+ yrs</span>
                </InfoCard>
                <InfoCard icon={<MapPin className="h-4 w-4" />} title="Location">
                  <span className="text-white/85">{profile.location}</span>
                </InfoCard>
                <InfoCard icon={<Mail className="h-4 w-4" />} title="Email">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-white/85 hover:text-accent-cyan"
                  >
                    {profile.email}
                  </a>
                </InfoCard>
                {profile.phone && (
                  <InfoCard icon={<Phone className="h-4 w-4" />} title="Phone">
                    <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="text-white/85 hover:text-accent-cyan">
                      {profile.phone}
                    </a>
                  </InfoCard>
                )}
                <InfoCard icon={<GraduationCap className="h-4 w-4" />} title="Education">
                  {b.education.map((e, i) => (
                    <div key={i}>
                      <span className="text-white/85">{e.degree}</span>
                      <span className="text-white/45"> · {e.school}, {e.year}</span>
                    </div>
                  ))}
                </InfoCard>
                <InfoCard icon={<Languages className="h-4 w-4" />} title="Languages">
                  <span className="text-white/85">{b.languages.join(" · ")}</span>
                </InfoCard>
              </div>

              <Section title="Focus areas">
                <div className="flex flex-wrap gap-1.5">
                  {b.focusAreas.map((f) => (
                    <Badge key={f} tone="cyan">
                      {f}
                    </Badge>
                  ))}
                </div>
              </Section>

              <Section title="Quick stats">
                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {b.quickStats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl border border-white/10 bg-black/20 p-3 text-center"
                    >
                      <div className="font-display text-lg font-semibold gradient-text">
                        {s.value}
                      </div>
                      <div className="mt-0.5 text-[11px] uppercase tracking-wider text-white/55">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </Section>

              <Section title="Find me">
                <div className="flex flex-wrap gap-2">
                  <SocialLink href={profile.socials.github} icon={<Github className="h-3.5 w-3.5" />}>
                    GitHub
                  </SocialLink>
                  <SocialLink href={profile.socials.linkedin} icon={<Linkedin className="h-3.5 w-3.5" />}>
                    LinkedIn
                  </SocialLink>
                  <SocialLink href={profile.socials.twitter} icon={<Twitter className="h-3.5 w-3.5" />}>
                    Twitter
                  </SocialLink>
                </div>
              </Section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-white/55">{title}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-sm">
      <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/55">
        <span className="text-accent-cyan/80">{icon}</span> {title}
      </p>
      <div className="mt-1 leading-relaxed">{children}</div>
    </div>
  );
}

function SocialLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/85 hover:border-white/20 hover:text-white"
    >
      {icon} {children}
    </a>
  );
}
