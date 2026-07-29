"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Dict } from "@/content/i18n";
import { PhoneFrame, StatusBar } from "@/components/ui/PhoneFrame";
import { Carrot, Herb, Lemon, Milk, Non, Pepper, Tomato } from "@/components/ui/Produce";
import { cn } from "@/lib/cn";

/**
 * The one "wow" moment on the page: a scripted voice conversation that records
 * itself, sends, answers and fills the basket, then loops to the next example.
 *
 * This is a mockup of the real Fresh Express app, so it is styled to match it
 * rather than the website: orange accent, assistant replies as plain grey text
 * with no bubble, user turns as orange pills, results as a horizontal row of
 * product cards. Its palette is therefore fixed — a screenshot of a phone does
 * not change when the site theme does.
 */

const EASE = [0.2, 0.8, 0.2, 1] as const;

/* The app's own palette, deliberately not the website's tokens. */
const APP = {
  screen: "#F1F2F4",
  surface: "#FFFFFF",
  accent: "#FF7A29",
  assistant: "#7C848C",
  ink: "#1F2429",
  field: "#EFF0F2",
};

/** step 0 recording · 1 sent · 2 thinking · 3 reply · 4 cards · 5 done */
const STEP_DELAYS: Record<number, number> = {
  1: 520,
  2: 1150,
  3: 950,
  4: 1400,
};

const PRODUCE = [Carrot, Tomato, Herb, Milk, Non, Lemon, Pepper];

function Waveform({ active, tone }: { active: boolean; tone: "accent" | "muted" }) {
  const reduced = useReducedMotion();
  const bars = [5, 9, 13, 7, 15, 10, 6, 12, 8];

  return (
    <span className="flex h-3.5 items-center gap-px" aria-hidden>
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="w-[2px] shrink-0 rounded-full"
          style={{ height: h, background: tone === "accent" ? APP.accent : "#B9BFC5" }}
          animate={active && !reduced ? { scaleY: [1, 0.4, 1] } : undefined}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.06, ease: "easeInOut" }}
        />
      ))}
    </span>
  );
}

export function ChatDemo({ d }: { d: Dict }) {
  const scripts = d.ai.scripts;
  const reduced = useReducedMotion();

  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  /** Tap the phone to pause; tap again to resume from where the timeline was.
   *  Using a ref means the running timer sees the fresh value even after a
   *  re-render — the pause effect stops firing new ones, and the resume effect
   *  re-runs and schedules the next one from the current step. */
  const [paused, setPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const script = scripts[index];

  // Reset whenever the example changes, then walk the timeline.
  useEffect(() => {
    if (reduced) {
      setStep(5);
      return;
    }
    setStep(0);
  }, [script.id, reduced]);

  useEffect(() => {
    if (reduced || paused) return;

    // step === 0 → recording; the first hand-off waits a beat before "sending"
    if (step === 0) {
      const t = window.setTimeout(() => setStep(1), 1900);
      return () => clearTimeout(t);
    }

    if (step >= 5) {
      const t = window.setTimeout(
        () => setIndex((v) => (v + 1) % scripts.length),
        3600,
      );
      return () => clearTimeout(t);
    }

    const t = window.setTimeout(() => setStep((s) => s + 1), STEP_DELAYS[step]);
    return () => clearTimeout(t);
  }, [step, reduced, scripts.length, paused]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [step, reduced]);

  const recording = step === 0 && !reduced;
  const showUser = step >= 1;
  const showThinking = step === 2;
  const showReply = step >= 3;
  const showCards = step >= 4;
  const showDone = step >= 5;

  const rise = reduced
    ? {}
    : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 } };

  return (
    <div className="flex flex-col gap-4">
      {/* Whole phone is a play/pause toggle. `role="button"` and a keyboard
          handler let it work without a mouse; PhoneFrame stays a <div>. */}
      <div
        role="button"
        tabIndex={reduced ? -1 : 0}
        aria-pressed={paused}
        aria-label={paused ? d.ai.voice.resume : d.ai.voice.pause}
        onClick={() => !reduced && setPaused((v) => !v)}
        onKeyDown={(e) => {
          if (reduced) return;
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            setPaused((v) => !v);
          }
        }}
        className="group relative mx-auto w-full max-w-[14.5rem] cursor-pointer sm:max-w-[16.5rem]"
        data-analytics={paused ? "chat-resume" : "chat-pause"}
      >
        <PhoneFrame screenClassName="bg-white">
          <div className="flex h-full flex-col" style={{ background: APP.screen }}>
          <div style={{ background: APP.surface }}>
            <StatusBar />
          </div>

          {/* chat header */}
          <div
            className="flex items-center gap-2 px-3 pb-2.5"
            style={{ background: APP.surface }}
          >
            <svg viewBox="0 0 24 24" className="size-3.5 shrink-0" fill="none" aria-hidden>
              <path
                d="M15 5l-7 7 7 7"
                stroke="#B9BFC5"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span
              className="grid size-7 shrink-0 place-items-center rounded-full"
              style={{ background: APP.accent }}
            >
              <Carrot className="size-4" />
            </span>

            <div className="min-w-0 flex-1 leading-tight">
              <p
                className="truncate text-[0.6875rem] font-semibold"
                style={{ color: APP.ink }}
              >
                Fresh AI
              </p>
              <p className="truncate text-[0.5rem]" style={{ color: APP.assistant }}>
                {d.ai.voice.assistantRole}
              </p>
            </div>

            <svg viewBox="0 0 24 24" className="size-3.5 shrink-0" fill="none" aria-hidden>
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="#9AA1A8"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* conversation */}
          <div
            ref={scrollRef}
            className="no-scrollbar flex-1 space-y-2.5 overflow-hidden px-3.5 py-3"
            aria-live="polite"
          >
            <p
              className="max-w-[88%] text-[0.625rem] leading-relaxed"
              style={{ color: APP.assistant }}
            >
              {d.ai.greeting}
            </p>

            {showUser && (
              <motion.div
                key={`u-${script.id}`}
                {...rise}
                transition={{ duration: 0.3, ease: EASE }}
                className="flex justify-end"
              >
                <p
                  className="max-w-[82%] rounded-[1.1rem] px-3 py-1.5 text-[0.625rem] leading-snug text-white"
                  style={{ background: APP.accent }}
                >
                  {script.user}
                </p>
              </motion.div>
            )}

            {showThinking && (
              <motion.span
                key={`t-${script.id}`}
                {...rise}
                transition={{ duration: 0.2, ease: EASE }}
                className="flex items-center gap-1"
              >
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="size-1.5 rounded-full"
                    style={{ background: "#C3C9CF" }}
                    animate={reduced ? undefined : { opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.18 }}
                  />
                ))}
              </motion.span>
            )}

            {showReply && (
              <motion.p
                key={`r-${script.id}`}
                {...rise}
                transition={{ duration: 0.3, ease: EASE }}
                className="max-w-[92%] text-[0.625rem] leading-relaxed"
                style={{ color: APP.assistant }}
              >
                {script.reply}
              </motion.p>
            )}

            {showDone && (
              <motion.p
                key={`d-${script.id}`}
                {...rise}
                transition={{ duration: 0.3, ease: EASE }}
                className="text-[0.625rem] leading-relaxed"
                style={{ color: APP.assistant }}
              >
                {script.toast}
              </motion.p>
            )}
          </div>

          {/* product cards — the assistant's result, as in the app */}
          {showCards && (
            <div className="no-scrollbar flex shrink-0 gap-2 overflow-hidden px-3.5 pb-3">
              {script.items.map((item, i) => {
                const Icon = PRODUCE[i % PRODUCE.length];
                const first = i === 0;

                return (
                  <motion.div
                    key={item.name}
                    initial={reduced ? undefined : { opacity: 0, x: 16 }}
                    animate={reduced ? undefined : { opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.09, ease: EASE }}
                    className="relative w-[4.6rem] shrink-0 rounded-xl p-1.5"
                    style={{
                      background: APP.surface,
                      border: `1px solid ${first ? APP.accent : "#E6E8EB"}`,
                    }}
                  >
                    {first ? (
                      <span
                        className="absolute -top-1 -left-1 grid size-3.5 place-items-center rounded-full"
                        style={{ background: APP.accent }}
                        aria-hidden
                      >
                        <svg viewBox="0 0 24 24" className="size-2 text-white" fill="currentColor">
                          <path d="M12 2.5 13.7 8l5.8.3-4.5 3.6 1.6 5.6L12 14.4 7.4 17.5 9 11.9 4.5 8.3 10.3 8 12 2.5Z" />
                        </svg>
                      </span>
                    ) : null}

                    <span
                      className="grid h-9 w-full place-items-center rounded-lg"
                      style={{ background: APP.screen }}
                    >
                      <Icon className="size-7" />
                    </span>
                    <p
                      className="mt-1 line-clamp-2 text-[0.5rem] leading-tight font-medium"
                      style={{ color: APP.ink }}
                    >
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[0.5rem] font-semibold" style={{ color: APP.ink }}>
                      {item.price}{" "}
                      <span className="font-normal" style={{ color: APP.accent }}>
                        {d.app.currency}
                      </span>
                    </p>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* voice-ready strip, exactly the state the app shows after recording */}
          {recording ? (
            <div className="px-3.5 pb-2">
              <div
                className="flex items-center gap-1.5 rounded-full py-1.5 pr-1.5 pl-2 shadow-[0_4px_14px_-6px_rgb(31_36_41/0.35)]"
                style={{ background: APP.surface }}
              >
                <span
                  className="grid size-5 shrink-0 place-items-center rounded-full"
                  style={{ background: APP.field }}
                >
                  <svg viewBox="0 0 24 24" className="size-2.5" fill="none" aria-hidden>
                    <path
                      d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12"
                      stroke="#E4483D"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span
                  className="grid size-5 shrink-0 place-items-center rounded-full"
                  style={{ background: APP.field }}
                >
                  <svg viewBox="0 0 24 24" className="size-2.5" fill={APP.accent} aria-hidden>
                    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                  </svg>
                </span>
                <Waveform active tone="muted" />
                <span
                  className="ml-0.5 flex-1 truncate text-[0.5rem]"
                  style={{ color: APP.ink }}
                >
                  {d.ai.voice.ready}
                </span>
                <span
                  className="grid size-6 shrink-0 place-items-center rounded-full"
                  style={{ background: APP.accent }}
                >
                  <svg viewBox="0 0 24 24" className="size-3 text-white" fill="none" aria-hidden>
                    <path
                      d="M12 19V5m0 0-6 6m6-6 6 6"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>
          ) : null}

          {/* composer */}
          <div
            className="flex items-center gap-2 px-3 py-2 pb-5"
            style={{ background: APP.screen }}
          >
            <span
              className="flex h-8 flex-1 items-center rounded-full px-3 text-[0.5625rem]"
              style={{ background: APP.field, color: "#A2A9B0" }}
            >
              {d.ai.voice.composer}
            </span>
            <span
              className={cn(
                "relative grid size-8 shrink-0 place-items-center rounded-full",
                recording && !reduced && "ring-2 ring-offset-1",
              )}
              style={{
                background: APP.accent,
                ...(recording ? { boxShadow: `0 0 0 3px ${APP.accent}33` } : {}),
              }}
            >
              <svg viewBox="0 0 24 24" className="size-4 text-white" fill="currentColor" aria-hidden>
                <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Z" />
                <path
                  d="M6 11a6 6 0 0 0 12 0M12 17v3"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
          </div>
        </div>
        </PhoneFrame>

        {/* Play / pause overlay. Visible while paused, and briefly on hover so
            the affordance is clear without covering the demo when it is running. */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/2 left-1/2 z-10 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow-lift backdrop-blur-sm",
            "transition-opacity duration-200",
            paused
              ? "bg-black/55 opacity-100"
              : "bg-black/35 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
          )}
        >
          {paused ? (
            <svg viewBox="0 0 24 24" className="size-6 translate-x-0.5" fill="currentColor">
              <path d="M8 5v14l11-7L8 5Z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="size-6" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          )}
        </span>
      </div>

      {/* prompt chips */}
      <div className="flex flex-col items-center gap-2.5">
        <p className="text-[0.8125rem] text-cream/75">{d.ai.tryLabel}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {scripts.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              className={cn(
                "min-h-11 rounded-full px-4 text-[0.8125rem] font-medium",
                "transition-[background-color,color,border-color] duration-150 ease-(--ease-brand)",
                i === index
                  ? "bg-lime text-green-ink"
                  : "border border-white/20 text-cream/85 hover:bg-white/10",
              )}
            >
              {s.chip}
            </button>
          ))}
        </div>
        <p className="max-w-sm text-center text-[0.75rem] text-cream/65">
          {d.ai.demoNote}
        </p>
      </div>
    </div>
  );
}
