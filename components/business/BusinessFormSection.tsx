import type { Dict } from "@/content/i18n";
import type { Locale } from "@/content/site";
import { CONTACT } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { BusinessForm } from "./BusinessForm";

/** Closing block: the pitch one last time, with the form beside it. */
export function BusinessFormSection({
  d,
  locale,
}: {
  d: Dict;
  locale: Locale;
}) {
  const c = d.business.finalCta;

  return (
    <Section id="form" tone="cream">
      <div className="container-page">
        <div className="grid overflow-hidden rounded-card-lg shadow-soft ring-1 ring-ink/6 lg:grid-cols-2 dark:ring-white/8">
          <Reveal className="h-full">
            <div className="relative flex h-full flex-col justify-center overflow-hidden bg-green-ink p-7 text-cream sm:p-9 lg:p-10">
              <h2 className="font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-semibold tracking-[-0.03em]">
                {c.title}
              </h2>
              <p className="mt-4 max-w-[42ch] text-[1rem] leading-relaxed text-cream/75">
                {c.sub}
              </p>

              <dl className="mt-8 space-y-3 border-t border-white/15 pt-6">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <dt className="text-[0.8125rem] text-cream/70">
                    {d.pages.contact.phonesLabel}
                  </dt>
                  <dd className="flex flex-wrap gap-x-4">
                    {CONTACT.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                        className="text-[0.9375rem] font-medium whitespace-nowrap underline decoration-lime/40 underline-offset-4 transition-colors hover:decoration-lime"
                      >
                        {phone}
                      </a>
                    ))}
                  </dd>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <dt className="text-[0.8125rem] text-cream/70">
                    {d.pages.contact.emailLabel}
                  </dt>
                  <dd>
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="text-[0.9375rem] font-medium underline decoration-lime/40 underline-offset-4 transition-colors hover:decoration-lime"
                    >
                      {CONTACT.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <div className="bg-surface-raised p-7 sm:p-9 lg:p-10">
            <BusinessForm d={d} locale={locale} />
          </div>
        </div>
      </div>
    </Section>
  );
}
