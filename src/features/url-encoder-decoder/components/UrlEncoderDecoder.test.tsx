import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { UrlEncoderDecoder } from "./UrlEncoderDecoder";

describe("UrlEncoderDecoder", () => {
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

  it("clears stale output when decode fails after a successful encode", async () => {
    const user = userEvent.setup();

    render(<UrlEncoderDecoder />);

    const input = screen.getByLabelText("URL encoder decoder input");

    await user.type(input, "hello world");
    await user.click(screen.getByRole("button", { name: "Encode" }));
    expect(screen.getByText("hello%20world")).toBeInTheDocument();

    await user.clear(input);
    await user.type(input, "%GG");
    await user.click(screen.getByRole("button", { name: "Decode" }));

    expect(screen.queryByText("hello%20world")).not.toBeInTheDocument();
    expect(screen.getByText("No output yet.")).toBeInTheDocument();
    expect(
      screen.getByText("Enter valid percent-encoded text (for example '%20' for a space)."),
    ).toBeInTheDocument();
  });

  it("shows guidance when copy is used without output", async () => {
    const user = userEvent.setup();

    render(<UrlEncoderDecoder />);

    await user.click(screen.getByRole("button", { name: "Copy Output" }));

    expect(
      screen.getByText("Encode or decode content before copying output."),
    ).toBeInTheDocument();
    expect(writeText).not.toHaveBeenCalled();
  });

  it("copies output and shows success feedback when output exists", async () => {
    const user = userEvent.setup();

    render(<UrlEncoderDecoder />);

    await user.type(screen.getByLabelText("URL encoder decoder input"), "hello world");
    await user.click(screen.getByRole("button", { name: "Encode" }));
    expect(screen.getByText("hello%20world")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Copy Output" }));

    expect(screen.getByText("Output copied to clipboard.")).toBeInTheDocument();
  });

  it("clear resets input, output, and transient feedback", async () => {
    const user = userEvent.setup();

    render(<UrlEncoderDecoder />);

    const input = screen.getByLabelText("URL encoder decoder input") as HTMLTextAreaElement;

    await user.type(input, "hello world");
    await user.click(screen.getByRole("button", { name: "Encode" }));
    expect(screen.getByText("Text encoded for URL components.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Clear" }));

    expect(input.value).toBe("");
    expect(screen.getByText("No output yet.")).toBeInTheDocument();
    expect(
      screen.queryByText("Text encoded for URL components."),
    ).not.toBeInTheDocument();
  });
});
