"use client";

import { useEffect, useState, useCallback } from "react";
import type { Project } from "@/data/projects";

const KEY = "dhiraj.ai/admin-projects";

/**
 * Local-only project store. Persists projects added via the admin UI to
 * localStorage so they survive a refresh.
 *
 * 🚨 FIXME(prod): swap for an authenticated REST/Supabase call. The shape
 * of `Project` matches `frontend/data/projects.ts` so a future API can
 * return the same objects unchanged.
 */
export function useProjectStore() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setProjects(JSON.parse(raw));
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(projects));
    } catch {
      // quota errors etc. — silent
    }
  }, [projects, hydrated]);

  const add = useCallback((p: Project) => {
    setProjects((prev) => [p, ...prev.filter((x) => x.id !== p.id)]);
  }, []);

  const remove = useCallback((id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const clear = useCallback(() => setProjects([]), []);

  return { projects, hydrated, add, remove, clear };
}
