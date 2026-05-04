import { FeedbackAlert, Panel } from "../../../components/ui";

export function UrlEncoderDecoder() {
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
      </div>

      <FeedbackAlert variant="neutral">
        Input is processed locally in this browser and never sent to a server.
      </FeedbackAlert>

      <div className="grid gap-4 xl:grid-cols-2">
        <section
          aria-label="URL encoder decoder input placeholder"
          className="min-h-72 rounded-xl border border-dashed border-app-border bg-app-surface-subtle p-4"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-wide text-app-text-muted">
            Input placeholder
          </p>
          <p className="mt-2 text-sm text-app-text-soft">
            Input field and URL transform actions will be added in the next phase.
          </p>
        </section>

        <section
          aria-label="URL encoder decoder output placeholder"
          className="min-h-72 rounded-xl border border-dashed border-app-border bg-app-surface-subtle p-4"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-wide text-app-text-muted">
            Output placeholder
          </p>
          <p className="mt-2 text-sm text-app-text-soft">
            Encoded/decoded output and feedback will appear here.
          </p>
        </section>
      </div>

      <FeedbackAlert variant="neutral">
        Transform, copy, and clear actions are scaffolded and will be wired next.
      </FeedbackAlert>
    </Panel>
  );
}
