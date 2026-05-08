# TASKS.md

## Feature
- URL Encoder/Decoder

## Source PRD
- prd/url-encoder-decoder-prd.md

## Phase 1: Feature Scaffold
- [x] Create the `src/features/url-encoder-decoder/` module structure with `components`, `utils`, and `types` folders.
- [x] Add a feature entry component shell that exposes the tool title, local-only helper text, and placeholders for input, output, actions, and feedback.
Exit Criteria: The feature has a dedicated module boundary and renders a minimal shell without implementing transformation behavior yet.

## Phase 2: Utility Logic
- [x] Define strict input/output types for transform results, including success output and explicit error state.
- [x] Implement a pure `encodeUrlComponent` utility using URI-component percent-encoding behavior without trimming input.
- [x] Implement a pure `decodeUrlComponent` utility using URI-component decoding behavior that preserves literal `+` and returns clear malformed-input errors.
- [x] Implement a pure input-validation helper that returns explicit guidance for empty or whitespace-only input before encode/decode.
Exit Criteria: Pure utilities deterministically return success or explicit errors for valid, invalid, and empty/whitespace input without React or DOM dependencies.

## Phase 3: UI And Interaction
- [x] Build the main tool UI with one input area, one output area, and actions for `Encode`, `Decode`, `Copy Output`, and `Clear`.
- [x] Wire `Encode` and `Decode` actions to utility functions while keeping input text unchanged after each action.
- [x] Add visible success and error feedback states, ensuring failed operations clear current output so stale results are not shown as valid.
- [x] Implement `Copy Output` behavior with success feedback when output exists and non-destructive guidance when output is empty.
- [x] Implement `Clear` behavior to reset input, output, and transient feedback to the default empty state.
Exit Criteria: The end-to-end user flow works on desktop and mobile for input, transform, error/success feedback, copy, and clear, with no network dependency.

## Phase 4: Review And Refactor
- [x] Review feature code boundaries and move any transformation logic out of UI components into utilities.
- [x] Simplify naming and state handling to keep component logic small, explicit, and aligned with existing project patterns.
- [x] Verify no out-of-scope functionality was introduced (URL parsing, query builders, persistence, alternate encoding modes).
Exit Criteria: The implementation is scope-tight, readable, and keeps concerns separated between UI and pure transformation logic.

## Phase 5: Testing
- [x] Add unit tests for `encodeUrlComponent` covering spaces, reserved characters, Unicode input, and repeated encoding behavior.
- [x] Add unit tests for `decodeUrlComponent` covering valid decoding, malformed sequences (`%`, `%2`, `%GG`), and literal `+` preservation.
- [x] Add unit tests for validation/error mapping covering empty and whitespace-only input guidance.
- [x] Add targeted feature behavior tests for action flow: failed operations clear stale output, copy feedback with/without output, and clear resets full state.
Exit Criteria: Tests cover valid, invalid, empty, and edge-case behavior for both utility logic and critical UI interaction flow.

