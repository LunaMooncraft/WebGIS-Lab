# WebGIS Lab

Experimental space for disaster-response WebGIS ideas (pre-stage of my
master's thesis).

Portfolio: https://lunamooncraft.github.io/

## Stack

Vue 3 + TypeScript + Vite, MapLibre GL JS, basemap CARTO Dark Matter.
Design tokens are shared with the portfolio (`src/tokens/theme.css`).

## Run

```sh
npm install
npm run dev
```

## Lint

```sh
npm run lint      # report ESLint problems
npm run lint:fix  # fix everything that can be fixed automatically
```

CI (`.github/workflows/ci.yml`) runs on every push and pull request. On a
push it applies the auto-fixes and commits them back as "Apply ESLint
auto-fixes" (run `git pull` before your next push). The run fails if problems
remain that need a manual fix.

## Tests

```sh
npm test            # run all unit tests once (Vitest)
npm run test:watch  # re-run tests automatically while you edit
```

Test files live next to the code they test and end in `.test.ts`
(e.g. `src/utils/warnstufe.test.ts`). CI runs `npm test` as its own job
next to the lint job.
