"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dict } from "@/content/i18n";
import type { Locale } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Top-level switch between the two halves of the company: the consumer app
 * (default) and the wholesale supply arm. It is the first control after the
 * logo because it changes which site you are on, not just where you scroll.
 */
export function ModeSwitcher({
  d,
  locale,
  compact = false,
  overDark = false,
  className,
  onNavigate,
}: {
  d: Dict;
  locale: Locale;
  /** Short labels for the tight mobile header. */
  compact?: boolean;
  /** Light-on-dark when sitting over the business hero. */
  overDark?: boolean;
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname() ?? "";
  const businessHref = `/${locale}/business`;
  const onBusiness = pathname.startsWith(businessHref);

  const modes = [
    {
      href: `/${locale}`,
      label: compact ? d.common.switcher.appShort : d.common.switcher.app,
      active: !onBusiness,
    },
    {
      href: businessHref,
      label: compact ? d.common.switcher.businessShort : d.common.switcher.business,
      active: onBusiness,
    },
  ];

  return (
    <div
      role="group"
      aria-label={d.common.switcher.label}
      className={cn(
        "inline-flex shrink-0 items-center rounded-full p-0.5",
        overDark ? "bg-white/10" : "bg-ink/6 dark:bg-white/10",
        className,
      )}
    >
      {modes.map((mode) => (
        <Link
          key={mode.href}
          href={mode.href}
          onClick={onNavigate}
          aria-current={mode.active ? "page" : undefined}
          data-analytics={`mode-${mode.active ? "current" : "switch"}`}
          className={cn(
            "inline-flex h-9 items-center rounded-full px-3.5 text-[0.8125rem] font-medium whitespace-nowrap",
            "transition-colors duration-150",
            mode.active
              ? overDark
                ? "bg-cream text-ink shadow-sm"
                : "bg-paper text-ink shadow-sm dark:bg-white/15 dark:text-cream"
              : overDark
                ? "text-cream/70 hover:text-cream"
                : "text-muted hover:text-body",
          )}
        >
          {mode.label}
        </Link>
      ))}
    </div>
  );
}
