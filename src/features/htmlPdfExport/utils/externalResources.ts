import type {
  HtmlPdfExternalResourceType,
  HtmlPdfExternalResourceWarning,
} from "../types/htmlPdfExport";

const RESOURCE_ATTRIBUTE_PATTERN =
  /<([a-z][\w:-]*)\b[^>]*?\s(src|href|poster)\s*=\s*("([^"]*)"|'([^']*)'|[^\s"'=<>`]+)/gi;

export function isResourceAttribute(tagName: string, attributeName: string): boolean {
  const normalizedTagName = tagName.toLowerCase();
  const normalizedAttributeName = attributeName.toLowerCase();

  if (normalizedAttributeName === "href") {
    return normalizedTagName === "link";
  }

  if (normalizedAttributeName === "poster") {
    return normalizedTagName === "video";
  }

  return ["img", "script", "iframe", "object", "embed", "audio", "video", "source", "track"].includes(
    normalizedTagName,
  );
}

function getResourceType(tagName: string, attributeName: string): HtmlPdfExternalResourceType {
  const normalizedTagName = tagName.toLowerCase();
  const normalizedAttributeName = attributeName.toLowerCase();

  if (normalizedTagName === "img") {
    return "image";
  }

  if (normalizedTagName === "link" && normalizedAttributeName === "href") {
    return "stylesheet";
  }

  if (normalizedTagName === "script") {
    return "script";
  }

  if (normalizedTagName === "iframe") {
    return "iframe";
  }

  if (normalizedTagName === "object") {
    return "object";
  }

  if (normalizedTagName === "embed") {
    return "embed";
  }

  if (["audio", "video", "source", "track"].includes(normalizedTagName)) {
    return "media";
  }

  return "unknown";
}

function getRawAttributeValue(doubleQuotedValue?: string, singleQuotedValue?: string): string {
  return doubleQuotedValue ?? singleQuotedValue ?? "";
}

export function isExternalResourceReference(value: string): boolean {
  const normalizedValue = value.trim().toLowerCase();

  return (
    normalizedValue.startsWith("http://") ||
    normalizedValue.startsWith("https://") ||
    normalizedValue.startsWith("//")
  );
}

export function detectExternalResourceWarnings(
  inputHtml: string,
): HtmlPdfExternalResourceWarning[] {
  const warnings: HtmlPdfExternalResourceWarning[] = [];

  for (const match of inputHtml.matchAll(RESOURCE_ATTRIBUTE_PATTERN)) {
    const tagName = match[1] ?? "";
    const attributeName = match[2] ?? "";
    const value = getRawAttributeValue(match[4], match[5]) || match[3] || "";

    if (!isResourceAttribute(tagName, attributeName) || !isExternalResourceReference(value)) {
      continue;
    }

    warnings.push({
      category: "external-resource-blocked",
      message: `Blocked external ${getResourceType(tagName, attributeName)} resource.`,
      tagName: tagName.toLowerCase(),
      attributeName: attributeName.toLowerCase(),
      value,
      resourceType: getResourceType(tagName, attributeName),
    });
  }

  return warnings;
}
