"use client";

import { useMemo, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useWorkoutStore } from "@/lib/store";
import { Card } from "@/components/ui";
import { estimatedOneRepMax, exerciseVolume, formatDate } from "@/lib/workout-math";

export default function ProgressPage() {
  const { sessions, unit, hydrated } = useWorkoutStore();

  const exerciseNames = useMemo(() => {
    const names = new Set<string>();
    sessions.forEach((s) => s.exercises.forEach((e) => names.add(e.exerciseName)));
    return Array.from(names).sort();
  }, [sessions]);

  const [selected, setSelected] = useState<string>("");
  const active = selected || exerciseNames[0] || "";

  const data = useMemo(() => {
    if (!active) return [];
    return sessions
      .filter((s) => s.exercises.some((e) => e.exerciseName === active))
      .sort((a, b) => a.startedAt.localeCompare(b.startedAt))
      .map((s) => {
        const exercise = s.exercises.find((e) => e.exerciseName === active)!;
        const topSet = exercise.sets.reduce(
          (best, set) =>
            estimatedOneRepMax(set) > estimatedOneRepMax(best) ? set : best,
          exercise.sets[0],
        );
        return {
          date: formatDate(s.date),
          topWeight: topSet?.weight ?? 0,
          estOneRepMax: topSet ? estimatedOneRepMax(topSet) : 0,
          volume: exerciseVolume(exercise),
        };
      });
  }, [sessions, active]);

  if (!hydrated) return null;

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold">Progress</h1>

      {exerciseNames.length === 0 ? (
        <p className="text-sm text-foreground/60">
          Log a few workouts to see progress charts here.
        </p>
      ) : (
        <>
          <select
            value={active}
            onChange={(e) => setSelected(e.target.value)}
            className="w-full rounded-md border border-black/15 bg-transparent px-3 py-1.5 text-sm outline-none focus:border-foreground/50 dark:border-white/15"
          >
            {exerciseNames.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>

          {data.length < 2 ? (
            <p className="text-sm text-foreground/60">
              Log &ldquo;{active}&rdquo; in at least two workouts to see a
              trend.
            </p>
          ) : (
            <>
              <Card>
                <h2 className="mb-2 text-sm font-semibold text-foreground/70">
                  Estimated 1-rep max ({unit})
                </h2>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis dataKey="date" fontSize={12} />
                      <YAxis fontSize={12} width={36} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="estOneRepMax"
                        stroke="var(--foreground)"
                        strokeWidth={2}
                        dot={{ r: 3 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              <Card>
                <h2 className="mb-2 text-sm font-semibold text-foreground/70">
                  Volume per session ({unit})
                </h2>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis dataKey="date" fontSize={12} />
                      <YAxis fontSize={12} width={36} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="volume"
                        stroke="var(--foreground)"
                        strokeWidth={2}
                        dot={{ r: 3 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </>
          )}
        </>
      )}
    </div>
  );
}
