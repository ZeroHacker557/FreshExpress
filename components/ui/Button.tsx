import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "lime" | "outline" | "outlineLight" | "white";
type Size = "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-green-cta text-white hover:bg-green-deep shadow-soft hover:shadow-lift dark:bg-green dark:text-[#04150c] dark:hover:bg-[#26ad6c]",
  lime: "bg-lime text-green-ink hover:bg-[#d6ff6b] shadow-soft hover:shadow-lift",
  outline:
    "hairline bg-transparent text-body hover:bg-ink/[0.04] dark:hover:bg-white/[0.06]",
  outlineLight:
    "border border-white/25 bg-transparent text-cream hover:bg-white/10",
  white: "bg-paper text-ink hover:bg-cream shadow-soft hover:shadow-lift",
};

const SIZES: Record<Size, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
  analytics?: string;
  ariaLabel?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external,
  analytics,
  ariaLabel,
}: Props) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-medium",
    "transition-[background-color,box-shadow,transform] duration-150 ease-(--ease-brand)",
    "hover:scale-[1.02] active:scale-[0.99] whitespace-nowrap",
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        data-analytics={analytics}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={classes}
      data-analytics={analytics}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
