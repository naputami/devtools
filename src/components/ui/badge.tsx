import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit items-center rounded-md border px-3 py-2 font-mono text-xs font-bold uppercase leading-none tracking-[0.1em]",
  {
    variants: {
      variant: {
        success:
          "border-[var(--color-app-accent)] bg-[var(--color-app-accent)] text-[var(--color-app-accent-contrast)]",
        muted:
          "border-[var(--color-app-border)] bg-[var(--color-app-control)] text-[var(--color-app-text-muted)]",
        warning:
          "border-[var(--color-app-warning)] bg-[var(--color-app-warning-panel)] text-[var(--color-app-warning-soft)]",
      },
    },
    defaultVariants: {
      variant: "muted",
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
