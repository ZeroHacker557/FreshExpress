"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Dict } from "@/content/i18n";
import type { Locale } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { LangSwitcher } from "./LangSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/cn";

export function Header({
  d,
  locale,
  qrSvg,
}: {
  d: Dict;
  locale: Locale;
  qrSvg: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  const links = [
    { label: d.nav.features, href: "#features" },
    { label: d.nav.ai, href: "#ai" },
    { label: d.nav.how, href: "#how" },
    { label: d.nav.business, href: "#business" },
    { label: d.nav.partner, href: "#partner" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page while the mobile sheet is open, and close it on Escape.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300",
          scrolled
            ? "border-b border-hairline bg-surface/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="container-page flex h-18 items-center gap-6">
          <Link
            href={`/${locale}`}
            className="shrink-0"
            aria-label="Fresh Express"
            data-analytics="nav-logo"
          >
            <Logo />
          </Link>

          <nav aria-label="primary" className="hidden flex-1 lg:block">
            <ul className="flex items-center gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="inline-flex h-11 items-center rounded-full px-3.5 text-[0.9375rem] text-muted transition-colors duration-150 hover:bg-ink/5 hover:text-body dark:hover:bg-white/8"
                    data-analytics={`nav-${l.href.slice(1)}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden md:block">
              <LangSwitcher locale={locale} label={d.common.language} />
            </div>
            {/* Hidden via a wrapper, not a class on the component: both already
                set `display`, and a second display utility on the same element
                resolves by CSS order rather than by attribute order. */}
            <div className="hidden sm:block">
              <ThemeToggle label={d.common.theme} />
            </div>
            <div className="hidden sm:block">
              <DownloadButton
                label={d.common.download}
                qrSvg={qrSvg}
                qrTitle={d.hero.qrTitle}
                qrHint={d.hero.qrHint}
              />
            </div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={d.common.openMenu}
              aria-expanded={open}
              className="grid size-11 place-items-center rounded-full text-body transition-colors hover:bg-ink/6 lg:hidden dark:hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="size-5.5" fill="none" aria-hidden>
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* The sheet is a SIBLING of <header>, not a child: once the header
          gains `backdrop-blur` on scroll, its backdrop-filter becomes the
          containing block for any fixed descendant, which collapsed the
          sheet's background to the height of the header bar. */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={d.common.openMenu}
            initial={reduced ? undefined : { opacity: 0 }}
            animate={reduced ? undefined : { opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-0 z-60 overflow-y-auto bg-surface lg:hidden"
          >
            <div className="container-page flex h-18 items-center">
              <Logo />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label={d.common.closeMenu}
                className="ml-auto grid size-11 place-items-center rounded-full text-body transition-colors hover:bg-ink/6 dark:hover:bg-white/10"
              >
                <svg viewBox="0 0 24 24" className="size-5.5" fill="none" aria-hidden>
                  <path
                    d="m6 6 12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <nav aria-label="mobile" className="container-page mt-6">
              <ul className="flex flex-col">
                {links.map((l, i) => (
                  <li key={l.href}>
                    <motion.a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      initial={reduced ? undefined : { opacity: 0, y: 12 }}
                      animate={reduced ? undefined : { opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.06 * i,
                        ease: [0.2, 0.8, 0.2, 1],
                      }}
                      className="font-display block border-b border-hairline py-5 text-[1.75rem] font-semibold tracking-[-0.03em] text-body"
                    >
                      {l.label}
                    </motion.a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-5">
                <DownloadButton
                  label={d.common.download}
                  qrSvg={qrSvg}
                  qrTitle={d.hero.qrTitle}
                  qrHint={d.hero.qrHint}
                  className="w-full"
                />
                <div className="flex items-center justify-between">
                  <LangSwitcher locale={locale} label={d.common.language} />
                  <ThemeToggle label={d.common.theme} />
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
