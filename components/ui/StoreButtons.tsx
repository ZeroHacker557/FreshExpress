import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { STORE } from "@/content/site";
import { OFFICIAL_BADGES } from "@/content/assets";

/**
 * Store links.
 *
 * These are our own buttons carrying the platform glyphs. Apple and Google
 * both publish official "Download on the App Store" / "Get it on Google Play"
 * badge artwork and their brand guidelines ask you to use those files rather
 * than a redraw — drop them into /public/badges and flip
 * `OFFICIAL_BADGES.ready` in content/assets.ts to switch over.
 *
 * Official assets:
 *   Apple — https://developer.apple.com/app-store/marketing/guidelines/
 *   Google — https://play.google.com/intl/en_us/badges/
 */

type Tone = "dark" | "light";

/** Apple mark, used only to link to our own App Store listing. */
function AppleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
      <path d="M17.05 12.54c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.61-1.7-3.18-1.73-1.35-.13-2.64.8-3.33.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.63 1.11 8.8.73 1.06 1.6 2.25 2.74 2.2 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.08 2.65-2.14.84-1.24 1.18-2.43 1.2-2.49-.03-.01-2.3-.88-2.32-3.5Z" />
      <path d="M14.9 5.99c.6-.74 1.01-1.76.9-2.77-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.07 1.96-.5 2.57-1.22Z" />
    </svg>
  );
}

/** Google Play mark, used only to link to our own Play listing. */
function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      <path d="M3.9 2.3a1.3 1.3 0 0 0-.6 1.13v17.14c0 .48.22.88.6 1.11L13 12 3.9 2.3Z" fill="#00A0FF" />
      <path d="m16.42 15.3-3.42-3.3 3.42-3.3 4.02 2.25c.98.55.98 1.55 0 2.11l-4.02 2.24Z" fill="#FFBC00" />
      <path d="m16.42 15.3-3.42-3.3-9.1 9.68c.4.34.95.36 1.55.02l10.97-6.4Z" fill="#FF3A44" />
      <path d="M5.45 2.3c-.6-.34-1.15-.32-1.55.02L13 12l3.42-3.3L5.45 2.3Z" fill="#00C853" />
    </svg>
  );
}

function StoreLink({
  href,
  eyebrow,
  label,
  tone,
  analytics,
  ariaLabel,
  glyph,
}: {
  href: string;
  eyebrow: string;
  label: string;
  tone: Tone;
  analytics: string;
  ariaLabel: string;
  glyph: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-analytics={analytics}
      aria-label={ariaLabel}
      className={cn(
        "group inline-flex h-14 min-w-[10.5rem] items-center gap-3 rounded-2xl px-4",
        "transition-[background-color,box-shadow,transform] duration-150 ease-(--ease-brand)",
        "hover:scale-[1.02] hover:shadow-lift",
        // The light tone uses the semantic surface, not fixed white: a fixed
        // white card would keep dark-mode's light text on a light plate.
        tone === "dark"
          ? "bg-ink text-cream shadow-soft"
          : "bg-surface-raised text-body shadow-soft hairline",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-xl",
          tone === "dark" ? "bg-white/10" : "bg-ink/[0.06] dark:bg-white/10",
        )}
      >
        {glyph}
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[0.6875rem] tracking-[0.08em] uppercase",
            tone === "dark" ? "text-cream/60" : "text-muted",
          )}
        >
          {eyebrow}
        </span>
        <span className="font-display mt-1 text-[1.0625rem] font-semibold tracking-tight">
          {label}
        </span>
      </span>
    </a>
  );
}

export function StoreButtons({
  eyebrow,
  iosAria,
  androidAria,
  tone = "dark",
  className,
}: {
  /** Short label above the store name, e.g. "Yuklab olish". */
  eyebrow: string;
  iosAria: string;
  androidAria: string;
  tone?: Tone;
  className?: string;
}) {
  if (OFFICIAL_BADGES.ready) {
    return (
      <div className={cn("flex flex-wrap items-center gap-3", className)}>
        <a
          href={STORE.ios}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics="store-ios"
          className="inline-block transition-transform duration-150 ease-(--ease-brand) hover:scale-[1.02]"
        >
          <Image
            src={OFFICIAL_BADGES.ios}
            alt={iosAria}
            width={168}
            height={56}
            className="h-14 w-auto"
          />
        </a>
        <a
          href={STORE.android}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics="store-android"
          className="inline-block transition-transform duration-150 ease-(--ease-brand) hover:scale-[1.02]"
        >
          <Image
            src={OFFICIAL_BADGES.android}
            alt={androidAria}
            width={189}
            height={56}
            className="h-14 w-auto"
          />
        </a>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <StoreLink
        href={STORE.ios}
        eyebrow={eyebrow}
        label="App Store"
        tone={tone}
        analytics="store-ios"
        ariaLabel={iosAria}
        glyph={<AppleGlyph />}
      />
      <StoreLink
        href={STORE.android}
        eyebrow={eyebrow}
        label="Google Play"
        tone={tone}
        analytics="store-android"
        ariaLabel={androidAria}
        glyph={<PlayGlyph />}
      />
    </div>
  );
}
