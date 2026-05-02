import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Base64EncoderDecoder } from "./Base64EncoderDecoder";

describe("Base64EncoderDecoder", () => {
  const writeText = vi.fn<(text: string) => Promise<void>>();

  beforeEach(() => {
    writeText.mockReset();
    writeText.mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("encodes input and renders output with success feedback", async () => {
    const user = userEvent.setup();

    render(<Base64EncoderDecoder />);

    await user.type(screen.getByLabelText("Base64 tool input"), "Hello");
    await user.click(screen.getByRole("button", { name: "Encode" }));

    expect(screen.getByText("SGVsbG8=")).toBeInTheDocument();
    expect(screen.getByText("Text encoded to Base64.")).toBeInTheDocument();
  });

  it("decodes valid Base64 and renders UTF-8 output", async () => {
    const user = userEvent.setup();

    render(<Base64EncoderDecoder />);

    await user.type(screen.getByLabelText("Base64 tool input"), "44GT44KT44Gr44Gh44Gv");
    await user.click(screen.getByRole("button", { name: "Decode" }));

    expect(screen.getByText("\u3053\u3093\u306b\u3061\u306f")).toBeInTheDocument();
    expect(screen.getByText("Base64 decoded to UTF-8 text.")).toBeInTheDocument();
  });

  it("prevents stale output by clearing previous success output on failed decode", async () => {
    const user = userEvent.setup();

    render(<Base64EncoderDecoder />);

    const input = screen.getByLabelText("Base64 tool input");
    await user.type(input, "Hello");
    await user.click(screen.getByRole("button", { name: "Encode" }));
    expect(screen.getByText("SGVsbG8=")).toBeInTheDocument();

    await user.clear(input);
    await user.type(input, "bad!");
    await user.click(screen.getByRole("button", { name: "Decode" }));

    expect(screen.queryByText("SGVsbG8=")).not.toBeInTheDocument();
    expect(screen.getByText("No output yet.")).toBeInTheDocument();
    expect(
      screen.getByText("Enter valid standard Base64 with correct padding."),
    ).toBeInTheDocument();
  });

  it("shows guidance when copying output before any transform result", async () => {
    const user = userEvent.setup();

    render(<Base64EncoderDecoder />);

    await user.click(screen.getByRole("button", { name: "Copy Output" }));

    expect(
      screen.getByText("Encode or decode content before copying output."),
    ).toBeInTheDocument();
    expect(writeText).not.toHaveBeenCalled();
  });

  it("copies output and shows success feedback", async () => {
    const user = userEvent.setup();

    render(<Base64EncoderDecoder />);

    await user.type(screen.getByLabelText("Base64 tool input"), "Hello");
    await user.click(screen.getByRole("button", { name: "Encode" }));
    expect(screen.getByText("SGVsbG8=")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Copy Output" }));

    expect(screen.getByText("Output copied to clipboard.")).toBeInTheDocument();
  });

  it("clears input, output, and transient feedback", async () => {
    const user = userEvent.setup();

    render(<Base64EncoderDecoder />);

    const input = screen.getByLabelText("Base64 tool input") as HTMLTextAreaElement;
    await user.type(input, "Hello");
    await user.click(screen.getByRole("button", { name: "Encode" }));
    expect(screen.getByText("Text encoded to Base64.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Clear" }));

    expect(input.value).toBe("");
    expect(screen.getByText("No output yet.")).toBeInTheDocument();
    expect(screen.queryByText("Text encoded to Base64.")).not.toBeInTheDocument();
  });
});
