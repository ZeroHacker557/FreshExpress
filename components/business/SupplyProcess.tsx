import type { Dict } from "@/content/i18n";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";

/**
 * The supply process as a vertical timeline. Unlike the app's five steps this
 * is a commitment ladder — the reader is deciding whether to start a business
 * relationship, so each rung gets room to explain itself.
 */
export function SupplyProcess({ d }: { d: Dict }) {
  const h = d.business.howSupply;

  return (
    <Section id="how-supply" tone="paper">
      <div className="container-page">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Left column: header + steps */}
          <div>
            <SectionHeader eyebrow={h.eyebrow} title={h.title} />

            <ol className="mt-10">
              {h.steps.map((step, i) => {
                const last = i === h.steps.length - 1;

                return (
                  <Reveal key={step.title} index={i}>
                    <li className="relative flex gap-5 pb-8 last:pb-0 sm:gap-7">
                      {/* rail */}
                      <div className="flex flex-col items-center">
                        <span className="font-display grid size-11 shrink-0 place-items-center rounded-full bg-green-cta text-[0.9375rem] font-semibold text-white tabular-nums dark:bg-green dark:text-[#04150c]">
                          {i + 1}
                        </span>
                        {!last ? (
                          <span
                            aria-hidden
                            className="mt-2 w-px flex-1 bg-gradient-to-b from-green/40 to-green/5"
                          />
                        ) : null}
                      </div>

                      <div className="pt-1.5">
                        <h3 className="font-display text-[1.125rem] leading-tight font-semibold tracking-[-0.02em]">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  </Reveal>
                );
              })}
            </ol>
          </div>

          {/* Right column: image */}
          <Reveal index={1} className="flex justify-center">
            <Image
              src="/img/jarayon.png"
              alt="Jarayon"
              width={500}
              height={500}
              className="h-auto w-full max-w-sm rounded-3xl object-contain md:max-w-md"
            />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
