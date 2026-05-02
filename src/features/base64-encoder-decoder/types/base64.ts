export type Base64TransformMode = "encode" | "decode";

export type Base64FeedbackVariant = "success" | "warning" | "error" | "neutral";

export interface Base64FeedbackMessage {
  variant: Base64FeedbackVariant;
  message: string;
}

export const EMPTY_BASE64_INPUT_MESSAGE = "Enter text to encode or decode.";
export const BASE64_INTERNAL_WHITESPACE_MESSAGE =
  "Remove internal whitespace and line breaks from Base64 input.";
export const BASE64URL_UNSUPPORTED_MESSAGE =
  "Base64URL characters '-' and '_' are unsupported in this mode.";
export const BASE64_MALFORMED_MESSAGE =
  "Enter valid standard Base64 with correct padding.";
export const BASE64_NON_UTF8_MESSAGE =
  "Decoded bytes are not valid UTF-8 text.";

export type Base64TransformErrorKind =
  | "empty-input"
  | "internal-whitespace"
  | "unsupported-base64url"
  | "malformed-base64"
  | "non-utf8";

export interface Base64TransformError {
  kind: Base64TransformErrorKind;
  message:
    | typeof EMPTY_BASE64_INPUT_MESSAGE
    | typeof BASE64_INTERNAL_WHITESPACE_MESSAGE
    | typeof BASE64URL_UNSUPPORTED_MESSAGE
    | typeof BASE64_MALFORMED_MESSAGE
    | typeof BASE64_NON_UTF8_MESSAGE;
}

export interface Base64TransformSuccess {
  status: "success";
  mode: Base64TransformMode;
  output: string;
}

export interface Base64TransformFailure {
  status: "error";
  mode: Base64TransformMode;
  output: "";
  error: Base64TransformError;
}

export type Base64TransformResult =
  | Base64TransformSuccess
  | Base64TransformFailure;

export interface Base64OperationResult {
  mode: Base64TransformMode;
  output: string;
  feedback: Base64FeedbackMessage | null;
}
