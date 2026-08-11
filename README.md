# Gym App

A personal workout tracker: log exercises/sets/reps/weight, review workout
history, chart progress over time, and save reusable routine templates.
Built with [Next.js](https://nextjs.org) (App Router), TypeScript, and
Tailwind CSS. All data is stored locally in the browser (`localStorage`) —
no account or backend required.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- **Log Workout** — add exercises (with autocomplete from a built-in
  catalog or a custom name), record sets of reps/weight.
- **History** — browse past sessions with per-session and per-exercise
  volume totals.
- **Progress** — per-exercise charts of estimated one-rep max and volume
  over time (via [Recharts](https://recharts.org)).
- **Routines** — save reusable templates (e.g. "Push Day") and start a
  workout pre-filled from one.

## Project Structure

```
src/
├── app/            # Routes (App Router): /, /log, /history, /progress, /templates
├── components/      # Shared UI (nav, buttons, cards, exercise picker)
├── lib/             # Data model helpers: storage, store (context), math
└── types.ts          # Core data model (WorkoutSession, RoutineTemplate, ...)
```

## Scripts

```bash
npm run dev      # start dev server
npm run build    # production build
npm run start    # run the production build
npm run lint     # eslint
```
