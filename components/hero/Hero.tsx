import Image from "next/image";
import type { Dict } from "@/content/i18n";
import { METRICS } from "@/content/site";
import { HERO_IMAGE } from "@/content/assets";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { Reveal } from "@/components/ui/Reveal";
import { Token } from "@/components/ui/Token";

export function Hero({ d }: { d: Dict }) {
  const stats = [
    { label: d.hero.statRating, value: METRICS.rating },
    { label: d.hero.statDownloads, value: METRICS.downloads },
    { label: d.hero.statEta, value: METRICS.eta },
  ];

  return (
    <section className="grain relative overflow-hidden pt-34 pb-14 lg:pt-38 lg:pb-18">
      <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <Reveal>
            <h1 className="text-d1">
              {d.hero.h1a}
              <br />
              <span className="brush-underline text-green-deep dark:text-green">
                {d.hero.h1b}
              </span>
            </h1>
          </Reveal>

          <Reveal index={1}>
            <p className="text-lead mt-6 max-w-[46ch] text-muted">{d.hero.sub}</p>
          </Reveal>

          <Reveal index={2}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <StoreButtons
                eyebrow={d.common.downloadShort}
                iosAria={d.common.appStore}
                androidAria={d.common.googlePlay}
              />
            </div>
          </Reveal>

          <Reveal index={3}>
            <dl className="mt-8 flex flex-wrap items-stretch gap-x-8 gap-y-5">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={
                    i > 0 ? "sm:border-l sm:border-hairline sm:pl-8" : undefined
                  }
                >
                  <dd className="font-display text-2xl leading-none font-semibold tracking-tight text-body">
                    <Token value={s.value} />
                  </dd>
                  <dt className="mt-2 text-[0.8125rem] text-muted">{s.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          {/* The shot is a transparent PNG — no plate, no blend mode, so it
              sits on the page background in both themes. */}
          <div className="relative mx-auto w-full max-w-[34rem]">
            {/* brand glow, sized to sit behind the box rather than around it */}
            <div
              aria-hidden
              className="absolute top-[58%] left-1/2 -z-10 h-[62%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
              style={{
                background:
                  "radial-gradient(closest-side, color-mix(in oklab, var(--color-green) 34%, transparent) 0%, transparent 100%)",
              }}
            />
            <Image
              src={HERO_IMAGE.src}
              alt={d.hero.imageAlt}
              width={HERO_IMAGE.width}
              height={HERO_IMAGE.height}
              priority
              fetchPriority="high"
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 70vw, 46vw"
              className="relative h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
