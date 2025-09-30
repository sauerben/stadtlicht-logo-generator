# Repository Guidelines

## Project Structure & Module Organization
- `src/`: React + TypeScript source (components, utils, logos).
  - `src/logos/`: selectable SVG logo components.
  - `src/utils/`: color and export helpers.
- `index.html`: Vite entry; minimal HTML shell.
- `package.json` + `vite.config.js`: tooling and scripts.
 - `tsconfig.json`: TypeScript configuration.

## Build, Test, and Development Commands
- `npm install`: install deps (Mantine, etc.).
- `npm run dev`: start Vite dev server with HMR.
- `npm run build`: production build to `dist/`.
- `npm run preview`: serve the built app locally.

## Coding Style & Naming Conventions
- React with function components and hooks; TypeScript for all code.
- File names: `PascalCase.tsx` for components, `kebab-case.ts` for utilities.
- Indentation: 2 spaces; line length ≤ 100 chars.
- Formatting/linting: Prefer Prettier + ESLint (run locally before commits). Avoid committing unformatted code.

## Testing Guidelines
- Framework: Vitest + React Testing Library (if added).
- Test files live next to sources as `Component.test.tsx` or under `src/__tests__/`.
- Aim for key logic coverage (palette generation, export). Snapshot tests are acceptable for SVG output.
- Run with `vitest` (configure when tests are introduced).

## Commit & Pull Request Guidelines
- Commits: Conventional Commits, e.g., `feat: add waves logo`, `fix: preserve darkest text color`.
- PRs must include: clear description, before/after screenshots for visual changes, and related issues (e.g., `Closes #12`). Keep PRs focused and small.

## Security & Configuration Tips
- Client-only app: do not add server code or secret handling.
- Never commit secrets; use `.env` only for non-sensitive build flags and include `.env.example` if needed.
- Ensure SVGs reference only palette colors; avoid external URLs to keep export deterministic.

## Architecture Overview
- Palette = 4 logo colors + 1 text color; text is the darkest by rule.
- UI uses Mantine (AppShell, SimpleGrid, ScrollArea, ColorInput, Menu) for layout and controls.
- Logos are pure React SVG components receiving `colors` and `text` props; transparent background.
- PNG export serializes the SVG, renders to `<canvas>`, then downloads a transparent PNG client-side.
