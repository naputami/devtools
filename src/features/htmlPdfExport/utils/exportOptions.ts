import type {
  HtmlPdfExportOptions,
  HtmlPdfMappedExportOptions,
  HtmlPdfMarginPreset,
  HtmlPdfOrientation,
  HtmlPdfPageSize,
} from "../types/htmlPdfExport";

const DEFAULT_PAGE_SIZE: HtmlPdfPageSize = "a4";
const DEFAULT_ORIENTATION: HtmlPdfOrientation = "portrait";
const DEFAULT_MARGIN_PRESET: HtmlPdfMarginPreset = "medium";

const MARGIN_PRESET_TO_MM: Record<HtmlPdfMarginPreset, number> = {
  small: 10,
  medium: 20,
  large: 30,
};

const PAGE_SIZE_TO_CSS: Record<HtmlPdfPageSize, HtmlPdfMappedExportOptions["cssPageSize"]> = {
  a4: "A4",
  letter: "Letter",
};

function isPageSize(value: unknown): value is HtmlPdfPageSize {
  return value === "a4" || value === "letter";
}

function isOrientation(value: unknown): value is HtmlPdfOrientation {
  return value === "portrait" || value === "landscape";
}

function isMarginPreset(value: unknown): value is HtmlPdfMarginPreset {
  return value === "small" || value === "medium" || value === "large";
}

export function mapHtmlPdfExportOptions(
  options: Partial<HtmlPdfExportOptions> = {},
): HtmlPdfMappedExportOptions {
  const pageSize = isPageSize(options.pageSize) ? options.pageSize : DEFAULT_PAGE_SIZE;
  const orientation = isOrientation(options.orientation)
    ? options.orientation
    : DEFAULT_ORIENTATION;
  const marginPreset = isMarginPreset(options.marginPreset)
    ? options.marginPreset
    : DEFAULT_MARGIN_PRESET;
  const marginMm = MARGIN_PRESET_TO_MM[marginPreset];

  return {
    pageSize,
    orientation,
    marginPreset,
    marginMm,
    cssPageSize: PAGE_SIZE_TO_CSS[pageSize],
    cssMargin: `${marginMm}mm`,
  };
}
