import { cn } from "@/lib/cn";

/**
 * QR card shown on desktop, where a store badge tap is useless.
 * `svg` is generated on the server by lib/qr.ts.
 */
export function QrCard({
  svg,
  title,
  hint,
  tone = "light",
  className,
}: {
  svg: string;
  title: string;
  hint?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3.5 rounded-2xl p-3",
        tone === "light"
          ? "bg-surface-raised shadow-soft ring-1 ring-ink/6 dark:ring-white/10"
          : "bg-white/10 ring-1 ring-white/15 backdrop-blur",
        className,
      )}
    >
      <div
        className={cn(
          "size-16 shrink-0 rounded-xl bg-cream p-1.5",
          "[&_svg]:h-full [&_svg]:w-full",
        )}
        // The SVG is generated from a static, trusted URL in content/site.ts.
        dangerouslySetInnerHTML={{ __html: svg }}
        aria-hidden
      />
      <div className="leading-tight">
        <p
          className={cn(
            "text-[0.875rem] font-semibold",
            tone === "light" ? "text-body" : "text-cream",
          )}
        >
          {title}
        </p>
        {hint ? (
          <p
            className={cn(
              "mt-1 text-[0.75rem]",
              tone === "light" ? "text-muted" : "text-cream/60",
            )}
          >
            {hint}
          </p>
        ) : null}
      </div>
    </div>
  );
}
