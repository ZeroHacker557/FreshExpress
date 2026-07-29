"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/** Manual light/dark switch. Falls back to the OS preference until used. */
export function ThemeToggle({
  label,
  overDark = false,
  className,
}: {
  label: string;
  /** Light-on-dark when sitting over the business hero. */
  overDark?: boolean;
  className?: string;
}) {
  const [dark, setDark] = useState<boolean | null>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("fx-theme", next ? "dark" : "light");
    } catch {
      /* storage blocked — the choice just won't persist */
    }
    setDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={dark ?? false}
      className={cn(
        "grid size-11 place-items-center rounded-full",
        "transition-colors duration-150",
        overDark
          ? "text-cream hover:bg-white/10"
          : "text-body hover:bg-ink/6 dark:hover:bg-white/10",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
        <circle
          cx="12"
          cy="12"
          r="4.2"
          stroke="currentColor"
          strokeWidth="1.8"
          className="dark:hidden"
        />
        <g
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="dark:hidden"
        >
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" />
        </g>
        <path
          d="M20 13.5A8 8 0 0 1 10.5 4a8.5 8.5 0 1 0 9.5 9.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          className="hidden dark:block"
        />
      </svg>
    </button>
  );
}
