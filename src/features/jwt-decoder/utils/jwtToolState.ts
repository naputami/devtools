import type { JwtDecodeResult } from "../types/jwt";
import { decodeJwt } from "./jwt";

export type FeedbackVariant = "success" | "warning" | "error" | "neutral";

export interface FeedbackState {
  message: string;
  variant: FeedbackVariant;
}

export interface JwtToolState {
  input: string;
  headerOutput: string;
  payloadOutput: string;
  feedback: FeedbackState | null;
}

export const JWT_DECODE_SUCCESS_MESSAGE =
  "JWT decoded. Header and payload are ready to inspect.";
export const COPY_HEADER_EMPTY_MESSAGE =
  "Decode a JWT before copying the header.";
export const COPY_PAYLOAD_EMPTY_MESSAGE =
  "Decode a JWT before copying the payload.";
export const COPY_HEADER_SUCCESS_MESSAGE = "Decoded header copied to clipboard.";
export const COPY_PAYLOAD_SUCCESS_MESSAGE =
  "Decoded payload copied to clipboard.";
export const COPY_FAILURE_MESSAGE =
  "Unable to copy decoded output. Select and copy it manually.";

export function createInitialJwtToolState(input = ""): JwtToolState {
  return {
    input,
    headerOutput: "",
    payloadOutput: "",
    feedback: null,
  };
}

export function hasHeaderOutput(state: JwtToolState): boolean {
  return state.headerOutput.length > 0;
}

export function hasPayloadOutput(state: JwtToolState): boolean {
  return state.payloadOutput.length > 0;
}

export function updateJwtToolInput(
  state: JwtToolState,
  input: string,
): JwtToolState {
  return {
    ...state,
    input,
    headerOutput: "",
    payloadOutput: "",
    feedback: null,
  };
}

function getDecodeFeedback(result: JwtDecodeResult): FeedbackState {
  if (result.status === "success") {
    return {
      message: JWT_DECODE_SUCCESS_MESSAGE,
      variant: "success",
    };
  }

  return {
    message: result.error.message,
    variant: result.error.kind === "empty-input" ? "neutral" : "error",
  };
}

export function decodeJwtToolInput(state: JwtToolState): JwtToolState {
  const result = decodeJwt(state.input);

  if (result.status === "success") {
    return {
      ...state,
      headerOutput: result.header.formatted,
      payloadOutput: result.payload.formatted,
      feedback: getDecodeFeedback(result),
    };
  }

  return {
    ...state,
    headerOutput: "",
    payloadOutput: "",
    feedback: getDecodeFeedback(result),
  };
}

export function showCopyHeaderWithoutOutputFeedback(
  state: JwtToolState,
): JwtToolState {
  return {
    ...state,
    feedback: {
      message: COPY_HEADER_EMPTY_MESSAGE,
      variant: "neutral",
    },
  };
}

export function showCopyPayloadWithoutOutputFeedback(
  state: JwtToolState,
): JwtToolState {
  return {
    ...state,
    feedback: {
      message: COPY_PAYLOAD_EMPTY_MESSAGE,
      variant: "neutral",
    },
  };
}

export function showCopyHeaderSuccessFeedback(
  state: JwtToolState,
): JwtToolState {
  return {
    ...state,
    feedback: {
      message: COPY_HEADER_SUCCESS_MESSAGE,
      variant: "success",
    },
  };
}

export function showCopyPayloadSuccessFeedback(
  state: JwtToolState,
): JwtToolState {
  return {
    ...state,
    feedback: {
      message: COPY_PAYLOAD_SUCCESS_MESSAGE,
      variant: "success",
    },
  };
}

export function showCopyFailureFeedback(state: JwtToolState): JwtToolState {
  return {
    ...state,
    feedback: {
      message: COPY_FAILURE_MESSAGE,
      variant: "warning",
    },
  };
}

export function clearJwtToolState(): JwtToolState {
  return createInitialJwtToolState();
}
