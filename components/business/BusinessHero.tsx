import { Salad, Donut, Leaf, Carrot } from "lucide-react";
import Image from "next/image";
import type { Dict } from "@/content/i18n";
import type { Locale } from "@/content/site";
import { CONTACT } from "@/content/site";
import { AnchorLink } from "@/components/ui/AnchorLink";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Opening of the wholesale site. Deliberately different from the consumer
 * hero: no store badges, no app talk — a buyer landing here wants prices and
 * a delivery schedule.
 */
export function BusinessHero({ d, locale }: { d: Dict; locale: Locale }) {
  const b = d.business;

  return (
    <section className="relative overflow-hidden bg-green-ink pt-38 pb-section text-cream lg:pt-42 lg:pb-section-lg">
      <div
        aria-hidden
        className="absolute -top-40 -right-32 size-[46rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-lime) 30%, transparent) 0%, transparent 65%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Salad
          className="floaty absolute top-[18%] right-[6%] size-16 opacity-25 text-cream lg:size-20"
          style={{ animationDelay: "-1.2s" }}
        />
        <Carrot
          className="floaty absolute right-[22%] bottom-[12%] size-14 opacity-20 text-cream lg:size-16"
          style={{ animationDelay: "-3.4s" }}
        />
        <Leaf
          className="floaty absolute bottom-[26%] left-[4%] size-12 opacity-20 text-cream lg:size-14"
          style={{ animationDelay: "-2.2s" }}
        />
        <Donut
          className="floaty absolute top-[12%] left-[16%] size-12 opacity-15 text-cream lg:size-16"
          style={{ animationDelay: "-4.6s" }}
        />
      </div>

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow tone="lime">{b.eyebrow}</Eyebrow>
          </Reveal>

          <Reveal index={1}>
            <h1 className="text-d1 mt-5 max-w-[18ch]">{b.title}</h1>
          </Reveal>

          <Reveal index={2}>
            <p className="text-lead mt-6 max-w-[52ch] text-cream/70">{b.sub}</p>
          </Reveal>

          <Reveal index={3}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <AnchorLink
                locale={locale}
                page="/business"
                hash="#form"
                analytics="business-hero-cta"
                className="inline-flex h-13 min-h-11 items-center justify-center rounded-full bg-lime px-7 text-[1rem] font-medium text-green-ink shadow-soft transition-[background-color,box-shadow,transform] duration-150 ease-(--ease-brand) hover:scale-[1.02] hover:bg-[#d6ff6b] hover:shadow-lift"
              >
                {b.form.submit}
              </AnchorLink>
              <a
                href={`tel:${CONTACT.phones[0].replace(/[^\d+]/g, "")}`}
                data-analytics="business-hero-call"
                className="inline-flex h-13 min-h-11 items-center justify-center rounded-full border border-white/25 px-6 text-[1rem] font-medium whitespace-nowrap text-cream transition-colors hover:bg-white/10"
              >
                {CONTACT.phones[0]}
              </a>
            </div>
          </Reveal>

          <Reveal index={4}>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {b.heroBadges.map((badge) => (
                <li
                  key={badge}
                  className="flex items-center gap-2 text-[0.875rem] text-cream/70"
                >
                  <span aria-hidden className="size-1.5 rounded-full bg-lime" />
                  {badge}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* A crate of what we actually deliver, not an app screenshot. */}
        <Reveal index={3} className="lg:col-span-5">
          <figure className="relative">
            <Image
              src="/img/hero2.png"
              alt=""
              width={661}
              height={1216}
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="h-auto w-full"
              priority
            />
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
