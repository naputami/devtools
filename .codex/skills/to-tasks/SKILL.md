---
name: to-tasks
description: Convert an approved feature PRD into a structured `TASKS.md` for this client-side Developer Utility Hub. Use when the user already has a feature PRD and wants phased, small, testable, reviewable implementation tasks that fit session-based Codex execution.
---

# To Tasks

Turn one approved feature PRD into a tight `TASKS.md` made of small implementation steps. Optimize for session-based execution, narrow diffs, and easy handoff into implementation, review, and testing.

## Project Context

Anchor task breakdown to this repository's constraints:

- frontend-only React + TypeScript application
- feature-based structure
- pure transformation utilities for core data logic
- privacy-friendly, local-first behavior
- simple UX and low implementation complexity
- PWA-friendly later, but out of scope unless the PRD explicitly requires it

Before writing tasks, load these files when they exist:

- `AGENTS.md`
- `prd/developer-utility-hub-prd.md`
- the approved feature PRD
- related sibling PRDs only when they help avoid overlap or naming drift
- existing `TASKS.md` only when extending or aligning with an established format

Prefer narrow context. Do not explore unrelated feature files just to invent implementation details.

## Goal

Produce a phased `TASKS.md` that:

- starts from the approved PRD and stays inside its MVP boundary
- breaks work into small, executable tasks
- separates utility logic, UI, review/refactor, and testing where that improves clarity
- keeps each task small enough for a focused Codex session
- makes acceptance obvious without turning tasks into issue tickets

## Workflow

### 1. Confirm the feature boundary

Extract from the PRD:

- feature name
- core user problem
- MVP behavior
- main inputs, transformations, outputs, and user actions
- explicit exclusions and non-goals
- edge cases that will affect implementation or testing

If the PRD is broad, preserve only the smallest coherent MVP slice. Do not expand scope while translating it into tasks.

### 2. Identify implementation layers

Before writing tasks, map the work into the smallest relevant layers:

- utility or transformation logic
- feature UI and interaction flow
- integration or state wiring
- review/refactor pass
- tests

Not every feature needs every layer as a separate phase, but pure logic and tests should be called out explicitly whenever they exist.

### 3. Break work into session-sized tasks

Each task should be small enough that Codex can complete it in one focused implementation pass with review and tests.

Prefer tasks that involve one clear outcome such as:

- add a parser or formatter utility
- add validation and error mapping
- build the primary input panel
- render output and empty states
- wire one user action
- add unit tests for one utility module
- review and simplify one implemented slice

Avoid tasks that bundle multiple distinct outcomes into one step.

### 4. Group tasks by phase

Use phases to communicate execution order, not project management status.

Good phase categories include:

- setup or feature scaffold when genuinely needed
- utility logic
- UI and interaction
- review or refactor
- testing

If a phase would contain only one trivial item or adds no clarity, merge it into a nearby phase.

### 5. Write tasks as direct implementation work

Write tasks as concise, imperative items. Keep them action-oriented and specific.

Do:

- describe the concrete change
- keep wording implementation-ready
- mention the user-visible behavior when relevant
- make the task small enough to review quickly

Do not:

- use issue-tracker phrasing like "investigate", "follow up", "epic", "story", or "ticket"
- include estimates, owners, priorities, or status fields
- restate the whole PRD under every task
- hide multiple deliverables inside one bullet

### 6. Include completion checks

For each phase, add a short `Exit Criteria` line or equivalent brief note when it helps prevent drift.

These checks should confirm that the phase is ready for the next step, for example:

- utility outputs are deterministic and error cases are defined
- UI states cover empty, valid, and invalid input
- review pass removes duplication and keeps logic in the right layer
- tests cover valid, invalid, and edge-case behavior

Keep these short. They are not full acceptance criteria rewrites.

## Task Sizing Rules

Use these rules aggressively:

- one task should usually touch one narrow concern
- prefer 5-12 small tasks over 2-3 broad tasks for a normal feature
- split pure logic from UI unless the feature is trivially simple
- split testing from implementation when the test work is meaningful on its own
- create a dedicated review/refactor phase when a feature involves multiple implementation tasks

Signs a task is too large:

- it changes utility logic, UI, and tests all at once
- it spans multiple user flows
- it needs "and" more than once in the task text
- it would likely produce a large diff or require broad file exploration

When in doubt, split the task.

## Scope Guards

Resist these failure modes when generating tasks:

- inventing implementation details not implied by the PRD
- expanding into persistence, history, settings, shortcuts, plugin systems, or PWA work unless explicitly required
- collapsing review and testing into vague final cleanup
- creating chores unrelated to user-facing value
- generating architecture work that violates the repo's simplicity-first rules

If the PRD leaves an implementation choice open, write the task in behavior terms unless a tighter technical boundary is necessary for sequencing.

## Output Format

Return markdown only using this structure:

```md
# TASKS.md

## Feature
- <feature name>

## Source PRD
- <path or title>

## Phase 1: <name>
- [ ] Task 1
- [ ] Task 2
Exit Criteria: <short check>

## Phase 2: <name>
- [ ] Task 3
- [ ] Task 4
Exit Criteria: <short check>
```

Keep numbering in phase titles only. Use unchecked markdown checkboxes for tasks.

## Phase Guidance

### Utility Logic

Create this phase when the feature has parsing, formatting, encoding, decoding, validation, transformation, or mapping logic.

Typical tasks:

- define feature-specific utility inputs and outputs
- implement pure transformation helpers
- add error classification or safe fallback behavior
- cover privacy or trust-related warnings in logic when relevant

### UI And Interaction

Use this phase for rendering and user actions.

Typical tasks:

- add feature shell and core layout
- add input controls and helper copy
- render output, empty state, and error state
- wire primary actions like clear, copy, format, decode, or transform

Keep business logic out of the UI tasks when possible.

### Review / Refactor

Use this phase when the feature spans enough work that a cleanup pass is warranted.

Typical tasks:

- simplify component logic after the initial slice lands
- remove duplication between utility and UI layers
- tighten naming and boundaries
- verify that shared components are only introduced when genuinely reused

Do not turn this phase into open-ended cleanup.

### Testing

Include a testing phase whenever the feature adds or changes non-trivial behavior.

Typical tasks:

- add unit tests for pure utilities
- add targeted behavior tests for feature flows that utilities do not fully protect
- cover valid, invalid, empty, and edge-case inputs

Prefer utility coverage first.

## Quality Bar

The finished `TASKS.md` should be:

- small enough to execute over multiple Codex sessions
- ordered so implementation can proceed without guessing sequence
- specific enough that each task has a clear done state
- narrow enough to avoid mixed concerns
- aligned with PRD scope, frontend-only constraints, and simple architecture

If the PRD is already tiny, keep the task list short instead of forcing extra phases.
