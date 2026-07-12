import Link from "next/link";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-white/5 py-12">
      <div className="container flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-2">
          <Link
            href={profile.socials.github}
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/10 p-2 text-white/70 hover:bg-white/5 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </Link>
          <Link
            href={profile.socials.linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/10 p-2 text-white/70 hover:bg-white/5 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </Link>
          <Link
            href={profile.socials.twitter}
            aria-label="Twitter"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/10 p-2 text-white/70 hover:bg-white/5 hover:text-white"
          >
            <Twitter className="h-4 w-4" />
          </Link>
          <Link
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="rounded-lg border border-white/10 p-2 text-white/70 hover:bg-white/5 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </Link>
        </div>

        <p className="text-xs text-white/40">
          © {new Date().getFullYear()} {profile.name}. Engineered with AI.
        </p>
      </div>
    </footer>
  );
}
