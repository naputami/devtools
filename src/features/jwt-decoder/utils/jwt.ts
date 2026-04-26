import {
  EMPTY_JWT_INPUT_MESSAGE,
  JWT_HEADER_ERROR_MESSAGE,
  JWT_PAYLOAD_ERROR_MESSAGE,
  MALFORMED_JWT_MESSAGE,
  type JwtDecodeResult,
  type JwtDecodedSection,
  type JwtJsonValue,
  type JwtSectionValidationResult,
} from "../types/jwt";

const BASE64URL_PATTERN = /^[A-Za-z0-9_-]+$/;
const BASE64URL_ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const JSON_INDENTATION_SPACES = 2;

export function parseJwtSections(input: string): JwtSectionValidationResult {
  const trimmedInput = input.trim();

  if (trimmedInput.length === 0) {
    return {
      status: "error",
      error: {
        kind: "empty-input",
        message: EMPTY_JWT_INPUT_MESSAGE,
      },
    };
  }

  const sections = trimmedInput.split(".");

  if (sections.length !== 3 || /\s/.test(trimmedInput)) {
    return {
      status: "error",
      error: {
        kind: "malformed-token",
        message: MALFORMED_JWT_MESSAGE,
      },
    };
  }

  return {
    status: "valid",
    sections: {
      header: sections[0],
      payload: sections[1],
      signature: sections[2],
    },
  };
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

export function decodeBase64Url(section: string): string {
  if (
    section.length === 0 ||
    section.length % 4 === 1 ||
    !BASE64URL_PATTERN.test(section)
  ) {
    throw new Error("Invalid base64url input.");
  }

  const bytes: number[] = [];
  let bitBuffer = 0;
  let bitCount = 0;

  for (const character of section) {
    const value = BASE64URL_ALPHABET.indexOf(character);

    if (value === -1) {
      throw new Error("Invalid base64url input.");
    }

    bitBuffer = (bitBuffer << 6) | value;
    bitCount += 6;

    while (bitCount >= 8) {
      bitCount -= 8;
      bytes.push((bitBuffer >> bitCount) & 0xff);
    }
  }

  return decodeUtf8Bytes(bytes);
}

function parseJsonSection(decodedSection: string): JwtJsonValue {
  return JSON.parse(decodedSection) as JwtJsonValue;
}

function formatJwtJson(value: JwtJsonValue): string {
  return JSON.stringify(value, null, JSON_INDENTATION_SPACES);
}

function decodeJsonSection(section: string): JwtDecodedSection {
  const value = parseJsonSection(decodeBase64Url(section));

  return {
    value,
    formatted: formatJwtJson(value),
  };
}

export function decodeJwt(input: string): JwtDecodeResult {
  const sectionResult = parseJwtSections(input);

  if (sectionResult.status !== "valid") {
    return sectionResult;
  }

  let header: JwtDecodedSection;
  let payload: JwtDecodedSection;

  try {
    header = decodeJsonSection(sectionResult.sections.header);
  } catch {
    return {
      status: "error",
      error: {
        kind: "header-error",
        message: JWT_HEADER_ERROR_MESSAGE,
      },
    };
  }

  try {
    payload = decodeJsonSection(sectionResult.sections.payload);
  } catch {
    return {
      status: "error",
      error: {
        kind: "payload-error",
        message: JWT_PAYLOAD_ERROR_MESSAGE,
      },
    };
  }

  return {
    status: "success",
    header,
    payload,
  };
}
