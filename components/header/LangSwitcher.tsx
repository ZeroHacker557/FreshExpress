"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, type Locale } from "@/content/site";
import { LOCALE_LABELS } from "@/content/i18n";
import { cn } from "@/lib/cn";

/**
 * Segmented locale switcher. Real <Link>s, so it works without JS, is
 * crawlable, and keeps the current path when switching language.
 */
export function LangSwitcher({
  locale,
  label,
  tone = "auto",
  className,
}: {
  locale: Locale;
  label: string;
  tone?: "auto" | "light";
  className?: string;
}) {
  const pathname = usePathname() || `/${locale}`;
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-full p-0.5",
        tone === "light" ? "bg-white/10" : "bg-ink/6 dark:bg-white/10",
        className,
      )}
    >
      {LOCALES.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={`/${l}${rest ? `/${rest}` : ""}`}
            hrefLang={l}
            aria-current={active ? "true" : undefined}
            className={cn(
              "grid h-9 min-w-11 place-items-center rounded-full px-2 text-[0.8125rem] font-medium",
              "transition-colors duration-150",
              active
                ? tone === "light"
                  ? "bg-cream text-ink"
                  : "bg-paper text-ink shadow-sm dark:bg-white/15 dark:text-cream"
                : tone === "light"
                  ? "text-cream/70 hover:text-cream"
                  : "text-muted hover:text-body",
            )}
          >
            <span className="sr-only">{LOCALE_LABELS[l].full}</span>
            <span aria-hidden>{LOCALE_LABELS[l].short}</span>
          </Link>
        );
      })}
    </div>
  );
}
