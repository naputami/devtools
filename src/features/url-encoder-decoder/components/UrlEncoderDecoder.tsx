import { useState } from "react";

import { Button, CodePanel, FeedbackAlert, Panel } from "../../../components/ui";
import type { UrlTransformMode } from "../types/url";
import {
  clearUrlToolState,
  createInitialUrlToolState,
  hasUrlOutput,
  runUrlTransform,
  setCopyFeedback,
  updateUrlToolInput,
} from "../utils/urlToolState";

export function UrlEncoderDecoder() {
  const [toolState, setToolState] = useState(() => createInitialUrlToolState());

  const outputIsReady = hasUrlOutput(toolState);

  function handleInputChange(value: string) {
    setToolState((currentState) => updateUrlToolInput(currentState, value));
  }

  function handleTransform(mode: UrlTransformMode) {
    setToolState((currentState) => runUrlTransform(currentState, mode));
  }

  async function handleCopyOutput() {
    if (!outputIsReady) {
      setToolState((currentState) => setCopyFeedback(currentState, "empty-output"));
      return;
    }

    const outputToCopy = toolState.operation.output;

    try {
      await navigator.clipboard.writeText(outputToCopy);
      setToolState((currentState) => setCopyFeedback(currentState, "success"));
    } catch {
      setToolState((currentState) => setCopyFeedback(currentState, "failure"));
    }
  }

  function handleClear() {
    setToolState(clearUrlToolState());
  }

  return (
    <Panel className="flex flex-col gap-4 border-app-accent" padding="lg">
      <div className="flex flex-col gap-4">
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-app-text-muted">
            URL encoder + decoder
          </p>
          <h1 className="mt-2 text-3xl font-bold leading-tight text-app-heading">
            Encode and decode URL components locally
          </h1>
          <div className="mt-2 flex items-center gap-2 font-mono text-xs font-semibold text-app-accent-soft">
            <span className="h-2 w-2 rounded-full bg-app-accent" />
            Runs locally in this browser
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-end">
          <Button onClick={() => handleTransform("encode")}>Encode</Button>
          <Button onClick={() => handleTransform("decode")} variant="secondary">
            Decode
          </Button>
          <Button onClick={handleCopyOutput} variant="ghost">
            Copy Output
          </Button>
          <Button onClick={handleClear} variant="ghost">
            Clear
          </Button>
        </div>
      </div>

      <FeedbackAlert variant="neutral">
        Input is processed locally in this browser and never sent to a server.
      </FeedbackAlert>

      <div className="grid gap-4 xl:grid-cols-2">
        <CodePanel label="URL component input" meta="raw text input">
          <textarea
            aria-label="URL encoder decoder input"
            className="min-h-72 w-full resize-y border-0 bg-transparent font-mono text-sm leading-relaxed text-app-code-text outline-none placeholder:text-app-text-muted"
            onChange={(event) => handleInputChange(event.target.value)}
            placeholder="Enter plain text to encode or percent-encoded text to decode"
            spellCheck={false}
            value={toolState.input}
          />
        </CodePanel>

        <CodePanel
          actions={
            outputIsReady ? (
              <span className="font-mono text-xs font-semibold text-app-accent-soft">
                {toolState.operation.mode}
              </span>
            ) : null
          }
          label="Output"
          meta={outputIsReady ? undefined : "output appears here"}
        >
          <pre className="min-h-72 whitespace-pre-wrap wrap-break-word font-mono text-sm leading-relaxed">
            {outputIsReady ? toolState.operation.output : "No output yet."}
          </pre>
        </CodePanel>
      </div>

      {toolState.operation.feedback ? (
        <FeedbackAlert variant={toolState.operation.feedback.variant}>
          {toolState.operation.feedback.message}
        </FeedbackAlert>
      ) : null}
    </Panel>
  );
}
