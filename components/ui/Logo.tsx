import { cn } from "@/lib/cn";

/**
 * PLACEHOLDER wordmark — {{LOGO_PATH}}.
 *
 * Traced from the mark on the hero packaging shot (orange carrot, green
 * "Fresh", orange "Express") so the header and the hero read as one brand.
 * Replace with the real logo SVG (light + dark variants) when it is supplied,
 * keeping the same bounding box so nothing else has to move.
 */
export function Logo({
  className,
  tone = "auto",
}: {
  className?: string;
  tone?: "auto" | "light";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 select-none",
        tone === "light" ? "text-cream" : "text-ink dark:text-cream",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-7 shrink-0" aria-hidden>
        {/* root */}
        <path
          d="M12 22.5c-1.9 0-6.2-8.8-6.2-11.8C5.8 8.6 8.6 7.1 12 7.1s6.2 1.5 6.2 3.6c0 3-4.3 11.8-6.2 11.8Z"
          fill="var(--color-citrus)"
        />
        <path
          d="M14.4 7.4c1.5.6 2.4 1.7 2.4 3.3 0 2.7-3.4 10-5.3 11.7 2.6-.6 6.7-9 6.7-11.7 0-1.7-1.6-2.9-3.8-3.3Z"
          fill="#d9611a"
        />
        {/* tops */}
        <g fill="var(--color-green)">
          <path d="M12 7.4c-2.3-2.3-2.6-4.4-2-6 1.8.9 2.6 2.9 2 6Z" />
          <path d="M12 7.4C9.6 6.4 7.5 6.6 6 7.9c1.7 1 3.8.9 6-.5Z" />
          <path d="M12 7.4c2.4-1 4.5-.8 6 .5-1.7 1-3.8.9-6-.5Z" />
        </g>
      </svg>

      <span className="font-display text-[1.0625rem] leading-none font-semibold tracking-[-0.03em]">
        <span className="text-green-deep dark:text-green">Fresh</span>
        <span className="text-citrus-ink dark:text-citrus"> Express</span>
      </span>
    </span>
  );
}
