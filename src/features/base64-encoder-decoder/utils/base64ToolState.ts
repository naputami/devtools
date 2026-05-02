import type {
  Base64OperationResult,
  Base64TransformMode,
} from "../types/base64";

export function createInitialBase64OperationResult(
  mode: Base64TransformMode = "encode",
): Base64OperationResult {
  return {
    mode,
    output: "",
    feedback: null,
  };
}
