---
name: write-tests
description: Create or improve tests for a completed scoped task in this client-side Developer Utility Hub. Use after code exists and targeted test coverage is needed, especially for React + TypeScript feature modules with pure transformation utilities. Prioritize unit tests for pure utilities over UI tests, cover valid input, invalid input, edge cases, and ambiguous behavior, and return missing-case analysis with the test work.
---

# Write Tests

Add the smallest high-value test coverage for an already-implemented scoped task. Prefer durable behavior tests over broad or noisy coverage.

## Project Context

Anchor test work to this repository's rules:

- frontend-only React + TypeScript application
- feature-based structure
- pure transformation utilities for core logic
- privacy-friendly, local-first behavior
- simple implementation over abstraction
- PWA-friendly later, but not part of current scope unless explicitly requested

Before writing tests, load only the context needed:

- `AGENTS.md`
- the relevant PRD when it clarifies expected behavior
- `TASKS.md` item or task description
- the implementation files under test
- nearby existing tests or shared test helpers

Prefer narrow context over broad repo exploration.

## Goal

Produce clear, maintainable tests for the scoped change and identify any meaningful remaining gaps.

Optimize for:

- pure utility coverage first
- behavior-focused assertions
- explicit edge-case handling
- small, readable test files

Avoid:

- over-testing trivial rendering
- snapshot-heavy tests without strong value
- assertions on implementation details when behavior can be asserted directly
- adding UI tests when utility coverage would protect the behavior better

## Workflow

### 1. Confirm the test target

Identify:

- the exact task or behavior to protect
- which module owns the behavior
- whether the best test surface is a utility, hook, or component
- which cases are already covered
- which risks remain untested

If the task touches both pure logic and UI, test the pure logic first and add UI coverage only for behavior that cannot be protected lower in the stack.

### 2. Plan the smallest effective coverage

Before editing, outline:

- files to add or update
- the primary behavior groups to cover
- whether unit tests alone are sufficient
- any ambiguous behavior that should be documented in the response

Keep scope tight. Do not expand into unrelated cleanup or large test refactors unless the existing test structure blocks the scoped work.

### 3. Write tests in priority order

Use this priority:

1. Pure utilities in `src/features/<tool>/utils/`
2. Feature-level hooks or small orchestration helpers
3. Component behavior tests only when user-visible behavior cannot be covered lower down

For each relevant behavior, cover:

- valid input
- invalid or malformed input
- empty input
- edge cases implied by the task
- ambiguous behavior worth surfacing explicitly

Good examples for this project include:

- parser/formatter behavior for malformed text
- encoder/decoder behavior for partial or invalid payloads
- warnings and safe fallbacks for trust-sensitive tools such as JWT decoding
- no-op behavior when input is empty or unchanged

### 4. Keep tests readable

Prefer:

- one describe block per unit under test
- clear test names that describe behavior
- small fixtures inline unless reuse improves clarity
- helper functions only when duplication is real

Do not:

- hide important setup behind clever abstractions
- mix many unrelated behaviors in one test
- overuse mocks when pure inputs and outputs are enough

### 5. Review the tests critically

Check whether the tests:

- would fail for a real regression
- protect behavior rather than implementation details
- stay aligned with the task boundary
- duplicate nearby coverage unnecessarily
- miss malformed, empty, or boundary inputs

If a meaningful gap remains, call it out explicitly instead of pretending coverage is complete.

## Test Design Rules

Use these rules when choosing what to test:

- Prefer pure function tests whenever the feature has transformation logic.
- Keep component tests for integration points, visible feedback, or state transitions that utilities cannot cover.
- Avoid asserting markup structure unless the structure is the behavior.
- Prefer explicit expected outputs over snapshots.
- Use strict TypeScript-friendly test data; avoid `any`.
- Preserve privacy-friendly expectations: tests should stay local and avoid network assumptions.

## Done Criteria

The test task is done only when all of these are true:

- the most valuable scoped behavior is covered
- pure utilities were prioritized when applicable
- valid, invalid, empty, and edge inputs were considered
- trivial rendering was not over-tested
- remaining ambiguity or gaps are stated clearly

## Response Style

Return concise results with:

- what tests were added or improved
- whether tests were run
- missing-case analysis

When useful, summarize missing-case analysis under:

- `Covered`
- `Still Missing`
- `Ambiguous Behavior`

Keep the response direct. Do not pad it with broad quality commentary outside the scoped test work.
