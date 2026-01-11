# Repository Guidelines

## Project Structure
This is a Next.js (App Router) + TypeScript + Tailwind CSS project.

- `app/`: Route entrypoints (`app/layout.tsx`, `app/page.tsx`) and global styles (`app/globals.css`).
- `components/`: App components (feature sections, editor UI). Shadcn/ui primitives live in `components/ui/`.
- `hooks/`: Shared React hooks (import via `@/hooks/...`).
- `lib/`: Shared utilities (import via `@/lib/...`, e.g. `lib/utils.ts`).
- `public/`: Static assets served as-is (icons, placeholders).
- `styles/`: Additional/global CSS (prefer `app/globals.css` unless you have a reason to split).

Path alias: import from `@/*` (see `tsconfig.json`).

## Setup, Dev, and Build Commands
Use `pnpm` (lockfile: `pnpm-lock.yaml`).

- `pnpm install`: Install dependencies.
- `pnpm dev`: Run the local dev server (Next.js).
- `pnpm build`: Production build.
- `pnpm start`: Start the production server (after `pnpm build`).
- `pnpm lint`: Run ESLint on the repo.

## Coding Style & Conventions
- TypeScript is `strict` (see `tsconfig.json`); keep types explicit when inference isn’t clear.
- Prefer existing module aliases from `components.json` (`@/components`, `@/components/ui`, `@/lib`, `@/hooks`).
- Formatting should match existing files: 2-space indentation, no semicolons, and double quotes in TS/TSX.
- Keep shadcn/ui primitives in `components/ui/`; avoid large refactors there unless required.

## Testing Guidelines
No test runner is currently configured (no `jest`/`vitest` config or `test` script).
If you add tests, prefer colocated naming like `*.test.ts(x)` or `*.spec.ts(x)` and include a `pnpm test` script.

## Commits & Pull Requests
This workspace does not include a `.git` history, so no repo-specific convention can be derived.

- Commit messages: use Conventional Commits (e.g., `feat: add crop tool`, `fix: prevent canvas overflow`).
- PRs: include a short description, screenshots/GIFs for UI changes, and steps to verify (`pnpm dev` + what to click).

## Security & Configuration
- Use `.env.local` for secrets and local config (do not commit secrets).
- `next.config.mjs` sets `typescript.ignoreBuildErrors: true`; do not rely on this—keep `pnpm build` clean.
