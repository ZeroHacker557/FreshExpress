import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getDict, isLocale } from "@/content/i18n";
import { CONTACT, DEFAULT_LOCALE } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { Token, isToken } from "@/components/ui/Token";
import { Button } from "@/components/ui/Button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDict(locale);
  return {
    title: d.pages.contact.title,
    description: d.pages.contact.intro,
    alternates: { canonical: `/${locale}/contact` },
  };
}

const SOCIALS = [
  { name: "Telegram", href: CONTACT.telegram },
  { name: "Instagram", href: CONTACT.instagram },
  { name: "YouTube", href: CONTACT.youtube },
];

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-hairline py-5">
      <p className="text-[0.75rem] font-medium tracking-[0.12em] text-muted uppercase">
        {label}
      </p>
      <div className="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-2">
        {children}
      </div>
    </div>
  );
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const p = getDict(locale).pages.contact;
  const path = isLocale(locale) ? locale : DEFAULT_LOCALE;

  const link =
    "text-[1.0625rem] font-medium text-body underline decoration-green/30 underline-offset-4 transition-colors hover:decoration-green";

  return (
    <article className="grain pt-40 pb-section lg:pt-46 lg:pb-section-lg">
      <div className="container-page max-w-3xl">
        <Reveal>
          <h1 className="text-d2">{p.title}</h1>
        </Reveal>
        <Reveal index={1}>
          <p className="text-lead mt-5 text-muted">{p.intro}</p>
        </Reveal>

        <Reveal index={2}>
          <div className="mt-10">
            <Row label={p.phonesLabel}>
              {CONTACT.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className={`${link} whitespace-nowrap`}
                >
                  {phone}
                </a>
              ))}
            </Row>

            <Row label={p.emailLabel}>
              <a href={`mailto:${CONTACT.email}`} className={link}>
                {CONTACT.email}
              </a>
            </Row>

            <Row label={p.socialsLabel}>
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link}
                >
                  {s.name}
                </a>
              ))}
            </Row>

            <Row label={p.addressLabel}>
              {isToken(CONTACT.address) ? (
                <Token value={CONTACT.address} />
              ) : (
                <span className="text-[1.0625rem] text-body">{CONTACT.address}</span>
              )}
            </Row>
          </div>
        </Reveal>

        <Reveal index={3}>
          <section className="mt-12 rounded-card bg-green-ink p-8 text-cream lg:p-10">
            <h2 className="font-display text-[1.375rem] leading-tight font-semibold tracking-[-0.03em]">
              {p.businessTitle}
            </h2>
            <p className="mt-3 max-w-[52ch] text-[0.9375rem] leading-relaxed text-cream/70">
              {p.businessText}
            </p>
            <Button href={`/${path}/business#form`} variant="lime" className="mt-6">
              {p.businessCta}
            </Button>
          </section>
        </Reveal>
      </div>
    </article>
  );
}
