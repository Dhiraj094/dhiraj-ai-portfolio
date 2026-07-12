/**
 * Local-only auth.
 *
 * 🚨 FIXME(prod): Replace with Supabase Auth (or NextAuth + a server-side
 * Route Handler that verifies the token before serving /admin).
 *
 * Right now this is a hardcoded credential check + sessionStorage flag.
 * Good enough for local development, but **anyone can read these strings
 * from the JS bundle**, so it must not ship to production unchanged.
 */

export const ADMIN_CREDS = {
  username: "dhir6",
  password: "Dhira6701",
} as const;

const STORAGE_KEY = "dhiraj.ai/admin-session";

export function login(username: string, password: string): boolean {
  if (username === ADMIN_CREDS.username && password === ADMIN_CREDS.password) {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ at: Date.now() }));
    }
    return true;
  }
  return false;
}

export function logout(): void {
  if (typeof window !== "undefined") sessionStorage.removeItem(STORAGE_KEY);
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return Boolean(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return false;
  }
}
