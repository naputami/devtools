export type JsonPrimitive = string | number | boolean | null;

export interface JsonObject {
  [key: string]: JsonValue;
}

export type JsonArray = JsonValue[];

export type JsonValue = JsonPrimitive | JsonObject | JsonArray;

export const EMPTY_JSON_INPUT_MESSAGE = "Enter JSON to format or validate.";
export const VALID_JSON_MESSAGE = "Valid JSON.";

export interface JsonEmptyResult {
  status: "empty";
  message: typeof EMPTY_JSON_INPUT_MESSAGE;
}

export interface JsonInvalidResult {
  status: "invalid";
  message: string;
}

export interface JsonParsedResult {
  status: "valid";
  value: JsonValue;
}

export interface JsonFormattedResult extends JsonParsedResult {
  formatted: string;
}

export interface JsonValidationSuccessResult extends JsonParsedResult {
  message: typeof VALID_JSON_MESSAGE;
}

export type JsonParseResult =
  | JsonEmptyResult
  | JsonInvalidResult
  | JsonParsedResult;

export type JsonFormatResult =
  | JsonEmptyResult
  | JsonInvalidResult
  | JsonFormattedResult;

export type JsonValidationResult =
  | JsonEmptyResult
  | JsonInvalidResult
  | JsonValidationSuccessResult;
