"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import type { Dict } from "@/content/i18n";
import type { Locale } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { Button } from "@/components/ui/Button";
import { LangSwitcher } from "./LangSwitcher";
import { ModeSwitcher } from "./ModeSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/cn";

/** Which of the two sites the header is sitting on. */
export type HeaderVariant = "app" | "business";

export function Header({
  d,
  locale,
  qrSvg,
}: {
  d: Dict;
  locale: Locale;
  qrSvg: string;
}) {
  const pathname = usePathname() ?? "";
  const variant: HeaderVariant = pathname.startsWith(`/${locale}/business`)
    ? "business"
    : "app";

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  // Anchors resolve against the page they live on, so the same links work from
  // a footer page or from the other half of the site.
  const page = variant === "business" ? "/business" : "";

  const links =
    variant === "business"
      ? [
          { label: d.business.nav.supply, hash: "#supply" },
          { label: d.business.nav.clients, hash: "#clients" },
          { label: d.business.nav.how, hash: "#how-supply" },
          { label: d.business.nav.why, hash: "#why" },
          { label: d.business.nav.about, hash: "#about-supply" },
        ]
      : [
          // Same order as the sections appear down the page.
          { label: d.nav.ai, hash: "#ai" },
          { label: d.nav.how, hash: "#how" },
          { label: d.nav.features, hash: "#features" },
          { label: d.nav.partner, hash: "#partner" },
        ];

  // A sheet that outlives its navigation becomes an invisible full-screen
  // overlay that swallows every click, so close it on any route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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

  const cta =
    variant === "business" ? (
      <AnchorLink
        locale={locale}
        page="/business"
        hash="#form"
        analytics="business-header-cta"
        className={cn(
          "inline-flex h-11 min-h-11 items-center justify-center rounded-full px-5",
          "bg-green-cta text-[0.9375rem] font-medium whitespace-nowrap text-white shadow-soft",
          "transition-[background-color,box-shadow,transform] duration-150 ease-(--ease-brand)",
          "hover:scale-[1.02] hover:bg-green-deep hover:shadow-lift",
          "dark:bg-green dark:text-[#04150c] dark:hover:bg-[#26ad6c]",
        )}
      >
        {d.business.form.submit}
      </AnchorLink>
    ) : (
      <DownloadButton
        label={d.common.download}
        qrSvg={qrSvg}
        qrTitle={d.hero.qrTitle}
        qrHint={d.hero.qrHint}
      />
    );

  /** When sitting on the dark business hero the chrome needs light text. */
  const overDarkHero = variant === "business" && !scrolled;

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
        <div className="container-page flex h-16 items-center gap-3 lg:gap-5">
          <Link
            href={`/${locale}`}
            className="shrink-0"
            aria-label="Fresh Express"
            data-analytics="nav-logo"
          >
            <Logo />
          </Link>

          <nav aria-label="primary" className="hidden flex-1 xl:block">
            <ul className="flex items-center gap-0.5">
              {links.map((l) => (
                <li key={l.hash}>
                  <AnchorLink
                    locale={locale}
                    page={page}
                    hash={l.hash}
                    analytics={`nav-${l.hash.slice(1)}`}
                    className={cn(
                      "inline-flex h-11 items-center rounded-full px-3 text-[0.9375rem] whitespace-nowrap transition-colors duration-150",
                      overDarkHero
                        ? "text-cream/80 hover:bg-white/10 hover:text-cream"
                        : "text-muted hover:bg-ink/5 hover:text-body dark:hover:bg-white/8",
                    )}
                  >
                    {l.label}
                  </AnchorLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="hidden lg:block">
              <LangSwitcher locale={locale} label={d.common.language} tone={overDarkHero ? "light" : "auto"} />
            </div>
            {/* Hidden via a wrapper, not a class on the component: both already
                set `display`, and a second display utility on the same element
                resolves by CSS order rather than by attribute order. */}
            <div className="hidden lg:block">
              <ThemeToggle label={d.common.theme} overDark={overDarkHero} />
            </div>
            <div className="hidden sm:block">{cta}</div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={d.common.openMenu}
              aria-expanded={open}
              className={cn(
                "grid size-11 shrink-0 place-items-center rounded-full transition-colors xl:hidden",
                overDarkHero
                  ? "text-cream hover:bg-white/10"
                  : "text-body hover:bg-ink/6 dark:hover:bg-white/10",
              )}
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

        {/* Second row: which of the two sites you are on. Below the logo so the
            top row keeps room for the nav and the hamburger. */}
        <div className="container-page pb-3">
          <ModeSwitcher d={d} locale={locale} overDark={overDarkHero} />
        </div>
      </header>

      {/* The sheet is a SIBLING of <header>, not a child: once the header
          gains `backdrop-blur` on scroll, its backdrop-filter becomes the
          containing block for any fixed descendant, which collapsed the
          sheet's background to the height of the header bar. */}
      {/* Deliberately NOT wrapped in AnimatePresence. An exit animation that
          stalls (backgrounded tab, interrupted navigation) leaves this node
          mounted at opacity 0 across the whole viewport, swallowing every
          click — the page looks frozen. Unmounting synchronously removes that
          failure mode entirely; the close is instant, which is fine. */}
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={d.common.openMenu}
          initial={reduced ? undefined : { opacity: 0 }}
          animate={reduced ? undefined : { opacity: 1 }}
          transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          className="fixed inset-0 z-60 overflow-y-auto bg-surface xl:hidden"
        >
            <div className="container-page flex h-16 items-center">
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

            <nav aria-label="mobile" className="container-page mt-4">
              <ModeSwitcher
                d={d}
                locale={locale}
                className="flex w-full [&>a]:flex-1 [&>a]:justify-center"
                onNavigate={() => setOpen(false)}
              />

              <ul className="mt-6 flex flex-col">
                {links.map((l, i) => (
                  <li key={l.hash}>
                    <motion.div
                      initial={reduced ? undefined : { opacity: 0, y: 12 }}
                      animate={reduced ? undefined : { opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.06 * i,
                        ease: [0.2, 0.8, 0.2, 1],
                      }}
                    >
                      <AnchorLink
                        locale={locale}
                        page={page}
                        hash={l.hash}
                        onClick={() => setOpen(false)}
                        className="font-display block border-b border-hairline py-5 text-[1.75rem] font-semibold tracking-[-0.03em] text-body"
                      >
                        {l.label}
                      </AnchorLink>
                    </motion.div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-5 pb-10">
                {variant === "business" ? (
                  <Button
                    href={`/${locale}/business#form`}
                    size="lg"
                    className="w-full"
                    analytics="business-menu-cta"
                  >
                    {d.business.form.submit}
                  </Button>
                ) : (
                  <DownloadButton
                    label={d.common.download}
                    qrSvg={qrSvg}
                    qrTitle={d.hero.qrTitle}
                    qrHint={d.hero.qrHint}
                    className="w-full"
                  />
                )}
                <div className="flex items-center justify-between">
                  <LangSwitcher locale={locale} label={d.common.language} />
                  <ThemeToggle label={d.common.theme} />
                </div>
              </div>
            </nav>
        </motion.div>
      )}
    </>
  );
}
