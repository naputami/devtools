# HTML to PDF Export PRD

Reference: `prd/developer-utility-hub-prd.md`

## 1. Problem Definition

Developers often need to turn small HTML snippets into shareable PDF artifacts for documentation, bug reports, review notes, and internal communication. Existing options are frequently server-backed, privacy-unclear, or heavyweight for quick utility work.

This feature provides a frontend-only, local-first HTML-to-PDF workflow for technical users (frontend/backend developers, QA, DevOps, support, students) who need a fast conversion tool without sending content to external services.

MVP assumption: users provide raw HTML text, the app renders sanitized preview content, and exports a best-effort PDF from that sanitized content.

## 2. Goals and Non-Goals

### Goals

- Users must be able to paste or type HTML and view sanitized rendered preview.
- Users must be able to export the current sanitized preview to PDF with basic options.
- Processing must remain fully client-side and usable offline after initial app assets are loaded.
- The feature must provide clear feedback for warnings, export progress, and export failure.
- MVP behavior must stay small, predictable, and easy to test.

### Non-Goals

- Pixel-perfect print fidelity across browsers.
- Advanced print layout engine behavior (professional pagination, widow/orphan control, print CSS guarantees).
- External website rendering by URL.
- WYSIWYG visual editing.
- Server-side rendering or backend conversion.
- Automatic persistence/history/localStorage of user content.
- Embedded script execution or active content rendering.
- Markdown-to-PDF or multi-format document conversion.

## 3. User Scenarios

1. A frontend developer pastes a small HTML snippet, confirms preview structure, and exports a PDF for design review context.
2. A QA engineer pastes reproduction notes in HTML form and exports a PDF artifact to attach to a test report.
3. A support engineer pastes customer-safe HTML content and exports it as a shareable internal handoff document.
4. A student drafts basic HTML content and exports a PDF snapshot for submission or collaboration.

## 4. Functional Requirements

- The tool must provide an HTML input area and a rendered preview area in a two-panel workflow.
- The tool must sanitize all user-provided HTML before preview rendering and export.
- Sanitization must block active content, including scripts, inline event handlers, iframes, object/embed, and unsafe URL schemes.
- Sanitization may preserve safe visual styling and common structural tags, but unsupported or unsafe attributes/content must be removed.
- The tool must block external resource loading by default for preview/export consistency and privacy.
- If input references blocked external resources, the tool must keep rendering and show a clear warning that those resources are ignored.
- The tool must support export options:
  - page size: A4, Letter
  - orientation: portrait, landscape
  - margins: small, medium, large
- Margin presets must map to explicit fixed values (MVP baseline: 10mm, 20mm, 30mm).
- Preview updates must be debounced for normal input sizes.
- For very large input, the tool must degrade gracefully: live preview may pause, manual preview refresh must remain available, and export must remain available unless an error occurs.
- Malformed HTML must be handled via browser normalization; preview and export must remain available.
- When normalization may change output, the tool must show a non-blocking warning.
- Export must generate and download a PDF from the currently displayed sanitized preview content.
- Export must apply the latest selected export options at the moment export is triggered.
- During export, the UI must show an explicit in-progress state.
- Export failures must show actionable feedback with likely causes and recovery suggestions.
- The tool must provide a clear action to clear/reset current input and transient tool feedback.

## 5. UX Requirements

- The primary flow must be obvious: enter HTML -> review preview -> choose export options -> export PDF.
- Core actions (preview/update, export, clear) must remain accessible on desktop and mobile layouts.
- The tool must display explicit trust cues:
  - content is processed locally in-browser
  - HTML is sanitized
  - external resources are blocked by default
- The UI must communicate that preview/export similarity is best-effort, not a pixel-perfect guarantee.
- Feedback states must be clearly distinguishable: warning, error, and in-progress.

## 6. Technical Constraints

- The feature must be frontend-only with no backend or remote API dependency for core behavior.
- Core behavior must run client-side and remain compatible with offline use after initial asset load.
- Sanitization rules and export-option mapping must be testable independently of UI rendering.
- Pure transformation/state utility logic must be TypeScript-based and not depend on React internals.
- User HTML/content must not be persisted automatically.
- Modern Chromium-based browsers are the guaranteed MVP support target; other browsers are best-effort.
- Additional libraries must be minimized and justified by clear scope/correctness needs.

## 7. Edge Cases

- Empty or whitespace-only HTML input.
- Malformed HTML normalized by the browser parser.
- Very large HTML input that impacts responsiveness.
- HTML relying on unsupported/complex CSS behavior.
- HTML referencing blocked external images/fonts/stylesheets.
- Repeated export attempts after a failure.
- Export option changes immediately before export.
- Browser memory/resource constraints causing export failure.
- User attempts to export before meaningful preview content exists.

## 8. Acceptance Criteria

- A user can paste/type HTML and see sanitized preview output.
- Unsafe HTML content is not executed in preview or export flow.
- External resources are blocked by default, with visible warning when relevant.
- A user can export sanitized preview content to a downloaded PDF.
- Selected page size, orientation, and margin preset affect generated export behavior.
- Export displays a visible in-progress state and actionable error feedback on failure.
- Malformed HTML does not crash the tool; normalization is handled with non-blocking guidance.
- Large input is handled without silent failure; users retain a clear path to manual preview refresh and export.
- The feature is usable offline after initial app load.
- Behavior is verified on modern Chromium-based browsers.
- Users are explicitly informed that preview-to-export parity is best-effort rather than pixel-perfect.
- Core utility/state logic is unit-testable and covered by tests.

## 9. Future Enhancements

- Optional Markdown-to-PDF workflow as a separate feature.
- Optional custom CSS input panel for controlled styling.
- Optional richer HTML editor experience (syntax highlighting, lint hints).
- Optional template presets for common document layouts.
