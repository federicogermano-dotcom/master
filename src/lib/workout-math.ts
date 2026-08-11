import type { ExerciseEntry, SetEntry, WorkoutSession } from "@/types";

export function setVolume(set: SetEntry): number {
  return set.reps * set.weight;
}

export function exerciseVolume(exercise: ExerciseEntry): number {
  return exercise.sets.reduce((sum, s) => sum + setVolume(s), 0);
}

export function sessionVolume(session: WorkoutSession): number {
  return session.exercises.reduce((sum, e) => sum + exerciseVolume(e), 0);
}

export function sessionSetCount(session: WorkoutSession): number {
  return session.exercises.reduce((sum, e) => sum + e.sets.length, 0);
}

export function topSetWeight(exercise: ExerciseEntry): number {
  return exercise.sets.reduce((max, s) => Math.max(max, s.weight), 0);
}

/** Epley formula estimated one-rep max, from a set's reps and weight. */
export function estimatedOneRepMax(set: SetEntry): number {
  if (set.reps <= 1) return set.weight;
  return Math.round(set.weight * (1 + set.reps / 30));
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
