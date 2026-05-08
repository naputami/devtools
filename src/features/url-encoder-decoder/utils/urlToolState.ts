import type {
  UrlTransformMode,
  UrlTransformResult,
} from "../types/url";
import { decodeUrlComponent, encodeUrlComponent } from "./url";

export type UrlFeedbackVariant = "success" | "warning" | "error" | "neutral";

export interface UrlFeedbackMessage {
  variant: UrlFeedbackVariant;
  message: string;
}

export interface UrlOperationResult {
  mode: UrlTransformMode;
  output: string;
  feedback: UrlFeedbackMessage | null;
}

export interface UrlToolState {
  input: string;
  operation: UrlOperationResult;
}

export const COPY_OUTPUT_EMPTY_MESSAGE =
  "Encode or decode content before copying output.";
export const COPY_OUTPUT_SUCCESS_MESSAGE = "Output copied to clipboard.";
export const COPY_OUTPUT_FAILURE_MESSAGE =
  "Unable to copy output. Select and copy it manually.";

type CopyFeedbackKind = "empty-output" | "success" | "failure";

function createTransformFeedback(result: UrlTransformResult): UrlFeedbackMessage {
  if (result.status === "success") {
    return {
      message:
        result.mode === "encode"
          ? "Text encoded for URL components."
          : "URL component text decoded.",
      variant: "success",
    };
  }

  return {
    message: result.error.message,
    variant: result.error.kind === "empty-input" ? "neutral" : "error",
  };
}

function createCopyFeedback(kind: CopyFeedbackKind): UrlFeedbackMessage {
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

export function createInitialUrlOperationResult(
  mode: UrlTransformMode = "encode",
): UrlOperationResult {
  return {
    mode,
    output: "",
    feedback: null,
  };
}

export function createUrlOperationResult(
  result: UrlTransformResult,
): UrlOperationResult {
  return {
    mode: result.mode,
    output: result.output,
    feedback: createTransformFeedback(result),
  };
}

export function createInitialUrlToolState(input = ""): UrlToolState {
  return {
    input,
    operation: createInitialUrlOperationResult(),
  };
}

export function updateUrlToolInput(state: UrlToolState, input: string): UrlToolState {
  return {
    ...state,
    input,
    operation: createInitialUrlOperationResult(state.operation.mode),
  };
}

export function runUrlTransform(
  state: UrlToolState,
  mode: UrlTransformMode,
): UrlToolState {
  const result =
    mode === "encode"
      ? encodeUrlComponent(state.input)
      : decodeUrlComponent(state.input);

  return {
    ...state,
    operation: createUrlOperationResult(result),
  };
}

export function hasUrlOutput(state: UrlToolState): boolean {
  return state.operation.output.length > 0;
}

function withFeedback(
  state: UrlToolState,
  feedback: UrlFeedbackMessage,
): UrlToolState {
  return {
    ...state,
    operation: {
      ...state.operation,
      feedback,
    },
  };
}

export function setCopyFeedback(
  state: UrlToolState,
  kind: CopyFeedbackKind,
): UrlToolState {
  return withFeedback(state, createCopyFeedback(kind));
}

export function clearUrlToolState(): UrlToolState {
  return createInitialUrlToolState();
}
