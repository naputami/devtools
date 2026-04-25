import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border font-sans text-sm font-bold leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "border-[var(--color-app-accent)] bg-[var(--color-app-accent)] text-[var(--color-app-accent-contrast)] hover:bg-[var(--color-app-accent-hover)] focus-visible:outline-[var(--color-app-accent)]",
        secondary:
          "border-[var(--color-app-accent)] bg-[var(--color-app-surface-raised)] text-[var(--color-app-accent-soft)] hover:bg-[var(--color-app-success-panel)] focus-visible:outline-[var(--color-app-accent)]",
        ghost:
          "border-[var(--color-app-border)] bg-[var(--color-app-control)] text-[var(--color-app-text-soft)] hover:border-[var(--color-app-border-strong)] hover:text-[var(--color-app-heading)] focus-visible:outline-[var(--color-app-border-strong)]",
        danger:
          "border-[var(--color-app-warning)] bg-[var(--color-app-warning-panel)] text-[var(--color-app-warning-soft)] hover:bg-[var(--color-app-warning-panel-strong)] focus-visible:outline-[var(--color-app-warning)]",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-5 text-base",
        icon: "h-10 w-10 px-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export function Button({
  className,
  children,
  leadingIcon,
  trailingIcon,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      type={type}
      {...props}
    >
      {leadingIcon}
      {children}
      {trailingIcon}
    </button>
  );
}
