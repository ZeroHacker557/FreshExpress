import type { Dict } from "@/content/i18n";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const line = {
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

/* Six marks drawn for this section: one supplier, volume pricing, paperwork,
   morning delivery, freshness control, a named manager. */
const ICONS = [
  // one number, one account
  <svg key="one" viewBox="0 0 40 40" className="size-9" aria-hidden>
    <rect x="5" y="8" width="30" height="24" rx="5" {...line} />
    <path d="M5 16h30" {...line} />
    <circle cx="12" cy="24" r="2.4" fill="var(--color-citrus)" />
  </svg>,
  // volume pricing
  <svg key="price" viewBox="0 0 40 40" className="size-9" aria-hidden>
    <path d="M6 30h6V20H6zM17 30h6V13h-6zM28 30h6V6h-6z" {...line} />
    <path
      d="M8 15 20 8l12-4"
      stroke="var(--color-citrus)"
      strokeWidth="2.4"
      strokeLinecap="round"
      fill="none"
    />
  </svg>,
  // paperwork
  <svg key="docs" viewBox="0 0 40 40" className="size-9" aria-hidden>
    <path d="M11 5h13l7 7v23a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" {...line} />
    <path d="M24 5v7h7" {...line} />
    <path
      d="m15 25 3 3 7-7"
      stroke="var(--color-lime)"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>,
  // morning delivery
  <svg key="morning" viewBox="0 0 40 40" className="size-9" aria-hidden>
    <path d="M4 28h32" {...line} />
    <path d="M11 28a9 9 0 0 1 18 0" {...line} />
    <path d="M20 8v4M8 13l3 3M32 13l-3 3" {...line} />
    <circle cx="20" cy="28" r="3" fill="var(--color-citrus)" />
  </svg>,
  // freshness control
  <svg key="fresh" viewBox="0 0 40 40" className="size-9" aria-hidden>
    <path d="M20 5c9 3 13 8 13 15 0 9-6 14-13 15C13 34 7 29 7 20c0-7 4-12 13-15Z" {...line} />
    <path
      d="m14 21 4 4 8-9"
      stroke="var(--color-lime)"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>,
  // named manager
  <svg key="manager" viewBox="0 0 40 40" className="size-9" aria-hidden>
    <circle cx="20" cy="14" r="6.5" {...line} />
    <path d="M7 34c0-6.5 5.8-10 13-10s13 3.5 13 10" {...line} />
    <circle cx="30" cy="10" r="3.5" fill="var(--color-citrus)" />
  </svg>,
];

export function WhyUs({ d }: { d: Dict }) {
  const w = d.business.why;

  return (
    <Section id="why" tone="cream">
      <div className="container-page">
        <SectionHeader eyebrow={w.eyebrow} title={w.title} />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {w.items.map((item, i) => (
            <Reveal key={item.title} index={i} className="h-full">
              <article className="flex h-full flex-col rounded-card bg-surface-raised p-6 ring-1 ring-ink/6 transition-shadow duration-300 ease-(--ease-brand) hover:shadow-soft dark:ring-white/8">
                <span className="text-green-deep dark:text-green">
                  {ICONS[i % ICONS.length]}
                </span>
                <h3 className="font-display mt-5 text-[1.0625rem] leading-tight font-semibold tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                  {item.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
