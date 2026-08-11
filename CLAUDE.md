# CLAUDE.md

This file provides guidance for AI assistants (Claude and others) working in this repository.

## Project Overview

**Repository:** `federicogermano-dotcom/master`
**Type:** Personal website / portfolio (federicogermano.com)

This is the source code for Federico Germano's personal website. This CLAUDE.md will be updated as the project grows.

> **Note:** This file was created when the repository was empty. Update all sections below as the project evolves and conventions are established.

---

## Repository Structure

```
/
├── CLAUDE.md          # This file
├── README.md          # App-specific overview
├── src/
│   ├── app/           # Next.js App Router routes
│   │   ├── page.tsx           # / — Dashboard
│   │   ├── log/                # /log — Log a workout
│   │   ├── history/            # /history, /history/[id]
│   │   ├── progress/           # /progress — charts
│   │   └── templates/          # /templates — routines
│   ├── components/    # Shared UI (NavBar, ui.tsx, ExercisePicker)
│   ├── lib/            # storage.ts, store.tsx, exercises.ts, workout-math.ts
│   └── types.ts        # Core data model
└── public/
```

## Technology Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Charts:** Recharts
- **Data:** Client-side only — `localStorage`, no backend/database (see
  `src/lib/storage.ts` and `src/lib/store.tsx`). This is a workout-tracking
  app ("Gym App"), not the portfolio content described elsewhere in this
  file — update this section again if the site's purpose changes.
- **Hosting:** Not yet configured (Vercel is a natural fit for Next.js).

---

## Development Workflow

### Getting Started

```bash
# Clone the repository
git clone <repo-url>
cd master

# Install dependencies (update command based on package manager)
npm install        # or: yarn install / pnpm install / bun install
```

### Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run production build locally
npm run start

# Lint code
npm run lint
```

No test suite or formatter is configured yet.

---

## Branch Strategy

- `main` / `master` — production-ready code, deployed to federicogermano.com
- `claude/<feature>-<session-id>` — AI-assisted feature branches
- Feature branches should be short-lived and merged via pull request

---

## Code Conventions

_To be established as the project develops. Common conventions to adopt:_

- **Formatting:** Use a formatter (Prettier, etc.) — keep config in repo root
- **Linting:** Enforce via ESLint / Stylelint or equivalent
- **Commit messages:** Use conventional commits format:
  ```
  feat: add contact form
  fix: correct mobile nav layout
  docs: update README
  ```
- **Component naming:** Document once framework is chosen

**Action required:** Update this section with actual enforced conventions.

---

## Testing

_To be documented once testing tools are configured._

- Unit tests: TBD
- Integration/E2E tests: TBD
- Visual regression: TBD

---

## Deployment

_To be documented once hosting/CD is configured._

- **Production URL:** https://federicogermano.com (assumed)
- **Deploy trigger:** TBD (e.g., push to `main`, manual, CI/CD pipeline)
- **Build output:** TBD

---

## Environment Variables

_List environment variables here when they are introduced._

```
# Example format:
# NEXT_PUBLIC_API_URL=https://api.example.com
# CONTACT_FORM_EMAIL=...
```

Keep secrets out of the repository. Use `.env.local` (gitignored) for local development.

---

## AI Assistant Guidelines

When working in this repository:

1. **Read before modifying** — always read existing files before making changes.
2. **Stay on the designated branch** — work on `claude/<feature>-<session-id>` branches.
3. **Minimal changes** — make only the changes needed for the current task; avoid unrelated refactors.
4. **Commit frequently** — make small, descriptive commits rather than one large commit.
5. **Update this file** — when adding new technologies, scripts, or conventions, update the relevant sections in CLAUDE.md.
6. **No secrets in code** — never commit API keys, tokens, or credentials.
7. **Test before pushing** — run lint and build commands before pushing if they are configured.

---

## Updating This File

This CLAUDE.md should be kept current. Update it when:
- A new framework or major dependency is added
- New scripts are added to `package.json`
- Code conventions or formatting rules change
- Deployment or CI/CD setup changes
- Directory structure changes significantly

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
