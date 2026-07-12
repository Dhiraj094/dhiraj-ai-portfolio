"use client";

import { useEffect, useState, useCallback } from "react";
import { login as doLogin, logout as doLogout, isAuthenticated } from "@/lib/auth";

/**
 * Tiny client-side auth hook. Re-checks sessionStorage on mount to
 * survive route changes within the SPA.
 */
export function useAuth() {
  const [authed, setAuthed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setAuthed(isAuthenticated());
    setReady(true);
  }, []);

  const signIn = useCallback((u: string, p: string) => {
    const ok = doLogin(u, p);
    setAuthed(ok);
    return ok;
  }, []);

  const signOut = useCallback(() => {
    doLogout();
    setAuthed(false);
  }, []);

  return { authed, ready, signIn, signOut };
}
