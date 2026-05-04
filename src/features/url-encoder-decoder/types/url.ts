export type UrlTransformMode = "encode" | "decode";

export const EMPTY_URL_INPUT_MESSAGE = "Enter text to encode or decode.";
export const MALFORMED_URL_ENCODING_MESSAGE =
  "Enter valid percent-encoded text (for example '%20' for a space).";

export type UrlTransformErrorKind = "empty-input" | "malformed-encoding";

export interface UrlTransformError {
  kind: UrlTransformErrorKind;
  message:
    | typeof EMPTY_URL_INPUT_MESSAGE
    | typeof MALFORMED_URL_ENCODING_MESSAGE;
}

export interface UrlTransformSuccess {
  status: "success";
  mode: UrlTransformMode;
  output: string;
}

export interface UrlTransformFailure {
  status: "error";
  mode: UrlTransformMode;
  output: "";
  error: UrlTransformError;
}

export type UrlTransformResult = UrlTransformSuccess | UrlTransformFailure;
