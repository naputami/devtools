# TASKS.md

## Feature
- Base64 Encoder/Decoder

## Source PRD
- prd/base64-encoder-decoder-prd.md

## Phase 1: Feature Scaffold
- [x] Create `src/features/base64-encoder-decoder/` module structure with `components`, `utils`, and `types` folders.
- [x] Add feature-level types for transformation mode, operation result state, and feedback message variants.
- [x] Add the feature entry component and route/page wiring so users can open the Base64 tool from the app.
Exit Criteria: Feature module is reachable in the app and has clear type boundaries for utility and UI layers.

## Phase 2: Utility Logic
- [x] Implement a pure UTF-8 to standard Base64 encoder utility with deterministic output.
- [x] Implement a pure standard Base64 to UTF-8 decoder utility that trims outer whitespace and rejects internal whitespace/newlines.
- [x] Add explicit validation and error mapping for empty input, unsupported Base64URL characters (`-`, `_`), malformed Base64/padding, and non-UTF-8 decode results.
- [x] Ensure utility return shapes prevent stale-output behavior on failed decode/encode operations.
Exit Criteria: Pure utilities cover encode/decode success and defined failure modes with explicit, typed results.

## Phase 3: UI And Interaction
- [ ] Build the Base64 tool UI with one input area, one output area, and visible local-processing helper text.
- [ ] Wire `Encode` action to utility logic and show success or explicit error feedback without mutating input text.
- [ ] Wire `Decode` action to utility logic and clear output on failure so invalid runs do not display stale success output.
- [ ] Implement `Copy Output` behavior with visible success feedback when output exists and clear guidance when output is empty.
- [ ] Implement `Clear` action to reset input, output, and transient feedback to the default empty state.
- [ ] Verify core actions remain directly accessible in common mobile and desktop layouts.
Exit Criteria: Users can complete input → encode/decode → copy/clear flow with clear, distinct success and error states.

## Phase 4: Review And Refactor
- [x] Review component boundaries and move any transformation/validation logic leaking into UI back into feature utilities.
- [x] Simplify naming and state transitions for feedback/output handling to keep behavior explicit and predictable.
- [x] Remove duplication in action handlers while preserving straightforward, readability-first flow.
Exit Criteria: UI is thin, utility logic stays pure, and action/state flow is easy to reason about.

## Phase 5: Testing
- [ ] Add unit tests for encoder utility covering ASCII, non-ASCII UTF-8 text, and deterministic output.
- [ ] Add unit tests for decoder utility covering valid Base64, outer-whitespace trimming, and round-trip UTF-8 behavior.
- [ ] Add unit tests for decoder failures: empty/whitespace-only input, internal whitespace, invalid characters, invalid padding, Base64URL chars, and non-UTF-8 decode output.
- [ ] Add targeted feature behavior tests for Encode/Decode/Copy/Clear flows, including stale-output prevention on failed operations.
Exit Criteria: Utility and feature behavior tests cover valid, invalid, empty, and edge-case paths defined in the PRD.
