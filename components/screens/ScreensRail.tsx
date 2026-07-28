"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

/**
 * Horizontal rail of app screens.
 *
 * Native scrolling with snap points, so it works with touch, trackpad, a
 * scrollbar and the keyboard — the rail itself is focusable and scrollable
 * with the arrow keys. Pointer dragging is layered on top for mouse users.
 *
 * The track is `w-max mx-auto`: when the screens are narrower than the
 * viewport (wide desktops, or a browser zoomed to 80–90%) they centre instead
 * of sticking to the left edge; when they are wider, the auto margins collapse
 * to zero and normal scrolling takes over. The drag hint and the progress bar
 * only appear when there is actually something to scroll.
 */
export function ScreensRail({
  children,
  label,
  hint,
}: {
  children: ReactNode;
  label: string;
  hint: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [scrollable, setScrollable] = useState(false);
  const drag = useRef<{ x: number; left: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setScrollable(max > 1);
      setProgress(max > 1 ? el.scrollLeft / max : 0);
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    // Browser zoom fires `resize` but not always a useful RO entry, so listen
    // to both rather than relying on either one alone.
    window.addEventListener("resize", update);

    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);

    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      ro.disconnect();
    };
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !scrollable) return;
    const el = ref.current;
    if (!el) return;
    drag.current = { x: e.clientX, left: el.scrollLeft };
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !drag.current) return;
    el.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el?.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    drag.current = null;
  };

  return (
    <div className="mt-10">
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={scrollable ? 0 : -1}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="no-scrollbar snap-x snap-mandatory overflow-x-auto scroll-smooth px-6 pb-2 md:px-8 xl:px-12"
      >
        <div className="mx-auto flex w-max gap-5">{children}</div>
      </div>

      {scrollable ? (
        <div className="container-page mt-6 flex items-center gap-5">
          <div className="h-[3px] w-full max-w-md overflow-hidden rounded-full bg-ink/10 dark:bg-white/12">
            <div
              className="h-full rounded-full bg-green transition-[width] duration-150 ease-out"
              style={{ width: `${12 + progress * 88}%` }}
            />
          </div>
          <p className="flex shrink-0 items-center gap-2 text-[0.8125rem] text-muted">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
              <path
                d="M4 12h16m0 0-5-5m5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {hint}
          </p>
        </div>
      ) : null}
    </div>
  );
}
