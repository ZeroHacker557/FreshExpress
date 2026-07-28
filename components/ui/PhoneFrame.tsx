import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Device shell for every app mockup on the site.
 * The screen content is a slot so the same frame is reused by the static
 * screenshots and by the live AI chat demo.
 */
export function PhoneFrame({
  children,
  className,
  screenClassName,
}: {
  children: ReactNode;
  className?: string;
  screenClassName?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[9/19.5] w-full rounded-[2.75rem] bg-[#141c18] p-[0.55rem]",
        "shadow-phone ring-1 ring-white/10",
        className,
      )}
    >
      {/* side buttons */}
      <span
        aria-hidden
        className="absolute top-[18%] -left-[3px] h-12 w-[3px] rounded-l bg-[#2a332e]"
      />
      <span
        aria-hidden
        className="absolute top-[30%] -right-[3px] h-16 w-[3px] rounded-r bg-[#2a332e]"
      />

      <div
        className={cn(
          "relative h-full w-full overflow-hidden rounded-[2.25rem] bg-cream",
          screenClassName,
        )}
      >
        {/* dynamic island */}
        <span
          aria-hidden
          className="absolute top-2 left-1/2 z-30 h-[1.15rem] w-[5.5rem] -translate-x-1/2 rounded-full bg-[#141c18]"
        />
        {children}
      </div>
    </div>
  );
}

/** iOS-style status bar. Purely decorative. */
export function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex h-9 items-center justify-between px-5 pt-1 text-[0.625rem] font-semibold",
        dark ? "text-cream" : "text-ink",
      )}
    >
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <svg viewBox="0 0 18 12" className="h-2.5 w-4" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" opacity=".35" />
        </svg>
        <svg viewBox="0 0 26 12" className="h-2.5 w-6" fill="none">
          <rect
            x="0.5"
            y="0.5"
            width="21"
            height="11"
            rx="3.5"
            stroke="currentColor"
            opacity=".45"
          />
          <rect x="2" y="2" width="15" height="8" rx="2" fill="currentColor" />
          <path
            d="M23.5 4v4c1.2-.4 2-1.1 2-2s-.8-1.6-2-2Z"
            fill="currentColor"
            opacity=".45"
          />
        </svg>
      </span>
    </div>
  );
}

/** Bottom tab bar. `active` picks the highlighted tab. */
export function TabBar({
  active = 0,
  dark = false,
}: {
  active?: number;
  dark?: boolean;
}) {
  const icons = [
    "M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1v-8Z",
    "M12 3.5 13.9 9l5.6.2-4.4 3.5 1.6 5.4L12 15l-4.7 3.1 1.6-5.4L4.5 9.2 10.1 9 12 3.5Z",
    "M5 7h14l-1.4 10.2a2 2 0 0 1-2 1.8H8.4a2 2 0 0 1-2-1.8L5 7Zm3.5 0a3.5 3.5 0 1 1 7 0",
    "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4 0-7 2.2-7 5v1h14v-1c0-2.8-3-5-7-5Z",
  ];

  return (
    <div
      aria-hidden
      className={cn(
        "absolute inset-x-0 bottom-0 flex items-center justify-around border-t px-2 pt-2.5 pb-5",
        dark
          ? "border-white/10 bg-[#0d1a13]/95 backdrop-blur"
          : "border-ink/6 bg-paper/95 backdrop-blur",
      )}
    >
      {icons.map((d, i) => (
        <span
          key={i}
          className={cn(
            "grid size-8 place-items-center rounded-xl",
            i === active
              ? "bg-green/12 text-green-deep"
              : dark
                ? "text-cream/35"
                : "text-ink/25",
          )}
        >
          <svg viewBox="0 0 24 24" className="size-4.5" fill="currentColor">
            <path d={d} />
          </svg>
        </span>
      ))}
    </div>
  );
}
