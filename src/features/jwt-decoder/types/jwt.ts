export type JwtJsonPrimitive = string | number | boolean | null;

export interface JwtJsonObject {
  [key: string]: JwtJsonValue;
}

export type JwtJsonArray = JwtJsonValue[];

export type JwtJsonValue = JwtJsonPrimitive | JwtJsonObject | JwtJsonArray;

export const EMPTY_JWT_INPUT_MESSAGE = "Enter a compact JWT to decode.";
export const MALFORMED_JWT_MESSAGE =
  "Enter a compact JWT with exactly three dot-separated sections.";
export const JWT_HEADER_ERROR_MESSAGE =
  "Unable to decode the JWT header as base64url JSON.";
export const JWT_PAYLOAD_ERROR_MESSAGE =
  "Unable to decode the JWT payload as base64url JSON.";

export interface JwtSections {
  header: string;
  payload: string;
  signature: string;
}

export interface JwtEmptyInputError {
  status: "error";
  error: {
    kind: "empty-input";
    message: typeof EMPTY_JWT_INPUT_MESSAGE;
  };
}

export interface JwtMalformedTokenError {
  status: "error";
  error: {
    kind: "malformed-token";
    message: typeof MALFORMED_JWT_MESSAGE;
  };
}

export interface JwtHeaderError {
  status: "error";
  error: {
    kind: "header-error";
    message: typeof JWT_HEADER_ERROR_MESSAGE;
  };
}

export interface JwtPayloadError {
  status: "error";
  error: {
    kind: "payload-error";
    message: typeof JWT_PAYLOAD_ERROR_MESSAGE;
  };
}

export interface JwtDecodedSection {
  value: JwtJsonValue;
  formatted: string;
}

export interface JwtDecodeSuccess {
  status: "success";
  header: JwtDecodedSection;
  payload: JwtDecodedSection;
}

export type JwtSectionValidationResult =
  | { status: "valid"; sections: JwtSections }
  | JwtEmptyInputError
  | JwtMalformedTokenError;

export type JwtDecodeResult =
  | JwtDecodeSuccess
  | JwtEmptyInputError
  | JwtMalformedTokenError
  | JwtHeaderError
  | JwtPayloadError;
