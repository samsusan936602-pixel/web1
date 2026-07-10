# Architecture

## Framework

- Next.js Pages Router is used to keep `next-i18next` integration straightforward.
- `next-i18next.config.js` owns locale configuration.
- `public/locales/{locale}` owns translated UI copy.

## Boundaries

- `src/pages` owns routes and page-level data loading.
- `src/components` owns reusable UI.
- `src/context` owns client-only UI state such as cart drawer state.
- `src/lib/types.ts` owns shared data contracts.
- `src/lib/mock-data.ts` owns original mock catalog data.
- `src/lib/catalog.ts` is the data adapter boundary. Future backend work replaces internals here first.
- `src/pages/api` provides mock API routes with backend-ready response shapes.

## Backend Readiness

The frontend currently reads mock data through adapter functions. Future backend work should preserve these public contracts before replacing mock data with database-backed responses.

Important backend-affecting changes require user approval before implementation.
