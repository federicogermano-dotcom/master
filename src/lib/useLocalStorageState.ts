"use client";

import { useEffect, useState } from "react";
import { readStorage, writeStorage } from "./storage";

/**
 * useState backed by localStorage. Starts from `fallback` on the server and
 * during the first client render (to avoid hydration mismatches), then
 * hydrates from storage right after mount and persists every update.
 */
export function useLocalStorageState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(fallback);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Reading localStorage is a sync with an external system, which is
    // exactly what effects are for — it can only happen client-side, after
    // mount, so it can't run during the initial render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValue(readStorage(key, fallback));
    setHydrated(true);
    // Only run once per key, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (hydrated) writeStorage(key, value);
  }, [key, value, hydrated]);

  return [value, setValue, hydrated] as const;
}
