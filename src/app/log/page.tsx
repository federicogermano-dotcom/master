"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useWorkoutStore } from "@/lib/store";
import { useLocalStorageState } from "@/lib/useLocalStorageState";
import { newId } from "@/lib/id";
import { Button, Card, Input } from "@/components/ui";
import { ExercisePicker } from "@/components/ExercisePicker";
import type { ExerciseEntry, SetEntry, WorkoutSession } from "@/types";

const DRAFT_KEY = "gymapp:draft";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function blankSession(): WorkoutSession {
  return {
    id: newId(),
    date: todayIso(),
    startedAt: new Date().toISOString(),
    name: "Workout",
    exercises: [],
  };
}

export default function LogWorkoutPage() {
  return (
    <Suspense fallback={null}>
      <LogWorkoutInner />
    </Suspense>
  );
}

function LogWorkoutInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateId = searchParams.get("template");
  const { templates, unit, saveSession, hydrated } = useWorkoutStore();
  const [draft, setDraft, draftHydrated] = useLocalStorageState<WorkoutSession>(
    DRAFT_KEY,
    blankSession(),
  );
  const [newExerciseName, setNewExerciseName] = useState("");
  const [appliedTemplate, setAppliedTemplate] = useState<string | null>(null);

  // If arriving via "Start from template" and the draft is still empty,
  // pre-fill exercises from the chosen template (once).
  useEffect(() => {
    if (!hydrated || !draftHydrated || !templateId) return;
    if (appliedTemplate === templateId) return;
    if (draft.exercises.length > 0) {
      // Draft already has content (e.g. restored from localStorage) — don't
      // clobber it, just mark this template as seen so we don't re-check.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAppliedTemplate(templateId);
      return;
    }
    const template = templates.find((t) => t.id === templateId);
    if (!template) return;
    setDraft((prev) => ({
      ...prev,
      name: template.name,
      exercises: template.exercises.map((te) => ({
        id: newId(),
        exerciseName: te.exerciseName,
        sets: Array.from({ length: te.targetSets }, () => ({
          id: newId(),
          reps: te.targetReps,
          weight: 0,
          unit,
        })),
      })),
    }));
    setAppliedTemplate(templateId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, draftHydrated, templateId, templates]);

  function addExercise() {
    const name = newExerciseName.trim();
    if (!name) return;
    const entry: ExerciseEntry = { id: newId(), exerciseName: name, sets: [] };
    setDraft((prev) => ({ ...prev, exercises: [...prev.exercises, entry] }));
    setNewExerciseName("");
  }

  function removeExercise(exerciseId: string) {
    setDraft((prev) => ({
      ...prev,
      exercises: prev.exercises.filter((e) => e.id !== exerciseId),
    }));
  }

  function addSet(exerciseId: string) {
    setDraft((prev) => ({
      ...prev,
      exercises: prev.exercises.map((e) => {
        if (e.id !== exerciseId) return e;
        const last = e.sets[e.sets.length - 1];
        const set: SetEntry = {
          id: newId(),
          reps: last?.reps ?? 8,
          weight: last?.weight ?? 0,
          unit,
        };
        return { ...e, sets: [...e.sets, set] };
      }),
    }));
  }

  function updateSet(
    exerciseId: string,
    setId: string,
    patch: Partial<Pick<SetEntry, "reps" | "weight">>,
  ) {
    setDraft((prev) => ({
      ...prev,
      exercises: prev.exercises.map((e) =>
        e.id !== exerciseId
          ? e
          : {
              ...e,
              sets: e.sets.map((s) => (s.id === setId ? { ...s, ...patch } : s)),
            },
      ),
    }));
  }

  function removeSet(exerciseId: string, setId: string) {
    setDraft((prev) => ({
      ...prev,
      exercises: prev.exercises.map((e) =>
        e.id !== exerciseId
          ? e
          : { ...e, sets: e.sets.filter((s) => s.id !== setId) },
      ),
    }));
  }

  function finishWorkout() {
    const cleaned = draft.exercises.filter((e) => e.sets.length > 0);
    if (cleaned.length === 0) return;
    const finished: WorkoutSession = {
      ...draft,
      exercises: cleaned,
      finishedAt: new Date().toISOString(),
    };
    saveSession(finished);
    setDraft(blankSession());
    router.push(`/history/${finished.id}`);
  }

  function discardWorkout() {
    if (draft.exercises.length > 0 && !confirm("Discard this workout?")) {
      return;
    }
    setDraft(blankSession());
    setAppliedTemplate(null);
  }

  const totalSets = draft.exercises.reduce((sum, e) => sum + e.sets.length, 0);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <Input
          value={draft.name}
          onChange={(e) =>
            setDraft((prev) => ({ ...prev, name: e.target.value }))
          }
          className="text-lg font-semibold"
        />
        <span className="whitespace-nowrap text-xs text-foreground/50">
          {draft.date}
        </span>
      </div>

      {draft.exercises.length === 0 && (
        <p className="text-sm text-foreground/60">
          Add an exercise below to start logging sets, or{" "}
          <a href="/templates" className="underline">
            start from a routine
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-4">
        {draft.exercises.map((exercise) => (
          <Card key={exercise.id}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">{exercise.exerciseName}</h3>
              <Button
                variant="ghost"
                onClick={() => removeExercise(exercise.id)}
                aria-label={`Remove ${exercise.exerciseName}`}
              >
                ✕
              </Button>
            </div>

            {exercise.sets.length > 0 && (
              <div className="mb-2 grid grid-cols-[2rem_1fr_1fr_2rem] gap-2 text-xs font-medium text-foreground/50">
                <span>Set</span>
                <span>Reps</span>
                <span>Weight ({unit})</span>
                <span />
              </div>
            )}
            <div className="flex flex-col gap-2">
              {exercise.sets.map((set, i) => (
                <div
                  key={set.id}
                  className="grid grid-cols-[2rem_1fr_1fr_2rem] items-center gap-2"
                >
                  <span className="text-sm text-foreground/50">{i + 1}</span>
                  <Input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    value={set.reps}
                    onChange={(e) =>
                      updateSet(exercise.id, set.id, {
                        reps: Number(e.target.value),
                      })
                    }
                  />
                  <Input
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="0.5"
                    value={set.weight}
                    onChange={(e) =>
                      updateSet(exercise.id, set.id, {
                        weight: Number(e.target.value),
                      })
                    }
                  />
                  <Button
                    variant="ghost"
                    onClick={() => removeSet(exercise.id, set.id)}
                    aria-label="Remove set"
                  >
                    ✕
                  </Button>
                </div>
              ))}
            </div>

            <Button
              className="mt-3"
              onClick={() => addSet(exercise.id)}
            >
              + Add set
            </Button>
          </Card>
        ))}
      </div>

      <Card className="flex items-center gap-2">
        <div className="flex-1">
          <ExercisePicker
            value={newExerciseName}
            onChange={setNewExerciseName}
            placeholder="Add exercise (e.g. Bench Press)"
          />
        </div>
        <Button
          variant="primary"
          onClick={addExercise}
          disabled={!newExerciseName.trim()}
        >
          Add
        </Button>
      </Card>

      <div className="flex items-center justify-between gap-3 border-t border-black/10 pt-4 dark:border-white/10">
        <span className="text-sm text-foreground/60">
          {draft.exercises.length} exercise
          {draft.exercises.length === 1 ? "" : "s"} · {totalSets} set
          {totalSets === 1 ? "" : "s"}
        </span>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={discardWorkout}>
            Discard
          </Button>
          <Button
            variant="primary"
            onClick={finishWorkout}
            disabled={totalSets === 0}
          >
            Finish Workout
          </Button>
        </div>
      </div>
    </div>
  );
}
