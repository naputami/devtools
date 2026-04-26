import { useState } from "react";

import { Button, CodePanel, FeedbackAlert, Panel } from "../../../components/ui";
import {
  clearJwtToolState,
  createInitialJwtToolState,
  decodeJwtToolInput,
  hasHeaderOutput,
  hasPayloadOutput,
  showCopyFailureFeedback,
  showCopyHeaderSuccessFeedback,
  showCopyHeaderWithoutOutputFeedback,
  showCopyPayloadSuccessFeedback,
  showCopyPayloadWithoutOutputFeedback,
  updateJwtToolInput,
} from "../utils/jwtToolState";

const jwtDecoderWarning = "This tool does not verify signatures";

export function JwtDecoder() {
  const [toolState, setToolState] = useState(() => createInitialJwtToolState());

  const headerIsReady = hasHeaderOutput(toolState);
  const payloadIsReady = hasPayloadOutput(toolState);

  function handleInputChange(value: string) {
    setToolState((currentState) => updateJwtToolInput(currentState, value));
  }

  function handleDecode() {
    setToolState((currentState) => decodeJwtToolInput(currentState));
  }

  async function handleCopyHeader() {
    if (!headerIsReady) {
      setToolState((currentState) =>
        showCopyHeaderWithoutOutputFeedback(currentState),
      );
      return;
    }

    try {
      await navigator.clipboard.writeText(toolState.headerOutput);
      setToolState((currentState) => showCopyHeaderSuccessFeedback(currentState));
    } catch {
      setToolState((currentState) => showCopyFailureFeedback(currentState));
    }
  }

  async function handleCopyPayload() {
    if (!payloadIsReady) {
      setToolState((currentState) =>
        showCopyPayloadWithoutOutputFeedback(currentState),
      );
      return;
    }

    try {
      await navigator.clipboard.writeText(toolState.payloadOutput);
      setToolState((currentState) => showCopyPayloadSuccessFeedback(currentState));
    } catch {
      setToolState((currentState) => showCopyFailureFeedback(currentState));
    }
  }

  function handleClear() {
    setToolState(clearJwtToolState());
  }

  return (
    <Panel className="flex flex-col gap-4 border-app-accent" padding="lg">
      <div className="flex flex-col gap-4">
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-app-text-muted">
            JWT decoder
          </p>
          <h1 className="mt-2 text-3xl font-bold leading-tight text-app-heading">
            Decode JWTs for local inspection
          </h1>
          <div className="mt-2 flex items-center gap-2 font-mono text-xs font-semibold text-app-accent-soft">
            <span className="h-2 w-2 rounded-full bg-app-accent" />
            Runs locally in this browser
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-end">
          <Button onClick={handleDecode}>Decode</Button>
          <Button
            disabled={!headerIsReady}
            onClick={handleCopyHeader}
            variant="secondary"
          >
            Copy Header
          </Button>
          <Button
            disabled={!payloadIsReady}
            onClick={handleCopyPayload}
            variant="secondary"
          >
            Copy Payload
          </Button>
          <Button onClick={handleClear} variant="ghost">
            Clear
          </Button>
        </div>
      </div>

      <FeedbackAlert variant="warning">{jwtDecoderWarning}</FeedbackAlert>

      <FeedbackAlert variant="neutral">
        Token contents are processed locally in this browser and are not sent to
        a server.
      </FeedbackAlert>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <CodePanel label="JWT input" meta="compact token">
          <textarea
            aria-label="JWT input"
            className="min-h-72 w-full resize-y border-0 bg-transparent font-mono text-sm leading-relaxed text-app-code-text outline-none placeholder:text-app-text-muted"
            onChange={(event) => handleInputChange(event.target.value)}
            placeholder="Paste compact JWT here"
            spellCheck={false}
            value={toolState.input}
          />
        </CodePanel>

        <div className="grid gap-4">
          <CodePanel
            actions={
              headerIsReady ? (
                <span className="font-mono text-xs font-semibold text-app-accent-soft">
                  decoded
                </span>
              ) : null
            }
            label="Decoded header"
            meta={headerIsReady ? undefined : "header output appears here"}
          >
            <pre className="min-h-32 whitespace-pre-wrap wrap-break-word font-mono text-sm leading-relaxed">
              {headerIsReady ? toolState.headerOutput : "No decoded header yet."}
            </pre>
          </CodePanel>

          <CodePanel
            actions={
              payloadIsReady ? (
                <span className="font-mono text-xs font-semibold text-app-accent-soft">
                  decoded
                </span>
              ) : null
            }
            label="Decoded payload"
            meta={payloadIsReady ? undefined : "payload output appears here"}
          >
            <pre className="min-h-32 whitespace-pre-wrap wrap-break-word font-mono text-sm leading-relaxed">
              {payloadIsReady
                ? toolState.payloadOutput
                : "No decoded payload yet."}
            </pre>
          </CodePanel>
        </div>
      </div>

      {toolState.feedback ? (
        <FeedbackAlert variant={toolState.feedback.variant}>
          {toolState.feedback.message}
        </FeedbackAlert>
      ) : null}
    </Panel>
  );
}
