// Core data model for the Gym App. Everything is persisted client-side
// (see lib/storage.ts) — no backend required for v1.

export type WeightUnit = "kg" | "lb";

/** A single completed set within a workout session. */
export interface SetEntry {
  id: string;
  reps: number;
  weight: number;
  unit: WeightUnit;
  /** Optional RPE (rate of perceived exertion), 1-10. */
  rpe?: number;
}

/** One exercise performed during a session, with all its sets. */
export interface ExerciseEntry {
  id: string;
  exerciseName: string;
  sets: SetEntry[];
  notes?: string;
}

/** A full workout session on a given date. */
export interface WorkoutSession {
  id: string;
  date: string; // ISO date string (yyyy-mm-dd)
  startedAt: string; // ISO datetime
  finishedAt?: string; // ISO datetime
  name: string;
  exercises: ExerciseEntry[];
  notes?: string;
}

/** A planned exercise inside a reusable routine template. */
export interface TemplateExercise {
  id: string;
  exerciseName: string;
  targetSets: number;
  targetReps: number;
}

/** A reusable routine (e.g. "Push Day", "Leg Day") to start a session from. */
export interface RoutineTemplate {
  id: string;
  name: string;
  exercises: TemplateExercise[];
}
