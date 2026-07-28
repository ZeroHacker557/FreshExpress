import type { ReactNode } from "react";
import type { Dict } from "@/content/i18n";
import { METRICS, PAYMENTS } from "@/content/site";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Token } from "@/components/ui/Token";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ *
 *  Icons — drawn for this brand. Two-tone: green line work plus one
 *  solid accent shape. Deliberately not outline-icons-in-a-circle.
 * ------------------------------------------------------------------ */

const ICON = "size-10";
const line = {
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

function IconSpeed() {
  return (
    <svg viewBox="0 0 40 40" className={ICON} aria-hidden>
      <path d="M6 27a15 15 0 1 1 28 0" {...line} />
      <path d="M6 27h5M29 27h5M20 12v3" {...line} />
      <path d="M20 27 27 18" stroke="var(--color-citrus)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="20" cy="27" r="2.6" fill="var(--color-citrus)" />
    </svg>
  );
}

function IconTracking() {
  return (
    <svg viewBox="0 0 40 40" className={ICON} aria-hidden>
      <path d="M6 32c4-9 10-9 14-14" {...line} strokeDasharray="1 5" />
      <path
        d="M27 5c4.4 0 8 3.5 8 7.9 0 5.6-8 13.1-8 13.1s-8-7.5-8-13.1C19 8.5 22.6 5 27 5Z"
        {...line}
      />
      <circle cx="27" cy="13" r="3" fill="var(--color-lime)" />
      <circle cx="6" cy="32" r="3" fill="currentColor" />
    </svg>
  );
}

function IconFresh() {
  return (
    <svg viewBox="0 0 40 40" className={ICON} aria-hidden>
      <path d="M33 7c0 13-7 20-17 20H8C8 15 16 7 33 7Z" {...line} />
      <path d="M6 34c2.5-8.5 7.5-14.5 15-18" {...line} />
      <path
        d="m16 18 3.5 3.5L28 13"
        stroke="var(--color-citrus)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function IconPayments() {
  return (
    <svg viewBox="0 0 40 40" className={ICON} aria-hidden>
      <rect x="4" y="10" width="26" height="17" rx="4" {...line} />
      <path d="M4 16h26" {...line} />
      <circle cx="29" cy="27" r="7" fill="var(--color-lime)" />
      <path
        d="M29 23.5v7M26.5 26h5"
        stroke="var(--color-green-ink)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconSupport() {
  return (
    <svg viewBox="0 0 40 40" className={ICON} aria-hidden>
      <path
        d="M7 10a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4H17l-7 6v-6a3 3 0 0 1-3-3V10Z"
        {...line}
      />
      <circle cx="15" cy="15.5" r="1.9" fill="currentColor" />
      <circle cx="21" cy="15.5" r="1.9" fill="var(--color-citrus)" />
      <circle cx="27" cy="15.5" r="1.9" fill="currentColor" />
    </svg>
  );
}

function IconLoyalty() {
  return (
    <svg viewBox="0 0 40 40" className={ICON} aria-hidden>
      <path
        d="M20 4 25 8h6l2 6 4 3-3 5 1 7-6 2-3 5-6-3-6 3-3-5-6-2 1-7-3-5 4-3 2-6h6l5-4Z"
        {...line}
      />
      <circle cx="16" cy="18" r="2.4" fill="var(--color-lime)" />
      <circle cx="24" cy="26" r="2.4" fill="var(--color-lime)" />
      <path
        d="m16 26 8-8"
        stroke="var(--color-citrus)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 *  Live visuals inside the two wide cards
 * ------------------------------------------------------------------ */

function RouteVisual({ etaLabel, courier }: { etaLabel: string; courier: string }) {
  return (
    <div className="relative mt-5 h-24 sm:h-30 overflow-hidden rounded-2xl bg-cream ring-1 ring-ink/6 dark:bg-white/5">
      <svg viewBox="0 0 320 144" className="h-full w-full" aria-hidden>
        <g stroke="var(--color-ink)" strokeOpacity=".07" strokeWidth="8">
          <path d="M-10 44h340M-10 108h340M74 -10v164M226 -10v164" />
        </g>
        <path
          d="M26 122C26 86 96 92 120 66S212 40 296 22"
          stroke="var(--color-green)"
          strokeOpacity=".45"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="1 8"
          fill="none"
        />
        <path
          d="M26 122C26 96 74 98 104 78"
          stroke="var(--color-green)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="26" cy="122" r="5" fill="var(--color-green-deep)" />
        <circle
          cx="296"
          cy="22"
          r="7"
          fill="var(--color-paper)"
          stroke="var(--color-green)"
          strokeWidth="3"
        />
      </svg>

      <span className="absolute top-[52%] left-[31%] flex size-4 items-center justify-center">
        <span className="absolute size-4 animate-ping rounded-full bg-green/40" />
        <span className="size-2.5 rounded-full bg-green ring-2 ring-paper dark:ring-surface-raised" />
      </span>

      <div className="absolute right-3 bottom-3 rounded-xl bg-paper/95 px-3 py-2 shadow-soft ring-1 ring-ink/6 backdrop-blur dark:bg-surface-raised/95">
        <p className="text-[0.6875rem] text-muted">{etaLabel}</p>
        <p className="font-display text-[1rem] leading-none font-semibold tracking-tight text-green-deep dark:text-green">
          <Token value={METRICS.eta} />
        </p>
      </div>

      <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-xl bg-paper/95 px-3 py-2 shadow-soft ring-1 ring-ink/6 backdrop-blur dark:bg-surface-raised/95">
        <span className="size-1.5 rounded-full bg-green" />
        <span className="text-[0.6875rem] font-medium text-body">{courier}</span>
      </div>
    </div>
  );
}

function PaymentChips() {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {PAYMENTS.map((p) => (
        <li
          key={p}
          className="rounded-xl bg-cream px-3.5 py-2 text-[0.8125rem] font-medium text-body ring-1 ring-ink/6 dark:bg-white/6 dark:ring-white/10"
        >
          {p}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */

function Card({
  title,
  text,
  icon,
  className,
  index,
  children,
}: {
  title: string;
  text: string;
  icon: ReactNode;
  className?: string;
  index: number;
  children?: ReactNode;
}) {
  return (
    <Reveal index={index} className={cn(className, "h-full")}>
      <article className="flex h-full flex-col rounded-card bg-surface-raised p-5 ring-1 sm:p-6 ring-ink/6 transition-shadow duration-300 ease-(--ease-brand) hover:shadow-soft dark:ring-white/8">
        <span className="text-green-deep dark:text-green">{icon}</span>
        <h3 className="font-display mt-4 text-[1.1875rem] leading-tight font-semibold tracking-[-0.02em]">
          {title}
        </h3>
        <p className="mt-2.5 max-w-[42ch] text-[0.9375rem] leading-relaxed text-muted">
          {text}
        </p>
        {children}
      </article>
    </Reveal>
  );
}

export function Features({ d }: { d: Dict }) {
  const f = d.features.items;

  return (
    <Section id="features" tone="cream">
      <div className="container-page">
        <SectionHeader eyebrow={d.features.eyebrow} title={d.features.title} />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card index={0} title={f.speed.title} text={f.speed.text} icon={<IconSpeed />} />
          <Card
            index={1}
            className="sm:col-span-2"
            title={f.tracking.title}
            text={f.tracking.text}
            icon={<IconTracking />}
          >
            <RouteVisual
              etaLabel={f.tracking.mapEta}
              courier={f.tracking.mapCourier}
            />
          </Card>
          <Card index={2} title={f.fresh.title} text={f.fresh.text} icon={<IconFresh />} />
          <Card
            index={3}
            className="sm:col-span-2"
            title={f.payments.title}
            text={f.payments.text}
            icon={<IconPayments />}
          >
            <PaymentChips />
          </Card>
          <Card
            index={4}
            title={f.support.title}
            text={f.support.text}
            icon={<IconSupport />}
          />
          <Card
            index={5}
            title={f.loyalty.title}
            text={f.loyalty.text}
            icon={<IconLoyalty />}
          />
        </div>
      </div>
    </Section>
  );
}
