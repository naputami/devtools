---
name: create-feature-prd
description: Create a concise, implementation-ready PRD for a single feature in this client-side Developer Utility Hub project. Use when the user describes a feature idea and wants a feature-scoped markdown PRD with clear MVP boundaries, goals, non-goals, scenarios, requirements, edge cases, acceptance criteria, and future enhancements, without implementation code.
---

# Create Feature PRD

Write a feature PRD for this project, not a product PRD. Keep the output concise, concrete, and ready for PRD review and `TASKS.md` breakdown.

## Project Context

Anchor the PRD to this repository's constraints:

- frontend-only React + TypeScript application
- feature-based structure
- pure transformation utilities for data logic
- privacy-friendly, local-first behavior
- simple UX and low implementation complexity
- PWA-friendly later, but not part of current MVP unless the user explicitly asks

Before drafting, load these files when they exist:

- `prd/developer-utility-hub-prd.md`
- relevant existing feature PRDs under `prd/`

Use them for tone, scope discipline, and terminology. Do not copy them mechanically.

## Workflow

### 1. Frame the feature

Extract or infer:

- feature name
- user problem
- primary user types
- core user action or transformation
- expected output or outcome
- explicit constraints or exclusions mentioned by the user

If the request is ambiguous, make the smallest reasonable MVP assumption and state it briefly inside the PRD.

### 2. Enforce scope control

Keep the PRD limited to one feature. Do not expand into:

- product strategy
- roadmap planning
- cross-feature platform design
- plugin systems
- backend services
- analytics, auth, sync, or storage unless explicitly requested

Prefer a smaller, testable MVP over a broad "complete solution."

### 3. Write for implementation readiness

The PRD should be detailed enough that the next step can be PRD review, then `TASKS.md`, then implementation.

Do:

- define user-facing behavior clearly
- separate goals from non-goals
- list concrete scenarios
- specify functional requirements in plain language
- call out UX expectations only where they affect behavior or scope
- include edge cases and acceptance criteria

Do not:

- write implementation code
- prescribe component internals unnecessarily
- describe exact folder structures unless they materially affect scope
- assume GitHub issues, tickets, or issue templates

## Output Format

Return markdown only. Use a concise, implementation-ready structure with these sections:

```md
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

## Section Guidance

### Problem Definition

Explain:

- what user problem this feature solves
- who needs it
- why it matters in this developer-tool context

Keep it feature-scoped. Do not restate the whole product vision.

### Goals and Non-Goals

Goals should describe the minimum valuable behavior for MVP.

Non-goals should explicitly block common scope creep such as:

- advanced editor behavior
- persistence or history
- server-side processing
- unrelated convenience features

### User Scenarios

Write 3-5 realistic scenarios with developer-oriented users such as frontend developers, backend developers, QA engineers, DevOps engineers, support engineers, or students when relevant.

### Functional Requirements

Use behavior-focused statements. Cover:

- input
- system transformation or validation
- output
- user actions
- error behavior

Prefer "must" for required behavior and keep the list concrete.

### UX Requirements

Keep this lightweight and practical. Focus on:

- clear task flow
- visible feedback
- mobile and desktop usability
- privacy and trust cues when relevant

Do not drift into visual design exploration.

### Technical Constraints

Reinforce project rules that affect implementation scope, such as:

- client-side only
- no external API dependency for core behavior
- pure TypeScript utility logic for transformations
- React kept out of core transformation logic
- testability of utility functions

Only include constraints relevant to the feature.

### Edge Cases

Include realistic boundary conditions, especially:

- empty input
- malformed input
- unexpected but valid input shapes
- large input if applicable
- misleading user actions or no-op states

### Acceptance Criteria

Make each item observable and testable. These criteria should be easy to convert into `TASKS.md` items and tests.

### Future Enhancements

Keep this short. List plausible follow-ups without weakening MVP scope.

## Quality Bar

The final PRD should be:

- concise enough to review quickly
- specific enough to implement without guessing core behavior
- narrow enough to avoid product-level sprawl
- free of implementation code
- aligned with privacy-friendly, frontend-only constraints

If a requested feature conflicts with the project direction, narrow it to the smallest acceptable feature and state that boundary clearly in the PRD.
