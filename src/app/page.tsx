"use client";

import Link from "next/link";
import { useWorkoutStore } from "@/lib/store";
import { Button, Card } from "@/components/ui";
import { formatDate, sessionVolume } from "@/lib/workout-math";

function startOfWeek(): Date {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday
  const diff = (day + 6) % 7; // days since Monday
  const monday = new Date(now);
  monday.setDate(now.getDate() - diff);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

export default function DashboardPage() {
  const { sessions, templates, unit, hydrated } = useWorkoutStore();

  if (!hydrated) return null;

  const sorted = [...sessions].sort((a, b) =>
    b.startedAt.localeCompare(a.startedAt),
  );
  const recent = sorted.slice(0, 5);

  const weekStart = startOfWeek();
  const thisWeekCount = sessions.filter(
    (s) => new Date(`${s.date}T00:00:00`) >= weekStart,
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back 💪</h1>
        <p className="text-sm text-foreground/60">
          {sessions.length === 0
            ? "Log your first workout to get started."
            : `${sessions.length} workout${sessions.length === 1 ? "" : "s"} logged so far.`}
        </p>
      </div>

      <div className="flex gap-3">
        <Link href="/log" className="flex-1">
          <Button variant="primary" className="w-full py-2.5">
            + Start Workout
          </Button>
        </Link>
        {templates.length > 0 && (
          <Link href="/templates" className="flex-1">
            <Button variant="secondary" className="w-full py-2.5">
              From Routine
            </Button>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Card>
          <p className="text-xs text-foreground/50">This week</p>
          <p className="text-2xl font-bold">{thisWeekCount}</p>
          <p className="text-xs text-foreground/50">workouts</p>
        </Card>
        <Card>
          <p className="text-xs text-foreground/50">Total logged</p>
          <p className="text-2xl font-bold">{sessions.length}</p>
          <p className="text-xs text-foreground/50">workouts</p>
        </Card>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-semibold">Recent workouts</h2>
          {sessions.length > 0 && (
            <Link href="/history" className="text-sm underline">
              View all
            </Link>
          )}
        </div>
        {recent.length === 0 ? (
          <p className="text-sm text-foreground/60">Nothing here yet.</p>
        ) : (
          <div className="flex flex-col gap-2">
            {recent.map((session) => (
              <Link key={session.id} href={`/history/${session.id}`}>
                <Card className="transition-colors hover:border-foreground/30">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{session.name}</span>
                    <span className="text-xs text-foreground/50">
                      {formatDate(session.date)}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/60">
                    {sessionVolume(session).toLocaleString()} {unit} volume
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
