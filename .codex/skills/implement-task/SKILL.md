---
name: implement-task
description: Implement one small scoped task cleanly in this client-side Developer Utility Hub. Use when the user provides a single task from TASKS.md and wants Codex to make focused code changes only, aligned with the project's React + TypeScript architecture, pure transformation utilities, frontend-only constraints, and strict scope discipline.
---

# Implement Task

Implement exactly one small task. Keep the diff focused, preserve existing architecture, and avoid opportunistic cleanup.

## Project Constraints

Anchor every change to this repository's working rules:

- frontend-only React + TypeScript application
- feature-based structure
- pure transformation utilities for core logic
- privacy-friendly, local-first behavior
- simple UX and low complexity
- PWA-friendly later, but not part of the task unless explicitly requested

Before coding, load these files when they exist:

- `AGENTS.md`
- relevant PRD under `prd/`
- `TASKS.md` or the task text provided by the user
- only the feature files directly needed for the scoped change

## Workflow

Follow this sequence every time.

### 1. Confirm the task boundary

Identify:

- the exact task to implement
- the user-visible behavior that must change
- the smallest file set likely to be touched
- edge cases implied by the task
- what is explicitly out of scope

If the request bundles multiple tasks, implement only the smallest coherent slice and state the boundary briefly.

If the task is ambiguous, make the smallest reasonable assumption that keeps scope tight. Ask for clarification only when a wrong assumption would likely cause rework or architectural drift.

### 2. Plan before writing code

Create a short implementation plan before editing files.

The plan should include:

- files to inspect or update
- expected behavior change
- utility, component, and test impact
- acceptance checks for the task

Do not start coding before this plan is clear.

### 3. Implement the smallest viable diff

Change only what is required for the task.

Do:

- keep transformation logic pure and reusable
- place business logic in utilities, not React components
- keep state local unless the task clearly requires otherwise
- reuse existing shared UI only when it already fits
- add brief comments only when code would otherwise be hard to follow

Do not:

- expand the task into adjacent improvements
- silently refactor unrelated code
- introduce backend behavior, external APIs, or storage unless the task explicitly requires it
- add new libraries without strong justification
- create shared components unless reuse is real and immediate

### 4. Review the change critically

Before finishing, review for:

- correctness
- scope creep
- unnecessary complexity
- naming quality
- duplication
- architecture violations
- regressions around nearby behavior

If you notice a worthwhile improvement outside scope, do not implement it silently. Mention it separately only if it materially matters.

### 5. Add or update tests

Prefer tests for pure logic over UI-heavy tests.

When utility logic changes, add or update unit tests that cover:

- valid input
- invalid or malformed input
- empty input
- edge cases relevant to the task

If the task is too UI-specific for useful unit coverage, explain the testing gap and give the most relevant manual verification steps.

## Architecture Rules

Use these rules while implementing:

- keep each tool inside its feature module
- keep transformation utilities pure and independent from React/browser APIs
- keep components small and focused on rendering and interaction
- avoid `any`; use explicit TypeScript types
- show visible feedback for invalid states instead of failing silently

Prefer these locations when they fit the task:

- `src/features/<tool-name>/utils/` for pure logic
- `src/features/<tool-name>/components/` for feature UI
- `src/components/` only for genuinely reusable UI used across features

## Scope Guards

Resist these common failure modes:

- combining multiple TASKS.md items in one pass
- sneaking in cleanup refactors
- moving files without a task-driven reason
- broad style rewrites
- architecture changes that the task did not ask for
- adding persistence, history, dark mode, shortcuts, or plugin/extensibility work

If a task appears larger than "small scoped task," implement only the first safe slice and call out the remaining work as follow-up.

## Done Criteria

A task is done only when all of these are true:

- the requested scoped behavior is implemented
- the diff stays narrow and relevant
- the code follows the project's architecture rules
- tests were added or updated where they add real value
- review checks were applied before finalizing

## Response Style

Return focused implementation results only.

Keep the final response concise and include:

- what changed
- whether tests were added or run
- any important assumption or residual risk

Do not pad the response with unrelated suggestions or broader redesign ideas.
