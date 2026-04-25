import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "../../lib/utils";
import { Panel } from "./panel";

export interface CodePanelProps extends HTMLAttributes<HTMLDivElement> {
  actions?: ReactNode;
  children: ReactNode;
  label: string;
  meta?: ReactNode;
}

export function CodePanel({
  actions,
  children,
  className,
  label,
  meta,
  ...props
}: CodePanelProps) {
  return (
    <Panel className={cn("flex flex-col gap-3", className)} padding="md" {...props}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-mono text-xs font-bold uppercase leading-none tracking-[0.1em] text-[var(--color-app-text-muted)]">
            {label}
          </p>
          {meta ? (
            <div className="mt-1 font-mono text-xs font-semibold text-[var(--color-app-accent-soft)]">
              {meta}
            </div>
          ) : null}
        </div>
        {actions ? <div className="shrink-0">{actions}</div> : null}
      </div>
      <div className="min-h-32 rounded-md border border-[var(--color-app-border)] bg-[var(--color-app-code)] p-4 font-mono text-sm leading-relaxed text-[var(--color-app-code-text)]">
        {children}
      </div>
    </Panel>
  );
}
