"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { STORAGE_KEYS } from "./storage";
import { useLocalStorageState } from "./useLocalStorageState";
import type { RoutineTemplate, WeightUnit, WorkoutSession } from "@/types";

interface WorkoutStore {
  sessions: WorkoutSession[];
  templates: RoutineTemplate[];
  unit: WeightUnit;
  hydrated: boolean;
  setUnit: (unit: WeightUnit) => void;
  saveSession: (session: WorkoutSession) => void;
  deleteSession: (id: string) => void;
  saveTemplate: (template: RoutineTemplate) => void;
  deleteTemplate: (id: string) => void;
}

const WorkoutContext = createContext<WorkoutStore | null>(null);

export function WorkoutProvider({ children }: { children: ReactNode }) {
  const [sessions, setSessions, sessionsHydrated] = useLocalStorageState<
    WorkoutSession[]
  >(STORAGE_KEYS.sessions, []);
  const [templates, setTemplates, templatesHydrated] = useLocalStorageState<
    RoutineTemplate[]
  >(STORAGE_KEYS.templates, []);
  const [unit, setUnit, unitHydrated] = useLocalStorageState<WeightUnit>(
    STORAGE_KEYS.unit,
    "kg",
  );

  const saveSession = useCallback(
    (session: WorkoutSession) => {
      setSessions((prev) => {
        const idx = prev.findIndex((s) => s.id === session.id);
        if (idx === -1) return [session, ...prev];
        const next = [...prev];
        next[idx] = session;
        return next;
      });
    },
    [setSessions],
  );

  const deleteSession = useCallback(
    (id: string) => {
      setSessions((prev) => prev.filter((s) => s.id !== id));
    },
    [setSessions],
  );

  const saveTemplate = useCallback(
    (template: RoutineTemplate) => {
      setTemplates((prev) => {
        const idx = prev.findIndex((t) => t.id === template.id);
        if (idx === -1) return [template, ...prev];
        const next = [...prev];
        next[idx] = template;
        return next;
      });
    },
    [setTemplates],
  );

  const deleteTemplate = useCallback(
    (id: string) => {
      setTemplates((prev) => prev.filter((t) => t.id !== id));
    },
    [setTemplates],
  );

  const value = useMemo<WorkoutStore>(
    () => ({
      sessions,
      templates,
      unit,
      hydrated: sessionsHydrated && templatesHydrated && unitHydrated,
      setUnit,
      saveSession,
      deleteSession,
      saveTemplate,
      deleteTemplate,
    }),
    [
      sessions,
      templates,
      unit,
      sessionsHydrated,
      templatesHydrated,
      unitHydrated,
      setUnit,
      saveSession,
      deleteSession,
      saveTemplate,
      deleteTemplate,
    ],
  );

  return (
    <WorkoutContext.Provider value={value}>
      {children}
    </WorkoutContext.Provider>
  );
}

export function useWorkoutStore() {
  const ctx = useContext(WorkoutContext);
  if (!ctx) {
    throw new Error("useWorkoutStore must be used within a WorkoutProvider");
  }
  return ctx;
}
