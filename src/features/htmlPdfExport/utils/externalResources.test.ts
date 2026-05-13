import { describe, expect, it } from "vitest";

import {
  detectExternalResourceWarnings,
  isExternalResourceReference,
} from "./externalResources";

describe("external resource detection", () => {
  it("flags absolute and protocol-relative external resources", () => {
    const warnings = detectExternalResourceWarnings(
      '<img src="https://example.com/a.png"><link href="//cdn.example.com/app.css"><video poster="http://example.com/poster.png"></video>',
    );

    expect(warnings).toEqual([
      expect.objectContaining({
        category: "external-resource-blocked",
        resourceType: "image",
        tagName: "img",
        attributeName: "src",
        value: "https://example.com/a.png",
      }),
      expect.objectContaining({
        category: "external-resource-blocked",
        resourceType: "stylesheet",
        tagName: "link",
        attributeName: "href",
        value: "//cdn.example.com/app.css",
      }),
      expect.objectContaining({
        category: "external-resource-blocked",
        resourceType: "media",
        tagName: "video",
        attributeName: "poster",
        value: "http://example.com/poster.png",
      }),
    ]);
  });

  it("ignores local and inline references", () => {
    const warnings = detectExternalResourceWarnings(
      '<img src="/local.png"><a href="#section">Jump</a><a href="https://example.com">External link</a><img src="data:image/png;base64,abc">',
    );

    expect(warnings).toEqual([]);
  });

  it("classifies external references without throwing on empty values", () => {
    expect(isExternalResourceReference("")).toBe(false);
    expect(isExternalResourceReference("https://example.com")).toBe(true);
  });
});
