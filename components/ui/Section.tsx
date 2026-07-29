import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function Eyebrow({
  children,
  tone = "green",
  className,
}: {
  children: ReactNode;
  tone?: "green" | "lime";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[0.8125rem] font-medium tracking-[0.14em] uppercase",
        tone === "green" ? "text-green-deep dark:text-green" : "text-lime",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          tone === "green" ? "bg-citrus" : "bg-lime",
        )}
      />
      {children}
    </span>
  );
}

/**
 * Section shell. `align="start"` is the default on purpose — the site is
 * deliberately left-aligned and asymmetric; centring is opt-in.
 */
export function SectionHeader({
  eyebrow,
  title,
  sub,
  tone = "green",
  align = "start",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  sub?: string;
  tone?: "green" | "lime";
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "max-w-2xl",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal>
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </Reveal>
      ) : null}
      <Reveal index={1}>
        <h2 className="text-d2">{title}</h2>
      </Reveal>
      {sub ? (
        <Reveal index={2}>
          <p
            className={cn(
              "text-lead max-w-[60ch]",
              tone === "lime" ? "text-cream/70" : "text-muted",
            )}
          >
            {sub}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
  tone = "cream",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "cream" | "paper" | "deep" | "green";
}) {
  const tones = {
    cream: "bg-surface text-body grain",
    paper: "bg-surface-raised text-body",
    deep: "bg-green-ink text-cream dark:bg-[#06120c]",
    green: "bg-green-cta text-white",
  } as const;

  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-32 py-section lg:py-section-lg",
        tones[tone],
        className,
      )}
    >
      {children}
    </section>
  );
}
