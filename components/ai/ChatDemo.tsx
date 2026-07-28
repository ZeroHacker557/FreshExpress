"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Dict } from "@/content/i18n";
import { PhoneFrame, StatusBar } from "@/components/ui/PhoneFrame";
import { cn } from "@/lib/cn";

/**
 * The one "wow" moment on the page: a scripted AI conversation that types
 * itself out, answers, fills the basket and loops to the next example.
 *
 * Under prefers-reduced-motion the whole timeline collapses to its final
 * state — the same information, no movement. The message list is a polite
 * live region so screen readers follow along instead of only seeing the end.
 */

const EASE = [0.2, 0.8, 0.2, 1] as const;

/** step 0 typing · 1 user · 2 thinking · 3 reply · 4 items · 5 toast · 6 rest */
const STEP_DELAYS: Record<number, number> = {
  1: 480,
  2: 1150,
  3: 900,
  4: 950,
  5: 2400,
};

/** Bar heights for the voice waveform, in px. Fixed so it never re-shuffles. */
const BARS = [5, 9, 14, 7, 16, 11, 6, 13, 17, 9, 14, 6, 11, 15, 8, 12, 6, 10];

function Waveform({
  active,
  tone,
  count = BARS.length,
}: {
  active: boolean;
  tone: "onGreen" | "onPaper";
  count?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <span className="flex h-4 items-center gap-px" aria-hidden>
      {BARS.slice(0, count).map((h, i) => (
        <motion.span
          key={i}
          className={cn(
            "w-[2px] shrink-0 rounded-full",
            tone === "onGreen" ? "bg-white/75" : "bg-green/70",
          )}
          style={{ height: h }}
          animate={active && !reduced ? { scaleY: [1, 0.4, 1] } : undefined}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            delay: i * 0.05,
            ease: "easeInOut",
          }}
        />
      ))}
    </span>
  );
}

/** A plausible clip length derived from the sentence, so it reads as real. */
function clipLength(text: string) {
  const seconds = Math.min(59, Math.max(3, Math.round(text.length / 9)));
  return `0:${String(seconds).padStart(2, "0")}`;
}

export function ChatDemo({ d }: { d: Dict }) {
  const scripts = d.ai.scripts;
  const reduced = useReducedMotion();

  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const script = scripts[index];

  // Typewriter for the composer, then hand off to the step timeline.
  useEffect(() => {
    if (reduced) {
      setTyped("");
      setStep(6);
      return;
    }

    setStep(0);
    setTyped("");

    let cancelled = false;
    const timers: number[] = [];
    let i = 0;

    const tick = () => {
      if (cancelled) return;
      i += 1;
      setTyped(script.user.slice(0, i));
      timers.push(
        window.setTimeout(
          i < script.user.length ? tick : () => setStep(1),
          i < script.user.length ? 32 : 420,
        ),
      );
    };

    timers.push(window.setTimeout(tick, 700));

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [script.user, reduced]);

  // Step timeline + loop to the next script.
  useEffect(() => {
    if (reduced || step === 0) return;

    if (step >= 6) {
      const t = window.setTimeout(
        () => setIndex((v) => (v + 1) % scripts.length),
        3400,
      );
      return () => clearTimeout(t);
    }

    const t = window.setTimeout(() => setStep((s) => s + 1), STEP_DELAYS[step]);
    return () => clearTimeout(t);
  }, [step, reduced, scripts.length]);

  // Keep the newest message in view.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [step, reduced]);

  /** Step 0 is the person holding the mic down and speaking. */
  const recording = step === 0 && !reduced;
  const showUser = step >= 1;
  const showThinking = step === 2;
  const showReply = step >= 3;
  const showItems = step >= 4;
  const showToast = step === 5;

  const fade = reduced
    ? {}
    : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } };

  return (
    <div className="flex flex-col gap-4">
      <PhoneFrame className="mx-auto w-full max-w-[14.5rem] sm:max-w-[16.5rem]">
        <div className="flex h-full flex-col bg-cream">
          <StatusBar />

          {/* chat header */}
          <div className="flex items-center gap-2 border-b border-ink/6 px-4 pt-1 pb-2.5">
            <span className="grid size-7 place-items-center rounded-xl bg-green-ink">
              <svg viewBox="0 0 24 24" className="size-4 text-lime" fill="currentColor">
                <path d="M12 2.5 13.7 8l5.8.3-4.5 3.6 1.6 5.6L12 14.4 7.4 17.5 9 11.9 4.5 8.3 10.3 8 12 2.5Z" />
              </svg>
            </span>
            <div className="flex-1 leading-tight">
              <p className="text-[0.6875rem] font-semibold text-ink">{d.ai.eyebrow}</p>
              <p className="flex items-center gap-1 text-[0.5rem] text-green-deep">
                <span className="size-1 rounded-full bg-green" />
                online
              </p>
            </div>
            <span className="rounded-full bg-ink/6 px-2 py-0.5 text-[0.5rem] font-medium text-ink/50">
              {d.common.demo}
            </span>
          </div>

          {/* messages */}
          <div
            ref={scrollRef}
            className="no-scrollbar flex-1 space-y-2 overflow-hidden px-3 py-3"
            aria-live="polite"
            aria-atomic="false"
          >
            {/* Persistent greeting, so the chat is never an empty white box
                while the next prompt is being typed. */}
            <div className="flex">
              <p className="max-w-[86%] rounded-2xl rounded-bl-md bg-paper px-3 py-2 text-[0.625rem] leading-snug text-ink ring-1 ring-ink/5">
                {d.ai.greeting}
              </p>
            </div>

            <AnimatePresence mode="popLayout">
              {showUser && (
                <motion.div
                  key={`u-${script.id}`}
                  layout
                  {...fade}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex justify-end"
                >
                  {/* The user speaks: a voice note, with what the assistant
                      heard transcribed underneath. */}
                  <div className="max-w-[86%] rounded-2xl rounded-br-md bg-green-cta px-2.5 py-2 text-white">
                    <div className="flex items-center gap-2">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-white/20">
                        <svg viewBox="0 0 24 24" className="size-2.5" fill="currentColor">
                          <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                        </svg>
                      </span>
                      <Waveform active tone="onGreen" count={14} />
                      <span className="shrink-0 text-[0.5rem] tabular-nums text-white/75">
                        {clipLength(script.user)}
                      </span>
                    </div>
                    <p className="mt-1.5 border-t border-white/20 pt-1.5 text-[0.5625rem] leading-snug text-white/85">
                      {script.user}
                    </p>
                  </div>
                </motion.div>
              )}

              {showThinking && (
                <motion.div
                  key={`t-${script.id}`}
                  layout
                  {...fade}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="flex"
                >
                  <span className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-paper px-3 py-2.5 ring-1 ring-ink/5">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="size-1.5 rounded-full bg-ink/30"
                        animate={{ opacity: [0.25, 1, 0.25] }}
                        transition={{
                          duration: 1.1,
                          repeat: Infinity,
                          delay: i * 0.18,
                        }}
                      />
                    ))}
                  </span>
                </motion.div>
              )}

              {showReply && (
                <motion.div
                  key={`r-${script.id}`}
                  layout
                  {...fade}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex"
                >
                  {/* …and the assistant answers out loud, not just in text. */}
                  <div className="max-w-[86%] rounded-2xl rounded-bl-md bg-paper px-3 py-2 ring-1 ring-ink/5">
                    <p className="text-[0.625rem] leading-snug text-ink">
                      {script.reply}
                    </p>
                    <p className="mt-1.5 flex items-center gap-1.5 border-t border-ink/6 pt-1.5 text-[0.5rem] text-green-deep">
                      <svg viewBox="0 0 24 24" className="size-2.5 shrink-0" fill="currentColor">
                        <path d="M4 9v6h4l5 4V5L8 9H4Z" />
                        <path
                          d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          fill="none"
                        />
                      </svg>
                      <Waveform active tone="onPaper" count={10} />
                      {d.ai.voice.replyHint}
                    </p>
                  </div>
                </motion.div>
              )}

              {showItems && (
                <motion.ul
                  key={`i-${script.id}`}
                  layout
                  className="space-y-1.5 pt-0.5"
                  exit={{ opacity: 0 }}
                >
                  {script.items.map((item, i) => (
                    <motion.li
                      key={item.name}
                      initial={reduced ? undefined : { opacity: 0, x: 14 }}
                      animate={reduced ? undefined : { opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.09, ease: EASE }}
                      className="flex items-center gap-2 rounded-xl bg-paper p-1.5 ring-1 ring-ink/5"
                    >
                      <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-cream text-[0.5rem]">
                        <svg viewBox="0 0 24 24" className="size-3 text-green" fill="none">
                          <path
                            d="m5 12.5 4.5 4.5L19 7.5"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[0.5625rem] font-medium text-ink">
                        {item.name}
                      </span>
                      <span className="text-[0.5rem] text-ink/45">{item.qty}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* toast */}
          <div className="pointer-events-none relative h-0">
            <AnimatePresence>
              {showToast && (
                <motion.div
                  key={`toast-${script.id}`}
                  initial={reduced ? undefined : { opacity: 0, y: 12 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="absolute -top-12 right-3 left-3 flex items-center gap-2 rounded-2xl bg-green-ink px-3 py-2.5 shadow-lift"
                >
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-lime">
                    <svg viewBox="0 0 24 24" className="size-3 text-green-ink" fill="none">
                      <path
                        d="m5 12.5 4.5 4.5L19 7.5"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <p className="text-[0.5625rem] font-medium text-cream">
                    {script.toast}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* composer — a mic held down, with live transcription */}
          <div className="flex items-center gap-2 border-t border-ink/6 bg-paper px-3 py-2.5 pb-5">
            <div className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-full bg-cream px-2.5 ring-1 ring-ink/6">
              {recording ? (
                <>
                  <span className="relative flex size-2 shrink-0 items-center justify-center">
                    <span className="absolute size-2 animate-ping rounded-full bg-citrus/60" />
                    <span className="size-1.5 rounded-full bg-citrus" />
                  </span>
                  <Waveform active tone="onPaper" count={8} />
                </>
              ) : null}
              <span className="truncate text-[0.5625rem] text-ink/70">
                {recording && !typed ? d.ai.voice.recording : typed}
              </span>
            </div>
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full text-white transition-colors",
                recording ? "bg-citrus" : "bg-green-cta",
              )}
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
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
