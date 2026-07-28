import type { Dict } from "@/content/i18n";
import type { Locale } from "@/content/site";
import { BUSINESS_TYPES } from "@/content/business-types";
import { Eyebrow, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Carrot, Herb, Lemon, Non } from "@/components/ui/Produce";
import { BusinessForm } from "./BusinessForm";

/**
 * Wholesale supply block. This is the B2B side of the company and is
 * deliberately independent of the consumer app: restaurants, cafés, hotels and
 * schools order their stock from us. The pitch sits on a deep-green panel with
 * the application form on the raised surface beside it.
 */
export function BusinessSupply({ d, locale }: { d: Dict; locale: Locale }) {
  const b = d.business;

  return (
    <Section id="business" tone="cream">
      <div className="container-page">
        <Reveal>
          <div className="grid overflow-hidden rounded-card-lg shadow-soft ring-1 ring-ink/6 lg:grid-cols-2 dark:ring-white/8">
            {/* pitch */}
            <div className="relative overflow-hidden bg-green-ink p-6 text-cream sm:p-9 lg:p-10">
              <div
                aria-hidden
                className="absolute -top-24 -right-20 size-80 rounded-full opacity-50 blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, color-mix(in oklab, var(--color-lime) 30%, transparent) 0%, transparent 65%)",
                }}
              />
              <div aria-hidden className="pointer-events-none absolute inset-0">
                <Carrot
                  className="floaty absolute -right-6 bottom-28 size-16 opacity-25"
                  style={{ animationDelay: "-1.6s" }}
                />
                <Herb
                  className="floaty absolute right-12 -bottom-4 size-14 opacity-20"
                  style={{ animationDelay: "-3.8s" }}
                />
                <Lemon
                  className="floaty absolute -left-5 bottom-10 size-12 opacity-20"
                  style={{ animationDelay: "-2.4s" }}
                />
              </div>

              <div className="relative">
                <Eyebrow tone="lime">{b.eyebrow}</Eyebrow>
                <h2 className="font-display mt-4 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-semibold tracking-[-0.03em]">
                  {b.title}
                </h2>
                <p className="mt-4 max-w-[46ch] text-[1rem] leading-relaxed text-cream/70">
                  {b.sub}
                </p>

                <ul className="mt-6 space-y-3.5">
                  {b.bullets.map((item) => (
                    <li key={item.title} className="flex gap-3.5">
                      <span
                        aria-hidden
                        className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-xl bg-lime/15 text-lime"
                      >
                        <svg viewBox="0 0 24 24" className="size-4" fill="none">
                          <path
                            d="m5 12.5 4.5 4.5L19 7.5"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span>
                        <span className="font-display block text-[1rem] font-semibold tracking-tight">
                          {item.title}
                        </span>
                        <span className="mt-1 block text-[0.9375rem] leading-relaxed text-cream/65">
                          {item.text}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Who we supply — spells out that this is not restaurants only. */}
                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="text-[0.75rem] font-medium tracking-[0.12em] text-cream/65 uppercase">
                    {b.clientsLabel}
                  </p>
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {BUSINESS_TYPES.map((type) => (
                      <li
                        key={type.id}
                        className="rounded-full bg-white/8 px-3.5 py-1.5 text-[0.8125rem] text-cream/80"
                      >
                        {type[locale]}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 flex items-center gap-2.5 rounded-xl bg-white/6 px-4 py-3 text-[0.8125rem] text-cream/70">
                  <Non className="size-5 shrink-0" />
                  {b.note}
                </p>
              </div>
            </div>

            {/* form */}
            <div className="bg-surface-raised p-6 sm:p-9 lg:p-10">
              <BusinessForm d={d} locale={locale} />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
