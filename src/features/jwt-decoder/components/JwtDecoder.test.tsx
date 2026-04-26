import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { JwtDecoder } from "./JwtDecoder";

describe("JwtDecoder", () => {
  it("always renders the signature verification warning", () => {
    const markup = renderToStaticMarkup(<JwtDecoder />);

    expect(markup).toContain("This tool does not verify signatures");
  });

  it("renders the phase 3 input, output, and action surfaces", () => {
    const markup = renderToStaticMarkup(<JwtDecoder />);
    const copyHeaderButtonMarkup = markup.match(
      /<button[^>]*>Copy Header<\/button>/,
    )?.[0];
    const copyPayloadButtonMarkup = markup.match(
      /<button[^>]*>Copy Payload<\/button>/,
    )?.[0];

    expect(markup).toContain("aria-label=\"JWT input\"");
    expect(markup).toContain("Decoded header");
    expect(markup).toContain("Decoded payload");
    expect(markup).toContain("Copy Header");
    expect(markup).toContain("Copy Payload");
    expect(markup).toContain("Clear");
    expect(markup).toContain("processed locally in this browser");
    expect(copyHeaderButtonMarkup).toBeDefined();
    expect(copyHeaderButtonMarkup).toMatch(/\sdisabled(?:=|\s|>)/);
    expect(copyPayloadButtonMarkup).toBeDefined();
    expect(copyPayloadButtonMarkup).toMatch(/\sdisabled(?:=|\s|>)/);
  });
});
