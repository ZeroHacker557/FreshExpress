import Image from "next/image";
import type { Dict } from "@/content/i18n";
import { FINAL_CTA_IMAGE } from "@/content/assets";
import { StoreButtons } from "@/components/ui/StoreButtons";
import { QrCard } from "@/components/ui/QrCard";
import { Reveal } from "@/components/ui/Reveal";

/** The most confident block on the page: full-bleed brand green. */
export function FinalCta({ d, qrSvg }: { d: Dict; qrSvg: string }) {
  return (
    <section className="relative overflow-hidden bg-green-deep py-section text-white lg:py-section-lg">
      <div
        aria-hidden
        className="absolute -top-32 -left-24 size-[34rem] rounded-full bg-lime/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-32 bottom-0 size-[28rem] rounded-full bg-green/25 blur-3xl"
      />

      {/* Side by side from the tablet breakpoint, both columns vertically
          centred against each other. */}
      <div className="container-page relative grid items-center gap-10 md:grid-cols-2 md:gap-10 lg:gap-16">
        <div>
          <Reveal>
            <h2 className="text-d2 max-w-[16ch]">{d.finalCta.title}</h2>
          </Reveal>
          <Reveal index={1}>
            <p className="text-lead mt-5 max-w-[46ch] text-white/85">
              {d.finalCta.sub}
            </p>
          </Reveal>
          <Reveal index={2}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <StoreButtons
                eyebrow={d.common.downloadShort}
                iosAria={d.common.appStore}
                androidAria={d.common.googlePlay}
                tone="light"
              />
              <QrCard
                svg={qrSvg}
                title={d.finalCta.qr}
                tone="dark"
                className="hidden sm:flex"
              />
            </div>
          </Reveal>
        </div>

        <Reveal index={2}>
          <div className="relative mx-auto w-full max-w-[22rem] md:max-w-full lg:max-w-[31rem]">
            <Image
              src={FINAL_CTA_IMAGE.src}
              alt={d.finalCta.imageAlt}
              width={FINAL_CTA_IMAGE.width}
              height={FINAL_CTA_IMAGE.height}
              sizes="(max-width: 768px) 80vw, (max-width: 1280px) 46vw, 31rem"
              className="h-auto w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
