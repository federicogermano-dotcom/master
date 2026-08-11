// A starter catalog of common gym exercises, grouped by muscle group, used
// to power the exercise picker's suggestions. Users can always type a custom
// exercise name that isn't in this list.

export const EXERCISE_CATALOG: Record<string, string[]> = {
  Chest: [
    "Barbell Bench Press",
    "Incline Dumbbell Press",
    "Push-Up",
    "Cable Fly",
    "Dips",
  ],
  Back: [
    "Deadlift",
    "Pull-Up",
    "Barbell Row",
    "Lat Pulldown",
    "Seated Cable Row",
  ],
  Legs: [
    "Back Squat",
    "Front Squat",
    "Leg Press",
    "Romanian Deadlift",
    "Walking Lunge",
    "Leg Curl",
    "Calf Raise",
  ],
  Shoulders: [
    "Overhead Press",
    "Lateral Raise",
    "Face Pull",
    "Arnold Press",
  ],
  Arms: [
    "Barbell Curl",
    "Hammer Curl",
    "Tricep Pushdown",
    "Skull Crusher",
  ],
  Core: ["Plank", "Hanging Leg Raise", "Cable Crunch", "Russian Twist"],
  Cardio: ["Running", "Rowing", "Cycling", "Jump Rope"],
};

export const ALL_EXERCISE_NAMES: string[] = Object.values(
  EXERCISE_CATALOG,
).flat();
