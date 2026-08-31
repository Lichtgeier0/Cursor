# Cursor

A small **Vite + React + TypeScript** starter (a Todo app) used to bootstrap and
validate the Cloud Agent development environment for this repository.

## Requirements

- Node.js >= 20 (developed against Node 22)
- npm

## Getting started

```bash
npm ci        # install dependencies from the lockfile
npm run dev   # start the dev server at http://localhost:5173
```

## Scripts

| Command            | Description                                  |
| ------------------ | -------------------------------------------- |
| `npm run dev`      | Start the Vite dev server (port 5173).       |
| `npm run build`    | Type-check and build the production bundle.  |
| `npm run preview`  | Preview the production build locally.        |
| `npm run lint`     | Run ESLint over the project.                 |
| `npm run typecheck`| Run the TypeScript compiler in check mode.   |
| `npm run test`     | Run the Vitest suite once.                   |
| `npm run test:watch` | Run Vitest in watch mode.                  |

## Project layout

```
src/
  App.tsx        # Todo UI
  todos.ts       # Pure todo state helpers (add/toggle/remove/filter)
  todos.test.ts  # Unit tests for the helpers
  App.test.tsx   # Component/interaction tests
```

## Cloud Agent environment

`.cursor/environment.json` configures the Cloud Agent environment:

- `install`: `npm ci`
- `terminals`: runs `npm run dev` so the dev server is available with visible logs
- `ports`: exposes `5173`
