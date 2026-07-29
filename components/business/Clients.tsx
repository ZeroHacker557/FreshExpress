import type { Dict } from "@/content/i18n";
import type { Locale } from "@/content/site";
import { BUSINESS_TYPES } from "@/content/business-types";
import { PARTNERS } from "@/content/site";
import Image from "next/image";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Who we supply. The types answer "do you work with someone like me?", the
 * logo row below answers "and can you prove it?".
 */
export function Clients({ d, locale }: { d: Dict; locale: Locale }) {
  const c = d.business.clients;
  const row = [...PARTNERS, ...PARTNERS];

  return (
    <Section id="clients" tone="paper">
      <div className="container-page">
        <SectionHeader eyebrow={c.eyebrow} title={c.title} sub={c.sub} />

        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {BUSINESS_TYPES.map((type, i) => (
            <Reveal key={type.id} index={i} className="h-full">
              <li className="flex h-full items-center gap-3 rounded-2xl bg-cream px-5 py-4 ring-1 ring-ink/6 dark:bg-white/6 dark:ring-white/10">
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center rounded-xl bg-green/12 text-green-deep dark:text-green"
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
                <span className="text-[0.9375rem] font-medium text-body">
                  {type[locale]}
                </span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>

      {/* Proof: the brands already on our delivery round. */}
      <div
        className="relative mt-12 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <ul className="marquee-track flex w-max items-center gap-4" aria-hidden>
          {row.map((partner, i) => (
            <li
              key={`${partner.name}-${i}`}
              className="grid h-20 w-36 shrink-0 place-items-center overflow-hidden rounded-2xl bg-paper ring-1 ring-ink/6 dark:bg-white/8 dark:ring-white/10"
            >
              {partner.logo ? (
                <span className="relative h-full w-full">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    fill
                    sizes="144px"
                    className="object-contain p-3"
                  />
                </span>
              ) : (
                <span className="font-display px-3 text-center text-[0.875rem] leading-tight font-semibold tracking-tight text-ink/70 dark:text-cream/70">
                  {partner.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
