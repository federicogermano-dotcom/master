"use client";

import Link from "next/link";
import { useWorkoutStore } from "@/lib/store";
import { Card } from "@/components/ui";
import {
  formatDate,
  sessionSetCount,
  sessionVolume,
} from "@/lib/workout-math";

export default function HistoryPage() {
  const { sessions, unit, hydrated } = useWorkoutStore();

  if (!hydrated) return null;

  const sorted = [...sessions].sort((a, b) =>
    b.startedAt.localeCompare(a.startedAt),
  );

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold">History</h1>

      {sorted.length === 0 ? (
        <p className="text-sm text-foreground/60">
          No workouts logged yet.{" "}
          <Link href="/log" className="underline">
            Log your first workout
          </Link>
          .
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {sorted.map((session) => (
            <Link key={session.id} href={`/history/${session.id}`}>
              <Card className="transition-colors hover:border-foreground/30">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold">{session.name}</h2>
                  <span className="text-xs text-foreground/50">
                    {formatDate(session.date)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-foreground/60">
                  {session.exercises.length} exercise
                  {session.exercises.length === 1 ? "" : "s"} ·{" "}
                  {sessionSetCount(session)} sets ·{" "}
                  {sessionVolume(session).toLocaleString()} {unit} volume
                </p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
