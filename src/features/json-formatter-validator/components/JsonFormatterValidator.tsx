import { useState } from "react";

import {
  Badge,
  Button,
  CodePanel,
  FeedbackAlert,
  Panel,
  ToolNavItem,
} from "../../../components/ui";
import type {
  JsonEmptyResult,
  JsonInvalidResult,
} from "../types/json";
import { formatJson, validateJson } from "../utils/json";

type FeedbackVariant = "success" | "warning" | "error" | "neutral";
type ActionFeedbackResult = JsonEmptyResult | JsonInvalidResult;

interface FeedbackState {
  message: string;
  variant: FeedbackVariant;
}

const EXAMPLE_JSON =
  '{"user":{"name":"Ava Dev","roles":["admin","reviewer"]},"active":true,"lastSeen":null}';
const FORMAT_SUCCESS_MESSAGE = "Valid JSON. Copy Output is available.";
const COPY_EMPTY_MESSAGE = "Format valid JSON before copying output.";
const COPY_SUCCESS_MESSAGE = "Formatted output copied to clipboard.";
const COPY_FAILURE_MESSAGE =
  "Unable to copy output. Select and copy the formatted JSON manually.";

const toolItems = [
  "JSON formatter",
  "JWT decoder",
  "Base64 encode/decode",
  "URL encode/decode",
];

function getResultFeedback(result: ActionFeedbackResult): FeedbackState {
  return {
    message: result.message,
    variant: result.status === "invalid" ? "error" : "neutral",
  };
}

export function JsonFormatterValidator() {
  const [input, setInput] = useState(EXAMPLE_JSON);
  const [formattedOutput, setFormattedOutput] = useState("");
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const hasFormattedOutput = formattedOutput.length > 0;

  function handleInputChange(value: string) {
    setInput(value);
    setFormattedOutput("");
    setFeedback(null);
  }

  function handleFormat() {
    const result = formatJson(input);

    if (result.status === "valid") {
      setFormattedOutput(result.formatted);
      setFeedback({
        message: FORMAT_SUCCESS_MESSAGE,
        variant: "success",
      });
      return;
    }

    setFormattedOutput("");
    setFeedback(getResultFeedback(result));
  }

  function handleValidate() {
    const result = validateJson(input);

    setFeedback(
      result.status === "valid"
        ? { message: result.message, variant: "success" }
        : getResultFeedback(result),
    );
  }

  async function handleCopyOutput() {
    if (!hasFormattedOutput) {
      setFeedback({
        message: COPY_EMPTY_MESSAGE,
        variant: "neutral",
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(formattedOutput);
      setFeedback({
        message: COPY_SUCCESS_MESSAGE,
        variant: "success",
      });
    } catch {
      setFeedback({
        message: COPY_FAILURE_MESSAGE,
        variant: "warning",
      });
    }
  }

  function handleClear() {
    setInput("");
    setFormattedOutput("");
    setFeedback(null);
  }

  return (
    <main className="min-h-screen bg-(--color-app-surface) px-4 py-6 text-left text-(--color-app-text) sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1264px] flex-col gap-5">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Badge variant="success">Dev Utility Hub</Badge>
            <p className="text-base font-medium text-(--color-app-text-soft)">
              Local formatter and validator workbench
            </p>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[292px_minmax(0,1fr)]">
          <Panel className="flex flex-col gap-3" padding="lg">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-app-text-muted">
              Workspace
            </p>
            <div>
              <h2 className="text-[22px] font-semibold leading-tight text-app-heading">
                Developer tools
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-(--color-app-text-soft)">
                Paste text, run a local transform, and copy the result without leaving
                the browser.
              </p>
            </div>
            <nav className="flex flex-col gap-3" aria-label="Developer tools">
              {toolItems.map((toolItem) => (
                <ToolNavItem
                  description={toolItem === "JSON formatter" ? "Active tool" : undefined}
                  key={toolItem}
                  label={toolItem}
                  selected={toolItem === "JSON formatter"}
                  disabled={toolItem !== "JSON formatter"}
                />
              ))}
            </nav>
          </Panel>

          <Panel className="flex flex-col gap-4 border-app-accent" padding="lg">
            <div className="flex flex-col gap-4">
              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-app-text-muted">
                  JSON formatter + validator
                </p>
                <h1 className="mt-2 text-3xl font-bold leading-tight text-app-heading">
                  Format, validate, and copy JSON safely
                </h1>
                <div className="mt-2 flex items-center gap-2 font-mono text-xs font-semibold text-app-accent-soft">
                  <span className="h-2 w-2 rounded-full bg-app-accent" />
                  Runs locally in this browser
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-end">
                <Button onClick={handleFormat}>Format</Button>
                <Button onClick={handleValidate} variant="secondary">
                  Validate
                </Button>
                <Button onClick={handleCopyOutput} variant="ghost">
                  Copy Output
                </Button>
                <Button onClick={handleClear} variant="ghost">
                  Clear
                </Button>
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-2">
              <CodePanel
                label="JSON input"
                meta="plain text input"
              >
                <textarea
                  aria-label="JSON input"
                  className="min-h-72 w-full resize-y border-0 bg-transparent font-mono text-sm leading-relaxed text-app-code-text outline-none placeholder:text-app-text-muted"
                  onChange={(event) => handleInputChange(event.target.value)}
                  placeholder="Paste JSON here"
                  spellCheck={false}
                  value={input}
                />
              </CodePanel>

              <CodePanel
                actions={
                  hasFormattedOutput ? (
                    <span className="font-mono text-xs font-semibold text-app-accent-soft">
                      valid JSON
                    </span>
                  ) : null
                }
                label="Formatted output"
                meta={hasFormattedOutput ? undefined : "format output appears here"}
              >
                <pre className="min-h-72 whitespace-pre-wrap wrap-break-word font-mono text-sm leading-relaxed">
                  {hasFormattedOutput ? formattedOutput : "No formatted output yet."}
                </pre>
              </CodePanel>
            </div>

            {feedback ? (
              <div className="grid gap-3">
                <FeedbackAlert variant={feedback.variant}>{feedback.message}</FeedbackAlert>
              </div>
            ) : null}
          </Panel>
        </div>
      </div>
    </main>
  );
}
