import { useEffect, useMemo, useState } from "react";

import { Button, CodePanel, FeedbackAlert, Panel } from "../../../components/ui";
import type {
  HtmlPdfExportOptions,
  HtmlPdfFeedbackStatus,
  HtmlPdfMarginPreset,
  HtmlPdfOrientation,
  HtmlPdfPageSize,
  HtmlPdfWarning,
} from "../types/htmlPdfExport";
import { analyzeHtmlPdfInput } from "../utils/inputAnalysis";
import { detectExternalResourceWarnings } from "../utils/externalResources";
import { mapHtmlPdfExportOptions } from "../utils/exportOptions";
import { createInitialHtmlPdfToolState } from "../utils/htmlPdfToolState";
import { printSanitizedPreviewPdf } from "../utils/pdfExport";
import { sanitizeHtml } from "../utils/sanitizeHtml";

const LIVE_PREVIEW_DEBOUNCE_MS = 400;

const pageSizeOptions: Array<{ label: string; value: HtmlPdfPageSize }> = [
  { label: "A4", value: "a4" },
  { label: "Letter", value: "letter" },
];

const orientationOptions: Array<{ label: string; value: HtmlPdfOrientation }> = [
  { label: "Portrait", value: "portrait" },
  { label: "Landscape", value: "landscape" },
];

const marginOptions: Array<{ label: string; value: HtmlPdfMarginPreset }> = [
  { label: "Small - 10mm", value: "small" },
  { label: "Medium - 20mm", value: "medium" },
  { label: "Large - 30mm", value: "large" },
];

function getFeedbackVariant(status: HtmlPdfFeedbackStatus) {
  if (status === "error") {
    return "error";
  }

  if (status === "warning") {
    return "warning";
  }

  if (status === "success") {
    return "success";
  }

  return "neutral";
}

function buildPreviewDocument(sanitizedHtml: string): string {
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'none'; font-src 'none'; media-src 'none'; frame-src 'none'; object-src 'none';" />
    <style>
      body {
        color: #111827;
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-size: 14px;
        line-height: 1.55;
        margin: 16px;
      }
      * {
        box-sizing: border-box;
        max-width: 100%;
      }
      pre, code {
        white-space: pre-wrap;
      }
      table {
        border-collapse: collapse;
      }
      td, th {
        border: 1px solid #d1d5db;
        padding: 4px 6px;
      }
    </style>
  </head>
  <body>${sanitizedHtml}</body>
</html>`;
}

function getPreviewWarnings(inputHtml: string, sanitizationWarnings: HtmlPdfWarning[]) {
  const analysis = analyzeHtmlPdfInput(inputHtml);
  const externalResourceWarnings = detectExternalResourceWarnings(inputHtml);
  const nonExternalSanitizationWarnings = sanitizationWarnings.filter(
    (warning) => warning.category !== "external-resource-blocked",
  );

  return [
    ...analysis.warnings,
    ...externalResourceWarnings,
    ...nonExternalSanitizationWarnings,
  ];
}

export function HtmlPdfExport() {
  const [toolState, setToolState] = useState(() => createInitialHtmlPdfToolState());
  const [isExporting, setIsExporting] = useState(false);

  const mappedExportOptions = useMemo(
    () => mapHtmlPdfExportOptions(toolState.exportOptions),
    [toolState.exportOptions],
  );
  const previewDocument = useMemo(
    () => buildPreviewDocument(toolState.preview.sanitizedHtml),
    [toolState.preview.sanitizedHtml],
  );
  const previewIsReady = toolState.preview.status === "ready";
  const canExport =
    toolState.preview.sanitizedHtml.trim().length > 0 &&
    previewIsReady &&
    !isExporting;

  function refreshPreview() {
    setToolState((currentState) => {
      const analysis = analyzeHtmlPdfInput(currentState.inputHtml);

      if (analysis.isEmpty) {
        return {
          ...currentState,
          feedback: null,
          preview: {
            mode: analysis.recommendedPreviewMode,
            status: "empty",
            sanitizedHtml: "",
          },
          warnings: analysis.warnings,
        };
      }

      try {
        const sanitizationResult = sanitizeHtml(currentState.inputHtml);

        return {
          ...currentState,
          feedback: null,
          preview: {
            mode: analysis.recommendedPreviewMode,
            status: "ready",
            sanitizedHtml: sanitizationResult.sanitizedHtml,
          },
          warnings: getPreviewWarnings(
            currentState.inputHtml,
            sanitizationResult.warnings,
          ),
        };
      } catch {
        return {
          ...currentState,
          feedback: {
            status: "error",
            message:
              "Preview could not be refreshed. Remove unusual markup and try again.",
          },
          preview: {
            ...currentState.preview,
            mode: analysis.recommendedPreviewMode,
            status: "error",
          },
          warnings: analysis.warnings,
        };
      }
    });
  }

  useEffect(() => {
    const analysis = analyzeHtmlPdfInput(toolState.inputHtml);

    if (analysis.isEmpty || analysis.isLargeInput) {
      return;
    }

    const previewTimeout = window.setTimeout(() => {
      refreshPreview();
    }, LIVE_PREVIEW_DEBOUNCE_MS);

    return () => window.clearTimeout(previewTimeout);
  }, [toolState.inputHtml]);

  function handleInputChange(value: string) {
    const analysis = analyzeHtmlPdfInput(value);

    setToolState((currentState) => ({
      ...currentState,
      inputHtml: value,
      feedback: null,
      preview: {
        ...currentState.preview,
        mode: analysis.recommendedPreviewMode,
        status: analysis.isEmpty ? "empty" : analysis.isLargeInput ? "stale" : "pending",
        sanitizedHtml: analysis.isEmpty ? "" : currentState.preview.sanitizedHtml,
      },
      warnings: analysis.warnings,
    }));
  }

  function handleOptionChange<Key extends keyof HtmlPdfExportOptions>(
    key: Key,
    value: HtmlPdfExportOptions[Key],
  ) {
    setToolState((currentState) => ({
      ...currentState,
      exportOptions: {
        ...currentState.exportOptions,
        [key]: value,
      },
      feedback: null,
    }));
  }

  async function handleExport() {
    if (!canExport) {
      setToolState((currentState) => ({
        ...currentState,
        feedback: {
          status: "warning",
          message: "Refresh the preview before exporting.",
        },
      }));
      return;
    }

    setIsExporting(true);
    setToolState((currentState) => ({
      ...currentState,
      feedback: {
        status: "in-progress",
        message: "Preparing print dialog from the displayed sanitized preview.",
      },
    }));

    try {
      await printSanitizedPreviewPdf({
        options: toolState.exportOptions,
        sanitizedHtml: toolState.preview.sanitizedHtml,
      });
      setToolState((currentState) => ({
        ...currentState,
        feedback: {
          status: "success",
          message:
            "Print dialog opened. Choose Save as PDF to export the sanitized preview.",
        },
      }));
    } catch {
      setToolState((currentState) => ({
        ...currentState,
        feedback: {
          status: "error",
          message:
            "PDF export failed. Allow print dialogs, refresh the preview, or reduce complex styling.",
        },
      }));
    } finally {
      setIsExporting(false);
    }
  }

  function handleClear() {
    setIsExporting(false);
    setToolState(createInitialHtmlPdfToolState());
  }

  return (
    <Panel className="flex flex-col gap-4 border-app-accent" padding="lg">
      <div className="flex flex-col gap-4">
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-app-text-muted">
            HTML to PDF export
          </p>
          <h1 className="mt-2 text-3xl font-bold leading-tight text-app-heading">
            Preview sanitized HTML and export it as PDF
          </h1>
          <div className="mt-2 flex items-center gap-2 font-mono text-xs font-semibold text-app-accent-soft">
            <span className="h-2 w-2 rounded-full bg-app-accent" />
            Runs locally in this browser
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-end">
          {toolState.preview.mode === "manual" ? (
            <Button onClick={refreshPreview} variant="secondary">
              Refresh Preview
            </Button>
          ) : null}
          <Button disabled={!canExport} onClick={handleExport}>
            {isExporting ? "Exporting" : "Export PDF"}
          </Button>
          <Button onClick={handleClear} variant="ghost">
            Clear
          </Button>
        </div>
      </div>

      <div className="grid gap-2 lg:grid-cols-3">
        <FeedbackAlert variant="neutral">Content is processed locally.</FeedbackAlert>
        <FeedbackAlert variant="neutral">HTML is sanitized before preview.</FeedbackAlert>
        <FeedbackAlert variant="neutral">External resources are blocked.</FeedbackAlert>
      </div>

      <Panel className="grid gap-3 md:grid-cols-3" padding="md">
        <label className="grid gap-1 font-mono text-xs font-semibold text-app-text-soft">
          Page size
          <select
            className="h-10 rounded-md border border-app-border bg-app-control px-3 font-sans text-sm font-semibold text-app-heading outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-app-accent"
            onChange={(event) =>
              handleOptionChange("pageSize", event.target.value as HtmlPdfPageSize)
            }
            value={toolState.exportOptions.pageSize}
          >
            {pageSizeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 font-mono text-xs font-semibold text-app-text-soft">
          Orientation
          <select
            className="h-10 rounded-md border border-app-border bg-app-control px-3 font-sans text-sm font-semibold text-app-heading outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-app-accent"
            onChange={(event) =>
              handleOptionChange(
                "orientation",
                event.target.value as HtmlPdfOrientation,
              )
            }
            value={toolState.exportOptions.orientation}
          >
            {orientationOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1 font-mono text-xs font-semibold text-app-text-soft">
          Margins
          <select
            className="h-10 rounded-md border border-app-border bg-app-control px-3 font-sans text-sm font-semibold text-app-heading outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-app-accent"
            onChange={(event) =>
              handleOptionChange(
                "marginPreset",
                event.target.value as HtmlPdfMarginPreset,
              )
            }
            value={toolState.exportOptions.marginPreset}
          >
            {marginOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </Panel>

      <div className="grid gap-4 xl:grid-cols-2">
        <CodePanel label="HTML input" meta="plain text input">
          <textarea
            aria-label="HTML input"
            className="min-h-72 w-full resize-y border-0 bg-transparent font-mono text-sm leading-relaxed text-app-code-text outline-none placeholder:text-app-text-muted"
            onChange={(event) => handleInputChange(event.target.value)}
            placeholder="Paste HTML here"
            spellCheck={false}
            value={toolState.inputHtml}
          />
        </CodePanel>

        <CodePanel
          label="Sanitized preview"
          meta={`${toolState.preview.mode} preview - ${toolState.preview.status} - ${mappedExportOptions.cssPageSize} ${mappedExportOptions.orientation}, ${mappedExportOptions.cssMargin} margins`}
        >
          {previewIsReady ? (
            <iframe
              aria-label="Sanitized HTML preview"
              className="min-h-72 w-full rounded border border-app-border bg-white"
              sandbox=""
              srcDoc={previewDocument}
              title="Sanitized HTML preview"
            />
          ) : (
            <div className="flex min-h-72 items-center justify-center rounded border border-dashed border-app-border bg-app-control px-4 text-center font-sans text-sm font-semibold text-app-text-soft">
              {toolState.preview.status === "stale"
                ? "Preview is paused for large input. Refresh when ready."
                : toolState.preview.status === "pending"
                  ? "Preview will update shortly."
                  : "Preview output appears here."}
            </div>
          )}
        </CodePanel>
      </div>

      <FeedbackAlert variant="neutral">
        Preview and PDF output are best-effort and may not match browser print
        layout exactly.
      </FeedbackAlert>

      {toolState.warnings.length > 0 ? (
        <div className="grid gap-2">
          {toolState.warnings.slice(0, 6).map((warning, index) => (
            <FeedbackAlert
              key={`${warning.category}-${warning.tagName ?? "general"}-${index}`}
              variant="warning"
            >
              {warning.message}
            </FeedbackAlert>
          ))}
          {toolState.warnings.length > 6 ? (
            <FeedbackAlert variant="warning">
              {toolState.warnings.length - 6} additional warnings were omitted.
            </FeedbackAlert>
          ) : null}
        </div>
      ) : null}

      {toolState.feedback ? (
        <FeedbackAlert variant={getFeedbackVariant(toolState.feedback.status)}>
          {toolState.feedback.message}
        </FeedbackAlert>
      ) : null}
    </Panel>
  );
}
