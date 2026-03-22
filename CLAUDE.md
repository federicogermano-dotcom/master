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
└── (project files to be added)
```

Update this section once the project structure is established.

---

## Technology Stack

_To be documented once the stack is chosen._

Common choices for personal websites include:
- Static site generators (Next.js, Astro, Hugo, Eleventy)
- Styling (Tailwind CSS, CSS Modules, Sass)
- Hosting (Vercel, Netlify, GitHub Pages)

**Action required:** Update this section with the actual stack used.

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

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

**Action required:** Replace placeholders above with the actual commands from `package.json` (or equivalent).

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
