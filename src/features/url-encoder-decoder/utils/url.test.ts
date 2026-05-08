import { describe, expect, it } from "vitest";

import {
  EMPTY_URL_INPUT_MESSAGE,
  MALFORMED_URL_ENCODING_MESSAGE,
} from "../types/url";
import {
  decodeUrlComponent,
  encodeUrlComponent,
  validateUrlTransformInput,
} from "./url";

describe("encodeUrlComponent", () => {
  it("encodes spaces and reserved characters", () => {
    expect(encodeUrlComponent("A value+with%reserved&chars=?#/")).toEqual({
      status: "success",
      mode: "encode",
      output: "A%20value%2Bwith%25reserved%26chars%3D%3F%23%2F",
    });
  });

  it("encodes unicode input", () => {
    expect(encodeUrlComponent("こんにちは 🌍")).toEqual({
      status: "success",
      mode: "encode",
      output: "%E3%81%93%E3%82%93%E3%81%AB%E3%81%A1%E3%81%AF%20%F0%9F%8C%8D",
    });
  });

  it("supports repeated encoding behavior", () => {
    const once = encodeUrlComponent("a b");
    expect(once).toEqual({
      status: "success",
      mode: "encode",
      output: "a%20b",
    });

    const twice = encodeUrlComponent("a%20b");
    expect(twice).toEqual({
      status: "success",
      mode: "encode",
      output: "a%2520b",
    });
  });
});

describe("decodeUrlComponent", () => {
  it("decodes valid percent-encoded content", () => {
    expect(decodeUrlComponent("A%20value%2Bwith%25reserved")).toEqual({
      status: "success",
      mode: "decode",
      output: "A value+with%reserved",
    });
  });

  it("preserves literal plus signs", () => {
    expect(decodeUrlComponent("a+b")).toEqual({
      status: "success",
      mode: "decode",
      output: "a+b",
    });
  });

  it("returns malformed error for percent-only sequence", () => {
    expect(decodeUrlComponent("%")).toEqual({
      status: "error",
      mode: "decode",
      output: "",
      error: {
        kind: "malformed-encoding",
        message: MALFORMED_URL_ENCODING_MESSAGE,
      },
    });
  });

  it("returns malformed error for incomplete hex pair", () => {
    expect(decodeUrlComponent("%2")).toEqual({
      status: "error",
      mode: "decode",
      output: "",
      error: {
        kind: "malformed-encoding",
        message: MALFORMED_URL_ENCODING_MESSAGE,
      },
    });
  });

  it("returns malformed error for non-hex pair", () => {
    expect(decodeUrlComponent("%GG")).toEqual({
      status: "error",
      mode: "decode",
      output: "",
      error: {
        kind: "malformed-encoding",
        message: MALFORMED_URL_ENCODING_MESSAGE,
      },
    });
  });
});

describe("validateUrlTransformInput", () => {
  it("returns guidance for empty input", () => {
    expect(validateUrlTransformInput("")).toEqual({
      status: "error",
      error: {
        kind: "empty-input",
        message: EMPTY_URL_INPUT_MESSAGE,
      },
    });
  });

  it("returns guidance for whitespace-only input", () => {
    expect(validateUrlTransformInput(" \n\t ")).toEqual({
      status: "error",
      error: {
        kind: "empty-input",
        message: EMPTY_URL_INPUT_MESSAGE,
      },
    });
  });
});
