"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, LogOut, Sparkles } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import { ProjectManager } from "@/components/admin/project-manager";

/**
 * Admin dashboard shell.
 *
 * Local mode only. Username `dhir6` / password `Dhira6701`.
 * 🚨 FIXME(prod): replace `useAuth` with a server-side auth check
 * (Supabase / NextAuth) before deploying.
 */
export default function AdminPage() {
  const { authed, ready, signIn, signOut } = useAuth();
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [err, setErr] = useState("");

  if (!ready) return null;

  if (!authed) {
    return (
      <main className="container flex min-h-[100svh] items-center justify-center py-20">
        <GlassPanel glow strong className="w-full max-w-md p-8">
          <div className="flex items-center gap-2 text-accent-cyan">
            <Lock className="h-5 w-5" />
            <h1 className="font-display text-xl font-semibold">Admin · sign in</h1>
          </div>
          <p className="mt-2 text-sm text-white/65">
            Local mode. Manage projects and content.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const ok = signIn(u.trim(), p);
              if (!ok) setErr("Invalid credentials.");
            }}
            className="mt-5 space-y-3"
          >
            <div>
              <label className="text-xs uppercase tracking-wider text-white/50">
                Username
              </label>
              <input
                value={u}
                onChange={(e) => setU(e.target.value)}
                autoComplete="username"
                className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white placeholder:text-white/40 focus:border-accent-cyan/50 focus:outline-none"
                placeholder="dhir6"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-white/50">
                Password
              </label>
              <input
                value={p}
                onChange={(e) => setP(e.target.value)}
                type="password"
                autoComplete="current-password"
                className="mt-1 h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm text-white placeholder:text-white/40 focus:border-accent-cyan/50 focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            {err && <p className="text-xs text-rose-300">{err}</p>}

            <Button type="submit" className="w-full">
              <Lock className="h-4 w-4" />
              Sign in
            </Button>
          </form>

          <p className="mt-3 text-[11px] text-white/40">
            Local-only auth. Replace with Supabase Auth before deploying.
          </p>
        </GlassPanel>
      </main>
    );
  }

  return (
    <main className="container space-y-6 py-28">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-tight gradient-text">
            Admin · Project Studio
          </h1>
          <p className="mt-1 text-sm text-white/60">
            Add new projects with AI-assisted summarization. Stored locally
            until production wiring.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge tone="emerald">Authenticated</Badge>
          <Button variant="ghost" size="sm" onClick={signOut}>
            <LogOut className="h-4 w-4" />
            Sign out
          </Button>
        </div>
      </div>

      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <ProjectManager />
        </motion.div>
      </AnimatePresence>

      <GlassPanel className="p-5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent-cyan" />
          <h3 className="font-display text-sm font-semibold text-white">
            More tools (placeholders)
          </h3>
        </div>
        <p className="mt-2 text-xs text-white/55">
          Achievements · Blogs · Certifications · Re-embed knowledge base ·
          Eval suite. Wire these to your backend or Supabase the same way as
          Projects above.
        </p>
      </GlassPanel>
    </main>
  );
}
