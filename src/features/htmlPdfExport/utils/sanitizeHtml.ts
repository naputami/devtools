import type { HtmlPdfSanitizationResult, HtmlPdfWarning } from "../types/htmlPdfExport";
import { isExternalResourceReference, isResourceAttribute } from "./externalResources";

const REMOVED_CONTENT_TAGS = ["script", "iframe", "object", "embed"] as const;
const UNSAFE_URL_ATTRIBUTES = [
  "href",
  "src",
  "xlink:href",
  "action",
  "formaction",
  "poster",
] as const;

const EVENT_HANDLER_ATTRIBUTE_PATTERN =
  /\s+(on[a-z][\w:-]*)\s*=\s*("([^"]*)"|'([^']*)'|[^\s"'=<>`]+)/gi;
const TAG_PATTERN = /<([a-z][\w:-]*)\b[^>]*>/gi;
const RESOURCE_ATTRIBUTE_PATTERN =
  /\s+(src|href|poster)\s*=\s*("([^"]*)"|'([^']*)'|[^\s"'=<>`]+)/gi;

function createWarning(warning: HtmlPdfWarning): HtmlPdfWarning {
  return warning;
}

function isUnsafeUrlValue(value: string): boolean {
  const normalizedValue = Array.from(value.trim())
    .filter((character) => {
      const characterCode = character.charCodeAt(0);
      return characterCode > 31 && characterCode !== 127 && !/\s/.test(character);
    })
    .join("")
    .toLowerCase();

  return (
    normalizedValue.startsWith("javascript:") ||
    normalizedValue.startsWith("vbscript:") ||
    normalizedValue.startsWith("data:")
  );
}

function getAttributePattern(attributeName: string): RegExp {
  return new RegExp(
    `\\s+(${attributeName.replace(":", "\\:")})\\s*=\\s*("([^"]*)"|'([^']*)'|[^\\s"'=<>` + "`" + `]+)`,
    "gi",
  );
}

function getAttributeValue(match: string): string {
  const equalsIndex = match.indexOf("=");
  if (equalsIndex === -1) {
    return "";
  }

  const rawValue = match.slice(equalsIndex + 1).trim();
  if (
    (rawValue.startsWith('"') && rawValue.endsWith('"')) ||
    (rawValue.startsWith("'") && rawValue.endsWith("'"))
  ) {
    return rawValue.slice(1, -1);
  }

  return rawValue;
}

export function sanitizeHtml(inputHtml: string): HtmlPdfSanitizationResult {
  const warnings: HtmlPdfWarning[] = [];
  let sanitizedHtml = inputHtml;

  for (const tagName of REMOVED_CONTENT_TAGS) {
    const pairedTagPattern = new RegExp(`<${tagName}\\b[^>]*>[\\s\\S]*?<\\/${tagName}>`, "gi");
    const standaloneTagPattern = new RegExp(`<${tagName}\\b[^>]*\\/?>`, "gi");

    sanitizedHtml = sanitizedHtml.replace(pairedTagPattern, () => {
      warnings.push(
        createWarning({
          category: "active-content-removed",
          message: `Removed unsafe <${tagName}> content.`,
          tagName,
        }),
      );
      return "";
    });

    sanitizedHtml = sanitizedHtml.replace(standaloneTagPattern, () => {
      warnings.push(
        createWarning({
          category: "active-content-removed",
          message: `Removed unsafe <${tagName}> content.`,
          tagName,
        }),
      );
      return "";
    });
  }

  sanitizedHtml = sanitizedHtml.replace(
    EVENT_HANDLER_ATTRIBUTE_PATTERN,
    (match: string, attributeName: string) => {
      warnings.push(
        createWarning({
          category: "unsafe-attribute-removed",
          message: `Removed unsafe ${attributeName} event handler.`,
          attributeName: attributeName.toLowerCase(),
          value: getAttributeValue(match),
        }),
      );
      return "";
    },
  );

  for (const attributeName of UNSAFE_URL_ATTRIBUTES) {
    sanitizedHtml = sanitizedHtml.replace(
      getAttributePattern(attributeName),
      (match: string, matchedAttributeName: string) => {
        const value = getAttributeValue(match);
        if (!isUnsafeUrlValue(value)) {
          return match;
        }

        warnings.push(
          createWarning({
            category: "unsafe-url-removed",
            message: `Removed unsafe ${matchedAttributeName} URL.`,
            attributeName: matchedAttributeName.toLowerCase(),
            value,
          }),
        );

        return "";
      },
    );
  }

  sanitizedHtml = sanitizedHtml.replace(TAG_PATTERN, (tagMatch: string, tagName: string) =>
    tagMatch.replace(RESOURCE_ATTRIBUTE_PATTERN, (attributeMatch: string, attributeName: string) => {
      const value = getAttributeValue(attributeMatch);

      if (
        !isResourceAttribute(tagName, attributeName) ||
        !isExternalResourceReference(value)
      ) {
        return attributeMatch;
      }

      warnings.push(
        createWarning({
          category: "external-resource-blocked",
          message: `Removed external ${attributeName} resource reference.`,
          tagName: tagName.toLowerCase(),
          attributeName: attributeName.toLowerCase(),
          value,
        }),
      );

      return "";
    }),
  );

  return {
    sanitizedHtml,
    warnings,
  };
}
