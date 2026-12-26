import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import type { ButtonSize, ButtonVariant, RouteHref } from "@/types";

const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "border border-gold bg-gold text-obsidian hover:border-ivory hover:bg-ivory hover:text-obsidian",
  secondary:
    "border border-ivory/25 bg-charcoal text-ivory hover:border-gold hover:text-pure-white",
  outline:
    "border border-gold/60 bg-transparent text-ivory hover:border-gold hover:bg-gold/10 hover:text-pure-white",
  ghost:
    "border border-transparent bg-transparent text-ivory/85 hover:text-gold",
};

const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-10 px-5 py-2.5 text-[11px] tracking-[0.18em]",
  md: "min-h-11 px-7 py-3 text-[11px] tracking-[0.2em]",
  lg: "min-h-12 px-9 py-3.5 text-xs tracking-[0.22em]",
};

export interface ButtonStyleOptions {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly fullWidth?: boolean;
}

/**
 * Shared class builder so buttons and link-buttons share identical design tokens.
 */
export function getButtonClassName({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: ButtonStyleOptions & { readonly className?: string } = {}): string {
  return cn(
    "inline-flex items-center justify-center gap-2.5 rounded-none font-sans font-medium uppercase whitespace-nowrap cursor-pointer",
    "transition-colors duration-[var(--duration-base)] ease-[var(--ease-editorial)]",
    "focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-3",
    "disabled:pointer-events-none disabled:opacity-45",
    BUTTON_VARIANT_CLASSES[variant],
    BUTTON_SIZE_CLASSES[size],
    fullWidth && "w-full",
    className
  );
}

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonStyleOptions {
  readonly children: ReactNode;
}

/**
 * Accessible editorial button primitive.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClassName({ variant, size, fullWidth, className })}
      {...props}
    >
      {children}
    </button>
  );
}

export interface ButtonLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">,
    ButtonStyleOptions {
  readonly href: RouteHref;
  readonly children: ReactNode;
}

/**
 * Next.js Link styled with the Aire Bliss button system.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={getButtonClassName({ variant, size, fullWidth, className })}
      {...props}
    >
      {children}
    </Link>
  );
}
