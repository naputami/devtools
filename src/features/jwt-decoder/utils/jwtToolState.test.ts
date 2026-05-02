import { describe, expect, it } from "vitest";

import {
  EMPTY_JWT_INPUT_MESSAGE,
  JWT_HEADER_ERROR_MESSAGE,
} from "../types/jwt";
import {
  COPY_FAILURE_MESSAGE,
  COPY_HEADER_EMPTY_MESSAGE,
  COPY_HEADER_SUCCESS_MESSAGE,
  COPY_PAYLOAD_EMPTY_MESSAGE,
  COPY_PAYLOAD_SUCCESS_MESSAGE,
  JWT_DECODE_SUCCESS_MESSAGE,
  clearJwtToolState,
  createInitialJwtToolState,
  decodeJwtToolInput,
  showCopyFailureFeedback,
  showCopyHeaderSuccessFeedback,
  showCopyHeaderWithoutOutputFeedback,
  showCopyPayloadSuccessFeedback,
  showCopyPayloadWithoutOutputFeedback,
  updateJwtToolInput,
} from "./jwtToolState";

const VALID_HEADER = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9";
const VALID_PAYLOAD =
  "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFkYSBEZXYiLCJhZG1pbiI6dHJ1ZX0";
const VALID_TOKEN = `${VALID_HEADER}.${VALID_PAYLOAD}.signature`;

describe("jwt tool state actions", () => {
  it("decodes header and payload without mutating the original input", () => {
    const input = `  ${VALID_TOKEN}\n`;
    const result = decodeJwtToolInput(createInitialJwtToolState(input));

    expect(result.input).toBe(input);
    expect(result.headerOutput).toBe('{\n  "alg": "HS256",\n  "typ": "JWT"\n}');
    expect(result.payloadOutput).toContain('"name": "Ada Dev"');
    expect(result.feedback).toEqual({
      message: JWT_DECODE_SUCCESS_MESSAGE,
      variant: "success",
    });
  });

  it("shows empty input guidance without stale decoded output", () => {
    const decodedState = decodeJwtToolInput(createInitialJwtToolState(VALID_TOKEN));
    const emptyState = updateJwtToolInput(decodedState, "   ");
    const result = decodeJwtToolInput(emptyState);

    expect(result.headerOutput).toBe("");
    expect(result.payloadOutput).toBe("");
    expect(result.feedback).toEqual({
      message: EMPTY_JWT_INPUT_MESSAGE,
      variant: "neutral",
    });
  });

  it("maps decode failures to explicit error feedback", () => {
    const result = decodeJwtToolInput(
      createInitialJwtToolState(`bad!.${VALID_PAYLOAD}.signature`),
    );

    expect(result.headerOutput).toBe("");
    expect(result.payloadOutput).toBe("");
    expect(result.feedback).toEqual({
      message: JWT_HEADER_ERROR_MESSAGE,
      variant: "error",
    });
  });

  it("shows guidance when copying header before decoded output exists", () => {
    const state = createInitialJwtToolState(VALID_TOKEN);
    const result = showCopyHeaderWithoutOutputFeedback(state);

    expect(result.input).toBe(VALID_TOKEN);
    expect(result.headerOutput).toBe("");
    expect(result.feedback).toEqual({
      message: COPY_HEADER_EMPTY_MESSAGE,
      variant: "neutral",
    });
  });

  it("shows guidance when copying payload before decoded output exists", () => {
    const state = createInitialJwtToolState(VALID_TOKEN);
    const result = showCopyPayloadWithoutOutputFeedback(state);

    expect(result.input).toBe(VALID_TOKEN);
    expect(result.payloadOutput).toBe("");
    expect(result.feedback).toEqual({
      message: COPY_PAYLOAD_EMPTY_MESSAGE,
      variant: "neutral",
    });
  });

  it("shows success feedback after copying decoded header", () => {
    const decodedState = decodeJwtToolInput(createInitialJwtToolState(VALID_TOKEN));
    const result = showCopyHeaderSuccessFeedback(decodedState);

    expect(result.headerOutput).toBe(decodedState.headerOutput);
    expect(result.payloadOutput).toBe(decodedState.payloadOutput);
    expect(result.feedback).toEqual({
      message: COPY_HEADER_SUCCESS_MESSAGE,
      variant: "success",
    });
  });

  it("shows success feedback after copying decoded payload", () => {
    const decodedState = decodeJwtToolInput(createInitialJwtToolState(VALID_TOKEN));
    const result = showCopyPayloadSuccessFeedback(decodedState);

    expect(result.headerOutput).toBe(decodedState.headerOutput);
    expect(result.payloadOutput).toBe(decodedState.payloadOutput);
    expect(result.feedback).toEqual({
      message: COPY_PAYLOAD_SUCCESS_MESSAGE,
      variant: "success",
    });
  });

  it("shows warning feedback when copy action fails", () => {
    const decodedState = decodeJwtToolInput(createInitialJwtToolState(VALID_TOKEN));
    const result = showCopyFailureFeedback(decodedState);

    expect(result.headerOutput).toBe(decodedState.headerOutput);
    expect(result.payloadOutput).toBe(decodedState.payloadOutput);
    expect(result.feedback).toEqual({
      message: COPY_FAILURE_MESSAGE,
      variant: "warning",
    });
  });

  it("resets input, output, and transient feedback when cleared", () => {
    const decodedState = decodeJwtToolInput(createInitialJwtToolState(VALID_TOKEN));

    expect(clearJwtToolState()).toEqual({
      input: "",
      headerOutput: "",
      payloadOutput: "",
      feedback: null,
    });
    expect(decodedState.headerOutput.length).toBeGreaterThan(0);
  });
});
