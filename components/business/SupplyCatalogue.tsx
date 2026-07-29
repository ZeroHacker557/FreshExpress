import type { Dict } from "@/content/i18n";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";
import { Herb } from "@/components/ui/Produce";

/** One mark per row of the catalogue, in the same order as the copy. */
const ICONS = [
  "/img/icons/meva-sabzavot.png",
  "/img/icons/goshtvabaliq.png",
  "/img/icons/sut-mahsulotlari.png",
  "/img/icons/nonvaun-mahsulotlari.png",
  "/img/icons/bakaleya.png",
  "/img/icons/ichimliklar.png",
  "/img/icons/uy-rozgor-va-tozalash.png",
];

export function SupplyCatalogue({ d }: { d: Dict }) {
  const s = d.business.supply;

  return (
    <Section id="supply" tone="cream">
      <div className="container-page">
        <SectionHeader eyebrow={s.eyebrow} title={s.title} sub={s.sub} />

        <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {s.items.map((item, i) => {
            const iconSrc = ICONS[i];
            const last = i === s.items.length - 1;

            return (
              <Reveal key={item.title} index={i} className="h-full">
                <article
                  className={
                    last
                      ? "flex h-full flex-col rounded-card bg-green-ink p-6 text-cream"
                      : "flex h-full flex-col rounded-card bg-surface-raised p-6 ring-1 ring-ink/6 transition-shadow duration-300 ease-(--ease-brand) hover:shadow-soft dark:ring-white/8"
                  }
                >
                  {iconSrc ? (
                    <Image
                      src={iconSrc}
                      alt={item.title}
                      width={64}
                      height={64}
                      className="size-16 shrink-0 object-contain"
                    />
                  ) : (
                    <Herb className="size-16 shrink-0" />
                  )}
                  <h3 className="font-display mt-5 text-[1.0625rem] leading-tight font-semibold tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p
                    className={
                      last
                        ? "mt-2 text-[0.9375rem] leading-relaxed text-cream/70"
                        : "mt-2 text-[0.9375rem] leading-relaxed text-muted"
                    }
                  >
                    {item.text}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
