import {
  EMPTY_JSON_INPUT_MESSAGE,
  VALID_JSON_MESSAGE,
  type JsonFormatResult,
  type JsonParseResult,
  type JsonValidationResult,
  type JsonValue,
} from "../types/json";

const JSON_INDENTATION_SPACES = 2;
const JSON_NUMBER_PATTERN =
  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/;
const JSON_STRING_DELIMITER = '"';

function getJsonErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return "Invalid JSON input.";
}

export function parseJsonInput(input: string): JsonParseResult {
  if (input.trim().length === 0) {
    return {
      status: "empty",
      message: EMPTY_JSON_INPUT_MESSAGE,
    };
  }

  try {
    return {
      status: "valid",
      value: JSON.parse(input) as JsonValue,
    };
  } catch (error) {
    return {
      status: "invalid",
      message: getJsonErrorMessage(error),
    };
  }
}

function getIndentation(depth: number): string {
  return " ".repeat(depth * JSON_INDENTATION_SPACES);
}

function skipWhitespace(input: string, startIndex: number): number {
  let index = startIndex;

  while (index < input.length && /\s/.test(input[index])) {
    index += 1;
  }

  return index;
}

function readJsonString(input: string, startIndex: number): [string, number] {
  let index = startIndex + 1;
  let isEscaped = false;

  while (index < input.length) {
    const character = input[index];

    if (!isEscaped && character === JSON_STRING_DELIMITER) {
      return [input.slice(startIndex, index + 1), index + 1];
    }

    if (!isEscaped && character === "\\") {
      isEscaped = true;
      index += 1;
      continue;
    }

    isEscaped = false;
    index += 1;
  }

  throw new Error("Invalid JSON string.");
}

function readJsonNumber(input: string, startIndex: number): [string, number] {
  const match = input.slice(startIndex).match(JSON_NUMBER_PATTERN);

  if (match === null) {
    throw new Error("Invalid JSON number.");
  }

  return [match[0], startIndex + match[0].length];
}

function readJsonLiteral(
  input: string,
  startIndex: number,
  literal: "true" | "false" | "null",
): [string, number] {
  if (input.startsWith(literal, startIndex)) {
    return [literal, startIndex + literal.length];
  }

  throw new Error("Invalid JSON literal.");
}

function formatJsonValue(input: string, startIndex: number, depth: number): [string, number] {
  const index = skipWhitespace(input, startIndex);
  const character = input[index];

  if (character === "{") {
    return formatJsonObject(input, index, depth);
  }

  if (character === "[") {
    return formatJsonArray(input, index, depth);
  }

  if (character === JSON_STRING_DELIMITER) {
    return readJsonString(input, index);
  }

  if (character === "t") {
    return readJsonLiteral(input, index, "true");
  }

  if (character === "f") {
    return readJsonLiteral(input, index, "false");
  }

  if (character === "n") {
    return readJsonLiteral(input, index, "null");
  }

  return readJsonNumber(input, index);
}

function formatJsonObject(input: string, startIndex: number, depth: number): [string, number] {
  let index = skipWhitespace(input, startIndex + 1);

  if (input[index] === "}") {
    return ["{}", index + 1];
  }

  const entries: string[] = [];

  while (index < input.length) {
    const [key, nextIndexAfterKey] = readJsonString(input, index);
    index = skipWhitespace(input, nextIndexAfterKey);

    if (input[index] !== ":") {
      throw new Error("Invalid JSON object.");
    }

    const [formattedValue, nextIndexAfterValue] = formatJsonValue(
      input,
      index + 1,
      depth + 1,
    );

    entries.push(`${getIndentation(depth + 1)}${key}: ${formattedValue}`);
    index = skipWhitespace(input, nextIndexAfterValue);

    if (input[index] === "}") {
      return [
        `{\n${entries.join(",\n")}\n${getIndentation(depth)}}`,
        index + 1,
      ];
    }

    if (input[index] !== ",") {
      throw new Error("Invalid JSON object.");
    }

    index = skipWhitespace(input, index + 1);
  }

  throw new Error("Invalid JSON object.");
}

function formatJsonArray(input: string, startIndex: number, depth: number): [string, number] {
  let index = skipWhitespace(input, startIndex + 1);

  if (input[index] === "]") {
    return ["[]", index + 1];
  }

  const values: string[] = [];

  while (index < input.length) {
    const [formattedValue, nextIndexAfterValue] = formatJsonValue(
      input,
      index,
      depth + 1,
    );

    values.push(`${getIndentation(depth + 1)}${formattedValue}`);
    index = skipWhitespace(input, nextIndexAfterValue);

    if (input[index] === "]") {
      return [
        `[\n${values.join(",\n")}\n${getIndentation(depth)}]`,
        index + 1,
      ];
    }

    if (input[index] !== ",") {
      throw new Error("Invalid JSON array.");
    }

    index = skipWhitespace(input, index + 1);
  }

  throw new Error("Invalid JSON array.");
}

function formatJsonText(input: string): string {
  const [formatted, nextIndex] = formatJsonValue(input, 0, 0);
  const trailingIndex = skipWhitespace(input, nextIndex);

  if (trailingIndex !== input.length) {
    throw new Error("Invalid JSON input.");
  }

  return formatted;
}

export function formatJson(input: string): JsonFormatResult {
  const parseResult = parseJsonInput(input);

  if (parseResult.status !== "valid") {
    return parseResult;
  }

  return {
    ...parseResult,
    formatted: formatJsonText(input),
  };
}

export function validateJson(input: string): JsonValidationResult {
  const parseResult = parseJsonInput(input);

  if (parseResult.status !== "valid") {
    return parseResult;
  }

  return {
    ...parseResult,
    message: VALID_JSON_MESSAGE,
  };
}
