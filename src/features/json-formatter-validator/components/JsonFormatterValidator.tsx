import { useState } from "react";

import {
  Badge,
  Button,
  CodePanel,
  FeedbackAlert,
  Panel,
  ToolNavItem,
} from "../../../components/ui";
import { JwtDecoder } from "../../jwt-decoder/components/JwtDecoder";
import {
  clearJsonToolState,
  createInitialJsonToolState,
  formatJsonToolInput,
  hasFormattedOutput,
  showCopyFailureFeedback,
  showCopySuccessFeedback,
  showCopyWithoutOutputFeedback,
  updateJsonToolInput,
  validateJsonToolInput,
} from "../utils/jsonToolState";

type ToolId = "json-formatter" | "jwt-decoder";

const toolItems: Array<{
  id: ToolId | "base64" | "url";
  label: string;
}> = [
  { id: "json-formatter", label: "JSON formatter" },
  { id: "jwt-decoder", label: "JWT decoder" },
  { id: "base64", label: "Base64 encode/decode" },
  { id: "url", label: "URL encode/decode" },
];

export function JsonFormatterValidator() {
  const [toolState, setToolState] = useState(() => createInitialJsonToolState());
  const [activeTool, setActiveTool] = useState<ToolId>("json-formatter");

  const outputIsReady = hasFormattedOutput(toolState);

  function handleInputChange(value: string) {
    setToolState((currentState) => updateJsonToolInput(currentState, value));
  }

  function handleFormat() {
    setToolState((currentState) => formatJsonToolInput(currentState));
  }

  function handleValidate() {
    setToolState((currentState) => validateJsonToolInput(currentState));
  }

  async function handleCopyOutput() {
    if (!outputIsReady) {
      setToolState((currentState) =>
        showCopyWithoutOutputFeedback(currentState),
      );
      return;
    }

    try {
      await navigator.clipboard.writeText(toolState.formattedOutput);
      setToolState((currentState) => showCopySuccessFeedback(currentState));
    } catch {
      setToolState((currentState) => showCopyFailureFeedback(currentState));
    }
  }

  function handleClear() {
    setToolState(clearJsonToolState());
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
                  description={
                    toolItem.id === activeTool ? "Active tool" : undefined
                  }
                  disabled={toolItem.id === "base64" || toolItem.id === "url"}
                  key={toolItem.id}
                  label={toolItem.label}
                  onClick={() => {
                    if (
                      toolItem.id === "json-formatter" ||
                      toolItem.id === "jwt-decoder"
                    ) {
                      setActiveTool(toolItem.id);
                    }
                  }}
                  selected={toolItem.id === activeTool}
                />
              ))}
            </nav>
          </Panel>

          {activeTool === "jwt-decoder" ? (
            <JwtDecoder />
          ) : (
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
                <CodePanel label="JSON input" meta="plain text input">
                  <textarea
                    aria-label="JSON input"
                    className="min-h-72 w-full resize-y border-0 bg-transparent font-mono text-sm leading-relaxed text-app-code-text outline-none placeholder:text-app-text-muted"
                    onChange={(event) => handleInputChange(event.target.value)}
                    placeholder="Paste JSON here"
                    spellCheck={false}
                    value={toolState.input}
                  />
                </CodePanel>

                <CodePanel
                  actions={
                    outputIsReady ? (
                      <span className="font-mono text-xs font-semibold text-app-accent-soft">
                        valid JSON
                      </span>
                    ) : null
                  }
                  label="Formatted output"
                  meta={outputIsReady ? undefined : "format output appears here"}
                >
                  <pre className="min-h-72 whitespace-pre-wrap wrap-break-word font-mono text-sm leading-relaxed">
                    {outputIsReady
                      ? toolState.formattedOutput
                      : "No formatted output yet."}
                  </pre>
                </CodePanel>
              </div>

              {toolState.feedback ? (
                <div className="grid gap-3">
                  <FeedbackAlert variant={toolState.feedback.variant}>
                    {toolState.feedback.message}
                  </FeedbackAlert>
                </div>
              ) : null}
            </Panel>
          )}
        </div>
      </div>
    </main>
  );
}
