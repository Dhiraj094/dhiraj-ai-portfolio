"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Github, Linkedin, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function ContactSection() {
  return (
    <section id="contact" className="section-pad">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Contact"
          title="Let&rsquo;s build something inevitable"
          description="Open to AI engineering roles, advisory work, and ambitious collaborations."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-10 max-w-3xl"
        >
          <GlassPanel glow strong className="p-8 text-center">
            <p className="text-base text-white/80">
              The fastest way to reach me is by email.
            </p>
            <p className="mt-2 font-display text-2xl font-semibold text-white">
              <Link
                href={`mailto:${profile.email}`}
                className="gradient-text underline-offset-4 hover:underline"
              >
                {profile.email}
              </Link>
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button asChild>
                <Link href={`mailto:${profile.email}`}>
                  <Mail className="h-4 w-4" />
                  Email me
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href={profile.socials.github} target="_blank" rel="noreferrer">
                  <Github className="h-4 w-4" />
                  GitHub
                </Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href={profile.socials.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </Link>
              </Button>
            </div>
          </GlassPanel>
        </motion.div>
      </div>
    </section>
  );
}
