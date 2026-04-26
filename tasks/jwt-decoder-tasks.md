# TASKS.md

## Feature
- JWT Decoder

## Source PRD
- `prd/jwt-decoder-prd.md`

## Phase 1: Feature Scaffold
- [x] Create the `src/features/jwt-decoder/` module with `components/`, `utils/`, and `types/` folders.
- [x] Add the JWT Decoder entry point component with a simple empty state and persistent warning text.
- [x] Wire the JWT Decoder into the existing app navigation or tool selection flow.
Exit Criteria: The feature is reachable in the app and always displays `This tool does not verify signatures`.

## Phase 2: Utility Logic
- [x] Define typed decode result and error shapes for successful output, empty input, malformed token, header error, and payload error.
- [x] Implement a pure helper that trims input and validates exactly three dot-separated JWT sections.
- [x] Implement pure base64url decoding for JWT header and payload sections.
- [x] Implement JSON parsing and stable pretty formatting for decoded header and payload.
- [x] Ensure failed decoding returns explicit errors and no stale decoded output.
Exit Criteria: Utility functions deterministically decode valid compact JWTs and classify empty, malformed, header, and payload failures.

## Phase 3: UI And Interaction
- [ ] Add the JWT input area and Decode action without mutating the user's original input during decoding.
- [ ] Render separate decoded header and payload output areas with readable JSON formatting.
- [ ] Render empty, success, malformed-token, header-specific, and payload-specific feedback states.
- [ ] Add Copy Header and Copy Payload actions that only succeed when decoded output exists.
- [ ] Add Clear action that resets input, decoded output, and transient feedback while preserving the warning.
- [ ] Include visible local-only processing copy in the feature UI.
Exit Criteria: Users can enter a token, decode it, inspect header and payload separately, copy available output, clear the tool, and see explicit feedback for invalid input.

## Phase 4: Review And Refactor
- [ ] Review component state boundaries and keep transformation logic out of React components.
- [ ] Simplify naming and error mapping so UI labels match utility error categories.
- [ ] Check whether existing shared components can be reused without introducing new one-off abstractions.
- [ ] Verify the implementation does not add persistence, network calls, signature verification, token generation, or advanced editor behavior.
Exit Criteria: The feature stays frontend-only, simple, scoped to the PRD, and aligned with the feature-based architecture.

## Phase 5: Testing
- [ ] Add unit tests for valid compact JWT decoding with formatted header and payload JSON.
- [ ] Add unit tests for trimming leading and trailing whitespace before decoding.
- [ ] Add unit tests for empty input and malformed section counts.
- [ ] Add unit tests for empty, invalid base64url, and non-JSON header failures.
- [ ] Add unit tests for empty, invalid base64url, and non-JSON payload failures.
- [ ] Add unit tests confirming valid header and payload decode when the signature section is empty.
- [ ] Add targeted UI behavior tests for Decode, Copy Header, Copy Payload, Clear, and persistent warning visibility if the existing test setup supports component tests.
Exit Criteria: Pure JWT utility behavior is covered for valid, invalid, empty, and edge-case inputs, with UI behavior covered where practical.
