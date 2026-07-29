import type { Dict } from "@/content/i18n";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import Image from "next/image";

export function AboutSupply({ d }: { d: Dict }) {
  const a = d.business.about;

  return (
    <Section id="about-supply" tone="paper">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-card-lg bg-green-ink p-8 text-cream sm:p-10 lg:p-14">
            <div
              aria-hidden
              className="absolute -top-32 -left-24 size-[30rem] rounded-full opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, color-mix(in oklab, var(--color-green) 45%, transparent) 0%, transparent 65%)",
              }}
            />

            <div className="relative grid items-center gap-8 md:grid-cols-[1fr_1fr] lg:gap-14">
              {/* Left: text */}
              <div>
                <Eyebrow tone="lime">{a.eyebrow}</Eyebrow>
                <h2 className="font-display mt-5 text-[clamp(1.5rem,2.6vw,2.125rem)] leading-tight font-semibold tracking-[-0.03em]">
                  {a.title}
                </h2>
                <div className="mt-6 space-y-4">
                  {a.body.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-[1rem] leading-relaxed text-cream/70"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Right: image */}
              <div className="flex justify-center">
                <Image
                  src="/img/Biz-haqimizda.png"
                  alt={a.title}
                  width={500}
                  height={500}
                  className="h-auto w-full max-w-xs rounded-2xl object-contain md:max-w-sm"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

