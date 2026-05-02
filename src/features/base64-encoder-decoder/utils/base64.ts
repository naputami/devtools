import {
  BASE64_INTERNAL_WHITESPACE_MESSAGE,
  BASE64_MALFORMED_MESSAGE,
  BASE64_NON_UTF8_MESSAGE,
  BASE64URL_UNSUPPORTED_MESSAGE,
  EMPTY_BASE64_INPUT_MESSAGE,
  type Base64TransformFailure,
  type Base64TransformMode,
  type Base64TransformResult,
  type Base64TransformSuccess,
} from "../types/base64";

const BASE64_ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const BASE64URL_CHARACTERS_PATTERN = /[-_]/;
const BASE64_STANDARD_PATTERN = /^[A-Za-z0-9+/=]+$/;
const BASE64_PADDING_PATTERN =
  /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
const INTERNAL_WHITESPACE_PATTERN = /\s/;

function createSuccess(
  mode: Base64TransformMode,
  output: string,
): Base64TransformSuccess {
  return {
    status: "success",
    mode,
    output,
  };
}

function createFailure(
  mode: Base64TransformMode,
  error: Base64TransformFailure["error"],
): Base64TransformFailure {
  return {
    status: "error",
    mode,
    output: "",
    error,
  };
}

function encodeUtf8ToBytes(input: string): number[] {
  const bytes: number[] = [];

  for (const character of input) {
    const codePoint = character.codePointAt(0);

    if (codePoint === undefined) {
      continue;
    }

    if (codePoint <= 0x7f) {
      bytes.push(codePoint);
      continue;
    }

    if (codePoint <= 0x7ff) {
      bytes.push(0xc0 | (codePoint >> 6), 0x80 | (codePoint & 0x3f));
      continue;
    }

    if (codePoint <= 0xffff) {
      bytes.push(0xe0 | (codePoint >> 12), 0x80 | ((codePoint >> 6) & 0x3f), 0x80 | (codePoint & 0x3f));
      continue;
    }

    bytes.push(0xf0 | (codePoint >> 18), 0x80 | ((codePoint >> 12) & 0x3f), 0x80 | ((codePoint >> 6) & 0x3f), 0x80 | (codePoint & 0x3f));
  }

  return bytes;
}

function decodeUtf8Bytes(bytes: number[]): string {
  let output = "";
  let index = 0;

  while (index < bytes.length) {
    const firstByte = bytes[index];

    if (firstByte <= 0x7f) {
      output += String.fromCodePoint(firstByte);
      index += 1;
      continue;
    }

    if (firstByte >= 0xc2 && firstByte <= 0xdf) {
      const secondByte = bytes[index + 1];

      if (secondByte === undefined || (secondByte & 0xc0) !== 0x80) {
        throw new Error("Invalid UTF-8 bytes.");
      }

      output += String.fromCodePoint(
        ((firstByte & 0x1f) << 6) | (secondByte & 0x3f),
      );
      index += 2;
      continue;
    }

    if (firstByte >= 0xe0 && firstByte <= 0xef) {
      const secondByte = bytes[index + 1];
      const thirdByte = bytes[index + 2];
      const hasValidContinuation =
        secondByte !== undefined &&
        thirdByte !== undefined &&
        (secondByte & 0xc0) === 0x80 &&
        (thirdByte & 0xc0) === 0x80;

      if (!hasValidContinuation) {
        throw new Error("Invalid UTF-8 bytes.");
      }

      if (
        (firstByte === 0xe0 && secondByte < 0xa0) ||
        (firstByte === 0xed && secondByte >= 0xa0)
      ) {
        throw new Error("Invalid UTF-8 bytes.");
      }

      output += String.fromCodePoint(
        ((firstByte & 0x0f) << 12) |
          ((secondByte & 0x3f) << 6) |
          (thirdByte & 0x3f),
      );
      index += 3;
      continue;
    }

    if (firstByte >= 0xf0 && firstByte <= 0xf4) {
      const secondByte = bytes[index + 1];
      const thirdByte = bytes[index + 2];
      const fourthByte = bytes[index + 3];
      const hasValidContinuation =
        secondByte !== undefined &&
        thirdByte !== undefined &&
        fourthByte !== undefined &&
        (secondByte & 0xc0) === 0x80 &&
        (thirdByte & 0xc0) === 0x80 &&
        (fourthByte & 0xc0) === 0x80;

      if (!hasValidContinuation) {
        throw new Error("Invalid UTF-8 bytes.");
      }

      if (
        (firstByte === 0xf0 && secondByte < 0x90) ||
        (firstByte === 0xf4 && secondByte >= 0x90)
      ) {
        throw new Error("Invalid UTF-8 bytes.");
      }

      output += String.fromCodePoint(
        ((firstByte & 0x07) << 18) |
          ((secondByte & 0x3f) << 12) |
          ((thirdByte & 0x3f) << 6) |
          (fourthByte & 0x3f),
      );
      index += 4;
      continue;
    }

    throw new Error("Invalid UTF-8 bytes.");
  }

  return output;
}

function encodeBytesToBase64(bytes: number[]): string {
  let output = "";

  for (let index = 0; index < bytes.length; index += 3) {
    const byteOne = bytes[index];
    const byteTwo = bytes[index + 1];
    const byteThree = bytes[index + 2];

    const combined =
      (byteOne << 16) | ((byteTwo ?? 0) << 8) | (byteThree ?? 0);
    const hasSecondByte = byteTwo !== undefined;
    const hasThirdByte = byteThree !== undefined;

    output += BASE64_ALPHABET[(combined >> 18) & 0x3f];
    output += BASE64_ALPHABET[(combined >> 12) & 0x3f];
    output += hasSecondByte ? BASE64_ALPHABET[(combined >> 6) & 0x3f] : "=";
    output += hasThirdByte ? BASE64_ALPHABET[combined & 0x3f] : "=";
  }

  return output;
}

function decodeBase64ToBytes(input: string): number[] {
  const bytes: number[] = [];

  for (let index = 0; index < input.length; index += 4) {
    const chunk = input.slice(index, index + 4);
    const a = BASE64_ALPHABET.indexOf(chunk[0]);
    const b = BASE64_ALPHABET.indexOf(chunk[1]);
    const c = chunk[2] === "=" ? -1 : BASE64_ALPHABET.indexOf(chunk[2]);
    const d = chunk[3] === "=" ? -1 : BASE64_ALPHABET.indexOf(chunk[3]);

    if (a < 0 || b < 0 || (c < 0 && chunk[2] !== "=") || (d < 0 && chunk[3] !== "=")) {
      throw new Error("Malformed Base64.");
    }

    const combined = (a << 18) | (b << 12) | ((c < 0 ? 0 : c) << 6) | (d < 0 ? 0 : d);
    bytes.push((combined >> 16) & 0xff);

    if (chunk[2] !== "=") {
      bytes.push((combined >> 8) & 0xff);
    }

    if (chunk[3] !== "=") {
      bytes.push(combined & 0xff);
    }
  }

  return bytes;
}

export function encodeUtf8ToBase64(input: string): Base64TransformResult {
  if (input.trim().length === 0) {
    return createFailure("encode", {
      kind: "empty-input",
      message: EMPTY_BASE64_INPUT_MESSAGE,
    });
  }

  return createSuccess("encode", encodeBytesToBase64(encodeUtf8ToBytes(input)));
}

export function decodeBase64ToUtf8(input: string): Base64TransformResult {
  const trimmedInput = input.trim();

  if (trimmedInput.length === 0) {
    return createFailure("decode", {
      kind: "empty-input",
      message: EMPTY_BASE64_INPUT_MESSAGE,
    });
  }

  if (INTERNAL_WHITESPACE_PATTERN.test(trimmedInput)) {
    return createFailure("decode", {
      kind: "internal-whitespace",
      message: BASE64_INTERNAL_WHITESPACE_MESSAGE,
    });
  }

  if (BASE64URL_CHARACTERS_PATTERN.test(trimmedInput)) {
    return createFailure("decode", {
      kind: "unsupported-base64url",
      message: BASE64URL_UNSUPPORTED_MESSAGE,
    });
  }

  if (
    !BASE64_STANDARD_PATTERN.test(trimmedInput) ||
    trimmedInput.length % 4 !== 0 ||
    !BASE64_PADDING_PATTERN.test(trimmedInput)
  ) {
    return createFailure("decode", {
      kind: "malformed-base64",
      message: BASE64_MALFORMED_MESSAGE,
    });
  }

  const decodedBytes = decodeBase64ToBytes(trimmedInput);

  try {
    return createSuccess("decode", decodeUtf8Bytes(decodedBytes));
  } catch {
    return createFailure("decode", {
      kind: "non-utf8",
      message: BASE64_NON_UTF8_MESSAGE,
    });
  }
}
