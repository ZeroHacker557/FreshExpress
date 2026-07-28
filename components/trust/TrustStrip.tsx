import Image from "next/image";
import type { Dict } from "@/content/i18n";
import { PARTNERS } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Partner marquee: the restaurants and businesses we supply.
 *
 * Every logo sits on the same neutral tile so eleven brands with eleven
 * different backgrounds still read as one row. Partners whose artwork has not
 * arrived yet fall back to their name on an identical tile.
 */
export function TrustStrip({ d }: { d: Dict }) {
  const row = [...PARTNERS, ...PARTNERS];

  return (
    <section className="border-y border-hairline bg-surface-raised py-10">
      <div className="container-page">
        <Reveal>
          <p className="text-center text-[0.8125rem] tracking-[0.02em] text-muted">
            {d.trust.line}
          </p>
        </Reveal>
      </div>

      <div
        className="relative mt-7 overflow-hidden"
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
    </section>
  );
}
