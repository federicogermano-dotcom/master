"use client";

import { useState } from "react";
import Link from "next/link";
import { useWorkoutStore } from "@/lib/store";
import { newId } from "@/lib/id";
import { Button, Card, Input } from "@/components/ui";
import { ExercisePicker } from "@/components/ExercisePicker";
import type { RoutineTemplate, TemplateExercise } from "@/types";

function blankTemplate(): RoutineTemplate {
  return { id: newId(), name: "New Routine", exercises: [] };
}

export default function TemplatesPage() {
  const { templates, saveTemplate, deleteTemplate, hydrated } =
    useWorkoutStore();
  const [editing, setEditing] = useState<RoutineTemplate | null>(null);

  if (!hydrated) return null;

  if (editing) {
    return (
      <TemplateEditor
        template={editing}
        onCancel={() => setEditing(null)}
        onSave={(t) => {
          saveTemplate(t);
          setEditing(null);
        }}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Routines</h1>
        <Button variant="primary" onClick={() => setEditing(blankTemplate())}>
          + New Routine
        </Button>
      </div>

      {templates.length === 0 ? (
        <p className="text-sm text-foreground/60">
          No routines yet. Create one to quickly start recurring workouts
          (e.g. &ldquo;Push Day&rdquo;) without re-adding exercises each time.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {templates.map((template) => (
            <Card key={template.id}>
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">{template.name}</h2>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    onClick={() => setEditing(template)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => {
                      if (confirm(`Delete "${template.name}"?`)) {
                        deleteTemplate(template.id);
                      }
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </div>
              <p className="mt-1 text-sm text-foreground/60">
                {template.exercises.map((e) => e.exerciseName).join(", ") ||
                  "No exercises yet"}
              </p>
              <Link href={`/log?template=${template.id}`}>
                <Button variant="primary" className="mt-3">
                  Start Workout
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function TemplateEditor({
  template,
  onSave,
  onCancel,
}: {
  template: RoutineTemplate;
  onSave: (t: RoutineTemplate) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState(template);
  const [newExerciseName, setNewExerciseName] = useState("");

  function addExercise() {
    const name = newExerciseName.trim();
    if (!name) return;
    const exercise: TemplateExercise = {
      id: newId(),
      exerciseName: name,
      targetSets: 3,
      targetReps: 8,
    };
    setDraft((prev) => ({ ...prev, exercises: [...prev.exercises, exercise] }));
    setNewExerciseName("");
  }

  function updateExercise(id: string, patch: Partial<TemplateExercise>) {
    setDraft((prev) => ({
      ...prev,
      exercises: prev.exercises.map((e) =>
        e.id === id ? { ...e, ...patch } : e,
      ),
    }));
  }

  function removeExercise(id: string) {
    setDraft((prev) => ({
      ...prev,
      exercises: prev.exercises.filter((e) => e.id !== id),
    }));
  }

  return (
    <div className="flex flex-col gap-5">
      <Input
        value={draft.name}
        onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))}
        className="text-lg font-semibold"
      />

      <div className="flex flex-col gap-3">
        {draft.exercises.map((exercise) => (
          <Card key={exercise.id}>
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium">{exercise.exerciseName}</span>
              <Button variant="ghost" onClick={() => removeExercise(exercise.id)}>
                ✕
              </Button>
            </div>
            <div className="mt-2 flex items-center gap-3 text-sm">
              <label className="flex items-center gap-1.5">
                Sets
                <Input
                  type="number"
                  min={1}
                  value={exercise.targetSets}
                  onChange={(e) =>
                    updateExercise(exercise.id, {
                      targetSets: Number(e.target.value),
                    })
                  }
                  className="w-16"
                />
              </label>
              <label className="flex items-center gap-1.5">
                Reps
                <Input
                  type="number"
                  min={1}
                  value={exercise.targetReps}
                  onChange={(e) =>
                    updateExercise(exercise.id, {
                      targetReps: Number(e.target.value),
                    })
                  }
                  className="w-16"
                />
              </label>
            </div>
          </Card>
        ))}
      </div>

      <Card className="flex items-center gap-2">
        <div className="flex-1">
          <ExercisePicker
            value={newExerciseName}
            onChange={setNewExerciseName}
            placeholder="Add exercise"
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

      <div className="flex justify-end gap-2 border-t border-black/10 pt-4 dark:border-white/10">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={() => onSave(draft)}
          disabled={!draft.name.trim() || draft.exercises.length === 0}
        >
          Save Routine
        </Button>
      </div>
    </div>
  );
}
