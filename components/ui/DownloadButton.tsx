"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { STORE } from "@/content/site";
import { usePlatform } from "@/lib/usePlatform";
import { cn } from "@/lib/cn";

/**
 * Smart download CTA.
 *
 * iOS → App Store, Android → Google Play, desktop → a QR popover, because a
 * store link on a laptop is a dead end. Platform is resolved in an effect, so
 * server and first client render are identical and hydration never mismatches.
 */
export function DownloadButton({
  label,
  qrSvg,
  qrTitle,
  qrHint,
  variant = "primary",
  className,
}: {
  label: string;
  qrSvg: string;
  qrTitle: string;
  qrHint: string;
  variant?: "primary" | "lime" | "white";
  className?: string;
}) {
  const platform = usePlatform();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const styles = {
    primary:
      "bg-green-cta text-white hover:bg-green-deep dark:bg-green dark:text-[#04150c] dark:hover:bg-[#26ad6c]",
    lime: "bg-lime text-green-ink hover:bg-[#d6ff6b]",
    white: "bg-paper text-ink hover:bg-cream",
  }[variant];

  const base = cn(
    "inline-flex h-11 min-h-11 items-center justify-center gap-2 rounded-full px-5",
    "text-[0.9375rem] font-medium whitespace-nowrap shadow-soft",
    "transition-[background-color,box-shadow,transform] duration-150 ease-(--ease-brand)",
    "hover:scale-[1.02] hover:shadow-lift active:scale-[0.99]",
    styles,
    className,
  );

  const icon = (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
      <path
        d="M12 4v10m0 0 4-4m-4 4-4-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M5 18h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );

  // Mobile (and the pre-hydration render): a plain link to the right store.
  if (platform === "ios" || platform === "android") {
    return (
      <a
        href={platform === "ios" ? STORE.ios : STORE.android}
        target="_blank"
        rel="noopener noreferrer"
        data-analytics={`download-${platform}`}
        className={base}
      >
        {icon}
        {label}
      </a>
    );
  }

  if (platform === null) {
    return (
      <a
        href={STORE.qrTarget}
        data-analytics="download-unknown"
        className={base}
      >
        {icon}
        {label}
      </a>
    );
  }

  return (
    <div ref={wrapRef} className="relative inline-flex">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        data-analytics="download-desktop-qr"
        className={base}
      >
        {icon}
        {label}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={qrTitle}
            initial={reduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            animate={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute top-[calc(100%+0.75rem)] left-1/2 z-50 w-60 -translate-x-1/2 rounded-2xl bg-paper p-4 shadow-lift ring-1 ring-ink/8 dark:bg-surface-raised"
          >
            <div
              className="mx-auto size-36 rounded-xl bg-cream p-2 [&_svg]:h-full [&_svg]:w-full dark:bg-cream"
              dangerouslySetInnerHTML={{ __html: qrSvg }}
              aria-hidden
            />
            <p className="mt-3 text-center text-[0.875rem] font-semibold text-body">
              {qrTitle}
            </p>
            <p className="mt-1 text-center text-[0.75rem] text-muted">{qrHint}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
