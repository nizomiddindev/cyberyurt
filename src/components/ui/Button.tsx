import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "info" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-on-accent border border-accent font-semibold hover:bg-accent-hover hover:border-accent-hover disabled:opacity-50",
  info:
    "bg-info text-on-info border border-info font-semibold hover:bg-info-hover hover:border-info-hover disabled:opacity-50",
  secondary:
    "bg-transparent text-ink border border-line-strong font-semibold hover:border-ink-subtle hover:bg-card-hover disabled:text-ink-subtle",
  ghost:
    "bg-transparent text-ink-muted border border-transparent font-medium hover:text-ink hover:bg-card-hover disabled:text-ink-subtle",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 sm:min-h-8 px-3 py-1.5 text-sm",
  md: "min-h-11 sm:min-h-9 px-4 py-1.5 text-sm sm:text-[15px]",
  lg: "min-h-11 sm:min-h-11 px-5 py-2 text-base",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-[5px] whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer disabled:cursor-not-allowed disabled:active:scale-100";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${fullWidth ? "w-full" : ""}`}
      {...props}
    >
      {children}
    </button>
  );
}

export interface LinkButtonProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

export function LinkButton({
  href,
  variant = "secondary",
  size = "md",
  fullWidth = false,
  children,
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${fullWidth ? "w-full" : ""}`}
    >
      {children}
    </Link>
  );
}
