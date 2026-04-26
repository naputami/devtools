import {
  type JsonEmptyResult,
  type JsonInvalidResult,
} from "../types/json";
import { formatJson, validateJson } from "./json";

export type FeedbackVariant = "success" | "warning" | "error" | "neutral";
type ActionFeedbackResult = JsonEmptyResult | JsonInvalidResult;

export interface FeedbackState {
  message: string;
  variant: FeedbackVariant;
}

export interface JsonToolState {
  input: string;
  formattedOutput: string;
  feedback: FeedbackState | null;
}

export const EXAMPLE_JSON =
  '{"user":{"name":"Ava Dev","roles":["admin","reviewer"]},"active":true,"lastSeen":null}';
export const FORMAT_SUCCESS_MESSAGE = "Valid JSON. Copy Output is available.";
export const COPY_EMPTY_MESSAGE = "Format valid JSON before copying output.";
export const COPY_SUCCESS_MESSAGE = "Formatted output copied to clipboard.";
export const COPY_FAILURE_MESSAGE =
  "Unable to copy output. Select and copy the formatted JSON manually.";

function getResultFeedback(result: ActionFeedbackResult): FeedbackState {
  return {
    message: result.message,
    variant: result.status === "invalid" ? "error" : "neutral",
  };
}

export function createInitialJsonToolState(
  input = EXAMPLE_JSON,
): JsonToolState {
  return {
    input,
    formattedOutput: "",
    feedback: null,
  };
}

export function hasFormattedOutput(state: JsonToolState): boolean {
  return state.formattedOutput.length > 0;
}

export function updateJsonToolInput(
  state: JsonToolState,
  input: string,
): JsonToolState {
  return {
    ...state,
    input,
    formattedOutput: "",
    feedback: null,
  };
}

export function formatJsonToolInput(state: JsonToolState): JsonToolState {
  const result = formatJson(state.input);

  if (result.status === "valid") {
    return {
      ...state,
      formattedOutput: result.formatted,
      feedback: {
        message: FORMAT_SUCCESS_MESSAGE,
        variant: "success",
      },
    };
  }

  return {
    ...state,
    formattedOutput: "",
    feedback: getResultFeedback(result),
  };
}

export function validateJsonToolInput(state: JsonToolState): JsonToolState {
  const result = validateJson(state.input);

  return {
    ...state,
    feedback:
      result.status === "valid"
        ? { message: result.message, variant: "success" }
        : getResultFeedback(result),
  };
}

export function showCopyWithoutOutputFeedback(
  state: JsonToolState,
): JsonToolState {
  return {
    ...state,
    feedback: {
      message: COPY_EMPTY_MESSAGE,
      variant: "neutral",
    },
  };
}

export function showCopySuccessFeedback(state: JsonToolState): JsonToolState {
  return {
    ...state,
    feedback: {
      message: COPY_SUCCESS_MESSAGE,
      variant: "success",
    },
  };
}

export function showCopyFailureFeedback(state: JsonToolState): JsonToolState {
  return {
    ...state,
    feedback: {
      message: COPY_FAILURE_MESSAGE,
      variant: "warning",
    },
  };
}

export function clearJsonToolState(): JsonToolState {
  return createInitialJsonToolState("");
}
