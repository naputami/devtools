# JSON Formatter and Validator PRD

Reference: `prd/developer-utility-hub-prd.md`

## 1. Problem Definition

Developers regularly copy JSON from API responses, logs, configuration files, browser storage, and test fixtures. That input is often minified or malformed, which makes it slower to inspect and easier to misread.

This feature is for developers and other technical users who need a fast, local-only way to check whether JSON is valid and, when it is valid, convert it into a readable structure.

It matters because JSON is a common debugging and data inspection format. A simple formatter and validator reduces context switching, improves confidence in the input, and avoids sending potentially sensitive payloads to third-party tools.

Assumption for this PRD: the feature covers plain text JSON input only and does not attempt to interpret related but non-JSON formats.

## 2. Goals and Non-Goals

### Goals

- Let users paste or type JSON and format it into a readable, consistently indented result.
- Let users validate whether the current input is valid JSON.
- Show clear feedback for valid, invalid, and empty-input states.
- Keep all processing fully client-side.
- Keep the MVP small, predictable, and easy to test.

### Non-Goals

- JSON schema validation
- Tree view or collapsible inspection
- Syntax-highlighted editor behavior beyond plain text editing
- File import or export
- Auto-save, history, or local persistence
- JSON diffing or comparison
- Conversion between JSON and other formats
- Repairing invalid JSON automatically

## 3. User Scenarios

1. A frontend developer pastes a minified API response, formats it, and reads the nested structure more easily.
2. A QA engineer pastes a payload from a failed test, validates it, and sees that the JSON is invalid before escalating the issue.
3. A DevOps engineer pastes a configuration snippet, formats it, and checks that the structure is intact before sharing it.
4. A support engineer pastes customer-provided JSON and quickly identifies that the payload is invalid instead of guessing whether the issue is downstream.
5. A student pastes sample JSON and uses the formatted result to understand arrays, objects, and nesting.

## 4. Functional Requirements

### Input and Output

- The tool must provide a text input area for JSON text.
- The tool must provide a formatted output area for successful formatting results.
- The tool must provide visible feedback for valid, invalid, and empty-input states.

### User Actions

- The user must be able to trigger `Format`.
- The user must be able to trigger `Validate`.
- The user must be able to trigger `Copy Output` when formatted output exists.
- The user must be able to trigger `Clear`.

### Formatting Behavior

- When the user triggers `Format` with valid JSON, the tool must parse the input and show formatted JSON in the output area.
- Formatting must preserve the represented JSON data exactly and only change whitespace presentation.
- The formatted result must use one consistent indentation style across the entire output.
- The tool must accept any valid JSON root value, including objects, arrays, strings, numbers, booleans, and `null`.

### Validation Behavior

- Validation must be based on whether the current input can be parsed as standard JSON.
- When the user triggers `Validate` with valid JSON, the tool must show a clear success state.
- When the user triggers `Validate` with invalid JSON, the tool must show a clear error state.
- Validation must reject non-JSON JavaScript-like input such as single-quoted strings, comments, trailing commas, and unquoted object keys.

### State and Feedback Rules

- If the input is empty or whitespace only, `Format` and `Validate` must not fail silently and must show clear guidance to enter JSON.
- If formatting or validation fails, the original input must remain unchanged.
- If formatting fails, the tool must not show misleading formatted output for the current invalid input.
- If validation fails, the tool must not present the input as valid.
- If the user triggers `Copy Output` without formatted output available, the tool must show a clear, non-destructive message.
- If the user triggers `Clear`, the tool must reset input, output, and visible feedback to the default empty state.

## 5. UX Requirements

- The tool must clearly communicate that it formats and validates JSON text.
- The main task flow must remain obvious: enter input, choose an action, review output or feedback.
- Feedback for invalid JSON must be visible and understandable without requiring the user to infer what happened.
- Feedback for valid JSON must be distinct from error feedback.
- The UI must make it clear that processing happens locally in the browser.
- Core actions must remain usable on both desktop and mobile layouts.
- The feature should avoid unnecessary loading indicators for normal usage because processing is expected to be immediate.

## 6. Technical Constraints

- The feature must run entirely client-side in the browser.
- Core parsing, validation, and formatting logic must be implemented as pure TypeScript functions.
- Core transformation logic must not depend on React, browser DOM APIs, or side effects.
- The feature must remain consistent with the project's feature-based frontend architecture.
- The MVP should avoid new libraries unless native behavior is insufficient for correctness.
- The core utility logic must be testable independently from the UI.

## 7. Edge Cases

- Empty or whitespace-only input must show guidance instead of producing no visible response.
- Malformed JSON must show clear error feedback and must not replace the user's input.
- Valid JSON primitive roots such as `"hello"`, `42`, `true`, and `null` must be accepted.
- Already formatted JSON must still produce a normalized result using the tool's standard indentation.
- Large pasted JSON should remain stable and should not produce partial or misleading output, even if the UI becomes slower for unusually large inputs.
- Repeated actions on unchanged input should keep feedback consistent and predictable.
- Copying with no formatted output available must not fail silently.

## 8. Acceptance Criteria

- A user can enter JSON text into the tool.
- A user can format valid JSON and receive readable, consistently indented output.
- A user can validate current input and receive a visible valid or invalid result.
- Empty input produces explicit guidance when the user attempts formatting or validation.
- Invalid JSON produces a visible, understandable error and does not overwrite the user's input.
- The tool accepts valid JSON objects, arrays, and primitive root values.
- Formatted output can be copied when present.
- `Clear` resets the feature to its default empty state.
- The feature works without backend or network dependency.
- The UI communicates that processing is local to the browser.
- Core JSON transformation logic is implemented as pure functions and is covered by unit tests.

## 9. Future Enhancements

- line-aware error feedback
- collapsible JSON inspection view
- schema validation
- file import or export
- local-only history
- advanced keyboard shortcuts
