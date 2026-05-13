import type { HtmlPdfInputAnalysis, HtmlPdfWarning } from "../types/htmlPdfExport";

export const LARGE_HTML_INPUT_THRESHOLD = 50_000;

const VOID_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
]);

const TAG_PATTERN = /<\/?([a-z][\w:-]*)\b[^>]*>/gi;

function hasDanglingAngleBracket(inputHtml: string): boolean {
  const lastOpenBracketIndex = inputHtml.lastIndexOf("<");
  const lastCloseBracketIndex = inputHtml.lastIndexOf(">");

  return lastOpenBracketIndex > lastCloseBracketIndex;
}

function isLikelyMalformedHtml(inputHtml: string): boolean {
  if (hasDanglingAngleBracket(inputHtml)) {
    return true;
  }

  const openTags: string[] = [];

  for (const match of inputHtml.matchAll(TAG_PATTERN)) {
    const fullMatch = match[0];
    const tagName = (match[1] ?? "").toLowerCase();

    if (!tagName || fullMatch.startsWith("<!") || fullMatch.startsWith("<?")) {
      continue;
    }

    if (fullMatch.startsWith("</")) {
      const lastOpenTag = openTags.pop();
      if (lastOpenTag !== tagName) {
        return true;
      }
      continue;
    }

    if (VOID_TAGS.has(tagName) || fullMatch.endsWith("/>")) {
      continue;
    }

    openTags.push(tagName);
  }

  return openTags.length > 0;
}

export function analyzeHtmlPdfInput(inputHtml: string): HtmlPdfInputAnalysis {
  const trimmedInput = inputHtml.trim();
  const warnings: HtmlPdfWarning[] = [];
  const isEmpty = trimmedInput.length === 0;
  const isLargeInput = inputHtml.length > LARGE_HTML_INPUT_THRESHOLD;
  const isLikelyMalformed = !isEmpty && isLikelyMalformedHtml(inputHtml);

  if (isLikelyMalformed) {
    warnings.push({
      category: "browser-normalized-html",
      message: "Input may be normalized by the browser before preview and export.",
    });
  }

  if (isLargeInput) {
    warnings.push({
      category: "large-input-manual-preview",
      message: "Large input should use manual preview refresh to keep the UI responsive.",
    });
  }

  return {
    condition: isEmpty ? "empty" : "ready",
    trimmedLength: trimmedInput.length,
    isEmpty,
    isLikelyMalformed,
    isLargeInput,
    recommendedPreviewMode: isLargeInput ? "manual" : "live",
    warnings,
  };
}
