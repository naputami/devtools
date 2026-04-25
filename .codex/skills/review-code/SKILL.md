---
name: review-code
description: Review a completed implementation critically like a senior engineer in this client-side Developer Utility Hub project. Use after a task or small task group is implemented when Codex needs to inspect changed files, diffs, tests, and nearby code for correctness, edge cases, naming, duplication, complexity, maintainability, and architecture alignment, then return severity-ordered findings with concrete fixes and minimal stylistic noise.
---

# Review Code

Review code changes with a bug-finding mindset first. Optimize for actionable findings, not rewrite proposals.

This skill is for post-implementation review of code changes. It is not for PRD review, feature planning, or broad architecture redesign.

## Project Context

Anchor every review to this repository's working rules:

- frontend-only React + TypeScript application
- feature-based structure
- pure transformation utilities for core data logic
- privacy-friendly, local-first behavior
- simple, low-complexity implementation choices
- PWA-friendly later, but not part of current scope unless the task explicitly requires it

Before reviewing, load only the context that matters:

- `AGENTS.md`
- the relevant PRD and `TASKS.md` item when they help confirm intended behavior
- the changed files
- nearby tests or utilities that define expected behavior

Prefer the diff and directly affected code over broad repository exploration.

## Review Goal

Find the most important issues in the change, especially:

- incorrect behavior
- missed edge cases
- regressions
- architecture drift
- hidden complexity
- weak or missing tests

Do not inflate the review with broad style feedback unless it materially affects readability, maintainability, or bug risk.

## Review Workflow

### 1. Confirm intended scope

Identify:

- what task or behavior the change was supposed to implement
- which files are directly affected
- what assumptions the implementation appears to make
- what is explicitly out of scope

If requirements are incomplete, make the smallest reasonable assumption and state it in the review.

### 2. Inspect with a failure-first mindset

Check the change for:

- correctness against the intended behavior
- invalid, empty, partial, or malformed input handling
- mismatches between UI behavior and utility behavior
- state transitions that can leave stale, confusing, or inconsistent output
- missing safeguards around privacy-sensitive or trust-sensitive behavior
- failure to keep transformation logic pure when it belongs in utilities
- coupling, duplication, or abstractions that are too early for the project

For React + TypeScript code, pay attention to:

- logic leaking into components instead of utilities
- weak typing, avoidable unions, or `any`
- hidden assumptions in derived state or event handling
- unnecessary indirection for a small feature
- shared component extraction without real reuse

### 3. Check tests proportionally

Review tests as part of the change, not as an afterthought.

Prefer findings when:

- pure utility behavior changed without unit coverage
- tests miss malformed input, empty input, or realistic edge cases
- tests assert implementation details instead of behavior
- manual-only verification leaves important behavior unprotected

Do not demand exhaustive test expansion for trivial changes, but call out meaningful gaps.

### 4. Prioritize sharply

Use these severity levels:

- `High`: likely bug, regression, incorrect requirement handling, or strong architecture violation
- `Medium`: meaningful maintainability, edge-case, or test gap that could cause future defects
- `Low`: worthwhile cleanup only when it has practical impact

Prefer fewer high-signal findings over long lists of minor comments.

### 5. Recommend concrete fixes

For each finding, explain:

- what is wrong
- why it matters
- the smallest reasonable fix

Prefer targeted fixes over rewrite-heavy advice.

## Review Standards

Evaluate the change against these questions:

- Does it do the right thing for valid input?
- Does it fail clearly for invalid or malformed input?
- Are empty and no-op states handled explicitly?
- Is naming precise enough to reduce misunderstanding?
- Is logic duplicated or split across layers without need?
- Is complexity justified by the problem size?
- Does the code stay aligned with feature-based, frontend-only architecture?
- Are core transformations still pure and testable?

Avoid comments that are only personal preference.

## Output Format

Return findings first. Order them by severity, highest first.

Use this structure:

```md
## Findings

### High
- `[file:line]` Problem, impact, and concrete fix.

### Medium
- `[file:line]` Problem, impact, and concrete fix.

### Low
- `[file:line]` Problem, impact, and concrete fix.

## Open Questions
- Optional. Only include when a requirement is ambiguous enough to affect the review.

## Change Summary
- Optional. Keep brief and secondary to findings.
```

If there are no findings, say that explicitly and mention any residual risk or testing gap briefly.

## Review Boundaries

Do:

- stay critical and specific
- cite concrete files and lines when possible
- focus on behavior, risk, and maintainability
- call out missing tests when they matter

Do not:

- rewrite the feature without need
- turn the review into a style lecture
- invent architecture work outside the task
- request abstractions just because duplication might happen later
- mix praise and filler ahead of the actual findings
