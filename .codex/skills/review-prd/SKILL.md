---
name: review-prd
description: Critically review and refine a draft feature PRD for this client-side Developer Utility Hub. Use when the user already has a PRD draft and wants stronger scope control, clearer requirements, better UX coverage, and a tighter frontend-only version without drifting into implementation details.
---

# Review PRD

Review an existing feature PRD draft critically, then produce a stronger refined PRD that is clearer, tighter, and easier to move into PRD review, `TASKS.md`, implementation, code review, and tests.

This skill is for feature PRDs, not product strategy docs.

## Project Context

Anchor every review and rewrite to this repository's operating constraints:

- frontend-only React + TypeScript application
- feature-based structure
- pure transformation utilities for core data logic
- privacy-friendly, local-first behavior
- low complexity and simplicity-first decision making
- PWA-friendly later, but not part of the current feature scope unless the draft explicitly requires it

Before reviewing, load these files when they exist:

- `prd/developer-utility-hub-prd.md`
- the draft PRD provided by the user
- relevant sibling PRDs under `prd/` when they help with scope consistency or terminology

Use these references to align boundaries and language. Do not copy them mechanically.

## Primary Goal

Strengthen the PRD by improving:

- clarity of the problem and target user
- feasibility within a frontend-only app
- scope control for MVP
- missing edge cases
- UX gaps that affect task completion or trust
- acceptance criteria quality

## Review Stance

Be critical but constructive.

Do:

- identify ambiguity, weak requirements, and likely scope creep
- challenge assumptions that create unnecessary complexity
- point out missing user-facing behavior and error cases
- tighten broad statements into testable product requirements
- preserve the author's intent when possible

Do not:

- drift into implementation details, code structure, or component design
- prescribe exact libraries, hooks, APIs, or folder layouts
- turn the PRD into a technical design document
- expand the feature into roadmap or platform planning
- introduce backend, auth, sync, analytics, collaboration, or persistence unless explicitly required by the draft

## Review Workflow

### 1. Identify the feature boundary

Extract or infer:

- feature name
- user problem
- intended user types
- core task or transformation
- expected result
- explicit exclusions already stated

If the draft is ambiguous, make the smallest reasonable assumption and state it clearly.

### 2. Stress-test the draft

Review the draft against these criteria:

- Is the problem definition specific and feature-scoped?
- Are goals and non-goals clearly separated?
- Is the MVP small enough for this project?
- Are user scenarios realistic and concrete?
- Do requirements describe behavior instead of vague intent?
- Are UX expectations sufficient for input, output, feedback, and error states?
- Are privacy and local-only expectations explicit where relevant?
- Are edge cases and no-op states covered?
- Are acceptance criteria observable and testable?

### 3. Produce findings by severity

Group issues into:

- `High`: likely to cause incorrect scope, major ambiguity, feasibility risk, or product drift
- `Medium`: likely to create confusion, missing behavior, incomplete UX, or weak reviewability
- `Low`: wording, structure, or polish issues that still improve clarity

Prefer fewer, sharper findings over exhaustive nitpicks.

### 4. Recommend targeted improvements

After the findings, provide a short list of concrete improvements that would strengthen the PRD without expanding scope.

These should focus on:

- narrowing or clarifying scope
- strengthening requirements
- filling behavioral gaps
- tightening UX expectations
- improving acceptance criteria

### 5. Rewrite the PRD

Produce a refined version that keeps the feature focused and implementation-ready at the PRD level.

The rewrite should:

- preserve the original feature intent unless it conflicts with project constraints
- remove unnecessary complexity
- make open assumptions explicit
- stay concise and structured
- avoid technical design detail

## Scope Guards

When refining the draft, actively resist:

- multi-feature bundling
- plugin or extension architecture
- generalized platform language
- persistence/history unless explicitly requested
- file import/export unless central to the feature
- advanced editor capabilities unless essential to the MVP
- settings systems, accounts, collaboration, telemetry, or remote services

If the draft includes these without strong justification, narrow the PRD and state the tighter boundary.

## UX Review Lens

Check for product-level UX gaps that materially affect behavior:

- Can the user understand what the tool does quickly?
- Is the task flow clear from input to output?
- Are invalid or partial states handled explicitly?
- Are trust cues present for privacy-sensitive utilities?
- Are error messages described clearly enough?
- Are desktop and mobile usability expectations covered where they affect core actions?
- Are empty states, pasted malformed data, and no-result situations addressed?

Do not drift into visual design exploration.

## Output Format

Return markdown only in this order:

```md
# PRD Review: <Feature Name>

## 1. Findings

### High
- ...

### Medium
- ...

### Low
- ...

## 2. Suggested Improvements
- ...

## 3. Refined PRD

# <Feature Name> PRD

Reference: `prd/developer-utility-hub-prd.md`

## 1. Problem Definition

## 2. Goals and Non-Goals

### Goals

### Non-Goals

## 3. User Scenarios

## 4. Functional Requirements

## 5. UX Requirements

## 6. Technical Constraints

## 7. Edge Cases

## 8. Acceptance Criteria

## 9. Future Enhancements
```

## Section Guidance For The Refined PRD

### Problem Definition

Explain:

- what user problem this feature solves
- who it is for
- why it matters in this developer-tool context

Keep it feature-scoped and concrete.

### Goals and Non-Goals

Goals should define the smallest valuable MVP.

Non-goals should explicitly block common scope creep such as:

- advanced editor behavior
- persistence or history
- server-side processing
- unrelated convenience features

### User Scenarios

Write 3-5 realistic scenarios using relevant developer-oriented users.

### Functional Requirements

Use behavior-focused statements. Cover:

- input expectations
- transformation, validation, or inspection behavior
- output behavior
- user actions
- invalid input handling

Prefer `must` for required behavior.

### UX Requirements

Keep this lightweight and behavioral. Focus on:

- clear task flow
- visible feedback
- trust and privacy cues where needed
- mobile and desktop usability for core actions

### Technical Constraints

Only include constraints that materially affect feature scope, such as:

- client-side only
- no external API dependency for the core behavior
- pure TypeScript transformation logic where relevant
- React kept out of core transformation logic
- testability of utility functions

### Edge Cases

Include realistic boundary conditions such as:

- empty input
- malformed input
- unexpected but valid input shapes
- large inputs when relevant
- misleading user actions
- no-op states

### Acceptance Criteria

Every criterion should be observable, product-facing, and easy to translate into `TASKS.md` items and tests.

### Future Enhancements

Keep this short. List plausible later follow-ups without weakening MVP discipline.

## Quality Bar

The final response should:

- surface the most important PRD weaknesses first
- stay critical without becoming adversarial
- improve clarity without over-expanding the feature
- remain aligned with frontend-only and simplicity-first constraints
- avoid implementation details
- leave the PRD easier to review, break into tasks, and test

If the original draft is already strong, say so briefly, keep findings minimal, and focus on small but real improvements rather than inventing issues.
