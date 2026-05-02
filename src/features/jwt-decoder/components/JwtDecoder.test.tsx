import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { JwtDecoder } from "./JwtDecoder";

const VALID_HEADER = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9";
const VALID_PAYLOAD =
  "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFkYSBEZXYiLCJhZG1pbiI6dHJ1ZX0";
const VALID_TOKEN = `${VALID_HEADER}.${VALID_PAYLOAD}.signature`;

describe("JwtDecoder", () => {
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

  it("always renders the signature verification warning", () => {
    render(<JwtDecoder />);

    expect(
      screen.getByText("This tool does not verify signatures"),
    ).toBeInTheDocument();
  });

  it("decodes JWT input and renders formatted header and payload", async () => {
    const user = userEvent.setup();

    render(<JwtDecoder />);

    const input = screen.getByLabelText("JWT input");
    await user.type(input, VALID_TOKEN);
    await user.click(screen.getByRole("button", { name: "Decode" }));

    expect(
      screen.getByText(/JWT decoded\. Header and payload are ready to inspect\./),
    ).toBeInTheDocument();
    expect(screen.getByText(/"alg": "HS256"/)).toBeInTheDocument();
    expect(screen.getByText(/"name": "Ada Dev"/)).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Copy Header" })).toBeEnabled(),
    );
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Copy Payload" })).toBeEnabled(),
    );
  });

  it("copies decoded header and payload to clipboard", async () => {
    const user = userEvent.setup();

    render(<JwtDecoder />);

    await user.type(screen.getByLabelText("JWT input"), VALID_TOKEN);
    await user.click(screen.getByRole("button", { name: "Decode" }));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Copy Header" })).toBeEnabled(),
    );
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Copy Payload" })).toBeEnabled(),
    );

    await user.click(screen.getByRole("button", { name: "Copy Header" }));
    expect(
      await screen.findByText("Decoded header copied to clipboard."),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Copy Payload" }));
    expect(
      screen.getByText("Decoded payload copied to clipboard."),
    ).toBeInTheDocument();
  });

  it("clears input and decoded output while keeping warning visible", async () => {
    const user = userEvent.setup();

    render(<JwtDecoder />);

    const input = screen.getByLabelText("JWT input") as HTMLTextAreaElement;
    await user.type(input, VALID_TOKEN);
    await user.click(screen.getByRole("button", { name: "Decode" }));
    await user.click(screen.getByRole("button", { name: "Clear" }));

    expect(input.value).toBe("");
    expect(screen.getByText("No decoded header yet.")).toBeInTheDocument();
    expect(screen.getByText("No decoded payload yet.")).toBeInTheDocument();
    expect(
      screen.getByText("This tool does not verify signatures"),
    ).toBeInTheDocument();
  });
});
