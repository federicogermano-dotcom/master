// Thin, SSR-safe localStorage wrapper. Next.js renders on the server first,
// where `window` doesn't exist, so every read/write guards for that.

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable (e.g. private browsing) — fail silently,
    // the in-memory state still works for the current tab/session.
  }
}

export const STORAGE_KEYS = {
  sessions: "gymapp:sessions",
  templates: "gymapp:templates",
  unit: "gymapp:unit",
} as const;
