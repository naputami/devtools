import { Panel } from "../../../components/ui";

export function Base64EncoderDecoder() {
  return (
    <Panel className="flex flex-col gap-4 border-app-accent" padding="lg">
      <div className="min-w-0">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-app-text-muted">
          Base64 encoder + decoder
        </p>
        <h1 className="mt-2 text-3xl font-bold leading-tight text-app-heading">
          Encode and decode Base64 locally
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-(--color-app-text-soft)">
          This tool is scaffolded and ready for implementation.
        </p>
        <div className="mt-2 flex items-center gap-2 font-mono text-xs font-semibold text-app-accent-soft">
          <span className="h-2 w-2 rounded-full bg-app-accent" />
          Runs locally in this browser
        </div>
      </div>
    </Panel>
  );
}
