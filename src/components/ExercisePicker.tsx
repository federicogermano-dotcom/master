"use client";

import { useId } from "react";
import { Input } from "./ui";
import { ALL_EXERCISE_NAMES } from "@/lib/exercises";

/** Free-text input with autocomplete suggestions from the exercise catalog. */
export function ExercisePicker({
  value,
  onChange,
  placeholder = "Exercise name…",
  autoFocus,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  const listId = useId();

  return (
    <>
      <Input
        list={listId}
        value={value}
        placeholder={placeholder}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
      />
      <datalist id={listId}>
        {ALL_EXERCISE_NAMES.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
    </>
  );
}
