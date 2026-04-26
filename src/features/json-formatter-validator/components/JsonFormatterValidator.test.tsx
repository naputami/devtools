import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { JsonFormatterValidator } from "./JsonFormatterValidator";

describe("JsonFormatterValidator", () => {
  it("keeps Copy Output actionable so it can report missing output", () => {
    const markup = renderToStaticMarkup(<JsonFormatterValidator />);
    const copyButtonMarkup = markup.match(/<button[^>]*>Copy Output<\/button>/)?.[0];

    expect(copyButtonMarkup).toBeDefined();
    expect(copyButtonMarkup).not.toMatch(/\saria-disabled=/);
    expect(copyButtonMarkup).not.toMatch(/\sdisabled(?:=|\s|>)/);
  });
});
