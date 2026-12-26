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
    "cta-gradient font-semibold hover:brightness-110 active:brightness-95 shadow-sm shadow-accent-violet/25",
  secondary:
    "bg-transparent text-accent-lime border border-accent-lime/65 font-medium hover:bg-accent-lime-soft hover:border-accent-lime",
  ghost: "bg-transparent text-fg-secondary hover:text-fg-primary hover:bg-surface-raised",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[44px] px-4 py-2 text-xs rounded-full",
  md: "min-h-[44px] px-5 py-2.5 text-sm rounded-full",
  lg: "min-h-[48px] px-7 py-3 text-base rounded-full",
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
        "inline-flex cursor-pointer items-center justify-center gap-2 transition disabled:cursor-not-allowed disabled:opacity-50",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}
