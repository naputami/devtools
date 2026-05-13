import { useState } from "react";

import { CodePanel, FeedbackAlert, Panel } from "../../../components/ui";
import { createInitialHtmlPdfToolState } from "../utils/htmlPdfToolState";

export function HtmlPdfExport() {
  const [toolState] = useState(() => createInitialHtmlPdfToolState());

  return (
    <Panel className="flex flex-col gap-4 border-app-accent" padding="lg">
      <div className="flex flex-col gap-4">
        <div className="min-w-0">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-app-text-muted">
            HTML to PDF export
          </p>
          <h1 className="mt-2 text-3xl font-bold leading-tight text-app-heading">
            Preview sanitized HTML and export it as PDF
          </h1>
          <div className="mt-2 flex items-center gap-2 font-mono text-xs font-semibold text-app-accent-soft">
            <span className="h-2 w-2 rounded-full bg-app-accent" />
            Runs locally in this browser
          </div>
        </div>
      </div>

      <FeedbackAlert variant="neutral">
        Feature scaffold ready. Sanitized preview and PDF export controls will be
        wired in the next implementation phases.
      </FeedbackAlert>

      <div className="grid gap-4 xl:grid-cols-2">
        <CodePanel label="HTML input" meta="plain text input">
          <textarea
            aria-label="HTML input"
            className="min-h-72 w-full resize-y border-0 bg-transparent font-mono text-sm leading-relaxed text-app-code-text outline-none placeholder:text-app-text-muted"
            placeholder="Paste HTML here"
            readOnly
            spellCheck={false}
            value={toolState.inputHtml}
          />
        </CodePanel>

        <CodePanel
          label="Sanitized preview"
          meta={`${toolState.preview.mode} preview - ${toolState.preview.status}`}
        >
          <div className="min-h-72 text-sm leading-relaxed text-app-text-soft">
            Preview output appears here.
          </div>
        </CodePanel>
      </div>
    </Panel>
  );
}
