import { describe, expect, it } from "vitest";

import {
  BASE64_INTERNAL_WHITESPACE_MESSAGE,
  BASE64_MALFORMED_MESSAGE,
  BASE64_NON_UTF8_MESSAGE,
  BASE64URL_UNSUPPORTED_MESSAGE,
  EMPTY_BASE64_INPUT_MESSAGE,
} from "../types/base64";
import { decodeBase64ToUtf8, encodeUtf8ToBase64 } from "./base64";

describe("encodeUtf8ToBase64", () => {
  it("encodes ASCII text", () => {
    expect(encodeUtf8ToBase64("Hello, world!")).toEqual({
      status: "success",
      mode: "encode",
      output: "SGVsbG8sIHdvcmxkIQ==",
    });
  });

  it("encodes non-ASCII UTF-8 text", () => {
    expect(encodeUtf8ToBase64("\u3053\u3093\u306b\u3061\u306f\ud83c\udf0d")).toEqual({
      status: "success",
      mode: "encode",
      output: "44GT44KT44Gr44Gh44Gv8J+MjQ==",
    });
  });

  it("returns deterministic output for identical input", () => {
    const first = encodeUtf8ToBase64("Deterministic \u2705");
    const second = encodeUtf8ToBase64("Deterministic \u2705");

    expect(first).toEqual(second);
  });

  it("returns empty-input error for whitespace-only input", () => {
    expect(encodeUtf8ToBase64(" \n\t ")).toEqual({
      status: "error",
      mode: "encode",
      output: "",
      error: {
        kind: "empty-input",
        message: EMPTY_BASE64_INPUT_MESSAGE,
      },
    });
  });
});

describe("decodeBase64ToUtf8", () => {
  it("decodes valid standard Base64", () => {
    expect(decodeBase64ToUtf8("SGVsbG8sIHdvcmxkIQ==")).toEqual({
      status: "success",
      mode: "decode",
      output: "Hello, world!",
    });
  });

  it("trims outer whitespace before decoding", () => {
    expect(decodeBase64ToUtf8("\n  SGVsbG8=  \t")).toEqual({
      status: "success",
      mode: "decode",
      output: "Hello",
    });
  });

  it("supports UTF-8 round-trip behavior", () => {
    const source = "Ol\u00e1 \ud83c\udf1f \u0645\u0631\u062d\u0628\u0627";
    const encoded = encodeUtf8ToBase64(source);

    expect(encoded.status).toBe("success");

    if (encoded.status !== "success") {
      throw new Error("Unexpected encode failure in round-trip test.");
    }

    expect(decodeBase64ToUtf8(encoded.output)).toEqual({
      status: "success",
      mode: "decode",
      output: source,
    });
  });

  it("returns empty-input error for empty or whitespace-only input", () => {
    expect(decodeBase64ToUtf8("")).toEqual({
      status: "error",
      mode: "decode",
      output: "",
      error: {
        kind: "empty-input",
        message: EMPTY_BASE64_INPUT_MESSAGE,
      },
    });

    expect(decodeBase64ToUtf8(" \n\t ")).toEqual({
      status: "error",
      mode: "decode",
      output: "",
      error: {
        kind: "empty-input",
        message: EMPTY_BASE64_INPUT_MESSAGE,
      },
    });
  });

  it("rejects internal whitespace and line breaks", () => {
    expect(decodeBase64ToUtf8("U0dW c2JHOD0=")).toEqual({
      status: "error",
      mode: "decode",
      output: "",
      error: {
        kind: "internal-whitespace",
        message: BASE64_INTERNAL_WHITESPACE_MESSAGE,
      },
    });
  });

  it("rejects invalid characters", () => {
    expect(decodeBase64ToUtf8("SGVsbG8!")).toEqual({
      status: "error",
      mode: "decode",
      output: "",
      error: {
        kind: "malformed-base64",
        message: BASE64_MALFORMED_MESSAGE,
      },
    });
  });

  it("rejects invalid padding", () => {
    expect(decodeBase64ToUtf8("YWJj=")).toEqual({
      status: "error",
      mode: "decode",
      output: "",
      error: {
        kind: "malformed-base64",
        message: BASE64_MALFORMED_MESSAGE,
      },
    });
  });

  it("rejects Base64URL characters", () => {
    expect(decodeBase64ToUtf8("SGVsbG8_")).toEqual({
      status: "error",
      mode: "decode",
      output: "",
      error: {
        kind: "unsupported-base64url",
        message: BASE64URL_UNSUPPORTED_MESSAGE,
      },
    });
  });

  it("returns non-utf8 error for decoded bytes that are not valid UTF-8", () => {
    expect(decodeBase64ToUtf8("/w==")).toEqual({
      status: "error",
      mode: "decode",
      output: "",
      error: {
        kind: "non-utf8",
        message: BASE64_NON_UTF8_MESSAGE,
      },
    });
  });
});
