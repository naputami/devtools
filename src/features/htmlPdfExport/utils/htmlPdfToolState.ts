import type { HtmlPdfToolState } from "../types/htmlPdfExport";

export function createInitialHtmlPdfToolState(): HtmlPdfToolState {
  return {
    inputHtml: "",
    exportOptions: {
      pageSize: "a4",
      orientation: "portrait",
      marginPreset: "medium",
    },
    feedback: null,
    preview: {
      mode: "live",
      status: "empty",
      sanitizedHtml: "",
    },
    warnings: [],
  };
}
