import type { ButtonHTMLAttributes } from "react";

import { cn } from "../../lib/utils";

export interface ToolNavItemProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  description?: string;
  selected?: boolean;
}

export function ToolNavItem({
  className,
  description,
  label,
  selected = false,
  type = "button",
  ...props
}: ToolNavItemProps) {
  return (
    <button
      aria-pressed={selected}
      className={cn(
        "flex w-full items-center justify-between gap-3 rounded-md border px-4 py-3 text-left font-sans transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
        selected
          ? "border-[var(--color-app-accent)] bg-[var(--color-app-accent)] text-[var(--color-app-accent-contrast)] focus-visible:outline-[var(--color-app-accent)]"
          : "border-[var(--color-app-border)] bg-[var(--color-app-control)] text-[var(--color-app-text-soft)] hover:border-[var(--color-app-border-strong)] hover:text-[var(--color-app-heading)] focus-visible:outline-[var(--color-app-border-strong)]",
        className,
      )}
      type={type}
      {...props}
    >
      <span className="min-w-0">
        <span className="block truncate text-base font-bold">{label}</span>
        {description ? (
          <span
            className={cn(
              "mt-1 block truncate text-xs font-medium",
              selected
                ? "text-[var(--color-app-accent-contrast)]/75"
                : "text-[var(--color-app-text-muted)]",
            )}
          >
            {description}
          </span>
        ) : null}
      </span>
    </button>
  );
}
