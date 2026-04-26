import { describe, expect, it } from "vitest";

import {
  EMPTY_JWT_INPUT_MESSAGE,
  JWT_HEADER_ERROR_MESSAGE,
  JWT_PAYLOAD_ERROR_MESSAGE,
  MALFORMED_JWT_MESSAGE,
} from "../types/jwt";
import { decodeBase64Url, decodeJwt, parseJwtSections } from "./jwt";

const VALID_HEADER = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9";
const VALID_PAYLOAD =
  "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFkYSBEZXYiLCJhZG1pbiI6dHJ1ZX0";
const VALID_SIGNATURE = "signature";
const VALID_TOKEN = `${VALID_HEADER}.${VALID_PAYLOAD}.${VALID_SIGNATURE}`;

describe("parseJwtSections", () => {
  it("trims leading and trailing whitespace before validating sections", () => {
    expect(parseJwtSections(`  ${VALID_TOKEN}\n`)).toEqual({
      status: "valid",
      sections: {
        header: VALID_HEADER,
        payload: VALID_PAYLOAD,
        signature: VALID_SIGNATURE,
      },
    });
  });

  it("returns empty guidance for whitespace-only input", () => {
    expect(parseJwtSections(" \n\t ")).toEqual({
      status: "error",
      error: {
        kind: "empty-input",
        message: EMPTY_JWT_INPUT_MESSAGE,
      },
    });
  });

  it("rejects tokens without exactly three sections", () => {
    expect(parseJwtSections("one.two")).toEqual({
      status: "error",
      error: {
        kind: "malformed-token",
        message: MALFORMED_JWT_MESSAGE,
      },
    });

    expect(parseJwtSections("one.two.three.four")).toEqual({
      status: "error",
      error: {
        kind: "malformed-token",
        message: MALFORMED_JWT_MESSAGE,
      },
    });
  });

  it("rejects whitespace inside token sections", () => {
    expect(parseJwtSections(`${VALID_HEADER}.bad payload.${VALID_SIGNATURE}`)).toEqual({
      status: "error",
      error: {
        kind: "malformed-token",
        message: MALFORMED_JWT_MESSAGE,
      },
    });
  });
});

describe("decodeBase64Url", () => {
  it("decodes unpadded base64url text", () => {
    expect(decodeBase64Url("eyJlbW9qaSI6IvCfmIAifQ")).toBe(
      '{"emoji":"😀"}',
    );
  });

  it("throws for empty or invalid base64url input", () => {
    expect(() => decodeBase64Url("")).toThrow();
    expect(() => decodeBase64Url("abc!")).toThrow();
    expect(() => decodeBase64Url("a")).toThrow();
  });
});

describe("decodeJwt", () => {
  it("decodes valid compact JWT header and payload as formatted JSON", () => {
    expect(decodeJwt(VALID_TOKEN)).toEqual({
      status: "success",
      header: {
        value: {
          alg: "HS256",
          typ: "JWT",
        },
        formatted: '{\n  "alg": "HS256",\n  "typ": "JWT"\n}',
      },
      payload: {
        value: {
          sub: "1234567890",
          name: "Ada Dev",
          admin: true,
        },
        formatted:
          '{\n  "sub": "1234567890",\n  "name": "Ada Dev",\n  "admin": true\n}',
      },
    });
  });

  it("decodes valid header and payload when the signature section is empty", () => {
    const result = decodeJwt(`${VALID_HEADER}.${VALID_PAYLOAD}.`);

    expect(result.status).toBe("success");
  });

  it("returns malformed-token errors without decoded output", () => {
    expect(decodeJwt("one.two")).toEqual({
      status: "error",
      error: {
        kind: "malformed-token",
        message: MALFORMED_JWT_MESSAGE,
      },
    });
  });

  it("returns header-specific errors for empty, invalid, or non-JSON headers", () => {
    expect(decodeJwt(`.${VALID_PAYLOAD}.${VALID_SIGNATURE}`)).toEqual({
      status: "error",
      error: {
        kind: "header-error",
        message: JWT_HEADER_ERROR_MESSAGE,
      },
    });

    expect(decodeJwt(`bad!.${VALID_PAYLOAD}.${VALID_SIGNATURE}`)).toEqual({
      status: "error",
      error: {
        kind: "header-error",
        message: JWT_HEADER_ERROR_MESSAGE,
      },
    });

    expect(decodeJwt(`bm90LWpzb24.${VALID_PAYLOAD}.${VALID_SIGNATURE}`)).toEqual({
      status: "error",
      error: {
        kind: "header-error",
        message: JWT_HEADER_ERROR_MESSAGE,
      },
    });
  });

  it("returns payload-specific errors for empty, invalid, or non-JSON payloads", () => {
    expect(decodeJwt(`${VALID_HEADER}..${VALID_SIGNATURE}`)).toEqual({
      status: "error",
      error: {
        kind: "payload-error",
        message: JWT_PAYLOAD_ERROR_MESSAGE,
      },
    });

    expect(decodeJwt(`${VALID_HEADER}.bad!.${VALID_SIGNATURE}`)).toEqual({
      status: "error",
      error: {
        kind: "payload-error",
        message: JWT_PAYLOAD_ERROR_MESSAGE,
      },
    });

    expect(decodeJwt(`${VALID_HEADER}.bm90LWpzb24.${VALID_SIGNATURE}`)).toEqual({
      status: "error",
      error: {
        kind: "payload-error",
        message: JWT_PAYLOAD_ERROR_MESSAGE,
      },
    });
  });
});
