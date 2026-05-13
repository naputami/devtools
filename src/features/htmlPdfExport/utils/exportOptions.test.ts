import { describe, expect, it } from "vitest";

import { mapHtmlPdfExportOptions } from "./exportOptions";

describe("mapHtmlPdfExportOptions", () => {
  it("maps selected export options to PDF-friendly values", () => {
    expect(
      mapHtmlPdfExportOptions({
        pageSize: "letter",
        orientation: "landscape",
        marginPreset: "large",
      }),
    ).toEqual({
      pageSize: "letter",
      orientation: "landscape",
      marginPreset: "large",
      marginMm: 30,
      cssPageSize: "Letter",
      cssMargin: "30mm",
    });
  });

  it("uses safe defaults for missing options", () => {
    expect(mapHtmlPdfExportOptions()).toEqual({
      pageSize: "a4",
      orientation: "portrait",
      marginPreset: "medium",
      marginMm: 20,
      cssPageSize: "A4",
      cssMargin: "20mm",
    });
  });

  it("converts each margin preset to the expected millimeter value", () => {
    expect(mapHtmlPdfExportOptions({ marginPreset: "small" }).marginMm).toBe(10);
    expect(mapHtmlPdfExportOptions({ marginPreset: "medium" }).marginMm).toBe(20);
    expect(mapHtmlPdfExportOptions({ marginPreset: "large" }).marginMm).toBe(30);
  });
});
