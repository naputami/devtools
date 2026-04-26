import type { ReactNode } from "react";

import { Badge, Panel, ToolNavItem } from "./ui";

interface ToolWorkspaceItem {
  id: string;
  label: string;
  disabled?: boolean;
}

interface ToolWorkspaceProps {
  activeToolId: string;
  children: ReactNode;
  onSelectTool: (toolId: string) => void;
  tools: readonly ToolWorkspaceItem[];
}

export function ToolWorkspace({
  activeToolId,
  children,
  onSelectTool,
  tools,
}: ToolWorkspaceProps) {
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
                Paste text, run a local transform, and copy the result without
                leaving the browser.
              </p>
            </div>
            <nav className="flex flex-col gap-3" aria-label="Developer tools">
              {tools.map((toolItem) => (
                <ToolNavItem
                  description={
                    toolItem.id === activeToolId ? "Active tool" : undefined
                  }
                  disabled={toolItem.disabled}
                  key={toolItem.id}
                  label={toolItem.label}
                  onClick={() => onSelectTool(toolItem.id)}
                  selected={toolItem.id === activeToolId}
                />
              ))}
            </nav>
          </Panel>

          {children}
        </div>
      </div>
    </main>
  );
}
