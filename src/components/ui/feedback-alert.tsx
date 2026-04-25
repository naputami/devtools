import type { HTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

const feedbackAlertVariants = cva(
  "flex w-full items-center gap-2 rounded-md border px-3 py-2 font-mono text-xs font-semibold leading-relaxed",
  {
    variants: {
      variant: {
        success:
          "border-[var(--color-app-accent)] bg-[var(--color-app-success-panel)] text-[var(--color-app-accent-soft)]",
        warning:
          "border-[var(--color-app-warning)] bg-[var(--color-app-warning-panel)] text-[var(--color-app-warning-soft)]",
        error:
          "border-[var(--color-app-error)] bg-[var(--color-app-error-panel)] text-[var(--color-app-error-soft)]",
        neutral:
          "border-[var(--color-app-border)] bg-[var(--color-app-control)] text-[var(--color-app-text-soft)]",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  },
);

export interface FeedbackAlertProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof feedbackAlertVariants> {
  icon?: ReactNode;
}

export function FeedbackAlert({
  children,
  className,
  icon,
  variant,
  role,
  ...props
}: FeedbackAlertProps) {
  return (
    <div
      className={cn(feedbackAlertVariants({ variant }), className)}
      role={role ?? (variant === "error" || variant === "warning" ? "alert" : "status")}
      {...props}
    >
      {icon ? <span className="shrink-0">{icon}</span> : null}
      <span className="min-w-0">{children}</span>
    </div>
  );
}
