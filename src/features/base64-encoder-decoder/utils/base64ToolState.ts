import type {
  Base64FeedbackMessage,
  Base64OperationResult,
  Base64TransformResult,
  Base64TransformMode,
} from "../types/base64";
import { decodeBase64ToUtf8, encodeUtf8ToBase64 } from "./base64";

export interface Base64ToolState {
  input: string;
  operation: Base64OperationResult;
}

export const COPY_OUTPUT_EMPTY_MESSAGE =
  "Encode or decode content before copying output.";
export const COPY_OUTPUT_SUCCESS_MESSAGE = "Output copied to clipboard.";
export const COPY_OUTPUT_FAILURE_MESSAGE =
  "Unable to copy output. Select and copy it manually.";

type CopyFeedbackKind = "empty-output" | "success" | "failure";

function createTransformFeedback(
  result: Base64TransformResult,
): Base64FeedbackMessage {
  if (result.status === "success") {
    return {
      message:
        result.mode === "encode"
          ? "Text encoded to Base64."
          : "Base64 decoded to UTF-8 text.",
      variant: "success",
    };
  }

  return {
    message: result.error.message,
    variant:
      result.error.kind === "empty-input" ||
      result.error.kind === "internal-whitespace"
        ? "neutral"
        : "error",
  };
}

function createCopyFeedback(kind: CopyFeedbackKind): Base64FeedbackMessage {
  if (kind === "success") {
    return {
      message: COPY_OUTPUT_SUCCESS_MESSAGE,
      variant: "success",
    };
  }

  if (kind === "failure") {
    return {
      message: COPY_OUTPUT_FAILURE_MESSAGE,
      variant: "warning",
    };
  }

  return {
    message: COPY_OUTPUT_EMPTY_MESSAGE,
    variant: "neutral",
  };
}

export function createInitialBase64OperationResult(
  mode: Base64TransformMode = "encode",
): Base64OperationResult {
  return {
    mode,
    output: "",
    feedback: null,
  };
}

export function createBase64OperationResult(
  result: Base64TransformResult,
): Base64OperationResult {
  return {
    mode: result.mode,
    output: result.output,
    feedback: createTransformFeedback(result),
  };
}

export function createInitialBase64ToolState(input = ""): Base64ToolState {
  return {
    input,
    operation: createInitialBase64OperationResult(),
  };
}

export function updateBase64ToolInput(
  state: Base64ToolState,
  input: string,
): Base64ToolState {
  return {
    ...state,
    input,
    operation: createInitialBase64OperationResult(state.operation.mode),
  };
}

export function runBase64Transform(
  state: Base64ToolState,
  mode: Base64TransformMode,
): Base64ToolState {
  const result =
    mode === "encode"
      ? encodeUtf8ToBase64(state.input)
      : decodeBase64ToUtf8(state.input);

  return {
    ...state,
    operation: createBase64OperationResult(result),
  };
}

export function hasBase64Output(state: Base64ToolState): boolean {
  return state.operation.output.length > 0;
}

function withFeedback(
  state: Base64ToolState,
  feedback: Base64FeedbackMessage,
): Base64ToolState {
  return {
    ...state,
    operation: {
      ...state.operation,
      feedback,
    },
  };
}

export function setCopyFeedback(
  state: Base64ToolState,
  kind: CopyFeedbackKind,
): Base64ToolState {
  return withFeedback(state, createCopyFeedback(kind));
}

export function clearBase64ToolState(): Base64ToolState {
  return createInitialBase64ToolState();
}
