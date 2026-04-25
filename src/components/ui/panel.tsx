import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

const panelVariants = cva("rounded-lg border", {
  variants: {
    variant: {
      default:
        "border-[var(--color-app-border)] bg-[var(--color-app-panel)] text-[var(--color-app-text)]",
      accent:
        "border-[var(--color-app-accent)] bg-[var(--color-app-panel)] text-[var(--color-app-text)]",
      code:
        "border-[var(--color-app-border)] bg-[var(--color-app-code)] font-mono text-[var(--color-app-code-text)]",
    },
    padding: {
      none: "p-0",
      sm: "p-3",
      md: "p-4",
      lg: "p-5",
    },
  },
  defaultVariants: {
    variant: "default",
    padding: "md",
  },
});

export interface PanelProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof panelVariants> {}

export function Panel({ className, variant, padding, ...props }: PanelProps) {
  return (
    <div
      className={cn(panelVariants({ variant, padding }), className)}
      {...props}
    />
  );
}
