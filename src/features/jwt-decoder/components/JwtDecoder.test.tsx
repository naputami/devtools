import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { JwtDecoder } from "./JwtDecoder";

describe("JwtDecoder", () => {
  it("always renders the signature verification warning", () => {
    const markup = renderToStaticMarkup(<JwtDecoder />);

    expect(markup).toContain("This tool does not verify signatures");
  });
});
