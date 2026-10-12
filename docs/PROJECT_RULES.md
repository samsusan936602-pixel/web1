# Project Rules

## Non-Negotiable Approval Rules

- Any important functional change requires user review before implementation.
- Important changes include product categories, product content, checkout behavior, account behavior, backend interfaces, database schema, payment configuration, deployment configuration, crawler/import behavior, and production environment variables.
- Do not silently replace approved visual direction, content strategy, i18n structure, or architecture boundaries.
- Do not copy, reuse, scrape, or adapt reference-site content, imagery, categories, product names, page copy, animation sequences, footer structure, brand name, or visual identity.
- Reference sites may only be used to understand expected ecommerce completeness and interaction coverage.

## Originality Rules

- The storefront must remain original and unrelated to the provided reference website.
- Forbidden elements include pet framing, pet product copy, matching category names, pale-purple category card identity, similar dark footer composition, similar navigation/content naming, and crawled reference assets.
- Mock products must be original, non-pet, and suitable for an overseas home accents storefront.

## Implementation Discipline

- Keep frontend UI, data adapters, i18n resources, and future backend interfaces separated.
- Public UI copy must come from `public/locales`.
- Product/catalog data must be consumed through adapter functions in `src/lib/catalog.ts`.
- User-facing controls must be functional when they appear: search, cart drawer, add-to-cart, quantity updates, category navigation, and product detail links.

## Historical Lessons

- Before local project cleanup, verify the remote backup using a fresh clone and tracked-file comparison; retain credentials independently and never commit actual environment variables or private keys.
- After direct server source changes, synchronize those changes to GitHub before another release. A GitHub commit alone does not deploy this project.

- Do not depend on the current chat as durable project memory; record reusable lessons in `docs/LESSONS_LEARNED.md`.
- Do not create a new root-level AI rules file before checking the existing documentation structure; this project uses `docs/PROJECT_RULES.md` as the primary memory entry point.
- Do not let documentation-only tasks modify application code, public assets, scripts, deployment files, package manifests, or framework config.
- Do not save vague lessons; every rule must describe a concrete action or constraint that can be checked later.

## Mandatory Memory Workflow

- After completing a complex task or bug fix, update `docs/LESSONS_LEARNED.md` with core errors, the correct solution, and 3-5 future avoidance rules.
- After updating detailed lessons, copy only durable and reusable rules into this file.
- Before starting a related new task, read `docs/PROJECT_RULES.md` and `docs/LESSONS_LEARNED.md`.
- Keep memory updates scoped to Markdown documentation unless the user explicitly approves broader changes.

## New Session Wake-Up Prompt

Use this prompt when starting a related new AI session:

```text
Before starting, read docs/PROJECT_RULES.md and docs/LESSONS_LEARNED.md.
Strictly follow the project rules and historical lessons, especially the documented approval, originality, implementation, and documentation boundaries.
```
