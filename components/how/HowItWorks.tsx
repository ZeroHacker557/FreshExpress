import type { Dict } from "@/content/i18n";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Five ordered steps. With five columns there is no room for the produce
 * marks the three-step version carried — the numerals now do the work, and a
 * connector line ties them into one sequence.
 */
export function HowItWorks({ d }: { d: Dict }) {
  const steps = d.how.steps;

  return (
    <Section id="how" tone="paper">
      <div className="container-page">
        <SectionHeader eyebrow={d.how.eyebrow} title={d.how.title} />

        <div className="relative mt-10">
          {/* hand-drawn connector, threaded behind the numerals */}
          <svg
            aria-hidden
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-7 hidden h-10 w-full text-green/30 lg:block"
          >
            <path
              d="M70 30c120-26 180 30 290 22s180-40 300-22 200 26 270 8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="2 12"
              fill="none"
            />
          </svg>

          <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {steps.map((step, i) => (
              <Reveal key={step.title} index={i}>
                <li className="relative">
                  <span className="font-display block text-[2.75rem] leading-none font-semibold tracking-[-0.05em] text-green tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h3 className="font-display mt-4 text-[1.125rem] leading-tight font-semibold tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[34ch] text-[0.9375rem] leading-relaxed text-muted">
                    {step.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
