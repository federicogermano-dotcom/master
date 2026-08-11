"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useWorkoutStore } from "@/lib/store";
import { Button, Card } from "@/components/ui";
import { exerciseVolume, formatDate, sessionVolume } from "@/lib/workout-math";

export default function SessionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { sessions, deleteSession, unit, hydrated } = useWorkoutStore();

  if (!hydrated) return null;

  const session = sessions.find((s) => s.id === id);

  if (!session) {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-foreground/60">Workout not found.</p>
        <Link href="/history" className="underline">
          Back to history
        </Link>
      </div>
    );
  }

  function handleDelete() {
    if (!confirm("Delete this workout? This can't be undone.")) return;
    deleteSession(id);
    router.push("/history");
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">{session.name}</h1>
          <p className="text-sm text-foreground/60">
            {formatDate(session.date)} ·{" "}
            {sessionVolume(session).toLocaleString()} {unit} total volume
          </p>
        </div>
        <Button variant="danger" onClick={handleDelete}>
          Delete
        </Button>
      </div>

      <div className="flex flex-col gap-4">
        {session.exercises.map((exercise) => (
          <Card key={exercise.id}>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-semibold">{exercise.exerciseName}</h3>
              <span className="text-xs text-foreground/50">
                {exerciseVolume(exercise).toLocaleString()} {unit}
              </span>
            </div>
            <div className="grid grid-cols-[2rem_1fr_1fr] gap-2 text-xs font-medium text-foreground/50">
              <span>Set</span>
              <span>Reps</span>
              <span>Weight</span>
            </div>
            {exercise.sets.map((set, i) => (
              <div
                key={set.id}
                className="grid grid-cols-[2rem_1fr_1fr] gap-2 py-0.5 text-sm"
              >
                <span className="text-foreground/50">{i + 1}</span>
                <span>{set.reps}</span>
                <span>
                  {set.weight} {set.unit}
                </span>
              </div>
            ))}
          </Card>
        ))}
      </div>

      <Link href="/history" className="text-sm underline">
        ← Back to history
      </Link>
    </div>
  );
}
