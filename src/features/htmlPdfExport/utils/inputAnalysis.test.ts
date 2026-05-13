import { describe, expect, it } from "vitest";

import { analyzeHtmlPdfInput, LARGE_HTML_INPUT_THRESHOLD } from "./inputAnalysis";

describe("analyzeHtmlPdfInput", () => {
  it("classifies empty input", () => {
    expect(analyzeHtmlPdfInput("   ")).toEqual({
      condition: "empty",
      trimmedLength: 0,
      isEmpty: true,
      isLikelyMalformed: false,
      isLargeInput: false,
      recommendedPreviewMode: "live",
      warnings: [],
    });
  });

  it("classifies valid normal input as live preview ready", () => {
    expect(analyzeHtmlPdfInput("<div><p>Hello</p></div>")).toEqual({
      condition: "ready",
      trimmedLength: 23,
      isEmpty: false,
      isLikelyMalformed: false,
      isLargeInput: false,
      recommendedPreviewMode: "live",
      warnings: [],
    });
  });

  it("warns when input is likely to be browser-normalized", () => {
    const result = analyzeHtmlPdfInput("<div><p>Hello</div>");

    expect(result.isLikelyMalformed).toBe(true);
    expect(result.warnings).toEqual([
      expect.objectContaining({
        category: "browser-normalized-html",
      }),
    ]);
  });

  it("recommends manual preview for large input", () => {
    const result = analyzeHtmlPdfInput("x".repeat(LARGE_HTML_INPUT_THRESHOLD + 1));

    expect(result.isLargeInput).toBe(true);
    expect(result.recommendedPreviewMode).toBe("manual");
    expect(result.warnings).toEqual([
      expect.objectContaining({
        category: "large-input-manual-preview",
      }),
    ]);
  });
});
