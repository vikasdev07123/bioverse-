import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-lime text-on-lime font-semibold hover:bg-accent-lime-hover active:brightness-95 shadow-sm",
  secondary:
    "bg-surface-raised text-fg-primary border border-border-default hover:bg-surface-hover hover:border-border-strong",
  ghost: "bg-transparent text-fg-secondary hover:text-fg-primary hover:bg-surface-raised",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-1.5 text-xs rounded-lg",
  md: "min-h-[44px] px-5 py-2.5 text-sm rounded-lg",
  lg: "min-h-[48px] px-6 py-3 text-sm rounded-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}
