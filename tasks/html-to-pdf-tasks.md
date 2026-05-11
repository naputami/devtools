# TASKS.md

## Feature
- HTML to PDF Export

## Source PRD
- prd/html-to-pdf-prd.md

## Phase 1: Feature Scaffold
- [ ] Create `src/features/htmlPdfExport/` module structure (`components`, `utils`, `types`) and add a route/page entry that renders the new tool shell.
- [ ] Define feature types for export options, feedback states, preview state mode (live/manual), and warning categories used by UI and utilities.
Exit Criteria: The feature is reachable in the app and has typed boundaries for core flow state.

## Phase 2: Utility Logic
- [ ] Implement a pure sanitization utility that removes active/unsafe HTML content and returns structured warnings for removed content.
- [ ] Implement a pure detector utility that flags blocked external resource references and returns warning metadata without crashing rendering.
- [ ] Implement a pure export-option mapper for page size, orientation, and margin presets (`small=10mm`, `medium=20mm`, `large=30mm`) with safe defaults.
- [ ] Implement a pure input analysis utility to classify empty input, normalized/malformed likelihood, and large-input threshold signals for UI behavior.
Exit Criteria: Utility outputs are deterministic, typed, and cover safe defaults plus warning/error signals for downstream UI.

## Phase 3: UI And Interaction
- [ ] Build the two-panel tool layout with HTML input and sanitized preview output, including trust cues (local processing, sanitization, external blocking).
- [ ] Wire debounced preview updates for normal input and add manual preview refresh mode when large-input threshold is exceeded.
- [ ] Add export option controls (page size, orientation, margins) and ensure current selections are reflected in feature state.
- [ ] Implement export action from the currently displayed sanitized preview with explicit in-progress state, disabled-state guards, and downloadable PDF result.
- [ ] Add warning and error surfaces for blocked resources, normalization guidance, export failure recovery hints, and a clear/reset action for input and transient feedback.
Exit Criteria: Users can complete enter -> preview -> configure -> export flow with clear warning/error/progress feedback on desktop and mobile.

## Phase 4: Review And Refactor
- [ ] Review component boundaries and move non-UI logic out of components into feature utilities/hooks where needed.
- [ ] Remove duplicated state/feedback branching and standardize naming for preview/export statuses and warning messages.
- [ ] Verify no persistence, backend calls, or external resource fetching paths were introduced in the feature.
Exit Criteria: The implementation remains frontend-only, simple, and aligned with feature-based architecture and separation of concerns.

## Phase 5: Testing
- [ ] Add unit tests for sanitization utility covering scripts, inline handlers, iframe/object/embed removal, unsafe URL schemes, and safe-tag preservation behavior.
- [ ] Add unit tests for external resource detection and warning metadata mapping, including mixed safe/blocked content.
- [ ] Add unit tests for export-option mapping defaults and margin preset conversion values.
- [ ] Add unit tests for input analysis logic covering empty input, malformed/normalized cases, and large-input threshold classification.
- [ ] Add targeted feature behavior tests for preview mode switching (debounced vs manual), export in-progress state, and actionable export failure feedback.
Exit Criteria: Valid, invalid, empty, and edge-case behavior is covered with emphasis on pure utility correctness and critical user flow states.
