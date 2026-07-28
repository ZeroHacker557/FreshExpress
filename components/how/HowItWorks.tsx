import type { Dict } from "@/content/i18n";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Carrot, Non, Tomato } from "@/components/ui/Produce";

const ICONS = [Tomato, Non, Carrot];
/** Each step sits a little lower than the last — the row is never a flat line. */
const OFFSETS = ["lg:mt-0", "lg:mt-8", "lg:mt-16"];

export function HowItWorks({ d }: { d: Dict }) {
  return (
    <Section id="how" tone="paper">
      <div className="container-page">
        <SectionHeader eyebrow={d.how.eyebrow} title={d.how.title} />

        <div className="relative mt-12">
          {/* hand-drawn connector */}
          <svg
            aria-hidden
            viewBox="0 0 1000 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-10 hidden h-56 w-full text-green/35 lg:block"
          >
            <path
              d="M90 24C260 6 300 96 420 104s180-64 330-46 140 96 160 128"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="2 12"
              fill="none"
            />
          </svg>

          <ol className="relative grid gap-12 lg:grid-cols-3 lg:gap-10">
            {d.how.steps.map((step, i) => {
              const Icon = ICONS[i];
              return (
                <Reveal key={step.title} index={i} className={OFFSETS[i]}>
                  <li className="relative">
                    <div className="flex items-center gap-4">
                      {/* Solid brand green, not a tint: at 25% the numerals
                          dropped to 1.3:1 and failed AA for large text. */}
                      <span className="font-display text-[3.5rem] leading-none font-semibold tracking-[-0.05em] text-green tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Icon className="size-12 shrink-0 drop-shadow-[0_12px_20px_rgb(14_27_20/0.15)]" />
                    </div>

                    <h3 className="font-display mt-5 text-[1.5rem] leading-tight font-semibold tracking-[-0.03em]">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[38ch] text-[0.9375rem] leading-relaxed text-muted">
                      {step.text}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </Section>
  );
}
