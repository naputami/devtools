# TASKS.md

## Feature
- JSON Formatter and Validator

## Source PRD
- `prd/json-formatter-validator-prd.md`

## Phase 1: Utility Logic
- [x] Define feature-level types for JSON formatting and validation results, including empty-input guidance, valid state, and invalid state.
- [x] Implement a pure parser helper that trims input only for emptiness checks and accepts all valid JSON root values.
- [x] Implement a pure formatter utility that returns consistently indented JSON output without changing represented data beyond whitespace.
- [x] Implement a pure validator utility that reports valid, invalid, and empty-input outcomes without depending on React or browser APIs.
Exit Criteria: Core JSON helpers are deterministic, side-effect free, and cover formatting and validation behavior for empty, valid, and invalid input.

## Phase 2: UI And Interaction
- [ ] Add the JSON formatter feature module and render a tool screen with clear local-only messaging, input area, output area, and visible action controls.
- [ ] Wire the `Format` action to show formatted output for valid input and clear feedback when input is empty or malformed.
- [ ] Wire the `Validate` action to show a distinct success or error state without overwriting the user's input.
- [ ] Wire the `Copy Output` and `Clear` actions so copy only works when formatted output exists and clear resets input, output, and feedback to the default state.
Exit Criteria: The feature supports the full input -> action -> output or feedback flow on desktop and mobile without silent failure.

## Phase 3: Review And Refactor
- [ ] Review the feature boundary to keep parsing and formatting logic in pure utilities and keep UI components focused on rendering and interaction.
- [ ] Simplify naming, feedback state handling, and component structure so the feature stays small and avoids premature shared abstractions.
Exit Criteria: Utility and UI concerns are cleanly separated, naming is consistent, and no unnecessary shared components or feature creep were introduced.

## Phase 4: Testing
- [ ] Add unit tests for the JSON utilities covering valid objects, arrays, primitive root values, malformed JSON, and whitespace-only input.
- [ ] Add tests for normalized formatting behavior so already formatted input and minified input both produce the tool's standard indentation.
- [ ] Add targeted feature tests for action-driven states, including validate success, validate failure, copy without output, and clear reset behavior.
Exit Criteria: Tests cover valid, invalid, empty, and edge-case behavior for the core logic and the main user actions.
