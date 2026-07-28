import { cn } from "@/lib/cn";

const IS_TOKEN = /^\{\{.+\}\}$/;

/** True when a content value is still an unfilled `{{PLACEHOLDER}}`. */
export function isToken(value: string) {
  return IS_TOKEN.test(value);
}

/**
 * Renders a content value, and marks it visibly when it is still a
 * `{{PLACEHOLDER}}`. Nothing on this site invents a rating, a download count
 * or a review — unsupplied values show up as an obvious dashed chip instead,
 * so no unverified number can quietly ship.
 */
export function Token({
  value,
  className,
  tone = "light",
}: {
  value: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  if (!IS_TOKEN.test(value)) return <>{value}</>;

  return (
    <span
      className={cn(
        "inline-block rounded-md border border-dashed px-1.5 py-0.5 align-middle",
        "font-mono text-[0.6em] leading-tight tracking-tight",
        tone === "dark"
          ? "border-cream/40 text-cream/75"
          : "border-ink/30 text-ink/65 dark:border-cream/30 dark:text-cream/70",
        className,
      )}
      title="Placeholder — see README.md"
    >
      {value.slice(2, -2)}
    </span>
  );
}
