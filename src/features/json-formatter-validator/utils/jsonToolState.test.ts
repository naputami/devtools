import { describe, expect, it } from "vitest";

import {
  EMPTY_JSON_INPUT_MESSAGE,
  VALID_JSON_MESSAGE,
} from "../types/json";
import {
  COPY_EMPTY_MESSAGE,
  clearJsonToolState,
  createInitialJsonToolState,
  formatJsonToolInput,
  showCopyWithoutOutputFeedback,
  updateJsonToolInput,
  validateJsonToolInput,
} from "./jsonToolState";

describe("json tool state actions", () => {
  it("sets success feedback without overwriting input when validation succeeds", () => {
    const state = createInitialJsonToolState('{"ok":true}');
    const result = validateJsonToolInput(state);

    expect(result.input).toBe('{"ok":true}');
    expect(result.formattedOutput).toBe("");
    expect(result.feedback).toEqual({
      message: VALID_JSON_MESSAGE,
      variant: "success",
    });
  });

  it("sets error feedback without overwriting input when validation fails", () => {
    const state = createInitialJsonToolState("{ok:true}");
    const result = validateJsonToolInput(state);

    expect(result.input).toBe("{ok:true}");
    expect(result.formattedOutput).toBe("");
    expect(result.feedback?.variant).toBe("error");
    expect(result.feedback?.message.length).toBeGreaterThan(0);
  });

  it("shows guidance when copying before formatted output exists", () => {
    const state = createInitialJsonToolState('{"ok":true}');
    const result = showCopyWithoutOutputFeedback(state);

    expect(result.input).toBe(state.input);
    expect(result.formattedOutput).toBe("");
    expect(result.feedback).toEqual({
      message: COPY_EMPTY_MESSAGE,
      variant: "neutral",
    });
  });

  it("resets input, output, and feedback when cleared", () => {
    const state = formatJsonToolInput(createInitialJsonToolState('{"ok":true}'));
    const editedState = updateJsonToolInput(state, "   ");
    const guidedState = validateJsonToolInput(editedState);

    expect(guidedState.feedback).toEqual({
      message: EMPTY_JSON_INPUT_MESSAGE,
      variant: "neutral",
    });

    expect(clearJsonToolState()).toEqual({
      input: "",
      formattedOutput: "",
      feedback: null,
    });
  });
});
