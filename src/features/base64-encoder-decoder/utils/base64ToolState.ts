import type {
  Base64FeedbackMessage,
  Base64OperationResult,
  Base64TransformResult,
  Base64TransformMode,
} from "../types/base64";

function mapTransformFeedback(result: Base64TransformResult): Base64FeedbackMessage {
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
    feedback: mapTransformFeedback(result),
  };
}
