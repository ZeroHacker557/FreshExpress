import Link from "next/link";
import type { Dict } from "@/content/i18n";
import { CONTACT, type Locale } from "@/content/site";
import { Logo } from "@/components/ui/Logo";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { Token, isToken } from "@/components/ui/Token";
import { LangSwitcher } from "@/components/header/LangSwitcher";
import { AnchorLink } from "@/components/ui/AnchorLink";

const SOCIALS = [
  {
    name: "Telegram",
    href: CONTACT.telegram,
    d: "M21.9 4.3 2.9 11.6c-1 .4-1 1.8.1 2.1l4.5 1.4 1.7 5.3c.3.9 1.4 1.1 2 .4l2.5-2.6 4.6 3.4c.8.6 1.9.2 2.1-.8l3-14.4c.2-1-.7-1.8-1.5-1.1ZM9.5 14.6l8.6-5.3-6.9 6.4-.3 3.3-1.4-4.4Z",
  },
  {
    name: "Instagram",
    href: CONTACT.instagram,
    d: "M12 2.2c-2.7 0-3 0-4.1.1-1.1 0-1.8.2-2.5.5a5 5 0 0 0-1.8 1.2A5 5 0 0 0 2.4 5.8c-.3.7-.4 1.4-.5 2.5v8.2c.1 1.1.2 1.8.5 2.5a5 5 0 0 0 1.2 1.8 5 5 0 0 0 1.8 1.2c.7.3 1.4.4 2.5.5h8.2c1.1-.1 1.8-.2 2.5-.5a5 5 0 0 0 1.8-1.2 5 5 0 0 0 1.2-1.8c.3-.7.4-1.4.5-2.5V7.9c-.1-1-.2-1.8-.5-2.5a5 5 0 0 0-1.2-1.8 5 5 0 0 0-1.8-1.2c-.7-.3-1.4-.4-2.5-.5H12Zm0 1.8h4c1 0 1.6.2 2 .3.5.2.8.4 1.2.8.4.4.6.7.8 1.2.1.4.3 1 .3 2v8c0 1-.2 1.6-.3 2-.2.5-.4.8-.8 1.2-.4.4-.7.6-1.2.8-.4.1-1 .3-2 .3h-8c-1 0-1.6-.2-2-.3-.5-.2-.8-.4-1.2-.8a3.2 3.2 0 0 1-.8-1.2c-.1-.4-.3-1-.3-2v-8c0-1 .2-1.6.3-2 .2-.5.4-.8.8-1.2.4-.4.7-.6 1.2-.8.4-.1 1-.3 2-.3h4Zm5.3 2.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 1.8a3.2 3.2 0 1 1 0 6.4 3.2 3.2 0 0 1 0-6.4Z",
  },
  {
    name: "YouTube",
    href: CONTACT.youtube,
    d: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12c0 1.6.1 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8ZM10 15.2V8.8L15.5 12 10 15.2Z",
  },
];

const LINK =
  "text-[0.9375rem] text-body/80 transition-colors hover:text-green-deep dark:hover:text-green";

export function Footer({ d, locale }: { d: Dict; locale: Locale }) {
  const columns = [
    d.footer.columns.product,
    d.footer.columns.company,
    d.footer.columns.help,
    d.footer.columns.legal,
  ];

  return (
    <footer className="border-t border-hairline bg-surface-raised">
      <div className="container-page py-12 lg:py-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-[32ch] text-[0.9375rem] text-muted">
              {d.footer.tagline}
            </p>
            <StoreButtons
              eyebrow={d.common.downloadShort}
              iosAria={d.common.appStore}
              androidAria={d.common.googlePlay}
              tone="light"
              className="mt-7"
            />
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4 lg:gap-8">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="text-[0.8125rem] font-medium tracking-[0.1em] text-muted uppercase">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={`${col.title}-${link.label}`}>
                      {link.href.startsWith("/") ? (
                        <Link
                          href={`/${locale}${link.href}`}
                          className={LINK}
                        >
                          {link.label}
                        </Link>
                      ) : (
                        // Section anchors: from a footer page these have to
                        // navigate home first, not sit on a dead `#hash`.
                        <AnchorLink
                          locale={locale}
                          hash={link.href}
                          className={LINK}
                        >
                          {link.label}
                        </AnchorLink>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-hairline pt-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.875rem] text-muted">
            <span>
              © {new Date().getFullYear()} Fresh Express. {d.footer.rights}
            </span>
            {CONTACT.phones.map((phone) => (
              <a
                key={phone}
                // tel: needs the bare digits, not the display formatting.
                href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                className="whitespace-nowrap transition-colors hover:text-body"
              >
                <Token value={phone} />
              </a>
            ))}
            <a
              href={`mailto:${CONTACT.email}`}
              className="transition-colors hover:text-body"
            >
              <Token value={CONTACT.email} />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <ul className="flex items-center gap-1" aria-label={d.footer.social}>
              {SOCIALS.map((s) => {
                const disabled = isToken(s.href);
                const className =
                  "grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-ink/6 hover:text-body dark:hover:bg-white/10";
                const icon = (
                  <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
                    <path d={s.d} />
                  </svg>
                );

                return (
                  <li key={s.name}>
                    {disabled ? (
                      <span
                        className={`${className} cursor-not-allowed opacity-40`}
                        title={`${s.name} — ${d.common.placeholder}`}
                        aria-label={`${s.name} — ${d.common.placeholder}`}
                        role="img"
                      >
                        {icon}
                      </span>
                    ) : (
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.name}
                        className={className}
                      >
                        {icon}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>

            <LangSwitcher locale={locale} label={d.common.language} />
          </div>
        </div>
      </div>
    </footer>
  );
}
