import { describe, expect, it } from "vitest";

import {
  EMPTY_JSON_INPUT_MESSAGE,
  VALID_JSON_MESSAGE,
} from "../types/json";
import { formatJson, parseJsonInput, validateJson } from "./json";

describe("parseJsonInput", () => {
  it("returns empty guidance for whitespace-only input", () => {
    expect(parseJsonInput("   \n\t  ")).toEqual({
      status: "empty",
      message: EMPTY_JSON_INPUT_MESSAGE,
    });
  });

  it("accepts valid primitive root values", () => {
    expect(parseJsonInput('"hello"')).toEqual({
      status: "valid",
      value: "hello",
    });

    expect(parseJsonInput("42")).toEqual({
      status: "valid",
      value: 42,
    });

    expect(parseJsonInput("true")).toEqual({
      status: "valid",
      value: true,
    });

    expect(parseJsonInput("null")).toEqual({
      status: "valid",
      value: null,
    });
  });

  it("accepts valid object and array root values", () => {
    expect(parseJsonInput('{"name":"Ada"}')).toEqual({
      status: "valid",
      value: { name: "Ada" },
    });

    expect(parseJsonInput('[{"id":1},false]')).toEqual({
      status: "valid",
      value: [{ id: 1 }, false],
    });
  });

  it("returns an invalid result for malformed JSON", () => {
    const result = parseJsonInput('{"name": }');

    expect(result.status).toBe("invalid");
    if (result.status === "invalid") {
      expect(result.message.length).toBeGreaterThan(0);
    }
  });
});

describe("formatJson", () => {
  it("formats minified JSON using the standard indentation", () => {
    expect(formatJson('{"name":"Ada","items":[1,true,null]}')).toEqual({
      status: "valid",
      value: {
        name: "Ada",
        items: [1, true, null],
      },
      formatted: '{\n  "name": "Ada",\n  "items": [\n    1,\n    true,\n    null\n  ]\n}',
    });
  });

  it("normalizes already formatted JSON to the tool indentation", () => {
    const result = formatJson('{\n    "name": "Ada"\n}');

    expect(result).toEqual({
      status: "valid",
      value: {
        name: "Ada",
      },
      formatted: '{\n  "name": "Ada"\n}',
    });
  });

  it("returns empty guidance for whitespace-only input", () => {
    expect(formatJson("\n\t  ")).toEqual({
      status: "empty",
      message: EMPTY_JSON_INPUT_MESSAGE,
    });
  });

  it("preserves JSON number lexemes while normalizing whitespace", () => {
    const result = formatJson(
      '{"unsafe":9007199254740993,"negativeZero":-0,"scientific":1e2}',
    );

    expect(result.status).toBe("valid");
    if (result.status === "valid") {
      expect(result.formatted).toBe(
        '{\n  "unsafe": 9007199254740993,\n  "negativeZero": -0,\n  "scientific": 1e2\n}',
      );
    }
  });
});

describe("validateJson", () => {
  it("returns a valid state for parseable JSON", () => {
    expect(validateJson("[1,2,3]")).toEqual({
      status: "valid",
      value: [1, 2, 3],
      message: VALID_JSON_MESSAGE,
    });
  });

  it("preserves empty guidance and invalid states", () => {
    expect(validateJson("")).toEqual({
      status: "empty",
      message: EMPTY_JSON_INPUT_MESSAGE,
    });

    const invalidResult = validateJson("{foo:1}");
    expect(invalidResult.status).toBe("invalid");
  });

  it("rejects non-JSON JavaScript-like syntax", () => {
    expect(validateJson("{\"items\":[1,2,],\"ok\":true}").status).toBe(
      "invalid",
    );
    expect(validateJson("{\"items\": /* comment */ [1,2]}").status).toBe(
      "invalid",
    );
    expect(validateJson("'hello'").status).toBe("invalid");
    expect(validateJson("{foo:1}").status).toBe("invalid");
  });
});
