export type HtmlPdfPageSize = "a4" | "letter";

export type HtmlPdfOrientation = "portrait" | "landscape";

export type HtmlPdfMarginPreset = "small" | "medium" | "large";

export interface HtmlPdfExportOptions {
  pageSize: HtmlPdfPageSize;
  orientation: HtmlPdfOrientation;
  marginPreset: HtmlPdfMarginPreset;
}

export type HtmlPdfFeedbackStatus = "idle" | "in-progress" | "success" | "warning" | "error";

export interface HtmlPdfFeedbackState {
  status: HtmlPdfFeedbackStatus;
  message: string;
}

export type HtmlPdfPreviewMode = "live" | "manual";

export type HtmlPdfPreviewStatus = "empty" | "pending" | "ready" | "stale" | "error";

export interface HtmlPdfPreviewState {
  mode: HtmlPdfPreviewMode;
  status: HtmlPdfPreviewStatus;
  sanitizedHtml: string;
}

export type HtmlPdfWarningCategory =
  | "active-content-removed"
  | "unsafe-attribute-removed"
  | "unsafe-url-removed"
  | "external-resource-blocked"
  | "browser-normalized-html"
  | "large-input-manual-preview";

export interface HtmlPdfWarning {
  category: HtmlPdfWarningCategory;
  message: string;
}

export interface HtmlPdfToolState {
  inputHtml: string;
  exportOptions: HtmlPdfExportOptions;
  feedback: HtmlPdfFeedbackState | null;
  preview: HtmlPdfPreviewState;
  warnings: HtmlPdfWarning[];
}
