import { FeedbackAlert, Panel } from "../../../components/ui";

const jwtDecoderWarning = "This tool does not verify signatures";

export function JwtDecoder() {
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
      </div>

      <FeedbackAlert variant="warning">{jwtDecoderWarning}</FeedbackAlert>

      <Panel className="min-h-72" padding="lg" variant="code">
        <div className="flex min-h-56 items-center justify-center text-center">
          <p className="max-w-md text-sm leading-relaxed text-app-text-muted">
            JWT input and decoded header and payload output will appear here.
          </p>
        </div>
      </Panel>
    </Panel>
  );
}
