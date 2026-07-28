import type { Dict } from "@/content/i18n";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ChatDemo } from "./ChatDemo";

/** The dark anchor section — the one place on the page that goes full deep-green. */
export function AiSection({ d }: { d: Dict }) {
  return (
    <section
      id="ai"
      className="relative scroll-mt-24 overflow-hidden bg-green-ink py-section text-cream lg:py-section-lg dark:bg-[#06120c]"
    >
      {/* soft light from the top-right */}
      <div
        aria-hidden
        className="absolute -top-40 -right-32 size-[42rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-lime) 32%, transparent) 0%, transparent 65%)",
        }}
      />

      <div className="container-page relative grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 xl:col-span-5">
          <Reveal>
            <Eyebrow tone="lime">{d.ai.eyebrow}</Eyebrow>
          </Reveal>

          <Reveal index={1}>
            <h2 className="text-d2 mt-5">{d.ai.title}</h2>
          </Reveal>

          <Reveal index={2}>
            <p className="text-lead mt-5 max-w-[52ch] text-cream/65">{d.ai.sub}</p>
          </Reveal>

          <ul className="mt-8 space-y-5">
            {d.ai.bullets.map((b, i) => (
              <Reveal key={b.title} index={3 + i}>
                <li className="flex gap-4">
                  <span
                    aria-hidden
                    className="mt-1 grid size-7 shrink-0 place-items-center rounded-xl bg-lime/15 text-lime"
                  >
                    <svg viewBox="0 0 24 24" className="size-4" fill="none">
                      <path
                        d="m5 12.5 4.5 4.5L19 7.5"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>
                    <span className="font-display block text-[1.0625rem] font-semibold tracking-tight">
                      {b.title}
                    </span>
                    <span className="mt-1 block text-[0.9375rem] text-cream/70">
                      {b.text}
                    </span>
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 xl:col-span-7">
          <ChatDemo d={d} />
        </div>
      </div>
    </section>
  );
}
