# Lessons Learned

## Backup and Local Cleanup (2026-10-12)

The existing remote already contained the current source commit, but ignored deployment scripts also needed preservation. Back up reviewed non-secret deployment scripts and maintenance instructions, then verify a fresh remote clone before removing the local checkout. Retain credentials separately. This operation does not back up server-only runtime data or configure automatic deployment.

- Compare remote commit IDs and every tracked file before cleanup.
- Review ignored files; preserve unique maintenance scripts and exclude generated archives, dependencies, caches and temporary output.
- Never upload private keys or actual environment variables.
- Resolve every deletion target within the explicitly authorized project directory.
- Synchronize future server source changes back to GitHub before deploying another revision.

## Task Reviewed

We established a project-level post-mortem and memory-injection workflow for this storefront project.

The goal was not to change application behavior. The goal was to preserve reusable lessons in a place future AI sessions can read quickly, then compress those lessons into project rules that are directive and easy to follow.

## Core Error Records

- Do not rely on chat history as the only memory store. A future session may not have the prior conversation, so important lessons must be written into project files.
- Do not create a new root-level AI rules file before checking the project. This repo already has `docs/PROJECT_RULES.md`, so the memory entry point should build on that file first.
- Do not let a documentation task drift into implementation. This workflow must not modify `src/`, `public/`, `scripts/`, `deploy/`, package manifests, framework config, or deployment config unless the user explicitly requests it.
- Do not write vague memories such as "be careful" or "improve stability." Rules must describe a concrete action that another AI or engineer can verify.
- Do not invent a technical post-mortem for a task that has not happened. When the real task context is missing, record the workflow lesson and leave future task-specific details for the next actual post-mortem.

## Correct Solution

Create a detailed lesson archive and a concise rule entry point:

```text
docs/LESSONS_LEARNED.md  -> detailed post-mortem archive
docs/PROJECT_RULES.md    -> concise rules future AI sessions should obey first
```

Before editing memory documents, inspect existing project context:

```powershell
Get-Content -Raw docs/PROJECT_RULES.md
Get-ChildItem -Force docs
git status --short
```

For future completed tasks or complex bug fixes, use this post-mortem prompt:

```text
We just completed [task name]. Review the interaction, mistakes, dead ends, and final working solution.
Generate or update docs/LESSONS_LEARNED.md with:

1. Core error records: what went wrong and why.
2. Correct solution: the final commands, code snippets, config, or workflow that worked.
3. Avoidance guide: 3-5 strict rules for future similar work.

Then update docs/PROJECT_RULES.md with only the durable, reusable rules.
Do not modify application code during this documentation pass.
```

Use this memory wake-up prompt at the start of a related new session:

```text
Before starting, read docs/PROJECT_RULES.md and docs/LESSONS_LEARNED.md.
Strictly follow the project rules and historical lessons, especially the documented approval, originality, implementation, and documentation boundaries.
```

## Avoidance Guide

- Always inspect existing rule and documentation files before creating a new memory entry point.
- Always keep detailed lessons in `docs/LESSONS_LEARNED.md` and concise mandatory rules in `docs/PROJECT_RULES.md`.
- Always convert lessons into concrete instructions with observable pass/fail behavior.
- Always keep post-mortem documentation separate from application implementation unless the user explicitly asks for code changes.
- Always add a memory wake-up prompt so future AI sessions know which files to read before acting.
