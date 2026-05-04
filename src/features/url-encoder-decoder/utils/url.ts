import {
  EMPTY_URL_INPUT_MESSAGE,
  MALFORMED_URL_ENCODING_MESSAGE,
  type UrlTransformFailure,
  type UrlTransformMode,
  type UrlTransformResult,
  type UrlTransformSuccess,
} from "../types/url";

interface UrlInputValidationSuccess {
  status: "valid";
}

interface UrlInputValidationFailure {
  status: "error";
  error: UrlTransformFailure["error"];
}

export type UrlInputValidationResult =
  | UrlInputValidationSuccess
  | UrlInputValidationFailure;

function createSuccess(
  mode: UrlTransformMode,
  output: string,
): UrlTransformSuccess {
  return {
    status: "success",
    mode,
    output,
  };
}

function createFailure(
  mode: UrlTransformMode,
  error: UrlTransformFailure["error"],
): UrlTransformFailure {
  return {
    status: "error",
    mode,
    output: "",
    error,
  };
}

export function validateUrlTransformInput(input: string): UrlInputValidationResult {
  if (input.trim().length === 0) {
    return {
      status: "error",
      error: {
        kind: "empty-input",
        message: EMPTY_URL_INPUT_MESSAGE,
      },
    };
  }

  return { status: "valid" };
}

export function encodeUrlComponent(input: string): UrlTransformResult {
  const validationResult = validateUrlTransformInput(input);

  if (validationResult.status === "error") {
    return createFailure("encode", validationResult.error);
  }

  return createSuccess("encode", encodeURIComponent(input));
}

export function decodeUrlComponent(input: string): UrlTransformResult {
  const validationResult = validateUrlTransformInput(input);

  if (validationResult.status === "error") {
    return createFailure("decode", validationResult.error);
  }

  try {
    return createSuccess("decode", decodeURIComponent(input));
  } catch {
    return createFailure("decode", {
      kind: "malformed-encoding",
      message: MALFORMED_URL_ENCODING_MESSAGE,
    });
  }
}
