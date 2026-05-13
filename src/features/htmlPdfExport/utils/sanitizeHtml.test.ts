import { describe, expect, it } from "vitest";

import { sanitizeHtml } from "./sanitizeHtml";

describe("sanitizeHtml", () => {
  it("preserves safe structural HTML", () => {
    const result = sanitizeHtml("<article><h1>Hello</h1><p>Safe content.</p></article>");

    expect(result.sanitizedHtml).toBe(
      "<article><h1>Hello</h1><p>Safe content.</p></article>",
    );
    expect(result.warnings).toEqual([]);
  });

  it("removes active embedded content", () => {
    const result = sanitizeHtml(
      '<div>before</div><script>alert("x")</script><iframe src="/frame"></iframe><object data="/x"></object><embed src="/x">',
    );

    expect(result.sanitizedHtml).toBe("<div>before</div>");
    expect(result.warnings.map((warning) => warning.tagName)).toEqual([
      "script",
      "iframe",
      "object",
      "embed",
    ]);
  });

  it("removes inline event handler attributes", () => {
    const result = sanitizeHtml('<button onclick="alert(1)" onmouseover=run()>Save</button>');

    expect(result.sanitizedHtml).toBe("<button>Save</button>");
    expect(result.warnings).toEqual([
      expect.objectContaining({
        category: "unsafe-attribute-removed",
        attributeName: "onclick",
      }),
      expect.objectContaining({
        category: "unsafe-attribute-removed",
        attributeName: "onmouseover",
      }),
    ]);
  });

  it("removes unsafe URL schemes from URL-bearing attributes", () => {
    const result = sanitizeHtml(
      '<a href="javascript:alert(1)">Run</a><img src="data:text/html;base64,PHNjcmlwdD4="><a href="/safe">Safe</a>',
    );

    expect(result.sanitizedHtml).toBe('<a>Run</a><img><a href="/safe">Safe</a>');
    expect(result.warnings).toEqual([
      expect.objectContaining({
        category: "unsafe-url-removed",
        attributeName: "href",
      }),
      expect.objectContaining({
        category: "unsafe-url-removed",
        attributeName: "src",
      }),
    ]);
  });

  it("removes external resource references while preserving ordinary links", () => {
    const result = sanitizeHtml(
      '<img src="https://example.com/a.png"><link href="//cdn.example.com/app.css"><a href="https://example.com">Read more</a>',
    );

    expect(result.sanitizedHtml).toBe(
      '<img><link><a href="https://example.com">Read more</a>',
    );
    expect(result.warnings).toEqual([
      expect.objectContaining({
        category: "external-resource-blocked",
        tagName: "img",
        attributeName: "src",
      }),
      expect.objectContaining({
        category: "external-resource-blocked",
        tagName: "link",
        attributeName: "href",
      }),
    ]);
  });
});
